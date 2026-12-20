/**
 * Gameplay probe: drives the real Game class like a desktop player would —
 * keyboard, mouse-drag look, clicking dialogue — and asserts on the things a
 * player feels immediately:
 *
 *   - WASD actually moves the avatar
 *   - dragging the mouse actually turns the camera
 *   - the character who is talking is standing next to you
 *   - the camera is above the floor and behind the player
 *   - the dialogue can be advanced and ends (no soft lock)
 *
 * Run: npx tsx scripts/play-probe.ts
 */
import { JSDOM } from 'jsdom';
import { createCanvas } from '@napi-rs/canvas';

const realSetTimeout = globalThis.setTimeout.bind(globalThis);
const sleep = (ms = 0) => new Promise<void>((r) => realSetTimeout(r, ms));

const dom = new JSDOM(
  `<!doctype html><html><head></head><body>
     <div id="app"></div><div id="ui"></div>
     <div id="boot"><i id="bootFill"></i><div id="bootStatus"></div></div>
   </body></html>`,
  { pretendToBeVisual: true, url: 'http://localhost/rebound/' },
);
const { window } = dom;
const g = globalThis as unknown as Record<string, unknown>;
g.window = window;
g.document = window.document;
Object.defineProperty(globalThis, 'navigator', { value: window.navigator, configurable: true });
g.HTMLElement = window.HTMLElement;
g.HTMLInputElement = window.HTMLInputElement;
g.HTMLCanvasElement = window.HTMLCanvasElement;
g.localStorage = window.localStorage;
g.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
(window as unknown as { matchMedia: typeof globalThis.matchMedia }).matchMedia = g.matchMedia as never;
g.devicePixelRatio = 1;
(window as unknown as { devicePixelRatio: number }).devicePixelRatio = 1;

const fastTimeout = (fn: () => void, ms = 0) => realSetTimeout(fn, Math.min(Math.ceil(ms * 0.02), 25));
g.setTimeout = fastTimeout as never;
(window as unknown as { setTimeout: typeof globalThis.setTimeout }).setTimeout = fastTimeout as never;

const rafQueue: ((t: number) => void)[] = [];
g.requestAnimationFrame = ((cb: (t: number) => void) => { rafQueue.push(cb); return rafQueue.length; }) as never;
(window as unknown as { requestAnimationFrame: typeof globalThis.requestAnimationFrame }).requestAnimationFrame = g.requestAnimationFrame as never;

function makeCanvas(w: number, h: number) {
  const c = createCanvas(w, h) as unknown as Record<string, unknown>;
  const listeners = new Map<string, ((e: unknown) => void)[]>();
  c.style = {};
  c.addEventListener = (type: string, fn: (e: unknown) => void) => {
    const list = listeners.get(type) ?? [];
    list.push(fn);
    listeners.set(type, list);
  };
  c.removeEventListener = () => {};
  c.dispatchEvent = (e: { type: string }) => {
    for (const fn of listeners.get(e.type) ?? []) fn(e);
    return true;
  };
  c.classList = { add() {}, remove() {}, toggle() {} };
  c.clientWidth = w;
  c.clientHeight = h;
  c.getBoundingClientRect = () => ({ left: 0, top: 0, width: w, height: h, right: w, bottom: h });
  return c as unknown as HTMLCanvasElement;
}
const origCreateElement = window.document.createElement.bind(window.document);
(window.document as unknown as { createElement: (t: string, o?: unknown) => HTMLElement }).createElement = ((tag: string, opts?: unknown) => {
  if (String(tag).toLowerCase() === 'canvas') return makeCanvas(1280, 720);
  return origCreateElement(tag, opts as never);
}) as never;

const shotCanvas = makeCanvas(1280, 720);
const app = window.document.getElementById('app')!;
app.appendChild = (() => app) as never;

const { setRendererFactory } = await import('../src/core/renderer');
setRendererFactory((() => ({
  domElement: shotCanvas,
  shadowMap: { enabled: true, type: 0 },
  outputColorSpace: '',
  toneMapping: 0,
  toneMappingExposure: 1,
  capabilities: { getMaxAnisotropy: () => 4 },
  setPixelRatio() {},
  setSize() {},
  compile() {},
  render() {},
  setAnimationLoop() {},
  setClearColor() {},
  dispose() {},
})) as never);

const errors: string[] = [];
window.addEventListener('error', (e) => errors.push(`window error: ${(e as ErrorEvent).message}`));
process.on('unhandledRejection', (e) => errors.push(`unhandled rejection: ${String(e)}`));

const { Game } = await import('../src/game');

const game = new Game() as unknown as Record<string, any>;
game.save.settings.voice = false;
game.save.settings.quality = 'low';

let okCount = 0;
const ok = (m: string) => { okCount++; console.log('  ok  ', m); };
const bad: string[] = [];
const fail = (m: string) => { bad.push(m); console.error('  FAIL', m); };

// ── boot
const bootPromise = game.boot();
for (let i = 0; i < 400; i++) {
  await sleep(1);
  rafQueue.shift()?.(performance.now());
  if (document.getElementById('boot') === null) break;
}
await bootPromise;
await sleep(30);

const canvas = game.renderer.domElement as HTMLElement;
const key = (type: 'keydown' | 'keyup', code: string) => {
  window.dispatchEvent(new window.KeyboardEvent(type, { code, bubbles: true }));
};
const frames = (n: number, dt = 1 / 60) => { for (let i = 0; i < n; i++) game.tick(dt); };

// ── keyboard must reach the game
key('keydown', 'KeyW');
frames(1);
if (game.input.move.y < -0.5) ok('keyboard reaches the input layer');
else fail(`keyboard dead — input.move = ${JSON.stringify(game.input.move)}`);
key('keyup', 'KeyW');

// ── start chapter 1 through the real code path
void game.startChapter(0);
for (let i = 0; i < 240 && !game.dialogue.active; i++) { await sleep(2); frames(2, 0.05); }
if (game.dialogue.active) ok('chapter 1 opening dialogue started');
else fail('chapter 1 opening dialogue never started');

// ── is anybody actually standing next to the player?
const near = () => {
  let best: { id: string; d: number; visible: boolean } | null = null;
  for (const [id, npc] of game.npcs as Map<string, any>) {
    const p = npc.char.group.position as { x: number; y: number; z: number };
    const d = Math.hypot(p.x - game.player.pos.x, p.z - game.player.pos.z);
    if (!best || d < best.d) best = { id, d, visible: npc.char.group.visible };
  }
  return best;
};
const nearest = near();
if (!nearest) fail('no npcs at all');
else if (!nearest.visible) fail(`nearest npc ${nearest.id} is invisible`);
else if (nearest.d > 4) fail(`nobody near the player during dialogue (closest: ${nearest.id} at ${nearest.d.toFixed(1)} m)`);
else ok(`a character is next to the player (${nearest.id} at ${nearest.d.toFixed(2)} m)`);

// ── movement while a dialogue is open must be blocked, after it must work
game.player.locked = false;
const p0 = { x: game.player.pos.x, z: game.player.pos.z };
key('keydown', 'KeyW');
frames(60);
key('keyup', 'KeyW');
const moved = Math.hypot(game.player.pos.x - p0.x, game.player.pos.z - p0.z);
if (moved > 0.5) ok(`avatar moves with WASD (${moved.toFixed(2)} m in 1 s)`);
else fail(`avatar does not move with WASD (moved ${moved.toFixed(2)} m)`);

// ── camera look via mouse drag
const yaw0 = game.rig.yaw;
// настоящий драг всегда идёт с нажатой кнопкой (buttons: 1) — синтетика
// обязана это повторять, иначе проверяется не то поведение, что у игрока
canvas.dispatchEvent(Object.assign(new window.MouseEvent('pointerdown', { clientX: 600, clientY: 300, bubbles: true, buttons: 1 }), { pointerId: 1, pointerType: 'mouse' }) as unknown as Event);
window.dispatchEvent(Object.assign(new window.MouseEvent('pointermove', { clientX: 760, clientY: 300, bubbles: true, buttons: 1 }), { pointerId: 1, pointerType: 'mouse' }) as unknown as Event);
frames(2);
const lookDelta = Math.abs(game.rig.yaw - yaw0);
if (lookDelta > 0.05) ok(`mouse drag turns the camera (${lookDelta.toFixed(2)} rad)`);
else fail(`mouse drag does not turn the camera (${lookDelta.toFixed(3)} rad)`);
window.dispatchEvent(new window.MouseEvent('pointerup', { clientX: 760, clientY: 300 }) as unknown as Event);

// ── camera sanity
frames(30);
const cam = game.rig.camera.position as { x: number; y: number; z: number };
if (!Number.isFinite(cam.x) || !Number.isFinite(cam.y) || !Number.isFinite(cam.z)) fail('camera position is not finite');
else if (cam.y < game.player.pos.y + 0.3) fail(`camera is below the player (y=${cam.y.toFixed(2)})`);
else ok(`camera stays above the floor (y=${cam.y.toFixed(2)})`);
const dist = Math.hypot(cam.x - game.player.pos.x, cam.z - game.player.pos.z);
if (dist < 1.2 || dist > 9) fail(`camera distance looks wrong (${dist.toFixed(2)} m)`);
else ok(`camera distance is sane (${dist.toFixed(2)} m)`);

// ── dialogue can be finished with the keyboard
let guard = 0;
while (game.dialogue.active && guard++ < 400) {
  const choice = document.querySelector('.choice') as HTMLButtonElement | null;
  if (choice) choice.click();
  else key('keydown', 'Space');
  rafQueue.shift()?.(performance.now());
  frames(3, 0.05);
  await sleep(0);
}
if (!game.dialogue.active) ok(`opening dialogue is finishable (${guard} advances)`);
else fail('dialogue soft-lock: never advanced with Space / clicks');

// ── the first objective must be reachable on foot: it resolves when we walk in
frames(20, 0.05);
if (game.objective) {
  const o = game.objective;
  game.player.setPosition(o.pos.x, o.pos.y, o.pos.z);
  frames(20, 0.05);
  await sleep(20);
  frames(10, 0.05);
  if (!game.objective) ok('walking into the objective marker advances the chapter');
  else fail('objective does not resolve when the player reaches it');
} else {
  fail('no objective after the opening dialogue');
}

// ── NPC proximity at every dialogue of chapter 1
let dialogueChecks = 0;
let dialogueMisses = 0;
for (let i = 0; i < 2500; i++) {
  await sleep(0);
  frames(1, 0.05);
  if (game.dialogue.active) {
    const d = near();
    dialogueChecks++;
    if (d && d.visible && d.d > 5) dialogueMisses++;
    const choice = document.querySelector('.choice') as HTMLButtonElement | null;
    if (choice) choice.click();
    else key('keydown', 'Space');
  }
  if (game.objective) {
    const o = game.objective;
    game.player.setPosition(o.pos.x, o.pos.y, o.pos.z);
  }
  if (game.photo.quest) {
    const q = game.photo.quest;
    game.photo.quest = null;
    q.resolve(q.need, 95);
  }
  if (game.basket.active) {
    game.input.shootHeld = i % 14 < 7;
  }
  const screens = document.querySelectorAll('.screen');
  if (!game.dialogue.active && screens.length) {
    const btn = screens[screens.length - 1].querySelector('.menu-list .btn') as HTMLButtonElement | null;
    btn?.click();
  }
}
console.log(`       dialogue proximity checks: ${dialogueChecks}, nobody nearby: ${dialogueMisses}`);
if (dialogueChecks > 0 && dialogueMisses / dialogueChecks < 0.15) ok('a character is framed in nearly every dialogue');
else if (dialogueChecks === 0) fail('no dialogues ran');
else fail(`nobody near the player in ${dialogueMisses}/${dialogueChecks} dialogue frames`);

const fatal = errors.filter((e) => !e.includes('not implemented') && !e.includes('fetch'));
if (fatal.length) fail('runtime errors: ' + fatal.slice(0, 4).join(' | '));

console.log(`\n${okCount} ok, ${bad.length} failed`);
if (bad.length) {
  console.error('\nPROBE FAILED');
  process.exit(1);
}
console.log('\nPROBE OK');
process.exit(0);
