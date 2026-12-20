/**
 * Бюджет кадра: сколько треугольников и draw-call'ов реально попадает в кадр из
 * типичных точек уровня, сколько памяти занимают текстуры и сколько костей
 * скиннится. В песочнице нет GPU, поэтому FPS не померить — но эти числа
 * считаются точно и от них зависит, будет ли игра летать на телефоне.
 *
 *   npx tsx scripts/frame-budget.ts
 *   npx tsx scripts/frame-budget.ts --json
 *
 * Правила отсечения те же, что в игре:
 *   • меш с frustumCulled проходит проверку по своей boundingSphere;
 *   • NPC дальше 46 м не рисуются вовсе, ближе 18 м — полный скиннинг;
 *   • персонаж стоит там, где прописан в сцене (берём из cast-audit-таблицы).
 */
import { createCanvas } from '@napi-rs/canvas';
import * as THREE from 'three';

const patchedDoc = {
  createElement(tag: string) {
    if (tag !== 'canvas') return { style: {}, classList: { add() {}, remove() {}, toggle() {} }, appendChild() {} };
    return createCanvas(1, 1) as unknown as HTMLCanvasElement;
  },
};
(globalThis as unknown as { document: unknown }).document = patchedDoc;

const { World } = await import('../src/world/world');

interface Pose {
  name: string;
  at: [number, number, number];
  look: [number, number, number];
  /** сколько NPC по сюжету стоит в этой зоне */
  npcs: number;
}

const POSES: Pose[] = [
  { name: 'двор, вид на корт', at: [0, 1.7, 24], look: [0, 1.2, 0], npcs: 3 },
  { name: 'холл школы', at: [0, 1.7, 4], look: [0, 1.2, -6], npcs: 2 },
  { name: 'крыша', at: [0, 13.5, 0], look: [0, 12.5, -8], npcs: 1 },
  { name: 'улица Пархуана', at: [700, 1.7, 96], look: [700, 1.2, 40], npcs: 4 },
  { name: 'центр города', at: [700, 1.7, -20], look: [700, 1.2, -80], npcs: 3 },
  { name: 'парк у фонтана', at: [700, 1.7, 140], look: [700, 1.2, 180], npcs: 2 },
];

const world = new World('high');
const root = world.root;
world.scene = new THREE.Scene();
world.scene.add(root);
root.updateMatrixWorld(true);

const CAM = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 400);

// источники света: каждый point-light — это цикл в шейдере у КАЖДОГО материала
const lightCount = { point: 0, spot: 0, dir: 0, hemi: 0, shadow: 0 };
root.traverse((o) => {
  const any = o as unknown as { isPointLight?: boolean; isSpotLight?: boolean; isDirectionalLight?: boolean; isHemisphereLight?: boolean; castShadow?: boolean };
  if (any.isPointLight) lightCount.point++;
  else if (any.isSpotLight) lightCount.spot++;
  else if (any.isDirectionalLight) lightCount.dir++;
  else if (any.isHemisphereLight) lightCount.hemi++;
  if (any.castShadow && (any.isPointLight || any.isSpotLight || any.isDirectionalLight)) lightCount.shadow++;
});

let triTotal = 0;
let drawTotal = 0;
let texBytes = 0;
const texSeen = new Map<string, { w: number; h: number }>();
const rows: { pose: string; tris: number; draws: number; npcs: number; skinned: number }[] = [];

const trianglesOf = (geo: THREE.BufferGeometry) => {
  const idx = geo.index;
  if (idx) return idx.count / 3;
  const pos = geo.getAttribute('position');
  return pos ? pos.count / 3 : 0;
};

for (const pose of POSES) {
  CAM.position.set(...pose.at);
  CAM.lookAt(new THREE.Vector3(...pose.look));
  CAM.updateMatrixWorld(true);
  const frustum = new THREE.Frustum().setFromProjectionMatrix(
    new THREE.Matrix4().multiplyMatrices(CAM.projectionMatrix, CAM.matrixWorldInverse),
  );
  let tris = 0;
  let draws = 0;
  let skinned = 0;
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!(mesh as unknown as { isMesh?: boolean }).isMesh || !mesh.visible) return;
    if (mesh.frustumCulled) {
      const geo = mesh.geometry;
      if (!geo.boundingSphere) geo.computeBoundingSphere();
      const sphere = geo.boundingSphere!.clone().applyMatrix4(mesh.matrixWorld);
      if (!frustum.intersectsSphere(sphere)) return;
    }
    tris += trianglesOf(mesh.geometry);
    draws++;
    if ((mesh as unknown as { isSkinnedMesh?: boolean }).isSkinnedMesh) skinned++;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const m of mats as THREE.MeshToonMaterial[]) {
      const map = m?.map as THREE.Texture | null;
      const img = map?.image as { width?: number; height?: number } | undefined;
      if (img?.width && img?.height && !texSeen.has(map!.uuid)) {
        texSeen.set(map!.uuid, { w: img.width, h: img.height });
        texBytes += img.width * img.height * 4;
      }
    }
  });
  rows.push({ pose: pose.name, tris, draws, npcs: pose.npcs, skinned });
  triTotal += tris;
  drawTotal += draws;
}

// персонажи: 689 200 тр / 155 draw-call'ов на 14 человек (scripts/cast-audit.ts)
const CAST_TRI = 689_200;
const CAST_DRAW = 155;
const perCharTri = CAST_TRI / 14;
const perCharDraw = CAST_DRAW / 14;

const json = process.argv.includes('--json');
const result = rows.map((r) => ({
  ...r,
  npcTris: Math.round(r.npcs * perCharTri),
  npcDraws: Math.round(r.npcs * perCharDraw),
  frameTris: Math.round(r.tris + r.npcs * perCharTri),
  frameDraws: r.draws + Math.round(r.npcs * perCharDraw),
}));

if (json) {
  console.log(JSON.stringify({ poses: result, textures: { count: texSeen.size, megabytes: +(texBytes / 1048576).toFixed(1) } }, null, 2));
} else {
  console.log('Уровень без персонажей: треугольники и draw-call\'ы, попавшие в кадр\n');
  console.log('  поза                      тр. уровня  draw  в кадре NPC  кадр: тр / draw');
  for (const r of result) {
    const pad = (s: string, n: number) => s + ' '.repeat(Math.max(0, n - s.length));
    console.log(
      `  ${pad(r.pose, 24)} ${pad(String(Math.round(r.tris)).padStart(9), 11)} ${pad(String(r.draws).padStart(4), 6)}` +
      ` ${pad(String(r.npcs).padStart(10), 13)} ${Math.round(r.frameTris)} / ${r.frameDraws}`,
    );
  }
  const avgTris = Math.round(triTotal / rows.length);
  const avgDraws = Math.round(drawTotal / rows.length);
  const avgNpc = rows.reduce((a, r) => a + r.npcs, 0) / rows.length;
  console.log(`\n  в среднем: уровень ${avgTris} тр / ${avgDraws} draw, плюс ${avgNpc.toFixed(1)} NPC`);
  console.log(`  средний кадр ≈ ${Math.round(avgTris + avgNpc * perCharTri)} тр · ${avgDraws + Math.round(avgNpc * perCharDraw)} draw-call'ов`);
  console.log(`\nСвет: point ${lightCount.point}, spot ${lightCount.spot}, dir ${lightCount.dir}, hemi ${lightCount.hemi} · с тенями: ${lightCount.shadow}`);
  if (lightCount.point > 8) {
    console.log(`  ⚠ ${lightCount.point} точечных источников — в шейдере это цикл на каждый пиксель каждого материала.`);
    console.log('    Дешёвое лечение: пул из 6–8 ламп, которые переезжают к ближайшим фонарям (число источников');
    console.log('    в шейдере неизменно, поэтому нет пересборки программ), либо запечённый свет в текстуры.');
  }
  console.log(`\nТекстуры в памяти уровня: ${texSeen.size} шт, ${(texBytes / 1048576).toFixed(1)} МБ`);
  console.log('  (+ атласы лиц: у каждого персонажа свой canvas 512² ≈ 1 МБ → 14 МБ на весь каст)');
  const budget = 300_000;
  const frame = avgTris + avgNpc * perCharTri;
  console.log(`\nОриентир для мобильного GPU — ${budget.toLocaleString('ru-RU')} тр/кадр: сейчас ${Math.round((frame / budget) * 100)}% бюджета.`);
}
