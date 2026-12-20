#!/usr/bin/env node
/**
 * Портреты каста для сверки с официальными карточками.
 *
 *   npm run build && npx vite preview --port 5180 --host 0.0.0.0 &
 *   node scripts/cast-portraits.mjs --ids player,mimi --url http://127.0.0.1:5180/
 *
 * Отличие от `cast-eyes`: кадр по грудь (голова крупно), HUD выключен, камера
 * ставится каждый раз заново — иначе игровой цикл успевает сбросить её в
 * follow и в кадре оказывается общий план.
 */
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const argv = process.argv.slice(2);
const arg = (name, def) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};
const url = arg('url', 'http://127.0.0.1:5180/');
const outDir = arg('out', 'preview/ingame/portraits');
const ids = arg('ids', 'player,mimi,noah,chips,van,dawn').split(',').filter(Boolean);
const wait = Number(arg('wait', '9000'));
// диагностика: `--hide face` убирает наклейку лица, `--suffix x` меняет имя файла
const hide = arg('hide', '');
const suffix = arg('suffix', '');

process.env.LD_LIBRARY_PATH = [
  `${process.cwd()}/.chromium`,
  `${process.cwd()}/.chromium/lib`,
].join(':');

mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  serviceWorkers: 'block',
  executablePath: `${process.cwd()}/.chromium/chromium`,
  args: ['--headless=new', '--ozone-platform=headless', '--no-sandbox', '--disable-dev-shm-usage'],
});
const page = await browser.newPage({ viewport: { width: 460, height: 560 } });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e).slice(0, 300)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); });

await page.addInitScript(() => sessionStorage.setItem('rebound.start', '0'));
await page.goto(`${url}?v=${Date.now()}`);
await page.waitForFunction(() => window.__game?.playerChar?.ready, null, { timeout: 90000 });
await page.waitForTimeout(wait);
// HUD и подсказки закрывают лицо в кадре
await page.addStyleTag({ content: '#ui, #boot, .letterbox { display: none !important; }' });
await page.evaluate(() => {
  const g = window.__game;
  window.__origRender = g.renderer.render.bind(g.renderer);
  g.renderer.render = () => {};
});

await page.evaluate((h) => { window.__hideFace = h === 'face'; }, hide);
const list = await page.evaluate(() => [...window.__game.npcs.keys()]);
const targets = ids.length ? ids : ['player', ...list];
const report = [];

for (const id of targets) {
  const ok = await page.evaluate((id) => {
    const g = window.__game;
    const char = id === 'player' ? g.playerChar : g.npcs.get(id)?.char;
    if (!char) return { ready: false, why: 'нет персонажа' };
    if (!char.ready) return { ready: false, why: 'тело не загрузилось' };
    char.faceMesh.visible = !window.__hideFace;
    if (id !== 'player') {
      char.group.visible = true;
      // шов: NPC может стоять вполоборота, для портрета ставим анфас
      char.group.rotation.y = window.__portraitYaw ?? char.group.rotation.y;
    }
    char.group.updateMatrixWorld(true);
    const p = char.group.position;
    const rot = char.group.rotation.y;
    const h = char.metrics?.height ?? 1.7;
    const headY = p.y + h * 0.875;      // центр головы от пола
    const cam = g.rig.camera;
    cam.position.set(p.x + Math.sin(rot) * 0.78, headY + 0.05, p.z + Math.cos(rot) * 0.78);
    cam.lookAt(p.x, headY - 0.02, p.z);
    cam.updateMatrixWorld(true);
    window.__origRender(g.scene, cam);
    return { ready: true };
  }, id);
  if (!ok.ready) { report.push(`${id}: ${ok.why}`); continue; }
  await page.waitForTimeout(280);
  const file = `${outDir}/${id}${suffix}.png`;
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
