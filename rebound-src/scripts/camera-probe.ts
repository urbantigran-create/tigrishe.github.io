/**
 * Camera orbit probe.
 *
 *   npx tsx scripts/camera-probe.ts
 *
 * Boots the real Game in jsdom and checks the thing players feel immediately:
 * dragging must orbit the camera *around the character*, geometry may only pull
 * the boom closer, never slide the camera off to the side, and the camera must
 * never sink into the floor or end up inside the character.
 */
import { JSDOM } from 'jsdom';
import { createCanvas } from '@napi-rs/canvas';
import * as THREE from 'three';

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
g.setTimeout = ((fn: () => void, ms = 0) => realSetTimeout(fn, Math.min(Math.ceil(ms * 0.02), 25))) as never;
(window as unknown as { setTimeout: unknown }).setTimeout = g.setTimeout;

const rafQueue: ((t: number) => void)[] = [];
g.requestAnimationFrame = ((cb: (t: number) => void) => { rafQueue.push(cb); return rafQueue.length; }) as never;
(window as unknown as { requestAnimationFrame: unknown }).requestAnimationFrame = g.requestAnimationFrame;

function makeCanvas(w: number, h: number) {
  const c = createCanvas(w, h) as unknown as Record<string, unknown>;
  c.style = {};
  c.addEventListener = () => {};
  c.removeEventListener = () => {};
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
window.document.getElementById('app')!.appendChild = (() => window.document.getElementById('app')) as never;

const { setRendererFactory } = await import('../src/core/renderer');
setRendererFactory((() => ({
  domElement: makeCanvas(1280, 720),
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

const { Game } = await import('../src/game');
const game = new Game() as unknown as Record<string, any>;
game.save.settings.voice = false;

const boot = game.boot();
for (let i = 0; i < 200; i++) {
  await sleep(1);
  rafQueue.shift()?.(performance.now());
  if (!window.document.getElementById('boot')) break;
}
await boot;

let ok = 0;
let failed = 0;
const check = (name: string, pass: boolean, detail = '') => {
  if (pass) { ok++; console.log(`  ok   ${name}${detail ? ` (${detail})` : ''}`); }
  else { failed++; console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
};

// enter free play: the chapter awaits dialogue, so pump frames until it settles
void game.startChapter(0);
for (let i = 0; i < 900; i++) {
  await sleep(0);
  game.tick(1 / 60);
  if (game.dialogue.active) game.dialogue.advance();
  if (game.mode === 'play' && !game.dialogue.active && game.player && i > 30) break;
}
const settle = (frames = 40) => { for (let i = 0; i < frames; i++) game.tick(1 / 60); };

const cam = () => game.rig.camera.position as { x: number; y: number; z: number };
const playerPos = () => game.player.pos as { x: number; y: number; z: number };
const azimuth = () => {
  const c = cam();
  const p = playerPos();
  return Math.atan2(c.x - p.x, c.z - p.z);
};
const distance = () => {
  const c = cam();
  const p = playerPos();
  return Math.hypot(c.x - p.x, c.z - p.z);
};

// ── 1. dragging orbits the camera around the character ────────────────────
// глава начинается с катсценки; ставим обычную орбиту на место, иначе в
// измерение попадёт прыжок камеры из катсцены в follow
game.rig.follow();
game.rig.yaw = 0;
game.rig.pitch = 0.16;
game.rig.setFollow(new THREE.Vector3(playerPos().x, playerPos().y + 1.32, playerPos().z), true);
settle(60);
const a0 = azimuth();
const d0 = distance();
game.rig.applyLook(new THREE.Vector2(-0.8, 0));
settle(45);
const a1 = azimuth();
const d1 = distance();
const turned = Math.atan2(Math.sin(a1 - a0), Math.cos(a1 - a0));
check('drag turns the camera around the character', Math.abs(Math.abs(turned) - 0.8) < 0.26, `${turned.toFixed(2)} rad`);
check('orbit keeps the same distance in the open', Math.abs(d1 - d0) < 0.9, `${d0.toFixed(2)} → ${d1.toFixed(2)} m`);
check('camera never sits inside the character', d1 > 1.6, `${d1.toFixed(2)} m`);
// Горизонт на повёрнутой камере: right.y = 0 значит, что крена нет. Раньше
// после поворота он доходил до 0.68 — мир выглядел наклонённым.
{
  const right = new THREE.Vector3(1, 0, 0).applyQuaternion(game.rig.camera.quaternion);
  check('horizon stays level after turning', Math.abs(right.y) < 0.02, `right.y=${right.y.toFixed(3)}`);
}

// Направление драга — то, что чувствует игрок: мышь вправо = обзор вправо,
// мышь вниз = камера поднимается и смотрит вниз. В Input драг вправо даёт
// отрицательный look.x, драг вниз — отрицательный look.y.
{
  const yaw0 = game.rig.yaw;
  const pitch0 = game.rig.pitch;
  game.rig.applyLook(new THREE.Vector2(-0.3, 0));
  check('dragging the mouse right turns the view right', game.rig.yaw < yaw0, `yaw ${yaw0.toFixed(2)} → ${game.rig.yaw.toFixed(2)}`);
  game.rig.applyLook(new THREE.Vector2(0, -0.2));
  check('dragging the mouse down lifts the camera', game.rig.pitch > pitch0, `pitch ${pitch0.toFixed(2)} → ${game.rig.pitch.toFixed(2)}`);
}

// ── 2. a full 360° sweep stays a circle ───────────────────────────────────
const radii: number[] = [];
for (let i = 0; i < 8; i++) {
  game.rig.applyLook(new THREE.Vector2(-0.785, 0));
  settle(20);
  radii.push(distance());
}
const spread = Math.max(...radii) - Math.min(...radii);
check('360° sweep stays on one circle', spread < 1.3, `radius spread ${spread.toFixed(2)} m`);

// ── 3. next to a building the boom shortens, the orbit still works ────────
game.player.setPosition(677, 0, -34);
game.player.faceYaw(Math.PI);
// угол задаём явно: иначе результат зависит от того, куда камеру увели
// предыдущие проверки
// В этой точке витрина стоит вплотную к спине: свободно только 45–135°.
// Ставим камеру в открытую четверть и уводим драгом ещё дальше в неё —
// иначе проверка зависит от того, куда камеру увели предыдущие тесты.
game.rig.yaw = Math.PI / 4;
game.rig.pitch = 0.16;
game.rig.setFollow(new THREE.Vector3(677, 1.35, -34), true);
settle(30);
const wallA0 = azimuth();
game.rig.applyLook(new THREE.Vector2(0.8, 0));
settle(45);
const wallA1 = azimuth();
const wallTurn = Math.atan2(Math.sin(wallA1 - wallA0), Math.cos(wallA1 - wallA0));
check('orbit still turns next to a shop front', Math.abs(Math.abs(wallTurn) - 0.8) < 0.3, `${wallTurn.toFixed(2)} rad`);
check('boom shortens instead of clipping into the wall', distance() < 4.6, `${distance().toFixed(2)} m`);
check('camera stays outside the character against the wall', distance() > 0.9, `${distance().toFixed(2)} m`);
// ── 4. pitch is clamped and the camera stays above the floor ──────────────
// look.y < 0 — это драг мыши вниз: камера поднимается и смотрит вниз.
game.rig.applyLook(new THREE.Vector2(0, -40));
settle(20);
check('pitch is clamped looking down (camera high)', game.rig.pitch <= 1.001, game.rig.pitch.toFixed(2));
game.rig.applyLook(new THREE.Vector2(0, 40));
settle(20);
check('pitch is clamped looking up (camera low)', game.rig.pitch >= -0.63, game.rig.pitch.toFixed(2));
// нижний предел теперь задаёт пол: камера упирается в него углом, а не
// сползает вдоль пола, поэтому угол «снизу» есть, но небольшой
check('camera can swing below the eye line', game.rig.pitch < -0.2, game.rig.pitch.toFixed(2));

// ── 5. player look wins over a scripted cut, and yaw stays bounded ─────────
game.rig.follow();
game.rig.cutTo(new THREE.Vector3(0, 3, 30), new THREE.Vector3(0, 1, 20));
game.rig.applyLook(new THREE.Vector2(0.5, 0));
check('a drag takes the camera back from a cutscene', game.rig.mode === 'follow', game.rig.mode);
const yawBefore = game.rig.yaw;
game.rig.cutTo(new THREE.Vector3(0, 3, 30), new THREE.Vector3(0, 1, 20));
check('a scripted cut cannot steal it back immediately', game.rig.mode === 'follow', game.rig.mode);
game.rig.applyLook(new THREE.Vector2(200, 0));
check('yaw is wrapped into [-PI, PI]', Math.abs(game.rig.yaw) <= Math.PI + 0.001, game.rig.yaw.toFixed(2));
void yawBefore;
check('camera stays above the floor', cam().y > playerPos().y + 0.2, `y=${cam().y.toFixed(2)}`);

// ── 6. нижняя половина орбиты — дуга, а не скольжение по полу ────────────
game.rig.follow();
game.rig.setTargetDistance(4.4);
settle(60);
const radius = () => {
  const c = cam();
  const p = playerPos();
  const px = p.x;
  const py = p.y + 1.32 + 0.55;
  const pz = p.z;
  return Math.hypot(c.x - px, c.y - py, c.z - pz);
};
const groundY = playerPos().y + 0.55;
const radiiDown: number[] = [];
let lowest = Infinity;
for (let i = 0; i < 12; i++) {
  // look.y > 0 — драг мыши вверх: камера опускается к полу
  game.rig.applyLook(new THREE.Vector2(0, 0.25));
  settle(12);
  radiiDown.push(radius());
  lowest = Math.min(lowest, cam().y);
}
check('camera stops at the floor instead of sliding along it', lowest >= groundY - 0.03, `y=${lowest.toFixed(2)} ≥ ${groundY.toFixed(2)}`);
const spreadDown = Math.max(...radiiDown.slice(2)) - Math.min(...radiiDown.slice(2));
check('orbit stays a sphere down to the floor stop', spreadDown < 0.35, `radius spread ${spreadDown.toFixed(2)} m`);

// ── 7. стена между точкой вращения и камерой не пропускает взгляд сквозь ──
{
  const { CameraRig } = await import('../src/systems/camera');
  const rig = new CameraRig(1.6);
  rig.colliders = [{ kind: 'box', x1: 0.6, x2: 4, z1: -2, z2: 2, h: 6 } as never];
  rig.yaw = Math.PI / 2; // камера уходит вбок, как раз за стену
  rig.pitch = 0;
  rig.dist = rig.targetDist = 4.4;
  rig.minY = -10;
  rig.setFollow(new THREE.Vector3(0, 1.32, 0), true);
  for (let i = 0; i < 60; i++) rig.update(1 / 60, new THREE.Vector3(0, 1.32, 0), 0);
  const c = rig.camera.position;
  check('a wall between pivot and camera keeps the camera on our side', c.x < 0.9, `x=${c.x.toFixed(2)}`);
  check('boom still leaves room around the character', c.length() > 0.5, `${c.length().toFixed(2)} m`);
}

// ── 8. камера не переворачивается, когда смотрит почти вертикально ────────
{
  const { CameraRig } = await import('../src/systems/camera');
  const rig = new CameraRig(1.6);
  rig.minY = -50;
  rig.dist = rig.targetDist = 4.4;
  const look = new THREE.Vector3(0, 1.3, 0);
  rig.setFollow(look, true);
  // рабочий диапазон камеры: от нижнего упора до почти вертикали (57°) —
  // здесь кадр обязан оставаться ровным на всём проезде
  let prevUp = new THREE.Vector3(0, 1, 0).applyQuaternion(rig.camera.quaternion);
  let maxJump = 0;
  for (const a of [0.1, 0.3, 0.5, 0.7, 0.85, 1.0]) {
    rig.mode = 'cutscene';
    // a — угол над горизонтом: 0.1 рад почти вровень, 1.0 рад почти сверху
    rig.cutTo(new THREE.Vector3(4.4 * Math.cos(a), 1.3 + 4.4 * Math.sin(a), 0.06), look, true);
    for (let i = 0; i < 30; i++) rig.update(1 / 60, look, 0);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(rig.camera.quaternion);
    maxJump = Math.max(maxJump, up.angleTo(prevUp));
    prevUp = up;
  }
  check('camera rolls smoothly through its whole range', maxJump < 0.35, `max roll jump ${maxJump.toFixed(2)} rad`);
  check('frame stays upright near the top of the range', prevUp.y > 0.25, `up.y=${prevUp.y.toFixed(2)}`);
  // камера в самой цели: lookAt не должен давать NaN
  rig.cutTo(new THREE.Vector3(0, 1.3, 0), look);
  for (let i = 0; i < 10; i++) rig.update(1 / 60, look, 0);
  const c = rig.camera.position;
  check('camera inside the target does not produce NaN', Number.isFinite(c.x) && Number.isFinite(c.y) && Number.isFinite(c.z), `${c.x.toFixed(2)},${c.y.toFixed(2)}`);
  const q = rig.camera.quaternion;
  check('camera orientation stays valid', Number.isFinite(q.x) && Number.isFinite(q.w), `q=${q.x.toFixed(2)},${q.w.toFixed(2)}`);
}

// ── 9. кадр «камера в точке взгляда» отводится в сторону ──────────────────
{
  const { CameraRig } = await import('../src/systems/camera');
  const rig = new CameraRig(1.6);
  rig.minY = -50;
  const look = new THREE.Vector3(2, 1.3, 3);
  rig.setFollow(look, true);
  rig.cutTo(new THREE.Vector3(2, 6, 3), look, true); // камера строго над целью
  for (let i = 0; i < 30; i++) rig.update(1 / 60, look, 0);
  const c = rig.camera.position;
  const flat = Math.hypot(c.x - look.x, c.z - look.z);
  check('a shot straight down is pushed off the vertical', flat > 1.1, `разнос ${flat.toFixed(2)} м`);
}

console.log(`\nCAMERA PROBE ${failed === 0 ? 'OK' : 'FAILED'} — ${ok} ok, ${failed} failed`);
if (failed > 0) process.exitCode = 1;
