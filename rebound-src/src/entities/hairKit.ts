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
  /**
   * Косой срез: насколько сдвинуть прядь по азимуту у НИЖНЕГО края (рад).
   * Положительное — к правому уху (~+x), отрицательное — к левому. Без этого
   * все пряди чёлки висят строго вертикально и читаются ровным «горшком»,
   * а по карточке Kai чёлка зачёсана набок одним длинным вихром.
   */
  skew?: number;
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
    const shift = (o.skew ?? 0) * (1 - t);
    for (let j = 0; j <= segU; j++) {
      const u = uc + shift - half + (2 * half * j) / segU;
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
 * Объёмная прядь: сплющенная «колбаска», которая едет по кривой вдоль черепа.
 *
 * Патчи-клинья лежат ровно на поверхности головы, и любая стрижка из них
 * сливается в гладкую «каску». Настоящая прядь имеет толщину: у корня 3–4 см,
 * к кончику сходит на нет, а поперёк головы сплющена. Поэтому силуэт получает
 * рваную кромку, а не линию.
 */
function lock(shape: HeadShape, material: THREE.Material, opts: {
  /** точки: [азимут, подъём, отступ от черепа в метрах] */
  path: Array<[number, number, number]>;
  r0: number;
  r1: number;
  /** сплющивание поперёк нормали: 1 — круглая, 0.5 — лента */
  flat?: number;
  segs?: number;
}): THREE.Mesh {
  const segs = opts.segs ?? 10;
  const flat = opts.flat ?? 0.55;
  const pts = opts.path.map(([u, v, grow]) => onShell(shape, u, v, grow));
  const curve = new THREE.CatmullRomCurve3(pts.length > 2 ? pts : [pts[0], pts[0].clone().lerp(pts[pts.length - 1], 0.5), pts[pts.length - 1]]);
  const head = new THREE.Vector3(shape.cx, shape.cy, shape.cz);
  const pos: number[] = [];
  const idx: number[] = [];
  const radial = 8;
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const c = curve.getPoint(t);
    const tan = curve.getTangent(t).normalize();
    // нормаль — от черепа наружу; это «толщина» пряди
    const nrm = c.clone().sub(head).normalize();
    // если прядь почти параллельна нормали, базис вырождается — подстраховка
    const bin = new THREE.Vector3().crossVectors(tan, nrm);
    if (bin.lengthSq() < 1e-6) bin.crossVectors(tan, up);
    bin.normalize();
    const n = new THREE.Vector3().crossVectors(bin, tan).normalize();
    const r = (opts.r0 + (opts.r1 - opts.r0) * t) * (t > 0.85 ? 1 - (t - 0.85) * 3.2 : 1);
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * TAU;
      const ox = n.x * Math.cos(a) * r * flat + bin.x * Math.sin(a) * r;
      const oy = n.y * Math.cos(a) * r * flat + bin.y * Math.sin(a) * r;
      const oz = n.z * Math.cos(a) * r * flat + bin.z * Math.sin(a) * r;
      pos.push(c.x + ox, c.y + oy, c.z + oz);
    }
  }
  const row = radial + 1;
  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * row + j;
      const b = a + 1;
      const cc = a + row;
      const d = cc + 1;
      idx.push(a, cc, b, b, cc, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  return mesh;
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
      // Kai по карточке @octo__pie: отросший «шэг» до скул, длинная чёлка-
      // вихрь через лоб справа налево, прикрытые уши, подвёрнутые кончики на
      // затылке. Пряди собраны объёмными `lock`-ми: клинья-патчи лежали ровно
      // по черепу и давали стрижку «под горшок» с гладкой кромкой.
      const fringe: Array<[number, number, number, number, number, THREE.Material]> = [
        // Корень пряди — на ЛИНИИ РОСТА (v≈0.86), а не на темени. Пряди,
        // начатые у макушки, стекают по всей голове и читаются щупальцами:
        // ровно это и было видно на превью, собранном в Blender.
        // [u корня, u кончика, v кончика, радиус, отступ, материал]
        // Кончики опущены до линии бровей и чуть ниже: на карточке Kai чёлка
        // лежит на лбу и задевает брови, а не обрывается на середине лба.
        // Заодно она закрывает верхний край «плиты лица» модели.
        [0.50, 0.22, 0.12, 0.020, 0.018, main],
        [0.34, -0.10, 0.00, 0.020, 0.019, main],
        [0.18, -0.44, -0.08, 0.019, 0.020, main],
        [0.02, -0.78, -0.12, 0.018, 0.021, main],
        [-0.10, -1.02, -0.04, 0.017, 0.022, main],
        [0.34, -0.02, 0.06, 0.017, 0.024, dark],
        [0.16, -0.40, -0.02, 0.016, 0.026, dark],
        [0.62, 0.36, 0.20, 0.015, 0.028, light],
        [0.44, 0.08, 0.04, 0.014, 0.030, light],
        [0.24, -0.26, -0.06, 0.013, 0.032, light],
      ];
      for (const [u0, u1, vEnd, r, grow, mat] of fringe) {
        g.add(
          lock(shape, mat, {
            path: [
              [u0 + (u1 - u0) * 0.06, 0.88, grow - 0.006],
              [u0 + (u1 - u0) * 0.34, 0.66, grow],
              [u0 + (u1 - u0) * 0.70, 0.38, grow + 0.004],
              [u1, vEnd, grow + 0.008],
            ],
            r0: r, r1: 0.005, flat: 0.5, segs: 11,
          }),
        );
      }
      // короткая сторона: пара прядей у правого виска, иначе он лысый
      for (let i = 0; i < 2; i++) {
        g.add(
          lock(shape, i ? dark : main, {
            path: [
              [0.98 + i * 0.1, 0.92, 0.024],
              [1.12 + i * 0.1, 0.5, 0.028],
              [1.06 + i * 0.12, 0.12 - i * 0.1, 0.032],
            ],
            r0: 0.026, r1: 0.008, flat: 0.5, segs: 10,
          }),
        );
      }
      // виски и уши: волосы до скулы, кончик подвёрнут наружу
      for (const side of [-1, 1] as const) {
        g.add(
          lock(shape, main, {
            path: [
              [side * 1.18, 0.86, 0.018],
              [side * 1.32, 0.34, 0.022],
              [side * 1.27, -0.28, 0.026],
              [side * 1.22, -0.5, 0.022],
            ],
            r0: 0.032, r1: 0.008, flat: 0.42, segs: 12,
          }),
        );
      }
      // пряди поверх темени: гладкий купол оболочки без них читается шлемом
      for (let i = 0; i < 4; i++) {
        const u0 = 0.5 - i * 0.32;
        g.add(
          lock(shape, i % 2 ? dark : main, {
            path: [
              [u0, 1.3, 0.020],
              [u0 - 0.2, 1.02, 0.024],
              [u0 - 0.42, 0.72, 0.026],
            ],
            r0: 0.03, r1: 0.012, flat: 0.5, segs: 8,
          }),
        );
      }
      // затылок: короткий объём и подвёрнутые наружу кончики
      add(
        patch(shape, { u0: 1.55, u1: TAU - 1.55, v0: -0.56, v1: 0.4, grow: 0.026, segU: 12, segV: 6, taper: 0.8, material: main }),
        main,
      );
      for (let i = 0; i < 6; i++) {
        const a = Math.PI - 1.35 + (i / 5) * 2.7;
        g.add(
          lock(shape, i % 3 === 0 ? dark : main, {
            path: [
              [a, 0.3, 0.026],
              [a + 0.05 * (i % 2 ? 1 : -1), -0.16, 0.032],
              [a + 0.1 * (i % 2 ? 1 : -1), -0.52, 0.030],
            ],
            r0: 0.029, r1: 0.007, flat: 0.5, segs: 9,
          }),
        );
      }
      // пара торчащих прядей у темени (не венец по всей кромке)
      for (let i = 0; i < 3; i++) {
        const a = 0.5 + i * 0.5;
        const v = 1.05 + (i % 2) * 0.1;
        const p = onShell(shape, a, v, 0.03);
        const len = shape.rx * (0.2 + ((i * 0.37) % 0.1));
        const tuft = new THREE.Mesh(new THREE.ConeGeometry(shape.rx * 0.07, len, 4), i === 1 ? dark : main);
        tuft.position.copy(p);
        const out = p.clone().sub(new THREE.Vector3(shape.cx, shape.cy, shape.cz)).normalize();
        out.add(new THREE.Vector3(-0.45, 0.8, -0.2)).normalize();
        tuft.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), out);
        g.add(tuft);
      }
      break;
    }
    case 'bob': {
      // Mimi по карточке: розовый боб до скул с подвёрнутыми кончиками и
      // длинными прядями у лица. Прежний вариант был ровной «чашей» с гладкой
      // кромкой — на рендере это читалось париком, а не волосами.
      add(patch(shape, { u0: 1.5, u1: TAU - 1.5, v0: -0.78, v1: 0.45, grow: 0.030, segU: 12, segV: 6, taper: 0.9, material: main }), main);
      // чёлка с пробором: пряди уходят от середины лба к вискам
      for (let i = 0; i < 3; i++) {
        for (const side of [-1, 1] as const) {
          g.add(
            lock(shape, i === 2 ? dark : main, {
              path: [
                [side * (0.06 + i * 0.04), 0.86, 0.020],
                [side * (0.3 + i * 0.16), 0.56, 0.024],
                [side * (0.62 + i * 0.2), 0.18 - i * 0.06, 0.028],
                [side * (0.8 + i * 0.18), -0.12 - i * 0.05, 0.030],
              ],
              r0: 0.026, r1: 0.008, flat: 0.5, segs: 12,
            }),
          );
        }
      }
      // длинные пряди у лица до плеча + подвёрнутый кончик
      for (const side of [-1, 1] as const) {
        g.add(
          lock(shape, main, {
            path: [
              [side * 1.16, 0.86, 0.020],
              [side * 1.34, 0.28, 0.026],
              [side * 1.28, -0.42, 0.030],
              [side * 1.16, -0.86, 0.026],
            ],
            r0: 0.034, r1: 0.010, flat: 0.42, segs: 12,
          }),
        );
      }
      // подвёрнутые наружу кончики по кромке — силуэт «волной», а не юбкой
      for (let i = 0; i < 7; i++) {
        const a = Math.PI - 1.5 + (i / 6) * 3.0;
        const p = onShell(shape, a, -0.62 - ((i * 0.19) % 0.12), 0.034);
        const len = shape.rx * (0.22 + ((i * 0.43) % 0.14));
        const tip = new THREE.Mesh(new THREE.ConeGeometry(shape.rx * 0.08, len, 5), i % 3 === 0 ? dark : main);
        const out = new THREE.Vector3(Math.sin(a) * 0.8, -0.35, Math.cos(a) * 0.8).normalize();
        tip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), out);
        tip.position.copy(p).addScaledVector(out, len * 0.4);
        g.add(tip);
      }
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
      // Кудри: объём держим умеренным. При grow 8 см и шарах размером с
      // четверть головы причёска превращалась в чёрный пузырь, из которого
      // торчало лицо — на превью это выглядело хуже лысины. Здесь объём
      // ~4 см, а «кудрявость» дают мелкие бугры, а не крупные шары.
      add(patch(shape, { u0: 0.92, u1: TAU - 0.92, v0: -0.95, v1: 1.45, grow: 0.042, segU: 22, segV: 9, material: main }), main);
      add(patch(shape, { u0: -1.05, u1: 1.05, v0: 0.44, v1: 1.45, grow: 0.040, segU: 12, segV: 6, material: main }), main);
      const curls = lumpyCrown(shape, dark, {
        out: 0.040, count: 18, vFrom: -0.7, vTo: 1.25, size: shape.rx * 0.17,
        uFrom: 0.95, uTo: TAU - 0.95,
      });
      g.add(curls);
      g.add(lumpyCrown(shape, main, {
        out: 0.036, count: 9, vFrom: 0.75, vTo: 1.3, size: shape.rx * 0.15,
      }));
      // кромка надо лбом: мелкие завитки выше бровей, не на них
      for (let i = 0; i < 5; i++) {
        const blob = new THREE.Mesh(new THREE.SphereGeometry(shape.rx * 0.11, 8, 6), i % 2 ? light : main);
        blob.position.copy(onShell(shape, -0.7 + i * 0.35, 0.62, 0.038));
        g.add(blob);
      }
      add(patch(shape, { u0: 1.2, u1: TAU - 1.2, v0: -0.85, v1: 0.2, grow: 0.040, segU: 10, segV: 5, material: main }), main);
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
