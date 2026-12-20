/**
 * Софт-рендер персонажа в PNG: без WebGL, но настоящей геометрией игры.
 *
 *   npx tsx scripts/render-character.ts --ids noah,kai,chips --views 200,20
 *   npx tsx scripts/render-character.ts --ids noah --views 0 --out preview/characters/noah.png --pose walk
 *
 * Что происходит: HumanCharacter собирается тем же кодом, что и в игре
 * (тело GLB + одежда-слепки + лицевая заплатка + волосы), затем вершины
 * скинятся через applyBoneTransform и треугольники рисуются на canvas
 * в порядке дальности. Свет — тот же toon-порог, что и в шейдере: 3 ступени.
 * Значит картинка честно показывает модель, а не «художественный концепт».
 */
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { JSDOM } from 'jsdom';
import { createCanvas, type SKRSContext2D } from '@napi-rs/canvas';

const ROOT = path.resolve(import.meta.dirname, '..');

// ── canvas-окружение для текстур лица ───────────────────────────────────────
const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'http://localhost/' });
const g = globalThis as unknown as Record<string, unknown>;
g.window = dom.window;
g.document = dom.window.document;
const origCreate = dom.window.document.createElement.bind(dom.window.document);
(dom.window.document as unknown as { createElement: (t: string) => unknown }).createElement = (tag: string) =>
  String(tag).toLowerCase() === 'canvas' ? createCanvas(512, 512) : origCreate(tag);

const { HumanCharacter } = await import('../src/entities/humanCharacter');
const { CHAR_LOOKS } = await import('../src/entities/cast');

const arg = (name: string, def = '') => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : def;
};
const ids = arg('ids', 'noah,kai,chips').split(',').filter(Boolean);
const views = arg('views', '200').split(',').map(Number);
const pose = arg('pose', 'stand');
const outPath = arg('out', 'preview/characters/sheet.png');
const TILE = Number(arg('size', '560'));
// при f = zoom*cellH и z≈3 м масштаб выходит zoom*cellH/3 px/м, значит
// чтобы 1.8 м влезли в ячейку, zoom ≈ 1.45
const ZOOM = Number(arg('zoom', '1.45'));
const FOCUS = Number(arg('focus', '0.87'));

const buffer = (id: string) => {
  const b = readFileSync(path.join(ROOT, 'public', 'models', 'mh', `${id}.glb`));
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
};

interface Tri {
  x: number[]; y: number[];
  /** глубина каждой вершины — по ней идёт z-буфер */
  z: number[];
  layer: number;
  /** полупрозрачная наклейка (лицо): рисуется вторым проходом с блендингом */
  decal: boolean;
  color: [number, number, number];
  shade: number;
  /** сглаженные нормали трёх вершин — по ним свет считается на пиксель */
  n?: [[number, number, number], [number, number, number], [number, number, number]];
  tex?: { img: unknown; u: number[]; v: number[] };
}

const LIGHT = new THREE.Vector3(0.45, 0.72, 0.55).normalize();

function tone(hex: string): [number, number, number] {
  const c = new THREE.Color(hex);
  return [c.r, c.g, c.b];
}

/**
 * Мягкий toon: две ступени с плавным переходом. Жёсткие три ступени на
 * вершинных нормалях дают «камуфляж» из пятен — свет должен считаться
 * по нормали треугольника, а не вершины.
 */
function shadeToon(ndotl: number) {
  const k = Math.max(0, Math.min(1, ndotl));
  return 0.84 + 0.16 * (k > 0.35 ? 1 : k / 0.35 * 0.72 + 0.28);
}

/**
 * Свет на пиксель: нормаль интерполируется по вершинам (сглаженные нормали),
 * поэтому ступень тона ложится плавно и на теле нет «камуфляжа» из пятен.
 */
function shadePixel(nx: number, ny: number, nz: number) {
  const len = Math.hypot(nx, ny, nz) || 1;
  const ndotl = (nx * LIGHT.x + ny * LIGHT.y + nz * LIGHT.z) / len;
  // полусферический подмес: сверху небо, снизу отражение от земли
  const hemi = 0.5 + 0.5 * (ny / len);
  const base = 0.74 + 0.26 * hemi;
  // нижняя граница: вырожденные нормали на кончиках прядей иначе красят в чёрный
  return Math.max(0.55, base * shadeToon(ndotl));
}

async function collect(char: HumanCharacter, yawDeg: number): Promise<Tri[]> {
  char.group.updateMatrixWorld(true);
  const yaw = (yawDeg * Math.PI) / 180;
  const root = new THREE.Matrix4().makeRotationY(yaw);
  const tris: Tri[] = [];
  const layers: Record<string, number> = { body: 0, socks: 1, top: 2, bottom: 2, shoes: 3, hair: 4, 'hair-sheet': 4, face: 6, mouth: 7 };
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const n = new THREE.Vector3();
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();

  char.group.traverse((obj) => {
    const mesh = obj as THREE.SkinnedMesh;
    if (!(mesh as unknown as { isMesh?: boolean }).isMesh) return;
    if (mesh.name === 'shadow') return;
    const only = process.env.MH_ONLY;
    if (only && !only.split(',').includes(mesh.name)) return;
    const geo = mesh.geometry;
    const pos = geo.getAttribute('position');
    const nrm = geo.getAttribute('normal');
    const uvAttr = geo.getAttribute('uv');
    const index = geo.index;
    const isSkinned = (mesh as unknown as { isSkinnedMesh?: boolean }).isSkinnedMesh;
    const mat = mesh.material as THREE.MeshBasicMaterial & { color?: THREE.Color };
    let base = mat.color ? [mat.color.r, mat.color.g, mat.color.b] as [number, number, number] : [0.8, 0.8, 0.8] as [number, number, number];
    if (process.env.MH_MAGENTA && mesh.name === 'body') base = [1, 0, 1];
    const map = (mat as unknown as { map?: { image?: unknown } | null }).map;

    const dbg = process.env.MH_DEBUG === '1';
    let maxSkin = 0;
    if (dbg && isSkinned) {
      const si = geo.getAttribute('skinIndex');
      for (let k = 0; k < si.count; k++) {
        maxSkin = Math.max(maxSkin, si.getX(k), si.getY(k), si.getZ(k), si.getW(k));
      }
      console.log('  mesh', mesh.name, 'skinned', isSkinned, 'maxSkin', maxSkin, 'bones', (mesh as THREE.SkinnedMesh).skeleton?.bones.length);
    }
    const world = (i: number, out: THREE.Vector3) => {
      out.fromBufferAttribute(pos, i);
      if (isSkinned) {
        try {
          (mesh as THREE.SkinnedMesh).applyBoneTransform(i, out);
        } catch (err) {
          const sk = (mesh as THREE.SkinnedMesh).skeleton;
          const si = geo.getAttribute('skinIndex');
          console.log('FAIL mesh', mesh.name, 'vert', i, 'idx', [si.getX(i), si.getY(i), si.getZ(i), si.getW(i)], 'bones', sk.bones.length, 'inv', sk.boneInverses.length);
          throw err;
        }
      }
      out.applyMatrix4(mesh.matrixWorld);
      out.applyMatrix4(root);
      // камера: сдвиг вниз, чтобы фигура попала в кадр
      out.y -= FOCUS;
      return out;
    };

    // Сглаженные нормали: берём те, что лежат в геометрии (smooth shading),
    // и сразу переводим в мировые координаты — свет считается по ним.
    const nrmAttr = geo.getAttribute('normal');
    const vn = new Float32Array(pos.count * 3);
    if (nrmAttr) {
      const m3 = new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld);
      const tmp = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        tmp.set(nrmAttr.getX(i), nrmAttr.getY(i), nrmAttr.getZ(i)).applyMatrix3(m3);
        tmp.x = tmp.x * root.elements[0] + tmp.z * root.elements[8];
        tmp.z = tmp.x * root.elements[2] + tmp.z * root.elements[10];
        tmp.normalize();
        vn[i * 3] = tmp.x; vn[i * 3 + 1] = tmp.y; vn[i * 3 + 2] = tmp.z;
      }
    }

    const count = index ? index.count : pos.count;
    for (let t = 0; t < count; t += 3) {
      const i0 = index ? index.getX(t) : t;
      const i1 = index ? index.getX(t + 1) : t + 1;
      const i2 = index ? index.getX(t + 2) : t + 2;
      world(i0, a);
      world(i1, b);
      world(i2, c);
      if (a.z > 0.4 || b.z > 0.4 || c.z > 0.4) continue; // за камерой
      // нормаль считаем по самому треугольнику: она честно описывает грань
      e1.subVectors(b, a);
      e2.subVectors(c, a);
      n.crossVectors(e1, e2).normalize();
      if (n.z < 0) n.negate(); // разворот к камере (камера смотрит в +Z)
      const ndotl = n.dot(LIGHT);
      const flip = n.z < 0 ? -1 : 1;
      const nw = (vi: number): [number, number, number] =>
        nrmAttr
          ? [vn[vi * 3] * flip, vn[vi * 3 + 1] * flip, vn[vi * 3 + 2] * flip]
          : [n.x, n.y, n.z];
      tris.push({
        x: [a.x, b.x, c.x],
        y: [a.y, b.y, c.y],
        z: [a.z, b.z, c.z],
        color: base,
        layer: layers[mesh.name] ?? 1,
        decal: mesh.name === 'face',
        shade: shadeToon(ndotl),
        n: [nw(i0), nw(i1), nw(i2)],
        tex: map?.image && uvAttr
          ? { img: map.image, u: [uvAttr.getX(i0), uvAttr.getX(i1), uvAttr.getX(i2)], v: [uvAttr.getY(i0), uvAttr.getY(i1), uvAttr.getY(i2)] }
          : undefined,
      });
    }
  });
  return tris;
}

function project(tris: Tri[], w: number, h: number, zoom: number) {
  const f = zoom * h;
  for (const t of tris) {
    for (let i = 0; i < 3; i++) {
      const z = t.z[i] + 3.0;
      const k = f / Math.max(0.35, z);
      t.x[i] = w / 2 + t.x[i] * k;
      t.y[i] = h / 2 - t.y[i] * k;
      t.z[i] = z;
    }
  }
  return tris;
}

function affine(
  du: number[], dv: number[], dx: number[], dy: number[],
): [number, number, number, number, number, number] {
  const det = (du[1] - du[0]) * (dv[2] - dv[0]) - (du[2] - du[0]) * (dv[1] - dv[0]);
  if (Math.abs(det) < 1e-9) return [1, 0, 0, 1, 0, 0];
  const a = ((dx[1] - dx[0]) * (dv[2] - dv[0]) - (dx[2] - dx[0]) * (dv[1] - dv[0])) / det;
  const c = ((dx[2] - dx[0]) * (du[1] - du[0]) - (dx[1] - dx[0]) * (du[2] - du[0])) / det;
  const b = ((dy[1] - dy[0]) * (dv[2] - dv[0]) - (dy[2] - dy[0]) * (dv[1] - dv[0])) / det;
  const d = ((dy[2] - dy[0]) * (du[1] - du[0]) - (dy[1] - dy[0]) * (du[2] - du[0])) / det;
  return [a, b, c, d, dx[0] - a * du[0] - c * dv[0], dy[0] - b * du[0] - d * dv[0]];
}

interface Raster {
  w: number; h: number;
  color: Uint8ClampedArray;
  depth: Float32Array;
}

/** Z-буфер: паинтер-сортировка на теле даёт z-fighting и «кожу» сквозь футболку. */
function rasterize(tris: Tri[], w: number, h: number, pre?: Raster): Raster {
  const color = pre ? pre.color : new Uint8ClampedArray(w * h * 4);
  const depth = pre ? pre.depth : new Float32Array(w * h).fill(Infinity);
  const texCache = new Map<unknown, ImageData>();

  for (const t of tris) {
    const x0 = t.x[0], y0 = t.y[0];
    const x1 = t.x[1], y1 = t.y[1];
    const x2 = t.x[2], y2 = t.y[2];
    const area = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0);
    if (Math.abs(area) < 0.01) continue;
    const minX = Math.max(0, Math.floor(Math.min(x0, x1, x2)));
    const maxX = Math.min(w - 1, Math.ceil(Math.max(x0, x1, x2)));
    const minY = Math.max(0, Math.floor(Math.min(y0, y1, y2)));
    const maxY = Math.min(h - 1, Math.ceil(Math.max(y0, y1, y2)));
    if (minX > maxX || minY > maxY) continue;

    let tex: ImageData | null = null;
    if (t.tex) {
      tex = texCache.get(t.tex.img) ?? null;
      if (!tex) {
        const img = t.tex.img as { width: number; height: number; getContext: (k: string) => CanvasRenderingContext2D };
        try {
          tex = img.getContext('2d').getImageData(0, 0, img.width, img.height);
        } catch {
          tex = null;
        }
        texCache.set(t.tex.img, tex ?? undefined);
      }
    }
    const tw = tex?.width ?? 1;
    const th = tex?.height ?? 1;

    const inv = 1 / area;
    const n0 = t.n?.[0], n1 = t.n?.[1], n2 = t.n?.[2];

    for (let py = minY; py <= maxY; py++) {
      const cy = py + 0.5;
      for (let px = minX; px <= maxX; px++) {
        const cx = px + 0.5;
        const w0 = ((x1 - cx) * (y2 - cy) - (x2 - cx) * (y1 - cy)) * inv;
        const w1 = ((x2 - cx) * (y0 - cy) - (x0 - cx) * (y2 - cy)) * inv;
        const w2 = 1 - w0 - w1;
        if (w0 < -0.0001 || w1 < -0.0001 || w2 < -0.0001) continue;
        const z = w0 * t.z[0] + w1 * t.z[1] + w2 * t.z[2];
        const idx = py * w + px;
        // наклейка лица всегда чуть ближе кожи, иначе щёки и веки её перекрывают
        const bias = t.decal ? 0.012 : 0;
        if (z - bias >= depth[idx]) continue;
        if (!t.decal) depth[idx] = z;

        // свет на пиксель по интерполированной нормали
        const sh = t.decal ? 0.97 : n0 && n1 && n2
          ? shadePixel(
              w0 * n0[0] + w1 * n1[0] + w2 * n2[0],
              w0 * n0[1] + w1 * n1[1] + w2 * n2[1],
              w0 * n0[2] + w1 * n1[2] + w2 * n2[2],
            )
          : t.shade;

        if (tex && t.tex) {
          const u = w0 * t.tex.u[0] + w1 * t.tex.u[1] + w2 * t.tex.u[2];
          const v = w0 * t.tex.v[0] + w1 * t.tex.v[1] + w2 * t.tex.v[2];
          // повторяющиеся текстуры (клетка) выходят за [0,1] — нужен wrap
          const uw = u - Math.floor(u);
          const vw = v - Math.floor(v);
          const tx = Math.min(tw - 1, Math.max(0, Math.round(uw * tw)));
          const ty = Math.min(th - 1, Math.max(0, Math.round((1 - vw) * th)));
          const ti = (ty * tw + tx) * 4;
          const alpha = tex.data[ti + 3] / 255;
          if (alpha < 0.02) {
            depth[idx] = Infinity; // прозрачный пиксель не закрывает то, что под ним
            continue;
          }
          if (t.decal) {
            // наклейка: обычный alpha-blend поверх кожи, глубину не трогаем
            const inv = 1 - alpha;
            const ia = 1 - alpha;
            color[idx * 4] = tex.data[ti] * sh * alpha + color[idx * 4] * ia;
            color[idx * 4 + 1] = tex.data[ti + 1] * sh * alpha + color[idx * 4 + 1] * ia;
            color[idx * 4 + 2] = tex.data[ti + 2] * sh * alpha + color[idx * 4 + 2] * ia;
            color[idx * 4 + 3] = 255;
            depth[idx] = z;
            continue;
          }
          // как в three.js: карта умножается на цвет материала (в игре пряди
          // волос — белая текстура на цветном материале, поэтому без этого
          // умножения все причёски выходили седыми)
          color[idx * 4] = tex.data[ti] * sh * t.color[0];
          color[idx * 4 + 1] = tex.data[ti + 1] * sh * t.color[1];
          color[idx * 4 + 2] = tex.data[ti + 2] * sh * t.color[2];
        } else {
          color[idx * 4] = t.color[0] * sh * 255;
          color[idx * 4 + 1] = t.color[1] * sh * 255;
          color[idx * 4 + 2] = t.color[2] * sh * 255;
        }
        color[idx * 4 + 3] = 255;
      }
    }
  }
  return { w, h, color, depth };
}

/** Рисуем результат растра в ячейку: сначала фон, потом пиксели с глубиной. */
function blit(ctx: SKRSContext2D, ras: Raster, dx: number, dy: number, bg: [string, string]) {
  const grad = ctx.createLinearGradient(0, dy, 0, dy + ras.h);
  grad.addColorStop(0, bg[0]);
  grad.addColorStop(1, bg[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(dx, dy, ras.w, ras.h);
  const img = createCanvas(ras.w, ras.h);
  const ictx = img.getContext('2d');
  const data = ictx.createImageData(ras.w, ras.h);
  data.data.set(ras.color);
  ictx.putImageData(data, 0, 0);
  ctx.drawImage(img, dx, dy);
}

async function build(id: string) {
  const opts = CHAR_LOOKS[id] ?? CHAR_LOOKS.kai;
  const char = new HumanCharacter(id, opts, buffer(id));
  for (let i = 0; i < 80 && !char.ready; i++) await new Promise((r) => setTimeout(r, 10));
  if (pose === 'walk') {
    char.update(1 / 30, true, 3.4);
    char.update(1 / 30, true, 3.4);
  } else {
    char.update(1 / 30, false, 0);
  }
  return char;
}

const cols = views.length;
const rows = ids.length;
const canvas = createCanvas(TILE * cols, Math.round(TILE * 1.55) * rows);
const ctx = canvas.getContext('2d');
ctx.fillStyle = '#5a6474';
ctx.fillRect(0, 0, canvas.width, canvas.height);

for (let r = 0; r < rows; r++) {
  const id = ids[r];
  const char = await build(id);
  const cellH = Math.round(TILE * 1.55);
  for (let cIdx = 0; cIdx < cols; cIdx++) {
    const tris = await collect(char, views[cIdx]);
    project(tris, TILE, cellH, ZOOM);
    const solid = tris.filter((t) => !t.decal);
    const decals = tris.filter((t) => t.decal);
    const ras = rasterize(solid, TILE, cellH);
    if (decals.length) rasterize(decals, TILE, cellH, ras);
    blit(ctx, ras, cIdx * TILE, r * cellH, ['#6d7a8c', '#49525f']);
  }
  console.log(`${id}: ${char.group.children.length} узлов, кадров ${cols}`);
  char.dispose();
}

mkdirSync(path.dirname(path.resolve(ROOT, outPath)), { recursive: true });
writeFileSync(path.resolve(ROOT, outPath), await canvas.encode('png'));
console.log(`png -> ${outPath} (${canvas.width}×${canvas.height})`);
