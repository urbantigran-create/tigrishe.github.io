#!/usr/bin/env node
/**
 * Глаза в игре: снимки персонажа из НАСТОЯЩЕЙ сцены, а не из софт-рендера.
 *
 *   npm run build && npx vite preview --port 5180 --host 0.0.0.0 &
 *   npm run eyes -- --url http://127.0.0.1:5180/ --id mimi --views 0,90,180,270
 *   npm run eyes -- --id player --views 180 --out preview/ingame/kai-back.png
 *
 * Зачем отдельно от `render-character.ts`: тот рисует вершины в координатах
 * тела и не знает ничего про мировые трансформы, тени и порядок обхода. Из-за
 * этого баг «волосы уехали на двойную позицию персонажа» софт-рендер не
 * показывал вообще: модель была правильной, а в мире висела в 48 метрах от
 * головы и в игре читалась как лысина. Такие вещи видно только здесь.
 *
 * Как это работает: страница поднимается с `sessionStorage.rebound.start=0`,
 * то есть сразу в первой главе; затем рендер игрового цикла глушится, камера
 * ставится в 1.15 м от головы под нужным углом и делается один кадр.
 * `--id player` — персонаж игрока (Кай), любое другое — NPC с таким id.
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const argv = process.argv.slice(2);
const arg = (name, def) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};

const url = arg('url', 'http://127.0.0.1:5180/');
const id = arg('id', 'mimi');
const views = arg('views', '0,90,180,270').split(',').map((v) => Number(v.trim()));
const out = arg('out', '');
const exe = arg('exe', `${process.cwd()}/.chromium/chromium`);
const width = Number(arg('width', '520'));
const height = Number(arg('height', '700'));

process.env.LD_LIBRARY_PATH = [
  `${process.cwd()}/.chromium`,
  `${process.cwd()}/.chromium/lib`,
  process.env.LD_LIBRARY_PATH,
].filter(Boolean).join(':');

const browser = await chromium.launch({
  // без service worker: иначе превью отдаёт старый бандл из кеша
  serviceWorkers: 'block',
  executablePath: exe,
  args: [
    '--headless=new',
    '--ozone-platform=headless',
    '--enable-features=NetworkServiceInProcess',
    '--no-sandbox',
    '--disable-dev-shm-usage',
  ],
});
const page = await browser.newPage({ viewport: { width, height } });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e).slice(0, 300)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); });

await page.addInitScript(() => {
  try { sessionStorage.setItem('rebound.start', '0'); } catch { /* приватный режим */ }
});
await page.goto(`${url}${url.includes('?') ? '&' : '?'}v=${Date.now()}`, { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => typeof window.__game === 'object', null, { timeout: 90_000 });
await page.waitForFunction(() => window.__game?.mode === 'play', null, { timeout: 180_000 });
// SwiftShader рисует по паре кадров в секунду: тела успевают догрузиться
await page.waitForTimeout(12_000);

// глушим цикл: иначе он перезапишет наш кадр своей камерой
await page.evaluate(() => {
  const g = window.__game;
  window.__origRender = g.renderer.render.bind(g.renderer);
  g.renderer.render = () => {};
});

const shot = async (angleDeg) => {
  const okShot = await page.evaluate(({ id, angleDeg }) => {
    const g = window.__game;
    const char = id === 'player' ? g.playerChar : g.npcs.get(id)?.char;
    if (!char || !char.ready) return false;
    const p = char.group.position;
    const a = (angleDeg * Math.PI) / 180;
    const cam = g.rig.camera;
    cam.position.set(p.x + Math.sin(a) * 1.15, 1.45, p.z + Math.cos(a) * 1.15);
    cam.lookAt(p.x, 1.42, p.z);
    cam.updateMatrixWorld(true);
    window.__origRender(g.scene, cam);
    return true;
  }, { id, angleDeg });
  if (!okShot) return false;
  await page.waitForTimeout(400);
  return true;
};

if (out) {
  mkdirSync(dirname(out), { recursive: true });
  await shot(views[0]);
  await page.screenshot({ path: out });
  console.log(`png -> ${out}`);
} else {
  mkdirSync('preview/ingame', { recursive: true });
  for (const v of views) {
    if (!(await shot(v))) { console.error(`персонаж ${id} не готов`); break; }
    const file = `preview/ingame/${id}-${v}.png`;
    await page.screenshot({ path: file });
    console.log(`png -> ${file}`);
  }
}

if (errors.length) {
  console.error('ошибки страницы:');
  for (const e of errors.slice(0, 5)) console.error('  ' + e);
}
await browser.close();
process.exit(errors.length ? 1 : 0);
