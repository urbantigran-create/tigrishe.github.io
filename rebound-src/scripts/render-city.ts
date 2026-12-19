/**
 * Offline previews of the city and the walk-in interiors.
 *
 *   npx tsx scripts/render-city.ts
 *
 * Same software rasteriser as the character sheet, so what lands in
 * `preview/` is the real geometry that ships in the game.
 */
import { createCanvas } from '@napi-rs/canvas';
import * as THREE from 'three';
import { shoot } from './lib/raster';

// minimal DOM shim for canvas-backed textures
const patchedDoc = {
  createElement(tag: string) {
    if (tag !== 'canvas') return { style: {}, classList: { add() {}, remove() {}, toggle() {} }, appendChild() {} };
    return createCanvas(1, 1) as unknown as HTMLCanvasElement;
  },
};
(globalThis as unknown as { document: unknown }).document = patchedDoc;

const { World } = await import('../src/world/world');
const { CITY, ROOMS } = await import('../src/world/city');

const world = new World('high');

// strip what the rasteriser cannot draw (sprites, particles) and the sky shader
world.root.traverse((o) => {
  const any = o as unknown as { isSprite?: boolean; isPoints?: boolean; material?: THREE.Material };
  if (any.isSprite || any.isPoints) {
    o.visible = false;
    return;
  }
  const mat = any.material as (THREE.ShaderMaterial & { uniforms?: Record<string, { value: unknown }> }) | undefined;
  if (mat && (mat as THREE.ShaderMaterial).isShaderMaterial && !mat.uniforms?.uThickness) {
    o.visible = false;
  }
});

const base = (scene: THREE.Scene) => {
  scene.add(world.root);
};

shoot('city-street', base, [CITY.x - 3, 2.4, 92], [CITY.x + 2, 2.2, 10], 58, 1440, 900);
shoot('city-aerial', base, [CITY.x - 96, 78, 158], [CITY.x + 4, 0, -18], 42, 1440, 900);
shoot('city-park', base, [CITY.x + 34, 4.6, 156], [CITY.x + 74, 2.4, 96], 52, 1440, 900);
shoot('room-cafe', base, [ROOMS.cafe.x, 1.7, ROOMS.cafe.z + 4.6], [ROOMS.cafe.x, 1.3, ROOMS.cafe.z - 3], 62, 1440, 900);
shoot('room-chips', base, [ROOMS.chips.x, 1.7, ROOMS.chips.z + 4.6], [ROOMS.chips.x, 1.3, ROOMS.chips.z - 3], 62, 1440, 900);
