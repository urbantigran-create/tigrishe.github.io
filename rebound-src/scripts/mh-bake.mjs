#!/usr/bin/env node
/**
 * Bake the raw Blender GLBs into web-ready ones.
 *
 *   raw  preview/mh/glb/<id>.glb   float32, ~945 KB
 *     │  dedup + weld + quantize (KHR_mesh_quantization), UVs and skin kept
 *     ▼
 *   web  public/models/mh/<id>.glb  ~530 KB, loads in three.js with no decoder
 *
 * Quantize stores positions/normals/uvs as normalised integers and skin data as
 * 8-bit, which three.js reads natively — no Draco wasm download for the game.
 * `--prune-attributes false` is essential: the default prune drops TEXCOORD_0
 * (nothing references it yet) and the body would lose its UV map.
 *
 *   node scripts/mh-bake.mjs               # every character
 *   node scripts/mh-bake.mjs kai noah      # a subset
 */
import { readdir, mkdir, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'preview', 'mh', 'glb');
const DST = path.join(ROOT, 'public', 'models', 'mh');
const CLI = path.join(ROOT, 'node_modules', '.bin', 'gltf-transform');

if (!existsSync(SRC)) {
  console.error('нет preview/mh/glb — сначала: python3 scripts/blender/mh.py --all --rig --out preview/mh/glb');
  process.exit(1);
}

const only = process.argv.slice(2).filter((a) => !a.startsWith('-'));
const files = (await readdir(SRC)).filter((f) => f.endsWith('.glb'));
const todo = (only.length ? files.filter((f) => only.includes(f.replace('.glb', ''))) : files).sort();
if (!todo.length) {
  console.error('нечего печь');
  process.exit(1);
}
await mkdir(DST, { recursive: true });

const rows = [];
let before = 0;
let after = 0;
for (const file of todo) {
  const from = path.join(SRC, file);
  const to = path.join(DST, file);
  execFileSync(
    CLI,
    [
      'optimize', from, to,
      // quantize keeps the skin and UVs intact and needs no decoder in the browser
      '--compress', 'quantize',
      // defaults that would hurt a skinned body: prune kills TEXCOORD_0, simplify
      // eats ~15 % of the quads, flatten/join break the armature hierarchy
      '--prune-attributes', 'false',
      '--simplify', 'false',
      '--flatten', 'false',
      '--join', 'false',
      '--palette', 'false',
      '--instance', 'false',
      '--texture-compress', 'false',
    ],
    { stdio: 'pipe' },
  );
  const a = (await stat(from)).size;
  const b = (await stat(to)).size;
  before += a;
  after += b;
  rows.push({ id: file.replace('.glb', ''), kb: Math.round(b / 1024) });
  console.log(`${file.replace('.glb', '').padEnd(12)} ${(a / 1024).toFixed(0).padStart(5)} KB → ${(b / 1024).toFixed(0).padStart(4)} KB`);
}

await writeFile(
  path.join(DST, 'index.json'),
  JSON.stringify({ bodies: rows.map((r) => `${r.id}.glb`), kb: Object.fromEntries(rows.map((r) => [r.id, r.kb])) }, null, 2) + '\n',
);
console.log(`\nитого ${todo.length} тел: ${(before / 1024 / 1024).toFixed(1)} MB → ${(after / 1024 / 1024).toFixed(1)} MB`);
