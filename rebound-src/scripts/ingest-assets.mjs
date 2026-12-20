#!/usr/bin/env node
/**
 * Забрать ассеты из отдельного склада (`rebound-assets`) в игру.
 *
 * Склад — это репозиторий с чужими файлами: шрифты, музыка, звуки, HDRI и
 * референсы канона. В основной репозиторий игры они не едут напрямую: часть
 * файлов тяжёлая, часть — с чужой лицензией, а референсы вообще не должны
 * попадать в сборку. Скрипт раскладывает их по правильным папкам и
 * дописывает список в CREDITS.
 *
 *   node scripts/ingest-assets.mjs ../rebound-assets
 *   node scripts/ingest-assets.mjs ../rebound-assets --dry-run
 *
 * Правила:
 *   fonts/**            .woff2 .woff .ttf .otf  → public/assets/fonts/
 *   audio/** , music/**  .mp3 .ogg .wav .m4a    → public/assets/audio/  (крупные — в music/)
 *   hdri/**             .hdr .exr              → public/assets/hdri/
 *   refs/**, images/**  картинки                → НЕ копируются в игру (только для сверки)
 */
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const dry = args.includes('--dry-run');
const src = path.resolve(args.find((a) => !a.startsWith('--')) ?? '../rebound-assets');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const assets = path.join(root, 'public/assets');

if (!fs.existsSync(src)) {
  console.error(`склад не найден: ${src}\nукажи путь: node scripts/ingest-assets.mjs ../rebound-assets`);
  process.exit(1);
}

const FONT = new Set(['.woff2', '.woff', '.ttf', '.otf']);
const AUDIO = new Set(['.mp3', '.ogg', '.wav', '.m4a', '.flac']);
const HDR = new Set(['.hdr', '.exr']);
const IMG = new Set(['.png', '.jpg', '.jpeg', '.webp']);

const plan = [];
const refs = [];

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === '.git' || e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    const ext = path.extname(e.name).toLowerCase();
    const rel = path.relative(src, p);
    const size = fs.statSync(p).size;
    if (FONT.has(ext)) plan.push({ from: p, to: path.join(assets, 'fonts', e.name), kind: 'шрифт', rel, size });
    else if (AUDIO.has(ext)) {
      const isMusic = size > 1_500_000 || /music|soundtrack|theme/i.test(rel);
      plan.push({ from: p, to: path.join(assets, 'audio', isMusic ? 'music' : 'sfx', e.name), kind: isMusic ? 'музыка' : 'звук', rel, size });
    } else if (HDR.has(ext)) plan.push({ from: p, to: path.join(assets, 'hdri', e.name), kind: 'hdri', rel, size });
    else if (IMG.has(ext)) refs.push({ rel, size });
  }
}
walk(src);

const kb = (n) => `${(n / 1024).toFixed(0)} КБ`;
if (!plan.length) {
  console.log('в складе нет файлов, которые игра умеет принять (шрифты/звук/hdri)');
} else {
  console.log(`${dry ? 'план' : 'копирую'}: ${plan.length} файл(ов) из ${path.relative(process.cwd(), src)}\n`);
  for (const p of plan) {
    console.log(`  ${p.kind.padEnd(7)} ${p.rel.padEnd(46)} ${kb(p.size).padStart(9)} → public/assets/${path.relative(assets, p.to)}`);
    if (!dry) {
      fs.mkdirSync(path.dirname(p.to), { recursive: true });
      fs.copyFileSync(p.from, p.to);
    }
  }
}

if (refs.length) {
  console.log(`\nреференсы (в игру НЕ копируются, только для сверки): ${refs.length}`);
  for (const r of refs.slice(0, 10)) console.log(`  ${r.rel} ${kb(r.size)}`);
}

// дописать список в CREDITS, чтобы чужое не потерялось
if (!dry && plan.length) {
  const creditsPath = path.join(assets, 'CREDITS.md');
  const marker = '## Файлы из склада rebound-assets';
  let text = fs.existsSync(creditsPath) ? fs.readFileSync(creditsPath, 'utf8') : '';
  const head = text.includes(marker) ? text.slice(0, text.indexOf(marker)).trimEnd() : text.trimEnd();
  const list = plan
    .map((p) => `- \`${path.relative(assets, p.to)}\` — источник: __указать__ (лицензия: __указать__)`)
    .join('\n');
  fs.writeFileSync(creditsPath, `${head}\n\n${marker}\n\n${list}\n\n> Заполни источник и лицензию у каждого файла: без этого чужой ассет в публичной игре — риск.\n`);
  console.log(`\nCREDITS обновлён: public/assets/CREDITS.md (${plan.length} строк)`);
}

if (plan.length && !dry) {
  console.log('\nдальше: npm run build — файлы уже внутри public/assets и попадут в сборку');
}
