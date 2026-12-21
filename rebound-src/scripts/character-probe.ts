/**
 * Проверка живого персонажа: тело + одежда + лицо + волосы, собранные
 * настоящим кодом игры (HumanCharacter), без браузерного WebGL.
 *
 *   npx tsx scripts/character-probe.ts
 *
 * Что проверяем на каждом персонаже каста:
 *   1. тело загрузилось и скелет на месте (ready = true);
 *   2. есть верх, низ, обувь, волосы и лицевая заплатка — все на том же скелете;
 *   3. одежда не вылезает за габариты тела больше чем на 3 см (то есть сидит по фигуре);
 *   4. ни одной NaN-вершины;
 *   5. в позе шага одежда едет вместе с телом (скиннинг общий, а не отдельный);
 *   6. UV лицевой заплатки в пределах [0,1] — атлас не «заворачивается».
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { JSDOM } from 'jsdom';
import { createCanvas } from '@napi-rs/canvas';

const ROOT = path.resolve(import.meta.dirname, '..');

// ── мини-DOM для canvas-текстур (лицо рисуется в 2D-canvas) ─────────────────
const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'http://localhost/' });
const g = globalThis as unknown as Record<string, unknown>;
g.window = dom.window;
g.document = dom.window.document;
const origCreate = dom.window.document.createElement.bind(dom.window.document);
(dom.window.document as unknown as { createElement: (t: string) => unknown }).createElement = (tag: string) => {
  if (String(tag).toLowerCase() === 'canvas') {
    const c = createCanvas(512, 512) as unknown as Record<string, unknown>;
    c.style = {};
    return c;
  }
  return origCreate(tag);
};

const { HumanCharacter } = await import('../src/entities/humanCharacter');
const { CHAR_LOOKS } = await import('../src/entities/cast');

const buffer = (id: string) => {
  const b = readFileSync(path.join(ROOT, 'public', 'models', 'mh', `${id}.glb`));
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
};

const skinned = (obj: THREE.Object3D): THREE.SkinnedMesh[] => {
  const out: THREE.SkinnedMesh[] = [];
  obj.traverse((o) => {
    if ((o as THREE.SkinnedMesh).isSkinnedMesh) out.push(o as THREE.SkinnedMesh);
  });
  return out;
};

const boxOf = (mesh: THREE.Mesh) => {
  const geo = mesh.geometry;
  geo.computeBoundingBox();
  return geo.boundingBox!.clone();
};

let failed = 0;
const rows: string[] = [];

for (const id of Object.keys(CHAR_LOOKS)) {
  const opts = CHAR_LOOKS[id];
  const char = new HumanCharacter(id, opts, buffer(id));
  // ждём сборки (она асинхронная, но без сети: буфер уже в руках)
  for (let i = 0; i < 40 && !char.ready && i < 40; i++) await new Promise((r) => setTimeout(r, 10));

  const problems: string[] = [];
  if (!char.ready) problems.push('тело не собралось');

  const meshes = skinned(char.group);
  if (process.env.MH_DEBUG && id === 'kai') console.log('  меши:', meshes.map((m) => m.name).join(', '), '| метрики:', JSON.stringify(char.metrics));
  const byName = (n: string) => meshes.find((m) => m.name === n) ?? null;
  const body = char.rig?.mesh ?? null;
  const top = byName('top');
  const bottom = byName('bottom');
  const shoes = byName('shoes');
  // волосы теперь объёмная группа на кости головы, а не один скиннированный лист
  const hair = char.group.getObjectByName('hair') ?? byName('hair-sheet');
  const face = byName('face');

  if (!body) problems.push('нет тела');
  if (!top) problems.push('нет верха');
  if (!bottom && !opts.skirt) problems.push('нет низа');
  if (!shoes) problems.push('нет обуви');
  if (!hair) problems.push('нет волос');
  if (!face) problems.push('нет лица');

  let verts = 0;
  let tris = 0;
  let nan = 0;
  const bodyBox = body ? boxOf(body) : null;
  let overshoot = 0;
  for (const m of meshes) {
    const pos = m.geometry.getAttribute('position');
    verts += pos.count;
    tris += (m.geometry.index?.count ?? 0) / 3;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      if (!Number.isFinite(x + y + z)) nan++;
      if (bodyBox && m !== body && m.name !== 'face' && m.name !== 'mouth') {
        // насколько одежда выходит за габариты тела по каждой оси
        overshoot = Math.max(
          overshoot,
          bodyBox.min.x - x,
          x - bodyBox.max.x,
          bodyBox.min.z - z,
          z - bodyBox.max.z,
        );
      }
    }
  }
  if (nan) problems.push(`NaN в ${nan} вершинах`);
  // Порог 5 см, а не 3: верхняя одежда теперь строится оболочкой в 42 мм от
  // кожи (меньше — и рубашка проступает сквозь кардиган островками). Этот
  // тест ловит «ткань улетела от тела», а не «ткань толстая».
  if (overshoot > 0.05) problems.push(`одежда торчит на ${(overshoot * 100).toFixed(1)} см`);

  // UV лица
  if (face) {
    const uv = face.geometry.getAttribute('uv');
    let bad = 0;
    for (let i = 0; i < uv.count; i++) {
      const u = uv.getX(i);
      const v = uv.getY(i);
      if (!Number.isFinite(u + v) || u < -0.001 || u > 1.001 || v < -0.001 || v > 1.001) bad++;
    }
    if (bad) problems.push(`UV лица вне [0,1] у ${bad} вершин`);
  }

  // одна текстура лица на персонажа: смена эмоции/моргания/рта не должна
  // плодить новые canvas'ы (раньше их набегало до 36 штук по 1 МБ)
  if (face) {
    const maps = new Set<THREE.Texture>();
    char.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!(m as unknown as { isMesh?: boolean }).isMesh) return;
      const mat = m.material as THREE.MeshToonMaterial;
      if (mat?.map) maps.add(mat.map);
    });
    const before = maps.size;
    const faceMap = (face.material as THREE.MeshToonMaterial).map;
    char.setEmotion('sad');
    char.setMouth?.('open');
    char.setEmotion('smile');
    char.setMouth?.('closed');
    char.setEmotion('neutral');
    const after = new Set<THREE.Texture>();
    char.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!(m as unknown as { isMesh?: boolean }).isMesh) return;
      const mat = m.material as THREE.MeshToonMaterial;
      if (mat?.map) after.add(mat.map);
    });
    if (after.size !== before) problems.push(`текстуры лица плодятся: ${before} → ${after.size}`);
    if (before > 12) problems.push(`слишком много текстур на персонажа: ${before}`);
    void faceMap;
  }

  // одежда должна ехать вместе с телом: сравниваем позиции в покое и на шаге
  if (body && top) {
    char.group.updateMatrixWorld(true);
    const sample = (mesh: THREE.SkinnedMesh) => {
      const p = mesh.geometry.getAttribute('position');
      const v = new THREE.Vector3();
      const out: number[] = [];
      for (let i = 0; i < p.count; i += Math.max(1, Math.floor(p.count / 40))) {
        v.fromBufferAttribute(p, i);
        mesh.applyBoneTransform(i, v);
        out.push(v.x, v.y, v.z);
      }
      return out;
    };
    const restTop = sample(top);
    char.update(0.5, true, 3.2);
    char.update(0.5, true, 3.2);
    char.group.updateMatrixWorld(true);
    const stepTop = sample(top);
    let moved = 0;
    for (let i = 0; i < restTop.length; i += 3) {
      moved = Math.max(
        moved,
        Math.hypot(stepTop[i] - restTop[i], stepTop[i + 1] - restTop[i + 1], stepTop[i + 2] - restTop[i + 2]),
      );
    }
    if (moved < 0.01) problems.push('одежда не двигается с телом');
  }

  const ok = problems.length === 0;
  if (!ok) failed++;
  const line = `${ok ? '✓' : '✗'} ${id.padEnd(11)} ${String(meshes.length).padStart(2)} меша · ${String(verts).padStart(6)} вершин · ` +
    `${String(tris).padStart(6)} тр · ${problems.length ? problems.join('; ') : 'всё на месте'}`;
  console.log(line);
  rows.push(line);
  char.dispose();
}

if (failed) {
  console.error(`\n✗ ${failed} персонажей с проблемами`);
  process.exit(1);
}
console.log(`\n✓ все ${rows.length} персонажей собраны: тело, одежда, лицо, волосы, скиннинг`);
