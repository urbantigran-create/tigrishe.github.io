/**
 * Аудит каста: что реально собирается на каждого персонажа и сколько это стоит.
 *
 *   npx tsx scripts/cast-audit.ts            # таблица по всем
 *   npx tsx scripts/cast-audit.ts --json     # та же таблица в JSON
 *
 * Печатает по персонажу: меши и треугольники (тело, одежда, лицо, волосы),
 * число костей скелета, габариты, наличие деталей канона (кепка, очки, наушники,
 * принт, свисток, бант) и общий итог по сцене — сколько треугольников и
 * draw-call'ов будет, если все 14 стоят на улице одновременно.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { JSDOM } from 'jsdom';
import { createCanvas } from '@napi-rs/canvas';
import { CHAR_LOOKS } from '../src/entities/cast';
import { HumanCharacter } from '../src/entities/humanCharacter';

// jsdom + canvas: FaceAtlas и принты рисуют в 2D-canvas, без браузера
const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'http://localhost/' });
const g = globalThis as unknown as Record<string, unknown>;
g.window = dom.window;
g.document = dom.window.document;
const origCreate = dom.window.document.createElement.bind(dom.window.document);
(dom.window.document as unknown as { createElement: (t: string) => unknown }).createElement = (tag: string) =>
  String(tag).toLowerCase() === 'canvas' ? createCanvas(512, 512) : origCreate(tag);

const ROOT = path.resolve(process.cwd());
const buffer = (id: string) => {
  const b = readFileSync(path.join(ROOT, 'public', 'models', 'mh', `${id}.glb`));
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
};

interface Row {
  id: string;
  meshes: string[];
  tris: number;
  /** из них контурные обводки — их гасит дальний LOD */
  outlineTris: number;
  verts: number;
  bones: number;
  height: number;
  details: string[];
}

const rows: Row[] = [];

for (const id of Object.keys(CHAR_LOOKS)) {
  const opts = CHAR_LOOKS[id];
  const char = new HumanCharacter(id, opts, buffer(id));
  for (let i = 0; i < 80 && !char.ready; i++) await new Promise((r) => setTimeout(r, 10));

  let tris = 0;
  let verts = 0;
  /** сколько из треугольников — контурная обводка (её гасит дальний LOD) */
  let outlineTris = 0;
  const meshes: string[] = [];
  char.group.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!(m as unknown as { isMesh?: boolean }).isMesh) return;
    if (m.name === 'shadow') return;
    const geo = m.geometry;
    const pos = geo.getAttribute('position');
    if (!pos) return;
    const count = geo.index ? geo.index.count : pos.count;
    tris += count / 3;
    if (o.userData?.outline) outlineTris += count / 3;
    verts += pos.count;
    meshes.push(m.name || '(без имени)');
  });

  const box = new THREE.Box3().setFromObject(char.group);
  const details: string[] = [];
  const has = (n: string) => char.group.getObjectByName(n);
  if (has('hair')) details.push('волосы-объём');
  if (opts.cap) details.push('кепка');
  if (opts.glasses) details.push('очки');
  if (opts.headphones) details.push(`наушники:${opts.headphones}`);
  if (opts.print) details.push(`принт:${opts.print}`);
  if (opts.whistle) details.push('свисток');
  if (opts.bow || opts.ribbon) details.push('бант');
  if (opts.plaid) details.push('клетка');
  if (opts.outfit === 'hoodie') details.push('капюшон');
  if (opts.outfit === 'jacket' || opts.outfit === 'cardigan') details.push(opts.outfit);
  if (opts.outfit === 'sailor') details.push('матросский воротник');
  if (opts.freckles) details.push('веснушки');
  if (opts.bandaid) details.push('пластырь');
  if (opts.accessory && opts.accessory !== 'none') details.push(`аксессуар:${opts.accessory}`);
  const cloth = has('outerwear') ? 'верхняя одежда' : '—';

  rows.push({
    id,
    meshes,
    tris,
    outlineTris,
    verts,
    bones: char.rig?.mesh.skeleton.bones.length ?? 0,
    height: +(box.max.y - box.min.y).toFixed(3),
    details: [...details, cloth].filter((d) => d !== '—'),
  });
  char.dispose();
}

const totalTris = rows.reduce((a, r) => a + r.tris, 0);
const totalOutline = rows.reduce((a, r) => a + r.outlineTris, 0);
const totalDraws = rows.reduce((a, r) => a + r.meshes.length, 0);
const totalBones = rows.reduce((a, r) => a + r.bones, 0);

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ rows, totalTris, totalDraws, totalBones }, null, 2));
} else {
  console.log('');
  console.log('id           тр.   верт.  кости  рост  меши');
  for (const r of rows) {
    console.log(
      `${r.id.padEnd(12)} ${String(r.tris).padStart(6)} ${String(r.verts).padStart(7)} ` +
      `${String(r.bones).padStart(6)} ${r.height.toFixed(2).padStart(5)}  ${r.meshes.length} (${r.meshes.join(', ')})`,
    );
  }
  console.log('');
  for (const r of rows) console.log(`${r.id.padEnd(12)} ${r.details.join(' · ') || '—'}`);
  console.log('');
  console.log(`Итого на 14 персонажей: ${totalTris.toLocaleString('ru-RU')} тр · ${totalDraws} draw-call'ов · ${totalBones} костей`);
  if (totalOutline > 0) {
    console.log(`  из них обводка: ${Math.round(totalOutline).toLocaleString('ru-RU')} тр (${Math.round((totalOutline / totalTris) * 100)}%) — за 18 м гасится`);
  } else {
    console.log('  обводок нет: у живых тел только toon-затенение, hull-копии есть лишь у запасной процедурной модели');
  }
  console.log(`  на персонажа в среднем: ${Math.round(totalTris / 14).toLocaleString('ru-RU')} тр, ${Math.round(totalDraws / 14)} draw`);
}
