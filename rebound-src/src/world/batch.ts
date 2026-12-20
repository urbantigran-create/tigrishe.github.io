/**
 * Статическая батчировка уровня.
 *
 * Уровень собран из 1300+ отдельных мешей (каждый дом — это стены, окна, козырёк,
 * парапет, вывеска…), и каждый тянет свой draw-call. Замер (`scripts/frame-budget.ts`)
 * показал, что дело не в треугольниках: в кадре в среднем ~6 тысяч треугольников
 * уровня, а draw-call'ов — около 200, на улице до 370. На телефоне это дороже
 * геометрии: каждый вызов — это смена состояния и uniform-апдейт.
 *
 * Здесь соседние статические меши с общим материалом сливаются в один меш.
 * Слияние идёт по ячейкам сетки 40 м, чтобы не потерять отсечение по пирамиде
 * видимости: иначе один меш «весь город» рисовался бы всегда и целиком.
 *
 * Что НЕ трогаем:
 *   • скиннированные меши (персонажи), InstancedMesh (у них и так один вызов),
 *     точки/спрайты/линии, шейдерные материалы (небо);
 *   • прозрачные материалы и меши с material-массивом — у них своя сортировка;
 *   • всё, что помечено `userData.noBatch` (движущиеся объекты: облака, лепестки).
 */
import * as THREE from 'three';

export interface BatchStats {
  /** сколько мешей было до слияния */
  meshes: number;
  /** сколько мешей ушло в слитые батчи */
  merged: number;
  before: number;
  after: number;
  /** сколько материалов удалось свести к общим */
  matBefore: number;
  matAfter: number;
}

/**
 * Свести одинаковые материалы к одному экземпляру.
 *
 * Город строит материалы на месте (`new THREE.MeshStandardMaterial({color:'#fff'})`
 * в каждом доме), поэтому до батчировки на 858 мешей приходилось 700 материалов —
 * и слияние почти не работало: сливать можно только меши с ОДНИМ материалом.
 * Дедупликация по значимым полям даёт десятки повторов.
 */
function dedupeMaterials(root: THREE.Object3D): { before: number; after: number } {
  const seen = new Map<string, THREE.Material>();
  const before = new Set<THREE.Material>();
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!(mesh as unknown as { isMesh?: boolean }).isMesh) return;
    if (Array.isArray(mesh.material)) return;
    const mat = mesh.material as THREE.Material & {
      color?: THREE.Color; map?: THREE.Texture | null; roughness?: number; metalness?: number;
      emissive?: THREE.Color; opacity?: number; side?: number; transparent?: boolean;
      depthWrite?: boolean; alphaTest?: number; blending?: number; vertexColors?: boolean;
    };
    if (!mat) return;
    before.add(mat);
    // материалы с собственным шейдером не трогаем: у них своя логика
    if (typeof (mat as unknown as { onBeforeCompile?: unknown }).onBeforeCompile === 'function' &&
        (mat as unknown as { customProgramCacheKey?: () => string }).customProgramCacheKey?.() !== 'toon-rim') {
      // toon-rim тоже с собственным шейдером, но он уже кешируется по цвету
    }
    const key = [
      mat.type,
      mat.color?.getHexString() ?? '',
      mat.map?.uuid ?? '',
      mat.emissive?.getHexString() ?? '',
      mat.roughness?.toFixed(2) ?? '',
      mat.metalness?.toFixed(2) ?? '',
      (mat.opacity ?? 1).toFixed(2),
      mat.transparent ? 1 : 0,
      mat.depthWrite === false ? 1 : 0,
      mat.side ?? 0,
      mat.alphaTest ?? 0,
      mat.blending ?? 1,
      mat.vertexColors ? 1 : 0,
      (mat as unknown as { normalMap?: THREE.Texture }).normalMap?.uuid ?? '',
    ].join('|');
    const hit = seen.get(key);
    if (hit && hit !== mat) {
      mesh.material = hit;
      return;
    }
    seen.set(key, mat);
  });
  return { before: before.size, after: seen.size };
}

type Mesh = THREE.Mesh<THREE.BufferGeometry, THREE.Material | THREE.Material[]>;

const KEEP = ['position', 'normal', 'uv'] as const;

function prepare(geo: THREE.BufferGeometry, matrix: THREE.Matrix4): THREE.BufferGeometry | null {
  if (!geo.getAttribute('position')) return null;
  const out = new THREE.BufferGeometry();
  for (const name of KEEP) {
    const attr = geo.getAttribute(name);
    if (!attr) continue;
    if (name === 'uv' || name === 'normal') {
      out.setAttribute(name, new THREE.Float32BufferAttribute(Array.from(attr.array as ArrayLike<number>), attr.itemSize));
    } else {
      const cloned = new THREE.BufferAttribute(attr.array.slice() as Float32Array, attr.itemSize);
      out.setAttribute(name, cloned);
    }
  }
  if (!out.getAttribute('normal')) out.computeVertexNormals();
  const index = geo.index;
  if (index) {
    out.setIndex(new THREE.BufferAttribute(new Uint32Array(index.array), 1));
  } else {
    const count = out.getAttribute('position').count;
    const idx = new Uint32Array(count);
    for (let i = 0; i < count; i++) idx[i] = i;
    out.setIndex(new THREE.BufferAttribute(idx, 1));
  }
  out.applyMatrix4(matrix);
  return out;
}

/** Слить статические меши поддерева. Возвращает статистику до/после. */
export function batchStatic(root: THREE.Object3D, cellSize = 55): BatchStats {
  root.updateMatrixWorld(true);
  const matStats = dedupeMaterials(root);
  const buckets = new Map<string, Mesh[]>();
  let meshes = 0;

  root.traverse((obj) => {
    const mesh = obj as Mesh;
    if (!(mesh as unknown as { isMesh?: boolean }).isMesh) return;
    meshes++;
    const flags = mesh as unknown as { isSkinnedMesh?: boolean; isInstancedMesh?: boolean; isLine?: boolean; isPoints?: boolean; isSprite?: boolean };
    if (flags.isSkinnedMesh || flags.isInstancedMesh || flags.isLine || flags.isPoints || flags.isSprite) return;
    if (Array.isArray(mesh.material)) return;
    const mat = mesh.material as THREE.Material;
    if (!mat || (mat as THREE.ShaderMaterial).isShaderMaterial) return;
    if (mat.transparent || mat.depthWrite === false) return;
    if (mesh.userData?.noBatch) return;
    if (mesh.renderOrder !== 0) return;
    if ((mesh.geometry as THREE.BufferGeometry & { morphAttributes?: unknown }).morphAttributes &&
        Object.keys((mesh.geometry as unknown as { morphAttributes: object }).morphAttributes).length) return;

    // ячейка по мировой позиции: так кучка мешей уходит в один вызов, но город
    // не превращается в один меш, который рисуется всегда
    const p = new THREE.Vector3().setFromMatrixPosition(mesh.matrixWorld);
    const cell = `${Math.floor(p.x / cellSize)},${Math.floor(p.z / cellSize)}`;
    const key = `${mat.uuid}|${mesh.castShadow ? 1 : 0}|${mesh.receiveShadow ? 1 : 0}|${cell}`;
    const arr = buckets.get(key) ?? [];
    arr.push(mesh);
    buckets.set(key, arr);
  });

  let merged = 0;
  const batchRoot = new THREE.Group();
  batchRoot.name = 'batched-static';
  for (const list of buckets.values()) {
    if (list.length < 2) continue;
    const prepared: THREE.BufferGeometry[] = [];
    for (const m of list) {
      const g = prepare(m.geometry, m.matrixWorld);
      if (g) prepared.push(g);
    }
    if (prepared.length < 2) {
      for (const g of prepared) g.dispose();
      continue;
    }
    // одинаковый набор атрибутов обязателен для mergeGeometries
    const hasUv = prepared.every((g) => !!g.getAttribute('uv'));
    const keep = hasUv ? prepared : prepared.map((g) => { g.deleteAttribute('uv'); return g; });
    const mergedGeo = mergeAll(keep);
    for (const g of prepared) g.dispose();
    if (!mergedGeo) continue;
    const first = list[0];
    const mesh = new THREE.Mesh(mergedGeo, first.material);
    mesh.castShadow = first.castShadow;
    mesh.receiveShadow = first.receiveShadow;
    mesh.frustumCulled = true;
    mesh.matrixAutoUpdate = false;
    mesh.name = `batch:${list.length}`;
    batchRoot.add(mesh);
    for (const m of list) m.removeFromParent();
    merged += list.length;
  }

  if (batchRoot.children.length) root.add(batchRoot);
  let after = 0;
  root.traverse((o) => { if ((o as unknown as { isMesh?: boolean }).isMesh) after++; });
  return { meshes, merged, before: meshes, after, matBefore: matStats.before, matAfter: matStats.after };
}

/** Своя склейка: тянем только то, что реально нужно, без списка совместимости three. */
function mergeAll(geos: THREE.BufferGeometry[]): THREE.BufferGeometry | null {
  if (!geos.length) return null;
  let vCount = 0;
  let iCount = 0;
  for (const g of geos) {
    vCount += g.getAttribute('position').count;
    iCount += g.index ? g.index.count : 0;
  }
  const pos = new Float32Array(vCount * 3);
  const nrm = new Float32Array(vCount * 3);
  const uv = new Float32Array(vCount * 2);
  const idx = new Uint32Array(iCount);
  let vOff = 0;
  let iOff = 0;
  for (const g of geos) {
    const p = g.getAttribute('position');
    const n = g.getAttribute('normal');
    const t = g.getAttribute('uv');
    pos.set(p.array as Float32Array, vOff * 3);
    if (n) nrm.set(n.array as Float32Array, vOff * 3);
    if (t) uv.set(t.array as Float32Array, vOff * 2);
    const gi = g.index!;
    for (let i = 0; i < gi.count; i++) idx[iOff + i] = gi.getX(i) + vOff;
    vOff += p.count;
    iOff += gi.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  out.computeBoundingSphere();
  out.computeBoundingBox();
  return out;
}
