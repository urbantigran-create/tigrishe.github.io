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

/** One anime eye: sclera, iris gradient, pupil, highlights, lash line. */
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

  const hh = h * 0.92 * Math.max(0.12, open);

  if (opts.closed || opts.crescent) {
    // closed / happy eye: a confident upward curve with a lash flick
    ctx.strokeStyle = style.lash;
    ctx.lineCap = 'round';
    ctx.lineWidth = 13;
    moveTo(ctx, -w * 0.5, h * 0.08);
    ctx.quadraticCurveTo(0, opts.crescent ? -h * 0.34 : h * 0.3, w * 0.52, h * 0.02);
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.strokeStyle = rgba(style.lash, 0.75);
    moveTo(ctx, -w * 0.46, h * 0.02);
    ctx.quadraticCurveTo(-w * 0.52, -h * 0.12, -w * 0.62, -h * 0.2);
    ctx.stroke();
    ctx.restore();
    return;
  }

  // ── eye white with a pointed outer corner
  const grd = ctx.createLinearGradient(0, -hh, 0, hh);
  grd.addColorStop(0, '#efe6f5');
  grd.addColorStop(0.55, '#ffffff');
  grd.addColorStop(1, '#f7f0ff');
  ctx.fillStyle = grd;
  ctx.beginPath();
  ctx.moveTo(-w * 0.5 * side, hh * 0.18);
  ctx.quadraticCurveTo(-w * 0.52 * side, -hh * 0.95, 0, -hh);
  ctx.quadraticCurveTo(w * 0.52 * side, -hh * 0.92, w * 0.52 * side, -hh * 0.06);
  ctx.quadraticCurveTo(w * 0.3 * side, hh * 0.92, 0, hh);
  ctx.quadraticCurveTo(-w * 0.34 * side, hh * 0.86, -w * 0.5 * side, hh * 0.18);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.clip();

  // iris
  const irx = w * 0.42;
  const iry = Math.min(hh * 1.02, h * 0.5);
  const icx = -w * 0.03 * side;
  const icy = hh * 0.04;
  const ig = ctx.createLinearGradient(0, icy - iry, 0, icy + iry);
  ig.addColorStop(0, shade(style.eyeDark, -0.12));
  ig.addColorStop(0.45, style.eyeDark);
  ig.addColorStop(0.72, style.eye);
  ig.addColorStop(1, shade(style.eye, 0.18));
  ellipse(ctx, icx, icy, irx, iry);
  ctx.fillStyle = ig;
  ctx.fill();

  // iris rim
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = rgba(style.eyeDark, 0.85);
  ctx.stroke();

  // pupil
  ellipse(ctx, icx, icy + iry * 0.06, irx * 0.47, iry * 0.52);
  ctx.fillStyle = shade(style.eyeDark, -0.3);
  ctx.fill();

  // inner glow at the bottom of the iris
  const glow = ctx.createRadialGradient(icx, icy + iry * 0.55, 1, icx, icy + iry * 0.35, irx * 1.15);
  glow.addColorStop(0, rgba(shade(style.eye, 0.45), 0.75));
  glow.addColorStop(1, rgba(shade(style.eye, 0.45), 0));
  ellipse(ctx, icx, icy + iry * 0.35, irx * 0.95, iry * 0.8);
  ctx.fillStyle = glow;
  ctx.fill();

  // highlights
  ellipse(ctx, icx - irx * 0.38, icy - iry * 0.46, irx * 0.34, iry * 0.28, -0.5);
  ctx.fillStyle = 'rgba(255,255,255,.96)';
  ctx.fill();
  ellipse(ctx, icx + irx * 0.4, icy + iry * 0.42, irx * 0.16, iry * 0.13);
  ctx.fillStyle = 'rgba(255,255,255,.8)';
  ctx.fill();

  // lid shadow inside the eye
  const lid = ctx.createLinearGradient(0, -hh, 0, -hh * 0.12);
  lid.addColorStop(0, rgba(style.lash, 0.42));
  lid.addColorStop(1, rgba(style.lash, 0));
  ellipse(ctx, 0, -hh, w * 0.56, hh * 0.5);
  ctx.fillStyle = lid;
  ctx.fill();

  ctx.restore();

  // ── upper lash: thick, tapered, with an outer flick
  ctx.lineCap = 'round';
  ctx.fillStyle = style.lash;
  ctx.beginPath();
  ctx.moveTo(-w * 0.56 * side, hh * 0.06);
  ctx.quadraticCurveTo(-w * 0.5 * side, -hh * 1.12, 0, -hh * 1.16);
  ctx.quadraticCurveTo(w * 0.5 * side, -hh * 1.08, w * 0.58 * side, -hh * 0.16);
  ctx.quadraticCurveTo(w * 0.5 * side, -hh * 0.72, 0, -hh * 0.8);
  ctx.quadraticCurveTo(-w * 0.5 * side, -hh * 0.8, -w * 0.56 * side, hh * 0.06);
  ctx.closePath();
  ctx.fill();

  // outer flick
  ctx.beginPath();
  ctx.moveTo(-w * 0.52 * side, -hh * 0.3);
  ctx.quadraticCurveTo(-w * 0.75 * side, -hh * 0.72, -w * 0.84 * side, -hh * 0.62);
  ctx.quadraticCurveTo(-w * 0.68 * side, -hh * 0.2, -w * 0.5 * side, -hh * 0.06);
  ctx.closePath();
  ctx.fill();

  // lower lid: barely there, just enough to close the shape
  ctx.strokeStyle = rgba(style.lash, 0.28);
  ctx.lineWidth = 2.4;
  moveTo(ctx, -w * 0.26 * side, hh * 0.95);
  ctx.quadraticCurveTo(0, hh * 1.06, w * 0.3 * side, hh * 0.9);
  ctx.stroke();

  ctx.restore();
}

function drawBrow(ctx: Ctx, cx: number, cy: number, w: number, style: FaceStyle, angle: number, lift: number, side: -1 | 1) {
  ctx.save();
  ctx.translate(cx, cy + lift);
  ctx.rotate(angle * side);
  ctx.fillStyle = style.brow;
  ctx.beginPath();
  const h = 11;
  ctx.moveTo(-w * 0.5 * side, h * 0.5);
  ctx.quadraticCurveTo(-w * 0.1 * side, -h * 1.15, w * 0.5 * side, -h * 0.15);
  ctx.quadraticCurveTo(-w * 0.05 * side, -h * 0.15, -w * 0.5 * side, h * 0.9);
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

  const eyeY = 250;
  const eyeDX = 84;
  const eyeW = 96;
  const eyeH = 106;

  const table: Record<Emotion, {
    open: number; browAngle: number; browLift: number; browLiftR?: number;
    mouth: MouthSpec; blush: number; tilt: number; crescent?: boolean; closed?: boolean;
  }> = {
    neutral: { open: 1, browAngle: 0.02, browLift: 0, mouth: { w: 34, h: 9, curve: 0.2, open: false }, blush: 0, tilt: 0 },
    smile: { open: 0.9, browAngle: 0.05, browLift: -5, mouth: { w: 52, h: 15, curve: 0.75, open: false }, blush: 0.35, tilt: 0 },
    laugh: { open: 0, browAngle: 0.12, browLift: -9, mouth: { w: 66, h: 30, curve: 0.9, open: true, teeth: true }, blush: 0.45, tilt: 0, crescent: true },
    surprise: { open: 1.2, browAngle: 0.2, browLift: -24, mouth: { w: 26, h: 22, curve: 0.15, open: true }, blush: 0.15, tilt: 0 },
    sad: { open: 0.88, browAngle: -0.34, browLift: -3, mouth: { w: 32, h: 10, curve: -0.6, open: false }, blush: 0.1, tilt: 0.03 },
    shy: { open: 0.78, browAngle: -0.16, browLift: 2, mouth: { w: 30, h: 9, curve: 0.25, open: false }, blush: 0.9, tilt: -0.02 },
    angry: { open: 0.82, browAngle: 0.42, browLift: 6, mouth: { w: 40, h: 16, curve: -0.25, open: false }, blush: 0.25, tilt: 0.02 },
    smug: { open: 0.86, browAngle: 0.12, browLift: -6, browLiftR: 8, mouth: { w: 44, h: 13, curve: 0.45, open: false }, blush: 0.12, tilt: 0 },
    soft: { open: 0.74, browAngle: -0.06, browLift: 3, mouth: { w: 38, h: 11, curve: 0.4, open: false }, blush: 0.5, tilt: 0 },
  };
  const spec = table[emotion] ?? table.neutral;

  // blush under everything so it reads as skin, not paint on top of the lashes
  if (spec.blush > 0) {
    for (const side of [-1, 1] as const) {
      const g = ctx.createRadialGradient(256 + side * 168, 318, 4, 256 + side * 168, 318, 74);
      g.addColorStop(0, rgba(style.blush, 0.55 * spec.blush));
      g.addColorStop(0.6, rgba(style.blush, 0.28 * spec.blush));
      g.addColorStop(1, rgba(style.blush, 0));
      ellipse(ctx, 256 + side * 168, 318, 74, 34);
      ctx.fillStyle = g;
      ctx.fill();
      // little anime blush strokes
      if (spec.blush > 0.4) {
        ctx.strokeStyle = rgba(shade(style.blush, -0.1), 0.4 * spec.blush);
        ctx.lineWidth = 3;
        for (let i = -1; i <= 1; i++) {
          ctx.beginPath();
          ctx.moveTo(256 + side * 168 + i * 15 - 5, 322);
          ctx.lineTo(256 + side * 168 + i * 15 + 5, 310);
          ctx.stroke();
        }
      }
    }
  }

  // nose: a tiny shadow tick
  ctx.strokeStyle = rgba(shade(style.skin, -0.28), 0.45);
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(258, 300);
  ctx.quadraticCurveTo(252, 313, 260, 314);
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
      256 + side * (eyeDX + 4),
      eyeY - 118,
      eyeW * 0.72,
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
      ctx.ellipse(256 + side * eyeDX, eyeY - 4, 62, 56, 0, 0, Math.PI * 2);
      ctx.stroke();
      // glass tint
      ctx.fillStyle = 'rgba(180,220,255,.10)';
      ctx.fill();
      // highlight streak
      ctx.strokeStyle = 'rgba(255,255,255,.55)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(256 + side * eyeDX - 12, eyeY - 18, 34, Math.PI * 1.05, Math.PI * 1.45);
      ctx.stroke();
      ctx.strokeStyle = '#22202b';
      ctx.lineWidth = 6;
    }
    ctx.beginPath();
    ctx.moveTo(256 - 23, eyeY - 16);
    ctx.quadraticCurveTo(256, eyeY - 26, 256 + 23, eyeY - 16);
    ctx.stroke();
  }

  // freckles (Chips is covered in them in the webtoon)
  if (style.freckles) {
    ctx.fillStyle = rgba(shade(style.skin, -0.22), 0.55);
    let seed = 7;
    const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (let i = 0; i < 26; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = 256 + side * (96 + rnd() * 84);
      const y = 286 + rnd() * 66;
      ctx.beginPath();
      ctx.arc(x, y, 1.4 + rnd() * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.arc(240 + rnd() * 32, 306 + rnd() * 12, 1.3 + rnd(), 0, Math.PI * 2);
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
  drawMouth(ctx, 96, 46, style, { ...spec, w: spec.w * 0.72, h: spec.h * 0.62, fang: style.fang && spec.open });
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
