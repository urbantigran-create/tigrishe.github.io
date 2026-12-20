/**
 * Tiny software rasteriser shared by the offline QA scripts.
 *
 * There is no browser (and no GPU) in CI, so the previews are drawn here: a
 * z-buffered triangle fill with a 4-step toon ramp, canvas-texture sampling and
 * ink lines from depth discontinuities. It is a QA tool, not part of the game.
 */
import { createCanvas } from '@napi-rs/canvas';
import * as THREE from 'three';
import { mkdirSync, writeFileSync } from 'node:fs';

type AnyCanvas = import('@napi-rs/canvas').Canvas & { style?: Record<string, string> };

interface Tex { data: Uint8ClampedArray; w: number; h: number }
const texCache = new Map<string, Tex | null>();

function sampleTex(tex: THREE.Texture | null, u: number, v: number): [number, number, number, number] | null {
  if (!tex) return null;
  let cached = texCache.get(tex.uuid);
  if (cached === undefined) {
    const img = tex.image as AnyCanvas | undefined;
    if (!img || !(img as AnyCanvas).getContext) {
      texCache.set(tex.uuid, null);
      cached = null;
    } else {
      const ctx = (img as AnyCanvas).getContext('2d');
      const w = img.width;
      const h = img.height;
      const data = ctx.getImageData(0, 0, w, h).data;
      cached = { data, w, h };
      texCache.set(tex.uuid, cached);
    }
  }
  if (!cached) return null;
  const x = Math.min(cached.w - 1, Math.max(0, Math.floor((u - Math.floor(u)) * cached.w)));
  const y = Math.min(cached.h - 1, Math.max(0, Math.floor((1 - (v - Math.floor(v))) * cached.h)));
  const i = (y * cached.w + x) * 4;
  return [cached.data[i] / 255, cached.data[i + 1] / 255, cached.data[i + 2] / 255, cached.data[i + 3] / 255];
}

const toSRGB = (c: number) => Math.round(255 * Math.pow(Math.max(0, Math.min(1, c)), 1 / 2.2));

export interface RenderOpts {
  /**
   * Рисовать «чернила» — линии по разрывам глубины. Это НЕ игровой эффект:
   * у живых персонажей в игре обводок нет, растеризатор рисует их как
   * замену контурному hull'у, чтобы линейка читалась. Для честного сравнения
   * с игрой вызывать с ink: false.
   */
  ink?: boolean;
}

export function render(scene: THREE.Scene, camera: THREE.PerspectiveCamera, W = 1440, H = 900, opts: RenderOpts = {}) {
  const useInk = opts.ink !== false;
  const color = new Float32Array(W * H * 3);
  const depth = new Float32Array(W * H).fill(Infinity);

  // sky gradient background
  for (let y = 0; y < H; y++) {
    const t = y / H;
    const r = 0.62 + 0.23 * (1 - t);
    const g = 0.78 + 0.14 * (1 - t);
    const b = 0.94 - 0.02 * t;
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 3;
      color[i] = r; color[i + 1] = g; color[i + 2] = b;
    }
  }

  scene.updateMatrixWorld(true);
  camera.updateMatrixWorld(true);
  camera.updateProjectionMatrix();
  const viewProj = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  const normalMat = new THREE.Matrix3();
  const lightDir = new THREE.Vector3(-0.42, 0.85, 0.62).normalize();
  const tmp = new THREE.Vector3();
  const camPos = camera.position;

  const meshes: THREE.Mesh[] = [];
  scene.traverse((o) => {
    if ((o as THREE.Mesh).isMesh && o.visible && !(o as THREE.Mesh).name.startsWith('shadow')) meshes.push(o as THREE.Mesh);
  });

  const vp = new THREE.Vector4();

  for (const mesh of meshes) {
    const mat = mesh.material as THREE.Material & { color?: THREE.Color; map?: THREE.Texture | null; transparent?: boolean; opacity?: number; uniforms?: Record<string, { value: unknown }> };
    const isOutline = Boolean((mat as THREE.ShaderMaterial).isShaderMaterial);
    const outlineWidth = isOutline ? Number((mat as THREE.ShaderMaterial).uniforms?.uThickness?.value ?? 0.03) : 0;
    if (!mat) continue;
    const geo = mesh.geometry as THREE.BufferGeometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute | undefined;
    if (!posAttr) continue;
    const normAttr = geo.attributes.normal as THREE.BufferAttribute | undefined;
    const uvAttr = geo.attributes.uv as THREE.BufferAttribute | undefined;
    const index = geo.index;
    const triCount = index ? index.count / 3 : posAttr.count / 3;
    const base = mat.color ?? new THREE.Color(0xffffff);
    normalMat.getNormalMatrix(mesh.matrixWorld);
    const mapIsSRGB = Boolean(mat.map);

    for (let t = 0; t < triCount; t++) {
      const ids = [0, 1, 2].map((k) => (index ? index.getX(t * 3 + k) : t * 3 + k));
      const world = ids.map((id) => new THREE.Vector3().fromBufferAttribute(posAttr, id).applyMatrix4(mesh.matrixWorld));
      // toon shade from the face normal
      const vnorm = ids.map((id) => {
        if (!normAttr) return new THREE.Vector3(0, 0, 1);
        return new THREE.Vector3().fromBufferAttribute(normAttr, id).applyMatrix3(normalMat).normalize();
      });
      const ndlV = vnorm.map((n) => n.dot(lightDir));
      const rampOf = (ndl: number) => (ndl > 0.72 ? 1.0 : ndl > 0.32 ? 0.86 : ndl > 0.02 ? 0.68 : 0.5);
      const ramp = rampOf(ndlV[0] * 0.3 + ndlV[1] * 0.35 + ndlV[2] * 0.35);
      const rim = 0;

      let cols: [number, number, number, number][] = [];
      let uvs: { u: number; v: number }[] = [];
      void tmp; void camPos;
      if (mat.map && uvAttr) {
        cols = ids.map(() => [1, 1, 1, 1]);
        uvs = ids.map((id) => ({ u: uvAttr.getX(id), v: uvAttr.getY(id) }));
      } else {
        const shade = ramp;
        cols = ids.map(() => [base.r * (shade + rim), base.g * (shade + rim), base.b * (shade + rim), 1]);
      }

      const screen = ids.map((_, k) => {
        if (isOutline && normAttr) {
          const nv = new THREE.Vector3().fromBufferAttribute(normAttr, ids[k]).applyMatrix3(normalMat).normalize();
          const mv = world[k].clone().applyMatrix4(camera.matrixWorldInverse);
          const t = outlineWidth * (0.10 + Math.max(0.05, -mv.z) * 0.055);
          mv.addScaledVector(nv, t);
          vp.set(mv.x, mv.y, mv.z, 1).applyMatrix4(camera.projectionMatrix);
        } else {
          vp.set(world[k].x, world[k].y, world[k].z, 1).applyMatrix4(viewProj);
        }
        if (vp.w <= 0.02) return { x: 0, y: 0, z: 1, ok: false };
        return {
          x: (vp.x / vp.w * 0.5 + 0.5) * W,
          y: (1 - (vp.y / vp.w * 0.5 + 0.5)) * H,
          z: vp.z / vp.w,
          ok: true,
        };
      });
      if (!screen.every((s) => s.ok)) continue;

      const minX = Math.max(0, Math.floor(Math.min(...screen.map((s) => s.x))));
      const maxX = Math.min(W - 1, Math.ceil(Math.max(...screen.map((s) => s.x))));
      const minY = Math.max(0, Math.floor(Math.min(...screen.map((s) => s.y))));
      const maxY = Math.min(H - 1, Math.ceil(Math.max(...screen.map((s) => s.y))));
      if (maxX < minX || maxY < minY) continue;

      const [a, b, c] = screen;
      const area = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
      if (Math.abs(area) < 1e-6) continue;
      if (isOutline && area < 0) continue; // back faces only, like BackSide

      for (let py = minY; py <= maxY; py++) {
        for (let px = minX; px <= maxX; px++) {
          const w0 = ((b.x - px) * (c.y - py) - (b.y - py) * (c.x - px)) / area;
          const w1 = ((c.x - px) * (a.y - py) - (c.y - py) * (a.x - px)) / area;
          const w2 = 1 - w0 - w1;
          if (w0 < 0 || w1 < 0 || w2 < 0) continue;
          const z = w0 * a.z + w1 * b.z + w2 * c.z;
          const idx = py * W + px;
          if (z >= depth[idx]) continue;

          let r: number, g: number, bl: number, alpha: number;
          if (mat.map && uvAttr) {
            const u = w0 * uvs[0].u + w1 * uvs[1].u + w2 * uvs[2].u;
            const v = w0 * uvs[0].v + w1 * uvs[1].v + w2 * uvs[2].v;
            const s = sampleTex(mat.map, u, v);
            if (!s) continue;
            alpha = s[3];
            if (alpha < 0.04) continue;
            const shade = ramp;
            r = Math.pow(s[0], 2.2) * shade;
            g = Math.pow(s[1], 2.2) * shade;
            bl = Math.pow(s[2], 2.2) * shade;
            void mapIsSRGB;
          } else {
            r = cols[0][0];
            g = cols[0][1];
            bl = cols[0][2];
            alpha = 1;
          }
          if (alpha < 0.5) continue; // alpha-tested decals only in this preview
          if (isOutline) {
            color[idx * 3] = 0.011;
            color[idx * 3 + 1] = 0.008;
            color[idx * 3 + 2] = 0.016;
            continue;
          }
          depth[idx] = z;
          color[idx * 3] = r;
          color[idx * 3 + 1] = g;
          color[idx * 3 + 2] = bl;
        }
      }
    }
  }

  // ── ink lines from depth discontinuities (stand-in for the outline hull) ──
  const out = createCanvas(W, H);
  const ctx = out.getContext('2d');
  const img = ctx.createImageData(W, H);
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      let edge = false;
      if (depth[i] !== Infinity) {
        for (const [dx, dy] of [[1, 0], [0, 1]] as const) {
          const j = (y + dy) * W + (x + dx);
          const d = depth[j];
          if (d !== Infinity && Math.abs(d - depth[i]) > 0.0035 * Math.abs(depth[i])) edge = true;
        }
      }
      const px = i * 4;
      if (edge && useInk) {
        img.data[px] = 32; img.data[px + 1] = 26; img.data[px + 2] = 38; img.data[px + 3] = 255;
      } else {
        img.data[px] = toSRGB(color[i * 3]);
        img.data[px + 1] = toSRGB(color[i * 3 + 1]);
        img.data[px + 2] = toSRGB(color[i * 3 + 2]);
        img.data[px + 3] = 255;
      }
    }
  }
  ctx.putImageData(img, 0, 0);
  return out;
}


/** Renders one shot and writes it to preview/<name>.png. */
export function shoot(
  name: string,
  build: (scene: THREE.Scene, camera: THREE.PerspectiveCamera) => void,
  camPos: [number, number, number],
  look: [number, number, number],
  fov = 30,
  W = 1440,
  H = 900,
) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, W / H, 0.1, 900);
  camera.position.set(...camPos);
  camera.lookAt(...look);
  build(scene, camera);
  const canvas = render(scene, camera, W, H);
  const buf = canvas.toBuffer('image/png');
  mkdirSync('preview', { recursive: true });
  writeFileSync(`preview/${name}.png`, buf);
  console.log(`preview/${name}.png`);
}
