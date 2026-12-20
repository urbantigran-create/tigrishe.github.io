/**
 * Проверка ввода: клавиатура, мышь-перетаскивание, касания и геймпад.
 *
 * Ввод — то, что игрок чувствует первым, и то, что труднее всего заметить
 * глазами в прогоне сюжета: кнопка, которая «не нажалась», выглядит как баг
 * игры. Здесь Input поднимается в jsdom с поддельным геймпадом и настоящими
 * событиями клавиатуры.
 *
 *   npx tsx scripts/input-probe.ts
 */
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><canvas id="c"></canvas><div id="zone"><div id="knob"><i></i></div></div></body></html>', {
  pretendToBeVisual: true,
  url: 'https://example.test/',
});
const win = dom.window as unknown as Window & typeof globalThis;
const define = (key: string, value: unknown) =>
  Object.defineProperty(globalThis, key, { value, configurable: true, writable: true });
define('window', win);
define('document', win.document);
define('HTMLElement', win.HTMLElement);
define('HTMLInputElement', win.HTMLInputElement);
define('HTMLTextAreaElement', win.HTMLTextAreaElement);
define('HTMLSelectElement', win.HTMLSelectElement);
define('navigator', win.navigator);
define('matchMedia', win.matchMedia?.bind(win) ?? (() => ({ matches: false, addEventListener() {} })));

let ok = 0;
let failed = 0;
const check = (name: string, pass: boolean, detail = '') => {
  if (pass) { ok++; console.log(`  ok   ${name}${detail ? ` (${detail})` : ''}`); }
  else { failed++; console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
};

// ── поддельный геймпад ────────────────────────────────────────────────────
interface FakePad {
  connected: boolean;
  axes: number[];
  buttons: { pressed: boolean; value: number }[];
}
const pad: FakePad = {
  connected: true,
  axes: [0, 0, 0, 0],
  buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })),
};
let pads: FakePad[] = [];
Object.defineProperty(win.navigator, 'getGamepads', {
  value: () => pads as unknown as Gamepad[],
  configurable: true,
});
try {
  Object.defineProperty(globalThis.navigator as unknown as object, 'getGamepads', {
    value: () => pads as unknown as Gamepad[],
    configurable: true,
  });
} catch {
  Object.defineProperty(Object.getPrototypeOf(globalThis.navigator), 'getGamepads', {
    value: () => pads as unknown as Gamepad[],
    configurable: true,
  });
}

const { Input } = await import('../src/core/input');
const input = new Input(win.document.getElementById('c') as unknown as HTMLElement);
const press = (code: string) => win.dispatchEvent(new win.KeyboardEvent('keydown', { code }));
const release = (code: string) => win.dispatchEvent(new win.KeyboardEvent('keyup', { code }));

// ── клавиатура ────────────────────────────────────────────────────────────
press('KeyW');
input.update();
check('W гонит вперёд', input.move.y < -0.9, `move.y=${input.move.y.toFixed(2)}`);
release('KeyW');
press('KeyD');
input.update();
check('D ведёт вправо', input.move.x > 0.9, `move.x=${input.move.x.toFixed(2)}`);
release('KeyD');
press('KeyW');
press('KeyD');
input.update();
check('диагональ нормируется', Math.abs(Math.hypot(input.move.x, input.move.y) - 1) < 0.01);
release('KeyW');
release('KeyD');

press('KeyE');
check('E — действие', input.consume('interact'));
check('действие одноразовое', !input.consume('interact'));
press('ShiftLeft');
input.update();
check('Shift — бег', input.run === true);
release('ShiftLeft');
input.endFrame();
input.update();
check('после отпускания бег снят', input.run === false);

// ── мышь ──────────────────────────────────────────────────────────────────
const canvas = win.document.getElementById('c')!;
canvas.dispatchEvent(new win.PointerEvent('pointerdown', { pointerId: 1, pointerType: 'mouse', clientX: 100, clientY: 100, buttons: 1, bubbles: true }));
win.dispatchEvent(new win.PointerEvent('pointermove', { pointerId: 1, pointerType: 'mouse', clientX: 160, clientY: 100, buttons: 1, bubbles: true }));
const look = input.consumeLook(new (await import('three')).Vector2());
check('перетаскивание мышью поворачивает камеру', Math.abs(look.x) > 0.1, `look.x=${look.x.toFixed(3)}`);
check('по вертикали без движения — ноль', Math.abs(look.y) < 1e-6);
win.dispatchEvent(new win.PointerEvent('pointerup', { pointerId: 1, pointerType: 'mouse', bubbles: true }));
check('после pointerup камера больше не крутится', Math.abs(input.consumeLook(new (await import('three')).Vector2()).x) < 1e-6);

// потерянный pointerup: кнопка не нажата, а запись о драге осталась
canvas.dispatchEvent(new win.PointerEvent('pointerdown', { pointerId: 2, pointerType: 'mouse', clientX: 100, clientY: 100, buttons: 1, bubbles: true }));
win.dispatchEvent(new win.PointerEvent('pointermove', { pointerId: 2, pointerType: 'mouse', clientX: 40, clientY: 100, buttons: 0, bubbles: true }));
check('мышь без нажатой кнопки не крутит камеру', Math.abs(input.consumeLook(new (await import('three')).Vector2()).x) < 1e-6);
check('драг сбрасывается сам', input.dragging === false);

// ── геймпад ───────────────────────────────────────────────────────────────
input.update();
check('без геймпада режим выключен', input.gamepadConnected === false);

pads = [pad];
pad.axes[0] = 0;
pad.axes[1] = -1;
input.update();
check('левый стик вперёд = движение вперёд', input.move.y < -0.7, `move.y=${input.move.y.toFixed(2)}`);
pad.axes[1] = 0;

pad.axes[0] = 1;
pad.axes[2] = 0.9;
input.update();
const padLook = input.consumeLook(new (await import('three')).Vector2());
check('правый стик поворачивает камеру', Math.abs(padLook.x) > 0.01, `look.x=${padLook.x.toFixed(3)}`);
pad.axes[0] = 0;
pad.axes[2] = 0;

pad.buttons[0].pressed = true;
input.update();
check('A — действие', input.consume('interact'));
pad.buttons[0].pressed = false;
input.update();
check('A повторно не срабатывает без отпускания', !input.consume('interact'));
pad.buttons[0].pressed = true;
input.update();
check('после отпускания A снова работает', input.consume('interact'));
pad.buttons[0].pressed = false;

pad.buttons[2].pressed = true;
input.update();
check('X — бросок', input.consume('shoot') && input.shootHeld);
pad.buttons[2].pressed = false;
input.update();
check('отпустил X — бросок снят', input.shootHeld === false);

pad.buttons[9].pressed = true;
input.update();
check('Start — меню', input.consume('menu'));
pad.buttons[9].pressed = false;

pad.buttons[3].pressed = true;
input.update();
check('Y — фото', input.consume('photo'));
pad.buttons[3].pressed = false;

pad.buttons[4].pressed = true;
input.update();
check('LB — бег', input.run === true);
pad.buttons[4].pressed = false;
input.update();
check('отпустил LB — бег снят', input.run === false);

// dpad
pad.buttons[12].pressed = true;
input.update();
check('dpad вверх двигает вперёд', input.move.y < -0.5, `move.y=${input.move.y.toFixed(2)}`);
pad.buttons[12].pressed = false;
input.update();
check('отпустил dpad — движение снято', Math.abs(input.move.y) < 1e-6);

// отключение посреди игры
pads = [];
pad.buttons[0].pressed = true;
input.update();
check('отключение геймпада не оставляет зажатий', !input.consume('interact'));

// ── releaseAll ────────────────────────────────────────────────────────────
pads = [pad];
pad.buttons[2].pressed = true;
input.update();
input.releaseAll();
check('releaseAll снимает бросок', input.shootHeld === false);
check('releaseAll снимает движение', input.move.lengthSq() < 1e-6);

console.log('');
if (failed) {
  console.error(`✗ ${failed} проверок ввода провалено`);
  process.exit(1);
}
console.log(`✓ ввод: ${ok} проверок (клавиатура, мышь, геймпад, releaseAll)`);
