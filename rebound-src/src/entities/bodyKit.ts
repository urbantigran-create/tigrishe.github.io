/**
 * Одежда и лицо как «слепки» с живого тела.
 *
 * Идея простая и надёжная: не строить одежду из труб и не подгонять её под
 * скелет, а взять саму геометрию тела, отобрать нужную область (по весам
 * костей — это точнее любого y-среза) и сдвинуть её вдоль нормалей на 8–12 мм.
 * Получается одежда, которая:
 *   • сидит ровно по анатомии — не проваливается и не топорщится;
 *   • деформируется тем же скелетом с теми же весами (копия skinIndex/skinWeight);
 *   • не может «проткнуть» тело, потому что это его же поверхность + отступ.
 *
 * Край одежды (подол, манжеты) делается мягким: смещение умножается на
 * покрытие, у границы оно падает до 25 %, и край прячется под поверхностью.
 */
import * as THREE from 'three';

export type BodyRegion = 'torso' | 'arm' | 'hand' | 'leg' | 'foot' | 'head' | 'other';

const PREFIXES: [BodyRegion, string[]][] = [
  ['hand', ['finger', 'metacarpal', 'wrist']],
  ['arm', ['upperarm', 'lowerarm', 'shoulder01', 'clavicle']],
  ['foot', ['foot', 'toe']],
  ['leg', ['upperleg', 'lowerleg', 'pelvis', 'buttock']],
  ['head', ['head', 'jaw', 'neck', 'eye', 'oris', 'levator', 'temporalis', 'risorius',
    'oculi', 'orbicularis', 'tongue', 'special']],
  ['torso', ['spine', 'breast']],
];

export function regionOfBone(name: string): BodyRegion {
  for (const [region, prefixes] of PREFIXES) {
    if (prefixes.some((p) => name.startsWith(p))) return region;
  }
  return 'other';
}

export interface BodyIndex {
  /** Регион по доминирующей кости каждой вершины. */
  region: BodyRegion[];
  /** Имя доминирующей кости. */
  bone: string[];
  /** Позиция и нормаль в локальном пространстве меша (метры). */
  pos: THREE.Vector3[];
  normal: THREE.Vector3[];
}

/** Разбор тела: кто за что отвечает и где вершины. Считается один раз на тело. */
export function indexBody(mesh: THREE.SkinnedMesh): BodyIndex {
  const geo = mesh.geometry;
  const posAttr = geo.getAttribute('position');
  const nrmAttr = geo.getAttribute('normal');
  const si = geo.getAttribute('skinIndex');
  const sw = geo.getAttribute('skinWeight');
  const bones = mesh.skeleton.bones;
  const n = posAttr.count;
  const region: BodyRegion[] = new Array(n);
  const bone: string[] = new Array(n);
  const pos: THREE.Vector3[] = new Array(n);
  const normal: THREE.Vector3[] = new Array(n);

  for (let i = 0; i < n; i++) {
    let best = 0;
    let bestW = -1;
    for (let k = 0; k < 4; k++) {
      const w = [sw.getX(i), sw.getY(i), sw.getZ(i), sw.getW(i)][k];
      if (w > bestW) {
        bestW = w;
        best = [si.getX(i), si.getY(i), si.getZ(i), si.getW(i)][k];
      }
    }
    const name = bones[best]?.name ?? '';
    bone[i] = name;
    region[i] = regionOfBone(name);
    pos[i] = new THREE.Vector3().fromBufferAttribute(posAttr, i);
    normal[i] = new THREE.Vector3().fromBufferAttribute(nrmAttr, i).normalize();
  }
  return { region, bone, pos, normal };
}

export interface GarmentOptions {
  name: string;
  material: THREE.Material;
  /** 0..1 на вершину; всё, что > 0.5, попадает в одежду. */
  coverage: (i: number, info: BodyIndex) => number;
  /** Отступ от кожи в метрах. */
  thickness: number;
  /** Дополнительный сдвиг вершины (клёш юбки, рукав и т.п.). */
  displace?: (v: THREE.Vector3, i: number, info: BodyIndex) => void;
  /**
   * UV: 'atlas' (по умолчанию) — развёртка тела для атласа лица;
   * 'planar' — плоская проекция в метрах, чтобы работали повторяющиеся
   * текстуры вроде клетки на рубашке.
   */
  uvMode?: 'atlas' | 'planar';
  /** Сколько повторов текстуры на метр для 'planar'. */
  uvScale?: number;
  /**
   * Проходов сглаживания поля покрытия (по умолчанию 0 — резать как есть).
   * Сглаживание на почти бинарном поле даёт лесенку вдоль реза, поэтому
   * включать его можно только для покрытия, заданного гладкой функцией.
   */
  smoothCoverage?: number;
}

/**
 * Копия участка тела, сдвинутая наружу — то есть одежда.
 *
 * Край одежды режется НЕ по вершинам, а по треугольникам: если у треугольника
 * вершины попадают по разные стороны границы, он режется по линии «покрытие =
 * 0.5» с интерполяцией позиции, нормали, UV и скиннинга. Отбрасывать вершины
 * целиком (как было раньше) — это «покусанный» подол: кромка идёт по сетке тела,
 * а сетка тела не совпадает с линией кармана или манжета.
 *
 * Поле покрытия перед резом сглаживается по соседям, иначе линия реза дрожит
 * от вершины к вершине и всё равно получается лесенка.
 */
export function buildGarment(src: THREE.SkinnedMesh, opts: GarmentOptions): THREE.SkinnedMesh | null {
  const geo = src.geometry;
  const info = indexBody(src);
  const n = geo.getAttribute('position').count;
  const idx = geo.index;
  if (!idx) return null;

  // ── поле покрытия и его сглаживание ──────────────────────────────────────
  const cov = new Float32Array(n);
  for (let i = 0; i < n; i++) cov[i] = Math.max(0, Math.min(1, opts.coverage(i, info)));

  // Лёгкое сглаживание (2 прохода) — только по кромке и только там, где
  // покрытие задано через кости. Линию по координате оно не двигает (там
  // значения 0/1 и размытие симметрично), а зубчатую кромку у горловины и
  // проймы убирает: раньше она шла по вершинам сетки тела и выглядела как
  // пила на воротнике.
  const smoothPasses = opts.smoothCoverage ?? 0;
  if (smoothPasses > 0) {
    const neig = new Map<number, number[]>();
    for (let t = 0; t < idx.count; t += 3) {
      const a = idx.getX(t);
      const b = idx.getX(t + 1);
      const c = idx.getX(t + 2);
      for (const [x, y, z] of [[a, b, c], [b, a, c], [c, a, b]]) {
        const list = neig.get(x);
        if (list) list.push(y, z);
        else neig.set(x, [y, z]);
      }
    }
    for (let pass = 0; pass < smoothPasses; pass++) {
      const next = Float32Array.from(cov);
      for (let i = 0; i < n; i++) {
        const list = neig.get(i);
        if (!list) continue;
        let sum = 0;
        for (const j of list) sum += cov[j];
        next[i] = cov[i] * 0.5 + (sum / list.length) * 0.5;
      }
      cov.set(next);
    }
  }

  const CUT = 0.5;
  const isIn = (i: number) => cov[i] >= CUT;

  // ── какие вершины лежат на кромке (для более тонкого отступа) ────────────
  const nearEdge = new Uint8Array(n);
  for (let t = 0; t < idx.count; t += 3) {
    const a = idx.getX(t);
    const b = idx.getX(t + 1);
    const c = idx.getX(t + 2);
    const inside = (isIn(a) ? 1 : 0) + (isIn(b) ? 1 : 0) + (isIn(c) ? 1 : 0);
    if (inside > 0 && inside < 3) nearEdge[a] = nearEdge[b] = nearEdge[c] = 1;
  }

  const uvAttr = geo.getAttribute('uv');
  const si = geo.getAttribute('skinIndex');
  const sw = geo.getAttribute('skinWeight');

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const skins: number[] = [];
  const weights: number[] = [];
  const indices: number[] = [];
  const cache = new Map<string, number>();
  const tmp = new THREE.Vector3();
  const nrm = new THREE.Vector3();

  const emit = (p: THREE.Vector3, nn: THREE.Vector3, uv: [number, number] | null, iSkin: number[], wSkin: number[], edge: boolean, srcIndex: number) => {
    const k = positions.length / 3;
    // Кромка (подол, манжеты, ворот) уводится почти к коже: оболочка одежды
    // открыта снизу, и на полном отступе край виден «дырой» — тёмные зубцы по
    // линии реза. Прижатая кромка прячется за силуэтом тела.
    const t = opts.thickness * (edge ? 0.3 : 1);
    tmp.copy(p).addScaledVector(nn, t);
    opts.displace?.(tmp, srcIndex, info);
    positions.push(tmp.x, tmp.y, tmp.z);
    normals.push(nn.x, nn.y, nn.z);
    if (opts.uvMode === 'planar') {
      // плоская проекция: u «вокруг» тела, v — по высоте, в повторах текстуры
      const k = opts.uvScale ?? 8;
      uvs.push((p.x + p.z * 0.6) * k, p.y * k);
    } else if (uv) {
      uvs.push(uv[0], uv[1]);
    }
    skins.push(iSkin[0], iSkin[1], iSkin[2], iSkin[3]);
    weights.push(wSkin[0], wSkin[1], wSkin[2], wSkin[3]);
    return k;
  };

  const skinOf = (i: number): [number[], number[]] => [
    [si.getX(i), si.getY(i), si.getZ(i), si.getW(i)],
    [sw.getX(i), sw.getY(i), sw.getZ(i), sw.getW(i)],
  ];

  const vertexOf = (i: number): number => {
    const key = `v${i}`;
    const hit = cache.get(key);
    if (hit !== undefined) return hit;
    const [idxS, wgtS] = skinOf(i);
    const uv = uvAttr ? ([uvAttr.getX(i), uvAttr.getY(i)] as [number, number]) : null;
    const k = emit(info.pos[i], info.normal[i], uv, idxS, wgtS, nearEdge[i] === 1, i);
    cache.set(key, k);
    return k;
  };

  /** Вершина на линии реза между A (внутри) и B (снаружи). */
  const cutVertex = (a: number, b: number): number => {
    const key = `e${Math.min(a, b)}_${Math.max(a, b)}`;
    const hit = cache.get(key);
    if (hit !== undefined) return hit;
    const ca = cov[a];
    const cb = cov[b];
    const t = Math.min(0.999, Math.max(0.001, (CUT - ca) / (cb - ca || 1e-6)));
    const p = info.pos[a].clone().lerp(info.pos[b], t);
    nrm.copy(info.normal[a]).lerp(info.normal[b], t).normalize();
    const uv: [number, number] | null = uvAttr
      ? [uvAttr.getX(a) + (uvAttr.getX(b) - uvAttr.getX(a)) * t, uvAttr.getY(a) + (uvAttr.getY(b) - uvAttr.getY(a)) * t]
      : null;
    // скиннинг берём у «внутреннего» конца: там веса заведомо от нужной кости
    const [idxS, wgtS] = skinOf(isIn(a) ? a : b);
    const k = emit(p, nrm, uv, idxS, wgtS, true, isIn(a) ? a : b);
    cache.set(key, k);
    return k;
  };

  for (let t = 0; t < idx.count; t += 3) {
    const a = idx.getX(t);
    const b = idx.getX(t + 1);
    const c = idx.getX(t + 2);
    const ia = isIn(a);
    const ib = isIn(b);
    const ic = isIn(c);
    const insideCount = (ia ? 1 : 0) + (ib ? 1 : 0) + (ic ? 1 : 0);
    if (insideCount === 0) continue;
    if (insideCount === 3) {
      indices.push(vertexOf(a), vertexOf(b), vertexOf(c));
      continue;
    }
    if (insideCount === 1) {
      // один внутри, два снаружи — от угла отрезается треугольник
      const [ip, o1, o2] = ia ? [a, b, c] : ib ? [b, a, c] : [c, a, b];
      indices.push(vertexOf(ip), cutVertex(ip, o1), cutVertex(ip, o2));
      continue;
    }
    // два внутри, один снаружи — от угла отрезается трапеция
    const [o, i1, i2] = !ia ? [a, b, c] : !ib ? [b, a, c] : [c, a, b];
    const p1 = cutVertex(o, i1);
    const p2 = cutVertex(o, i2);
    const v1 = vertexOf(i1);
    const v2 = vertexOf(i2);
    // порядок обхода как у исходного треугольника: i1 → i2 → p2 → p1
    indices.push(v1, v2, p2, v1, p2, p1);
  }
  if (!indices.length) return null;

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  if (uvs.length) g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skins, 4));
  g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(weights, 4));
  g.setIndex(indices);

  const mesh = new THREE.SkinnedMesh(g, opts.material);
  mesh.name = opts.name;
  mesh.bind(src.skeleton, src.bindMatrix);
  mesh.bindMode = src.bindMode;
  prepareCulling(mesh);
  mesh.castShadow = true;
  return mesh;
}

/**
 * Включить отсечение по пирамиде видимости для скиннированного меша.
 *
 * Раньше у всей одежды стояло `frustumCulled = false`: сфера в bind-позе не
 * описывает позу после скиннинга, и меш мог мигать на краю кадра. Но из-за этого
 * 14 персонажей города рисовались ВСЕГДА, даже за спиной. Расширяем bind-сферу
 * с запасом (скиннинг выводит вершины не больше чем на пару десятков см) и
 * отсечение снова можно включать.
 */
export function prepareCulling(mesh: THREE.Mesh, margin = 1.7) {
  const geo = mesh.geometry;
  geo.computeBoundingSphere();
  if (geo.boundingSphere) {
    geo.boundingSphere.radius *= margin;
    geo.boundingBox = null;
  }
  mesh.frustumCulled = true;
}

/** UV за пределами заплатки не должны тянуть крайние пиксели атласа по всему лицу. */
function clamp1(target: number[], u: number, v: number) {
  target.push(Math.min(0.985, Math.max(0.015, u)), Math.min(0.985, Math.max(0.015, v)));
}

export interface FacePatchOptions {
  /** Центр лица в локальном пространстве тела. */
  center: THREE.Vector3;
  width: number;
  height: number;
  /** Насколько вынести заплатку над кожей, м. */
  lift?: number;
  material: THREE.Material;
}

/**
 * Лицевая заплатка: передние полигоны головы с плоской UV-развёрткой.
 * На неё кладётся текстура из FaceAtlas — аниме-глаза поверх настоящего лица.
 */
export function buildFacePatch(src: THREE.SkinnedMesh, opts: FacePatchOptions): THREE.SkinnedMesh | null {
  const geo = src.geometry;
  const info = indexBody(src);
  const idx = geo.index;
  if (!idx) return null;

  const lift = opts.lift ?? 0.004;
  const u0 = opts.center.x - opts.width / 2;
  const v0 = opts.center.y - opts.height / 2;

  const inside = (i: number) => {
    const p = info.pos[i];
    if (info.region[i] !== 'head') return false;
    if (p.z < opts.center.z - opts.height * 0.35) return false; // затылок не трогаем
    return Math.abs(p.x - opts.center.x) < opts.width * 0.62 &&
      Math.abs(p.y - opts.center.y) < opts.height * 0.62;
  };

  const remap = new Int32Array(geo.getAttribute('position').count).fill(-1);
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const skins: number[] = [];
  const weights: number[] = [];
  const indices: number[] = [];
  const si = geo.getAttribute('skinIndex');
  const sw = geo.getAttribute('skinWeight');
  const tmp = new THREE.Vector3();

  const push = (i: number) => {
    if (remap[i] !== -1) return remap[i];
    const k = positions.length / 3;
    remap[i] = k;
    tmp.copy(info.pos[i]).addScaledVector(info.normal[i], lift);
    positions.push(tmp.x, tmp.y, tmp.z);
    normals.push(info.normal[i].x, info.normal[i].y, info.normal[i].z);
    // u → влево-вправо лица, v → от подбородка к бровям
    clamp1(uvs, (info.pos[i].x - u0) / opts.width, (info.pos[i].y - v0) / opts.height);
    skins.push(si.getX(i), si.getY(i), si.getZ(i), si.getW(i));
    weights.push(sw.getX(i), sw.getY(i), sw.getZ(i), sw.getW(i));
    return k;
  };

  for (let t = 0; t < idx.count; t += 3) {
    const a = idx.getX(t);
    const b = idx.getX(t + 1);
    const c = idx.getX(t + 2);
    if (!inside(a) || !inside(b) || !inside(c)) continue;
    indices.push(push(a), push(b), push(c));
  }
  if (!indices.length) return null;

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skins, 4));
  g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(weights, 4));
  g.setIndex(indices);

  const mesh = new THREE.SkinnedMesh(g, opts.material);
  mesh.name = 'face';
  mesh.bind(src.skeleton, src.bindMatrix);
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  return mesh;
}
