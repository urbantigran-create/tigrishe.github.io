/**
 * Headless smoke test: builds the whole 3D world and every character with a
 * software canvas shim, then validates the story graph. Catches API mistakes
 * that the type checker cannot see (bad THREE constructors, missing nodes…).
 */
import { createCanvas } from '@napi-rs/canvas';
import * as THREE from 'three';
import fs from 'node:fs';

const anyCanvas = createCanvas as unknown as (w: number, h: number) => unknown;

(globalThis as unknown as Record<string, unknown>).document = {
  createElement(tag: string) {
    if (tag === 'canvas') {
      const c = anyCanvas(300, 150) as {
        width: number; height: number; style: Record<string, string>;
        getContext: (t: string) => unknown;
      };
      c.style = {};
      return c;
    }
    return { style: {}, appendChild() {}, addEventListener() {}, classList: { add() {}, remove() {}, toggle() {} }, dataset: {} };
  },
  getElementById: () => null,
  documentElement: { style: {} },
  addEventListener() {},
};
(globalThis as unknown as Record<string, unknown>).window = {
  innerWidth: 1280, innerHeight: 720, devicePixelRatio: 1,
  addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }),
  setTimeout: setTimeout, clearTimeout,
  AudioContext: class { },
};
(globalThis as unknown as Record<string, unknown>).requestAnimationFrame = (cb: (t: number) => void) => setTimeout(() => cb(0), 0);
(globalThis as unknown as Record<string, unknown>).matchMedia = () => ({ matches: false, addEventListener() {} });
(globalThis as unknown as Record<string, unknown>).localStorage = {
  store: new Map<string, string>(),
  getItem(k: string) { return this.store.get(k) ?? null; },
  setItem(k: string, v: string) { this.store.set(k, v); },
  removeItem(k: string) { this.store.delete(k); },
};

const { World } = await import('../src/world/world');
const { Character } = await import('../src/entities/character');
const { DIALOGUE } = await import('../src/story/dialogue');
const { NOTES, ACHIEVEMENTS, CHAPTERS, EPILOGUES } = await import('../src/story/types');

let failures = 0;
const check = (label: string, fn: () => void) => {
  try {
    fn();
    console.log('  ok  ', label);
  } catch (e) {
    failures++;
    console.error('  FAIL', label, '\n       ', (e as Error).message);
  }
};

console.log('world build');
check('World constructs with all props, textures, lights', () => {
  const w = new World('high');
  if (!w.hoops.length) throw new Error('no hoops');
  if (w.colliders.length < 20) throw new Error('colliders missing: ' + w.colliders.length);
  for (const key of ['hallDoor', 'roofDoor', 'notice', 'ballRack']) {
    if (!w.spots[key]) throw new Error('missing spot ' + key);
  }
  for (const key of ['hallEntry', 'studioDoor', 'studioExit', 'roofExit', 'roofView']) {
    if (!w.spots[key]) throw new Error('missing spot ' + key);
  }
  w.update(0.016, new THREE.Vector3());
  w.setMood('sunset');
  w.setMood('day');
});

console.log('characters');
const looks = [
  { skin: '#f0c9a4', hair: '#2b2330', hairStyle: 'short', top: '#31507a', bottom: '#2b3346', shoes: '#eee9e1', accent: '#e9e4da', accessory: 'camera' },
  { skin: '#8b5a3c', hair: '#1f1a1c', hairStyle: 'long', top: '#f4f6f8', bottom: '#22405f', shoes: '#f6f6f6', accent: '#38d6c2' },
  { skin: '#f6d6b6', hair: '#c96d8c', hairStyle: 'bob', top: '#ffb3c8', bottom: '#3a3f55', shoes: '#2c2c34', accent: '#ffe6ee', skirt: true },
  { skin: '#eccfae', hair: '#d9c9a0', hairStyle: 'spiky', top: '#3b4a63', bottom: '#22293a', shoes: '#d8d8dc', accent: '#8fa3bd' },
  { skin: '#c98d63', hair: '#2f2a33', hairStyle: 'wavy', top: '#e8c96a', bottom: '#4a3f55', shoes: '#f0ece0', accent: '#fff0bf', skirt: true },
  { skin: '#e6b98c', hair: '#5a3a22', hairStyle: 'short', top: '#4b7f5a', bottom: '#2e3648', shoes: '#e2ded4', accent: '#cfe8d4' },
];
looks.forEach((l, i) => {
  check('Character #' + i + ' (' + l.hairStyle + ')', () => {
    const c = new Character(l as never);
    c.update(0.016, true, 3);
    c.setEmotion('laugh');
    c.update(0.016, false, 0);
    c.setTalking(true);
    c.stopTalking();
    if (c.group.children.length === 0) throw new Error('empty character');
  });
});

console.log('story graph');
check('every choice target exists', () => {
  const ids = new Set(Object.keys(DIALOGUE));
  for (const [id, node] of Object.entries(DIALOGUE)) {
    for (const c of node.choices ?? []) {
      if (c.next && !ids.has(c.next)) throw new Error(`${id} -> missing ${c.next}`);
    }
    if (node.next && !ids.has(node.next)) throw new Error(`${id} -> missing next ${node.next}`);
    for (const line of node.lines) {
      if (!line.text.ru || !line.text.en) throw new Error(`${id} line missing translation`);
    }
  }
});
check('chapter ids sane', () => {
  if (CHAPTERS.length < 4) throw new Error(`expected at least 4 chapters, got ${CHAPTERS.length}`);
  if (CHAPTERS.some((c, i) => c.index !== i)) throw new Error('chapter indexes must be 0..n-1');
  if (EPILOGUES.length !== CHAPTERS.length) throw new Error('each chapter needs an epilogue');
  if (new Set(NOTES.map((n) => n.id)).size !== NOTES.length) throw new Error('duplicate notes');
  if (new Set(ACHIEVEMENTS.map((a) => a.id)).size !== ACHIEVEMENTS.length) throw new Error('duplicate achievements');
});
check('dialogue node ids used by chapters exist', () => {
  const src = fs.readFileSync(new URL('../src/story/chapters.ts', import.meta.url), 'utf8');
  const used = [...src.matchAll(/dialog\('([\w]+)'\)/g)].map((m: RegExpMatchArray) => m[1]);
  for (const id of used) {
    if (!DIALOGUE[id]) throw new Error('chapter uses missing dialogue ' + id);
  }
  console.log('       used nodes:', used.join(', '));
});

console.log(failures === 0 ? '\nSMOKE OK' : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
