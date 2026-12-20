import * as THREE from 'three';
import * as T from './textures';
import { toonGradient } from './textures';
import type { LString } from '../core/i18n';
import { buildCity, CITY_SPAWN } from './city';
import { batchStatic, type BatchStats } from './batch';

export type Collider =
  | { kind: 'box'; x1: number; z1: number; x2: number; z2: number; h?: number }
  | { kind: 'circle'; x: number; z: number; r: number; h?: number };

export interface WorldSpot {
  id: string;
  pos: THREE.Vector3;
  label: LString;
  radius: number;
}

export type Mood = 'day' | 'sunset';

const gradTex = () => toonGradient(3);

function toon(color: string | number, opts: Partial<THREE.MeshToonMaterialParameters> = {}) {
  return new THREE.MeshToonMaterial({ color: new THREE.Color(color), gradientMap: gradTex(), ...opts });
}
function std(color: string | number, rough = 0.92, metal = 0) {
  return new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness: rough, metalness: metal });
}

export class World {
  root = new THREE.Group();
  colliders: Collider[] = [];
  landmarks: Record<string, THREE.Object3D> = {};
  spots: Record<string, WorldSpot> = {};
  petals!: THREE.Points;
  skyMat!: THREE.ShaderMaterial;
  sun!: THREE.DirectionalLight;
  hemi!: THREE.HemisphereLight;
  private clouds: THREE.Sprite[] = [];
  private petalData: { seed: number; speed: number; radius: number; height: number; center: THREE.Vector3; phase: number }[] = [];
  private petalGeo!: THREE.BufferGeometry;
  private lampMats: THREE.MeshStandardMaterial[] = [];
  private time = 0;
  private mood: Mood = 'day';
  /** Направление на солнце — задаётся настроением, тень ходит за игроком. */
  private sunDir = new THREE.Vector3(-28, 46, 34).normalize();
  private hallLights: THREE.PointLight[] = [];
  spawn = new THREE.Vector3(0, 0, 24);
  citySpawn = new THREE.Vector3(700, 0, 96);
  courtCenter = new THREE.Vector3(13, 0, 8);
  hoops: { rim: THREE.Vector3; board: THREE.Object3D; dir: number }[] = [];
  rooftopY = 13;
  scene: THREE.Scene | null = null;

  constructor(private quality: 'low' | 'high' | 'ultra' = 'high') {
    this.buildSky();
    this.buildLights();
    this.buildGround();
    this.buildSchool();
    this.buildHall();
    this.buildStudio();
    this.buildRoof();
    this.buildCourt();
    this.buildFence();
    this.buildTrees();
    this.buildProps();
    buildCity(this);
    this.spots['cityGate'] = {
      id: 'cityGate',
      pos: new THREE.Vector3(0, 0, 30.6),
      label: { ru: 'Выйти в город', en: 'Walk into the city' },
      radius: 2.6,
    };
    this.citySpawn = CITY_SPAWN.clone();
    this.buildPetals();
    this.setMood('day');
    // Последним шагом — слить статику по материалам. Делается именно здесь:
    // до этого момента всё ещё двигают и настраивают по мешам.
    this.batch = batchStatic(this.root);
    this.optimizeLights(8);
  }

  /**
   * Пул точечных источников.
   *
   * Уровень расставлял 29 point-light'ов (фонари на улице, лампы в холле и
   * комнатах). В forward-рендере три.js это цикл на каждый пиксель каждого
   * материала — на телефоне дороже всей геометрии уровня. Пул из восьми ламп,
   * которые каждый кадр переезжают к ближайшим фонарям, даёт ту же картинку
   * рядом с игроком и постоянное число источников в шейдере (без пересборки
   * программ при въезде в новый квартал).
   */
  private optimizeLights(max: number) {
    const found: THREE.PointLight[] = [];
    this.root.traverse((o) => {
      if ((o as unknown as { isPointLight?: boolean }).isPointLight) found.push(o as THREE.PointLight);
    });
    if (found.length <= max) return;
    this.root.updateMatrixWorld(true);
    for (const l of found) {
      this.lightAnchors.push({ pos: l.getWorldPosition(new THREE.Vector3()), light: l });
      l.removeFromParent();
    }
    for (let i = 0; i < max; i++) {
      const p = new THREE.PointLight(0xffffff, 0, 1, 2);
      p.castShadow = false;
      this.lightPool.push(p);
      this.root.add(p);
    }
    this.updateLights(new THREE.Vector3(0, 1.7, 24));
  }

  /** Расставить пул по ближайшим фонарям. Вызывается каждый кадр. */
  private updateLights(at: THREE.Vector3) {
    if (!this.lightPool.length) return;
    const near = this.lightAnchors
      .map((a) => ({ a, d: a.pos.distanceToSquared(at) }))
      .sort((x, y) => x.d - y.d)
      .slice(0, this.lightPool.length);
    for (let i = 0; i < this.lightPool.length; i++) {
      const p = this.lightPool[i];
      const hit = near[i];
      if (!hit) { p.intensity = 0; continue; }
      p.position.copy(hit.a.pos);
      p.color.copy(hit.a.light.color);
      p.intensity = hit.a.light.intensity;
      p.distance = hit.a.light.distance;
    }
  }

  /** Источники, пережившие пул (для аудита): сколько ламп и сколько в кадре. */
  get lightStats() {
    return { anchors: this.lightAnchors.length, pool: this.lightPool.length };
  }

  /** Результат статической батчировки (для проб и аудита). */
  batch!: BatchStats;
  /** Сколько точечных источников света было до переезда на пул. */
  lightAnchors: { pos: THREE.Vector3; light: THREE.PointLight }[] = [];
  private lightPool: THREE.PointLight[] = [];

  // ── helpers ────────────────────────────────────────────
  private addColliderBox(x1: number, z1: number, x2: number, z2: number) {
    this.colliders.push({ kind: 'box', x1: Math.min(x1, x2), z1: Math.min(z1, z2), x2: Math.max(x1, x2), z2: Math.max(z1, z2) });
  }
  private addColliderCircle(x: number, z: number, r: number) {
    this.colliders.push({ kind: 'circle', x, z, r });
  }

  private mesh(geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = this.quality !== 'low';
    m.receiveShadow = true;
    return m;
  }

  private boxMesh(w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number, ry = 0) {
    const m = this.mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
    m.rotation.y = ry;
    return m;
  }

  // ── sky ────────────────────────────────────────────────
  private buildSky() {
    const geo = new THREE.SphereGeometry(300, 32, 20);
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        top: { value: new THREE.Color('#3f7fd0') },
        bottom: { value: new THREE.Color('#d8ecff') },
        sunDir: { value: new THREE.Vector3(0.4, 0.55, 0.3).normalize() },
        sunColor: { value: new THREE.Color('#fff3d0') },
      },
      vertexShader: `varying vec3 vPos;
        void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform vec3 top; uniform vec3 bottom; uniform vec3 sunDir; uniform vec3 sunColor;
        varying vec3 vPos;
        void main(){
          vec3 dir = normalize(vPos);
          float h = clamp(dir.y*0.5+0.5, 0.0, 1.0);
          vec3 col = mix(bottom, top, pow(h, 0.75));
          float d = max(dot(dir, normalize(sunDir)), 0.0);
          col += sunColor * pow(d, 280.0) * 2.2;
          col += sunColor * pow(d, 9.0) * 0.22;
          col = mix(col, bottom*1.04, smoothstep(0.2, 0.0, abs(dir.y))*0.55);
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
    const sky = new THREE.Mesh(geo, this.skyMat);
    sky.renderOrder = -10;
    this.root.add(sky);
    this.landmarks['sky'] = sky;

    // soft clouds
    const c = document.createElement('canvas');
    c.width = 256; c.height = 128;
    const ctx = c.getContext('2d')!;
    const grd = ctx.createRadialGradient(128, 64, 8, 128, 64, 120);
    grd.addColorStop(0, 'rgba(255,255,255,0.95)');
    grd.addColorStop(0.4, 'rgba(255,255,255,0.55)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grd;
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.ellipse(50 + Math.random() * 156, 55 + Math.random() * 40, 40 + Math.random() * 46, 22 + Math.random() * 22, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    for (let i = 0; i < 9; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.55, depthWrite: false, fog: false }));
      const a = (i / 9) * Math.PI * 2 + Math.random();
      const r = 120 + Math.random() * 90;
      sp.position.set(Math.cos(a) * r, 45 + Math.random() * 35, Math.sin(a) * r);
      sp.scale.set(70 + Math.random() * 50, 26 + Math.random() * 16, 1);
      sp.renderOrder = -5;
      this.clouds.push(sp);
      this.root.add(sp);
    }
  }

  private buildLights() {
    this.hemi = new THREE.HemisphereLight(0xcfe6ff, 0x7d8f74, 1.02);
    this.root.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xfff0d6, 2.05);
    this.sun.position.set(-28, 46, 34);
    this.sun.castShadow = this.quality !== 'low';
    const size = this.quality === 'ultra' ? 2048 : 1024;
    this.sun.shadow.mapSize.set(size, size);
    const cam = this.sun.shadow.camera;
    cam.left = -24; cam.right = 24; cam.top = 24; cam.bottom = -24; cam.near = 1; cam.far = 180;
    // Тени считаются на маленьком «окне» вокруг игрока (см. followSun): те же
    // 1024 текселя, разложенные на 92 м, дают 9 см на тексель — на плече
    // подростка это акне: белая футболка покрывалась грязными пятнами.
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.045;
    // VSM gives soft, penumbra-like edges; radius is in texels of the shadow map
    this.sun.shadow.radius = this.quality === 'ultra' ? 5 : 3;
    this.sun.shadow.blurSamples = this.quality === 'ultra' ? 12 : 8;
    this.sun.target.position.set(4, 0, -2);
    this.root.add(this.sun, this.sun.target);
  }

  // ── ground ─────────────────────────────────────────────
  private buildGround() {
    const grassMat = std('#ffffff', 1);
    grassMat.map = T.grass();
    const g = this.mesh(new THREE.PlaneGeometry(260, 260), grassMat, 0, -0.02, 0);
    g.rotation.x = -Math.PI / 2;
    g.receiveShadow = true;
    this.root.add(g);

    const asph = T.asphalt();
    const asphMat = std('#ffffff', 0.97);
    asphMat.map = asph.map;
    asphMat.normalMap = asph.normal;
    asphMat.normalScale.set(0.55, 0.55);
    const yard = this.mesh(new THREE.PlaneGeometry(64, 66), asphMat, 0, 0.0, 2);
    yard.rotation.x = -Math.PI / 2;
    yard.receiveShadow = true;
    this.root.add(yard);

    // walkway from gate to entrance
    const pathMat = std('#ffffff', 0.95);
    pathMat.map = T.concrete('#cfcac2');
    const walk = this.mesh(new THREE.PlaneGeometry(7, 46), pathMat, 0, 0.012, 10);
    walk.rotation.x = -Math.PI / 2;
    walk.receiveShadow = true;
    this.root.add(walk);

    // painted crosswalk-ish stripes near entrance
    const stripeMat = new THREE.MeshToonMaterial({ color: 0xf3f1ea, gradientMap: gradTex() });
    for (let i = 0; i < 4; i++) {
      const s = this.mesh(new THREE.PlaneGeometry(4.6, 0.35), stripeMat, 0, 0.02, -22 - i * 1.2);
      s.rotation.x = -Math.PI / 2;
      this.root.add(s);
    }
  }

  // ── school building ────────────────────────────────────
  private buildSchool() {
    const wallMat = std('#ffffff', 0.95);
    wallMat.map = T.plaster('#e7ded0');
    const baseMat = std('#ffffff', 0.95);
    baseMat.map = T.brick();
    const trimMat = toon('#f4efe6');
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, map: T.glass(), roughness: 0.18, metalness: 0.35,
      transparent: true, opacity: 0.82,
    });
    const frameMat = toon('#3f4b5e');
    const roofMat = std('#6b7480', 0.9);

    const bx = 26, bz = -36, depth = 12, height = 13;
    // main volume (facade kept separate so we can open the doorway)
    const bodyW = bx * 2 - 4.4;
    const body = this.boxMesh(bodyW, height, depth, wallMat, 0, height / 2, bz);
    body.receiveShadow = true;
    this.root.add(body);
    this.landmarks['school'] = body;
    this.addColliderBox(-bx, bz - depth / 2, bx, bz + depth / 2);

    // brick base band
    const base = this.boxMesh(bx * 2 + 0.3, 2.1, depth + 0.3, baseMat, 0, 1.05, bz);
    this.root.add(base);

    // upper floors trim bands
    for (const y of [4.4, 8.6, 12.8]) {
      const band = this.boxMesh(bx * 2 + 0.4, 0.35, depth + 0.4, trimMat, 0, y, bz);
      this.root.add(band);
    }

    // roof slab
    const slab = this.boxMesh(bx * 2 + 0.6, 0.4, depth + 0.6, roofMat, 0, height + 0.2, bz);
    this.root.add(slab);

    // windows grid on facade (z = bz + depth/2 + 0.06)
    const fz = bz + depth / 2 + 0.07;
    const cols = 9;
    for (let f = 0; f < 3; f++) {
      const y = 2.6 + f * 4.2;
      for (let c = 0; c < cols; c++) {
        const x = -bx + 3.4 + c * ((bx * 2 - 6.8) / (cols - 1));
        if (f === 0 && Math.abs(x) < 5.6) continue; // entrance area
        const winW = 2.1, winH = 2.5;
        const glass = this.mesh(new THREE.PlaneGeometry(winW, winH), glassMat, x, y + winH / 2, fz);
        glass.castShadow = false;
        this.root.add(glass);
        const frame = this.boxMesh(winW + 0.22, winH + 0.22, 0.16, frameMat, x, y + winH / 2, fz - 0.04);
        this.root.add(frame);
        const mullion = this.boxMesh(0.08, winH, 0.18, frameMat, x, y + winH / 2, fz + 0.02);
        this.root.add(mullion);
        const sill = this.boxMesh(winW + 0.4, 0.1, 0.34, trimMat, x, y - 0.1, fz + 0.06);
        this.root.add(sill);
      }
    }

    // entrance
    const entranceX = 0;
    const doorFrame = this.boxMesh(7.4, 5.2, 0.7, trimMat, entranceX, 2.6, bz + depth / 2 + 0.12);
    this.root.add(doorFrame);
    const doorMat = toon('#26303f', {});
    for (const side of [-1, 1]) {
      const door = this.boxMesh(2.5, 4.2, 0.2, doorMat, entranceX + side * 1.4, 2.1, bz + depth / 2 + 0.55);
      this.root.add(door);
      const handle = this.mesh(new THREE.SphereGeometry(0.06, 8, 8), toon('#d9c48a'), entranceX + side * 0.35, 2.1, bz + depth / 2 + 0.72);
      this.root.add(handle);
      this.landmarks['door' + side] = door;
    }
    const glassBand = this.mesh(new THREE.PlaneGeometry(6.2, 1.2), glassMat, entranceX, 4.8, bz + depth / 2 + 0.5);
    this.root.add(glassBand);

    // canopy
    const canopy = this.boxMesh(9.2, 0.22, 3.2, toon('#d9d2c4'), entranceX, 4.6, bz + depth / 2 + 1.6);
    this.root.add(canopy);
    for (const side of [-1, 1]) {
      const pole = this.mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.6, 10), toon('#5d6675'), entranceX + side * 4.2, 2.3, bz + depth / 2 + 2.9);
      this.root.add(pole);
      this.addColliderCircle(entranceX + side * 4.2, bz + depth / 2 + 2.9, 0.22);
    }

    // steps
    for (let i = 0; i < 3; i++) {
      const step = this.boxMesh(9.4 - i * 0.5, 0.18, 1.0 + i * 0.8, toon('#cfc7b8'), entranceX, 0.09 + i * 0.18, bz + depth / 2 + 1.2 + i * 0.75);
      step.receiveShadow = true;
      this.root.add(step);
    }

    // school sign
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 1024; signCanvas.height = 256;
    const sctx = signCanvas.getContext('2d')!;
    sctx.fillStyle = '#12324c';
    sctx.fillRect(0, 0, 1024, 256);
    sctx.fillStyle = '#eaf4ff';
    sctx.font = 'bold 92px Georgia, serif';
    sctx.textAlign = 'center';
    sctx.textBaseline = 'middle';
    sctx.fillText('NORTHSIDE HIGH', 512, 112);
    sctx.font = '34px "Trebuchet MS", sans-serif';
    sctx.fillStyle = '#9fd8ff';
    sctx.fillText('est. 1954 · home of the falcons', 512, 196);
    const signTex = new THREE.CanvasTexture(signCanvas);
    signTex.colorSpace = THREE.SRGBColorSpace;
    const sign = this.mesh(new THREE.PlaneGeometry(8.6, 2.15), new THREE.MeshBasicMaterial({ map: signTex }), 0, 6.6, bz + depth / 2 + 0.72);
    this.root.add(sign);
    this.landmarks['sign'] = sign;

    // rooftop stairwell hut
    const hut = this.boxMesh(4.6, 3, 3.6, wallMat, 7.2, height + 0.4 + 1.5, bz - 1.5);
    this.root.add(hut);
    const hutDoor = this.boxMesh(1.3, 2.3, 0.12, toon('#2a3342'), 6.1, height + 0.4 + 1.15, bz + 0.34);
    this.root.add(hutDoor);
    this.landmarks['roofHut'] = hut;

    this.spots['hallDoor'] = { id: 'hallDoor', pos: new THREE.Vector3(0, 0, bz + depth / 2 + 1.4), label: { ru: 'Войти в школу', en: 'Enter the school' }, radius: 2.2 };
    this.spots['roofDoor'] = { id: 'roofDoor', pos: new THREE.Vector3(24, 0, bz + depth / 2 + 1.5), label: { ru: 'Подняться на крышу', en: 'Go up to the roof' }, radius: 2.0 };
  }

  // ── hall interior ──────────────────────────────────────
  // ── hall interior (separate area at x = -100) ──────────
  private buildHall() {
    const ox = -100;
    const g = new THREE.Group();
    g.position.set(ox, 0, 0);
    this.root.add(g);
    const add = (o: THREE.Object3D) => { g.add(o); return o; };

    const floorMat = std('#ffffff', 0.85);
    floorMat.map = T.concrete('#bdb6aa');
    const floor = add(this.mesh(new THREE.PlaneGeometry(18, 12), floorMat, 0, 0.02, -36));
    floor.rotation.x = -Math.PI / 2;

    const wallMat = std('#ffffff', 0.95);
    wallMat.map = T.plaster('#efe6d6');
    add(this.boxMesh(18.6, 5.4, 0.4, wallMat, 0, 2.7, -42.2));
    for (const side of [-1, 1]) {
      add(this.boxMesh(0.4, 5.4, 12.4, wallMat, side * 9.2, 2.7, -36));
      this.addColliderBox(ox + side * 9.0, -42.4, ox + side * 9.4, -29.8);
    }
    // front wall with a doorway
    for (const side of [-1, 1]) {
      add(this.boxMesh(6.2, 5.4, 0.4, wallMat, side * 6.1, 2.7, -30));
      this.addColliderBox(ox + side * 6.1 - 3.1, -30.3, ox + side * 6.1 + 3.1, -29.7);
    }
    add(this.boxMesh(6.4, 1.2, 0.4, wallMat, 0, 4.8, -30));
    add(this.boxMesh(18.6, 0.3, 12.6, toon('#f6f0e4'), 0, 5.4, -36));
    this.addColliderBox(ox - 9.2, -42.4, ox + 9.2, -41.9);

    // door trim
    const trim = toon('#e8dfcf');
    add(this.boxMesh(0.4, 5.2, 0.6, trim, -3.1, 2.6, -29.9));
    add(this.boxMesh(0.4, 5.2, 0.6, trim, 3.1, 2.6, -29.9));
    add(this.boxMesh(6.6, 0.4, 0.6, trim, 0, 5.3, -29.9));

    // lockers along the left wall
    const lockerMat = toon('#4d7f9c');
    const lockerTrim = toon('#2f576e');
    for (let i = 0; i < 8; i++) {
      const z = -31.6 - i * 0.98;
      add(this.boxMesh(0.9, 2.2, 0.55, lockerMat, -8.35, 1.1, z));
      add(this.boxMesh(0.06, 0.06, 0.62, lockerTrim, -7.88, 1.85, z));
      add(this.boxMesh(0.05, 0.14, 0.05, lockerTrim, -7.86, 1.1, z - 0.2));
    }
    this.addColliderBox(ox - 8.9, -39.8, ox - 7.85, -31.1);

    // posters on the right wall
    const posterKinds: ('basket' | 'photo' | 'festival' | 'skyline')[] = ['basket', 'photo', 'festival', 'skyline'];
    posterKinds.forEach((k, i) => {
      const p = add(this.mesh(new THREE.PlaneGeometry(1.32, 1.78), new THREE.MeshBasicMaterial({ map: T.poster(k) }), 8.94, 2.55, -32.6 - i * 2.2));
      p.rotation.y = -Math.PI / 2;
      p.rotation.z = (i % 2 ? 1 : -1) * 0.02;
    });

    // studio door on the left wall
    add(this.boxMesh(0.14, 2.4, 1.5, toon('#31465e'), -9.05, 1.2, -36.4));
    const plate = add(this.mesh(new THREE.PlaneGeometry(0.66, 0.86), new THREE.MeshBasicMaterial({ map: T.poster('photo') }), -8.93, 2.75, -36.4));
    plate.rotation.y = Math.PI / 2;

    // trophy cabinet
    add(this.boxMesh(1.2, 2.4, 3, toon('#6b5b47'), 8.4, 1.2, -39.4));
    const glassDoor = add(this.mesh(new THREE.PlaneGeometry(2.4, 2.0), new THREE.MeshStandardMaterial({
      color: 0xffffff, transparent: true, opacity: 0.25, roughness: 0.1, metalness: 0.4,
    }), 7.78, 1.35, -39.4));
    glassDoor.rotation.y = -Math.PI / 2;
    this.addColliderBox(ox + 7.8, -40.9, ox + 9.0, -37.9);

    // bench in the hall
    const hallBench = this.bench(2.2, 0, -34.5, 0);
    hallBench.position.x = ox + 2.2;
    g.add(hallBench);

    // ceiling lights
    for (const z of [-32.5, -39.5]) {
      const pl = new THREE.PointLight(0xfff2dc, 1.6, 17, 2);
      pl.position.set(0, 4.6, z);
      g.add(pl);
      this.hallLights.push(pl);
      add(this.boxMesh(2.4, 0.08, 0.7, new THREE.MeshBasicMaterial({ color: 0xfff6e3 }), 0, 5.15, z));
    }

    this.spots['hallEntry'] = { id: 'hallEntry', pos: new THREE.Vector3(ox, 0, -32.2), label: { ru: 'Выйти на улицу', en: 'Go outside' }, radius: 2.0 };
    this.spots['hallCenter'] = { id: 'hallCenter', pos: new THREE.Vector3(ox, 0, -36), label: { ru: 'Школьный холл', en: 'School hall' }, radius: 1.4 };
    this.spots['studioDoor'] = { id: 'studioDoor', pos: new THREE.Vector3(ox - 7.2, 0, -36.4), label: { ru: 'Фотоклуб, кабинет 204', en: 'Photo club, room 204' }, radius: 1.8 };
  }

  // ── photo club studio (separate area at x = -200) ──────
  private buildStudio() {
    const ox = -200;
    const g = new THREE.Group();
    g.position.set(ox, 0, 0);
    this.root.add(g);
    const add = (o: THREE.Object3D) => { g.add(o); return o; };

    const floorMat = std('#ffffff', 0.7);
    floorMat.map = T.wood('#b98d5c');
    const floor = add(this.mesh(new THREE.PlaneGeometry(9, 7), floorMat, 0, 0.02, -36));
    floor.rotation.x = -Math.PI / 2;

    const wallMat = std('#ffffff', 0.95);
    wallMat.map = T.plaster('#e9decd');
    add(this.boxMesh(9.4, 4.2, 0.3, wallMat, 0, 2.1, -39.6));
    add(this.boxMesh(9.4, 4.2, 0.3, wallMat, 0, 2.1, -32.4));
    for (const side of [-1, 1]) {
      add(this.boxMesh(0.3, 4.2, 7.4, wallMat, side * 4.6, 2.1, -36));
      this.addColliderBox(ox + side * 4.45, -39.8, ox + side * 4.75, -32.3);
    }
    this.addColliderBox(ox - 4.8, -39.8, ox + 4.8, -39.5);
    this.addColliderBox(ox - 4.8, -32.6, ox + 4.8, -32.3);
    add(this.boxMesh(9.4, 0.2, 7.4, toon('#f3ead9'), 0, 4.3, -36));

    // window with warm light
    const winGlow = new THREE.MeshBasicMaterial({ color: 0xffe8b8 });
    const win = add(this.mesh(new THREE.PlaneGeometry(1.6, 1.5), winGlow, -4.62, 2.4, -36.6));
    win.rotation.y = Math.PI / 2;
    const light = new THREE.PointLight(0xffd49a, 1.6, 12, 2);
    light.position.set(-3.6, 2.6, -36.6);
    g.add(light);
    this.hallLights.push(light);

    // backdrop roll
    const backdrop = add(this.mesh(new THREE.CylinderGeometry(0.12, 0.12, 3.2, 12), toon('#8a7f70'), 3.4, 1.6, -38.4));
    backdrop.rotation.z = Math.PI / 2;
    const paper = add(this.mesh(new THREE.PlaneGeometry(4.2, 3.4), new THREE.MeshToonMaterial({ color: 0xf4efe4, gradientMap: gradTex() }), 1.6, 1.7, -39.4));
    paper.rotation.y = 0;

    // desk + camera + prints
    const deskMat = toon('#7a5a3c');
    add(this.boxMesh(2.6, 0.1, 1.1, deskMat, -2.4, 0.85, -38.6));
    for (const [dx, dz] of [[-1, -0.4], [-1, 0.4], [1, -0.4], [1, 0.4]] as [number, number][]) {
      add(this.boxMesh(0.08, 0.85, 0.08, deskMat, -2.4 + dx * 1.15, 0.42, -38.6 + dz * 0.4));
    }
    add(this.boxMesh(0.34, 0.24, 0.18, toon('#22262f'), -2.6, 1.03, -38.5));
    const lens = add(this.mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.16, 14), toon('#39404f'), -2.6, 1.03, -38.32));
    lens.rotation.x = Math.PI / 2;
    for (let i = 0; i < 4; i++) {
      add(this.boxMesh(0.44, 0.3, 0.008, new THREE.MeshBasicMaterial({ color: 0xf7f2e6 }), -3.1 + i * 0.52, 0.93, -38.9));
    }
    // photo prints on wall
    for (let i = 0; i < 6; i++) {
      const px = -3.2 + (i % 3) * 1.2;
      const py = 2.5 + Math.floor(i / 3) * 0.9;
      const print = add(this.mesh(new THREE.PlaneGeometry(0.85, 0.62), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xe9f1f6 : 0xfbe8d8 }), px, py, -39.42));
      print.rotation.z = (i % 2 ? 1 : -1) * 0.03;
    }
    add(this.boxMesh(1.1, 1.6, 0.5, toon('#5c6c7a'), 3.6, 0.8, -35.6));
    add(this.boxMesh(2.0, 0.12, 0.8, toon('#6f4f33'), -0.4, 0.42, -34.4));
    for (const dx of [-0.9, 0.9]) add(this.boxMesh(0.1, 0.42, 0.1, toon('#6f4f33'), -0.4 + dx, 0.21, -34.4));

    // poster wall
    const posters: ('photo' | 'skyline' | 'festival')[] = ['photo', 'skyline', 'festival'];
    posters.forEach((k, i) => {
      const p = add(this.mesh(new THREE.PlaneGeometry(1.0, 1.35), new THREE.MeshBasicMaterial({ map: T.poster(k) }), 4.42, 2.5, -34.2 - i * 1.5));
      p.rotation.y = -Math.PI / 2;
    });

    this.spots['studioExit'] = { id: 'studioExit', pos: new THREE.Vector3(ox, 0, -33.2), label: { ru: 'Выйти в холл', en: 'Back to the hall' }, radius: 1.8 };
    this.spots['studioCenter'] = { id: 'studioCenter', pos: new THREE.Vector3(ox, 0, -36), label: { ru: 'Фотоклуб', en: 'Photo club' }, radius: 1.4 };
  }

  // ── rooftop terrace (separate area at x = 120, y = 13) ─
  private buildRoof() {
    const ox = 120;
    const oy = 13;
    const g = new THREE.Group();
    g.position.set(ox, oy, 0);
    this.root.add(g);
    const add = (o: THREE.Object3D) => { g.add(o); return o; };

    const deckMat = std('#ffffff', 0.95);
    deckMat.map = T.concrete('#a9aeb6');
    const deck = add(this.mesh(new THREE.BoxGeometry(24, 0.6, 16), deckMat, 0, -0.3, 0));
    deck.receiveShadow = true;

    // supporting building mass
    const massMat = std('#ffffff', 0.95);
    massMat.map = T.brick();
    add(this.mesh(new THREE.BoxGeometry(25, 14, 17), massMat, 0, -7.3, 0));

    const parapet = toon('#cfc9bd');
    const rail = toon('#5f6b7c');
    add(this.boxMesh(24.4, 0.9, 0.4, parapet, 0, 0.45, -8));
    add(this.boxMesh(24.4, 0.9, 0.4, parapet, 0, 0.45, 8));
    add(this.boxMesh(0.4, 0.9, 16, parapet, -12, 0.45, 0));
    add(this.boxMesh(0.4, 0.9, 16, parapet, 12, 0.45, 0));
    this.addColliderBox(ox - 12.4, -8.4 + 0, ox + 12.4, -7.6);
    this.addColliderBox(ox - 12.4, 7.6, ox + 12.4, 8.4);
    this.addColliderBox(ox - 12.4, -8.4, ox - 11.6, 8.4);
    this.addColliderBox(ox + 11.6, -8.4, ox + 12.4, 8.4);

    for (let i = 0; i <= 12; i++) {
      const x = -12 + i * 2;
      add(this.mesh(new THREE.BoxGeometry(0.05, 0.9, 0.05), rail, x, 1.35, -8));
      add(this.mesh(new THREE.BoxGeometry(0.05, 0.9, 0.05), rail, x, 1.35, 8));
    }
    for (let i = 0; i <= 8; i++) {
      const z = -8 + i * 2;
      add(this.mesh(new THREE.BoxGeometry(0.05, 0.9, 0.05), rail, -12, 1.35, z));
      add(this.mesh(new THREE.BoxGeometry(0.05, 0.9, 0.05), rail, 12, 1.35, z));
    }
    add(this.boxMesh(24, 0.06, 0.06, rail, 0, 1.8, -8));
    add(this.boxMesh(24, 0.06, 0.06, rail, 0, 1.8, 8));
    add(this.boxMesh(0.06, 0.06, 16, rail, -12, 1.8, 0));
    add(this.boxMesh(0.06, 0.06, 16, rail, 12, 1.8, 0));

    // water tank
    const tank = add(this.mesh(new THREE.CylinderGeometry(1.5, 1.5, 2.4, 18), toon('#8f979f'), -7.5, 1.5, -4.6));
    for (let i = 0; i < 4; i++) {
      add(this.mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.2, 8), toon('#5b6470'), -8.6 + i * 0.73, 0.6, -4.6));
    }
    add(this.mesh(new THREE.ConeGeometry(1.65, 0.5, 18), toon('#6f7885'), -7.5, 2.95, -4.6));
    this.addColliderCircle(ox - 7.5, -4.6, 1.75);

    // antenna
    add(this.mesh(new THREE.CylinderGeometry(0.05, 0.08, 6, 8), toon('#7a8391'), 8.6, 3.2, -5.5));
    for (let i = 0; i < 3; i++) {
      add(this.mesh(new THREE.BoxGeometry(1.6 - i * 0.4, 0.04, 0.04), toon('#7a8391'), 8.6, 3.9 + i * 0.7, -5.5));
    }
    this.addColliderCircle(ox + 8.6, -5.5, 0.3);

    // benches
    const rb1 = this.bench(2.6, 0, -4.2, 0);
    rb1.position.x = ox + 2.4;
    g.add(rb1);
    this.addColliderBox(ox + 1.0, -4.9, ox + 3.8, -3.6);
    const rb2 = this.bench(2.2, 0, 5.4, Math.PI);
    rb2.position.x = ox - 4.2;
    g.add(rb2);
    this.addColliderBox(ox - 5.4, 4.8, ox - 3.0, 6.0);

    // planters
    for (const [px, pz] of [[5.6, 5.4], [-9.4, 3.2]] as [number, number][]) {
      add(this.mesh(new THREE.CylinderGeometry(0.62, 0.5, 0.6, 12), toon('#a8724a'), px, 0.3, pz));
      const bush = add(this.mesh(new THREE.IcosahedronGeometry(0.66, 1), toon('#4e7f4a'), px, 1.0, pz));
      bush.scale.set(1, 0.9, 1);
      this.addColliderCircle(ox + px, pz, 0.7);
    }

    // string lights
    const bulbMat = new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xffb25c, emissiveIntensity: 2.2 });
    for (let i = 0; i < 16; i++) {
      const t = i / 15;
      const x = -10 + t * 20;
      const z = -7.2 + Math.sin(t * Math.PI) * 0.6;
      add(this.mesh(new THREE.SphereGeometry(0.055, 8, 6), bulbMat, x, 2.3 - Math.sin(t * Math.PI) * 0.4, z));
    }
    for (const x of [-10, 10]) {
      add(this.mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.6, 8), toon('#5f6b7c'), x, 1.3, -7.2));
    }

    // stairwell hut on the roof
    add(this.boxMesh(4.2, 2.8, 3.2, (() => {
      const m = std('#ffffff', 0.95);
      m.map = T.plaster('#e2d8c6');
      return m;
    })(), 7.4, 1.4, 4.6));
    add(this.boxMesh(1.2, 2.2, 0.1, toon('#2a3342'), 6.4, 1.1, 3.05));
    this.addColliderBox(ox + 5.3, 3.0, ox + 9.5, 6.2);

    // city skyline
    const skyMat = new THREE.MeshBasicMaterial({ color: 0x2a3550, transparent: true, opacity: 0.9 });
    const skyMat2 = new THREE.MeshBasicMaterial({ color: 0x3c4a6b });
    for (let i = 0; i < 26; i++) {
      const a = -Math.PI * 0.75 + (i / 25) * Math.PI * 1.5;
      const rdist = 46 + Math.random() * 60;
      const bx = Math.cos(a) * rdist;
      const bz = Math.sin(a) * rdist;
      const bh = 12 + Math.random() * 34;
      const bw = 6 + Math.random() * 10;
      const bd = 6 + Math.random() * 10;
      add(this.mesh(new THREE.BoxGeometry(bw, bh, bd), i % 3 ? skyMat : skyMat2, bx, -13 + bh / 2, bz));
      if (Math.random() > 0.5) {
        const top = add(this.mesh(new THREE.BoxGeometry(bw * 0.4, 3, bd * 0.4), skyMat2, bx, -13 + bh + 1.5, bz));
        top.castShadow = false;
      }
    }

    this.spots['roofExit'] = { id: 'roofExit', pos: new THREE.Vector3(ox + 6.4, oy, 2.4), label: { ru: 'Спуститься вниз', en: 'Go back down' }, radius: 2.0 };
    this.spots['roofView'] = { id: 'roofView', pos: new THREE.Vector3(ox - 2, oy, -6.2), label: { ru: 'Полюбоваться видом', en: 'Take in the view' }, radius: 2.4 };
    this.spots['roofCenter'] = { id: 'roofCenter', pos: new THREE.Vector3(ox, oy, 0), label: { ru: 'Крыша', en: 'Rooftop' }, radius: 1.4 };
  }

  bench(w: number, y: number, z: number, ry = 0) {
    const g = new THREE.Group();
    const woodMat = std('#ffffff', 0.85);
    woodMat.map = T.wood();
    const legMat = toon('#3c4451');
    for (let i = 0; i < 3; i++) {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(w, 0.07, 0.16), woodMat);
      plank.position.set(0, 0.44, -0.2 + i * 0.19);
      plank.castShadow = true;
      plank.receiveShadow = true;
      g.add(plank);
    }
    for (let i = 0; i < 2; i++) {
      const back = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, 0.06), woodMat);
      back.position.set(0, 0.66 + i * 0.17, -0.3);
      g.add(back);
    }
    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.5), legMat);
      leg.position.set(side * (w / 2 - 0.16), 0.22, -0.02);
      g.add(leg);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.56), legMat);
      arm.position.set(side * (w / 2 - 0.16), 0.62, -0.02);
      g.add(arm);
    }
    g.position.set(0, y, z);
    g.rotation.y = ry;
    this.root.add(g);
    return g;
  }

  // ── basketball court ───────────────────────────────────
  private buildCourt() {
    const cx = 13, cz = 8, w = 15, l = 26;
    const asph = T.asphalt();
    const courtMat = std('#ffffff', 0.95);
    courtMat.map = asph.map.clone();
    courtMat.map!.needsUpdate = true;
    courtMat.map!.repeat.set(3, 5);
    courtMat.normalMap = asph.normal;
    courtMat.normalScale.set(0.35, 0.35);
    const floor = this.mesh(new THREE.PlaneGeometry(w, l), courtMat, cx, 0.018, cz);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.root.add(floor);

    const paint = new THREE.MeshToonMaterial({ color: 0x2a6f86, gradientMap: gradTex(), transparent: true, opacity: 0.82 });
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xf5f7f8, transparent: true, opacity: 0.9 });

    // key areas
    for (const s of [-1, 1]) {
      const key = this.mesh(new THREE.PlaneGeometry(5.2, 5.8), paint, cx, 0.022, cz + s * (l / 2 - 2.9));
      key.rotation.x = -Math.PI / 2;
      this.root.add(key);
      const ring = this.mesh(new THREE.RingGeometry(1.75, 1.87, 40), lineMat, cx, 0.026, cz + s * (l / 2 - 5.8));
      ring.rotation.x = -Math.PI / 2;
      this.root.add(ring);
      const arc = this.mesh(new THREE.RingGeometry(6.6, 6.72, 44, 1, s > 0 ? Math.PI * 0.15 : Math.PI * 1.15, Math.PI * 0.86), lineMat, cx, 0.026, cz + s * (l / 2 - 1.4));
      arc.rotation.x = -Math.PI / 2;
      this.root.add(arc);
      const keyLine = this.mesh(new THREE.PlaneGeometry(5.2, 0.08), lineMat, cx, 0.026, cz + s * (l / 2 - 0.4));
      keyLine.rotation.x = -Math.PI / 2;
      this.root.add(keyLine);
    }
    // boundary
    for (const s of [-1, 1]) {
      const long = this.mesh(new THREE.PlaneGeometry(0.08, l), lineMat, cx + s * (w / 2 - 0.2), 0.026, cz);
      long.rotation.x = -Math.PI / 2;
      this.root.add(long);
      const short = this.mesh(new THREE.PlaneGeometry(w, 0.08), lineMat, cx, 0.026, cz + s * (l / 2 - 0.2));
      short.rotation.x = -Math.PI / 2;
      this.root.add(short);
    }
    const mid = this.mesh(new THREE.PlaneGeometry(w, 0.1), lineMat, cx, 0.026, cz);
    mid.rotation.x = -Math.PI / 2;
    this.root.add(mid);
    const circle = this.mesh(new THREE.RingGeometry(1.75, 1.87, 48), lineMat, cx, 0.026, cz);
    circle.rotation.x = -Math.PI / 2;
    this.root.add(circle);

    // hoops
    for (const s of [-1, 1]) {
      const baseZ = cz + s * (l / 2 + 0.2);
      const rimZ = baseZ - s * 1.6;
      const hoop = new THREE.Group();
      const poleMat = toon('#3d4653');
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 3.6, 12), poleMat);
      pole.position.set(0, 1.8, 0);
      pole.castShadow = true;
      hoop.add(pole);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 1.5), poleMat);
      arm.position.set(0, 3.4, -s * 0.75);
      hoop.add(arm);
      const board = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.1, 0.07), std('#f2f5f8', 0.4));
      board.position.set(0, 3.35, -s * 1.45);
      hoop.add(board);
      const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(1.95, 1.2, 0.04), toon('#e8622f'));
      boardFrame.position.set(0, 3.35, -s * 1.48);
      hoop.add(boardFrame);
      const square = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.46), new THREE.MeshBasicMaterial({ color: 0xe8622f, side: THREE.DoubleSide }));
      square.position.set(0, 3.28, -s * 1.52);
      square.rotation.y = s > 0 ? Math.PI : 0;
      hoop.add(square);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.022, 8, 22), toon('#e8622f'));
      rim.rotation.x = Math.PI / 2;
      rim.position.set(0, 3.05, -s * 1.72);
      hoop.add(rim);
      const net = new THREE.Mesh(
        new THREE.CylinderGeometry(0.23, 0.14, 0.42, 12, 3, true),
        new THREE.MeshBasicMaterial({ color: 0xf2f6fa, wireframe: true, transparent: true, opacity: 0.55 }),
      );
      net.position.set(0, 2.83, -s * 1.72);
      hoop.add(net);
      hoop.position.set(cx, 0, baseZ);
      this.root.add(hoop);
      this.addColliderCircle(cx, baseZ, 0.35);
      this.hoops.push({
        rim: new THREE.Vector3(cx, 3.05, baseZ - s * 1.72),
        board,
        dir: s,
      });
      this.landmarks['hoop' + (s > 0 ? 2 : 1)] = hoop;
    }

    // bleachers on the west side of the court
    for (let i = 0; i < 3; i++) {
      const step = this.boxMesh(1.0, 0.35 + i * 0.34, 10, toon('#8b93a1'), cx - w / 2 - 1.4 - i * 1.0, (0.35 + i * 0.34) / 2, cz);
      this.root.add(step);
      const seat = this.boxMesh(1.0, 0.1, 10, toon('#d9a24a'), cx - w / 2 - 1.4 - i * 1.0, 0.4 + i * 0.34, cz);
      this.root.add(seat);
    }
    this.addColliderBox(cx - w / 2 - 2.1, cz - 5, cx - w / 2 - 0.8, cz + 5);

    // ── тренировочный щит у восточной трибуны ───────────────────────────
    // Две мишени: дриблинг (мяч) и кадр на тайминг (затвор). К ним привязаны
    // споты `trainDribble` и `trainFrame`; сами мини-игры — в systems/training.
    {
      const bx = cx + w / 2 + 2.6;
      const postMat = toon('#6c7686');
      for (const dz of [-1.5, 1.5]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.3, 8), postMat);
        post.position.set(bx, 1.15, cz + dz);
        post.castShadow = true;
        this.root.add(post);
      }
      const panel = this.boxMesh(0.08, 1.0, 3.2, toon('#25303c'), bx + 0.02, 1.9, cz);
      this.root.add(panel);
      // две таблички на щите: оранжевый мяч и бирюзовая рамка кадра
      const ballIcon = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), toon('#e8622f'));
      ballIcon.position.set(bx - 0.08, 2.0, cz - 0.85);
      this.root.add(ballIcon);
      const frameIcon = new THREE.Mesh(
        new THREE.TorusGeometry(0.17, 0.035, 6, 18),
        toon('#8fd3d6'),
      );
      frameIcon.position.set(bx - 0.08, 2.0, cz + 0.85);
      frameIcon.rotation.y = Math.PI / 2;
      this.root.add(frameIcon);
      const sign = this.boxMesh(0.06, 0.26, 2.6, toon('#f4efe6'), bx - 0.04, 1.42, cz);
      this.root.add(sign);
      for (let i = 0; i < 3; i++) {
        const ball = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), toon(i === 1 ? '#df7f3f' : '#e8622f'));
        ball.position.set(bx - 1.1, 0.13, cz - 1.9 + i * 0.34);
        ball.castShadow = true;
        this.root.add(ball);
      }
      this.addColliderBox(bx - 0.2, cz - 1.7, bx + 0.3, cz + 1.7);
      this.spots['trainDribble'] = {
        id: 'trainDribble',
        pos: new THREE.Vector3(bx - 1.5, 0, cz - 1.4),
        label: { ru: 'Тренировка: дриблинг', en: 'Training: dribbling' },
        radius: 2.0,
      };
      this.spots['trainFrame'] = {
        id: 'trainFrame',
        pos: new THREE.Vector3(bx - 1.5, 0, cz + 1.4),
        label: { ru: 'Тренировка: кадр на тайминг', en: 'Training: timed frame' },
        radius: 2.0,
      };
    }

    // free-throw markers
    this.landmarks['court'] = floor;
  }

  // ── fence & gate ───────────────────────────────────────
  private buildFence() {
    const postMat = toon('#5a6675');
    const chain = T.chainLink();
    const chainMat = new THREE.MeshBasicMaterial({
      map: chain, transparent: true, opacity: 0.62, side: THREE.DoubleSide, depthWrite: false, alphaTest: 0.35,
    });
    const build = (x: number, z: number, len: number, ry: number) => {
      const geo = new THREE.PlaneGeometry(len, 2.6);
      const plane = new THREE.Mesh(geo, chainMat);
      plane.position.set(x, 1.3, z);
      plane.rotation.y = ry;
      this.root.add(plane);
      const posts = Math.max(2, Math.round(len / 4));
      for (let i = 0; i <= posts; i++) {
        const t = i / posts - 0.5;
        const px = x + Math.cos(ry) * (t * len);
        const pz = z - Math.sin(ry) * (t * len);
        const post = this.mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.75, 8), postMat, px, 1.38, pz);
        this.root.add(post);
      }
      const top = this.mesh(new THREE.BoxGeometry(len, 0.06, 0.06), postMat, x, 2.68, z);
      top.rotation.y = ry;
      this.root.add(top);
    };
    build(0, 34, 62, 0);
    build(-31, 2, 64, Math.PI / 2);
    build(31, 2, 64, Math.PI / 2);
    this.addColliderBox(-32, 33.6, 32, 34.4);
    this.addColliderBox(-31.4, -30, -30.6, 34);
    this.addColliderBox(30.6, -30, 31.4, 34);

    // gate arch
    const archMat = toon('#2d3b50');
    for (const side of [-1, 1]) {
      const pillar = this.boxMesh(0.7, 4.4, 0.7, archMat, side * 4.6, 2.2, 33.4);
      this.root.add(pillar);
    }
    const beam = this.boxMesh(10, 0.55, 0.6, archMat, 0, 4.4, 33.4);
    this.root.add(beam);
    const gateCanvas = document.createElement('canvas');
    gateCanvas.width = 512; gateCanvas.height = 128;
    const gctx = gateCanvas.getContext('2d')!;
    gctx.fillStyle = '#12324c'; gctx.fillRect(0, 0, 512, 128);
    gctx.fillStyle = '#ffcf6b';
    gctx.font = 'bold 52px Georgia, serif';
    gctx.textAlign = 'center'; gctx.textBaseline = 'middle';
    gctx.fillText('GO FALCONS', 256, 66);
    const gtex = new THREE.CanvasTexture(gateCanvas);
    gtex.colorSpace = THREE.SRGBColorSpace;
    const sign = this.mesh(new THREE.PlaneGeometry(3.4, 0.85), new THREE.MeshBasicMaterial({ map: gtex }), 0, 4.4, 33.1);
    this.root.add(sign);
    this.landmarks['gate'] = sign;
  }

  // ── trees ──────────────────────────────────────────────
  private buildTrees() {
    const positions: [number, number, number][] = [
      [-16, -18, 1.05], [-24, -10, 0.9], [-19, 2, 1.1], [-25, 16, 0.95], [-15, 26, 1.0],
      [22, -16, 1.0], [27, 6, 0.9], [24, 24, 1.05], [8, 28, 0.85], [-6, 28, 0.95],
      [10, -22, 0.8], [-11, -22, 0.85],
    ];
    const trunkMat = std('#ffffff', 0.95);
    trunkMat.map = T.wood('#7a4f2e');
    const blossomMats = [toon('#ffc2d6'), toon('#ffd7e4'), toon('#ffb0c9')];
    const leafMats = [toon('#5e924c'), toon('#6fa35a'), toon('#517f42')];

    positions.forEach(([x, z, s], idx) => {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * s, 0.28 * s, 3.4 * s, 10), trunkMat);
      trunk.position.y = 1.7 * s;
      trunk.castShadow = true;
      tree.add(trunk);
      // branches
      for (let b = 0; b < 3; b++) {
        const br = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * s, 0.1 * s, 1.6 * s, 6), trunkMat);
        const a = (b / 3) * Math.PI * 2 + idx;
        br.position.set(Math.cos(a) * 0.5 * s, 2.9 * s, Math.sin(a) * 0.5 * s);
        br.rotation.set(Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6);
        tree.add(br);
      }
      const cherry = idx % 3 !== 2;
      const mats = cherry ? blossomMats : leafMats;
      const blobs = 4;
      for (let i = 0; i < blobs; i++) {
        const r = (1.1 + Math.random() * 0.6) * s;
        const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), mats[i % mats.length]);
        const a = (i / blobs) * Math.PI * 2 + idx * 1.7;
        blob.position.set(Math.cos(a) * 0.8 * s, (3.6 + Math.sin(i * 2.1) * 0.5) * s, Math.sin(a) * 0.8 * s);
        blob.castShadow = true;
        blob.receiveShadow = true;
        blob.scale.y = 0.85;
        tree.add(blob);
      }
      tree.position.set(x, 0, z);
      this.root.add(tree);
      this.addColliderCircle(x, z, 0.42 * s);
      this.landmarks['tree' + idx] = tree;

      // petal spawn points
      for (let p = 0; p < 7; p++) {
        this.petalData.push({
          seed: Math.random() * 1000,
          speed: 0.35 + Math.random() * 0.6,
          radius: 1.4 + Math.random() * 1.8,
          height: 3 + Math.random() * 2.2,
          center: new THREE.Vector3(x, 0, z),
          phase: Math.random() * Math.PI * 2,
        });
      }
    });

    // bushes along the facade
    for (let i = 0; i < 8; i++) {
      const x = -22 + i * 6.2;
      if (Math.abs(x) < 6) continue;
      const bush = this.mesh(new THREE.IcosahedronGeometry(0.8, 1), toon(i % 2 ? '#4f8247' : '#5d9152'), x, 0.55, -28.6);
      bush.scale.set(1.4, 0.9, 1.1);
      this.root.add(bush);
      this.addColliderCircle(x, -28.6, 0.9);
    }
  }

  private buildPetals() {
    const count = this.petalData.length * 3;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) sizes[i] = 0.11 + Math.random() * 0.12;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    const mat = new THREE.PointsMaterial({
      map: T.petalSprite(),
      size: 0.14,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      sizeAttenuation: true,
      color: 0xffd9e6,
    });
    this.petals = new THREE.Points(geo, mat);
    this.petals.frustumCulled = false;
    this.petalGeo = geo;
    this.root.add(this.petals);
  }

  // ── props ──────────────────────────────────────────────
  private buildProps() {
    // benches
    const b1 = this.bench(2.6, 0, 20);
    b1.position.x = -3;
    b1.rotation.y = Math.PI;
    this.root.add(b1);
    this.addColliderBox(-4.4, 19.3, -1.6, 20.9);

    const b2 = this.bench(2.6, 0, 6);
    b2.position.x = -3;
    this.root.add(b2);
    this.addColliderBox(-4.4, 5.3, -1.6, 6.9);

    // planter fountain
    const stone = toon('#b9b2a4');
    const base = this.mesh(new THREE.CylinderGeometry(2.0, 2.2, 0.5, 24), stone, -12, 0.25, 12);
    this.root.add(base);
    const water = this.mesh(new THREE.CircleGeometry(1.75, 28), new THREE.MeshStandardMaterial({
      color: 0x4f9ec4, roughness: 0.1, metalness: 0.5, transparent: true, opacity: 0.9,
    }), -12, 0.52, 12);
    water.rotation.x = -Math.PI / 2;
    this.root.add(water);
    const pillar = this.mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.5, 12), stone, -12, 1.2, 12);
    this.root.add(pillar);
    const bowl = this.mesh(new THREE.CylinderGeometry(0.7, 0.3, 0.25, 16), stone, -12, 2.0, 12);
    this.root.add(bowl);
    this.addColliderCircle(-12, 12, 2.25);
    this.landmarks['fountain'] = base;

    // notice board near entrance
    const boardFrame = toon('#6b5136');
    this.boxMesh(2.9, 2.1, 0.16, boardFrame, -6.2, 1.85, -29.2);
    const cork = this.mesh(new THREE.PlaneGeometry(2.6, 1.8), (() => {
      const m = std('#c8a97a', 0.95);
      return m;
    })(), -6.2, 1.85, -29.1);
    this.root.add(cork);
    const posterKinds: ('basket' | 'photo' | 'festival' | 'skyline')[] = ['festival', 'basket', 'photo', 'skyline'];
    posterKinds.forEach((k, i) => {
      const p = this.mesh(new THREE.PlaneGeometry(0.62, 0.84), new THREE.MeshBasicMaterial({ map: T.poster(k) }),
        -7.2 + (i % 2) * 1.5 + (i > 1 ? 0.5 : 0), 2.2 - Math.floor(i / 2) * 0.95, -29.03);
      p.rotation.z = (Math.random() - 0.5) * 0.08;
      this.root.add(p);
    });
    const legs = [-7.4, -5.0];
    legs.forEach((x) => this.root.add(this.mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.2, 8), boardFrame, x, 0.6, -29.2)));
    this.addColliderBox(-7.7, -29.5, -4.7, -28.9);
    this.landmarks['notice'] = cork;
    this.spots['notice'] = { id: 'notice', pos: new THREE.Vector3(-6.2, 0, -27.8), label: { ru: 'Доска объявлений', en: 'Notice board' }, radius: 2.0 };

    // lamps
    for (const [x, z] of [[-20, 22], [6, 30], [26, 20], [-26, -6], [20, -20]] as [number, number][]) {
      const pole = this.mesh(new THREE.CylinderGeometry(0.07, 0.09, 4.2, 8), toon('#3d4653'), x, 2.1, z);
      this.root.add(pole);
      const headMat = new THREE.MeshStandardMaterial({ color: 0xfff2d0, emissive: 0xffcf8a, emissiveIntensity: 0.3, roughness: 0.4 });
      const head = this.mesh(new THREE.SphereGeometry(0.22, 10, 8), headMat, x, 4.25, z);
      this.root.add(head);
      this.lampMats.push(headMat);
      this.addColliderCircle(x, z, 0.2);
    }

    // trash bins
    for (const [x, z] of [[2, 18], [-2, -24], [21, 3]] as [number, number][]) {
      const bin = this.mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.8, 12), toon('#4b7247'), x, 0.4, z);
      this.root.add(bin);
      this.addColliderCircle(x, z, 0.32);
    }

    // ball rack near the court
    const rack = new THREE.Group();
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.4, 8), toon('#4a5361'));
    bar.rotation.z = Math.PI / 2;
    bar.position.y = 0.9;
    rack.add(bar);
    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.95, 8), toon('#4a5361'));
      leg.position.set(side * 0.65, 0.47, 0);
      rack.add(leg);
    }
    rack.position.set(4.6, 0, 14);
    rack.rotation.y = 0.4;
    this.root.add(rack);
    this.addColliderCircle(4.6, 14, 0.35);
    this.landmarks['ballRack'] = rack;
    this.spots['ballRack'] = { id: 'ballRack', pos: new THREE.Vector3(4.6, 0, 14.8), label: { ru: 'Взять мяч', en: 'Take the ball' }, radius: 1.7 };

    // cherry petals piles
    for (let i = 0; i < 9; i++) {
      const x = -22 + Math.random() * 44;
      const z = -24 + Math.random() * 52;
      if (Math.abs(x - 13) < 9 && Math.abs(z - 8) < 14) continue;
      const pile = this.mesh(new THREE.CircleGeometry(0.5 + Math.random() * 0.9, 16), new THREE.MeshBasicMaterial({
        color: 0xffc0d4, transparent: true, opacity: 0.32, depthWrite: false,
      }), x, 0.015, z);
      pile.rotation.x = -Math.PI / 2;
      this.root.add(pile);
    }
  }

  // ── mood ───────────────────────────────────────────────
  setMood(mood: Mood) {
    if (this.mood === mood) return;
    this.mood = mood;
    const u = this.skyMat.uniforms;
    if (mood === 'day') {
      u.top.value.set('#4a86d8');
      u.bottom.value.set('#dcefff');
      u.sunColor.value.set('#fff6da');
      u.sunDir.value.set(-0.45, 0.62, 0.42).normalize();
      this.sun.color.set('#fff2dd');
      this.sun.intensity = 2.2;
      this.sun.position.set(-30, 50, 36);
      this.sunDir.copy(this.sun.position).normalize();
      this.hemi.color.set('#d6eaff');
      this.hemi.groundColor.set('#75855f');
      this.hemi.intensity = 1.0;
      if (this.scene) this.scene.fog = null;
      this.lampMats.forEach(m => { m.emissiveIntensity = 0.15; });
      this.hallLights.forEach(l => { l.intensity = 1.4; });
      this.updateLights(new THREE.Vector3());
      this.clouds.forEach(c => { (c.material as THREE.SpriteMaterial).opacity = 0.5; });
    } else {
      u.top.value.set('#20335e');
      u.bottom.value.set('#ffb27a');
      u.sunColor.value.set('#ffd8a0');
      u.sunDir.value.set(-0.85, 0.14, -0.35).normalize();
      this.sun.color.set('#ffb784');
      this.sun.intensity = 1.75;
      this.sun.position.set(46, 16, -26);
      this.sunDir.copy(this.sun.position).normalize();
      this.hemi.color.set('#8fa7d6');
      this.hemi.groundColor.set('#5a4752');
      this.hemi.intensity = 0.75;
      if (this.scene) this.scene.fog = new THREE.Fog('#e9a479', 40, 190);
      this.lampMats.forEach(m => { m.emissiveIntensity = 1.9; });
      this.hallLights.forEach(l => { l.intensity = 1.0; });
      this.updateLights(new THREE.Vector3());
      this.clouds.forEach(c => { (c.material as THREE.SpriteMaterial).opacity = 0.75; });
    }
  }

  get currentMood() { return this.mood; }

  /**
   * Держим «окно» теневой карты вокруг игрока.
   *
   * Раньше карта была растянута на весь двор и школьный двор целиком: одна
   * тень на 9 см. На лице и одежде это читалось как грязь и дыры. Теперь
   * окно 48×48 м едет за камерой, тексель ~4 см, и тень от волос ложится
   * туда, где ей место.
   */
  private followSun(at: THREE.Vector3) {
    if (!this.sun.castShadow) return;
    this.sun.target.position.set(at.x, 0, at.z);
    this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir, 60);
    this.sun.target.updateMatrixWorld();
    this.sun.updateMatrixWorld();
  }

  update(dt: number, cameraPos: THREE.Vector3) {
    this.time += dt;
    this.followSun(cameraPos);
    this.updateLights(cameraPos);
    // petals
    const pos = this.petalGeo.getAttribute('position') as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    for (let i = 0; i < this.petalData.length; i++) {
      const d = this.petalData[i];
      for (let k = 0; k < 3; k++) {
        const idx = (i * 3 + k) * 3;
        const t = this.time * d.speed + d.phase + k * 1.7;
        const fall = ((t * 0.35 + k * 0.33) % 1);
        arr[idx] = d.center.x + Math.cos(t * 0.8 + k) * d.radius + Math.sin(t * 1.6) * 0.3;
        arr[idx + 1] = d.height * (1 - fall) + 0.15;
        arr[idx + 2] = d.center.z + Math.sin(t * 0.7 + k * 2) * d.radius + Math.cos(t * 1.3) * 0.3;
      }
    }
    pos.needsUpdate = true;

    // clouds drift
    for (let i = 0; i < this.clouds.length; i++) {
      const c = this.clouds[i];
      c.position.x += dt * (0.6 + i * 0.08);
      if (c.position.x > 240) c.position.x = -240;
    }
    // keep sky centered on camera
    this.landmarks['sky'].position.copy(cameraPos);
  }
}
