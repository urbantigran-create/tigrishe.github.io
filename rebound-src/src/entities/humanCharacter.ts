/**
 * Персонаж игры на живом теле MakeHuman.
 *
 * Тело — скиннированный GLB (`public/models/mh/*.glb`). Одежда, волосы и лицо
 * надеваются на него как «слепки» с той же поверхности (см. bodyKit.ts),
 * поэтому сидят по анатомии и деформируются тем же скелетом. Это и есть ответ
 * на «очеловечить»: скелет настоящий, силуэт человеческий, одежда не режется.
 *
 * Публичный API повторяет старый Character, чтобы игра переключилась без правок
 * логики: group, shadow, update, setEmotion, setMouth, setTalking, stopTalking,
 * lookAtPoint, faceTowards, wave, shootPose, height, options.
 */
import * as THREE from 'three';
import { flat, toon } from './anime';
import { FaceAtlas, type Emotion, type MouthShape } from './animeFace';
import { buildFacePatch, buildGarment, indexBody, type BodyIndex } from './bodyKit';
import { HumanBody, type BodyId } from './mhBody';
import type { CharacterOptions } from './character';
import { Character } from './character';

interface BodyMetrics {
  height: number;
  chinY: number;
  crownY: number;
  eyeY: number;
  eyeDist: number;
  hipY: number;
  waistY: number;
  kneeY: number;
  shoulderY: number;
  headFrontZ: number;
  headCenter: THREE.Vector3;
}

function metricsOf(body: HumanBody, height: number, info: BodyIndex): BodyMetrics {
  const headBox = new THREE.Box3();
  for (let i = 0; i < info.pos.length; i++) if (info.bone[i] === 'head') headBox.expandByPoint(info.pos[i]);
  const measuredChin = headBox.isEmpty() ? 0 : headBox.min.y;
  const measuredCrown = headBox.isEmpty() ? 0 : headBox.max.y;
  const at = (name: string) => body.boneLocal(name) ?? new THREE.Vector3();
  const eyeL = at('eyeL');
  const eyeR = at('eyeR');
  const jaw = at('jaw');
  const hip = at('spine05');
  const knee = at('lowerleg01L');
  const shoulder = at('shoulder01L');
  const neck = at('neck01');
  return {
    height,
    chinY: measuredChin || jaw.y || height * 0.862,
    crownY: measuredCrown || height * 0.965,
    eyeY: eyeL.y || height * 0.925,
    eyeDist: Math.abs(eyeR.x - eyeL.x) || 0.063,
    hipY: hip.y || height * 0.53,
    waistY: (hip.y || height * 0.53) + height * 0.055,
    kneeY: knee.y || height * 0.28,
    shoulderY: shoulder.y || height * 0.82,
    headFrontZ: 0.09,
    headCenter: neck.clone(),
  };
}

export class HumanCharacter {
  readonly group = new THREE.Group();
  readonly options: CharacterOptions;
  readonly height: number;
  shadow: THREE.Mesh;

  /** Тело; появляется после загрузки GLB. */
  rig: HumanBody | null = null;
  /** Загрузилось ли живое тело (false — работает запасная процедурная модель). */
  ready = false;
  /** Сработает, если GLB не загрузился — игра успеет показать старую модель. */
  onError: ((err: unknown) => void) | null = null;

  shootPose = 0;

  private id: string;
  private face: FaceAtlas;
  private faceMesh: THREE.Mesh | null = null;
  private faceCache = new Map<string, THREE.CanvasTexture>();
  private mouthShape: MouthShape = 'closed';
  private mouthTimer = 0;
  private talkT = 0;
  private waveT = 0;
  private blinkIn = 2.4 + Math.random() * 3;
  private blinkFor = 0;
  private emotion: Emotion = 'neutral';
  metrics: BodyMetrics | null = null;
  private lookPoint: THREE.Vector3 | null = null;
  private fallback: Character | null = null;
  private t = Math.random() * 5;

  private source: ArrayBuffer | null;

  constructor(id: string, options: CharacterOptions, source?: ArrayBuffer) {
    this.id = id;
    this.source = source ?? null;
    this.options = options;
    this.height = options.height ?? 1.72;

    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(0.42, 24), flat('#0b0f18', { opacity: 0.34 }));
    this.shadow.name = 'shadow';
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = 0.014;
    this.group.add(this.shadow);

    const eye = options.eye ?? '#5fbfe8';
    const eyeDark = options.eyeDark ?? '#23507f';
    this.face = new FaceAtlas(options.hair + eye + id, {
      skin: options.skin,
      brow: options.hairShade ?? options.hair,
      eye,
      eyeDark,
      lash: options.lash ?? '#2a2030',
      mouth: options.mouth ?? '#a34a63',
      blush: options.blush ?? '#ff8fa8',
      freckles: options.freckles,
      glasses: options.glasses,
      bandaid: options.bandaid,
    });

    void this.assemble();
  }

  // ── сборка ────────────────────────────────────────────────────────────────
  private async assemble() {
    try {
      const look = { skin: this.options.skin, material: (skin: string) => toon(skin) };
      const body = this.source
        ? await HumanBody.fromArrayBuffer(this.id, look, this.source)
        : await HumanBody.load(this.id as BodyId, look);
      this.rig = body;
      this.ready = true;
      this.group.add(body.root);
      this.shadow.visible = true;
      // ростовое масштабирование больше не нужно: тело уже нужного роста
      const box = new THREE.Box3().setFromObject(body.mesh);
      this.metrics = metricsOf(body, box.max.y - box.min.y, indexBody(body.mesh));

      this.dress(body);
      this.buildFace(body);
      this.buildHair(body);
      this.buildAccessories(body);
      body.pose(0, false, 0);
    } catch (err) {
      // не оставляем игрока без персонажа: собираем старую процедурную модель
      console.warn(`[human] тело ${this.id} не загрузилось, беру процедурный запас`, err instanceof Error ? err.stack : err);
      this.onError?.(err);
      this.fallback = new Character(this.options);
      this.shadow.visible = false;
      this.group.add(this.fallback.group);
    }
  }

  private dress(body: HumanBody) {
    const o = this.options;
    const m = this.metrics!;
    const src = body.mesh;
    const h = m.height;
    const torsoLo = o.shorts ? m.hipY - h * 0.02 : m.hipY + h * 0.03;
    const sleeve = o.sleeve ?? 'short';

    const topMat = toon(o.top);
    const add = (mesh: THREE.SkinnedMesh | null) => {
      if (mesh) body.root.add(mesh);
      else console.warn('[dress] пустая деталь одежды');
    };

    // верх: торс + (по покрою) рукава
    add(
      buildGarment(src, {
        name: 'top',
        material: topMat,
        thickness: 0.009,
        coverage: (i, info) => {
          const region = info.region[i];
          const y = info.pos[i].y;
          if (region === 'torso') {
            const neckCut = y < m.shoulderY + h * 0.055 ? 1 : 0;
            const hem = Math.min(1, Math.max(0, (y - torsoLo) / (h * 0.03)));
            return neckCut * hem;
          }
          if (region === 'arm' || region === 'hand') {
            const bone = info.bone[i];
            // плечо и ключица — всегда часть рубашки, иначе на плечах дыры
            const yoke = bone.startsWith('clavicle') || bone.startsWith('shoulder01');
            if (yoke) return 1;
            const isUpper = bone.startsWith('upperarm');
            const isFore = bone.startsWith('lowerarm');
            const isHand = region === 'hand' || bone.startsWith('wrist');
            if (isHand) return 0;
            if (sleeve === 'long') return isUpper || isFore ? 1 : 0;
            return isUpper ? 1 : 0;
          }
          return 0;
        },
      }),
    );

    // низ: шорты, брюки или юбка
    const bottomMat = toon(o.bottom);
    const skirt = !!o.skirt;
    const pants = !!o.pants && !o.shorts;
    const shortsHem = m.kneeY + h * (o.shorts ? 0.075 : 0.03);
    add(
      buildGarment(src, {
        name: 'bottom',
        material: bottomMat,
        thickness: skirt ? 0.014 : 0.01,
        coverage: (i, info) => {
          const region = info.region[i];
          const y = info.pos[i].y;
          // низ таза у MakeHuman принадлежит кости spine05 (это «торс»),
          // и без него у шорт получается дыра в паху
          const hipZone = region === 'torso' && y < m.waistY - h * 0.01;
          if (region !== 'leg' && !hipZone) return 0;
          const belowTop = y < m.waistY + h * 0.02 ? 1 : 0;
          if (!o.shorts && !pants && !skirt) return 0;
          if (pants) return belowTop;
          const hem = skirt ? m.hipY - h * 0.06 : shortsHem;
          return belowTop * Math.min(1, Math.max(0, (y - hem) / (h * 0.04)));
        },
        displace: skirt
          ? (v, i, info) => {
              const y = info.pos[i].y;
              const flare = Math.max(0, (m.hipY - y) / (h * 0.35));
              v.x *= 1 + flare * 0.35;
              v.z *= 1 + flare * 0.35;
            }
          : undefined,
      }),
    );

    // носки и обувь
    if (o.socks) {
      add(
        buildGarment(src, {
          name: 'socks',
          material: toon(o.socks),
          thickness: 0.007,
          coverage: (i, info) => {
            if (info.region[i] === 'foot') return 1;
            if (info.region[i] !== 'leg') return 0;
            const y = info.pos[i].y;
            const low = m.kneeY - h * 0.16;
            return Math.min(1, Math.max(0, (low + h * 0.05 - y) / (h * 0.05)));
          },
        }),
      );
    }
    add(
      buildGarment(src, {
        name: 'shoes',
        material: toon(o.shoes),
        thickness: 0.016,
        coverage: (i, info) => {
          if (info.region[i] === 'foot') return 1;
          if (info.region[i] !== 'leg') return 0;
          const y = info.pos[i].y;
          return Math.min(1, Math.max(0, (h * 0.075 - y) / (h * 0.03)));
        },
      }),
    );
  }

  private buildFace(body: HumanBody) {
    const m = this.metrics!;
    const info: BodyIndex = indexBody(body.mesh);

    // габариты головы по вершинам, которые двигает кость head
    const box = new THREE.Box3();
    for (let i = 0; i < info.pos.length; i++) {
      if (info.bone[i] === 'head') box.expandByPoint(info.pos[i]);
    }
    if (box.isEmpty()) return;
    const frontZ = box.max.z;

    // лицо: от подбородка до макушки. Атлас 512 px рисует глаза на 48 % высоты,
    // а глаза в жизни стоят на ~51 % — расхождение 3 %, это 6 мм, не видно.
    // Ключевое: глаза в атласе стоят на 48 % высоты, поэтому высоту заплатки
    // выводим из расстояния «подбородок → глаза», а не из габарита головы:
    // иначе глаза уезжают на лоб.
    const chin = m.chinY;
    const crown = Math.max(m.crownY, m.eyeY + 0.02);
    const heightPx = Math.max(0.09, (m.eyeY - chin) / 0.48);
    // ширина: в атласе глаза на ±0.1855 ширины, значит W = межзрачковое / 0.371
    const widthPx = Math.max(0.1, m.eyeDist / 0.371);
    const center = new THREE.Vector3(0, (chin + crown) / 2, frontZ);

    const faceMesh = buildFacePatch(body.mesh, {
      center,
      width: widthPx,
      height: heightPx,
      lift: 0.005,
      material: new THREE.MeshBasicMaterial({
        map: this.faceTex('neutral', false, 'closed'),
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      }),
    });
    if (faceMesh) {
      body.root.add(faceMesh);
      this.faceMesh = faceMesh;
    }

    // Рот рисуем прямо в атлас лица: отдельная наклейка на щеке выглядела
    // как белый прямоугольник, а так лип-синк работает внутри одной текстуры.
  }

  /**
   * Лицо + рот одной текстурой. Атлас рисующий глаза/брови, и маленький
   * атлас рта (192×96) совмещаются в 512×512 — по позиции рта в том же атласе.
   */
  private faceTex(emotion: Emotion, blink: boolean, mouth: MouthShape): THREE.CanvasTexture {
    const key = `${emotion}|${blink ? 1 : 0}|${mouth}`;
    const hit = this.faceCache.get(key);
    if (hit) return hit;
    const base = this.face.texture(emotion, blink).image as CanvasImageSource;
    const lips = this.face.mouth(mouth).image as CanvasImageSource;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, 512, 512);
    // глаза в атласе нарисованы «аниме»-крупными; на реальном черепе это
    // выглядит как глаза по всему лицу, поэтому ужимаем спрайт к линии глаз
    const eyeAtlas = 266;
    const k = 0.78;
    ctx.save();
    ctx.translate(256, eyeAtlas);
    ctx.scale(k, k);
    ctx.translate(-256, -eyeAtlas);
    ctx.drawImage(base, 0, 0, 512, 512);
    ctx.restore();
    // В атласе уже нарисован рот на «старом» стилизованном черепе; на реальной
    // голове он оказывается выше настоящего, поэтому убираем его и ставим губы
    // на анатомическое место.
    ctx.clearRect(96, 286, 320, 214);
    const w = 250;
    const h = 125;
    ctx.drawImage(lips, 256 - w / 2, 424 - h / 2, w, h);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    this.faceCache.set(key, tex);
    return tex;
  }

  private buildHair(body: HumanBody) {
    const o = this.options;
    const m = this.metrics!;
    const h = m.height;
    const style = o.hairStyle;
    const long = style === 'long' || style === 'ponytail' || style === 'wavy';
    const bob = style === 'bob';

    const cap = buildGarment(body.mesh, {
      name: 'hair',
      material: toon(o.hair),
      thickness: style === 'spiky' ? 0.03 : 0.016,
      coverage: (i, info) => {
        if (info.region[i] !== 'head') return 0;
        const p = info.pos[i];
        // не залезаем на лицо: передняя часть ниже бровей — это лоб и глаза
        const browY = m.eyeY + (m.eyeY - m.chinY) * 0.28;
        if (p.y < (bob ? m.chinY + h * 0.02 : browY)) return 0;
        const side = Math.abs(p.x);
        if (p.y < browY + 0.02 && p.z > 0.015 && side < 0.075) return 0;
        return 1;
      },
    });
    if (cap) body.root.add(cap);

    // длинные пряди: полотно за затылком до лопаток, качается вместе с головой
    if (long) {
      const sheet = this.hairSheet(body, long);
      body.root.add(sheet);
    }
    if (style === 'spiky') {
      for (let k = 0; k < 7; k++) {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.09, 5), toon(o.hair));
        const a = (k / 7) * Math.PI * 2;
        cone.position.set(Math.cos(a) * 0.055, m.eyeY + (m.eyeY - m.chinY) * 0.7, -0.03 + Math.sin(a) * 0.03);
        cone.rotation.z = Math.cos(a) * 0.5;
        cone.rotation.x = -0.2 + Math.sin(a) * 0.3;
        this.attachToHead(body, cone);
      }
    }
  }

  /** Полотно волос за спиной: у понетала — узкое и длинное, у длинных — широкое. */
  private hairSheet(body: HumanBody, long: boolean): THREE.Mesh {
    const o = this.options;
    const m = this.metrics!;
    const h = m.height;
    const top = m.eyeY + (m.eyeY - m.chinY) * 0.25;
    const bottom = long ? Math.max(m.hipY + h * 0.02, m.shoulderY - h * 0.16) : m.chinY;
    const wide = o.hairStyle === 'ponytail' ? 0.05 : 0.1;
    const geo = new THREE.PlaneGeometry(wide * 2, top - bottom, 6, 10);
    const pos = geo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const k = (y + (top - bottom) / 2) / (top - bottom); // 0 низ, 1 верх
      const curve = Math.cos((x / wide) * Math.PI * 0.5);
      pos.setZ(i, -0.055 - curve * 0.045 + (1 - k) * 0.02);
      pos.setY(i, y + (top + bottom) / 2);
      pos.setX(i, x * (1 + (1 - k) * 0.28));
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    // полотно на 100 % принадлежит кости головы — волосы живут вместе с ней
    const headIndex = body.mesh.skeleton.bones.findIndex((b) => b.name === 'head');
    const idx = new Uint16Array(pos.count * 4);
    const wgt = new Float32Array(pos.count * 4);
    for (let i = 0; i < pos.count; i++) {
      idx[i * 4] = Math.max(0, headIndex);
      wgt[i * 4] = 1;
    }
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(idx, 4));
    geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(wgt, 4));
    // индекс у PlaneGeometry уже правильный — переписывать его нельзя,
    // иначе треугольники собираются из случайных вершин
    const mesh = new THREE.SkinnedMesh(geo, toon(o.hairHighlight ?? o.hair, { doubleSide: true }));
    mesh.bind(body.mesh.skeleton, body.mesh.bindMatrix);
    mesh.frustumCulled = false;
    mesh.name = 'hair-sheet';
    return mesh;
  }

  /** Прикрепить объект к кости головы, переведя мировые координаты в локальные. */
  private attachToHead(body: HumanBody, obj: THREE.Object3D) {
    const head = body.bones.get('head');
    if (!head) return;
    body.root.updateMatrixWorld(true);
    const world = obj.position.clone();
    head.worldToLocal(world);
    head.add(obj);
    obj.position.copy(world);
    obj.scale.multiplyScalar(1 / (this.group.scale.x || 1));
  }

  private buildAccessories(body: HumanBody) {
    const o = this.options;
    const m = this.metrics!;
    const h = m.height;

    if (o.cap) {
      const capMat = toon(o.cap);
      const crown = new THREE.Mesh(new THREE.SphereGeometry(0.098, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), capMat);
      crown.position.set(0, m.eyeY + 0.075, -0.005);
      const brim = new THREE.Mesh(new THREE.CircleGeometry(0.082, 20, 0, Math.PI), toon(o.capBrim ?? o.cap));
      brim.rotation.x = -Math.PI / 2 + 0.18;
      brim.position.set(0, m.eyeY + 0.045, 0.075);
      this.attachToHead(body, crown);
      this.attachToHead(body, brim);
    }

    if (o.headband) {
      const band = new THREE.Mesh(
        new THREE.TorusGeometry(0.088, 0.012, 8, 24, Math.PI * 1.15),
        toon(o.headband),
      );
      band.rotation.set(Math.PI / 2 + 0.35, 0, 0);
      band.position.set(0, m.eyeY + 0.028, 0.008);
      this.attachToHead(body, band);
    }

    if (o.flower) {
      const flower = new THREE.Group();
      for (let i = 0; i < 5; i++) {
        const petal = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), flat(o.flower));
        const a = (i / 5) * Math.PI * 2;
        petal.position.set(Math.cos(a) * 0.02, Math.sin(a) * 0.02, 0);
        petal.scale.set(1, 1, 0.4);
        flower.add(petal);
      }
      flower.position.set(0.086, m.eyeY + 0.03, 0.005);
      flower.rotation.y = 0.5;
      this.attachToHead(body, flower);
    }

    if (o.headphones) {
      const bandMat = toon('#2b2f3a');
      const arc = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.011, 8, 22, Math.PI), bandMat);
      arc.rotation.set(0, 0, 0);
      arc.position.set(0, m.eyeY + 0.02, -0.01);
      this.attachToHead(body, arc);
      for (const side of [-1, 1]) {
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.03, 14), bandMat);
        cup.rotation.z = Math.PI / 2;
        cup.position.set(side * 0.1, m.eyeY - 0.005, 0);
        this.attachToHead(body, cup);
      }
    }

    if (o.accessory === 'camera') {
      const cam = new THREE.Group();
      const bodyBox = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.07, 0.05), flat('#2b2b33'));
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.035, 16), flat('#15151b'));
      lens.rotation.x = Math.PI / 2;
      lens.position.z = 0.04;
      cam.add(bodyBox, lens);
      cam.position.set(0, m.shoulderY - h * 0.1, 0.12);
      this.attachToHead(body, cam);
    }

    if (o.bag) {
      const bag = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.06), toon(o.bag));
      bag.position.set(m.eyeDist * 1.6, m.shoulderY - h * 0.14, 0.02);
      this.attachToHead(body, bag);
    }
  }

  // ── публичный API, как у Character ────────────────────────────────────────
  setEmotion(e: Emotion) {
    this.emotion = e;
    this.fallback?.setEmotion(e);
    this.refreshFace();
  }

  setMouth(shape: MouthShape) {
    if (this.mouthShape === shape) return;
    this.mouthShape = shape;
    this.refreshFace();
  }

  /** Перерисовать лицо: эмоция + мигание + форма губ в одной текстуре. */
  private refreshFace() {
    if (!this.faceMesh) return;
    const mat = this.faceMesh.material as THREE.MeshBasicMaterial;
    mat.map = this.faceTex(this.emotion, this.blinkFor > 0, this.mouthShape);
    mat.needsUpdate = true;
  }

  setTalking(talking: boolean) {
    this.fallback?.setTalking(talking);
    if (talking) {
      this.talkT = 2.2;
      this.mouthTimer = 0;
    }
  }

  stopTalking() {
    this.fallback?.stopTalking();
    this.talkT = 0;
    this.setMouth('closed');
  }

  wave() {
    this.fallback?.wave();
    this.waveT = 1.1;
  }

  lookAtPoint(target: THREE.Vector3 | null) {
    this.lookPoint = target;
  }

  faceTowards(target: THREE.Vector3, dt: number, rate = 6) {
    const dx = target.x - this.group.position.x;
    const dz = target.z - this.group.position.z;
    if (dx * dx + dz * dz < 0.0004) return;
    const want = Math.atan2(dx, dz);
    let diff = want - this.group.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    this.group.rotation.y += diff * Math.min(1, dt * rate);
  }

  update(dt: number, moving: boolean, speed = 0) {
    this.t += dt;
    const body = this.rig;
    if (!body) {
      this.fallback?.update(dt, moving, speed);
      return;
    }
    body.pose(dt, moving, speed);

    // бросок в баскетболе и приветствие — поверх обычной позы
    if (this.shootPose > 0) {
      const k = this.shootPose;
      body.setArmPose('R', -2.3 * k, 0.35 * k);
      body.setArmPose('L', -2.0 * k, 0.3 * k);
    }
    if (this.waveT > 0) {
      this.waveT = Math.max(0, this.waveT - dt);
      const k = Math.sin((1 - this.waveT / 1.1) * Math.PI);
      body.setArmPose('R', -0.4 * k, 1.5 * k);
    }

    // взгляд на игрока живёт на шее, а не на всём теле
    if (this.lookPoint && this.faceMesh) {
      const local = this.group.worldToLocal(this.lookPoint.clone());
      const yaw = Math.max(-0.5, Math.min(0.5, Math.atan2(local.x, local.z)));
      body.setHeadYaw(yaw * 0.6);
    }

    // мигание
    this.blinkIn -= dt;
    if (this.blinkIn <= 0) {
      this.blinkIn = 2.4 + Math.random() * 4;
      this.blinkFor = 0.1;
      this.refreshFace();
    }
    if (this.blinkFor > 0) {
      this.blinkFor -= dt;
      if (this.blinkFor <= 0) this.refreshFace();
    }

    // лип-синк
    if (this.talkT > 0) {
      this.talkT -= dt;
      this.mouthTimer += dt;
      if (this.mouthTimer > 0.1) {
        this.mouthTimer = 0;
        const cycle: MouthShape[] = ['soft', 'closed', 'open', 'soft'];
        this.setMouth(cycle[Math.floor(Math.random() * cycle.length)]);
      }
    }
    this.shadow.visible = true;
  }

  dispose() {
    this.group.removeFromParent();
    this.face.dispose();
  }
}

export type HumanCharacterId = BodyId;
