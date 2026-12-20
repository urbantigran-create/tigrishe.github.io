#!/usr/bin/env node
/** Кадры вступления из живой игры: три плана подряд. */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const url = process.argv.includes('--url') ? process.argv[process.argv.indexOf('--url') + 1] : 'http://127.0.0.1:5180/';
const outDir = 'preview/ingame';
mkdirSync(outDir, { recursive: true });
process.env.LD_LIBRARY_PATH = [`${process.cwd()}/.chromium`, `${process.cwd()}/.chromium/lib`, process.env.LD_LIBRARY_PATH].filter(Boolean).join(':');
const browser = await chromium.launch({
  serviceWorkers: 'block',
  executablePath: `${process.cwd()}/.chromium/chromium`,
  args: ['--headless=new', '--ozone-platform=headless', '--enable-features=NetworkServiceInProcess', '--no-sandbox', '--disable-dev-shm-usage'],
});
const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
await page.addInitScript(() => { try { sessionStorage.setItem('rebound.start', '0'); } catch { /* ok */ } });
await page.goto(`${url}${url.includes('?') ? '&' : '?'}v=${Date.now()}`, { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => window.__game?.mode === 'play', null, { timeout: 180_000 });
// ждём вступления: оно играет перед первым диалогом главы
await page.waitForFunction(() => window.__game.rig.mode === 'cutscene', null, { timeout: 90_000 });
for (let i = 0; i < 3; i++) {
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${outDir}/cutscene-${i + 1}.png` });
}
await page.waitForTimeout(6000);
await page.screenshot({ path: `${outDir}/cutscene-dialogue.png` });
const info = await page.evaluate(() => ({ mode: window.__game.rig.mode, y: window.__game.rig.camera.position.y }));
console.log(`режим камеры в конце: ${info.mode}, высота ${info.y.toFixed(2)} м`);
await browser.close();
