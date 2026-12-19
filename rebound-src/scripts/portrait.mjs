#!/usr/bin/env node
/**
 * Cast portraits straight out of the running game.
 *
 *   npm run browser
 *   npm run portrait -- --char kai
 *   npm run portrait -- --angles 0,0.8,1.57 --dist 1.5 --look 1.45
 *
 * The follow rig fights any external camera work (it re-centres every frame and
 * its boom collides with the ground), so this script replaces `rig.update` with
 * a fixed orbit around the player for the duration of the shoot. That is the
 * only reliable way to look a character in the face without a GPU.
 *
 * Angle 0 = in front of the character (he faces -Z), PI/2 = his left side.
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const argv = process.argv.slice(2);
const arg = (name, def) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};

const cdp = arg('cdp', 'http://127.0.0.1:9401');
const url = arg('url', 'http://localhost:5180/');
const out = arg('out', 'portraits');
const prefix = arg('char', 'player');
// shoot a nearby NPC instead of the player (e.g. --npc noah to check his hair)
const npcId = arg('npc', '');
const dist = Number(arg('dist', '1.45'));
const camHeight = Number(arg('height', '1.48'));
const lookHeight = Number(arg('look', '1.42'));
const width = Number(arg('width', '760'));
const height = Number(arg('height-px', '760'));
const shotTimeout = Number(arg('shot-timeout', '90000'));
const angles = arg('angles', '0,0.85,1.5708,-0.6')
  .split(',')
  .map((v) => Number(v.trim()))
  .filter((v) => !Number.isNaN(v));

mkdirSync(out, { recursive: true });

const browser = await chromium.connectOverCDP(cdp);
const context = browser.contexts()[0] ?? (await browser.newContext());
for (const stale of context.pages()) await stale.close();
const page = await context.newPage({ viewport: { width, height } });

const errors = [];
page.on('pageerror', (e) => errors.push(e.message));

await page.goto(url, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => Boolean(window.__game), null, { timeout: 90000 });
await page.waitForTimeout(2200);

// the menu button can race with the service worker, the API cannot
await page.evaluate(() => { void window.__game.startChapter(0, true); });
await page.waitForTimeout(1200);
for (let i = 0; i < 18; i += 1) {
  const state = await page.evaluate(() => {
    const g = window.__game;
    const choice = document.querySelector('.choice');
    if (choice) { choice.click(); return 'choice'; }
    if (g.dialogue?.active) { g.dialogue.advance(); return 'dialogue'; }
    const btn = document.querySelector('.screen .menu-list .btn');
    if (btn) { btn.click(); return 'screen'; }
    return g.mode;
  });
  if (state === 'play') break;
  await page.waitForTimeout(500);
}

const npcOk = npcId
  ? await page.evaluate((id) => {
      const g = window.__game;
      const npc = g.npcs?.get?.(id);
      if (!npc) return false;
      g.__npcTarget = npc;
      return true;
    }, npcId)
  : null;
if (npcId && !npcOk) console.log(`  нет NPC «${npcId}» в этой сцене`);

const ready = await page.evaluate(([d, ch, lh]) => {
  const g = window.__game;
  document.getElementById('ui')?.style.setProperty('display', 'none');
  document.getElementById('boot')?.style.setProperty('display', 'none');
  const cam = g.rig.camera;
  g.__shot = { angle: 0, dist: d, camH: ch, lookH: lh };
  g.rig.update = () => {
    const p = g.__npcTarget ? g.__npcTarget.home : g.player.pos;
    const s = g.__shot;
    cam.position.set(
      p.x + Math.sin(s.angle) * s.dist,
      p.y + s.camH,
      p.z - Math.cos(s.angle) * s.dist,
    );
    cam.lookAt(p.x, p.y + s.lookH, p.z);
  };
  return { mode: g.mode, pos: [g.player.pos.x, g.player.pos.y, g.player.pos.z].map((v) => +v.toFixed(2)) };
}, [dist, camHeight, lookHeight]);
console.log(`  состояние: ${JSON.stringify(ready)}`);

for (const angle of angles) {
  await page.evaluate((a) => { window.__game.__shot.angle = a; }, angle);
  await page.waitForTimeout(1400);
  const file = `${out}/${prefix}-${angle.toFixed(2)}.png`;
  await page.screenshot({ path: file, timeout: shotTimeout });
  console.log(`  ${file}`);
}

if (errors.length) console.log('ошибки страницы:', errors.slice(0, 3).join(' | '));
await browser.close();
