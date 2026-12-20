/**
 * Shared building blocks for the anime/cel-shaded character models:
 *  - cached toon materials (flat colour + stepped ramp, like the reference art)
 *  - a screen-space-thickness inverted-hull outline (the ink line of the comic)
 *  - a ribbon builder used for hair locks, ribbons and cloth strips
 *  - canvas shirt prints
 */
import * as THREE from 'three';
import { toonGradient } from '../world/textures';

export const INK = 0x1b1622;

const matCache = new Map<string, THREE.MeshToonMaterial>();
export function toon(color: string, opts: { doubleSide?: boolean; map?: THREE.Texture; smooth?: boolean } = {}) {
  const key = `${color}|${opts.doubleSide ? 'd' : ''}|${opts.map ? opts.map.uuid : ''}|${opts.smooth ? 's' : ''}`;
  let m = matCache.get(key);
  if (!m) {
    // `smooth` — без ступенчатой рампы. На коже ступеньки 5×1 текстуры
    // превращались в «пересыпь» мелких точек на лице и шее; лицо — самая
    // заметная часть персонажа, для неё важнее чистая заливка, чем ступенька.
    m = new THREE.MeshToonMaterial({
      color: new THREE.Color(color),
      gradientMap: opts.smooth ? null : toonGradient(5, 0.66),
      map: opts.map ?? null,
      side: opts.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
    });
    // Soft fresnel rim on the silhouette — the thing that reads as "Genshin lighting".
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uRimColor = { value: new THREE.Color(0xbfe4ff) };
      shader.uniforms.uRimStrength = { value: 0.34 };
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform vec3 uRimColor;\nuniform float uRimStrength;')
        .replace('#include <tonemapping_fragment>', `
          {
            float rim = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
            rim = pow(rim, 3.2);
            gl_FragColor.rgb += uRimColor * rim * uRimStrength;
          }
          #include <tonemapping_fragment>`);
    };
    m.customProgramCacheKey = () => 'toon-rim';
    matCache.set(key, m);
  }
  return m;
}

export function flat(color: string, opts: { opacity?: number; map?: THREE.Texture; doubleSide?: boolean } = {}) {
  return new THREE.MeshBasicMaterial({
    color: new THREE.Color(color),
    map: opts.map ?? null,
    transparent: (opts.opacity ?? 1) < 1,
    opacity: opts.opacity ?? 1,
    depthWrite: (opts.opacity ?? 1) >= 1,
    side: opts.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
  });
}

// ── tapered limb ────────────────────────────────────────────────────────────
export interface TubeOptions {
  /** Extra radius at the muscle belly, in metres. */
  bulge?: number;
  /** Where the belly sits along the limb, 0 = top, 1 = bottom. */
  bulgeAt?: number;
  /** Depth squash: a thigh is not a pipe. */
  flat?: number;
  seg?: number;
  rings?: number;
}

/**
 * A limb that tapers from `rTop` to `rBottom` with an optional muscle belly.
 *
 * Capsules have one radius for the whole limb, which is why arms and legs read
 * as tubes. This builds the same silhouette the Blender body uses: a cone with
 * a gaussian swell for the biceps, the quads and the calf.
 */
export function taperedTube(rTop: number, rBottom: number, length: number, opts: TubeOptions = {}) {
  const { bulge = 0, bulgeAt = 0.35, flat = 1, seg = 16, rings = 12 } = opts;
  const pos: number[] = [];
  const idx: number[] = [];
  const radiusAt = (t: number) => {
    let r = rTop + (rBottom - rTop) * Math.pow(t, 0.85);
    if (bulge) r += bulge * Math.exp(-((t - bulgeAt) ** 2) / 0.045);
    return r;
  };
  for (let i = 0; i <= rings; i++) {
    const t = i / rings;
    const r = radiusAt(t);
    const y = -t * length;
    for (let s = 0; s < seg; s++) {
      const a = (s / seg) * Math.PI * 2;
      pos.push(Math.cos(a) * r, y, Math.sin(a) * r * flat);
    }
  }
  for (let i = 0; i < rings; i++) {
    for (let s = 0; s < seg; s++) {
      const a = i * seg + s;
      const b = i * seg + ((s + 1) % seg);
      const c = (i + 1) * seg + ((s + 1) % seg);
      const d = (i + 1) * seg + s;
      idx.push(a, b, c, a, c, d);
    }
  }
  // flat caps so the seam is closed under the joint spheres
  const topCentre = pos.length / 3;
  pos.push(0, 0, 0);
  const bottomCentre = pos.length / 3;
  pos.push(0, -length, 0);
  for (let s = 0; s < seg; s++) {
    idx.push(topCentre, (s + 1) % seg, s);
    const base = rings * seg;
    idx.push(bottomCentre, base + s, base + ((s + 1) % seg));
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// ── outline ─────────────────────────────────────────────────────────────────
// Screen-space inverted hull: every line is the same width in pixels no matter
// how far the camera is, the way cel-shaded games draw them. A world-space hull
// turns into a fat black ring around a face at portrait distance, which is
// exactly what used to happen with the head and hair.
const outlineViewport = { value: new THREE.Vector2(1600, 900) };
const OUTLINE_PIXELS = 1.15;

/** Feeds the drawing-buffer size to the shader so lines stay N pixels wide. */
export function setOutlineViewport(width: number, height: number) {
  outlineViewport.value.set(Math.max(1, width), Math.max(1, height));
}

const outlineMats = new Map<number, THREE.ShaderMaterial>();
function outlineMaterial(thickness: number) {
  const key = Math.round(thickness * 1000);
  let m = outlineMats.get(key);
  if (!m) {
    m = new THREE.ShaderMaterial({
      uniforms: {
        uThickness: { value: thickness },
        uColor: { value: new THREE.Color(INK) },
        uViewport: outlineViewport,
      },
      vertexShader: /* glsl */`
        uniform float uThickness;
        uniform vec2 uViewport;
        void main() {
          vec3 n = normalize(normalMatrix * normal);
          vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          // tilt the direction with the aspect ratio so lines stay even
          vec2 dir = vec2(n.x, n.y * (uViewport.x / uViewport.y));
          float len = length(dir);
          if (len > 1e-4) {
            dir /= len;
            // uThickness is authored in the same units as before (~0.02), so a
            // scale of 60 turns it into roughly two pixels of ink
            clip.xy += dir * (uThickness * 60.0 * ${OUTLINE_PIXELS.toFixed(2)}) * (2.0 / uViewport.y) * clip.w;
          }
          gl_Position = clip;
        }`,
      fragmentShader: /* glsl */`
        uniform vec3 uColor;
        void main() { gl_FragColor = vec4(uColor, 1.0); }`,
      side: THREE.BackSide,
    });
    // all materials share one uniform object, so a single resize updates them
    outlineMats.set(key, m);
  }
  return m;
}

/** Adds an inverted-hull outline as a child of `mesh`. */
export function addOutline(mesh: THREE.Mesh, thickness = 0.03) {
  const o = new THREE.Mesh(mesh.geometry, outlineMaterial(thickness));
  o.castShadow = false;
  o.receiveShadow = false;
  o.renderOrder = -1;
  o.matrixAutoUpdate = false;
  o.userData.outline = true; // по этому флагу дальние LOD'ы гасят обводку
  mesh.add(o);
  return o;
}

// ── ribbon / hair lock ──────────────────────────────────────────────────────
export interface RibbonOptions {
  /** Half-width at the root and at the tip. */
  width: number;
  tipWidth?: number;
  thickness?: number;
  /** Outward direction used to flatten the lock against the skull. */
  push?: THREE.Vector3;
  segments?: number;
  material: THREE.Material;
  twist?: number;
}

/**
 * Builds a tapered, slightly curved flat lock from control points.
 * Used for bangs, ponytails, ribbons, jacket flaps.
 */
export function ribbon(points: THREE.Vector3[], opts: RibbonOptions): THREE.Mesh {
  const seg = opts.segments ?? Math.max(6, points.length * 4);
  const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.4);
  const rings: THREE.Vector3[][] = [];
  const up = new THREE.Vector3(0, 1, 0);
  const tmpTangent = new THREE.Vector3();
  const tmpSide = new THREE.Vector3();
  const tmpNormal = new THREE.Vector3();

  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    const c = curve.getPoint(t);
    curve.getTangent(t, tmpTangent).normalize();
    const push = opts.push ? opts.push.clone().normalize() : c.clone().setY(0).normalize();
    tmpSide.crossVectors(tmpTangent, Math.abs(tmpTangent.dot(up)) > 0.95 ? push : up).normalize();
    if (tmpSide.lengthSq() < 0.001) tmpSide.set(1, 0, 0);
    tmpNormal.crossVectors(tmpSide, tmpTangent).normalize().lerp(push, 0.55).normalize();
    const w = THREE.MathUtils.lerp(opts.width, opts.tipWidth ?? opts.width * 0.25, t * t) * 0.5;
    const th = (opts.thickness ?? opts.width * 0.32) * (1 - t * 0.6) * 0.5;
    const twist = (opts.twist ?? 0) * t;
    const s = tmpSide.clone().multiplyScalar(Math.cos(twist)).addScaledVector(tmpNormal, Math.sin(twist));
    const n = tmpNormal.clone().multiplyScalar(Math.cos(twist)).addScaledVector(tmpSide, -Math.sin(twist));
    rings.push([
      c.clone().addScaledVector(s, w).addScaledVector(n, th),
      c.clone().addScaledVector(s, -w).addScaledVector(n, th),
      c.clone().addScaledVector(s, -w).addScaledVector(n, -th),
      c.clone().addScaledVector(s, w).addScaledVector(n, -th),
    ]);
  }

  const positions: number[] = [];
  for (const ring of rings) for (const v of ring) positions.push(v.x, v.y, v.z);
  const indices: number[] = [];
  for (let i = 0; i < rings.length - 1; i++) {
    const a = i * 4;
    const b = (i + 1) * 4;
    for (let k = 0; k < 4; k++) {
      const k2 = (k + 1) % 4;
      indices.push(a + k, b + k, b + k2);
      indices.push(a + k, b + k2, a + k2);
    }
  }
  // caps
  indices.push(0, 2, 1, 0, 3, 2);
  const last = (rings.length - 1) * 4;
  indices.push(last, last + 1, last + 2, last, last + 2, last + 3);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, opts.material);
  mesh.castShadow = true;
  return mesh;
}

/** Simple round-capped limb from a radius profile. */
export function limb(radiusTop: number, radiusBottom: number, length: number, material: THREE.Material, segments = 14) {
  const geo = new THREE.CylinderGeometry(radiusTop, radiusBottom, length, segments, 1, false);
  const mesh = new THREE.Mesh(geo, material);
  // round the caps so limbs never read as raw cylinders
  mesh.castShadow = true;
  return mesh;
}

/** Canvas print for t-shirts / posters / plaid. */
export function canvasTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  draw(ctx);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function teePrint(kind: 'hearts' | 'smiley' | 'plaid' | 'stripes' | 'tummy', base: string): THREE.CanvasTexture {
  return canvasTexture(256, 256, (ctx) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 256, 256);
    if (kind === 'tummy') {
      const words = ['MY', 'TUMMY', 'HURTS'];
      words.forEach((word, i) => {
        ctx.save();
        ctx.translate(128, 82 + i * 50);
        ctx.rotate((i - 1) * 0.04);
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#f2c94c';
        ctx.fillText(word, 0, 0);
        ctx.restore();
      });
    } else if (kind === 'hearts') {
      const words = ['MY', 'HEART', 'HURTS'];
      const colors = ['#ffd166', '#ff6b8a', '#7ad7f0'];
      words.forEach((word, i) => {
        ctx.save();
        ctx.translate(128, 74 + i * 56);
        ctx.rotate((i - 1) * 0.05);
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = colors[i];
        ctx.fillText(word, 0, 0);
        ctx.restore();
      });
      ctx.fillStyle = '#38d6c2';
      ctx.beginPath();
      ctx.arc(196, 214, 16, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 'smiley') {
      ctx.strokeStyle = '#2b2330';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(128, 132, 62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#2b2330';
      ctx.beginPath();
      ctx.arc(106, 114, 9, 0, Math.PI * 2);
      ctx.arc(150, 114, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(128, 136, 34, 0.2, Math.PI - 0.2);
      ctx.stroke();
      // headphones on the smiley, in honour of Noah
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(128, 132, 74, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    } else if (kind === 'plaid') {
      ctx.fillStyle = '#e8934a';
      ctx.fillRect(0, 0, 256, 256);
      ctx.fillStyle = 'rgba(120,52,26,.55)';
      for (let i = 0; i < 256; i += 64) {
        ctx.fillRect(i, 0, 26, 256);
        ctx.fillRect(0, i, 256, 26);
      }
      ctx.fillStyle = 'rgba(255,240,200,.30)';
      for (let i = 40; i < 256; i += 64) {
        ctx.fillRect(i, 0, 6, 256);
        ctx.fillRect(0, i, 256, 6);
      }
    } else {
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 256; i += 42) {
        ctx.fillStyle = i % 84 === 0 ? 'rgba(255,255,255,.85)' : 'rgba(20,20,30,.25)';
        ctx.fillRect(0, i, 256, 18);
      }
    }
  });
}

/** Shirt print baked into the torso UVs (front of a lathe sits at u = 0.25). */
export function shirtTexture(kind: 'hearts' | 'smiley' | 'tummy', base: string): THREE.CanvasTexture {
  return canvasTexture(512, 512, (ctx) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 512, 512);
    // subtle fabric shading so the body doesn't read as plastic
    const g = ctx.createLinearGradient(0, 512, 0, 0);
    g.addColorStop(0, 'rgba(0,0,0,.10)');
    g.addColorStop(0.35, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(255,255,255,.08)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    // LatheGeometry puts u = 0 at +Z (the chest), so the graphic is drawn twice:
    // once at x=0 and once at x=512, which makes it wrap seamlessly around the seam.
    for (const cx of [0, 512]) {
    if (kind === 'tummy') {
      // Kai's tee from the cast art
      const words = ['MY', 'TUMMY', 'HURTS'];
      const colors = ['#f2c94c', '#f2c94c', '#f2c94c'];
      words.forEach((word, i) => {
        ctx.save();
        ctx.translate(cx, 214 + i * 20);
        ctx.rotate((i - 1) * 0.04);
        ctx.font = 'bold 17px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = colors[i];
        ctx.fillText(word, 0, 0);
        ctx.restore();
      });
    } else if (kind === 'hearts') {
      const words = ['MY', 'HEART', 'HURTS'];
      const colors = ['#ffd166', '#ff6b8a', '#7ad7f0'];
      words.forEach((word, i) => {
        ctx.save();
        ctx.translate(cx, 196 + i * 24);
        ctx.rotate((i - 1) * 0.05);
        ctx.font = 'bold 19px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = colors[i];
        ctx.fillText(word, 0, 0);
        ctx.restore();
      });
      ctx.strokeStyle = '#38d6c2';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, 288, 9, 0, Math.PI * 2);
      ctx.stroke();
      // little heart
      ctx.fillStyle = '#ff6b8a';
      ctx.beginPath();
      ctx.moveTo(cx, 320);
      ctx.bezierCurveTo(cx - 13, 306, cx - 8, 294, cx, 302);
      ctx.bezierCurveTo(cx + 8, 294, cx + 13, 306, cx, 320);
      ctx.fill();
    } else {
      ctx.strokeStyle = '#2b2330';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, 250, 30, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#2b2330';
      ctx.beginPath();
      ctx.arc(cx - 10, 243, 4, 0, Math.PI * 2);
      ctx.arc(cx + 10, 243, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, 252, 15, 0.25, Math.PI - 0.25);
      ctx.stroke();
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(cx, 250, 36, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    }
    }
  });
}

/** Linear blend of two hex colours (t = 0 → a, t = 1 → b). */
export function mixHex(a: string, b: string, t: number): string {
  const ca = new THREE.Color(a);
  const cb = new THREE.Color(b);
  return `#${ca.lerp(cb, t).getHexString()}`;
}
