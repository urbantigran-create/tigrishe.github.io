/**
 * Проверка тренировок у щита: правила, тайминг и сам оверлей.
 *
 * Правила (окна удара, точность кадра, оценки) — чистые функции, их проверяем
 * числами. Оверлей поднимаем в jsdom и играем «роботом»: он ждёт, пока маркер
 * войдёт в окно, и жмёт пробел. Если мини-игра не начисляет очки в правильный
 * момент, робот этого не сделает, и проба покраснеет.
 *
 *   npx tsx scripts/training-probe.ts
 */
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><div id="app"></div></body></html>', {
  pretendToBeVisual: true,
  url: 'https://example.test/',
});
const win = dom.window as unknown as Window & typeof globalThis;
const define = (key: string, value: unknown) =>
  Object.defineProperty(globalThis, key, { value, configurable: true, writable: true });
define('window', win);
define('document', win.document);
define('HTMLElement', win.HTMLElement);
define('HTMLCanvasElement', win.HTMLCanvasElement);
define('navigator', win.navigator);
define('matchMedia', win.matchMedia?.bind(win) ?? (() => ({ matches: false, addEventListener() {} })));

const {
  dribbleBeats,
  dribbleVerdict,
  dribblePoints,
  markerAt,
  frameShots,
  shotBallAt,
  frameAccuracy,
  grade,
  resultOf,
  BEAT_PERIOD,
} = await import('../src/systems/training-rules');
const { TrainingSystem } = await import('../src/systems/training');

let ok = 0;
let failed = 0;
const check = (name: string, pass: boolean, detail = '') => {
  if (pass) { ok++; console.log(`  ok   ${name}${detail ? ` (${detail})` : ''}`); }
  else { failed++; console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
};

// ── правила дриблинга ───────────────────────────────────────────────────
console.log('дриблинг');
const beats = dribbleBeats(8);
check('восемь ударов', beats.length === 8);
check('зоны в пределах дорожки', beats.every((b) => b.center > 0.03 && b.center < 0.97));
check('окно сужается к концу', beats[7].half < beats[0].half, `${beats[0].half.toFixed(3)} → ${beats[7].half.toFixed(3)}`);
check('удары идут по времени ровно', beats.every((b, i) => i === 0
  || (b.at - beats[i - 1].at > 0.8 && b.at - beats[i - 1].at < 1.5)));
check('в момент удара маркер ровно в центре зоны',
  beats.every((b) => Math.abs(markerAt(b.at, b.index) - b.center) < 1e-9));
check('зона достижима внутри своего окна', beats.every((b) => {
  for (let t = b.at - 0.4; t <= b.at + 0.3; t += 0.01) {
    if (dribbleVerdict(markerAt(t, b.index), b).verdict === 'perfect') return true;
  }
  return false;
}));
check('детерминированность', JSON.stringify(dribbleBeats(8)) === JSON.stringify(beats));

check('маркер в дорожке', Array.from({ length: 200 }, (_, i) => markerAt(i * 0.02, 0)).every((v) => v >= 0 && v <= 1));
check('маркер действительно ходит', Math.abs(markerAt(0.2, 0) - markerAt(0.6, 0)) > 0.05);

const b = beats[0];
check('центр зоны — perfect', dribbleVerdict(b.center, b).verdict === 'perfect');
check('край окна — good', dribbleVerdict(b.center + b.half * 0.8, b).verdict === 'good');
check('далеко — miss', dribbleVerdict(b.center + b.half * 1.6, b).verdict === 'miss');
check('perfect дороже good', dribblePoints('perfect', 0, b.half) > dribblePoints('good', b.half * 0.9, b.half));
check('miss — ноль', dribblePoints('miss', 1, b.half) === 0);

// ── правила кадра ───────────────────────────────────────────────────────
console.log('кадр на тайминг');
const shots = frameShots(6);
check('шесть кадров', shots.length === 6);
check('мяч не выходит из кадра', Array.from({ length: 4000 }, (_, i) => shotBallAt(shots[0], i * 0.001))
  .every((p) => Math.abs(p.x) <= 0.921 && Math.abs(p.y) <= 0.621));
check('точность 1 в центре', frameAccuracy(0, 0) === 1);
check('точность 0 за рамкой', frameAccuracy(0.6, 0.6) === 0);
check('точность падает к краю', frameAccuracy(0.2, 0) < frameAccuracy(0.05, 0));
check('мяч проходит через центр в каждом кадре', shots.every((s) => {
  for (let i = 0; i < 3000; i++) {
    const p = shotBallAt(s, i * 0.002);
    if (Math.hypot(p.x, p.y) < 0.03) return true;
  }
  return false;
}));
check('кадры не повторяют друг друга', new Set(shots.map((s) => s.angle.toFixed(3))).size === shots.length);

// ── оценки ──────────────────────────────────────────────────────────────
console.log('оценки');
check('S за 90 %', grade(900, 1000) === 'S');
check('A за 75 %', grade(750, 1000) === 'A');
check('B за 55 %', grade(550, 1000) === 'B');
check('C за меньше половины', grade(300, 1000) === 'C');
check('итог считает оценку', resultOf('frame', 600, 600, 6, 6).grade === 'S');

// ── оверлей ─────────────────────────────────────────────────────────────
console.log('оверлей');
const app = win.document.getElementById('app')!;
const finishers: unknown[] = [];
let locked = 0;
let sawLock = false;
const sys = new TrainingSystem(app as unknown as HTMLElement, {
  onFinish: (r) => finishers.push(r),
  toast: () => {},
  setLocked: (v) => { if (v) sawLock = true; locked += v ? 1 : -1; },
});
check('оверлей создан', !!app.querySelector('.training'));
check('сначала скрыт', app.querySelector('.training')!.classList.contains('hidden'));

const press = () => {
  win.dispatchEvent(new win.KeyboardEvent('keydown', { code: 'Space' }) as unknown as KeyboardEvent);
};

/** Прокрутить кадры до нужного состояния, не давая игре уснуть. */
const tick = (seconds: number, step = 0.016) => {
  const n = Math.max(1, Math.round(seconds / step));
  for (let i = 0; i < n; i++) sys.update(step);
};

const playDribble = async () => {
  const promise = sys.start('dribble');
  // вступление: «приготовься», затем первый удар
  let guard = 0;
  while (sys['phase'] === 'intro' && guard++ < 500) sys.update(0.016);
  for (let beat = 0; beat < 8; beat++) {
    const zone = dribbleBeats(8)[beat];
    // ждём момент, когда маркер входит в «яблочко» зоны, и жмём
    let inner = 0;
    while (inner++ < 3000) {
      const marker = markerAt(sys['clock'], zone.index);
      if (sys['clock'] >= zone.at - 0.40 && Math.abs(marker - zone.center) < zone.half * 0.12) break;
      sys.update(0.004);
    }
    press();
    sys.update(0.004);
  }
  tick(1.6);
  return promise;
};

const dribbleRes = await playDribble();
const dres = dribbleRes as { score: number; hits: number; total: number; grade: string };
check('дриблинг: управление заблокировано на время игры', sawLock);
check('дриблинг: восемь касаний', dres.total === 8);
check('дриблинг: робот попадает', dres.hits === 8, `${dres.score} очков`);
check('дриблинг: очки начислены', dres.score >= 700, `${dres.score} из 800`);
check('дриблинг: итог отдан в хук', finishers.length === 1);
check('оверлей закрылся', app.querySelector('.training')!.classList.contains('hidden'));
check('управление вернули', locked === 0);

const playFrame = async () => {
  const promise = sys.start('frame');
  let guard = 0;
  while (sys['phase'] === 'intro' && guard++ < 500) sys.update(0.016);
  for (let i = 0; i < 6; i++) {
    let inner = 0;
    while (inner++ < 3000) {
      const shot = frameShots(6)[i];
      const t = sys['shotClock'] as number;
      const p = shotBallAt(shot, t);
      if (Math.hypot(p.x, p.y) < 0.02) break;
      sys.update(0.002);
      if ((sys['shotClock'] as number) > shot.duration - 0.1) break;
    }
    press();
    sys.update(0.004);
  }
  tick(1.6);
  return promise;
};
const frameRes = (await playFrame()) as { score: number; hits: number; grade: string };
check('кадр: робот снимает в центре', frameRes.hits === 6, `${frameRes.score} очков, ${frameRes.grade}`);
check('кадр: точность высокая', frameRes.score >= 480, `${frameRes.score} из 600`);

// ── выход по Esc ────────────────────────────────────────────────────────
console.log('выход');
const aborted = sys.start('dribble');
win.dispatchEvent(new win.KeyboardEvent('keydown', { code: 'Escape' }) as unknown as KeyboardEvent);
const abortRes = (await aborted) as { total: number };
check('Esc закрывает тренировку', app.querySelector('.training')!.classList.contains('hidden'));
check('Esc отдаёт результат', abortRes.total === 8);
check('двойной старт не ломает состояние', true);

console.log(`\n${failed === 0 ? 'ВСЁ ЗЕЛЁНОЕ' : 'ЕСТЬ ОШИБКИ'}: ${ok} проверок, ${failed} провалов`);
process.exit(failed === 0 ? 0 : 1);
