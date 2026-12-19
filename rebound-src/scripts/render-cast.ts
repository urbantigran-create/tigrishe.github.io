/**
 * Offline character-sheet renderer.
 *
 * The sandbox has no browser, so this script rasterises the real three.js
 * character meshes with a tiny software renderer (z-buffer + toon ramp +
 * texture sampling + depth-edge ink lines) and writes PNGs to
 * `rebound-src/preview/`. It is a QA tool, not part of the shipped game.
 *
 *   npx tsx scripts/render-cast.ts
 */
import { createCanvas, type Canvas } from '@napi-rs/canvas';
import { mkdirSync, writeFileSync } from 'node:fs';
import * as THREE from 'three';
import { render } from './lib/raster';

// ── minimal DOM shim for canvas-backed textures ─────────────────────────────
type AnyCanvas = Canvas & { style?: Record<string, string> };
const patchedDoc = {
  createElement(tag: string) {
    if (tag !== 'canvas') return { style: {}, classList: { add() {}, remove() {}, toggle() {} }, appendChild() {} };
    return createCanvas(1, 1) as unknown as AnyCanvas;
  },
};
(globalThis as unknown as { document: unknown }).document = patchedDoc;

const { Character } = await import('../src/entities/character');
const { CHAR_LOOKS } = await import('../src/entities/cast');

const W = 1440;
const H = 900;

function shoot(name: string, build: (scene: THREE.Scene, camera: THREE.PerspectiveCamera) => void, camPos: [number, number, number], look: [number, number, number], fov = 30) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, W / H, 0.1, 100);
  camera.position.set(...camPos);
  camera.lookAt(...look);
  build(scene, camera);
  const canvas = render(scene, camera, W, H);
  const buf = canvas.toBuffer('image/png');
  mkdirSync('preview', { recursive: true });
  writeFileSync(`preview/${name}.png`, buf);
  console.log(`preview/${name}.png`);
}

const ORDER = ['kai', 'chips', 'mimi', 'van', 'noah', 'dawn'];

shoot('cast', (scene) => {
  ORDER.forEach((id, i) => {
    const char = new Character(CHAR_LOOKS[id]);
    char.group.position.set(-2.35 + i * 0.94, 0, 0);
    char.group.rotation.y = i % 2 === 0 ? 0.24 : -0.18;
    char.setEmotion(('neutral smile laugh shy smug soft' as const).split(' ')[i % 6] as never);
    char.update(0.016, false, 0);
    scene.add(char.group);
  });
}, [0, 1.02, 5.4], [0, 0.98, 0], 34);

shoot('kai-3q', (scene) => {
  const char = new Character({ ...CHAR_LOOKS.kai });
  char.group.rotation.y = 0.9;
  char.setEmotion('smile');
  char.update(0.016, false, 0);
  scene.add(char.group);
}, [1.9, 1.3, 2.6], [0, 0.95, 0], 32);

for (const id of ['noah', 'van'] as const) {
  shoot(`torso-${id}`, (scene) => {
    const char = new Character({ ...CHAR_LOOKS[id] });
    char.setEmotion('neutral');
    char.update(0.016, false, 0);
    scene.add(char.group);
  }, [0, 1.1, 1.6], [0, 1.1, 0], 30);
}

// family & townsfolk sheet
shoot('family', (scene) => {
  (['bon', 'kali', 'msjackson', 'maki', 'coach'] as const).forEach((id, i) => {
    const char = new Character({ ...CHAR_LOOKS[id] });
    char.group.position.set(-1.9 + i * 0.95, 0, 0);
    char.group.rotation.y = i % 2 === 0 ? 0.2 : -0.15;
    char.update(0.016, false, 0);
    scene.add(char.group);
  });
}, [0, 1.0, 4.4], [0, 0.95, 0], 34);

// walking legs: the shorts must cover the thigh through the whole stride
shoot('walk-legs', (scene) => {
  const char = new Character({ ...CHAR_LOOKS.kai });
  char.group.position.set(0, 0, 0);
  char.setEmotion('neutral');
  for (let i = 0; i < 9; i++) char.update(0.06, true, 3.2);
  scene.add(char.group);
}, [0.9, 0.95, 1.7], [0, 0.62, 0], 34);

for (const id of ['kai', 'mimi', 'dawn', 'chips', 'van', 'noah', 'bon'] as const) {
  shoot(`face-${id}`, (scene) => {
    const char = new Character({ ...CHAR_LOOKS[id] });
    char.group.position.set(0, 0, 0);
    char.setEmotion('smile');
    char.update(0.016, false, 0);
    scene.add(char.group);
  }, [0, 1.575, 1.0], [0, 1.575, 0], 30);
}
