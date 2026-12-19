// Scans public/assets/vo/<lang>/*.mp3 and writes manifest.json for the game.
import { readdirSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const voDir = join(root, 'public/assets/vo');
const manifest = { ru: {}, en: {} };
for (const lang of ['ru', 'en']) {
  const dir = join(voDir, lang);
  if (!existsSync(dir)) { mkdirSync(dir, { recursive: true }); continue; }
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.mp3') || file.startsWith('_')) continue;
    manifest[lang][file.replace(/\.mp3$/, '')] = 1;
  }
}
mkdirSync(voDir, { recursive: true });
writeFileSync(join(voDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('ru clips:', Object.keys(manifest.ru).length, '| en clips:', Object.keys(manifest.en).length);
