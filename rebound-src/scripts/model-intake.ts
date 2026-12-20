/**
 * Приёмка чужой 3D-модели.
 *
 * Модельер присылает GLB — скрипт говорит, влезает ли она в игру и что
 * поправить, до того как файл попал в сцену. Проверяется то, что чаще всего
 * ломает интеграцию: масштаб, начало координат, ориентация, UV, бюджет
 * треугольников, вес текстур, а для скиннированных — имена костей.
 *
 *   npx tsx scripts/model-intake.ts public/models/mh/kai.glb
 *   npx tsx scripts/model-intake.ts props/camera.glb --budget 4000 --height 0.2
 *   npx tsx scripts/model-intake.ts props/camera.glb --json
 *
 * Коды выхода: 0 — можно брать, 1 — есть ошибки (не влезет/не загрузится).
 */
import { createCanvas } from '@napi-rs/canvas';
import * as THREE from 'three';
import fs from 'node:fs';
import path from 'node:path';

const patchedDoc = {
  createElement(tag: string) {
    if (tag !== 'canvas') return { style: {}, classList: { add() {}, remove() {}, toggle() {} }, appendChild() {} };
    return createCanvas(1, 1) as unknown as HTMLCanvasElement;
  },
};
(globalThis as unknown as { document: unknown }).document = patchedDoc;

const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');

const arg = (k: string, d?: string) => {
  const i = process.argv.indexOf(`--${k}`);
  return i >= 0 ? process.argv[i + 1] : d;
};
const json = process.argv.includes('--json');
const file = process.argv[2];
if (!file || file.startsWith('--')) {
  console.error('укажи файл: npx tsx scripts/model-intake.ts путь/к/модели.glb [--budget 4000] [--height 0.3]');
  process.exit(1);
}
const budget = Number(arg('budget', '6000'));
const expectHeight = arg('height') ? Number(arg('height')) : null;

const abs = path.resolve(file);
if (!fs.existsSync(abs)) {
  console.error(`файл не найден: ${abs}`);
  process.exit(1);
}
const buf = fs.readFileSync(abs);
const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;

const loader = new GLTFLoader();
let scene: THREE.Group;
try {
  scene = await new Promise<THREE.Group>((resolve, reject) =>
    loader.parse(ab, '', (gltf) => resolve(gltf.scene), reject),
  );
} catch (e) {
  console.error(`✗ GLB не открылся: ${e instanceof Error ? e.message : String(e)}`);
  process.exit(1);
}

const errors: string[] = [];
const warnings: string[] = [];
const notes: string[] = [];

let tris = 0;
let verts = 0;
let meshes = 0;
let skinned = 0;
let noUV = 0;
let noNormals = 0;
let bones = 0;
const materials = new Set<THREE.Material>();
const textures = new Map<string, { w: number; h: number }>();
const boneNames: string[] = [];

scene.updateMatrixWorld(true);
scene.traverse((o) => {
  const m = o as THREE.Mesh;
  if (!(m as unknown as { isMesh?: boolean }).isMesh) return;
  meshes++;
  const geo = m.geometry as THREE.BufferGeometry;
  const pos = geo.getAttribute('position');
  if (!pos) return;
  tris += (geo.index ? geo.index.count : pos.count) / 3;
  verts += pos.count;
  if (!geo.getAttribute('uv')) noUV++;
  if (!geo.getAttribute('normal')) noNormals++;
  for (const mat of (Array.isArray(m.material) ? m.material : [m.material]) as THREE.MeshStandardMaterial[]) {
    if (!mat) continue;
    materials.add(mat);
    for (const slot of ['map', 'normalMap', 'roughnessMap', 'emissiveMap'] as const) {
      const t = mat[slot] as THREE.Texture | null | undefined;
      const img = t?.image as { width?: number; height?: number } | undefined;
      if (img?.width && img?.height) textures.set(t!.uuid, { w: img.width, h: img.height });
    }
  }
  const sm = m as THREE.SkinnedMesh;
  if (sm.isSkinnedMesh) {
    skinned++;
    const list = sm.skeleton?.bones ?? [];
    bones = Math.max(bones, list.length);
    if (!boneNames.length) for (const b of list) boneNames.push(b.name);
  }
});

const box = new THREE.Box3().setFromObject(scene);
const size = box.getSize(new THREE.Vector3());
const center = box.getCenter(new THREE.Vector3());
const maxTex = [...textures.values()].reduce((a, t) => Math.max(a, t.w, t.h), 0);
const texBytes = [...textures.values()].reduce((a, t) => a + t.w * t.h * 4, 0);

// ── правила приёмки ───────────────────────────────────────────────────────
if (!meshes || !tris) errors.push('в файле нет геометрии');
if (tris > budget) warnings.push(`треугольников ${Math.round(tris)} при ориентире ${budget} — для пропа норм, для персонажа много`);
if (skinned && bones < 40) warnings.push(`скелет всего ${bones} костей — для одежды/волос на наше тело не натянется`);
if (skinned && bones >= 40) {
  const need = ['head', 'spine03', 'upperarm01L', 'wristL'];
  const missing = need.filter((n) => !boneNames.includes(n));
  if (missing.length) {
    warnings.push(`скелет не MakeHuman: нет костей ${missing.join(', ')} — одевать на наши тела не выйдет, только как отдельный объект`);
  } else {
    notes.push('скелет совпадает с MakeHuman — такую одежду можно натянуть на наши тела тем же скиннингом');
  }
}
if (noUV) warnings.push(`у ${noUV} меша нет UV — текстуры не лягут`);
if (noNormals) warnings.push(`у ${noNormals} меша нет нормалей — будет плоское затенение`);
if (maxTex > 2048) warnings.push(`текстура ${maxTex}px — многовато для игры, просим ≤ 2048 (лучше 1024)`);
if (texBytes > 8 * 1024 * 1024) warnings.push(`текстуры в сумме ${(texBytes / 1048576).toFixed(1)} МБ — тяжело для телефона`);

// единицы: всё в метрах
if (size.y > 6) errors.push(`высота ${size.y.toFixed(2)} — модель не в метрах (похоже на сантиметры или футы)`);
if (size.y < 0.02) errors.push(`высота ${size.y.toFixed(3)} м — модель не в метрах (похоже на миллиметры)`);
if (expectHeight && Math.abs(size.y - expectHeight) > Math.max(0.05, expectHeight * 0.25)) {
  warnings.push(`высота ${size.y.toFixed(2)} м, ждали около ${expectHeight} м`);
}
if (Math.abs(box.min.y) > 0.03) {
  warnings.push(`начало координат не в основании: min.y = ${box.min.y.toFixed(3)} (обычно нужен 0, чтобы объект стоял на полу)`);
}
if (Math.abs(center.x) > size.x * 0.4) warnings.push(`модель смещена от нуля по x на ${center.x.toFixed(2)}`);
notes.push('ориентация: игра ждёт «вперёд = +Z», единицы — метры, Y вверх');

const report = {
  file: path.relative(process.cwd(), abs),
  sizeMB: +(buf.byteLength / 1048576).toFixed(2),
  meshes,
  tris: Math.round(tris),
  verts,
  materials: materials.size,
  textures: textures.size,
  maxTexture: maxTex,
  textureMB: +(texBytes / 1048576).toFixed(2),
  skinnedMeshes: skinned,
  bones,
  bounds: {
    width: +size.x.toFixed(3),
    height: +size.y.toFixed(3),
    depth: +size.z.toFixed(3),
    minY: +box.min.y.toFixed(3),
  },
  errors,
  warnings,
  notes,
};

if (json) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`\n${report.file} · ${report.sizeMB} МБ`);
  console.log(
    `  ${report.meshes} меш(ей) · ${report.tris} тр · ${report.verts} верт · ` +
    `${report.materials} материал(ов) · ${report.textures} текстур (макс ${report.maxTexture}px, ${report.textureMB} МБ)`,
  );
  console.log(
    `  габариты ${report.bounds.width} × ${report.bounds.height} × ${report.bounds.depth} м, ` +
    `низ на ${report.bounds.minY}`,
  );
  console.log(skinned ? `  скиннинг: ${skinned} меш(ей), ${bones} костей` : '  статичная (без скелета) — для пропа это нормально');
  if (notes.length) for (const n of notes) console.log(`  · ${n}`);
  if (warnings.length) {
    console.log(`\n  предупреждения (${warnings.length}):`);
    for (const w of warnings) console.log(`   ! ${w}`);
  }
  if (errors.length) {
    console.log(`\n  ОШИБКИ (${errors.length}):`);
    for (const e of errors) console.log(`   ✗ ${e}`);
    console.log('\n✗ брать в таком виде нельзя');
  } else {
    console.log(`\n${warnings.length ? '✓ с оговорками — поправимо по списку' : '✓ можно брать как есть'}`);
  }
}
process.exit(errors.length ? 1 : 0);
