/**
 * Волосы на живой голове MakeHuman.
 *
 * Прошлый вариант был «каской»: скиннированный слепок с черепа плюс плоское
 * полотно за спиной. Читаемость страдала — все стрижки выглядели одинаково.
 * Здесь волосы собираются из объёмных долей на эллипсоиде черепа:
 *
 *   - оболочка (затылок и темя) с радиусом чуть больше черепа;
 *   - пряди-клинья (чёлка, виски, локоны у лица) — сужающиеся к низу полоски
 *     того же эллипсоида, поэтому они лежат по форме головы, а не торчат;
 *   - объёмные детали: хвост, пучок, афро, шипы.
 *
 * Всё крепится к кости головы через `headSpace`: она отменяет rest-поворот
 * кости, чтобы координаты внутри были обычными «теловыми» (x вправо, y вверх,
 * z вперёд), и такие объекты корректно едут за головой.
 */
import * as THREE from 'three';
import { toon } from './anime';

/** Габариты черепа в координатах тела (метры). */
export interface HeadShape {
  /** центр черепа */
  cx: number;
  cy: number;
  cz: number;
  /** полуоси эллипсоида черепа */
  rx: number;
  ry: number;
  rz: number;
  /** линия бровей и подбородок — по ним режется чёлка */
  browY: number;
  chinY: number;
  crownY: number;
  eyeY: number;
}

const TAU = Math.PI * 2;

/** Точка на эллипсоиде: u — азимут от «вперёд» к правому уху, v — подъём. */
function onShell(shape: HeadShape, u: number, v: number, out = 1): THREE.Vector3 {
  const cv = Math.cos(v);
  return new THREE.Vector3(
    shape.cx + shape.rx * out * Math.sin(u) * cv,
    shape.cy + shape.ry * out * Math.sin(v),
    shape.cz + shape.rz * out * Math.cos(u) * cv,
  );
}

interface PatchOpts {
  u0: number;
  u1: number;
  v0: number;
  v1: number;
  /** во сколько раз дальше от центра черепа, чем поверхность (1.04 = 4 %) */
  out?: number;
  segU?: number;
  segV?: number;
  /** сужение к нижнему краю: 1 — не сужать, 0.1 — почти в точку */
  taper?: number;
  material: THREE.Material;
  /** дополнительный вынос кончика пряди наружу */
  tipOut?: number;
}

/** Кусок эллипсоида: оболочка или прядь. */
function patch(shape: HeadShape, o: PatchOpts): THREE.BufferGeometry {
  const segU = o.segU ?? 10;
  const segV = o.segV ?? 6;
  const taper = o.taper ?? 1;
  const out = o.out ?? 1.05;
  const tipOut = o.tipOut ?? 0;
  const pos: number[] = [];
  const idx: number[] = [];
  const uc = (o.u0 + o.u1) / 2;
  const uh = (o.u1 - o.u0) / 2;
  for (let i = 0; i <= segV; i++) {
    const t = i / segV; // 0 — нижний край, 1 — верхний
    const v = o.v0 + (o.v1 - o.v0) * t;
    const half = uh * (taper + (1 - taper) * t);
    const push = out + tipOut * (1 - t);
    for (let j = 0; j <= segU; j++) {
      const u = uc - half + (2 * half * j) / segU;
      const p = onShell(shape, u, v, push);
      pos.push(p.x, p.y, p.z);
    }
  }
  const row = segU + 1;
  for (let i = 0; i < segV; i++) {
    for (let j = 0; j < segU; j++) {
      const a = i * row + j;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/** Купол из нескольких перекрывающихся долей — «объём», а не гладкая каска. */
function lumpyCrown(shape: HeadShape, material: THREE.Material, opts: {
  out: number;
  count: number;
  vFrom: number;
  vTo: number;
  size: number;
  y?: number;
}) {
  const g = new THREE.Group();
  for (let i = 0; i < opts.count; i++) {
    const a = (i / opts.count) * TAU;
    const v = opts.vFrom + ((i * 0.37) % 1) * (opts.vTo - opts.vFrom);
    const p = onShell(shape, a, v, opts.out);
    const blob = new THREE.Mesh(new THREE.SphereGeometry(opts.size * (0.8 + ((i * 0.29) % 0.4)), 10, 8), material);
    blob.position.copy(p);
    if (opts.y) blob.position.y += opts.y;
    g.add(blob);
  }
  return g;
}

/** Вертикальный «хвост»: сужающаяся вниз колбаса из сегментов. */
function tail(shape: HeadShape, material: THREE.Material, opts: {
  from: THREE.Vector3;
  to: THREE.Vector3;
  r0: number;
  r1: number;
  bulge?: number;
  sag?: number;
  segs?: number;
}) {
  const segs = opts.segs ?? 8;
  const pos: number[] = [];
  const idx: number[] = [];
  const radial = 8;
  const curve = new THREE.CatmullRomCurve3([
    opts.from,
    opts.from.clone().lerp(opts.to, 0.45).add(new THREE.Vector3(0, 0, -(opts.bulge ?? 0.03))),
    opts.to.clone().add(new THREE.Vector3(0, -(opts.sag ?? 0), -(opts.bulge ?? 0.03) * 0.4)),
  ]);
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const c = curve.getPoint(t);
    const r = opts.r0 + (opts.r1 - opts.r0) * t;
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * TAU;
      pos.push(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r * 0.85, c.z + Math.sin(a) * r * 0.55);
    }
  }
  const row = radial + 1;
  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * row + j;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, material);
}

/**
 * Все волосы персонажа: возвращает группу в «теловых» координатах.
 * `hair` / `hairShade` / `hairHighlight` уже раскрашены в cast.ts.
 */
export function buildHair(
  style: string,
  colors: { hair: string; shade: string; highlight: string },
  shape: HeadShape,
): THREE.Group {
  const g = new THREE.Group();
  g.name = 'hair';
  const main = toon(colors.hair, { doubleSide: true });
  const dark = toon(colors.shade, { doubleSide: true });
  const light = toon(colors.highlight, { doubleSide: true });

  const add = (geo: THREE.BufferGeometry, mat: THREE.Material) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    g.add(mesh);
    return mesh;
  };

  // ── общая оболочка: темя + затылок ──────────────────────────────────────
  // темя от линии лба вверх (по всей окружности)
  add(patch(shape, { u0: -Math.PI, u1: Math.PI, v0: 0.22, v1: Math.PI / 2 + 0.03, out: 1.045, segU: 26, segV: 7, material: main }), main);
  // затылок и виски до линии ушей
  add(patch(shape, { u0: 1.02, u1: TAU - 1.02, v0: -0.62, v1: 0.32, out: 1.045, segU: 22, segV: 6, material: main }), main);

  // ── чёлка: клинья от темени к линии бровей ──────────────────────────────
  const bangs = (count: number, spread: number, vEnd: number, zig = 0.06) => {
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const u = -spread + 2 * spread * t;
      const w = (2 * spread / count) * 1.4;
      const v0 = vEnd - zig * (i % 2 === 0 ? 1 : 0.35);
      add(
        patch(shape, {
          u0: u - w, u1: u + w, v0, v1: 1.05,
          out: 1.07, segU: 4, segV: 5, taper: 0.22, tipOut: 0.004,
          material: i % 2 ? dark : main,
        }),
        i % 2 ? dark : main,
      );
    }
  };

  // ── локон у лица: длинная прядь вдоль щеки ──────────────────────────────
  const sideLock = (side: number, vEnd: number, width = 0.1, out = 1.06) => {
    const u = (side * Math.PI) / 2;
    add(
      patch(shape, {
        u0: u - width, u1: u + width, v0: vEnd, v1: 0.72,
        out, segU: 4, segV: 6, taper: 0.35, tipOut: 0.008,
        material: main,
      }),
      main,
    );
  };

  const chinRel = (shape.chinY - shape.crownY) / (2 * shape.ry); // -1 — подбородок

  switch (style) {
    case 'short': {
      // короткая стрижка: рваная чёлка и мелкая «взлохмаченность» по кромке
      bangs(9, 1.05, 0.36, 0.07);
      sideLock(1, 0.08, 0.06, 1.05);
      sideLock(-1, 0.08, 0.06, 1.05);
      // «взлохмаченность»: короткие торчащие пряди по кромке, не выше уха
      for (let i = 0; i < 10; i++) {
        // только затылок и виски: на лбу торчащие пряди читаются как брови
        const a = Math.PI - 2.0 + (i / 9) * 4.0;
        const v = 0.5 + ((i * 0.37) % 1) * 0.45;
        const p = onShell(shape, a, v, 1.06);
        const tuft = new THREE.Mesh(new THREE.ConeGeometry(shape.rx * 0.13, shape.rx * 0.28, 4), i % 2 ? dark : main);
        tuft.position.copy(p);
        const out = p.clone().sub(new THREE.Vector3(shape.cx, shape.cy, shape.cz)).normalize();
        tuft.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), out.add(new THREE.Vector3(0, 0.5, 0)).normalize());
        g.add(tuft);
      }
      break;
    }
    case 'bob': {
      bangs(6, 0.9, 0.32, 0.06);
      // боб: виски зависают над скулами, кончики чуть внутрь
      for (const side of [-1, 1] as const) {
        add(
          patch(shape, {
            u0: side * 0.55, u1: side * 1.45, v0: -0.42, v1: 0.42,
            out: 1.09, segU: 8, segV: 7, taper: 0.55, tipOut: 0.012,
            material: main,
          }),
          main,
        );
      }
      // затылок объёмнее — боб не обтягивает череп
      add(patch(shape, { u0: 1.5, u1: TAU - 1.5, v0: -0.75, v1: 0.4, out: 1.13, segU: 12, segV: 6, material: main }), main);
      break;
    }
    case 'long': {
      bangs(6, 0.95, 0.33, 0.05);
      // пряди, лежащие на плечах и груди
      for (const side of [-1, 1] as const) {
        add(
          patch(shape, {
            u0: side * 0.62, u1: side * 1.5, v0: -1.15, v1: 0.5,
            out: 1.07, segU: 8, segV: 9, taper: 0.5, tipOut: 0.014,
            material: main,
          }),
          main,
        );
        add(
          patch(shape, {
            u0: side * 0.3, u1: side * 1.0, v0: -1.05, v1: 0.4,
            out: 1.11, segU: 6, segV: 8, taper: 0.3, tipOut: 0.02,
            material: light,
          }),
          light,
        );
      }
      // масса на затылке и «полотно» до лопаток
      add(
        tail(shape, dark, {
          from: new THREE.Vector3(shape.cx, shape.cy + shape.ry * 0.15, shape.cz - shape.rz * 1.02),
          to: new THREE.Vector3(shape.cx, shape.chinY - shape.ry * 2.6, shape.cz - shape.rz * 0.75),
          r0: shape.rx * 0.92, r1: shape.rx * 1.15, bulge: 0.02, segs: 10,
        }).geometry,
        dark,
      );
      add(
        tail(shape, main, {
          from: new THREE.Vector3(shape.cx, shape.cy + shape.ry * 0.2, shape.cz - shape.rz * 1.14),
          to: new THREE.Vector3(shape.cx, shape.chinY - shape.ry * 2.2, shape.cz - shape.rz * 0.62),
          r0: shape.rx * 0.78, r1: shape.rx * 0.9, bulge: 0.015, segs: 10,
        }).geometry,
        main,
      );
      break;
    }
    case 'ponytail': {
      bangs(5, 0.8, 0.36, 0.05);
      for (const side of [-1, 1] as const) sideLock(side, 0.1, 0.06, 1.05);
      // хвост из затылка
      add(
        tail(shape, main, {
          from: new THREE.Vector3(shape.cx, shape.cy + shape.ry * 0.55, shape.cz - shape.rz * 0.95),
          to: new THREE.Vector3(shape.cx, shape.chinY - shape.ry * 0.9, shape.cz - shape.rz * 1.35),
          r0: shape.rx * 0.3, r1: shape.rx * 0.16, bulge: 0.06, sag: 0.02, segs: 10,
        }).geometry,
        main,
      );
      // резинка
      const band = new THREE.Mesh(new THREE.TorusGeometry(shape.rx * 0.34, shape.rx * 0.07, 8, 16), toon(colors.shade));
      band.position.set(shape.cx, shape.cy + shape.ry * 0.5, shape.cz - shape.rz * 0.98);
      band.rotation.x = 0.6;
      g.add(band);
      break;
    }
    case 'spiky': {
      bangs(5, 1.05, 0.4, 0.04);
      // шипы вокруг темени
      for (let i = 0; i < 11; i++) {
        const a = (i / 11) * TAU;
        const v = 0.55 + ((i * 0.31) % 1) * 0.75;
        const base = onShell(shape, a, v, 1.02);
        const tip = onShell(shape, a + 0.08, v + 0.35, 1.22);
        const cone = new THREE.Mesh(new THREE.ConeGeometry(shape.rx * 0.22, base.distanceTo(tip) * 1.1, 6), i % 2 ? dark : main);
        cone.position.copy(base.clone().lerp(tip, 0.5));
        cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tip.clone().sub(base).normalize());
        g.add(cone);
      }
      break;
    }
    case 'wavy': {
      // афро: объём сзади и сверху, лицо остаётся открытым
      add(patch(shape, { u0: 0.92, u1: TAU - 0.92, v0: -0.95, v1: 1.45, out: 1.34, segU: 22, segV: 9, material: main }), main);
      add(patch(shape, { u0: -1.05, u1: 1.05, v0: 0.44, v1: 1.45, out: 1.32, segU: 12, segV: 6, material: main }), main);
      const curls = lumpyCrown(shape, dark, { out: 1.3, count: 14, vFrom: -0.7, vTo: 1.25, size: shape.rx * 0.26 });
      g.add(curls);
      // передняя кромка: мелкие завитки надо лбом
      for (let i = 0; i < 5; i++) {
        const blob = new THREE.Mesh(new THREE.SphereGeometry(shape.rx * 0.17, 8, 6), i % 2 ? light : main);
        blob.position.copy(onShell(shape, -0.75 + i * 0.375, 0.42, 1.3));
        g.add(blob);
      }
      // затылок закрыт до шеи
      add(patch(shape, { u0: 1.2, u1: TAU - 1.2, v0: -0.85, v1: 0.2, out: 1.3, segU: 10, segV: 5, material: main }), main);
      break;
    }
    default: {
      bangs(6, 0.9, 0.34, 0.05);
      break;
    }
  }

  void chinRel;
  return g;
}
