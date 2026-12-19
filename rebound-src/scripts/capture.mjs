/**
 * Local capture run — turns your machine into my eyes.
 *
 *   cd rebound-src
 *   npm i -D playwright && npx playwright install chromium
 *   npm run build && npx vite preview --port 5180 &
 *   npm run capture -- --url http://localhost:5180/
 *
 * Note on the URL: `vite preview` serves the built game at the server ROOT,
 * because outDir is `../rebound`. Asking for /rebound/ makes the dev server
 * answer with index.html (SPA fallback) for every file, so the bundle arrives
 * as text/html and the page stays empty. The script checks this for you.
 *
 * Walks the real game in a real Chromium: main menu, courtyard, city, the
 * café, Chips' living room, the rooftop, a dialogue, and a camera orbit test.
 * Screenshots land in `captures/` together with `console.log` (JS errors,
 * shader warnings). Commit that folder — I read it and see exactly what you see.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const argv = process.argv.slice(2);
const arg = (name, def) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};

const url = arg('url', 'http://localhost:5180/');
const cdp = arg('cdp', '');          // attach to an already running Chromium instead of launching one
const outDir = arg('out', 'captures');
const width = Number(arg('width', '1280'));
const height = Number(arg('height', '720'));

if (argv.includes('--help') || argv.includes('-h')) {
  console.log(`usage: npm run capture -- [--url http://localhost:5180/] [--out captures]
                            [--width 1280] [--height 720]

Снимает экраны из собранной игры в настоящем Chromium и складывает их в --out.`);
  process.exit(0);
}

mkdirSync(outDir, { recursive: true });

const logs = [];
const say = (m) => console.log(`  ${m}`);
const fail = (message, hint, code = 1) => {
  console.error(`\n  ${message}`);
  if (hint) console.error(`  ${hint}`);
  console.error('');
  process.exit(code);
};

/**
 * Cheap sanity check before paying for a browser: is the page really there, and
 * does the bundle come back as JavaScript? The second part catches the classic
 * "opened /rebound/ on a preview server rooted at /" mistake.
 */
async function preflight(target) {
  let res;
  try {
    res = await fetch(target);
  } catch (error) {
    fail(`не открывается ${target} — ${error.message}`,
      'сервер не запущен? npx vite preview --port 5180');
  }
  if (!res.ok) fail(`${target} отвечает ${res.status}`, 'проверь адрес и порт');
  const html = await res.text();
  if (!/<div id="app"|<canvas|Rebound of the Heart/i.test(html)) {
    fail(`${target} открылся, но это не страница игры`,
      'ожидается index.html из сборки: npm run build');
  }
  const script = /<script[^>]+src="([^"]+)"/.exec(html);
  if (!script) return target;
  const src = new URL(script[1], target).href;
  const js = await fetch(src);
  const type = js.headers.get('content-type') || '';
  if (!/javascript|ecmascript/i.test(type)) {
    fail(`бандл ${src} пришёл как ${type || 'неизвестный тип'}, а не JavaScript`,
      'vite preview отдаёт сборку в корне. Убери /rebound/ из --url: http://localhost:5180/');
  }
  say(`preflight ok: ${target} → ${src} (${type.split(';')[0]})`);
  return target;
}

await preflight(url);

let browser;
try {
  if (cdp) {
    // Reuse a browser someone else started (npm run browser), keeps GPU/profile as is
    browser = await chromium.connectOverCDP(cdp);
    say(`подключился к ${cdp}`);
  } else {
    browser = await chromium.launch({
      args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'],
    });
  }
} catch (error) {
  if (/executable doesn't exist|please run the following command|install/i.test(error.message)) {
    fail('Chromium для Playwright не установлен',
      'npx playwright install chromium   (около 130 МБ, один раз)', 2);
  }
  throw error;
}
const context = browser.contexts()[0] ?? (await browser.newContext());
const page = await context.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });

page.on('console', (m) => {
  if (m.type() === 'error' || m.type() === 'warning') logs.push(`[${m.type()}] ${m.text()}`);
});
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
page.on('requestfailed', (r) => logs.push(`[requestfailed] ${r.url()} ${r.failure()?.errorText ?? ''}`));

const shotTimeout = Number(arg('shot-timeout', '60000'));
const shot = async (name) => {
  const file = `${outDir}/${name}.png`;
  // SwiftShader renders a frame in seconds, so the default 30 s is not enough
  await page.screenshot({ path: file, timeout: shotTimeout });
  say(`saved ${file}`);
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  await page.goto(url, { waitUntil: 'load', timeout: 45000 });

  // Without a GL stack the game shows its own "no WebGL2" screen and never boots.
  const gl = await page.evaluate(() => Boolean(document.createElement('canvas').getContext('webgl2')));
  if (!gl) {
    await page.screenshot({ path: `${outDir}/00-no-webgl.png`, timeout: 15000 });
    fail('в этом браузере нет WebGL2 — 3D-сцена не отрисуется',
      `кадр сохранён в ${outDir}/00-no-webgl.png; для скриншотов игры нужен браузер с GPU (на своей машине: npx playwright install chromium)`, 3);
  }

  await page.waitForFunction(() => Boolean(window.__game), null, { timeout: 45000 });
  await sleep(3000);
  await shot('01-menu');

  // start the game: click through the menu and any intro cards
  const entered = await page.evaluate(async () => {
    const g = window.__game;
    const btn = document.querySelector('.menu-list .btn');
    if (btn) btn.click();
    return Boolean(g);
  });
  say(entered ? 'menu clicked' : 'menu button not found');

  await sleep(2500);
  for (let i = 0; i < 14; i++) {
    const state = await page.evaluate(() => {
      const g = window.__game;
      const screenBtn = document.querySelector('.screen .menu-list .btn');
      const choice = document.querySelector('.choice');
      if (choice) { choice.click(); return 'choice'; }
      if (g.dialogue?.active) { g.dialogue.advance(); return 'dialogue'; }
      if (screenBtn) { screenBtn.click(); return 'screen'; }
      return g.mode;
    });
    if (state === 'play') break;
    await sleep(700);
  }

  await sleep(1200);
  await shot('02-yard');

  // the city
  const places = [
    ['03-city', 'city', 700, 0, 96, Math.PI],
    ['04-city-cafe', 'cafe', 1100, 0, 3.4, Math.PI],
    ['05-chips-home', 'chips', 1240, 0, -66.6, Math.PI],
    ['06-kai-home', 'kai', 1240, 0, 3.4, Math.PI],
    ['07-rooftop', 'roof', 120, 13, 3.6, Math.PI],
    ['08-hall', 'hall', -100, 0, -31.6, Math.PI],
  ];
  for (const [name, area, x, y, z, yaw] of places) {
    try {
      await page.evaluate(
        ([a, px, py, pz, yw]) => window.__game.teleport(a, px, py, pz, yw),
        [area, x, y, z, yaw],
      );
      await sleep(2200);
      await shot(name);
    } catch (e) {
      logs.push(`[capture] ${name}: ${String(e)}`);
      say(`skipped ${name}`);
    }
  }

  // camera orbit: drag the mouse and screenshot before/after
  try {
    await page.evaluate(() => window.__game.teleport('yard', 0, 0, 20, Math.PI));
    await sleep(1600);
    await shot('09-camera-before');
    await page.mouse.move(width / 2, height / 2);
    await page.mouse.down();
    for (let i = 1; i <= 12; i++) {
      await page.mouse.move(width / 2 + i * 20, height / 2 + i * 2);
      await sleep(16);
    }
    await page.mouse.up();
    await sleep(900);
    await shot('10-camera-after-drag');
  } catch (e) {
    logs.push(`[capture] camera drag: ${String(e)}`);
  }

  // a dialogue with whoever is closest
  try {
    const started = await page.evaluate(() => {
      const g = window.__game;
      const npc = [...g.npcs.values()].find((n) => n.char.group.visible);
      if (!npc) return false;
      g.player.setPosition(npc.char.group.position.x, 0, npc.char.group.position.z + 1.6);
      g.startAmbient(npc);
      return true;
    });
    if (started) {
      await sleep(1400);
      await shot('11-dialogue');
    }
  } catch (e) {
    logs.push(`[capture] dialogue: ${String(e)}`);
  }
} catch (e) {
  logs.push(`[capture] fatal: ${String(e)}`);
  say(`fatal: ${String(e)}`);
} finally {
  writeFileSync(`${outDir}/console.log`, logs.join('\n') || 'no console errors');
  say(`console log: ${logs.length} entries → ${outDir}/console.log`);
  await browser.close();
}
