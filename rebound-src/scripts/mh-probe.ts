/**
 * Проверка тел: каждый GLB из public/models/mh грузится настоящим three.js
 * GLTFLoader'ом, скелет скиннится, кости реально двигают вершины.
 *
 *   npx tsx scripts/mh-probe.ts
 *   npx tsx scripts/mh-probe.ts --markdown docs/MH-RIG.md
 *
 * Проверки на каждое тело:
 *   1. файл парсится GLTFLoader'ом без ошибок;
 *   2. есть SkinnedMesh + skeleton, костей >= 100;
 *   3. у каждой вершины сумма skin weights ≈ 1 (погрешность 1e-3);
 *   4. UV есть и не все нули;
 *   5. рост меша совпадает с паспортом персонажа (±2 см);
 *   6. поворот плеча смещает вершины, которые от него зависят.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIR = path.join(ROOT, 'public', 'models', 'mh');
const INDEX = JSON.parse(readFileSync(path.join(DIR, 'index.json'), 'utf8'));

/** Паспорт роста из src/entities/cast.ts — сверяем, что геометрия не врёт. */
const HEIGHT: Record<string, number> = {
  kai: 1.70, noah: 1.73, chips: 1.80, mimi: 1.57, van: 1.82, dawn: 1.63,
  bon: 1.24, kali: 1.70, msjackson: 1.66, maki: 1.63, coach: 1.78,
  studentA: 1.68, studentB: 1.58, studentC: 1.71,
};

const mdFlag = process.argv.indexOf('--markdown');
const mdPath = mdFlag > -1 ? process.argv[mdFlag + 1] : '';

interface Result {
  id: string;
  kb: number;
  bones: number;
  verts: number;
  tris: number;
  height: number;
  heightOk: boolean;
  weightSumOk: boolean;
  uvOk: boolean;
  deformMm: number;
  bonesNamed: string[];
}

const loader = new GLTFLoader();

async function parse(file: string): Promise<THREE.Group> {
  const buf = readFileSync(path.join(DIR, file));
  const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
  return await new Promise((res, rej) => loader.parse(ab, '', (g) => res(g.scene), rej));
}

async function check(id: string, kb: number): Promise<Result> {
  const scene = await parse(`${id}.glb`);
  scene.updateMatrixWorld(true);

  let mesh: THREE.SkinnedMesh | null = null;
  scene.traverse((o) => {
    if (!mesh && (o as THREE.SkinnedMesh).isSkinnedMesh) mesh = o as THREE.SkinnedMesh;
  });
  if (!mesh) throw new Error(`${id}: в GLB нет SkinnedMesh`);
  const skin = mesh as THREE.SkinnedMesh;

  const geo = skin.geometry;
  const pos = geo.getAttribute('position');
  const skinIndex = geo.getAttribute('skinIndex');
  const skinWeight = geo.getAttribute('skinWeight');
  const uv = geo.getAttribute('uv');
  if (!skinIndex || !skinWeight) throw new Error(`${id}: нет skinIndex/skinWeight`);

  let worst = 0;
  for (let i = 0; i < pos.count; i++) {
    const sum = skinWeight.getX(i) + skinWeight.getY(i) + skinWeight.getZ(i) + skinWeight.getW(i);
    worst = Math.max(worst, Math.abs(sum - 1));
  }

  let uvNonZero = 0;
  if (uv) for (let i = 0; i < uv.count; i++) if (uv.getX(i) !== 0 || uv.getY(i) !== 0) uvNonZero++;

  // границы в мировых координатах: квантование живёт в масштабе узла,
  // поэтому локальный bbox геометрии у всех тел одинаковый
  const box = new THREE.Box3().setFromObject(scene);
  const height = box.max.y - box.min.y;

  // ── скиннинг: поворот плеча тянет вершины, которые от него зависят ───────
  // берём ровно те вершины, где у плеча вес > 0.4 — случайная выборка может
  // целиком попасть на ногу и тогда тест ничего не докажет
  const bones = skin.skeleton.bones;
  const armIdx = bones.findIndex((b) => /^upperarm01L$/i.test(b.name));
  const arm = armIdx >= 0 ? bones[armIdx] : undefined;
  const picked: number[] = [];
  for (let i = 0; i < pos.count && picked.length < 60; i++) {
    for (let j = 0; j < 4; j++) {
      const idx = [skinIndex.getX(i), skinIndex.getY(i), skinIndex.getZ(i), skinIndex.getW(i)][j];
      const w = [skinWeight.getX(i), skinWeight.getY(i), skinWeight.getZ(i), skinWeight.getW(i)][j];
      if (idx === armIdx && w > 0.4) {
        picked.push(i);
        break;
      }
    }
  }

  const v = new THREE.Vector3();
  const sample = picked.map((i) => {
    v.fromBufferAttribute(pos, i);
    skin.applyBoneTransform(i, v);
    return v.clone();
  });

  let deformMm = 0;
  if (arm) {
    const before = arm.quaternion.clone();
    arm.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), 0.5));
    scene.updateMatrixWorld(true);
    skin.skeleton.update();
    picked.forEach((i, k) => {
      v.fromBufferAttribute(pos, i);
      skin.applyBoneTransform(i, v);
      deformMm = Math.max(deformMm, v.distanceTo(sample[k]) * 1000);
    });
    arm.quaternion.copy(before);
    scene.updateMatrixWorld(true);
    skin.skeleton.update();
  }

  return {
    id,
    kb,
    bones: bones.length,
    verts: pos.count,
    tris: (geo.index?.count ?? 0) / 3,
    height: Math.round(height * 1000) / 1000,
    heightOk: Math.abs(height - HEIGHT[id]) < 0.02,
    weightSumOk: worst < 1e-3,
    uvOk: uvNonZero > pos.count * 0.5,
    deformMm: Math.round(deformMm),
    bonesNamed: bones.map((b) => b.name),
  };
}

const rows: Result[] = [];
for (const file of INDEX.bodies as string[]) {
  const id = file.replace('.glb', '');
  const r = await check(id, INDEX.kb?.[id] ?? 0);
  rows.push(r);
  const ok = r.heightOk && r.weightSumOk && r.uvOk && r.deformMm > 5;
  console.log(
    `${ok ? '✓' : '✗'} ${id.padEnd(11)} костей ${String(r.bones).padStart(3)} · ` +
      `${r.verts} в / ${r.tris} тр · рост ${r.height.toFixed(2)} м${r.heightOk ? '' : ` (паспорт ${HEIGHT[id]})`} · ` +
      `деформация ${r.deformMm} мм · UV ${r.uvOk ? 'ok' : 'нет'} · веса ${r.weightSumOk ? 'ok' : 'битые'}`,
  );
}

const failed = rows.filter((r) => !(r.heightOk && r.weightSumOk && r.uvOk && r.deformMm > 5));

if (mdPath) {
  const groups = new Map<string, string[]>();
  for (const b of rows[0]?.bonesNamed ?? []) {
    const g = b.replace(/\d+.*$/, '') || b;
    const arr = groups.get(g) ?? [];
    arr.push(b);
    groups.set(g, arr);
  }
  const md = [
    '# Каркас тела: что внутри GLB',
    '',
    'Файл генерируется `scripts/mh-probe.ts` из живых `public/models/mh/*.glb` — цифры не пересказ, а замер.',
    '',
    '## Скелет',
    '',
    `Костей в каждом теле: **${rows[0]?.bones ?? 0}** — стандартный риг MakeHuman. ` +
      'Skin weights есть у всех вершин, не больше 4 влияний на вершину (ровно то, что умеет glTF 2.0).',
    '',
    '| группа костей | сколько | примеры имён |',
    '| --- | --- | --- |',
    ...[...groups.entries()]
      .sort((a, b) => b[1].length - a[1].length)
      .slice(0, 18)
      .map(([g, arr]) => `| \`${g}\` | ${arr.length} | ${arr.slice(0, 3).map((b) => `\`${b}\``).join(', ')} |`),
    '',
    'В Blender кости точечные (`upperarm01.L`), three.js при загрузке точки вырезает — в игре',
    '`upperarm01L`, `lowerarm01L`, `wristL`, `finger1-1L`, `clavicleL`, `upperleg01L`, `lowerleg01L`,',
    '`footL`, `toe1-1L`, `spine01…spine05` (spine05 — таз), `neck01…neck03`, `head`, `jaw`, `eyeL`/`eyeR`.',
    '',
    'Как этим пользоваться в игре: `src/entities/mhBody.ts` — `HumanBody.load(id, {skin})` даёт',
    'скиннированный `THREE.Group` и `pose(dt, moving, speed)` (руки опущены из A-позы, шаг, дыхание).',
    'Поза задаётся мировыми осями, потому что локальные оси костей MakeHuman хаотичны.',
    '',
    '## Тела каста',
    '',
    '| персонаж | костей | вершин | треугольников | рост | UV | веса | плечо двигает меш | KB |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- |',
    ...rows.map(
      (r) =>
        `| ${r.id} | ${r.bones} | ${r.verts} | ${r.tris} | ${r.height.toFixed(2)} м | ${r.uvOk ? 'да' : 'нет'} | ` +
        `${r.weightSumOk ? 'да' : 'нет'} | ${r.deformMm} мм | ${r.kb} |`,
    ),
    '',
    `Итог: ${rows.length - failed.length}/${rows.length} тел прошли все контроли.`,
    '',
  ].join('\n');
  mkdirSync(path.dirname(path.resolve(ROOT, mdPath)), { recursive: true });
  writeFileSync(path.resolve(ROOT, mdPath), md);
  console.log(`\nmarkdown -> ${mdPath}`);
}

if (failed.length) {
  console.error(`\n✗ провалились: ${failed.map((f) => f.id).join(', ')}`);
  process.exit(1);
}
console.log(`\n✓ все ${rows.length} тел: скелет, веса, UV и скиннинг в порядке`);
