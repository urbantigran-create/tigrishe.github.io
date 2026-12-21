#!/usr/bin/env node
/**
 * Кадр из Unity WebGL-сборки без Unity: поднимаем Playwright и ждём, пока
 * канвас начнёт рисовать что-то кроме загрузочного экрана.
 *
 *   node scripts/unity-shot.mjs --url http://127.0.0.1:5191/ --out preview/unity/webgl-shot.png
 *
 * В песочнице нет GPU, поэтому chromium запускается на SwiftShader — медленно,
 * но детерминированно. Ждём не «столько-то секунд», а появления непустого
 * кадра: Unity WebGL грузится от 5 до 90 секунд в зависимости от размера сцены.
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const argv = process.argv.slice(2);
const arg = (name, def) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : def;
};

const url = arg('url', 'http://127.0.0.1:5191/');
const out = arg('out', 'preview/unity/webgl-shot.png');
const timeoutMs = Number(arg('timeout', 180)) * 1000;
const width = Number(arg('width', 960));
const height = Number(arg('height', 560));

process.env.LD_LIBRARY_PATH = [`${process.cwd()}/.chromium`, `${process.cwd()}/.chromium/lib`].join(':');

const browser = await chromium.launch({
  serviceWorkers: 'block',
  executablePath: `${process.cwd()}/.chromium/chromium`,
  args: [
    '--headless=new',
    '--ozone-platform=headless',
    '--no-sandbox',
    // без этого WebGL2 в headless уходит в «context lost»
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
    '--ignore-gpu-blocklist',
  ],
});

try {
  const page = await browser.newPage({ viewport: { width, height } });
  const logs = [];
  page.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`));
  page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));

  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60_000 });
  await page.waitForSelector('canvas', { timeout: 60_000 });

  // Готовность определяем двумя разными способами, потому что шаблон сборки
  // может быть любой: (1) у стандартного шаблона Unity есть #unity-loading-bar,
  // он прячется по завершении загрузки; (2) иначе — ждём, пока кадр начнёт
  // меняться между снимками (загрузочный экран статичен, живая сцена нет).
  const loaderGone = await page
    .waitForFunction(
      () => {
        const bar = document.getElementById('unity-loading-bar');
        if (!bar) return false;
        const cs = getComputedStyle(bar);
        return cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) < 0.05;
      },
      null,
      { timeout: timeoutMs },
    )
    .then(() => true)
    .catch(() => false);

  if (loaderGone) await page.waitForTimeout(4000);

  const started = Date.now();
  let frames = 0;
  let prev = null;
  while (Date.now() - started < timeoutMs) {
    await page.waitForTimeout(1500);
    const shot = await page.screenshot({ type: 'png' });
    // Живая сцена отличается от предыдущего кадра: что-то двигается или
    // догружается. Три подряд разных кадра — считаем, что рендер пошёл.
    if (prev && !shot.equals(prev)) {
      frames++;
      if (frames >= 2) break;
    }
    prev = shot;
  }

  mkdirSync(dirname(out), { recursive: true });
  await page.screenshot({ path: out });

  const waited = ((Date.now() - started) / 1000).toFixed(0);
  const how = loaderGone ? 'лоадер спрятался' : 'по смене кадров';
  console.log(`png -> ${out} (ждали ${waited} с, смена кадров ${frames}, признак: ${how})`);
  if (frames === 0) {
    console.log('внимание: канвас так и не ожил, кадр может быть загрузочным экраном');
    for (const line of logs.slice(-15)) console.log(line);
  }
} finally {
  await browser.close();
}
