#!/usr/bin/env node
/**
 * Орбита глазами игрока: настоящие события мыши в живой игре.
 *
 *   npm run build && (превью на 5180) && node scripts/orbit-eyes.mjs
 *
 * Проверяет три обещания камеры и складывает кадры в preview/ingame/orbit-*.png:
 *  1) драг вбок вращает камеру вокруг персонажа (меняется yaw, дистанция нет);
 *  2) драг вниз упирается в пол углом, а не сползает по нему;
 *  3) после отпускания кнопки камера стоит (движение мыши её не крутит).
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const url = process.argv.includes('--url') ? process.argv[process.argv.indexOf('--url') + 1] : 'http://127.0.0.1:5180/';
const outDir = 'preview/ingame';
mkdirSync(outDir, { recursive: true });

process.env.LD_LIBRARY_PATH = [
  `${process.cwd()}/.chromium`,
  `${process.cwd()}/.chromium/lib`,
  process.env.LD_LIBRARY_PATH,
].filter(Boolean).join(':');

const browser = await chromium.launch({
  serviceWorkers: 'block',
  executablePath: `${process.cwd()}/.chromium/chromium`,
  args: ['--headless=new', '--ozone-platform=headless', '--enable-features=NetworkServiceInProcess', '--no-sandbox', '--disable-dev-shm-usage'],
});
const page = await browser.newPage({ viewport: { width: 900, height: 560 } });
await page.addInitScript(() => { try { sessionStorage.setItem('rebound.start', '0'); } catch { /* приватный режим */ } });
await page.goto(`${url}${url.includes('?') ? '&' : '?'}v=${Date.now()}`, { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => window.__game?.mode === 'play', null, { timeout: 180_000 });
await page.waitForTimeout(12_000);

const state = () => page.evaluate(() => {
  const g = window.__game;
  const c = g.rig.camera.position;
  const p = g.player.pos;
  return {
    yaw: g.rig.yaw, pitch: g.rig.pitch,
    y: c.y,
    distXZ: Math.hypot(c.x - p.x, c.z - p.z),
    groundY: p.y + 0.55,
    roll: g.rig.camera.rotation.z,
    rigRoll: g.rig.roll,
    // крен камеры по мировому «верху»: 0 — горизонт ровный
    tilt: Math.atan2(g.rig.camera.matrixWorld.elements[4], g.rig.camera.matrixWorld.elements[5]),
  };
});
const shot = async (name) => { await page.screenshot({ path: `${outDir}/${name}.png` }); };
const drag = async (dx, dy, steps = 12) => {
  await page.mouse.move(450, 260);
  await page.mouse.down();
  for (let i = 1; i <= steps; i++) {
    await page.mouse.move(450 + (dx * i) / steps, 260 + (dy * i) / steps);
    await page.waitForTimeout(16);
  }
  await page.mouse.up();
  await page.waitForTimeout(500);
};

// закрываем стартовый диалог: он закрывает низ кадра и мешает смотреть кадрирование
for (let i = 0; i < 40; i++) {
  const active = await page.evaluate(() => !!window.__game.dialogue.active);
  if (!active) break;
  await page.keyboard.press('Space');
  await page.waitForTimeout(450);
}
await page.waitForTimeout(1200);

const a = await state();
await shot('orbit-0-default');
await drag(220, 0);
const b = await state();
await shot('orbit-1-turned');
await drag(0, 420);
const c = await state();
await shot('orbit-2-floor');
// без нажатой кнопки мышь не должна крутить камеру
await page.mouse.move(300, 200);
await page.mouse.move(700, 400);
await page.waitForTimeout(400);
const d = await state();

const turn = Math.atan2(Math.sin(b.yaw - a.yaw), Math.cos(b.yaw - a.yaw));
const rows = [
  `поворот по драгу: ${turn.toFixed(2)} рад (ожидание ~1.2)`,
  `дистанция по XZ: ${a.distXZ.toFixed(2)} → ${b.distXZ.toFixed(2)} м`,
  `наклон вниз: ${c.pitch.toFixed(2)} рад, высота ${c.y.toFixed(2)} при полу ${c.groundY.toFixed(2)}`,
  `после отпускания: yaw ${d.yaw.toFixed(2)} против ${c.yaw.toFixed(2)}`,
  `крен: ${a.tilt.toFixed(3)} → ${b.tilt.toFixed(3)} → ${c.tilt.toFixed(3)} (rotation.z ${c.roll.toFixed(3)}, rig.roll ${c.rigRoll.toFixed(3)})`,
];
console.log(rows.join('\n'));
await browser.close();

const okTurn = Math.abs(Math.abs(turn) - 1.2) < 0.45;
const okDist = Math.abs(b.distXZ - a.distXZ) < 0.7;
const okFloor = c.y >= c.groundY - 0.03;
const okIdle = Math.abs(d.yaw - c.yaw) < 1e-3;
console.log(okTurn && okDist && okFloor && okIdle ? 'ORBIT OK' : 'ORBIT FAILED');
if (!(okTurn && okDist && okFloor && okIdle)) process.exitCode = 1;
