/**
 * Integration smoke test without a real browser:
 * jsdom + software canvas + stubbed WebGL renderer drive the actual Game class
 * through all three chapters, clicking through dialogue and mini-games.
 */
import { JSDOM } from 'jsdom';
import { chapterCount } from '../src/story/chapters';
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
window.addEventListener = window.addEventListener.bind(window);
window.removeEventListener = window.removeEventListener.bind(window);

// fast-forward timers used by the game (cutscene cards, etc.)
const fastTimeout = (fn: () => void, ms = 0) => realSetTimeout(fn, Math.min(Math.ceil(ms * 0.02), 25));
g.setTimeout = fastTimeout as never;
(window as unknown as { setTimeout: typeof globalThis.setTimeout }).setTimeout = fastTimeout as never;

// manual requestAnimationFrame pump
const rafQueue: ((t: number) => void)[] = [];
g.requestAnimationFrame = ((cb: (t: number) => void) => { rafQueue.push(cb); return rafQueue.length; }) as never;
(window as unknown as { requestAnimationFrame: typeof globalThis.requestAnimationFrame }).requestAnimationFrame = g.requestAnimationFrame as never;

// canvas shim: every canvas is a software canvas with just enough DOM surface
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
const app = window.document.getElementById('app')!;
app.appendChild = (() => app) as never;

// stub renderer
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

const errors: string[] = [];
window.addEventListener('error', (e) => errors.push(`window error: ${(e as ErrorEvent).message}`));
process.on('unhandledRejection', (e) => errors.push(`unhandled rejection: ${String(e)}`));

const { Game } = await import('../src/game');

const game = new Game() as unknown as Record<string, any>;
game.save.settings.voice = false;

// ── boot
const bootPromise = game.boot();
for (let i = 0; i < 200; i++) {
  await sleep(1);
  const cb = rafQueue.shift();
  cb?.(performance.now());
  if (document.getElementById('boot') === null || (document.getElementById('boot') as HTMLElement).classList.contains('gone')) break;
}
await bootPromise;
await sleep(40);

const fail = (m: string) => { errors.push(m); console.error('  FAIL', m); };
const ok = (m: string) => console.log('  ok  ', m);

if (game.mode === 'menu') ok('boot → main menu'); else fail('expected menu mode, got ' + game.mode);
if (document.querySelectorAll('.menu-list .btn').length >= 4) ok('main menu rendered'); else fail('main menu buttons missing');

// ── play chapters
let endScreens = 0;
const clickScreenButton = () => {
  if (game.mode !== 'play') return false;
  const screens = document.querySelectorAll('.screen');
  if (!screens.length) return false;
  const btn = screens[screens.length - 1].querySelector('.menu-list .btn') as HTMLButtonElement | null;
  if (!btn) return false;
  endScreens++;
  btn.click();
  return true;
};

// ── photo mode + capture (real code path, software canvas)
try {
  game.player.setPosition(-4.4, 0, -22);
  game.player.faceYaw(Math.PI);
  game.rig.yaw = 0;
  game.photo.enter();
  const captured = game.photo.capture();
  game.photo.exit();
  if (captured && game.save.progress.photos.length >= 1) ok('photo captured and stored');
  else fail('photo capture did not store a photo');
} catch (e) {
  fail('photo capture threw: ' + (e as Error).message);
}

let shootHold = 0;
let lastChapter = -1;
void game.startChapter(0);

for (let frame = 0; frame < 6000; frame++) {
  await sleep(0);
  game.tick(0.05);

  if (game.dialogue.active) {
    const choice = document.querySelector('.choice') as HTMLButtonElement | null;
    if (choice) choice.click();
    else {
      game.dialogue.advance();
      if (game.dialogue.active) game.dialogue.advance();
    }
  }
  if (game.objective) {
    const o = game.objective;
    game.player.setPosition(o.pos.x, o.pos.y, o.pos.z);
  }
  if (game.photo.quest) {
    const q = game.photo.quest;
    game.photo.quest = null;
    q.resolve(q.need, 90);
  }
  if (game.basket.active) {
    shootHold++;
    game.input.shootHeld = shootHold % 14 < 7;
  }
  if (!game.dialogue.active) clickScreenButton();

  if (game.mode === 'menu' && game.save.progress.finished) break;
  if (frame % 2000 === 0 && frame > 0) {
    console.log(`       frame ${frame}: chapter ${game.save.progress.chapter}, dialog ${game.dialogue.active}, mode ${game.mode}`);
  }
}

// ── свободная прогулка: персонажи расходятся по расписанию ──
try {
  game.startFreeRoam();
  const npcs = (game as unknown as { npcs: Map<string, { char: { group: { position: { clone(): unknown; distanceTo(v: unknown): number } } } }> }).npcs;
  const before = new Map([...npcs].map(([id, n]) => [id, n.char.group.position.clone()]));
  for (let i = 0; i < 700; i++) game.tick(0.05);
  const moved = [...npcs].filter(([id, n]) => {
    const b = before.get(id);
    return b && (b as { distanceTo(v: unknown): number }).distanceTo(n.char.group.position) > 0.5;
  }).length;
  if (moved > 0) ok(`schedule moved ${moved} NPCs in free roam`);
  else fail('schedule did not move anyone in 35 seconds');
} catch (e) {
  fail('free roam schedule threw: ' + (e as Error).message);
}

// ── побочные задания: принятие, событие, сдача ──
try {
  const internals = game as unknown as {
    quests: { accept(id: string): boolean; status(id: string): string };
    questEvent(ev: unknown): void;
    claimQuest(id: string): void;
  };
  const accepted = internals.quests.accept('q_chips_warmup');
  internals.questEvent({ kind: 'basket', made: 3 });
  const ready = internals.quests.status('q_chips_warmup') === 'ready';
  internals.claimQuest('q_chips_warmup');
  const done = internals.quests.status('q_chips_warmup') === 'done';
  // доверие в прогоне уже на максимуме (100), поэтому награду проверяем по
  // достижению — оно выдаётся тем же вызовом claimQuest
  const saved = game.save.progress.quests.q_chips_warmup?.status === 'done';
  const ach = game.save.progress.achievements.includes('quest_first');
  if (accepted && ready && done && saved && ach) ok('side quest: accept → ready → claim (save, reward)');
  else fail(`side quest chain broke: accepted=${accepted} ready=${ready} done=${done} saved=${saved} ach=${ach}`);
} catch (e) {
  fail('side quest threw: ' + (e as Error).message);
}

const p = game.save.progress;
console.log('  progress:', JSON.stringify({
  ch1: !!p.flags.ch1_done, ch2: !!p.flags.ch2_done, ch3: !!p.flags.ch3_done, ch4: !!p.flags.ch4_done,
  chapters: chapterCount(),
  finished: p.finished, notes: p.notes.length, photos: p.photos.length,
  shots: p.stats.shots, bond: p.stats.bondChips, achievements: p.achievements.length,
  screens: endScreens, chapter: p.chapter,
}));
if (p.flags.ch1_done) ok('chapter 1 completed'); else fail('chapter 1 did not complete');
if (p.flags.ch2_done) ok('chapter 2 completed'); else fail('chapter 2 did not complete');
if (p.flags.ch3_done) ok('chapter 3 completed'); else fail('chapter 3 did not complete');
if (p.flags.ch4_done) ok('chapter 4 completed'); else fail('chapter 4 did not complete');
if (p.achievements.includes('exhibition')) ok('exhibition achievement unlocked'); else fail('exhibition achievement missing');
if (p.stats.shots > 0) ok('basketball shots were taken'); else fail('no basketball shots');
if (endScreens > 0) ok('chapter end screens appeared'); else fail('no chapter end screens');
if (document.getElementById('ui')!.children.length > 0) ok('UI is alive'); else fail('UI is empty');

const fatal = errors.filter((e) => !e.includes('not implemented') && !e.includes('fetch'));
if (fatal.length) {
  console.error('\nERRORS:\n' + fatal.join('\n'));
  process.exit(1);
}
console.log('\nDOM SMOKE OK');
process.exit(0);
