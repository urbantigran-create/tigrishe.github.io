import * as THREE from 'three';

const cache = new Map<string, THREE.Texture>();
let maxAniso = 4;

export function setMaxAnisotropy(n: number) { maxAniso = Math.min(8, Math.max(1, n)); }

function mulberry32(a: number) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvas(size: number, h = size) {
  const c = document.createElement('canvas');
  c.width = size; c.height = h;
  return { c, ctx: c.getContext('2d')! };
}

function finish(c: HTMLCanvasElement, repeat = 1, srgb = true): THREE.Texture {
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = maxAniso;
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function noiseOverlay(ctx: CanvasRenderingContext2D, w: number, h: number, amount: number, rnd: () => number, alpha = 0.06) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rnd() - 0.5) * amount;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
  }
  ctx.putImageData(img, 0, 0);
  if (alpha > 0) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#000';
    for (let i = 0; i < 400; i++) {
      const r = rnd() * 2 + 0.4;
      ctx.beginPath();
      ctx.arc(rnd() * w, rnd() * h, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

function fromHeight(height: HTMLCanvasElement, strength = 1.4): THREE.Texture {
  const w = height.width, h = height.height;
  const sctx = height.getContext('2d')!;
  const src = sctx.getImageData(0, 0, w, h).data;
  const out = canvas(w, h);
  const img = out.ctx.createImageData(w, h);
  const at = (x: number, y: number) => src[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = at(x - 1, y) - at(x + 1, y);
      const dy = at(x, y - 1) - at(x, y + 1);
      const nx = dx * strength, ny = dy * strength, nz = 1;
      const len = Math.hypot(nx, ny, nz) || 1;
      const i = (y * w + x) * 4;
      img.data[i] = ((nx / len) * 0.5 + 0.5) * 255;
      img.data[i + 1] = ((ny / len) * 0.5 + 0.5) * 255;
      img.data[i + 2] = ((nz / len) * 0.5 + 0.5) * 255;
      img.data[i + 3] = 255;
    }
  }
  out.ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(out.c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

// ───────────────────────────────────────────────────────────
export function asphalt(): { map: THREE.Texture; normal: THREE.Texture } {
  const key = 'asphalt';
  if (!cache.has(key)) {
    const size = 512;
    const { c, ctx } = canvas(size);
    const rnd = mulberry32(7);
    ctx.fillStyle = '#8d8f92';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 5200; i++) {
      const g = 120 + Math.floor(rnd() * 70);
      ctx.fillStyle = `rgba(${g},${g},${g + 3},${0.25 + rnd() * 0.5})`;
      ctx.beginPath();
      ctx.arc(rnd() * size, rnd() * size, rnd() * 1.7 + 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 26; i++) {
      ctx.strokeStyle = `rgba(60,62,66,${0.12 + rnd() * 0.18})`;
      ctx.lineWidth = 0.7 + rnd();
      ctx.beginPath();
      let x = rnd() * size, y = rnd() * size;
      ctx.moveTo(x, y);
      const steps = 3 + Math.floor(rnd() * 5);
      for (let s = 0; s < steps; s++) {
        x += (rnd() - 0.5) * 60; y += (rnd() - 0.5) * 60;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    noiseOverlay(ctx, size, size, 26, rnd, 0.02);
    const map = finish(c, 12);
    const height = canvas(size).c;
    const hctx = height.getContext('2d')!;
    hctx.fillStyle = '#808080';
    hctx.fillRect(0, 0, size, size);
    const im = hctx.getImageData(0, 0, size, size);
    const r2 = mulberry32(9);
    for (let i = 0; i < im.data.length; i += 4) {
      const v = 128 + (r2() - 0.5) * 90;
      im.data[i] = im.data[i + 1] = im.data[i + 2] = v;
    }
    hctx.putImageData(im, 0, 0);
    const normal = fromHeight(height, 0.9);
    normal.repeat.set(12, 12);
    cache.set(key + ':map', map);
    cache.set(key + ':normal', normal);
  }
  return { map: cache.get(key + ':map')!, normal: cache.get(key + ':normal')! };
}

export function grass(): THREE.Texture {
  const key = 'grass';
  if (cache.has(key)) return cache.get(key)!;
  const size = 512;
  const { c, ctx } = canvas(size);
  const rnd = mulberry32(21);
  ctx.fillStyle = '#5f8f4e';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 9000; i++) {
    const g = 90 + rnd() * 80;
    ctx.strokeStyle = `rgba(${Math.floor(g * 0.62)},${Math.floor(g)},${Math.floor(g * 0.5)},${0.25 + rnd() * 0.5})`;
    ctx.lineWidth = 1;
    const x = rnd() * size, y = rnd() * size;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - 0.5) * 3, y - 2 - rnd() * 4);
    ctx.stroke();
  }
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = `rgba(255,235,150,${0.1 + rnd() * 0.2})`;
    ctx.beginPath();
    ctx.arc(rnd() * size, rnd() * size, 1 + rnd(), 0, Math.PI * 2);
    ctx.fill();
  }
  noiseOverlay(ctx, size, size, 18, rnd, 0.0);
  const tex = finish(c, 26);
  cache.set(key, tex);
  return tex;
}

export function brick(): THREE.Texture {
  const key = 'brick';
  if (cache.has(key)) return cache.get(key)!;
  const w = 512, h = 512;
  const { c, ctx } = canvas(w, h);
  const rnd = mulberry32(33);
  ctx.fillStyle = '#c9b9a6';
  ctx.fillRect(0, 0, w, h);
  const bw = 64, bh = 26, gap = 5;
  for (let row = 0; row * (bh + gap) < h; row++) {
    const offset = row % 2 ? bw / 2 : 0;
    for (let col = -1; col * (bw + gap) < w + bw; col++) {
      const x = col * (bw + gap) + offset;
      const y = row * (bh + gap);
      const shade = rnd();
      const r = 150 + shade * 50, g = 96 + shade * 40, b = 78 + shade * 34;
      ctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
      ctx.fillRect(x, y, bw, bh);
      ctx.fillStyle = `rgba(255,255,255,${0.04 + rnd() * 0.05})`;
      ctx.fillRect(x, y, bw, 3);
      ctx.fillStyle = `rgba(0,0,0,${0.05 + rnd() * 0.06})`;
      ctx.fillRect(x, y + bh - 3, bw, 3);
    }
  }
  noiseOverlay(ctx, w, h, 22, rnd, 0.0);
  const tex = finish(c, 3);
  cache.set(key, tex);
  return tex;
}

export function plaster(tint = '#e9e2d6'): THREE.Texture {
  const key = 'plaster' + tint;
  if (cache.has(key)) return cache.get(key)!;
  const size = 256;
  const { c, ctx } = canvas(size);
  const rnd = mulberry32(12);
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 1800; i++) {
    ctx.fillStyle = `rgba(${rnd() > 0.5 ? '255,255,255' : '120,110,96'},${rnd() * 0.06})`;
    ctx.beginPath();
    ctx.arc(rnd() * size, rnd() * size, rnd() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = finish(c, 2);
  cache.set(key, tex);
  return tex;
}

export function wood(tint = '#a9793f'): THREE.Texture {
  const key = 'wood' + tint;
  if (cache.has(key)) return cache.get(key)!;
  const w = 512, h = 256;
  const { c, ctx } = canvas(w, h);
  const rnd = mulberry32(44);
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    ctx.strokeStyle = `rgba(${rnd() > 0.5 ? '60,36,16' : '240,200,150'},${0.05 + rnd() * 0.16})`;
    ctx.lineWidth = 0.6 + rnd() * 2.4;
    ctx.beginPath();
    const y = rnd() * h;
    ctx.moveTo(0, y);
    for (let x = 0; x <= w; x += 32) ctx.lineTo(x, y + Math.sin(x * 0.02 + i) * 3 + (rnd() - 0.5) * 2);
    ctx.stroke();
  }
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = 'rgba(50,30,12,0.25)';
    ctx.lineWidth = 1 + rnd();
    ctx.beginPath();
    ctx.ellipse(rnd() * w, rnd() * h, 16 + rnd() * 20, 6 + rnd() * 8, rnd() * Math.PI, 0, Math.PI * 2);
    ctx.stroke();
  }
  const tex = finish(c, 1);
  cache.set(key, tex);
  return tex;
}

export function concrete(tint = '#b9bec6'): THREE.Texture {
  const key = 'concrete' + tint;
  if (cache.has(key)) return cache.get(key)!;
  const size = 512;
  const { c, ctx } = canvas(size);
  const rnd = mulberry32(66);
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 30; i++) {
    ctx.fillStyle = `rgba(90,95,105,${0.03 + rnd() * 0.05})`;
    ctx.beginPath();
    ctx.ellipse(rnd() * size, rnd() * size, 20 + rnd() * 90, 12 + rnd() * 50, rnd() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  noiseOverlay(ctx, size, size, 16, rnd, 0.0);
  const tex = finish(c, 6);
  cache.set(key, tex);
  return tex;
}

export function chainLink(): THREE.Texture {
  const key = 'chain';
  if (cache.has(key)) return cache.get(key)!;
  const size = 128;
  const { c, ctx } = canvas(size);
  ctx.clearRect(0, 0, size, size);
  ctx.strokeStyle = 'rgba(228,236,245,0.95)';
  ctx.lineWidth = 3;
  for (let i = -size; i < size * 2; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0); ctx.lineTo(i + size, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i, size); ctx.lineTo(i + size, 0);
    ctx.stroke();
  }
  const tex = finish(c, 1);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  cache.set(key, tex);
  return tex;
}

export function glass(): THREE.Texture {
  const key = 'glass';
  if (cache.has(key)) return cache.get(key)!;
  const w = 128, h = 128;
  const { c, ctx } = canvas(w, h);
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#cfe9ff');
  g.addColorStop(0.45, '#8fc0e8');
  g.addColorStop(0.46, '#e8f6ff');
  g.addColorStop(1, '#6ea6cf');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.2); ctx.lineTo(w * 0.7, 0); ctx.lineTo(w, 0); ctx.lineTo(0, h * 0.6);
  ctx.fill();
  const tex = finish(c, 1);
  cache.set(key, tex);
  return tex;
}

export function basketballTexture(): THREE.Texture {
  const key = 'ball';
  if (cache.has(key)) return cache.get(key)!;
  const size = 256;
  const { c, ctx } = canvas(size);
  const rnd = mulberry32(88);
  ctx.fillStyle = '#d9762f';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 3000; i++) {
    const v = rnd();
    ctx.fillStyle = `rgba(${v > 0.5 ? '255,190,120' : '120,52,18'},${rnd() * 0.12})`;
    ctx.beginPath();
    ctx.arc(rnd() * size, rnd() * size, rnd() * 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#2b1a10';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, size / 2); ctx.lineTo(size, size / 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(size / 2, 0); ctx.lineTo(size / 2, size); ctx.stroke();
  ctx.beginPath(); ctx.arc(size * 0.5, size * 0.5, size * 0.32, 0, Math.PI * 2); ctx.stroke();
  const tex = finish(c, 1);
  cache.set(key, tex);
  return tex;
}

export function poster(kind: 'basket' | 'photo' | 'festival' | 'skyline'): THREE.Texture {
  const key = 'poster' + kind;
  if (cache.has(key)) return cache.get(key)!;
  const w = 256, h = 340;
  const { c, ctx } = canvas(w, h);
  const rnd = mulberry32(kind.length * 41 + 3);
  const paper = ctx.createLinearGradient(0, 0, w, h);
  paper.addColorStop(0, '#fdf3e3'); paper.addColorStop(1, '#f2e3cd');
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, w, h);

  if (kind === 'basket') {
    ctx.fillStyle = '#12324c';
    ctx.fillRect(0, 0, w, 74);
    ctx.fillStyle = '#ff8f4d';
    ctx.beginPath(); ctx.arc(w / 2, 120, 52, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#12324c';
    ctx.fillRect(w / 2 - 5, 92, 10, 96);
    ctx.strokeStyle = '#12324c'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(w / 2, 214, 42, 0, Math.PI); ctx.stroke();
    ctx.fillStyle = '#12324c';
    ctx.font = 'bold 30px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TRYOUTS', w / 2, 286);
    ctx.font = 'bold 15px "Trebuchet MS", sans-serif';
    ctx.fillText('BASKETBALL CLUB · GYM 3PM', w / 2, 310);
  } else if (kind === 'photo') {
    ctx.fillStyle = '#0d2033';
    ctx.fillRect(0, 0, w, h);
    const grd = ctx.createRadialGradient(w * 0.5, h * 0.35, 6, w * 0.5, h * 0.35, 130);
    grd.addColorStop(0, '#ffd6a1'); grd.addColorStop(1, '#0d2033');
    ctx.fillStyle = grd; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ffb3c8'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(w / 2, 112, 34, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(w / 2, 112, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 27px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('PHOTO CLUB', w / 2, 214);
    ctx.font = '14px Georgia, serif';
    ctx.fillStyle = '#ffb3c8';
    ctx.fillText('capture the moment', w / 2, 240);
    ctx.fillStyle = '#9fd8ff';
    ctx.font = '11px "Trebuchet MS", sans-serif';
    ctx.fillText('ROOM 204 · AFTER CLASS', w / 2, 282);
  } else if (kind === 'festival') {
    ctx.fillStyle = '#3b1440';
    ctx.fillRect(0, 0, w, 88);
    for (let i = 0; i < 22; i++) {
      ctx.fillStyle = ['#ffcf6b', '#ff7aa2', '#38d6c2', '#9fd8ff'][i % 4];
      ctx.beginPath();
      ctx.arc(14 + rnd() * (w - 28), 16 + rnd() * 56, 4 + rnd() * 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#3b1440';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('SPRING', w / 2, 150);
    ctx.fillText('FEST', w / 2, 190);
    ctx.fillStyle = '#c26a8a';
    ctx.font = '15px "Trebuchet MS", sans-serif';
    ctx.fillText('FRIDAY · MAIN QUAD', w / 2, 236);
    ctx.fillText('MUSIC · ART · FOOD', w / 2, 260);
  } else {
    const grd = ctx.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, '#1b3a57'); grd.addColorStop(0.6, '#f0a964'); grd.addColorStop(1, '#2a1c2e');
    ctx.fillStyle = grd; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      const bw = 10 + rnd() * 26, bh = 40 + rnd() * 120;
      ctx.fillStyle = `rgba(10,16,30,${0.55 + rnd() * 0.35})`;
      ctx.fillRect(rnd() * w, h - bh, bw, bh);
      ctx.fillStyle = 'rgba(255,220,150,0.55)';
      for (let wnd = 0; wnd < 8; wnd++) {
        if (rnd() > 0.5) ctx.fillRect(rnd() * w, h - bh + rnd() * bh, 2, 3);
      }
    }
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 22px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('CITY LIGHTS', w / 2, 46);
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 6;
  ctx.strokeRect(0, 0, w, h);
  const tex = finish(c, 1);
  cache.set(key, tex);
  return tex;
}

export function petalSprite(): THREE.Texture {
  const key = 'petal';
  if (cache.has(key)) return cache.get(key)!;
  const size = 64;
  const { c, ctx } = canvas(size);
  ctx.clearRect(0, 0, size, size);
  const g = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,240,246,1)');
  g.addColorStop(0.55, 'rgba(255,190,214,0.95)');
  g.addColorStop(1, 'rgba(255,150,190,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(size / 2, size / 2, size * 0.3, size * 0.42, 0.5, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, tex);
  return tex;
}

export function shadowBlob(): THREE.Texture {
  const key = 'blob';
  if (cache.has(key)) return cache.get(key)!;
  const size = 128;
  const { c, ctx } = canvas(size);
  const g = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(0,0,0,0.55)');
  g.addColorStop(0.6, 'rgba(0,0,0,0.25)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  cache.set(key, tex);
  return tex;
}

export function notePaper(): THREE.Texture {
  const key = 'note';
  if (cache.has(key)) return cache.get(key)!;
  const w = 256, h = 256;
  const { c, ctx } = canvas(w, h);
  ctx.fillStyle = '#fdf7e3';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(120,150,190,0.35)';
  ctx.lineWidth = 1;
  for (let y = 44; y < h; y += 26) {
    ctx.beginPath(); ctx.moveTo(16, y); ctx.lineTo(w - 16, y); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,140,170,0.5)';
  ctx.beginPath(); ctx.moveTo(40, 0); ctx.lineTo(40, h); ctx.stroke();
  ctx.fillStyle = 'rgba(30,40,60,0.75)';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('notes', 52, 30);
  const tex = finish(c, 1);
  cache.set(key, tex);
  return tex;
}

/** Warm fallback material set */
/**
 * Градиент тоновой заливки: `steps` ступеней от полутени к свету.
 *
 * `floor` — яркость самой тёмной ступени. Раньше шкала шла от 1/steps ≈ 25 %,
 * и «теневая» сторона лица и футболки проваливалась почти в чёрный: на белой
 * ткани это читалось как грязное пятно, на коже — как немытая шея. В аниме
 * тень мягкая, поэтому нижняя ступень ~62 %, а разница между соседними
 * ступенями маленькая — картинка остаётся ступенчатой, но не грязной.
 */
export function toonGradient(steps = 3, floor = 0.62): THREE.Texture {
  const key = 'grad' + steps + 'f' + floor;
  if (cache.has(key)) return cache.get(key)!;
  // RGBA, а не RedFormat: на 5×1 однокомпонентной текстуре шейдер туновой
  // заливки (он сэмплит градиент как обычный цвет) выдавал не ступень, а
  // «пересыпь» — на лице и светлой одежде это читалось как грязная сетка
  // точек. Четыре байта на тексель убирают этот артефакт.
  const data = new Uint8Array(steps * 4);
  for (let i = 0; i < steps; i++) {
    const t = (i + 1) / steps;
    const v = Math.round(255 * (floor + (1 - floor) * t));
    data[i * 4] = v;
    data[i * 4 + 1] = v;
    data[i * 4 + 2] = v;
    data[i * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, steps, 1, THREE.RGBAFormat);
  tex.colorSpace = THREE.NoColorSpace;
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  cache.set(key, tex);
  return tex;
}
