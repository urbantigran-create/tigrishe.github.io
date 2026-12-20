/**
 * Тренировки у щита: дриблинг и «кадр на тайминг».
 *
 * Обе мини-игры — один оверлей с холстом 2D. Правила лежат в
 * `training-rules.ts` (чистые функции и проверяются пробой), здесь только
 * ввод, тайминг кадров, отрисовка и переходы состояний.
 *
 *   const res = await training.start('dribble');
 *
 * Пока игра активна, `active` истинно: игровой цикл в это время не двигает
 * героя и не показывает подсказки взаимодействия.
 */
import { ls, pick, t } from '../core/i18n';
import {
  BEAT_PERIOD,
  dribbleBeats,
  inBeatWindow,
  dribblePoints,
  dribbleVerdict,
  frameAccuracy,
  frameShots,
  markerAt,
  resultOf,
  shotBallAt,
  type DribbleBeat,
  type FrameShot,
  type TrainingMode,
  type TrainingResult,
} from './training-rules';

export interface TrainingHooks {
  onFinish: (res: TrainingResult) => void;
  toast: (text: string, ms?: number) => void;
  /** Блокировка управления на время тренировки. */
  setLocked: (locked: boolean) => void;
  /** Короткий звук попадания/промаха, если движок звука готов. */
  sfx?: (kind: 'hit' | 'miss' | 'tick' | 'end') => void;
}

type Phase = 'idle' | 'intro' | 'play' | 'reveal' | 'done';

const CARD_W = 760;
const CARD_H = 420;

export class TrainingSystem {
  active = false;
  mode: TrainingMode = 'dribble';

  private root: HTMLElement;
  private card!: HTMLElement;
  private canvas!: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null = null;
  private titleEl!: HTMLElement;
  private subEl!: HTMLElement;
  private footEl!: HTMLElement;
  private phase: Phase = 'idle';
  private clock = 0;
  private lastVerdict = '';
  private flash = 0;

  // дриблинг
  private beats: DribbleBeat[] = [];
  private beatIndex = 0;
  private hits = 0;
  private score = 0;
  private max = 0;

  // кадр
  private shots: FrameShot[] = [];
  private shotIndex = 0;
  private shotClock = 0;
  private trail: { x: number; y: number; age: number }[] = [];

  private resolve: ((r: TrainingResult) => void) | null = null;
  private pending: TrainingResult | null = null;
  private onKey = (e: KeyboardEvent) => this.key(e);
  private onPointer = (e: Event) => {
    if (!this.active) return;
    e.preventDefault();
    this.tap();
  };

  constructor(root: HTMLElement, private readonly hooks: TrainingHooks) {
    this.root = document.createElement('div');
    this.root.className = 'training hidden';
    this.card = document.createElement('div');
    this.card.className = 'training-card';
    this.titleEl = document.createElement('div');
    this.titleEl.className = 'training-title';
    this.subEl = document.createElement('div');
    this.subEl.className = 'training-sub';
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'training-canvas';
    this.canvas.width = CARD_W;
    this.canvas.height = CARD_H;
    this.footEl = document.createElement('div');
    this.footEl.className = 'training-foot';
    this.card.append(this.titleEl, this.subEl, this.canvas, this.footEl);
    this.root.append(this.card);
    root.append(this.root);
    this.ctx = this.canvas.getContext('2d');
    this.canvas.addEventListener('pointerdown', this.onPointer);
  }

  /** Открыть тренировку и дождаться итога. Повторный вызов во время игры — no-op. */
  start(mode: TrainingMode): Promise<TrainingResult> {
    if (this.active) return Promise.resolve(resultOf(mode, 0, 1, 0, 0));
    this.active = true;
    this.mode = mode;
    this.phase = 'intro';
    this.clock = 0;
    this.score = 0;
    this.hits = 0;
    this.beatIndex = 0;
    this.shotIndex = 0;
    this.shotClock = 0;
    this.trail = [];
    this.lastVerdict = '';
    this.flash = 0;
    this.pending = null;
    this.beats = dribbleBeats(8);
    this.shots = frameShots(6);
    this.max = mode === 'dribble' ? this.beats.length * 100 : this.shots.length * 100;
    this.root.classList.remove('hidden');
    window.addEventListener('keydown', this.onKey);
    this.hooks.setLocked(true);
    this.titleEl.textContent = mode === 'dribble' ? t('train.dribble') : t('train.frame');
    this.subEl.textContent = mode === 'dribble' ? t('train.dribble_sub') : t('train.frame_sub');
    this.footEl.textContent = t('train.start_hint');
    return new Promise((res) => { this.resolve = res; });
  }

  close() {
    if (!this.active) return;
    window.removeEventListener('keydown', this.onKey);
    this.root.classList.add('hidden');
    this.active = false;
    this.phase = 'idle';
    this.hooks.setLocked(false);
  }

  /** Вызывается из игрового цикла: `dt` в секундах. */
  update(dt: number) {
    if (!this.active) return;
    // clamp: вкладка в фоне не должна «перескакивать» удары
    const step = Math.min(0.05, Math.max(0, dt));
    this.clock += step;
    this.flash = Math.max(0, this.flash - step * 2.2);

    if (this.phase === 'intro') {
      if (this.clock > 1.6) {
        this.phase = 'play';
        this.clock = 0;
        this.shotClock = 0;
        this.footEl.textContent = this.mode === 'dribble' ? t('train.tap_hint') : t('train.shoot_hint');
      }
    } else if (this.phase === 'play') {
      if (this.mode === 'dribble') {
        // маркер пропустил удар — это промах, тренировка идёт дальше
        const beat = this.beats[this.beatIndex];
        if (beat && this.clock > beat.at + 0.34) this.missBeat();
        if (this.beatIndex >= this.beats.length) this.finishPlay();
      } else {
        this.shotClock += step;
        for (const p of this.trail) p.age += step;
        this.trail = this.trail.filter((p) => p.age < 0.9);
        const shot = this.shots[this.shotIndex];
        if (shot) {
          const ball = shotBallAt(shot, this.shotClock);
          this.trail.push({ x: ball.x, y: ball.y, age: 0 });
          if (this.shotClock >= shot.duration) this.shot(false, 0);
        }
        if (this.shotIndex >= this.shots.length) this.finishPlay();
      }
    } else if (this.phase === 'reveal') {
      // итог показываем ~1.2 с и закрываемся сами: игрок возвращается к щиту
      // без лишнего «нажми пробел», иначе оверлей висит поверх игры
      if (this.clock > 1.2) this.finishNow();
    }
    this.draw();
  }

  // ── ввод ──────────────────────────────────────────────────────────────
  private key(e: KeyboardEvent) {
    if (!this.active) return;
    if (e.code === 'Escape') {
      e.preventDefault();
      this.abort();
      return;
    }
    if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE') {
      e.preventDefault();
      if (e.repeat) return;
      this.tap();
    }
  }

  private tap() {
    if (!this.active) return;
    if (this.phase === 'intro') {
      this.phase = 'play';
      this.clock = 0;
      this.shotClock = 0;
      this.footEl.textContent = this.mode === 'dribble' ? t('train.tap_hint') : t('train.shoot_hint');
      return;
    }
    if (this.phase === 'reveal' || this.phase === 'done') {
      this.finishNow();
      return;
    }
    if (this.phase !== 'play') return;
    if (this.mode === 'dribble') this.tapDribble();
    else this.tapFrame();
  }

  private tapDribble() {
    const beat = this.beats[this.beatIndex];
    if (!beat) return;
    // слишком рано — это не «попал», иначе тренировку можно пройти, просто
    // зажав пробел: очки начислялись бы за любое нажатие в нужной точке
    if (!inBeatWindow(this.clock, beat)) {
      this.score += 0;
      this.lastVerdict = t('train.miss');
      this.hooks.sfx?.('miss');
      this.beatIndex++;
      if (this.beatIndex >= this.beats.length) this.finishPlay();
      return;
    }
    const marker = markerAt(this.clock, beat.index);
    const { verdict, delta } = dribbleVerdict(marker, beat);
    const pts = dribblePoints(verdict, delta, beat.half);
    this.score += pts;
    if (verdict !== 'miss') {
      this.hits++;
      this.lastVerdict = verdict === 'perfect' ? t('train.perfect') : t('train.good');
      this.flash = 1;
      this.hooks.sfx?.('hit');
    } else {
      this.lastVerdict = t('train.miss');
      this.hooks.sfx?.('miss');
    }
    this.beatIndex++;
    if (this.beatIndex >= this.beats.length) this.finishPlay();
  }

  private missBeat() {
    this.lastVerdict = t('train.miss');
    this.hooks.sfx?.('miss');
    this.beatIndex++;
    if (this.beatIndex >= this.beats.length) this.finishPlay();
  }

  private tapFrame() {
    const shot = this.shots[this.shotIndex];
    if (!shot) return;
    const ball = shotBallAt(shot, this.shotClock);
    const acc = frameAccuracy(ball.x, ball.y);
    this.shot(acc > 0, acc);
  }

  private shot(hit: boolean, acc: number) {
    const pts = Math.round(acc * 100);
    this.score += pts;
    if (hit) {
      this.hits++;
      this.lastVerdict = acc > 0.72 ? t('train.perfect') : t('train.good');
      this.flash = 1;
      this.hooks.sfx?.('hit');
    } else {
      this.lastVerdict = t('train.miss');
      this.hooks.sfx?.('miss');
    }
    this.shotIndex++;
    this.shotClock = 0;
    this.trail = [];
    if (this.shotIndex >= this.shots.length) this.finishPlay();
  }

  private finishPlay() {
    if (this.phase !== 'play') return;
    this.phase = 'reveal';
    this.clock = 0;
    const res = resultOf(this.mode, this.score, this.max, this.hits, this.mode === 'dribble' ? this.beats.length : this.shots.length);
    this.subEl.textContent = `${t('train.result')}: ${res.score} / ${res.max} · ${t('train.grade')} ${res.grade}`;
    this.footEl.textContent = t('train.close_hint');
    this.hooks.sfx?.('end');
    this.hooks.onFinish(res);
    this.pending = res;
  }

  /** Закрыть оверлей и отдать итог ожидающему `start()`. */
  private finishNow() {
    const res = this.pending ?? resultOf(this.mode, this.score, this.max, this.hits, this.mode === 'dribble' ? this.beats.length : this.shots.length);
    this.pending = null;
    this.close();
    const done = this.resolve;
    this.resolve = null;
    done?.(res);
  }

  private abort() {
    this.pending = null;
    this.close();
    const done = this.resolve;
    this.resolve = null;
    if (done) done(resultOf(this.mode, this.score, this.max, this.hits, this.mode === 'dribble' ? this.beats.length : this.shots.length));
  }

  // ── отрисовка ─────────────────────────────────────────────────────────
  private draw() {
    const ctx = this.ctx;
    if (!ctx) return;
    const w = CARD_W;
    const h = CARD_H;
    ctx.clearRect(0, 0, w, h);
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#20222b');
    bg.addColorStop(1, '#15161d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    if (this.mode === 'dribble') this.drawDribble(ctx, w, h);
    else this.drawFrame(ctx, w, h);

    // шкала счёта сверху
    ctx.fillStyle = '#f4efe6';
    ctx.font = '600 20px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${this.score} / ${this.max}`, 24, 36);
    ctx.textAlign = 'right';
    const done = this.mode === 'dribble' ? this.beatIndex : this.shotIndex;
    const total = this.mode === 'dribble' ? this.beats.length : this.shots.length;
    ctx.fillStyle = 'rgba(244,239,230,.6)';
    ctx.fillText(`${done} / ${total}`, w - 24, 36);

    // вердикт последнего касания
    if (this.lastVerdict && (this.phase === 'play' || this.phase === 'reveal')) {
      ctx.textAlign = 'center';
      ctx.font = '700 34px system-ui, sans-serif';
      ctx.fillStyle = this.lastVerdict === t('train.miss')
        ? 'rgba(226,108,108,.9)'
        : `rgba(143,211,214,${0.55 + 0.45 * this.flash})`;
      ctx.fillText(this.lastVerdict, w / 2, h - 34);
    }

    if (this.phase === 'intro') {
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(244,239,230,.92)';
      ctx.font = '700 44px system-ui, sans-serif';
      ctx.fillText(t('train.ready'), w / 2, h / 2 + 12);
    }
  }

  private drawDribble(ctx: CanvasRenderingContext2D, w: number, h: number) {
    const laneY = h / 2;
    const laneL = 60;
    const laneR = w - 60;
    const laneW = laneR - laneL;
    const toX = (v: number) => laneL + v * laneW;

    // дорожка
    ctx.strokeStyle = 'rgba(244,239,230,.18)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(laneL, laneY);
    ctx.lineTo(laneR, laneY);
    ctx.stroke();

    // Зоны: пройденные — еле заметные крестики, будущие — контур, текущая —
    // яркая рамка с «яблочком» внутри. Без этого дорожка читается как ряд
    // одинаковых серых прямоугольников и непонятно, куда бить.
    for (const b of this.beats) {
      const passed = b.index < this.beatIndex;
      const current = b.index === this.beatIndex;
      const halfPx = b.half * laneW;
      const x = toX(b.center);
      if (passed) {
        ctx.fillStyle = 'rgba(143,211,214,.30)';
        ctx.beginPath();
        ctx.arc(x, laneY + 40, 4, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }
      if (current) {
        ctx.fillStyle = 'rgba(143,211,214,.22)';
        ctx.fillRect(x - halfPx, laneY - 52, halfPx * 2, 104);
        ctx.fillStyle = 'rgba(143,211,214,.95)';
        ctx.fillRect(x - halfPx * 0.34, laneY - 52, halfPx * 0.68, 104);
        ctx.strokeStyle = 'rgba(244,239,230,.92)';
        ctx.lineWidth = 3;
        ctx.strokeRect(x - halfPx, laneY - 52, halfPx * 2, 104);
      } else {
        // будущие удары — только засечка: восемь полных рамок подряд
        // превращали дорожку в лесенку и мешали видеть текущую зону
        ctx.strokeStyle = 'rgba(244,239,230,.26)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, laneY + 30);
        ctx.lineTo(x, laneY + 46);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, laneY + 52, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(244,239,230,.22)';
        ctx.fill();
      }
    }

    // маркер-мяч
    const beat = this.beats[this.beatIndex];
    const marker = beat ? markerAt(this.clock, beat.index) : 0.5;
    const mx = toX(marker);
    const bounce = Math.abs(Math.sin(this.clock * 9)) * 26;
    const my = laneY - 8 - bounce;
    const r = 20;
    const grd = ctx.createRadialGradient(mx - 6, my - 8, 3, mx, my, r);
    grd.addColorStop(0, '#f6b17a');
    grd.addColorStop(1, '#c4632c');
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(mx, my, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,24,14,.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(mx, my, r, 0, Math.PI * 2);
    ctx.moveTo(mx - r, my);
    ctx.lineTo(mx + r, my);
    ctx.stroke();
    // тень на полу
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.beginPath();
    ctx.ellipse(mx, laneY + 44, 18 - bounce * 0.2, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  private drawFrame(ctx: CanvasRenderingContext2D, w: number, h: number) {
    const cx = w / 2;
    const cy = h / 2 + 6;
    const box = 320;
    const half = box / 2;
    // уголки видоискателя: полная рамка выглядит как таблица, уголки — как камера
    ctx.strokeStyle = 'rgba(244,239,230,.55)';
    ctx.lineWidth = 3;
    const armLen = 26;
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) {
      const x0 = cx + sx * half;
      const y0 = cy + sy * half;
      ctx.beginPath();
      ctx.moveTo(x0, y0 - sy * armLen);
      ctx.lineTo(x0, y0);
      ctx.lineTo(x0 - sx * armLen, y0);
      ctx.stroke();
    }

    // кольцо фокуса: его радиус — та же величина, что в правилах (0.42)
    ctx.strokeStyle = 'rgba(143,211,214,.95)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 0.42 * half, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([5, 9]);
    ctx.strokeStyle = 'rgba(244,239,230,.22)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - half, cy);
    ctx.lineTo(cx + half, cy);
    ctx.moveTo(cx, cy - half);
    ctx.lineTo(cx, cy + half);
    ctx.stroke();
    ctx.setLineDash([]);

    const shot = this.shots[this.shotIndex];
    if (!shot) return;

    // след мяча
    for (const p of this.trail) {
      const a = Math.max(0, 1 - p.age / 0.9);
      ctx.fillStyle = `rgba(246,177,122,${a * 0.22})`;
      ctx.beginPath();
      ctx.arc(cx + p.x * half, cy + p.y * half, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    const ball = shotBallAt(shot, this.shotClock);
    const bx = cx + ball.x * half;
    const by = cy + ball.y * half;
    const grd = ctx.createRadialGradient(bx - 5, by - 6, 2, bx, by, 19);
    grd.addColorStop(0, '#f6b17a');
    grd.addColorStop(1, '#c4632c');
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(bx, by, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,24,14,.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bx - 19, by);
    ctx.lineTo(bx + 19, by);
    ctx.stroke();

    // остаток времени кадра
    const left = 1 - Math.min(1, this.shotClock / shot.duration);
    ctx.fillStyle = 'rgba(244,239,230,.14)';
    ctx.fillRect(cx - half, cy + half + 14, box, 6);
    ctx.fillStyle = left > 0.25 ? 'rgba(143,211,214,.9)' : 'rgba(226,108,108,.9)';
    ctx.fillRect(cx - half, cy + half + 14, box * left, 6);
  }

  /** Текст подсказки для щита в мире (для HUD-метки). */
  static label(mode: TrainingMode): string {
    return ls(mode === 'dribble'
      ? { ru: 'Дриблинг', en: 'Dribble' }
      : { ru: 'Кадр на тайминг', en: 'Timed frame' });
  }
}

/** Строка итога для тоста: счёт, оценка и личный рекорд, если он побит. */
export function trainingToast(res: TrainingResult, best = 0): string {
  const record = best > 0 ? ` · ${t('train.best')} ${best}` : '';
  return `${TrainingSystem.label(res.mode)} · ${res.score}/${res.max} · ${t('train.grade')} ${res.grade}${record}`;
}

export const TRAINING_HINT = () => pick('Тренировка: пробел — удар, Esc — выход', 'Training: Space to tap, Esc to leave');

/** Период подсказки о ритме — используется в пробах и подсказке HUD. */
export const BEAT_HINT_MS = Math.round(BEAT_PERIOD * 1000);
