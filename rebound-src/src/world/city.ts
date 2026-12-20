/**
 * «Пархуан» — the open city around Rosa High.
 *
 * Everything here is built procedurally at load time: a street grid, blocks of
 * buildings with lit facades, shops you can walk into, a park with a fountain,
 * parked cars, a bus and street furniture. The walk-in interiors live at far
 * offsets (like the school hall and the photo studio) and are reached by the
 * door spots, so the whole city is one continuous level with no loading screen.
 */
import * as THREE from 'three';
import type { World } from './world';
import { toonGradient } from './textures';

export const CITY = { x: 700, z: 0 } as const;

/** Where the player lands when they come out of the school bus. */
export const CITY_SPAWN = new THREE.Vector3(CITY.x, 0, 96);

/** Interior offsets — one room per shop, spread out so they never overlap. */
export const ROOMS = {
  cafe: new THREE.Vector3(1100, 0, 0),
  store: new THREE.Vector3(1100, 0, -70),
  gym: new THREE.Vector3(1100, 0, -140),
  news: new THREE.Vector3(1100, 0, -210),
  kai: new THREE.Vector3(1240, 0, 0),
  chips: new THREE.Vector3(1240, 0, -70),
  bus: new THREE.Vector3(1240, 0, -140),
} as const;

const grad = () => toonGradient(3);

function toon(color: string | number, opts: Partial<THREE.MeshToonMaterialParameters> = {}) {
  return new THREE.MeshToonMaterial({ color: new THREE.Color(color), gradientMap: grad(), ...opts });
}

function canvasTex(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d')!);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Window grid for a building facade. */
function facade(base: string, glass: string, cols = 6, rows = 5) {
  return canvasTex(512, 512, (ctx) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 512, 512);
    // faint plaster mottling
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.02 + Math.random() * 0.03})`;
      const w = 10 + Math.random() * 60;
      ctx.fillRect(Math.random() * 512, Math.random() * 512, w, 6 + Math.random() * 16);
    }
    const cw = 512 / cols;
    const ch = 512 / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw + cw * 0.22;
        const y = r * ch + ch * 0.2;
        const w = cw * 0.56;
        const h = ch * 0.5;
        ctx.fillStyle = 'rgba(30,34,44,.28)';
        ctx.fillRect(x - 4, y - 4, w + 8, h + 8);
        const g = ctx.createLinearGradient(x, y, x + w, y + h);
        g.addColorStop(0, glass);
        g.addColorStop(0.55, 'rgba(255,255,255,.55)');
        g.addColorStop(1, 'rgba(90,120,150,.75)');
        ctx.fillStyle = g;
        ctx.fillRect(x, y, w, h);
        ctx.fillStyle = 'rgba(255,255,255,.5)';
        ctx.fillRect(x + 2, y + 2, w - 4, 3);
        // window frame
        ctx.strokeStyle = 'rgba(40,44,52,.55)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, w, h);
        ctx.beginPath();
        ctx.moveTo(x + w / 2, y);
        ctx.lineTo(x + w / 2, y + h);
        ctx.stroke();
      }
    }
  });
}

/** Painted shop sign. */
function signTex(text: string, bg: string, fg: string) {
  return canvasTex(512, 128, (ctx) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = fg;
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 496, 112);
    ctx.fillStyle = fg;
    ctx.font = 'bold 54px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 256, 68);
  });
}

interface BuildingSpec {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  base: string;
  glass: string;
  /** front side: which way the shopfront looks (+1 → +x, -1 → −x, 0 → none) */
  front?: -1 | 1;
  sign?: { text: string; bg: string; fg: string; door: string };
}

export function buildCity(world: World): void {
  const root = world.root;
  const colliders = world.colliders;
  const spots = world.spots;
  const landmarks = world.landmarks;
  const CX = CITY.x;

  const boxCollider = (x1: number, z1: number, x2: number, z2: number, h?: number) => {
    colliders.push({ kind: 'box', x1: Math.min(x1, x2), z1: Math.min(z1, z2), x2: Math.max(x1, x2), z2: Math.max(z1, z2), h });
  };

  const add = (o: THREE.Object3D) => {
    root.add(o);
    return o;
  };

  const box = (w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number, ry = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    m.castShadow = true;
    m.receiveShadow = true;
    return add(m);
  };

  const plate = (w: number, d: number, mat: THREE.Material, x: number, y: number, z: number) => {
    const segX = Math.min(28, Math.max(1, Math.round(w / 6)));
    const segZ = Math.min(28, Math.max(1, Math.round(d / 6)));
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d, segX, segZ), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y, z);
    m.receiveShadow = true;
    return add(m);
  };

  // ── ground ────────────────────────────────────────────────────────────
  const asphaltMat = toon('#4a4f57');
  const walkMat = toon('#b9b7ae');
  const grassMat = toon('#7fa86a');
  plate(420, 420, toon('#9d9a8c'), CX, -0.06, 0);
  // avenue (north–south) + two cross streets
  plate(18, 360, asphaltMat, CX, 0.002, 0);
  plate(300, 16, asphaltMat, CX, 0.002, 0);
  plate(260, 14, asphaltMat, CX, 0.002, -100);
  plate(14, 150, asphaltMat, CX + 96, 0.002, -40);

  // sidewalks
  for (const [x, z, w, d] of [
    [CX - 15, 0, 14, 360], [CX + 15, 0, 14, 360],       // along the avenue
    [CX - 40, 10.2, 250, 6], [CX + 40, -10.2, 250, 6],  // along the cross street
    [CX - 40, -92.2, 230, 6], [CX + 40, -108.2, 230, 6],
    [CX - 60, 0, 40, 12], [CX + 60, 0, 40, 12],          // corners by the houses
  ] as [number, number, number, number][]) {
    plate(w, d, walkMat, x, 0.004, z);
  }

  // lane dashes
  const dashMat = toon('#e6e0cc');
  for (let z = -170; z < 170; z += 8) {
    plate(0.5, 3.4, dashMat, CX, 0.006, z);
  }
  for (let x = CX - 140; x < CX + 140; x += 8) {
    plate(3.4, 0.5, dashMat, x, 0.006, 0);
  }
  // zebra crossings
  for (const [zx, rot] of [[0, 0], [16, 0], [-100, 0], [-116, 0]] as [number, number][]) {
    for (let i = -4; i <= 4; i++) {
      plate(1.1, 5.6, dashMat, CX + i * 2, 0.008, zx + (rot || 12));
    }
  }

  // ── buildings ─────────────────────────────────────────────────────────
  const blocks: BuildingSpec[] = [
    { x: CX - 34, z: -34, w: 22, d: 16, h: 9.5, base: '#efe4d4', glass: '#9fc6d8', front: 1 },
    { x: CX - 34, z: -6, w: 22, d: 16, h: 8, base: '#e6d2c0', glass: '#a8c8dc', front: 1 },
    { x: CX - 34, z: 24, w: 22, d: 16, h: 11, base: '#dfe0e6', glass: '#9dbdd4', front: 1 },
    { x: CX - 34, z: 56, w: 22, d: 16, h: 10, base: '#e8dcc8', glass: '#a6c4d8', front: 1 },
    { x: CX + 34, z: -34, w: 22, d: 16, h: 12.5, base: '#e2d8cc', glass: '#9cc0d6', front: -1 },
    { x: CX + 34, z: -6, w: 22, d: 16, h: 8.5, base: '#d9dde4', glass: '#a2c2d8', front: -1 },
    { x: CX + 34, z: 24, w: 22, d: 16, h: 9.5, base: '#efe0d2', glass: '#9fc2d6', front: -1 },
    { x: CX + 34, z: 56, w: 22, d: 16, h: 7.5, base: '#e4e2da', glass: '#a4c2d4', front: -1 },
    { x: CX - 34, z: -130, w: 26, d: 18, h: 14, base: '#dad6cf', glass: '#9ab8cc' },
    { x: CX - 34, z: -160, w: 26, d: 18, h: 9, base: '#e6ddd0', glass: '#a6c4d6' },
    { x: CX + 40, z: -140, w: 26, d: 20, h: 16, base: '#d5d8de', glass: '#98b6ca' },
    { x: CX + 120, z: -40, w: 20, d: 22, h: 11, base: '#e3d9cb', glass: '#a5c2d6' },
    { x: CX + 120, z: 30, w: 20, d: 22, h: 13, base: '#dbd6ce', glass: '#9cbad0' },
    { x: CX - 120, z: 120, w: 24, d: 20, h: 8, base: '#e7dccb', glass: '#a8c6d8' },
  ];

  // infill so the blocks read as a town, not a lawn with houses
  const infill: [number, number, number, number, number, string][] = [
    [CX - 62, -96, 10, 10, 6, '#e2d6c4'],
    [CX - 62, -62, 10, 10, 7, '#dcd6cc'],
    [CX - 62, 52, 10, 10, 6.5, '#e6dccb'],
    [CX - 62, 86, 10, 10, 5.5, '#d8d2c6'],
    [CX + 62, -104, 10, 10, 7, '#e0d8ca'],
    [CX + 62, 62, 10, 10, 6, '#e4dccc'],
    [CX + 96, 4, 12, 12, 8, '#dcd8ce'],
    [CX + 96, -76, 12, 12, 9, '#e2dad0'],
    [CX - 100, -20, 12, 12, 8, '#dfd8cc'],
    [CX - 100, 40, 12, 12, 7, '#e6ded0'],
  ];
  for (const [x, z, w, d, h, base] of infill) {
    const tex = facade(base, '#a4c2d6', 4, Math.max(2, Math.round(h / 2.2)));
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), toon(base, { map: tex }));
    body.position.set(x, h / 2, z);
    body.castShadow = true;
    add(body);
    box(w + 0.5, 0.4, d + 0.5, toon('#c8c2b6'), x, h + 0.15, z);
    boxCollider(x - w / 2, z - d / 2, x + w / 2, z + d / 2, h);
  }

  for (const b of blocks) {
    const tex = facade(b.base, b.glass, 5, Math.max(3, Math.round(b.h / 2.4)));
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    const body = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), toon('#ffffff', { map: tex }));
    body.position.set(b.x, b.h / 2, b.z);
    body.castShadow = true;
    body.receiveShadow = true;
    add(body);
    // parapet + roof clutter
    box(b.w + 0.6, 0.5, b.d + 0.6, toon('#c8c2b6'), b.x, b.h + 0.2, b.z);
    for (let i = 0; i < 2; i++) {
      const bw = 1.4 + (i % 2) * 0.9;
      box(bw, 1.1, bw, toon('#b6b0a5'), b.x + (i ? 2.4 : -2.8), b.h + 0.9, b.z + (i ? -1.6 : 1.4));
    }
    boxCollider(b.x - b.w / 2, b.z - b.d / 2, b.x + b.w / 2, b.z + b.d / 2, b.h);
  }

  // ── shopfronts with signs and door spots ──────────────────────────────
  const shopfront = (spec: {
    id: string; pos: [number, number]; facing: 1 | -1; text: string; bg: string; fg: string;
    label: { ru: string; en: string }; spot: string; doorLabel: { ru: string; en: string };
    awning: string;
  }) => {
    const [x, z] = spec.pos;
    const fx = x + spec.facing * 0.06;
    // glass front
    const glassMat = new THREE.MeshStandardMaterial({ color: '#9fc6d8', roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.75 });
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 3.2), glassMat);
    glass.position.set(fx + spec.facing * 0.08, 1.7, z);
    glass.rotation.y = spec.facing > 0 ? Math.PI / 2 : -Math.PI / 2;
    add(glass);
    // frame
    const frameMat = toon('#3b3f49');
    box(0.18, 0.22, 10.2, frameMat, fx + spec.facing * 0.04, 3.3, z);
    box(0.18, 0.22, 10.2, frameMat, fx + spec.facing * 0.04, 0.14, z);
    for (const dz of [-5, -1.7, 1.7, 5]) box(0.14, 3.2, 0.16, frameMat, fx + spec.facing * 0.04, 1.7, z + dz);
    // door
    box(0.1, 2.5, 1.5, toon('#6e5a44'), fx + spec.facing * 0.06, 1.25, z + 3.2);
    // awning
    const awn = new THREE.Mesh(new THREE.CylinderGeometry(0.001, 1.7, 1.5, 4, 1, false, 0, Math.PI), toon(spec.awning));
    awn.rotation.z = spec.facing > 0 ? -Math.PI / 2 : Math.PI / 2;
    awn.rotation.y = Math.PI / 4;
    awn.position.set(fx + spec.facing * 1.4, 3.6, z - 1);
    awn.scale.set(1, 1, 4.4);
    awn.castShadow = true;
    add(awn);
    // sign
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 1.8),
      new THREE.MeshBasicMaterial({ map: signTex(spec.text, spec.bg, spec.fg) }),
    );
    sign.position.set(fx + spec.facing * 0.12, 4.9, z);
    sign.rotation.y = spec.facing > 0 ? Math.PI / 2 : -Math.PI / 2;
    add(sign);
    landmarks[`sign_${spec.id}`] = sign;

    spots[spec.spot] = {
      id: spec.spot,
      pos: new THREE.Vector3(fx + spec.facing * 1.1, 0, z + 3.2),
      label: spec.doorLabel,
      radius: 2.2,
    };
    void spec.label;
  };

  shopfront({
    id: 'cafe', pos: [CX - 23, -34], facing: 1, text: 'ПАРХУАН · CAFÉ', bg: '#2b3a4a', fg: '#f4d79a',
    label: { ru: 'Кафе «Пархуан»', en: 'Pahruan Café' },
    spot: 'cafeDoor', doorLabel: { ru: 'Войти в кафе', en: 'Enter the café' },
    awning: '#c0563f',
  });
  shopfront({
    id: 'store', pos: [CX - 23, -6], facing: 1, text: '24/7 MARKET', bg: '#1f5f4a', fg: '#eef7ee',
    label: { ru: 'Магазин у дома', en: 'Corner store' },
    spot: 'storeDoor', doorLabel: { ru: 'Зайти в магазин', en: 'Enter the store' },
    awning: '#2f8f63',
  });
  shopfront({
    id: 'news', pos: [CX - 23, 24], facing: 1, text: 'PARHUAN POST', bg: '#2c2c36', fg: '#e8e6ef',
    label: { ru: 'Редакция «Пархуан пост»', en: 'Parhuan Post office' },
    spot: 'newsDoor', doorLabel: { ru: 'Войти в редакцию', en: 'Enter the newsroom' },
    awning: '#4a5a8f',
  });
  shopfront({
    id: 'gym', pos: [CX + 23, -34], facing: -1, text: 'FALCONS GYM', bg: '#3a1f2a', fg: '#f2b3ae',
    label: { ru: 'Спортзал «Фэлконс»', en: 'Falcons gym' },
    spot: 'gymDoor', doorLabel: { ru: 'Войти в зал', en: 'Enter the gym' },
    awning: '#a8434a',
  });
  shopfront({
    id: 'books', pos: [CX + 23, -6], facing: -1, text: 'BOOKS & PRINTS', bg: '#3b3226', fg: '#f0dfc0',
    label: { ru: 'Книги и принты', en: 'Books & prints' },
    spot: 'booksDoor', doorLabel: { ru: 'Зайти в лавку', en: 'Enter the shop' },
    awning: '#c9a06a',
  });
  shopfront({
    id: 'arcade', pos: [CX + 23, 24], facing: -1, text: 'ARCADE', bg: '#241f3a', fg: '#b8e6ff',
    label: { ru: 'Аркада', en: 'Arcade' },
    spot: 'arcadeDoor', doorLabel: { ru: 'Зайти в аркаду', en: 'Enter the arcade' },
    awning: '#6c5bd4',
  });

  // ── the Jackson & Han houses ──────────────────────────────────────────
  const house = (spec: { id: string; x: number; z: number; wall: string; roof: string; door: string; label: { ru: string; en: string }; spot: string }) => {
    const { x, z } = spec;
    const body = new THREE.Mesh(new THREE.BoxGeometry(13, 6.4, 11), toon('#ffffff', { map: facade(spec.wall, '#a8c6d8', 4, 3) }));
    body.position.set(x, 3.2, z);
    body.castShadow = true;
    add(body);
    boxCollider(x - 6.5, z - 5.5, x + 6.5, z + 5.5, 9.8);
    // roof
    const roof = new THREE.Mesh(new THREE.ConeGeometry(9.4, 3.4, 4), toon(spec.roof));
    roof.position.set(x, 8.1, z);
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    add(roof);
    // porch
    box(7, 0.25, 3, toon('#cfc7b8'), x, 0.12, z - 6.4);
    for (const dx of [-3, 3]) box(0.22, 2.6, 0.22, toon('#e8e2d4'), x + dx, 1.3, z - 7.6);
    box(7.4, 0.24, 3.2, toon(spec.roof), x, 2.7, z - 6.4);
    // door
    box(1.5, 2.3, 0.14, toon(spec.door), x, 1.15, z - 5.55);
    // flower beds
    for (const dx of [-4.6, 4.6]) {
      box(2.2, 0.45, 1.4, toon('#8d6a4a'), x + dx, 0.22, z - 6.2);
      for (let i = 0; i < 4; i++) {
        const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), toon(i % 2 ? '#e6a2b8' : '#f2d060'));
        bloom.position.set(x + dx - 0.7 + i * 0.45, 0.5, z - 6.2 + (i % 2 ? 0.2 : -0.2));
        add(bloom);
      }
    }
    spots[spec.spot] = {
      id: spec.spot,
      pos: new THREE.Vector3(x, 0, z - 8.4),
      label: spec.label,
      radius: 2.3,
    };
  };

  house({
    id: 'kai', x: CX + 62, z: 34, wall: '#e9dfd0', roof: '#7b5a4a', door: '#5a4030',
    label: { ru: 'Дом Кая', en: 'Kai’s house' }, spot: 'kaiDoor',
  });
  house({
    id: 'chips', x: CX + 62, z: -88, wall: '#dfd2c0', roof: '#5e5148', door: '#3f3026',
    label: { ru: 'Дом Чипса', en: 'Chips’ house' }, spot: 'chipsDoor',
  });

  // ── park ──────────────────────────────────────────────────────────────
  const parkX = CX + 74;
  const parkZ = 96;
  plate(78, 62, grassMat, parkX, 0.02, parkZ);
  // paths
  plate(6, 58, toon('#d8cfbc'), parkX, 0.03, parkZ);
  plate(70, 6, toon('#d8cfbc'), parkX, 0.03, parkZ);
  // fountain
  const basin = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.6, 0.9, 28), toon('#c8c2b4'));
  basin.position.set(parkX, 0.45, parkZ);
  basin.receiveShadow = true;
  add(basin);
  const water = new THREE.Mesh(
    new THREE.CircleGeometry(6.6, 26),
    new THREE.MeshStandardMaterial({ color: '#7fc3d8', roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.85 }),
  );
  water.rotation.x = -Math.PI / 2;
  water.position.set(parkX, 0.88, parkZ);
  add(water);
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.5, 2.2, 16), toon('#d6d0c2'));
  pedestal.position.set(parkX, 2.1, parkZ);
  add(pedestal);
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 1.2, 0.5, 22), toon('#d6d0c2'));
  bowl.position.set(parkX, 3.3, parkZ);
  add(bowl);
  landmarks['cityFountain'] = basin;
  colliders.push({ kind: 'circle', x: parkX, z: parkZ, r: 7.8, h: 3.6 });
  spots['parkFountain'] = {
    id: 'parkFountain',
    pos: new THREE.Vector3(parkX, 0, parkZ + 8.6),
    label: { ru: 'Фонтан в парке', en: 'Park fountain' },
    radius: 2.4,
  };

  // benches + trees around the park
  const bench = (x: number, z: number, ry: number) => {
    const g = new THREE.Group();
    const wood = toon('#b5854e');
    const metal = toon('#4a4f57');
    const seat = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.12, 0.6), wood);
    seat.position.y = 0.48;
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.5, 0.1), wood);
    back.position.set(0, 0.76, -0.26);
    g.add(seat, back);
    for (const dx of [-0.85, 0.85]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.48, 0.5), metal);
      leg.position.set(dx, 0.24, 0);
      g.add(leg);
    }
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    g.traverse((o) => { o.castShadow = true; });
    add(g);
    colliders.push({ kind: 'circle', x, z, r: 1.1, h: 0.95 });
  };
  for (const [x, z, ry] of [
    [parkX - 12, parkZ + 12, 0.4], [parkX + 12, parkZ + 12, -0.4],
    [parkX - 12, parkZ - 12, 2.6], [parkX + 12, parkZ - 12, -2.6],
    [CX + 24, 108, Math.PI / 2],
  ] as [number, number, number][]) bench(x, z, ry);

  const cityTree = (x: number, z: number, s = 1) => {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * s, 0.26 * s, 3.2 * s, 8), toon('#6b4b34'));
    trunk.position.set(x, 1.6 * s, z);
    trunk.castShadow = true;
    add(trunk);
    for (let i = 0; i < 3; i++) {
      const blob = new THREE.Mesh(new THREE.SphereGeometry((1.5 - i * 0.18) * s, 12, 10), toon(i % 2 ? '#6fa35e' : '#7cb268'));
      blob.position.set(x + Math.cos(i * 2.1) * 0.5 * s, (3.4 + i * 0.75) * s, z + Math.sin(i * 2.1) * 0.5 * s);
      blob.castShadow = true;
      add(blob);
    }
    colliders.push({ kind: 'circle', x, z, r: 0.5 * s, h: 5.4 * s });
  };
  for (const [x, z, s] of [
    [parkX - 26, parkZ - 20, 1.05], [parkX + 26, parkZ - 20, 0.95], [parkX - 26, parkZ + 20, 1.0],
    [parkX + 26, parkZ + 20, 0.9], [parkX, parkZ - 26, 1.1], [CX + 20, 120, 1.0],
    [CX - 60, 100, 0.95], [CX - 60, 130, 1.05],
  ] as [number, number, number][]) cityTree(x, z, s);

  // ── street furniture ──────────────────────────────────────────────────
  const lamp = (x: number, z: number) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 5.4, 8), toon('#3d4653'));
    pole.position.set(x, 2.7, z);
    pole.castShadow = true;
    add(pole);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffe8b0' }));
    head.position.set(x, 5.4, z);
    add(head);
    const glow = new THREE.PointLight(0xffe0a0, 0.6, 9, 2);
    glow.position.set(x, 5.2, z);
    add(glow);
    colliders.push({ kind: 'circle', x, z, r: 0.35, h: 5.4 });
  };
  for (let i = -3; i <= 3; i++) {
    lamp(CX - 11, i * 26);
    lamp(CX + 11, i * 26 + 13);
  }

  const trafficLight = (x: number, z: number, ry: number) => {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 4.2, 8), toon('#37404b'));
    pole.position.y = 2.1;
    g.add(pole);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.9, 0.3), toon('#22282f'));
    head.position.set(0, 4.3, 0);
    g.add(head);
    const colors = ['#e2574c', '#f2c94c', '#5fbf7a'];
    colors.forEach((c, i) => {
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.09, 10), new THREE.MeshBasicMaterial({ color: i === 2 ? c : '#3a3f45' }));
      dot.position.set(0, 4.6 - i * 0.26, 0.16);
      g.add(dot);
    });
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    add(g);
    colliders.push({ kind: 'circle', x, z, r: 0.3, h: 4.3 });
  };
  trafficLight(CX - 10.4, 13, 0);
  trafficLight(CX + 10.4, -13, Math.PI);
  trafficLight(CX - 10.4, -87, 0);

  const car = (x: number, z: number, ry: number, color: string) => {
    const g = new THREE.Group();
    const bodyM = toon(color);
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.72, 4.3), bodyM);
    body.position.y = 0.62;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.66, 2.2), toon('#2b3038'));
    cabin.position.set(0, 1.2, -0.15);
    const glassM = new THREE.MeshStandardMaterial({ color: '#a8c8dc', roughness: 0.2, metalness: 0.3 });
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 0.06), glassM);
    windshield.position.set(0, 1.24, 0.95);
    windshield.rotation.x = -0.25;
    g.add(body, cabin, windshield);
    for (const [dx, dz] of [[-0.92, 1.42], [0.92, 1.42], [-0.92, -1.42], [0.92, -1.42]] as [number, number][]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 12), toon('#1c1f24'));
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(dx, 0.34, dz);
      g.add(wheel);
    }
    for (const dx of [-0.6, 0.6]) {
      const light = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.16, 0.06), new THREE.MeshBasicMaterial({ color: '#ffeec2' }));
      light.position.set(dx, 0.72, 2.16);
      g.add(light);
    }
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    g.traverse((o) => { o.castShadow = true; });
    add(g);
    colliders.push({ kind: 'circle', x, z, r: 2.4, h: 1.7 });
  };
  car(CX - 5.6, 40, 0, '#c85a4e');
  car(CX - 5.6, 62, 0, '#4a6fa8');
  car(CX + 5.6, -46, Math.PI, '#e6dfd0');
  car(CX + 5.6, -70, Math.PI, '#5c8a6a');
  car(CX - 5.6, -128, 0, '#d8a13c');

  // bus stop + school bus
  const busX = CX - 12.6;
  const busZ = 74;
  const shelter = new THREE.Group();
  const roofM = toon('#3b4655');
  const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.14, 6.2), roofM);
  roofSlab.position.y = 2.5;
  shelter.add(roofSlab);
  for (const dz of [-3, 3]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.5, 0.12), roofM);
    post.position.set(-0.7, 1.25, dz);
    shelter.add(post);
  }
  const backGlass = new THREE.Mesh(new THREE.PlaneGeometry(6.1, 2.1), new THREE.MeshStandardMaterial({ color: '#b8d4e4', transparent: true, opacity: 0.35, roughness: 0.2 }));
  backGlass.rotation.y = Math.PI / 2;
  backGlass.position.set(-0.75, 1.3, 0);
  shelter.add(backGlass);
  const benchSlab = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 4.6), toon('#b5854e'));
  benchSlab.position.set(-0.55, 0.5, 0);
  shelter.add(benchSlab);
  shelter.position.set(busX, 0, busZ);
  add(shelter);
  const stopSign = new THREE.Mesh(
    new THREE.PlaneGeometry(1.1, 1.5),
    new THREE.MeshBasicMaterial({ map: signTex('BUS', '#1d4f8a', '#ffffff') }),
  );
  stopSign.position.set(busX + 0.9, 2.4, busZ + 3.6);
  add(stopSign);

  const bus = new THREE.Group();
  const busBody = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.5, 9.6), toon('#f2c94c'));
  busBody.position.y = 1.6;
  const busGlass = new THREE.Mesh(new THREE.BoxGeometry(2.62, 0.9, 8.4), new THREE.MeshStandardMaterial({ color: '#3d4b5c', roughness: 0.25 }));
  busGlass.position.y = 2.2;
  bus.add(busBody, busGlass);
  for (const [dx, dz] of [[-1.3, 3.2], [1.3, 3.2], [-1.3, -3.2], [1.3, -3.2]] as [number, number][]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.3, 12), toon('#1c1f24'));
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(dx, 0.52, dz);
    bus.add(wheel);
  }
  bus.position.set(CX - 6.4, 0, 108);
  bus.traverse((o) => { o.castShadow = true; });
  add(bus);
  colliders.push({ kind: 'box', x1: CX - 7.9, z1: 103, x2: CX - 4.9, z2: 113, h: 3.2 });

  spots['busStop'] = {
    id: 'busStop',
    pos: new THREE.Vector3(CX - 12.6, 0, busZ + 4.6),
    label: { ru: 'Автобус до школы', en: 'Bus to school' },
    radius: 2.4,
  };

  // vending machines, bins, hydrant, billboards
  const vending = (x: number, z: number, ry: number, color: string) => {
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.0, 0.8), toon(color));
    body.position.set(x, 1.0, z);
    body.rotation.y = ry;
    add(body);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.5), new THREE.MeshBasicMaterial({ map: facade(color, '#ffffff', 2, 3) }));
    face.position.set(x + Math.sin(ry) * 0.42, 1.05, z + Math.cos(ry) * 0.42);
    face.rotation.y = ry;
    add(face);
    colliders.push({ kind: 'box', x1: x - 0.7, z1: z - 0.7, x2: x + 0.7, z2: z + 0.7, h: 2.0 });
  };
  vending(CX - 13.4, -18, Math.PI / 2, '#d9544e');
  vending(CX - 13.4, -20.2, Math.PI / 2, '#3f7fd0');
  vending(CX + 13.4, 6, -Math.PI / 2, '#e6c34a');

  const bin = (x: number, z: number) => {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.9, 12), toon('#4a6b52'));
    body.position.set(x, 0.45, z);
    add(body);
    colliders.push({ kind: 'circle', x, z, r: 0.4, h: 0.95 });
  };
  for (const [x, z] of [[CX - 12.6, -30], [CX + 12.6, -12], [CX - 12.6, 30], [parkX + 8, parkZ + 22]] as [number, number][]) bin(x, z);

  const hydrant = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.75, 10), toon('#c8483c'));
  hydrant.position.set(CX + 12.2, 0.38, 44);
  add(hydrant);

  for (const [x, z, ry] of [[CX - 26, -18, Math.PI / 2], [CX + 26, 40, -Math.PI / 2]] as [number, number, number][]) {
    for (const dy of [0, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.4, 0.14), toon('#3a4048'));
      post.position.set(x + (dy ? 2.6 : -2.6) * Math.cos(ry), 1.7, z - (dy ? 2.6 : -2.6) * Math.sin(ry));
      add(post);
    }
    const board = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 2.6),
      new THREE.MeshBasicMaterial({ map: signTex('ПАРХУАН', '#20364a', '#ffe28a'), side: THREE.DoubleSide }),
    );
    board.position.set(x, 3.6, z);
    board.rotation.y = ry;
    add(board);
  }

  // ── interiors ─────────────────────────────────────────────────────────
  buildRoom(world, {
    id: 'cafe', at: ROOMS.cafe, floor: '#8a6a4e', wall: '#e8dccb', ceiling: '#f6f1e6',
    exitLabel: { ru: 'Выйти на улицу', en: 'Back to the street' },
    props: (room, ox, oz) => {
      const counter = new THREE.Mesh(new THREE.BoxGeometry(9, 1.1, 1.2), toon('#7a5638'));
      counter.position.set(ox - 1.5, 0.55, oz - 2.4);
      room.add(counter);
      const top = new THREE.Mesh(new THREE.BoxGeometry(9.3, 0.12, 1.4), toon('#d8cbb6'));
      top.position.set(ox - 1.5, 1.15, oz - 2.4);
      room.add(top);
      // espresso machine + cups
      const machine = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.8, 0.7), toon('#4a4f57'));
      machine.position.set(ox - 3.4, 1.6, oz - 2.6);
      room.add(machine);
      for (let i = 0; i < 6; i++) {
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.1, 8), toon('#fbf7ee'));
        cup.position.set(ox - 1 + i * 0.35, 1.26, oz - 2.2);
        room.add(cup);
      }
      // chalkboard menu
      const board = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.7), new THREE.MeshBasicMaterial({ map: signTex('КОФЕ · ЧАЙ · КРУАССАН', '#21302c', '#e6f0e2') }));
      board.position.set(ox + 1.2, 2.3, oz - 4.9);
      room.add(board);
      // tables
      for (const [dx, dz] of [[-4, 1.6], [0.4, 2.4], [4.4, 1.2]] as [number, number][]) {
        const table = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.08, 16), toon('#c9b79a'));
        table.position.set(ox + dx, 0.78, oz + dz);
        room.add(table);
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.78, 8), toon('#4a4f57'));
        leg.position.set(ox + dx, 0.39, oz + dz);
        room.add(leg);
        for (const [cx, cz] of [[-0.8, 0], [0.8, 0]] as [number, number][]) {
          const chair = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.5), toon('#8a6a4e'));
          chair.position.set(ox + dx + cx, 0.46, oz + dz + cz);
          room.add(chair);
          const back = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.06), toon('#8a6a4e'));
          back.position.set(ox + dx + cx, 0.7, oz + dz + cz - 0.22);
          room.add(back);
        }
      }
      // plant
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.26, 0.5, 10), toon('#b0613f'));
      pot.position.set(ox + 6.2, 0.25, oz - 4.2);
      room.add(pot);
      for (let i = 0; i < 4; i++) {
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), toon('#5f9351'));
        leaf.position.set(ox + 6.2 + Math.cos(i * 1.6) * 0.24, 0.75 + i * 0.18, oz - 4.2 + Math.sin(i * 1.6) * 0.24);
        room.add(leaf);
      }
    },
  });

  buildRoom(world, {
    id: 'store', at: ROOMS.store, floor: '#cfd4cd', wall: '#eef1ea', ceiling: '#f8f8f2',
    exitLabel: { ru: 'Выйти из магазина', en: 'Leave the store' },
    props: (room, ox, oz) => {
      for (let r = 0; r < 3; r++) {
        for (let s = 0; s < 4; s++) {
          const shelf = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.7, 0.6), toon('#cfd8dd'));
          shelf.position.set(ox - 5 + s * 3.2, 0.85, oz - 3 + r * 2.4);
          room.add(shelf);
          for (let i = 0; i < 4; i++) {
            const goods = new THREE.Mesh(
              new THREE.BoxGeometry(0.4, 0.3, 0.4),
              toon(['#e6a23c', '#d95b5b', '#5b9bd5', '#7fb069'][(i + s + r) % 4]),
            );
            goods.position.set(ox - 5.8 + s * 3.2 + i * 0.55, 0.95 + (i % 2) * 0.45, oz - 3 + r * 2.4 + 0.12);
            room.add(goods);
          }
        }
      }
      const counter = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.05, 1.1), toon('#5f6b72'));
      counter.position.set(ox + 4.6, 0.52, oz + 3.4);
      room.add(counter);
      const till = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.4, 0.5), toon('#2f343a'));
      till.position.set(ox + 4.6, 1.25, oz + 3.4);
      room.add(till);
      const fridge = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.3, 0.9), toon('#e6eef2'));
      fridge.position.set(ox - 6.4, 1.15, oz + 4.2);
      room.add(fridge);
      const fridgeGlass = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.9), new THREE.MeshStandardMaterial({ color: '#b8dce8', transparent: true, opacity: 0.5, roughness: 0.15 }));
      fridgeGlass.position.set(ox - 6.4, 1.25, oz + 3.74);
      room.add(fridgeGlass);
    },
  });

  buildRoom(world, {
    id: 'gym', at: ROOMS.gym, floor: '#c08a4e', wall: '#dfe4ea', ceiling: '#f0f2f5',
    exitLabel: { ru: 'Выйти из зала', en: 'Leave the gym' },
    props: (room, ox, oz) => {
      // court markings
      const lines = new THREE.Mesh(new THREE.PlaneGeometry(11, 8), toon('#d8a45e'));
      lines.rotation.x = -Math.PI / 2;
      lines.position.set(ox, 0.012, oz);
      room.add(lines);
      for (const dz of [-4.2, 4.2]) {
        const line = new THREE.Mesh(new THREE.BoxGeometry(12, 0.02, 0.1), toon('#f4f1ea'));
        line.position.set(ox, 0.02, oz + dz);
        room.add(line);
      }
      const circle = new THREE.Mesh(new THREE.RingGeometry(1.4, 1.5, 24), toon('#f4f1ea'));
      circle.rotation.x = -Math.PI / 2;
      circle.position.set(ox, 0.02, oz);
      room.add(circle);
      // hoop
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 3.1, 10), toon('#3f4652'));
      pole.position.set(ox, 1.55, oz - 5.6);
      room.add(pole);
      const board = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.1, 0.08), new THREE.MeshStandardMaterial({ color: '#f4f1ea', roughness: 0.4 }));
      board.position.set(ox, 3.2, oz - 5.4);
      room.add(board);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.045, 8, 18), new THREE.MeshStandardMaterial({ color: '#e2703a', metalness: 0.4, roughness: 0.4 }));
      rim.rotation.x = Math.PI / 2;
      rim.position.set(ox, 2.72, oz - 4.85);
      room.add(rim);
      const net = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.22, 0.45, 12, 1, true), new THREE.MeshBasicMaterial({ map: toonGradient(2), color: '#f4f1ea', transparent: true, opacity: 0.6, side: THREE.DoubleSide }));
      net.position.set(ox, 2.48, oz - 4.85);
      room.add(net);
      // bench with balls
      const bench = new THREE.Mesh(new THREE.BoxGeometry(5, 0.16, 0.7), toon('#8a6a4e'));
      bench.position.set(ox + 4.2, 0.5, oz + 4.4);
      room.add(bench);
      for (const dx of [-2.1, 2.1]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.5, 0.6), toon('#4a4f57'));
        leg.position.set(ox + 4.2 + dx, 0.25, oz + 4.4);
        room.add(leg);
      }
      for (let i = 0; i < 3; i++) {
        const ball = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), new THREE.MeshStandardMaterial({ color: '#d9762f', roughness: 0.7 }));
        ball.position.set(ox + 3.2 + i * 0.7, 0.82, oz + 4.4);
        room.add(ball);
      }
    },
  });

  buildRoom(world, {
    id: 'news', at: ROOMS.news, floor: '#7a6a58', wall: '#e6dfd2', ceiling: '#f4efe4',
    exitLabel: { ru: 'Выйти из редакции', en: 'Leave the newsroom' },
    props: (room, ox, oz) => {
      // long editorial desk with typewriters and papers
      const desk = new THREE.Mesh(new THREE.BoxGeometry(10, 0.12, 2.2), toon('#6b5136'));
      desk.position.set(ox, 0.78, oz - 1.6);
      room.add(desk);
      for (const dx of [-4.4, 4.4]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.78, 2), toon('#4a3a28'));
        leg.position.set(ox + dx, 0.39, oz - 1.6);
        room.add(leg);
      }
      for (let i = 0; i < 4; i++) {
        const machine = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.35, 0.55), toon('#3b3f49'));
        machine.position.set(ox - 3.6 + i * 2.4, 1.0, oz - 1.7);
        room.add(machine);
        const paper = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.02, 0.5), toon('#fbf7ee'));
        paper.position.set(ox - 3.6 + i * 2.4, 0.86, oz - 1.2);
        room.add(paper);
      }
      // cork board with clippings
      const board = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.4, 0.08), toon('#b0895c'));
      board.position.set(ox, 2.1, oz - 4.9);
      room.add(board);
      for (let i = 0; i < 9; i++) {
        const clip = new THREE.Mesh(
          new THREE.PlaneGeometry(0.7, 0.9),
          new THREE.MeshBasicMaterial({ color: ['#fbf7ee', '#e8dfc8', '#f2efe4'][i % 3] }),
        );
        clip.position.set(ox - 2 + (i % 3) * 1.4, 2.4 - Math.floor(i / 3) * 0.95, oz - 4.84);
        room.add(clip);
      }
      // shelves with archives
      for (let r = 0; r < 2; r++) {
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.4, 0.6), toon('#7d5f3f'));
        shelf.position.set(ox + 5.4, 1.2, oz - 2 + r * 3);
        room.add(shelf);
        for (let i = 0; i < 6; i++) {
          const bk = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.5, 0.4), toon(['#c85a4e', '#4a6fa8', '#c9a05a'][i % 3]));
          bk.position.set(ox + 4.2 + i * 0.4, 0.6 + (i % 3) * 0.62, oz - 2 + r * 3);
          room.add(bk);
        }
      }
    },
  });

  buildRoom(world, {
    id: 'kai', at: ROOMS.kai, floor: '#a9793f', wall: '#e8e2d6', ceiling: '#f6f2ea',
    exitLabel: { ru: 'Выйти из дома Кая', en: 'Leave Kai’s house' },
    props: (room, ox, oz) => {
      // bed
      const bed = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.5, 4.2), toon('#d8d2e6'));
      bed.position.set(ox + 4.4, 0.5, oz - 1.4);
      room.add(bed);
      const pillow = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.28, 0.9), toon('#fbf7ee'));
      pillow.position.set(ox + 4.4, 0.86, oz - 3.1);
      room.add(pillow);
      const blanket = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.16, 2.6), toon('#7fa8c8'));
      blanket.position.set(ox + 4.4, 0.78, oz - 0.6);
      room.add(blanket);
      // desk with camera gear + prints
      const desk = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.12, 1.7), toon('#6b5136'));
      desk.position.set(ox - 3.6, 0.76, oz - 3.2);
      room.add(desk);
      for (const dx of [-1.6, 1.6]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.76, 1.5), toon('#4a3a28'));
        leg.position.set(ox - 3.6 + dx, 0.38, oz - 3.2);
        room.add(leg);
      }
      const laptop = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.75), toon('#3b3f49'));
      laptop.position.set(ox - 3.6, 0.85, oz - 3.2);
      room.add(laptop);
      const screen = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.7, 0.05), new THREE.MeshBasicMaterial({ color: '#5a6b7c' }));
      screen.position.set(ox - 3.6, 1.18, oz - 3.55);
      screen.rotation.x = -0.25;
      room.add(screen);
      // photo wall
      for (let i = 0; i < 8; i++) {
        const print = new THREE.Mesh(
          new THREE.PlaneGeometry(0.62, 0.8),
          new THREE.MeshBasicMaterial({ color: ['#fbf7ee', '#e8dfc8', '#dfe6ee'][i % 3] }),
        );
        print.position.set(ox + 1.4 - (i % 4) * 0.9, 2.6 - Math.floor(i / 4) * 1.0, oz - 4.92);
        room.add(print);
      }
      // camera on a tripod
      const tripodMat = toon('#2f343a');
      for (let i = 0; i < 3; i++) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 6), tripodMat);
        leg.position.set(ox - 6, 0.75, oz + 0.6 + (i - 1) * 0.35);
        leg.rotation.z = (i - 1) * 0.22;
        room.add(leg);
      }
      const camBody = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, 0.2), tripodMat);
      camBody.position.set(ox - 6, 1.56, oz + 0.6);
      room.add(camBody);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.2, 12), toon('#1f2328'));
      lens.rotation.x = Math.PI / 2;
      lens.position.set(ox - 6, 1.56, oz + 0.74);
      room.add(lens);
    },
  });

  buildRoom(world, {
    id: 'chips', at: ROOMS.chips, floor: '#8a6a4e', wall: '#f0e6d6', ceiling: '#f8f2e6',
    exitLabel: { ru: 'Выйти из дома Чипса', en: 'Leave Chips’ house' },
    props: (room, ox, oz) => {
      // sofa + tv
      const sofa = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.7, 1.6), toon('#5f7a6a'));
      sofa.position.set(ox - 2.6, 0.55, oz + 3.2);
      room.add(sofa);
      const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.8, 0.4), toon('#54705f'));
      sofaBack.position.set(ox - 2.6, 1.0, oz + 3.9);
      room.add(sofaBack);
      for (const dx of [-1.4, 1.4]) {
        const cushion = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.2, 1.3), toon('#7a9382'));
        cushion.position.set(ox - 2.6 + dx, 0.95, oz + 3.1);
        room.add(cushion);
      }
      const tv = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.5, 0.12), toon('#1f2328'));
      tv.position.set(ox - 2.6, 1.7, oz - 1.2);
      room.add(tv);
      const tvScreen = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.2), new THREE.MeshBasicMaterial({ color: '#5f8fa8' }));
      tvScreen.position.set(ox - 2.6, 1.7, oz - 1.13);
      room.add(tvScreen);
      const console1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.12, 0.5), toon('#3b3f49'));
      console1.position.set(ox - 2.6, 0.5, oz - 0.9);
      room.add(console1);
      // dining table with homework
      const table = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.1, 1.6), toon('#c9a06a'));
      table.position.set(ox + 4, 0.76, oz + 1.6);
      room.add(table);
      for (const [dx, dz] of [[-1, 0.6], [1, 0.6], [-1, -0.6], [1, -0.6]] as [number, number][]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.76, 0.1), toon('#8a6a4e'));
        leg.position.set(ox + 4 + dx, 0.38, oz + 1.6 + dz);
        room.add(leg);
      }
      for (let i = 0; i < 3; i++) {
        const notes = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.02, 0.42), toon('#fbf7ee'));
        notes.position.set(ox + 3.4 + i * 0.5, 0.82, oz + 1.5 + (i % 2) * 0.2);
        notes.rotation.y = i * 0.3;
        room.add(notes);
      }
      // candy jar (Bon)
      const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.5, 12), new THREE.MeshStandardMaterial({ color: '#cfe6ea', transparent: true, opacity: 0.65 }));
      jar.position.set(ox + 5.4, 1.05, oz + 1.6);
      room.add(jar);
      for (let i = 0; i < 5; i++) {
        const candy = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), toon(['#e6a2b8', '#f2d060', '#8fd3d6'][i % 3]));
        candy.position.set(ox + 5.4 + Math.cos(i * 1.7) * 0.08, 0.92 + i * 0.07, oz + 1.6 + Math.sin(i * 1.7) * 0.08);
        room.add(candy);
      }
      // sneakers by the door
      for (const dx of [-0.4, 0.4]) {
        const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.18, 0.7), toon('#f2f2ee'));
        shoe.position.set(ox + 1 + dx, 0.09, oz + 4.6);
        shoe.rotation.y = dx * 0.3;
        room.add(shoe);
      }
    },
  });

  // ── city exit spots ───────────────────────────────────────────────────
  spots['cityBack'] = {
    id: 'cityBack',
    pos: new THREE.Vector3(CX, 0, 130),
    label: { ru: 'Вернуться к школе', en: 'Back to school' },
    radius: 2.6,
  };
  spots['cityCenter'] = {
    id: 'cityCenter',
    pos: new THREE.Vector3(CX, 0, 0),
    label: { ru: 'Перекрёсток Пархуана', en: 'Pahruan crossing' },
    radius: 2.0,
  };

  landmarks['city'] = root;
}

/** One walk-in interior: floor, four walls with a door gap, ceiling, lights. */
function buildRoom(
  world: World,
  spec: {
    id: string;
    at: THREE.Vector3;
    floor: string;
    wall: string;
    ceiling: string;
    exitLabel: { ru: string; en: string };
    props?: (room: THREE.Group, ox: number, oz: number) => void;
  },
): void {
  const ox = spec.at.x;
  const oz = spec.at.z;
  const W = 16;
  const D = 12;
  const H = 3.4;
  const room = new THREE.Group();

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D, 8, 6), toon(spec.floor));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  room.add(floor);

  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, D, 8, 6), toon(spec.ceiling));
  ceil.rotation.x = Math.PI / 2;
  ceil.position.y = H;
  room.add(ceil);

  const wallM = toon(spec.wall, { side: THREE.DoubleSide });
  const walls: [number, number, number, number, number][] = [
    [0, H / 2, -D / 2, W, H],        // back
    [-W / 2, H / 2, 0, D, H],        // left
    [W / 2, H / 2, 0, D, H],         // right
  ];
  for (const [x, y, z, w, h] of walls) {
    const geo = new THREE.BoxGeometry(z === 0 ? 0.2 : w, h, z === 0 ? w : 0.2);
    const m = new THREE.Mesh(geo, wallM);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    room.add(m);
  }
  // front wall split around the door
  for (const [x, w] of [[-5.5, 5], [5.5, 5]] as [number, number][]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, H, 0.2), wallM);
    m.position.set(x, H / 2, D / 2);
    room.add(m);
  }
  const header = new THREE.Mesh(new THREE.BoxGeometry(6, H - 2.3, 0.2), wallM);
  header.position.set(0, H - (H - 2.3) / 2, D / 2);
  room.add(header);
  // door frame
  const frameMat = toon('#3b3f49');
  for (const dx of [-3, 3]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.4, 0.3), frameMat);
    post.position.set(dx, 1.2, D / 2);
    room.add(post);
  }
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.18, 0.3), frameMat);
  lintel.position.set(0, 2.36, D / 2);
  room.add(lintel);

  // ceiling lights
  for (const dx of [-3.5, 3.5]) {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 0.9), new THREE.MeshBasicMaterial({ color: '#fff4d8' }));
    lamp.position.set(dx, H - 0.08, 0);
    room.add(lamp);
    const light = new THREE.PointLight(0xffeccc, 1.1, 13, 2);
    light.position.set(dx, H - 0.5, 0);
    room.add(light);
  }

  const wallH = H;
  world.colliders.push(
    { kind: 'box', x1: ox - W / 2, z1: oz - D / 2 - 0.2, x2: ox + W / 2, z2: oz - D / 2 + 0.2, h: wallH },
    { kind: 'box', x1: ox - W / 2 - 0.2, z1: oz - D / 2, x2: ox - W / 2 + 0.2, z2: oz + D / 2, h: wallH },
    { kind: 'box', x1: ox + W / 2 - 0.2, z1: oz - D / 2, x2: ox + W / 2 + 0.2, z2: oz + D / 2, h: wallH },
    { kind: 'box', x1: ox - W / 2, z1: oz + D / 2 - 0.2, x2: ox - 3, z2: oz + D / 2 + 0.2, h: wallH },
    { kind: 'box', x1: ox + 3, z1: oz + D / 2 - 0.2, x2: ox + W / 2, z2: oz + D / 2 + 0.2, h: wallH },
  );

  room.position.set(ox, 0, oz);
  spec.props?.(room, 0, 0);
  world.root.add(room);

  // the door is the way out — come back out onto the street in front of the shop
  world.spots[`${spec.id}Exit`] = {
    id: `${spec.id}Exit`,
    pos: new THREE.Vector3(ox, 0, oz + D / 2 - 0.9),
    label: spec.exitLabel,
    radius: 2.2,
  };
}
