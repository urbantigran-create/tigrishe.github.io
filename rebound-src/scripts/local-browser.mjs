#!/usr/bin/env node
/**
 * Headless Chromium for this sandbox, on top of `@sparticuz/chromium`.
 *
 *   npm i --no-save @sparticuz/chromium
 *   npm run browser                 # prints a CDP endpoint and stays alive
 *   npm run capture -- --cdp http://127.0.0.1:9401
 *
 * Why this exists: `npx playwright install` cannot download a browser here
 * (the CDN is unreachable) and `apt-get` has no packages, but the npm package
 * ships a Chromium build together with its NSS and SwiftShader libraries.
 * Two flags are what make it actually run:
 *
 *   --ozone-platform=headless            no X11 needed
 *   --enable-features=NetworkServiceInProcess
 *                                        the network-service child dies in this
 *                                        sandbox, in-process works
 *
 * WebGL2 works: ANGLE falls back to SwiftShader (Vulkan, Subzero), so the game
 * renders for real — at a couple of frames per second. Do not add --use-gl,
 * --use-angle or --disable-gpu: those flags break EGL initialisation here.
 */
import { brotliDecompressSync } from 'node:zlib';
import { readFileSync, writeFileSync, chmodSync, existsSync, mkdirSync } from 'node:fs';
import { execFileSync, spawn } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = join(root, 'node_modules/@sparticuz/chromium');
const outDir = join(root, '.chromium');
const port = process.argv[2] || '9401';

if (!existsSync(pkg)) {
  console.error('нет пакета @sparticuz/chromium — поставь: npm i --no-save @sparticuz/chromium');
  process.exit(1);
}

const bin = join(outDir, 'chromium');
if (!existsSync(bin)) {
  mkdirSync(outDir, { recursive: true });
  const packed = join(pkg, 'bin/chromium.br');
  console.log(`распаковываю Chromium (${(readFileSync(packed).length / 1048576).toFixed(0)} МБ brotli)…`);
  writeFileSync(bin, brotliDecompressSync(readFileSync(packed)));
  chmodSync(bin, 0o755);

  // companion archives: NSS, SwiftShader, fonts
  for (const archive of ['al2023.tar.br', 'swiftshader.tar.br', 'fonts.tar.br']) {
    const from = join(pkg, 'bin', archive);
    if (!existsSync(from)) continue;
    const tar = join(outDir, archive.replace('.br', ''));
    writeFileSync(tar, brotliDecompressSync(readFileSync(from)));
    try {
      execFileSync('tar', ['xf', tar, '-C', outDir]);
    } catch { /* optional */ }
  }
}

const args = [
  '--headless=new',
  '--no-sandbox',
  '--ozone-platform=headless',
  '--enable-features=NetworkServiceInProcess',
  '--disable-dev-shm-usage',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${join(outDir, 'profile')}`,
  'about:blank',
];

const child = spawn(bin, args, {
  stdio: ['ignore', 'ignore', 'pipe'],
  env: { ...process.env, LD_LIBRARY_PATH: [outDir, join(outDir, 'lib'), process.env.LD_LIBRARY_PATH].filter(Boolean).join(':') },
});

child.stderr.on('data', () => { /* Chromium is noisy: EGL and font warnings are expected */ });
child.on('exit', (code) => {
  console.log(`chromium вышел с кодом ${code}`);
  process.exit(code ?? 0);
});

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
for (let attempt = 0; attempt < 40; attempt += 1) {
  await wait(250);
  try {
    const res = await fetch(`http://127.0.0.1:${port}/json/version`);
    if (!res.ok) continue;
    const info = await res.json();
    console.log(`готово: ${info.Browser}`);
    console.log(`CDP: http://127.0.0.1:${port}`);
    console.log(`пример: npm run capture -- --cdp http://127.0.0.1:${port}`);
    console.log('рендер: SwiftShader (CPU) — медленно, но WebGL2 настоящий');
    break;
  } catch { /* ещё поднимается */ }
}

const stop = () => { child.kill('SIGTERM'); process.exit(0); };
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
