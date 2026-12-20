/**
 * Проверка альбома: раскладка и сборка листа без браузера.
 *
 *   npx tsx scripts/album-probe.ts
 */
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { albumLayout, composeAlbum, fit } from '../src/systems/album';

let ok = 0;
let failed = 0;
const check = (name: string, pass: boolean, detail = '') => {
  if (pass) { ok++; console.log(`  ok   ${name}${detail ? ` (${detail})` : ''}`); }
  else { failed++; console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
};

// ── раскладка ─────────────────────────────────────────────────────────────
const one = albumLayout(1);
check('один кадр — одна ячейка', one.cells.length === 1 && one.rows === 1);
check('холст один кадр: 24+340+24', one.width === 24 * 2 + 340, `width=${one.width}`);
check('высота кадра 16:9 + подпись 34', one.cells[0].h === Math.round((340 * 9) / 16) + 34, `h=${one.cells[0].h}`);
check('ячейка внутри холста', one.cells[0].x + one.cells[0].w <= one.width && one.cells[0].y + one.cells[0].h <= one.height);

const twelve = albumLayout(12);
check('12 кадров — 4 ряда по 3', twelve.rows === 4 && twelve.cols === 3);
check('последняя ячейка внутри холста',
  twelve.cells[11].x + twelve.cells[11].w <= twelve.width &&
  twelve.cells[11].y + twelve.cells[11].h <= twelve.height,
  `${twelve.cells[11].x + twelve.cells[11].w}×${twelve.cells[11].y + twelve.cells[11].h} ≤ ${twelve.width}×${twelve.height}`);
check('ячейки не пересекаются', twelve.cells.every((a, i) =>
  twelve.cells.every((b, j) => i === j || a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y)));

const wide = albumLayout(5, { cols: 5, cell: 260, gap: 12, pad: 10 });
check('пять в ряд влезают', wide.rows === 1 && wide.width === 10 * 2 + 5 * 260 + 4 * 12, `width=${wide.width}`);
check('подпись добавляет высоту', albumLayout(3, { caption: 'x' }).height - albumLayout(3).height === 52);

const overflow = albumLayout(9, { cols: 10 });
check('колонок не больше числа кадров', overflow.cols === 9);

// ── сборка ────────────────────────────────────────────────────────────────
const photo = createCanvas(160, 90);
const pctx = photo.getContext('2d');
pctx.fillStyle = '#3355aa';
pctx.fillRect(0, 0, 160, 90);
const url = `data:image/png;base64,${photo.toBuffer('image/png').toString('base64')}`;

const photos = Array.from({ length: 5 }, (_, i) => ({
  url,
  subject: i === 0 ? 'A very long subject name that must be cut' : `frame ${i}`,
  score: 60 + i * 8,
}));

const sheet = await composeAlbum(photos, {
  caption: 'Rebound · 5',
  create: (w, h) => createCanvas(w, h) as never,
  load: (u) => loadImage(u) as never,
});
check('лист собран', !!sheet, sheet ? `${sheet.width}×${sheet.height}` : 'null');
check('размер листа по раскладке', !!sheet && sheet.width === albumLayout(5, { caption: 'x' }).width);
check('на листе есть непустые пиксели', !!sheet && (() => {
  const data = sheet!.getContext('2d')!.getImageData(0, 0, sheet!.width, sheet!.height).data;
  let colored = 0;
  for (let i = 0; i < data.length; i += 4 * 97) if (data[i] > 40 || data[i + 2] > 60) colored++;
  return colored > 20;
})());

const empty = await composeAlbum([], { create: (w, h) => createCanvas(w, h) as never });
check('пустой альбом — null', empty === null);

// битая картинка не валит лист
const broken = await composeAlbum([{ url: 'data:image/png;base64,AAAA', subject: 'broken', score: 50 }], {
  create: (w, h) => createCanvas(w, h) as never,
  load: async () => { throw new Error('decode'); },
});
check('битый кадр не ломает лист', !!broken);

// подпись обрезается по ширине
const measure = createCanvas(10, 10).getContext('2d');
const long = fit('A very long subject name that must be cut', 80, measure as never);
check('длинная подпись обрезана с многоточием', long.endsWith('…') && long.length < 40, long);

console.log('');
if (failed) {
  console.error(`✗ ${failed} проверок альбома провалено`);
  process.exit(1);
}
console.log(`✓ альбом: ${ok} проверок (раскладка, сборка, обрезка подписей)`);
