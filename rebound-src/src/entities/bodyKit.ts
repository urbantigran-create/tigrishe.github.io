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
}

/**
 * Копия участка тела, сдвинутая наружу — то есть одежда.
 * Возвращает SkinnedMesh на том же скелете, что и тело.
 */
export function buildGarment(src: THREE.SkinnedMesh, opts: GarmentOptions): THREE.SkinnedMesh | null {
  const geo = src.geometry;
  const info = indexBody(src);
  const n = geo.getAttribute('position').count;

  const cov = new Float32Array(n);
  const keep = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    cov[i] = Math.max(0, Math.min(1, opts.coverage(i, info)));
    keep[i] = cov[i] > 0.5 ? 1 : 0;
  }

  // вершины на краю (у соседа покрытие ниже) прижимаем к телу — подол не топорщится
  const edge = new Uint8Array(n);
  const idx = geo.index;
  if (idx) {
    for (let t = 0; t < idx.count; t += 3) {
      const a = idx.getX(t);
      const b = idx.getX(t + 1);
      const c = idx.getX(t + 2);
      const inside = keep[a] + keep[b] + keep[c];
      if (inside > 0 && inside < 3) edge[a] = edge[b] = edge[c] = 1;
    }
  }

  const remap = new Int32Array(n).fill(-1);
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const skins: number[] = [];
  const weights: number[] = [];
  const indices: number[] = [];

  const uvAttr = geo.getAttribute('uv');
  const si = geo.getAttribute('skinIndex');
  const sw = geo.getAttribute('skinWeight');
  const tmp = new THREE.Vector3();

  const push = (i: number) => {
    if (remap[i] !== -1) return remap[i];
    const k = positions.length / 3;
    remap[i] = k;
    // толщина постоянная: частичный отступ = совпадение с кожей = z-fighting
    const t = opts.thickness * (edge[i] ? 0.55 : 1);
    tmp.copy(info.pos[i]).addScaledVector(info.normal[i], t);
    opts.displace?.(tmp, i, info);
    positions.push(tmp.x, tmp.y, tmp.z);
    normals.push(info.normal[i].x, info.normal[i].y, info.normal[i].z);
    if (uvAttr) uvs.push(uvAttr.getX(i), uvAttr.getY(i));
    skins.push(si.getX(i), si.getY(i), si.getZ(i), si.getW(i));
    weights.push(sw.getX(i), sw.getY(i), sw.getZ(i), sw.getW(i));
    return k;
  };

  if (idx) {
    for (let t = 0; t < idx.count; t += 3) {
      const a = idx.getX(t);
      const b = idx.getX(t + 1);
      const c = idx.getX(t + 2);
      if (!(keep[a] && keep[b] && keep[c])) continue;
      indices.push(push(a), push(b), push(c));
    }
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
  mesh.frustumCulled = false;
  mesh.castShadow = true;
  return mesh;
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
