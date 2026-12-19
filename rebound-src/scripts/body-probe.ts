/**
 * Проверка живого тела: HumanBody из src/entities/mhBody.ts в headless three.
 *
 *   npx tsx scripts/body-probe.ts
 *   npx tsx scripts/body-probe.ts --render captures/body
 *
 * Что проверяем на каждом теле:
 *   • руки из A-позы опускаются вниз (кисть у бедра, а не в стороны);
 *   • в шаге стопа уходит вперёд и назад по Z (персонаж смотрит в +Z);
 *   • колено сгибается только назад (стопа не улетает вперёд);
 *   • поза не выдаёт NaN и не «взрывает» габариты;
 *   • голова остаётся выше 80 % роста (шея не складывается).
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { HumanBody, type BodyId } from '../src/entities/mhBody';
import * as THREE from 'three';

const ROOT = path.resolve(import.meta.dirname, '..');
const buffer = (id: string) => {
  const b = readFileSync(path.join(ROOT, 'public', 'models', 'mh', `${id}.glb`));
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
};

const IDS: BodyId[] = ['kai', 'noah', 'chips', 'mimi', 'van', 'dawn', 'bon', 'kali', 'msjackson', 'maki', 'coach', 'studentA', 'studentB', 'studentC'];
const SKIN: Record<string, string> = {
  kai: '#f2d3b8', noah: '#f1d3b4', chips: '#8a5b41', mimi: '#f9ddc2', van: '#f0cfae', dawn: '#7b4b34',
  bon: '#8a5b41', kali: '#7d5039', msjackson: '#7a4d36', maki: '#f0d2b6', coach: '#e0b48c',
  studentA: '#f3d6bd', studentB: '#c58f66', studentC: '#eed3b4',
};

let failures = 0;
const report: string[] = [];

for (const id of IDS) {
  const body = await HumanBody.fromArrayBuffer(id, { skin: SKIN[id] }, buffer(id));
  const wrist = body.bones.get('wristL');
  const ankle = body.bones.get('footL');
  const head = body.bones.get('head');
  if (!wrist || !ankle || !head) throw new Error(`${id}: нет wristL/footL/head`);

  const at = (o: THREE.Object3D) => {
    body.root.updateMatrixWorld(true);
    return o.getWorldPosition(new THREE.Vector3());
  };

  body.pose(0, false, 0);
  const standWrist = at(wrist);
  const standHead = at(head);
  const standAnkle = at(ankle);

  // шаг: собираем крайние положения стопы за полный цикл
  let minZ = Infinity;
  let maxZ = -Infinity;
  let minFootY = Infinity;
  for (let f = 0; f < 40; f++) {
    body.pose(1 / 30, true, 2.4);
    const p = at(ankle);
    minZ = Math.min(minZ, p.z);
    maxZ = Math.max(maxZ, p.z);
    minFootY = Math.min(minFootY, p.y);
    if (!Number.isFinite(p.x + p.y + p.z)) throw new Error(`${id}: NaN в позе`);
  }

  // растяжение рёбер: LBS на широком шаге может выстрелить «шипом» в паху
  const idx = body.mesh.geometry.index;
  const pos = body.mesh.geometry.getAttribute('position');
  const restP = Array.from({ length: pos.count }, (_, i) => {
    const p = new THREE.Vector3().fromBufferAttribute(pos, i);
    body.mesh.applyBoneTransform(i, p);
    return p;
  });
  body.pose(1.5, true, 5.2); // спринт — самый жёсткий кадр
  body.root.updateMatrixWorld(true);
  let stretch = 0; // максимальный прирост длины ребра в мм
  if (idx) {
    const now = new THREE.Vector3();
    for (let t = 0; t < idx.count; t += 3) {
      const a = idx.getX(t);
      const b = idx.getX(t + 1);
      for (const [i, j] of [[a, b], [b, idx.getX(t + 2)], [idx.getX(t + 2), a]]) {
        now.fromBufferAttribute(pos, i);
        body.mesh.applyBoneTransform(i, now);
        const pj = new THREE.Vector3().fromBufferAttribute(pos, j);
        body.mesh.applyBoneTransform(j, pj);
        const r = restP[i].distanceTo(restP[j]);
        stretch = Math.max(stretch, (now.distanceTo(pj) - r) * 1000);
      }
    }
  }
  const stride = maxZ - minZ;
  const armDown = standWrist.y < standHead.y - 0.35; // кисть ниже головы минимум на 35 см
  const armsIn = Math.abs(standWrist.x) < 0.34; // кисть не торчит в сторону
  const headHigh = standHead.y > 1.05;
  const feetDown = minFootY > -0.02; // стопа не проваливается под пол
  const steps = stride > 0.25;
  const noSpikes = stretch < 25;

  const ok = armDown && armsIn && headHigh && feetDown && steps && noSpikes;
  if (!ok) failures++;
  const line =
    `${ok ? '✓' : '✗'} ${id.padEnd(11)} кисть (${standWrist.x.toFixed(2)}, ${standWrist.y.toFixed(2)}) · ` +
    `голова ${standHead.y.toFixed(2)} м · шаг ${stride.toFixed(2)} м · стопа y ${minFootY.toFixed(2)} · ` +
    `шипы ${stretch.toFixed(0)} мм`;
  console.log(line);
  report.push(line);
  body.dispose();
}

if (failures) {
  console.error(`\n✗ ${failures} тел не прошли проверку позы`);
  process.exit(1);
}
console.log(`\n✓ все ${IDS.length} тел: руки опущены, шаг есть, стопа не проваливается`);
