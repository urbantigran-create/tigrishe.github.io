#!/usr/bin/env node
/**
 * Каст целиком, глазами игры: по кадру на персонажа из настоящей сцены.
 *
 *   npm run build && npx vite preview --port 5180 --host 0.0.0.0 &
 *   npm run cast:eyes -- --url http://127.0.0.1:5180/
 *
 * `in-game-shot.mjs` снимает одного персонажа в четырёх ракурсах, этот —
 * всех по одному в анфас, чтобы разом проверить узнаваемость: причёска,
 * силуэт, приметы. Персонажей, которые в текущей главе ещё не вышли на
 * сцену, скрипт временно показывает и снимает там, где они стоят,
 * затем возвращает видимость как было.
 */
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const argv = process.argv.slice(2);
const arg = (name, def) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};
const url = arg('url', 'http://127.0.0.1:5180/');
const outDir = arg('out', 'preview/ingame/cast');
const ids = arg('ids', '').split(',').filter(Boolean);
const dist = Number(arg('dist', '1.25'));

process.env.LD_LIBRARY_PATH = [
  `${process.cwd()}/.chromium`,
  `${process.cwd()}/.chromium/lib`,
  process.env.LD_LIBRARY_PATH,
].filter(Boolean).join(':');

mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  // без service worker: иначе превью отдаёт старый бандл из кеша
  serviceWorkers: 'block',
  executablePath: `${process.cwd()}/.chromium/chromium`,
  args: [
    '--headless=new',
    '--ozone-platform=headless',
    '--enable-features=NetworkServiceInProcess',
    '--no-sandbox',
    '--disable-dev-shm-usage',
  ],
});
const page = await browser.newPage({ viewport: { width: 420, height: 560 } });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e).slice(0, 300)));

await page.addInitScript(() => {
  try { sessionStorage.setItem('rebound.start', '0'); } catch { /* приватный режим */ }
});
await page.goto(`${url}${url.includes('?') ? '&' : '?'}v=${Date.now()}`, { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => typeof window.__game === 'object', null, { timeout: 90_000 });
await page.waitForFunction(() => window.__game?.mode === 'play', null, { timeout: 180_000 });
await page.waitForTimeout(14_000);

// рендер-цикл глушим: иначе он перезапишет кадр своей камерой
await page.evaluate(() => {
  const g = window.__game;
  window.__origRender = g.renderer.render.bind(g.renderer);
  g.renderer.render = () => {};
});

const list = await page.evaluate(() => [...window.__game.npcs.keys()]);
const targets = ids.length ? ids : ['player', ...list];
const report = [];

for (const id of targets) {
  const ok = await page.evaluate(({ id, dist }) => {
    const g = window.__game;
    const char = id === 'player' ? g.playerChar : g.npcs.get(id)?.char;
    if (!char) return { ready: false, why: 'нет персонажа' };
    if (!char.ready) return { ready: false, why: 'тело не загрузилось' };
    if (id !== 'player') char.group.visible = true;
    char.group.updateMatrixWorld(true);
    const p = char.group.position;
    const rot = char.group.rotation.y;
    const cam = g.rig.camera;
    cam.position.set(p.x + Math.sin(rot) * dist, p.y + 1.42, p.z + Math.cos(rot) * dist);
    cam.lookAt(p.x, p.y + 1.38, p.z);
    cam.updateMatrixWorld(true);
    window.__origRender(g.scene, cam);
    return { ready: true, pos: [p.x, p.y, p.z] };
  }, { id, dist });
  if (!ok.ready) { report.push(`${id}: ${ok.why}`); continue; }
  await page.waitForTimeout(350);
  const file = `${outDir}/${id}.png`;
  await page.screenshot({ path: file });
  report.push(`${id}: ${file}`);
}

writeFileSync(`${outDir}/report.txt`, report.join('\n') + '\n');
console.log(report.join('\n'));
if (errors.length) {
  console.error('ошибки страницы:');
  for (const e of errors.slice(0, 5)) console.error('  ' + e);
}
await browser.close();
