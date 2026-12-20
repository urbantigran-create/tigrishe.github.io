import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { HumanBody } from '../src/entities/mhBody';
import { indexBody } from '../src/entities/bodyKit';
for (const id of ['noah', 'mimi', 'bon', 'chips', 'dawn', 'van']) {
  const b = readFileSync(`public/models/mh/${id}.glb`);
  const body = await HumanBody.fromArrayBuffer(id, { skin: '#fff' }, b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer);
  const info = indexBody(body.mesh);
  const box = new THREE.Box3();
  for (let i = 0; i < info.pos.length; i++) if (info.bone[i] === 'head') box.expandByPoint(info.pos[i]);
  const eyeL = body.boneLocal('eyeL')!, eyeR = body.boneLocal('eyeR')!;
  console.log(id, 'head x', box.min.x.toFixed(3), box.max.x.toFixed(3), 'y', box.min.y.toFixed(3), box.max.y.toFixed(3), 'z', box.min.z.toFixed(3), box.max.z.toFixed(3), 'eyeDist', Math.abs(eyeR.x - eyeL.x).toFixed(3));
}
