/**
 * Шаблон для художника: из чего состоит атлас лица и куда что рисовать.
 *
 *   npx tsx scripts/face-template.ts                       # preview/face-template.png
 *   npx tsx scripts/face-template.ts --out /tmp/face.png   # свой путь
 *
 * В игре лицо — одна текстура 512×512, натянутая на «заплатку» на черепе.
 * Глаза живут в верхней половине, рот — в отдельной зоне, которую движок
 * перерисовывает под лип-синк. Шаблон показывает зоны, координаты и то, как
 * это выглядит сейчас; по нему можно рисовать, не заглядывая в код.
 */
import { createCanvas, type SKRSContext2D } from '@napi-rs/canvas';
import fs from 'node:fs';
import path from 'node:path';

const patchedDoc = {
  createElement(tag: string) {
    if (tag !== 'canvas') return { style: {}, classList: { add() {}, remove() {}, toggle() {} }, appendChild() {} };
    return createCanvas(1, 1) as unknown as HTMLCanvasElement;
  },
};
(globalThis as unknown as { document: unknown }).document = patchedDoc;

const { paintFace } = await import('../src/entities/animeFace');

const arg = (k: string, d: string) => {
  const i = process.argv.indexOf(`--${k}`);
  return i >= 0 ? process.argv[i + 1] : d;
};
const out = arg('out', 'preview/face-template.png');

const SIZE = 512;
const PAD = 24;
const PANEL = 512; // панели в натуральную величину: художнику важны реальные пиксели
const CAPTION = 92;
const STRIP = 150;
const W = PAD * 2 + PANEL * 2 + 24;
const H = PAD + 34 + PANEL + CAPTION + 24 + STRIP;

const canvas = createCanvas(W, H);
const ctx = canvas.getContext('2d');
ctx.fillStyle = '#eef2f8';
ctx.fillRect(0, 0, W, H);

const INK = '#0d1420';
const DIM = '#5b697d';
const title = (text: string, x: number, y: number, size = 14) => {
  ctx.fillStyle = INK;
  ctx.font = `700 ${size}px sans-serif`;
  ctx.fillText(text, x, y);
};
const note = (text: string, x: number, y: number) => {
  ctx.fillStyle = DIM;
  ctx.font = '12.5px sans-serif';
  ctx.fillText(text, x, y);
};

title('Атлас лица: куда рисовать', PAD, PAD + 16, 17);
title('Как это выглядит в игре сейчас', PAD + PANEL + 24, PAD + 16, 17);

// ── левая панель: направляющие ────────────────────────────────────────────
const gx = PAD;
const gy = PAD + 34;
ctx.fillStyle = '#ffffff';
ctx.fillRect(gx, gy, PANEL, PANEL);
ctx.strokeStyle = '#c9d4e4';
ctx.lineWidth = 1;
ctx.strokeRect(gx + 0.5, gy + 0.5, PANEL - 1, PANEL - 1);

// безопасная зона
ctx.setLineDash([5, 5]);
ctx.strokeStyle = 'rgba(20,120,90,.55)';
ctx.strokeRect(gx + 40, gy + 40, PANEL - 80, PANEL - 60);
ctx.setLineDash([]);
note('safe area: 40…472 × 40…492', gx + 44, gy + 32);

// глаза
ctx.strokeStyle = 'rgba(255,64,96,.9)';
ctx.lineWidth = 1.5;
for (const cx of [161, 351]) {
  ctx.strokeRect(gx + cx - 46, gy + 266 - 40, 92, 80);
  ctx.beginPath();
  ctx.arc(gx + cx, gy + 266, 2.5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,64,96,.9)';
  ctx.fill();
}
note('глаз: 92×80, центр (161,266) и (351,266)', gx + 8, gy + 360);

// брови
ctx.strokeStyle = 'rgba(210,150,40,.9)';
ctx.strokeRect(gx + 161 - 52, gy + 196, 104, 22);
ctx.strokeRect(gx + 351 - 52, gy + 196, 104, 22);
note('бровь: 104×22, верх глаза − 30…− 48', gx + 8, gy + 186);

// рот
ctx.strokeStyle = 'rgba(60,120,220,.9)';
ctx.strokeRect(gx + 131, gy + 361, 250, 125);
note('рот: 250×125, зону перерисовывает лип-синк', gx + 8, gy + 500);

// ── правая панель: реальный атлас ─────────────────────────────────────────
const ax = PAD + PANEL + 24;
const ay = PAD + 34;
ctx.fillStyle = '#ffffff';
ctx.fillRect(ax, ay, PANEL, PANEL);
ctx.strokeStyle = '#c9d4e4';
ctx.strokeRect(ax + 0.5, ay + 0.5, PANEL - 1, PANEL - 1);
const neutral = paintFace({ emotion: 'neutral', blink: false, style: {
  skin: '#f2d3b8', brow: '#c9a05e', eye: '#7fb6dc', eyeDark: '#2c5776',
  lash: '#4a4152', mouth: '#b6505f', blush: '#e08a86', freckles: true,
} });
ctx.drawImage(neutral as unknown as never, ax, ay, PANEL, PANEL);

// подписи под панелями
note('Глаза и брови рисуются на атласе. Рот — отдельная картинка, которую', gx, gy + PANEL + 24);
note('скрипт вставляет в синюю зону; на атласе рот рисовать не нужно.', gx, gy + PANEL + 42);
note('Прозрачный фон обязателен: атлас лежит на коже как наклейка.', gx, gy + PANEL + 60);
note('Пустые места = кожа; рисуй только пигмент (ресницы, радужку, тени).', ax, ay + PANEL + 24);
note('Формат: PNG 512×512, sRGB, без сглаживания в «мыло».', ax, ay + PANEL + 42);
note('9 эмоций × 2 (моргание) на персонажа — см. полосу ниже.', ax, ay + PANEL + 60);

// ── полоса эмоций ─────────────────────────────────────────────────────────
const sy = geStrip();
function geStrip() {
  return gy + PANEL + CAPTION;
}
title('Набор: 9 эмоций + моргание (пример на одном стиле)', PAD, sy + 4, 14);
const emotions = ['neutral', 'smile', 'laugh', 'surprise', 'sad', 'shy', 'angry', 'smug', 'soft'] as const;
// ширина полосы подгоняется под холст: 10 ячеек (9 эмоций + моргание)
const cell = Math.floor((W - PAD * 2 - 10 * 8) / 10);
emotions.forEach((e, i) => {
  const face = paintFace({ emotion: e, blink: false, style: {
    skin: '#f2d3b8', brow: '#c9a05e', eye: '#7fb6dc', eyeDark: '#2c5776',
    lash: '#4a4152', mouth: '#b6505f', blush: '#e08a86', freckles: true,
  } });
  const x = PAD + i * (cell + 8);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x, sy + 16, cell, cell);
  ctx.strokeStyle = '#c9d4e4';
  ctx.strokeRect(x + 0.5, sy + 16.5, cell - 1, cell - 1);
  ctx.drawImage(face as unknown as never, x, sy + 16, cell, cell);
  ctx.fillStyle = DIM;
  ctx.font = '11px sans-serif';
  ctx.fillText(e, x + 2, sy + 16 + cell + 12);
});
const blink = paintFace({ emotion: 'neutral', blink: true, style: {
  skin: '#f2d3b8', brow: '#c9a05e', eye: '#7fb6dc', eyeDark: '#2c5776',
  lash: '#4a4152', mouth: '#b6505f', blush: '#e08a86', freckles: true,
} });
const bx = PAD + emotions.length * (cell + 8);
ctx.fillStyle = '#ffffff';
ctx.fillRect(bx, sy + 16, cell, cell);
ctx.strokeStyle = '#c9d4e4';
ctx.strokeRect(bx + 0.5, sy + 16.5, cell - 1, cell - 1);
ctx.drawImage(blink as unknown as never, bx, sy + 16, cell, cell);
ctx.fillStyle = DIM;
ctx.font = '11px sans-serif';
ctx.fillText('blink', bx + 2, sy + 16 + cell + 12);

const outPath = path.resolve(out);
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, await canvas.encode('png'));
console.log(`png -> ${out} (${W}×${H})`);
void (null as unknown as SKRSContext2D);
