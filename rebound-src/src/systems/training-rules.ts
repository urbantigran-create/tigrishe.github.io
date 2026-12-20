/**
 * Правила тренировочных мини-игр — отдельно от графики.
 *
 * Всё, что решает «попал / не попал» и «какая оценка», живёт здесь чистыми
 * функциями: их можно проверить в `scripts/training-probe.ts` без браузера и
 * без холста. Сама мини-игра (`training.ts`) только рисует и слушает клавиши.
 */

export type TrainingMode = 'dribble' | 'frame';
export type Grade = 'S' | 'A' | 'B' | 'C';
export type TapVerdict = 'perfect' | 'good' | 'miss';

export interface TrainingResult {
  mode: TrainingMode;
  score: number;
  max: number;
  grade: Grade;
  hits: number;
  total: number;
}

/** Детерминированный генератор: одна и та же тренировка для всех прогонов. */
export function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ═══ дриблинг ════════════════════════════════════════════════════════════
//
// Дорожка 0…1, маркер-мяч ходит по ней туда-обратно. У каждого удара своя
// зона: попал в середину — perfect, в край — good, промахнулся — miss.

export interface DribbleBeat {
  /** Номер удара, с нуля. */
  index: number;
  /** Центр зоны на дорожке, 0…1. */
  center: number;
  /** Полуширина зоны (доля дорожки). */
  half: number;
  /** Сколько секунд от начала даётся на удар. */
  at: number;
}

export const BEAT_PERIOD = 1.15;
/** Маркер доходит от края до края за это время; на каждый удар ускоряется. */
export const BEAT_SWEEP = 1.15;

/**
 * Моменты, когда маркер проходит точку `center` при ударе номер `index`.
 *
 * Маркер ходит треугольной волной, поэтому время обращается точно: берём
 * желаемую позицию в дорожке и получаем две серии проходов (туда и обратно).
 * Так зону можно ставить где угодно, а не только там, где маркер случайно
 * оказался: раньше восемь ударов подряд собирались в середине дорожки.
 */
export function crossings(center: number, index: number): number[] {
  const speed = 0.55 + index * 0.03;
  const u = Math.min(0.999, Math.max(0.001, (center - 0.5) / 0.92 + 0.5));
  const out: number[] = [];
  for (let k = 0; k < 24; k++) {
    for (const p of [2 * k + (1 - u), 2 * k + (1 + u)]) out.push(p / (2 * speed));
  }
  return out.sort((a, b) => a - b);
}

export function dribbleBeats(count = 8, seed = 7): DribbleBeat[] {
  const rand = rng(seed);
  const beats: DribbleBeat[] = [];
  let prevAt = 0;
  for (let i = 0; i < count; i++) {
    const half = Math.max(0.045, 0.085 - i * 0.004);
    // зону выбираем сами — по всей дорожке, но не у самых краёв, где маркер
    // разворачивается и «залипает»
    const center = 0.14 + rand() * 0.72;
    const target = prevAt + BEAT_PERIOD;
    const options = crossings(center, i).filter((t) => t > prevAt + 0.8 && t < prevAt + 2.0);
    const at = options.length
      ? options.reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a))
      : target;
    beats.push({ index: i, center, half, at });
    prevAt = at;
  }
  return beats;
}

/** Положение маркера в момент `time` (0…1, треугольная волна по дорожке). */
export function markerAt(time: number, index: number): number {
  // герц: каждый удар чуть быстрее. 0.55 Гц — маркер проходит зону первого
  // удара примерно за 0.27 с, «яблочко» — за 0.09 с: сложно, но честно.
  const speed = 0.55 + index * 0.03;
  const phase = time * speed * 2;
  const tri = Math.abs(1 - (phase % 2)); // 0 → 1 → 0
  return 0.5 + (tri - 0.5) * 0.92;
}

/** Опоздание/спешка относительно момента удара: за это дают miss. */
export const BEAT_EARLY = 0.45;
export const BEAT_LATE = 0.34;

/** Попадает ли нажатие во временное окно удара. */
export function inBeatWindow(time: number, beat: DribbleBeat): boolean {
  return time >= beat.at - BEAT_EARLY && time <= beat.at + BEAT_LATE;
}

export function dribbleVerdict(marker: number, beat: DribbleBeat): { verdict: TapVerdict; delta: number } {
  const delta = Math.abs(marker - beat.center);
  if (delta <= beat.half * 0.34) return { verdict: 'perfect', delta };
  if (delta <= beat.half) return { verdict: 'good', delta };
  return { verdict: 'miss', delta };
}

export function dribblePoints(verdict: TapVerdict, delta: number, half: number): number {
  if (verdict === 'perfect') return 100;
  if (verdict === 'good') {
    // ближе к центру окна — больше очков, на краю окна 45
    const k = Math.min(1, Math.max(0, (delta - half * 0.34) / (half * 0.66)));
    return Math.round(100 - 55 * k);
  }
  return 0;
}

// ═══ кадр на тайминг ═════════════════════════════════════════════════════
//
// В кадре летит мяч, в центре — рамка фокуса. Нажимать надо в тот момент,
// когда мяч ближе всего к центру: точность = 1 − расстояние / радиус.

export interface FrameShot {
  index: number;
  /** Угол прямой, по которой мяч пролетает через центр кадра, радианы. */
  angle: number;
  /** Частота проходов, герц: мяч дважды за период оказывается в центре. */
  speed: number;
  /** Сдвиг фазы, чтобы кадры не были одинаковыми. */
  phase: number;
  /** Сколько секунд отдано на кадр. */
  duration: number;
}

export function frameShots(count = 6, seed = 11): FrameShot[] {
  const rand = rng(seed);
  const shots: FrameShot[] = [];
  for (let i = 0; i < count; i++) {
    // Прямая через центр: мяч гарантированно оказывается в «яблочке», и всё
    // решает тайминг, а не случайность — иначе часть кадров непроходима.
    shots.push({
      index: i,
      angle: rand() * Math.PI * 2,
      speed: 0.30 + rand() * 0.22 + i * 0.02,
      phase: rand() * Math.PI * 2,
      duration: 2.6,
    });
  }
  return shots;
}

/** Положение мяча в кадре, −1…1 (0 — центр). */
export function shotBallAt(shot: FrameShot, t: number): { x: number; y: number } {
  const s = Math.sin(t * Math.PI * 2 * shot.speed + shot.phase);
  return {
    x: Math.cos(shot.angle) * s * 0.92,
    y: Math.sin(shot.angle) * s * 0.62,
  };
}

/** Насколько «в центре» кадр: 1 — мяч в яблочке, 0 — за радиусом рамки. */
export function frameAccuracy(x: number, y: number, radius = 0.42): number {
  const d = Math.hypot(x, y);
  if (d >= radius) return 0;
  return 1 - d / radius;
}

// ═══ итоги ═══════════════════════════════════════════════════════════════

export function grade(score: number, max: number): Grade {
  const k = max > 0 ? score / max : 0;
  if (k >= 0.9) return 'S';
  if (k >= 0.72) return 'A';
  if (k >= 0.5) return 'B';
  return 'C';
}

export function resultOf(mode: TrainingMode, score: number, max: number, hits: number, total: number): TrainingResult {
  return { mode, score, max, grade: grade(score, max), hits, total };
}
