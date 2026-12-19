#!/usr/bin/env node
/**
 * Audit of the drop-in asset folders.
 *
 *   npm run assets:audit
 *
 * Tells you what is already in public/assets, whether the files match the
 * conventions the game expects, and what is still missing. No dependencies.
 */
import { readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, basename } from 'node:path';

const ROOT = new URL('../public/assets/', import.meta.url).pathname;
const MB = 1024 * 1024;

const RULES = {
  textures: {
    ext: ['.png', '.webp', '.jpg', '.jpeg', '.ktx2'],
    limit: 8 * MB,
    want: 'бесшовные тайлы 512/1024/2048: asphalt, brick, plaster, parquet, fabric, grass',
  },
  models: {
    ext: ['.glb', '.gltf'],
    limit: 12 * MB,
    want: 'character_<имя>.glb в метрах, Y вверх, лицо в +Z, стоя на y = 0',
  },
  hdri: {
    ext: ['.hdr', '.exr'],
    limit: 10 * MB,
    want: 'equirectangular 2:1: sunset_2k.hdr, day_2k.hdr, roof_1k.hdr',
  },
  fonts: {
    ext: ['.woff2', '.woff', '.ttf', '.otf'],
    limit: 800 * 1024,
    want: 'ui_main.woff2 и ui_display.woff2 с кириллицей + LICENSE.txt к каждому',
  },
};

const human = (bytes) =>
  bytes === 0 ? '0 КБ' :
  bytes >= MB ? `${(bytes / MB).toFixed(1)} МБ` : `${Math.max(1, Math.round(bytes / 1024))} КБ`;

const problems = [];
const notes = [];
let filled = 0;

for (const [folder, rule] of Object.entries(RULES)) {
  const dir = join(ROOT, folder);
  if (!existsSync(dir)) {
    problems.push(`${folder}/ отсутствует — создай папку`);
    console.log(`\n${folder}/  ✗ нет папки`);
    continue;
  }
  const entries = readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isFile() && basename(e.name).toLowerCase() !== 'readme.md')
    .map((e) => {
      const path = join(dir, e.name);
      return { name: e.name, size: statSync(path).size };
    })
    .sort((a, b) => b.size - a.size);

  const total = entries.reduce((sum, e) => sum + e.size, 0);
  if (entries.length) filled += 1;
  const mark = entries.length ? '✓' : '·';
  console.log(`\n${folder}/  ${mark} ${entries.length} файл(ов), ${human(total)}`);

  if (!entries.length) {
    console.log(`    пусто. Нужно: ${rule.want}`);
    continue;
  }

  for (const file of entries) {
    const ext = extname(file.name).toLowerCase();
    const bad = !rule.ext.includes(ext);
    const heavy = file.size > rule.limit;
    const flag = bad ? '⚠ формат' : heavy ? '⚠ вес' : 'ok';
    console.log(`    ${flag.padEnd(9)} ${file.name} — ${human(file.size)}`);
    if (bad) problems.push(`${folder}/${file.name}: ${ext || 'без расширения'} не поддерживается (нужно ${rule.ext.join(', ')})`);
    if (heavy) problems.push(`${folder}/${file.name}: ${human(file.size)} > ${human(rule.limit)} — сожми или уменьши разрешение`);
  }

  if (folder === 'fonts') {
    const hasLicense = entries.some((e) => /licen[cs]e|ofl/i.test(e.name));
    if (!hasLicense) {
      problems.push('fonts/: нет файла лицензии — шрифт без неё в проект не пойдёт');
      console.log('    ⚠ нет LICENSE.txt рядом со шрифтами');
    }
  }
  if (folder === 'models') {
    const bad = entries.filter((e) => /\.(fbx|obj|blend|dae)$/i.test(e.name));
    if (bad.length) notes.push(`models/: ${bad.map((e) => e.name).join(', ')} — это исходники, а не ассеты; экспортируй в .glb`);
  }
  if (folder === 'textures') {
    const odd = entries.filter((e) => {
      const m = /_(\d+)\.(png|webp|jpe?g)$/i.exec(e.name);
      if (!m) return false;
      const size = Number(m[1]);
      return size > 0 && (size & (size - 1)) !== 0;
    });
    if (odd.length) notes.push(`textures/: ${odd.map((e) => e.name).join(', ')} — размер не степень двойки, mipmap будет мылить`);
  }
}

console.log(`\n--- итог ---`);
console.log(`заполнено папок: ${filled} из ${Object.keys(RULES).length}`);
if (notes.length) {
  console.log(`\nзаметки:`);
  for (const note of notes) console.log(`  · ${note}`);
}
if (problems.length) {
  console.log(`\nнужно поправить:`);
  for (const p of problems) console.log(`  ✗ ${p}`);
  process.exitCode = 1;
} else {
  console.log('\nвсё по соглашениям, файлы подхватятся как есть');
}
