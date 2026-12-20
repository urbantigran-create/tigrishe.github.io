/**
 * City sanity probe.
 *
 *   npx tsx scripts/city-probe.ts
 *
 * Builds the real level (school + Pahruan) with no renderer and checks the
 * things that actually break an open world: every door has a spot, every spot
 * is reachable (not buried in a collider), interiors are sealed except for the
 * door, and every NPC stands on free floor.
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
const { CHAR_LOOKS } = await import('../src/entities/cast');
const { CITY, ROOMS } = await import('../src/world/city');

let ok = 0;
let failed = 0;
const check = (name: string, pass: boolean, detail = '') => {
  if (pass) { ok++; console.log(`  ok   ${name}${detail ? ` (${detail})` : ''}`); }
  else { failed++; console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
};

const world = new World('high');
const RADIUS = 0.33;

const inside = (x: number, z: number, pad: number) => {
  for (const c of world.colliders) {
    if (c.kind === 'box') {
      if (x > c.x1 - pad && x < c.x2 + pad && z > c.z1 - pad && z < c.z2 + pad) return c;
    } else if (Math.hypot(x - c.x, z - c.z) < c.r + pad) {
      return c;
    }
  }
  return null;
};

// ── 1. the city exists ────────────────────────────────────────────────────
check('city ground was built', world.landmarks.city !== undefined);
check('colliders were generated', world.colliders.length > 60, `${world.colliders.length} colliders`);

// ── свет ─────────────────────────────────────────────────────────────────
// Уровень расставлял 29 point-light'ов; пул из 8 переезжает к ближайшим фонарям.
let pointLights = 0;
world.root.traverse((o) => {
  if ((o as unknown as { isPointLight?: boolean }).isPointLight) pointLights++;
});
check('свет живёт в пуле, а не 29 лампами', pointLights <= 8, `${pointLights} источников, якорей ${world.lightAnchors.length}`);
check('якоря фонарей сохранены', world.lightAnchors.length >= 20, `${world.lightAnchors.length}`);

// у фонаря на улице пул должен давать свет в этой точке
const lamp = world.lightAnchors.find((a) => a.pos.y > 4.5);
if (lamp) {
  world.update(1 / 60, lamp.pos.clone().add(new THREE.Vector3(0, -1.6, 0)));
  let lit = 0;
  world.root.traverse((o) => {
    const l = o as unknown as { isPointLight?: boolean; intensity?: number };
    if (l.isPointLight && (l.intensity ?? 0) > 0.05) lit++;
  });
  check('рядом с фонарём горит хотя бы один источник пула', lit > 0, `${lit} из ${pointLights}`);
}

// ── 2. every door / exit has a spot ───────────────────────────────────────
const required = [
  'cityGate', 'cityBack', 'busStop', 'cityCenter', 'parkFountain',
  'cafeDoor', 'cafeExit', 'storeDoor', 'storeExit', 'newsDoor', 'newsExit',
  'gymDoor', 'gymExit', 'kaiDoor', 'kaiExit', 'chipsDoor', 'chipsExit',
  'booksDoor', 'arcadeDoor',
];
for (const id of required) {
  check(`spot "${id}" exists`, world.spots[id] !== undefined);
}

// ── 3. no spot is buried in geometry ──────────────────────────────────────
let buried = 0;
for (const spot of Object.values(world.spots)) {
  if (inside(spot.pos.x, spot.pos.z, RADIUS)) {
    buried++;
    console.log(`       buried spot: ${spot.id} at ${spot.pos.x.toFixed(1)}, ${spot.pos.z.toFixed(1)}`);
  }
}
check('every interaction spot stands on free floor', buried === 0, `${Object.keys(world.spots).length} spots`);

// ── 4. interiors are entered from the street and left near the door ───────
const rooms: [string, THREE.Vector3][] = [
  ['cafe', ROOMS.cafe], ['store', ROOMS.store], ['gym', ROOMS.gym],
  ['news', ROOMS.news], ['kai', ROOMS.kai], ['chips', ROOMS.chips],
];
for (const [id, at] of rooms) {
  const exit = world.spots[`${id}Exit`];
  check(`${id} interior has an exit by the door`, Boolean(exit) && Math.abs(exit.pos.z - (at.z + 5.1)) < 0.2);
  check(`${id} spawn is free inside the room`, !inside(at.x, at.z + 3.4, RADIUS));
}

// ── 5. every NPC stands on free floor ─────────────────────────────────────
const npcSpots: [string, number, number][] = [
  ['chips', 13, 1.5], ['mimi', -4.4, -26.2], ['van', 15, 3], ['noah', 8.5, 12.5], ['dawn', -8.6, -25.4],
  ['msjackson', ROOMS.chips.x + 5.2, ROOMS.chips.z + 3.0],
  ['kali', ROOMS.chips.x + 3.4, ROOMS.chips.z - 1.8],
  ['bon', ROOMS.chips.x - 3.6, ROOMS.chips.z + 2.4],
  ['maki', ROOMS.kai.x - 3.2, ROOMS.kai.z + 2.6],
  ['coach', ROOMS.gym.x + 5.4, ROOMS.gym.z + 4.4],
  ['studentA', CITY.x - 13.2, 20],
  ['studentB', CITY.x + 13.2, -14],
  ['studentC', CITY.x + 66, 112],
];
for (const [id, x, z] of npcSpots) {
  check(`NPC ${id} has a look defined`, CHAR_LOOKS[id] !== undefined || ['chips', 'mimi', 'van', 'noah', 'dawn'].includes(id));
  check(`NPC ${id} stands on free floor`, !inside(x, z, 0.45));
}

// ── 6. the walk from the bus stop to the shops is clear ───────────────────
let blockedSteps = 0;
for (let z = 96; z > -100; z -= 2) {
  for (const x of [CITY.x - 15, CITY.x, CITY.x + 15]) {
    if (inside(x, z, RADIUS)) blockedSteps++;
  }
}
check('the avenue is walkable end to end', blockedSteps < 12, `${blockedSteps} blocked samples`);

console.log(`\nCITY PROBE ${failed === 0 ? 'OK' : 'FAILED'} — ${ok} ok, ${failed} failed`);
if (failed > 0) process.exitCode = 1;
