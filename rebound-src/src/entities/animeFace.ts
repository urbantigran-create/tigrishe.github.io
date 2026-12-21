/**
 * Anime face decal painter.
 *
 * The whole face (eyes, lashes, brows, mouth, blush) is drawn into a canvas and
 * mapped onto a curved "decal" patch on the front of the head. This is how you
 * get crisp, graphic anime eyes in a realtime 3D game — geometry alone can't
 * produce lash flicks and iris gradients cheaply.
 *
 * The canvas is laid out with u→x (0 = character's left, 1 = right) and
 * v→y (0 = forehead top, 1 = chin), matching the sphere-patch UVs used in
 * character.ts.
 */
import * as THREE from 'three';

export type Emotion = 'neutral' | 'smile' | 'laugh' | 'surprise' | 'sad' | 'shy' | 'angry' | 'smug' | 'soft';

export interface FaceStyle {
  skin: string;
  brow: string;
  eye: string;
  eyeDark: string;
  lash: string;
  mouth: string;
  blush: string;
  fang?: boolean;
  freckles?: boolean;
  glasses?: boolean;
  bandaid?: boolean;
}

const SIZE = 512;

type Ctx = CanvasRenderingContext2D;

function rgba(hex: string, a: number) {
  const c = new THREE.Color(hex);
  return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${a})`;
}

function shade(hex: string, amount: number) {
  const c = new THREE.Color(hex);
  const hsl = { h: 0, s: 0, l: 0 };
  c.getHSL(hsl);
  c.setHSL(hsl.h, hsl.s, Math.max(0, Math.min(1, hsl.l + amount)));
  return `#${c.getHexString()}`;
}

function ellipse(ctx: Ctx, x: number, y: number, rx: number, ry: number, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, Math.PI * 2);
}

function moveTo(ctx: Ctx, x: number, y: number) { ctx.beginPath(); ctx.moveTo(x, y); }

/**
 * One eye. Deliberately almond-shaped and *hooded* like the webtoon art: the
 * upper lid covers the top of the iris, the lash is a soft wedge (not a 13px
 * bar) and the highlights are small, so the face reads human at a distance.
 */
function drawEye(
  ctx: Ctx,
  cx: number,
  cy: number,
  w: number,
  h: number,
  style: FaceStyle,
  opts: { side: -1 | 1; open: number; tilt: number; closed?: boolean; crescent?: boolean },
) {
  const { side, open, tilt } = opts;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tilt);

  const hh = h * 0.5 * Math.max(0.1, open);

  if (opts.closed || opts.crescent) {
    // closed / happy eye: a confident upward curve with a lash flick
    ctx.strokeStyle = style.lash;
    ctx.lineCap = 'round';
    ctx.lineWidth = 9;
    moveTo(ctx, -w * 0.46 * side, h * 0.04);
    ctx.quadraticCurveTo(0, opts.crescent ? -h * 0.3 : h * 0.24, w * 0.46 * side, h * 0.0);
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.strokeStyle = rgba(style.lash, 0.6);
    moveTo(ctx, -w * 0.44 * side, h * 0.0);
    ctx.quadraticCurveTo(-w * 0.5 * side, -h * 0.12, -w * 0.58 * side, -h * 0.17);
    ctx.stroke();
    ctx.restore();
    return;
  }

  // ── almond eye white: sharp inner corner, slightly lifted outer corner
  const grd = ctx.createLinearGradient(0, -hh, 0, hh);
  grd.addColorStop(0, '#e7dcea');
  grd.addColorStop(0.5, '#fdfbfd');
  grd.addColorStop(1, '#f4eef7');
  ctx.fillStyle = grd;
  ctx.beginPath();
  ctx.moveTo(-w * 0.5 * side, hh * 0.30);
  ctx.quadraticCurveTo(-w * 0.30 * side, -hh * 0.92, w * 0.10 * side, -hh * 0.98);
  ctx.quadraticCurveTo(w * 0.46 * side, -hh * 0.92, w * 0.5 * side, -hh * 0.30);
  ctx.quadraticCurveTo(w * 0.30 * side, hh * 0.92, -w * 0.08 * side, hh);
  ctx.quadraticCurveTo(-w * 0.36 * side, hh * 0.86, -w * 0.5 * side, hh * 0.30);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.clip();

  // iris — big enough to touch both lids, like the comic, with a limbal ring
  // Радужка занимает ~60 % ширины глаза — белок виден и слева, и справа.
  // При 0.37 радужка почти касалась обоих уголков, и на игровом расстоянии
  // глаз превращался в тёмное пятно.
  const irx = w * 0.30;
  const iry = Math.min(hh * 1.02, h * 0.52);
  const icx = w * 0.02 * side;
  const icy = hh * 0.02;
  const ig = ctx.createLinearGradient(0, icy - iry, 0, icy + iry);
  ig.addColorStop(0, shade(style.eyeDark, -0.16));
  ig.addColorStop(0.42, style.eyeDark);
  ig.addColorStop(0.74, style.eye);
  ig.addColorStop(1, shade(style.eye, 0.12));
  ellipse(ctx, icx, icy, irx, iry);
  ctx.fillStyle = ig;
  ctx.fill();

  // limbal ring
  ctx.lineWidth = 4;
  ctx.strokeStyle = rgba(shade(style.eyeDark, -0.22), 0.75);
  ctx.stroke();

  // pupil
  ellipse(ctx, icx, icy + iry * 0.05, irx * 0.4, iry * 0.44);
  ctx.fillStyle = shade(style.eyeDark, -0.34);
  ctx.fill();

  // soft glow at the bottom of the iris
  const glow = ctx.createRadialGradient(icx, icy + iry * 0.5, 1, icx, icy + iry * 0.3, irx * 1.1);
  glow.addColorStop(0, rgba(shade(style.eye, 0.34), 0.5));
  glow.addColorStop(1, rgba(shade(style.eye, 0.34), 0));
  ellipse(ctx, icx, icy + iry * 0.3, irx * 0.9, iry * 0.7);
  ctx.fillStyle = glow;
  ctx.fill();

  // small catchlight (top-left) + a faint one at the bottom
  ellipse(ctx, icx - irx * 0.34, icy - iry * 0.42, irx * 0.24, iry * 0.2, -0.4);
  ctx.fillStyle = 'rgba(255,255,255,.92)';
  ctx.fill();
  ellipse(ctx, icx + irx * 0.34, icy + iry * 0.4, irx * 0.11, iry * 0.09);
  ctx.fillStyle = 'rgba(255,255,255,.55)';
  ctx.fill();

  // hooded lid shadow: the top of the eye sits in shade, which is what makes
  // an eye look heavy-lidded instead of staring
  const lid = ctx.createLinearGradient(0, -hh * 1.05, 0, -hh * 0.1);
  lid.addColorStop(0, rgba(style.lash, 0.5));
  lid.addColorStop(1, rgba(style.lash, 0));
  ellipse(ctx, 0, -hh * 0.95, w * 0.6, hh * 0.62);
  ctx.fillStyle = lid;
  ctx.fill();

  ctx.restore();

  // ── upper lash: soft wedge hugging the lid
  ctx.lineCap = 'round';
  ctx.fillStyle = style.lash;
  ctx.beginPath();
  ctx.moveTo(-w * 0.5 * side, hh * 0.26);
  ctx.quadraticCurveTo(-w * 0.34 * side, -hh * 1.02, w * 0.12 * side, -hh * 1.1);
  ctx.quadraticCurveTo(w * 0.46 * side, -hh * 1.04, w * 0.53 * side, -hh * 0.34);
  ctx.quadraticCurveTo(w * 0.4 * side, -hh * 0.78, w * 0.1 * side, -hh * 0.86);
  ctx.quadraticCurveTo(-w * 0.3 * side, -hh * 0.86, -w * 0.5 * side, hh * 0.26);
  ctx.closePath();
  ctx.fill();

  // tiny outer flick
  // Внешний хвостик ресницы: короткий. Длинный «кошачий» флик делал всех
  // персонажей злыми, а в вебтуне у большинства мягкий опущенный уголок.
  ctx.beginPath();
  ctx.moveTo(-w * 0.46 * side, -hh * 0.34);
  ctx.quadraticCurveTo(-w * 0.61 * side, -hh * 0.66, -w * 0.7 * side, -hh * 0.52);
  ctx.quadraticCurveTo(-w * 0.6 * side, -hh * 0.2, -w * 0.44 * side, -hh * 0.1);
  ctx.closePath();
  ctx.fill();

  // crease above the lash — the single biggest "human" cue
  ctx.strokeStyle = rgba(shade(style.skin, -0.34), 0.5);
  ctx.lineWidth = 2.6;
  moveTo(ctx, -w * 0.3 * side, -hh * 1.34);
  ctx.quadraticCurveTo(w * 0.1 * side, -hh * 1.6, w * 0.5 * side, -hh * 1.0);
  ctx.stroke();

  // lower lid line, thin and broken
  ctx.strokeStyle = rgba(style.lash, 0.26);
  ctx.lineWidth = 2.2;
  moveTo(ctx, -w * 0.22 * side, hh * 0.98);
  ctx.quadraticCurveTo(w * 0.04 * side, hh * 1.06, w * 0.34 * side, hh * 0.78);
  ctx.stroke();

  ctx.restore();
}

function drawBrow(ctx: Ctx, cx: number, cy: number, w: number, style: FaceStyle, angle: number, lift: number, side: -1 | 1) {
  ctx.save();
  ctx.translate(cx, cy + lift);
  ctx.rotate(angle * side);
  // Бровь чуть темнее волос: в вебтуне она всегда читается, а не растворяется
  // в причёске одного с ней цвета.
  ctx.fillStyle = shade(style.brow, -0.1);
  ctx.beginPath();
  const h = 11;
  // thick at the inner end, tapering out — the brows in the comic are heavy
  ctx.moveTo(-w * 0.5 * side, h * 0.7);
  ctx.quadraticCurveTo(-w * 0.12 * side, -h * 1.2, w * 0.44 * side, -h * 0.35);
  ctx.quadraticCurveTo(w * 0.5 * side, -h * 0.1, w * 0.46 * side, h * 0.25);
  ctx.quadraticCurveTo(-w * 0.06 * side, -h * 0.25, -w * 0.5 * side, h * 1.15);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

interface MouthSpec { w: number; h: number; curve: number; open: boolean; teeth?: boolean; fang?: boolean }

function drawMouth(ctx: Ctx, cx: number, cy: number, style: FaceStyle, spec: MouthSpec) {
  const { w, h, curve, open } = spec;
  ctx.save();
  ctx.translate(cx, cy);
  if (open) {
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, 0);
    ctx.quadraticCurveTo(0, -h * (0.4 + curve), w * 0.5, 0);
    ctx.quadraticCurveTo(0, h * (1.5 - curve * 0.4), -w * 0.5, 0);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, -h, 0, h * 1.4);
    g.addColorStop(0, '#5d2233');
    g.addColorStop(0.55, style.mouth);
    g.addColorStop(1, '#e2708f');
    ctx.fillStyle = g;
    ctx.fill();
    if (spec.teeth) {
      ctx.beginPath();
      ctx.moveTo(-w * 0.5, 0);
      ctx.quadraticCurveTo(0, -h * (0.4 + curve), w * 0.5, 0);
      ctx.quadraticCurveTo(0, -h * (0.1 + curve), -w * 0.5, 0);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255,255,255,.92)';
      ctx.fill();
    }
    if (spec.fang) {
      ctx.beginPath();
      ctx.moveTo(w * 0.18, -h * 0.05);
      ctx.lineTo(w * 0.28, h * 0.28);
      ctx.lineTo(w * 0.1, h * 0.02);
      ctx.closePath();
      ctx.fillStyle = '#fffaf4';
      ctx.fill();
    }
    ctx.strokeStyle = rgba(style.mouth, 0.55);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, 0);
    ctx.quadraticCurveTo(0, -h * (0.45 + curve), w * 0.5, 0);
    ctx.stroke();
  } else {
    ctx.strokeStyle = style.mouth;
    ctx.lineCap = 'round';
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, -curve * h * 0.4);
    ctx.quadraticCurveTo(0, curve * h * 1.5, w * 0.5, -curve * h * 0.4);
    ctx.stroke();
    // soft lower lip
    ctx.strokeStyle = rgba(shade(style.mouth, 0.25), 0.55);
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-w * 0.28, curve * h * 0.9 + 5);
    ctx.quadraticCurveTo(0, curve * h * 0.9 + 11, w * 0.28, curve * h * 0.9 + 5);
    ctx.stroke();
  }
  ctx.restore();
}

export interface FacePaintOptions {
  emotion: Emotion;
  blink?: boolean;
  style: FaceStyle;
}

/** Draws one face into a fresh canvas and returns it. */
export function paintFace({ emotion, blink, style }: FacePaintOptions): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, SIZE, SIZE);

  // Slightly larger and further apart than the first pass: at gameplay camera
  // distance the comic's eyes have to stay readable without going chibi.
  const eyeY = 268;
  // Межзрачковое не трогаем: от него считается ширина заплатки лица
  // (см. buildFace), поэтому «больше глаз» — это только их размер.
  const eyeDX = 95;
  // Правило аниме-пропорций, которое мы нарушали: между внутренними уголками
  // должно остаться примерно по ширине одного глаза. При eyeW 116 и eyeDX 95
  // просвет был 74 px — глаза «слипались» в очки. Теперь 94 px при ширине
  // глаза 96, и в игре на лице читается три равные доли, как в референсе.
  const eyeW = 96;
  const eyeH = 78;

  const table: Record<Emotion, {
    open: number; browAngle: number; browLift: number; browLiftR?: number;
    mouth: MouthSpec; blush: number; tilt: number; crescent?: boolean; closed?: boolean;
  }> = {
    neutral: { open: 1, browAngle: 0.02, browLift: 0, mouth: { w: 44, h: 12, curve: 0.25, open: false }, blush: 0, tilt: 0 },
    smile: { open: 0.92, browAngle: 0.05, browLift: -4, mouth: { w: 58, h: 17, curve: 0.75, open: false }, blush: 0.35, tilt: 0 },
    laugh: { open: 0, browAngle: 0.12, browLift: -6, mouth: { w: 66, h: 30, curve: 0.9, open: true, teeth: true }, blush: 0.45, tilt: 0, crescent: true },
    surprise: { open: 1.18, browAngle: 0.2, browLift: -18, mouth: { w: 26, h: 22, curve: 0.15, open: true }, blush: 0.12, tilt: 0 },
    sad: { open: 0.9, browAngle: -0.34, browLift: -2, mouth: { w: 32, h: 10, curve: -0.6, open: false }, blush: 0.1, tilt: 0.03 },
    shy: { open: 0.82, browAngle: -0.16, browLift: 2, mouth: { w: 30, h: 9, curve: 0.25, open: false }, blush: 0.9, tilt: -0.02 },
    angry: { open: 0.84, browAngle: 0.42, browLift: 5, mouth: { w: 40, h: 16, curve: -0.25, open: false }, blush: 0.25, tilt: 0.02 },
    smug: { open: 0.88, browAngle: 0.12, browLift: -5, browLiftR: 6, mouth: { w: 44, h: 13, curve: 0.45, open: false }, blush: 0.12, tilt: 0 },
    soft: { open: 0.8, browAngle: -0.06, browLift: 2, mouth: { w: 38, h: 11, curve: 0.4, open: false }, blush: 0.5, tilt: 0 },
  };
  const spec = table[emotion] ?? table.neutral;

  // blush under everything so it reads as skin, not paint on top of the lashes
  if (spec.blush > 0) {
    for (const side of [-1, 1] as const) {
      // румянец — на скулах под внешними уголками глаз, не на подбородке
      const bx = 256 + side * 138;
      const by = 316;
      const g = ctx.createRadialGradient(bx, by, 4, bx, by, 58);
      g.addColorStop(0, rgba(style.blush, 0.5 * spec.blush));
      g.addColorStop(0.6, rgba(style.blush, 0.24 * spec.blush));
      g.addColorStop(1, rgba(style.blush, 0));
      ellipse(ctx, bx, by, 58, 25);
      ctx.fillStyle = g;
      ctx.fill();
      // little anime blush strokes
      if (spec.blush > 0.4) {
        ctx.strokeStyle = rgba(shade(style.blush, -0.1), 0.4 * spec.blush);
        ctx.lineWidth = 3;
        for (let i = -1; i <= 1; i++) {
          ctx.beginPath();
          ctx.moveTo(256 + side * 138 + i * 13 - 5, 322);
          ctx.lineTo(256 + side * 138 + i * 13 + 5, 311);
          ctx.stroke();
        }
      }
    }
  }

  // Нос по правилу аниме-лица — подсказка, а не деталь: мягкая тень вдоль
  // переносицы и короткая тень под кончиком. Ноздри-галочки раньше читались
  // как грязь на коже, поэтому их нет.
  ctx.lineCap = 'round';
  const bridge = ctx.createLinearGradient(0, 286, 0, 322);
  bridge.addColorStop(0, rgba(shade(style.skin, -0.22), 0));
  bridge.addColorStop(0.65, rgba(shade(style.skin, -0.26), 0.16));
  bridge.addColorStop(1, rgba(shade(style.skin, -0.26), 0));
  ctx.fillStyle = bridge;
  ctx.beginPath();
  ctx.moveTo(256 - 9, 286);
  ctx.quadraticCurveTo(256 - 13, 308, 256 - 5, 320);
  ctx.lineTo(256 + 5, 320);
  ctx.quadraticCurveTo(256 + 13, 308, 256 + 9, 286);
  ctx.closePath();
  ctx.fill();
  // кончик: короткая дуга, чуть теплее кожи
  ctx.strokeStyle = rgba(shade(style.skin, -0.34), 0.35);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(249, 314);
  ctx.quadraticCurveTo(256, 318, 263, 314);
  ctx.stroke();

  for (const side of [-1, 1] as const) {
    drawEye(ctx, 256 + side * eyeDX, eyeY, eyeW, eyeH, style, {
      side,
      open: spec.open,
      tilt: side * (spec.tilt + 0.02),
      closed: blink || spec.closed,
      crescent: spec.crescent && !blink,
    });
    drawBrow(
      ctx,
      256 + side * (eyeDX + 2),
      eyeY - 42,
      eyeW * 0.78,
      style,
      spec.browAngle,
      side === 1 ? (spec.browLiftR ?? spec.browLift) : spec.browLift,
      side,
    );
  }

  // the mouth lives on its own decal (see paintMouth) so it can move when speaking

  // round glasses: drawn, not modelled — crisp from every angle
  if (style.glasses) {
    ctx.strokeStyle = '#22202b';
    ctx.lineWidth = 6;
    for (const side of [-1, 1] as const) {
      ctx.beginPath();
      ctx.ellipse(256 + side * eyeDX, eyeY - 2, 61, 50, 0, 0, Math.PI * 2);
      ctx.stroke();
      // glass tint
      ctx.fillStyle = 'rgba(180,220,255,.10)';
      ctx.fill();
      // highlight streak
      ctx.strokeStyle = 'rgba(255,255,255,.55)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(256 + side * eyeDX - 10, eyeY - 14, 30, Math.PI * 1.05, Math.PI * 1.45);
      ctx.stroke();
      ctx.strokeStyle = '#22202b';
      ctx.lineWidth = 6;
    }
    ctx.beginPath();
    ctx.moveTo(256 - 34, eyeY - 12);
    ctx.quadraticCurveTo(256, eyeY - 22, 256 + 34, eyeY - 12);
    ctx.stroke();
    // temples disappearing into the hair
    for (const side of [-1, 1] as const) {
      ctx.beginPath();
      ctx.moveTo(256 + side * (eyeDX + 54), eyeY - 10);
      ctx.lineTo(256 + side * (eyeDX + 62), eyeY - 22);
      ctx.stroke();
    }
  }

  // plaster on the cheek (Kai always has one)
  if (style.bandaid) {
    ctx.save();
    ctx.translate(256 + 118, 322);
    ctx.rotate(-0.35);
    const bandW = 54;
    const bandH = 20;
    ctx.fillStyle = '#e6c9a6';
    ctx.beginPath();
    ctx.roundRect(-bandW / 2, -bandH / 2, bandW, bandH, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(150,110,80,.55)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.beginPath();
    ctx.roundRect(-bandW / 4 - 4, -bandH / 2 + 2, bandW / 2 + 8, bandH - 4, 4);
    ctx.fill();
    ctx.fillStyle = 'rgba(120,85,60,.45)';
    for (const dx of [-5, 5]) {
      ctx.beginPath();
      ctx.arc(dx, 0, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // freckles (Chips is covered in them in the webtoon)
  if (style.freckles) {
    ctx.fillStyle = rgba(shade(style.skin, -0.26), 0.42);
    let seed = 7;
    const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    // Веснушки живут на скулах и спинке носа, а не под глазами: прежние
    // точки начинались на 292 — прямо под радужкой, и читались как грязь.
    for (let i = 0; i < 18; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = 256 + side * (70 + rnd() * 66);
      const y = 318 + rnd() * 34;
      ctx.beginPath();
      ctx.arc(x, y, 1.1 + rnd() * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(246 + rnd() * 20, 306 + rnd() * 8, 1 + rnd() * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // cheek/jaw soft shadow
  const jaw = ctx.createLinearGradient(0, 380, 0, 470);
  jaw.addColorStop(0, rgba(shade(style.skin, -0.16), 0));
  jaw.addColorStop(1, rgba(shade(style.skin, -0.16), 0.22));
  ellipse(ctx, 256, 430, 150, 62);
  ctx.fillStyle = jaw;
  ctx.fill();

  return canvas;
}

export type MouthShape = 'closed' | 'soft' | 'open' | 'wide' | 'smile' | 'frown' | 'smirk' | 'o';

const MOUTH_SPECS: Record<MouthShape, MouthSpec> = {
  closed: { w: 34, h: 8, curve: 0.15, open: false },
  soft: { w: 44, h: 14, curve: 0.45, open: false },
  open: { w: 44, h: 20, curve: 0.35, open: true },
  wide: { w: 50, h: 26, curve: 0.55, open: true, teeth: true },
  smile: { w: 52, h: 16, curve: 0.8, open: false },
  frown: { w: 34, h: 10, curve: -0.55, open: false },
  smirk: { w: 46, h: 13, curve: 0.35, open: false },
  o: { w: 26, h: 24, curve: 0.1, open: true },
};

/** Mouth decal canvas (192x96). The patch geometry maps it centred on the mouth. */
export function paintMouth(style: FaceStyle, shape: MouthShape): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 96;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 192, 96);
  const spec = MOUTH_SPECS[shape] ?? MOUTH_SPECS.closed;
  drawMouth(ctx, 96, 56, style, { ...spec, w: spec.w * 1.6, h: spec.h * 1.24, fang: style.fang && spec.open });
  return canvas;
}

/** Cached CanvasTexture per character + emotion + blink state. */
export class FaceAtlas {
  private cache = new Map<string, THREE.Texture>();
  private mouthCache = new Map<string, THREE.Texture>();
  constructor(private key: string, private style: FaceStyle) {}

  /** Mouth decal texture for a lip-sync frame. */
  mouth(shape: MouthShape): THREE.Texture {
    let tex = this.mouthCache.get(shape);
    if (!tex) {
      tex = new THREE.CanvasTexture(paintMouth(this.style, shape));
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      this.mouthCache.set(shape, tex);
    }
    return tex;
  }

  texture(emotion: Emotion, blink = false): THREE.Texture {
    const id = `${emotion}${blink ? '_b' : ''}`;
    let tex = this.cache.get(id);
    if (!tex) {
      const canvas = paintFace({ emotion, blink, style: this.style });
      tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      this.cache.set(id, tex);
    }
    return tex;
  }

  dispose() {
    for (const tex of this.cache.values()) tex.dispose();
    for (const tex of this.mouthCache.values()) tex.dispose();
    this.cache.clear();
    this.mouthCache.clear();
  }
}
