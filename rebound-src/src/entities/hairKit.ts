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


/**
 * Слить меши группы по материалам. Причёска собирается из десятков мелких
 * деталей (оболочка, клинья, локоны, шипы) — по отдельности это 20–30
 * draw-call'ов на голову, а после слияния их 2–4.
 */
function mergeByMaterial(group: THREE.Group): THREE.Group {
  const out = new THREE.Group();
  out.name = group.name;
  const byMat = new Map<THREE.Material, { pos: number[]; nrm: number[]; uv: number[]; idx: number[] }>();
  group.updateMatrixWorld(true);
  group.traverse((obj) => {
    const m = obj as THREE.Mesh;
    if (!(m as unknown as { isMesh?: boolean }).isMesh) return;
    const mat = m.material as THREE.Material;
    const geo = m.geometry.clone();
    geo.applyMatrix4(m.matrixWorld);
    const pos = geo.getAttribute('position');
    const nrm = geo.getAttribute('normal');
    const uv = geo.getAttribute('uv');
    if (!pos) return;
    const bucket = byMat.get(mat) ?? { pos: [], nrm: [], uv: [], idx: [] };
    const base = bucket.pos.length / 3;
    for (let i = 0; i < pos.count; i++) {
      bucket.pos.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      if (nrm) bucket.nrm.push(nrm.getX(i), nrm.getY(i), nrm.getZ(i));
      // UV нужны: пряди рисуются текстурой, а не геометрией
      if (uv) bucket.uv.push(uv.getX(i), uv.getY(i));
      else bucket.uv.push(0, 0);
    }
    const index = geo.index;
    if (index) for (let i = 0; i < index.count; i++) bucket.idx.push(base + index.getX(i));
    else for (let i = 0; i < pos.count; i++) bucket.idx.push(base + i);
    byMat.set(mat, bucket);
    geo.dispose();
  });
  for (const [mat, b] of byMat) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
    if (b.nrm.length) geo.setAttribute('normal', new THREE.Float32BufferAttribute(b.nrm, 3));
    if (b.uv.length) geo.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
    geo.setIndex(b.idx);
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    out.add(mesh);
  }
  return out;
}

/**
 * Точка на эллипсоиде черепа: u — азимут от «вперёд» к правому уху, v — подъём.
 * `grow` — на сколько МЕТРОВ отодвинуть поверхность от черепа. Именно метры, а
 * не проценты: процентный отступ на маленькой голове даёт доли миллиметра, и
 * волосы начинают драться с кожей по глубине (проплешины на затылке).
 */
function onShell(shape: HeadShape, u: number, v: number, grow = 0.012): THREE.Vector3 {
  const cv = Math.cos(v);
  const sx = Math.sin(u) * cv;
  const sy = Math.sin(v);
  const sz = Math.cos(u) * cv;
  // СУПЕРэллипсоид, а не эллипсоид: череп «коробчатее» эллипсоида, и на
  // диагоналях (темя-затылок) обычный эллипсоид уходит ВНУТРЬ кожи — отсюда
  // проплешины. Показатель 2.6 прижимает поверхность к черепу по диагоналям.
  const k = Math.pow(
    Math.pow(Math.abs(sx), 2.6) + Math.pow(Math.abs(sy), 2.6) + Math.pow(Math.abs(sz), 2.6),
    1 / 2.6,
  ) || 1;
  return new THREE.Vector3(
    shape.cx + ((shape.rx + grow) * sx) / k,
    shape.cy + ((shape.ry + grow) * sy) / k,
    shape.cz + ((shape.rz + grow) * sz) / k,
  );
}

interface PatchOpts {
  u0: number;
  u1: number;
  v0: number;
  v1: number;
  /** отступ от черепа в метрах */
  grow?: number;
  segU?: number;
  segV?: number;
  /** сужение к нижнему краю: 1 — не сужать, 0.1 — почти в точку */
  taper?: number;
  material: THREE.Material;
  /** дополнительный вынос кончика пряди, метры */
  tipGrow?: number;
}

/** Кусок эллипсоида: оболочка или прядь. */
function patch(shape: HeadShape, o: PatchOpts): THREE.BufferGeometry {
  const segU = o.segU ?? 10;
  const segV = o.segV ?? 6;
  const taper = o.taper ?? 1;
  const grow = o.grow ?? 0.012;
  const tipGrow = o.tipGrow ?? 0;
  const pos: number[] = [];
  const idx: number[] = [];
  const uvs: number[] = [];
  const uc = (o.u0 + o.u1) / 2;
  const uh = (o.u1 - o.u0) / 2;
  for (let i = 0; i <= segV; i++) {
    const t = i / segV; // 0 — нижний край, 1 — верхний
    const v = o.v0 + (o.v1 - o.v0) * t;
    const half = uh * (taper + (1 - taper) * t);
    const push = grow + tipGrow * (1 - t);
    for (let j = 0; j <= segU; j++) {
      const u = uc - half + (2 * half * j) / segU;
      const p = onShell(shape, u, v, push);
      pos.push(p.x, p.y, p.z);
      // по u — «вдоль» причёски, поэтому повторов текстуры тем больше, чем
      // шире патч: плотность прядей не зависит от размера детали
      uvs.push((j / segU) * Math.max(1, Math.abs(o.u1 - o.u0) / 0.09), t);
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
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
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
  /** Ограничение по азимуту: афро не должно заходить на лицо. */
  uFrom?: number;
  uTo?: number;
}) {
  const g = new THREE.Group();
  const uFrom = opts.uFrom ?? 0;
  const uTo = opts.uTo ?? TAU;
  for (let i = 0; i < opts.count; i++) {
    const a = uFrom + (i / opts.count) * (uTo - uFrom);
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
  underCap = false,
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

  if (underCap) {
    // под кепкой волосы только по кромке: иначе причёска оказывается СНАРУЖИ
    // кепки (она растёт от черепа на 2 см больше купола) и кепка исчезает
    add(patch(shape, { u0: 1.0, u1: TAU - 1.0, v0: -0.55, v1: 0.25, grow: 0.008, segU: 20, segV: 5, material: dark }), dark);
    for (const side of [-1, 1] as const) {
      const u = (side * Math.PI) / 2;
      add(patch(shape, { u0: u - 0.09, u1: u + 0.09, v0: 0.02, v1: 0.34, grow: 0.01, segU: 4, segV: 4, taper: 0.5, material: main }), main);
    }
    return mergeByMaterial(g);
  }


  // ── общая оболочка: темя + затылок ──────────────────────────────────────
  // темя от линии лба вверх (по всей окружности)
  add(patch(shape, { u0: -Math.PI, u1: Math.PI, v0: 0.22, v1: Math.PI / 2 + 0.03, grow: 0.012, segU: 26, segV: 7, material: main }), main);
  // затылок и виски до линии ушей
  add(patch(shape, { u0: 1.02, u1: TAU - 1.02, v0: -0.62, v1: 0.32, grow: 0.012, segU: 22, segV: 6, material: main }), main);

  // ── чёлка: клинья от темени к линии бровей ──────────────────────────────
  const bangs = (count: number, spread: number, vEnd: number, zig = 0.06) => {
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const u = -spread + 2 * spread * t;
      const w = (2 * spread / count) * 1.15;
      const v0 = vEnd - zig * (i % 2 === 0 ? 1 : 0.4);
      add(
        patch(shape, {
          // чёлка — узкая полоса от линии роста волос до бровей; если тянуть
          // клин до темени, он накрывает весь череп и получается «шахматка»
          u0: u - w, u1: u + w, v0, v1: 0.66,
          grow: 0.020, segU: 4, segV: 4, taper: 0.22, tipGrow: 0.006,
          material: main,
        }),
        main,
      );
    }
  };

  // ── локон у лица: длинная прядь вдоль щеки ──────────────────────────────
  const sideLock = (side: number, vEnd: number, width = 0.1, grow = 0.026) => {
    const u = (side * Math.PI) / 2;
    add(
      patch(shape, {
        u0: u - width, u1: u + width, v0: vEnd, v1: 0.72,
        grow, segU: 4, segV: 6, taper: 0.35, tipGrow: 0.010,
        material: main,
      }),
      main,
    );
  };

  const chinRel = (shape.chinY - shape.crownY) / (2 * shape.ry); // -1 — подбородок

  switch (style) {
    case 'short': {
      // короткая стрижка: рваная чёлка и мелкая «взлохмаченность» по кромке
      bangs(6, 1.05, 0.34, 0.05);
      sideLock(1, 0.08, 0.06, 0.020);
      sideLock(-1, 0.08, 0.06, 0.020);
      // «взлохмаченность»: короткие торчащие пряди по кромке, не выше уха
      for (let i = 0; i < 10; i++) {
        // только затылок и виски: на лбу торчащие пряди читаются как брови
        const a = Math.PI - 2.0 + (i / 9) * 4.0;
        const v = 0.5 + ((i * 0.37) % 1) * 0.45;
        const p = onShell(shape, a, v, 0.022);
        const tuft = new THREE.Mesh(new THREE.ConeGeometry(shape.rx * 0.13, shape.rx * 0.28, 4), i % 2 ? dark : main);
        tuft.position.copy(p);
        const out = p.clone().sub(new THREE.Vector3(shape.cx, shape.cy, shape.cz)).normalize();
        tuft.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), out.add(new THREE.Vector3(0, 0.5, 0)).normalize());
        g.add(tuft);
      }
      break;
    }
    case 'shaggy': {
      // «Взлохмаченная» короткая стрижка по карточке KAI: рваная чёлка,
      // пряди у висков и торчащие кончики по всей кромке — не горшок.
      bangs(7, 1.02, 0.30, 0.075);
      sideLock(1, 0.05, 0.05, 0.022);
      sideLock(-1, 0.05, 0.05, 0.022);
      for (const side of [-1, 1] as const) {
        // длинная прядь у виска, почти до скулы
        add(
          patch(shape, {
            u0: side * 0.55, u1: side * 1.05, v0: 0.42, v1: -0.55,
            grow: 0.028, segU: 6, segV: 7, taper: 0.4, tipGrow: 0.02,
            material: side > 0 ? main : dark,
          }),
          main,
        );
      }
      // торчащие пряди по кромке: от затылка до висков, разной длины
      for (let i = 0; i < 14; i++) {
        const a = Math.PI - 2.2 + (i / 13) * 4.4;
        const v = 0.45 + ((i * 0.41) % 1) * 0.5;
        const p = onShell(shape, a, v, 0.028);
        const len = shape.rx * (0.3 + ((i * 0.53) % 1) * 0.22);
        const tuft = new THREE.Mesh(new THREE.ConeGeometry(shape.rx * 0.12, len, 4), i % 3 === 0 ? dark : main);
        tuft.position.copy(p);
        const out = p.clone().sub(new THREE.Vector3(shape.cx, shape.cy, shape.cz)).normalize();
        out.add(new THREE.Vector3(0, 0.75, 0)).normalize();
        tuft.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), out);
        g.add(tuft);
      }
      break;
    }
    case 'bob': {
      bangs(5, 0.95, 0.32, 0.05);
      // боб: виски зависают над скулами, кончики чуть внутрь. Верх пряди
      // обязательно перекрывает купол (v1 0.58 против 0.22 у оболочки),
      // иначе между виском и теменем остаётся щель и прядь читается как
      // отдельный «парик», висящий у щеки.
      for (const side of [-1, 1] as const) {
        add(
          patch(shape, {
            u0: side * 0.34, u1: side * 1.45, v0: -0.42, v1: 0.58,
            grow: 0.020, segU: 9, segV: 8, taper: 0.55, tipGrow: 0.014,
            material: main,
          }),
          main,
        );
      }
      // затылок объёмнее — боб не обтягивает череп
      add(patch(shape, { u0: 1.5, u1: TAU - 1.5, v0: -0.75, v1: 0.4, grow: 0.032, segU: 12, segV: 6, material: main }), main);
      break;
    }
    case 'long': {
      bangs(5, 0.95, 0.33, 0.05);
      // пряди, лежащие на плечах и груди
      for (const side of [-1, 1] as const) {
        // пряди вдоль щёк: наружный слой шире, внутренний — узкой прядкой,
        // чтобы лицо оставалось открытым
        add(
          patch(shape, {
            u0: side * 1.22, u1: side * 1.66, v0: -1.55, v1: 0.40,
            grow: 0.024, segU: 8, segV: 9, taper: 0.5, tipGrow: 0.014,
            material: main,
          }),
          main,
        );
        add(
          patch(shape, {
            u0: side * 1.30, u1: side * 1.48, v0: -0.95, v1: 0.2,
            grow: 0.018, segU: 4, segV: 7, taper: 0.35, tipGrow: 0.016,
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
      for (const side of [-1, 1] as const) sideLock(side, 0.1, 0.06, 0.020);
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
        const base = onShell(shape, a, v, 0.006);
        const tip = onShell(shape, a + 0.08, v + 0.35, 0.055);
        const cone = new THREE.Mesh(new THREE.ConeGeometry(shape.rx * 0.22, base.distanceTo(tip) * 1.1, 6), i % 2 ? dark : main);
        cone.position.copy(base.clone().lerp(tip, 0.5));
        cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tip.clone().sub(base).normalize());
        g.add(cone);
      }
      break;
    }
    case 'wavy': {
      // афро: объём сзади и сверху, лицо остаётся открытым
      add(patch(shape, { u0: 0.92, u1: TAU - 0.92, v0: -0.95, v1: 1.45, grow: 0.080, segU: 22, segV: 9, material: main }), main);
      add(patch(shape, { u0: -1.05, u1: 1.05, v0: 0.44, v1: 1.45, grow: 0.075, segU: 12, segV: 6, material: main }), main);
      // завитки — по бокам и затылку: в лицо они не заходят, иначе афро
      // превращается в шлем, за которым не видно человека
      const curls = lumpyCrown(shape, dark, {
        out: 0.070, count: 14, vFrom: -0.7, vTo: 1.25, size: shape.rx * 0.26,
        uFrom: 0.95, uTo: TAU - 0.95,
      });
      g.add(curls);
      // и отдельно по темени, где лица уже нет
      g.add(lumpyCrown(shape, main, {
        out: 0.062, count: 7, vFrom: 0.75, vTo: 1.3, size: shape.rx * 0.22,
      }));
      // кромка надо лбом: мелкие завитки выше бровей, не на них
      for (let i = 0; i < 5; i++) {
        const blob = new THREE.Mesh(new THREE.SphereGeometry(shape.rx * 0.15, 8, 6), i % 2 ? light : main);
        blob.position.copy(onShell(shape, -0.7 + i * 0.35, 0.62, 0.062));
        g.add(blob);
      }
      // затылок закрыт до шеи
      add(patch(shape, { u0: 1.2, u1: TAU - 1.2, v0: -0.85, v1: 0.2, grow: 0.070, segU: 10, segV: 5, material: main }), main);
      break;
    }
    default: {
      bangs(6, 0.9, 0.34, 0.05);
      break;
    }
  }

  // Блик по темени пробовал — на расстоянии 1 % от оболочки он даёт муар
  // (два слоя почти в одной плоскости), поэтому «блеск» отдан материалу:
  // у тонового шейдера и так есть rim-подсветка по силуэту.

  // Пряди пробовал двумя способами: поднятые над оболочкой — читаются как
  // проволочный каркас, вплотную — дают муар. Пока причёска держится на
  // силуэте (оболочка + чёлка + объёмы), а не на отдельных волосках.

  void chinRel;
  return mergeByMaterial(g);
}
