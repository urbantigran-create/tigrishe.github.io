// Scans public/assets/vo/<lang>/*.mp3, compares them with the lines the story
// actually asks for, and writes manifest.json for the game.
//
//   npm run vo:manifest              — regenerate + coverage report
//   npm run vo:manifest -- --check   — exit 1 if any language is incomplete (CI)
import { readdirSync, writeFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const voDir = join(root, 'public/assets/vo');
const storyDir = join(root, 'src/story');
const langs = ['ru', 'en'];
const check = process.argv.includes('--check');

// ── 1. what the story asks for ───────────────────────────────────────────────
const required = [];
const seen = new Set();
if (existsSync(storyDir)) {
  for (const file of readdirSync(storyDir).filter((f) => f.endsWith('.ts'))) {
    const src = readFileSync(join(storyDir, file), 'utf8');
    for (const match of src.matchAll(/\bvo:\s*'([a-z0-9_]+)'/gi)) {
      const id = match[1];
      if (seen.has(id)) continue;
      seen.add(id);
      required.push(id);
    }
  }
}
required.sort();

// ── 2. what is on disk ───────────────────────────────────────────────────────
const manifest = { ru: {}, en: {} };
const files = { ru: {}, en: {} };
const broken = [];
for (const lang of langs) {
  const dir = join(voDir, lang);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    continue;
  }
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.mp3') || file.startsWith('_')) continue;
    const id = file.replace(/\.mp3$/, '');
    const size = statSync(join(dir, file)).size;
    if (size < 1024) broken.push(`${lang}/${file}`);
    manifest[lang][id] = 1;
    files[lang][id] = size;
  }
}

mkdirSync(voDir, { recursive: true });
writeFileSync(join(voDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

// ── 3. coverage ──────────────────────────────────────────────────────────────
const chapterOf = (id) => id.split('_')[0] || '?';
const chapters = [...new Set(required.map(chapterOf))].sort();
const percent = (have, total) => (total ? Math.round((have / total) * 100) : 0);

const coverage = { generatedFor: 'public/assets/vo', required: required.length, langs: {} };
for (const lang of langs) {
  const present = required.filter((id) => manifest[lang][id]);
  const missing = required.filter((id) => !manifest[lang][id]);
  const orphan = Object.keys(manifest[lang]).filter((id) => !seen.has(id));
  coverage.langs[lang] = { files: Object.keys(manifest[lang]).length, present: present.length, missing, orphan };
}
writeFileSync(join(voDir, 'coverage.json'), JSON.stringify(coverage, null, 2) + '\n');

// ── 4. report ────────────────────────────────────────────────────────────────
const pad = (s, n) => String(s).padEnd(n);
console.log(`\nстрок с озвучкой в сценарии: ${required.length}`);
console.log(`${pad('глава', 8)} ${pad('ru', 12)} ${pad('en', 12)}`);
for (const chapter of chapters) {
  const ids = required.filter((id) => chapterOf(id) === chapter);
  const cell = (lang) => {
    const have = ids.filter((id) => manifest[lang][id]).length;
    return `${have}/${ids.length} (${percent(have, ids.length)}%)`;
  };
  console.log(`${pad(chapter, 8)} ${pad(cell('ru'), 12)} ${pad(cell('en'), 12)}`);
}

for (const lang of langs) {
  const { present, missing, orphan } = coverage.langs[lang];
  const total = required.length;
  console.log(`\n${lang}: ${present}/${total} — ${percent(present, total)}%`);
  if (missing.length) {
    const preview = missing.slice(0, 12).join(', ');
    console.log(`  нет: ${preview}${missing.length > 12 ? ` … ещё ${missing.length - 12}` : ''}`);
  }
  if (orphan.length) console.log(`  лишние (в сценарии не используются): ${orphan.join(', ')}`);
}

if (broken.length) {
  console.log(`\nподозрительные файлы (меньше 1 КБ, скорее всего битые): ${broken.join(', ')}`);
}
console.log(`\nзаписал: assets/vo/manifest.json и assets/vo/coverage.json`);

const complete = langs.every((lang) => coverage.langs[lang].missing.length === 0);
if (!complete) {
  console.log('полная озвучка ещё не собрана — игра дочитает такие реплики синтезом речи');
  if (check) process.exitCode = 1;
}
