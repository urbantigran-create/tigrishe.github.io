/**
 * Живое тело персонажа на базе CC0-ассета MakeHuman.
 *
 * Что это даёт по сравнению с процедурными капсулами в character.ts:
 * настоящая анатомия (плечи, грудь, лопатки, икры, кисти с пальцами) и
 * 163-костный скелет, который реально деформирует меш — не «палка на шарнирах».
 *
 * Геометрия лежит в public/models/mh/<id>.glb, собрана
 * scripts/blender/mh.py и ужата scripts/mh-bake.mjs.
 *
 * Ключевая деталь: все кости MakeHuman названы без разделителей
 * (`upperleg01L`, `lowerarm01L`, `wristL`) и их локальные оси хаотичны,
 * поэтому поза задаётся не через bone.rotation.x, а через поворот вокруг
 * МИРОВЫХ осей (X — вперёд/назад, Y — скрутка, Z — в стороны).
 * Привязка «мир → кость» считается один раз при загрузке.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { prepareCulling } from './bodyKit';

export type BodyId =
  | 'kai' | 'noah' | 'chips' | 'mimi' | 'van' | 'dawn' | 'bon'
  | 'kali' | 'msjackson' | 'maki' | 'coach' | 'studentA' | 'studentB' | 'studentC';

export interface BodyLook {
  /** Цвет кожи в hex — как в cast.ts, чтобы тело совпадало с руками и лицом. */
  skin: string;
  /** Свой материал-фабрика: игра передаёт toon(), тесты — обычный MeshStandard. */
  material?: (skin: string) => THREE.Material;
}

/** Куда смотрит персонаж в пространстве GLB: +Z. Совпадает с group.rotation.y игры. */
export const BODY_FORWARD = new THREE.Vector3(0, 0, 1);

const WORLD_X = new THREE.Vector3(1, 0, 0); // наклон вперёд/назад
const WORLD_Y = new THREE.Vector3(0, 1, 0); // поворот вокруг оси
const WORLD_Z = new THREE.Vector3(0, 0, 1); // разведение в стороны

const loader = new GLTFLoader();
const cache = new Map<string, Promise<THREE.Group>>();

/**
 * Очередь загрузки тел: не больше двух GLB одновременно.
 *
 * Игра создаёт всех персонажей сразу, и раньше это означало 13 параллельных
 * запросов на ~800 КБ каждый плюс столько же синхронных разборов GLTF — на
 * телефоне такой старт виден как «замерло на секунду и дёргается». Очередь
 * размазывает и сеть, и разбор по времени, а приоритет отдаётся тому, кто
 * попросил первым (игрок просит первым, поэтому его тело приходит сразу).
 */
const MAX_INFLIGHT = 2;
let inflight = 0;
const waiters: (() => void)[] = [];

function acquire(): Promise<void> {
  if (inflight < MAX_INFLIGHT) {
    inflight++;
    return Promise.resolve();
  }
  return new Promise((resolve) => waiters.push(() => { inflight++; resolve(); }));
}

function release() {
  inflight--;
  const next = waiters.shift();
  if (next) next();
}

/**
 * Сшивает нормали по совпадающим позициям — лечит шов «лица» на голове.
 *
 * Тело MakeHuman собрано из кусков: лицо вклеено отдельной плитой, и по её
 * контуру вершины продублированы с собственными нормалями. Для ту-шейдинга
 * это не мелочь: рамп срезает свет ступенями, и на границе плиты ступени
 * расходятся — в игре на лице виден ровный прямоугольник (он же не исчезал,
 * даже когда наклейка лица была скрыта — значит, дело было в сетке головы).
 *
 * Усредняем нормали вершин с одинаковыми координатами. Топология, индексы и
 * UV не меняются: правятся только значения normal, поэтому скиннинг и
 * остальные расчёты остаются как были. Участок ниже `fromY` не трогаем.
 */
export function weldNormals(geo: THREE.BufferGeometry, fromY: number) {
  const pos = geo.getAttribute('position');
  const nor = geo.getAttribute('normal');
  if (!pos || !nor) return 0;
  const buckets = new Map<string, number[]>();
  const key = (i: number) => {
    // 0.1 мм — с запасом мельче шага сетки, но крупнее шума float32
    const q = 1e4;
    return `${Math.round(pos.getX(i) * q)},${Math.round(pos.getY(i) * q)},${Math.round(pos.getZ(i) * q)}`;
  };
  for (let i = 0; i < pos.count; i++) {
    if (pos.getY(i) < fromY) continue;
    const k = key(i);
    const acc = buckets.get(k);
    if (acc) {
      acc[0] += nor.getX(i);
      acc[1] += nor.getY(i);
      acc[2] += nor.getZ(i);
      acc[3] += 1;
    } else {
      buckets.set(k, [nor.getX(i), nor.getY(i), nor.getZ(i), 1]);
    }
  }
  let touched = 0;
  for (let i = 0; i < pos.count; i++) {
    if (pos.getY(i) < fromY) continue;
    const acc = buckets.get(key(i));
    if (!acc || acc[3] < 2) continue;
    const len = Math.hypot(acc[0], acc[1], acc[2]) || 1;
    nor.setXYZ(i, acc[0] / len, acc[1] / len, acc[2] / len);
    touched++;
  }
  if (touched) nor.needsUpdate = true;
  return touched;
}

/** Загрузка GLB с кэшем: один файл — одна геометрия на всех клонов в сцене. */
export function loadBodyScene(id: BodyId | string, url?: string): Promise<THREE.Group> {
  const key = url ?? id;
  let hit = cache.get(key);
  if (!hit) {
    hit = acquire()
      .then(
        () =>
          new Promise<THREE.Group>((resolve, reject) => {
            loader.load(
              url ?? `models/mh/${id}.glb`,
              (gltf) => resolve(gltf.scene),
              undefined,
              (err) => reject(new Error(`не удалось загрузить тело ${id}: ${String(err)}`)),
            );
          }),
      )
      .finally(() => release());
    cache.set(key, hit);
  }
  return hit;
}

interface Driver {
  bone: THREE.Bone;
  rest: THREE.Quaternion;
  /** q_parent_rest⁻¹ — переводит мировой поворот в локальный для этой кости. */
  toLocal: THREE.Quaternion;
  fromLocal: THREE.Quaternion;
}

export class HumanBody {
  readonly root = new THREE.Group();
  readonly mesh: THREE.SkinnedMesh;
  readonly bones = new Map<string, THREE.Bone>();
  readonly id: string;

  private drivers = new Map<string, Driver>();
  /** угол rest-позы руки от вертикали, радианы */
  private armOffset = 0.78;
  private q = new THREE.Quaternion();
  private tmpQ = new THREE.Quaternion();
  private phase = Math.random() * Math.PI * 2;

  private constructor(id: string, scene: THREE.Group, look: BodyLook) {
    this.id = id;
    this.root.name = `body-${id}`;

    const skinned = scene.getObjectByProperty('isSkinnedMesh', true) as THREE.SkinnedMesh | undefined;
    if (!skinned) throw new Error(`${id}: в GLB нет SkinnedMesh`);
    this.mesh = skinned;

    // клонируем через root, чтобы у каждого персонажа были свои кости
    this.root.add(scene);
    scene.traverse((o) => {
      const bone = o as THREE.Bone;
      if (bone.isBone) this.bones.set(bone.name, bone);
    });

    const material = look.material
      ? look.material(look.skin)
      : new THREE.MeshStandardMaterial({ color: new THREE.Color(look.skin), roughness: 0.6 });
    this.mesh.material = material;
    // Шов «лица» на голове: сшиваем нормали верхней части (голова + шея).
    // Если порог не сработал (нестандартные координаты), ничего не ломается.
    const bbox = new THREE.Box3().setFromBufferAttribute(this.mesh.geometry.getAttribute('position') as THREE.BufferAttribute);
    if (Number.isFinite(bbox.max.y) && Number.isFinite(bbox.min.y)) {
      const h = bbox.max.y - bbox.min.y;
      const fromY = bbox.max.y - h * 0.17;
      weldNormals(this.mesh.geometry, fromY);
    }
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    // скиннинг выходит за bind-позу — расширяем сферу, но отсечение оставляем
    prepareCulling(this.mesh);

    this.indexDrivers();
    this.root.updateMatrixWorld(true);
    this.measureArms();
    this.pose(0, false, 0);
  }

  /** Браузер: тянет public/models/mh/<id>.glb (с кэшем на всю сессию). */
  static async load(id: BodyId | string, look: BodyLook, url?: string): Promise<HumanBody> {
    return HumanBody.build(id, await loadBodyScene(id, url), look);
  }

  /** Тесты и предзагрузка: готовый ArrayBuffer (Node не умеет относительные fetch). */
  static async fromArrayBuffer(id: BodyId | string, look: BodyLook, data: ArrayBuffer): Promise<HumanBody> {
    const scene = await new Promise<THREE.Group>((resolve, reject) =>
      loader.parse(data, '', (gltf) => resolve(gltf.scene), reject),
    );
    return HumanBody.build(id, scene, look);
  }

  private static async build(id: BodyId | string, scene: THREE.Group, look: BodyLook): Promise<HumanBody> {
    // SkeletonUtils.clone сохраняет связку bones ↔ skeleton при клонировании
    const { clone } = await import('three/examples/jsm/utils/SkeletonUtils.js');
    return new HumanBody(id, clone(scene) as THREE.Group, look);
  }

  private indexDrivers() {
    for (const name of [
      'upperleg01L', 'upperleg01R', 'lowerleg01L', 'lowerleg01R', 'footL', 'footR',
      'upperarm01L', 'upperarm01R', 'lowerarm01L', 'lowerarm02L', 'lowerarm01R', 'lowerarm02R',
      'clavicleL', 'clavicleR', 'spine01', 'spine02', 'spine03', 'spine04', 'spine05',
      'neck01', 'neck02', 'head',
    ]) {
      const bone = this.bones.get(name);
      if (!bone) continue;
      const rest = bone.quaternion.clone();
      const parentQ = new THREE.Quaternion();
      (bone.parent as THREE.Bone | null)?.getWorldQuaternion(parentQ);
      const fromLocal = parentQ.clone().invert();
      this.drivers.set(name, { bone, rest, toLocal: fromLocal, fromLocal: parentQ });
    }
  }

  /** Поворот кости вокруг мировой оси — читаемо и не зависит от её локальных осей. */
  private spin(name: string, axis: THREE.Vector3, angle: number) {
    const d = this.drivers.get(name);
    if (!d || Math.abs(angle) < 1e-6) return;
    this.q.setFromAxisAngle(axis, angle);
    d.bone.quaternion.copy(d.toLocal).multiply(this.q).multiply(d.fromLocal).multiply(d.rest);
  }

  /** Сложение двух поворотов для одной кости (иначе второй затрёт первый). */
  private spin2(name: string, a1: THREE.Vector3, ang1: number, a2: THREE.Vector3, ang2: number) {
    const d = this.drivers.get(name);
    if (!d) return;
    this.q.setFromAxisAngle(a1, ang1);
    this.tmpQ.setFromAxisAngle(a2, ang2);
    this.q.multiply(this.tmpQ);
    d.bone.quaternion.copy(d.toLocal).multiply(this.q).multiply(d.fromLocal).multiply(d.rest);
  }

  resetPose() {
    for (const d of this.drivers.values()) d.bone.quaternion.copy(d.rest);
  }

  /**
   * Поза на кадр. `moving` — идёт/бежит, `speed` в м/с.
   * Базовый силуэт: руки опущены из A-позы, локти чуть согнуты — так стоит человек,
   * а не манекен из каталога.
   */
  pose(dt: number, moving: boolean, speed = 0) {
    const run = Math.min(1, speed / 5.2);
    const walk = moving ? Math.min(1, 0.35 + speed * 0.2) : 0;
    this.phase += dt * (moving ? 6.2 + run * 5.5 : 1.4);
    const t = this.phase;
    const s = Math.sin(t);
    const c = Math.cos(t);

    this.resetPose();

    // руки вниз: только недостающий до вертикали угол rest-позы
    const down = Math.max(0, this.armOffset - 0.12) + walk * 0.03;
    this.spin('upperarm01L', WORLD_Z, -down);
    this.spin('upperarm01R', WORLD_Z, down);
    const elbow = 0.1 - walk * 0.35;
    this.spin('lowerarm01L', WORLD_X, elbow);
    this.spin('lowerarm01R', WORLD_X, elbow);

    // ноги: бедро вперёд-назад, колено сгибается только назад
    const swing = (0.30 + run * 0.16) * walk;
    this.spin2('upperleg01L', WORLD_X, -s * swing, WORLD_Z, -0.03);
    this.spin2('upperleg01R', WORLD_X, s * swing, WORLD_Z, 0.03);
    this.spin('lowerleg01L', WORLD_X, Math.max(0, Math.sin(t - 1.1)) * (0.85 + run * 0.55) * walk);
    this.spin('lowerleg01R', WORLD_X, Math.max(0, Math.sin(t - 1.1 + Math.PI)) * (0.85 + run * 0.55) * walk);
    this.spin('footL', WORLD_X, -Math.max(0, Math.sin(t - 2.0)) * 0.35 * walk);
    this.spin('footR', WORLD_X, -Math.max(0, Math.sin(t - 2.0 + Math.PI)) * 0.35 * walk);

    // руки в противофазе ногам
    const armSwing = s * (0.42 + run * 0.3) * walk;
    this.spin2('upperarm01L', WORLD_X, armSwing, WORLD_Z, -down);
    this.spin2('upperarm01R', WORLD_X, -armSwing, WORLD_Z, down);
    this.spin('lowerarm01L', WORLD_X, elbow - Math.max(0, -armSwing) * 0.7);
    this.spin('lowerarm01R', WORLD_X, elbow - Math.max(0, armSwing) * 0.7);

    // корпус: лёгкий наклон вперёд на бегу, покачивание бёдер и плеч
    this.spin('spine01', WORLD_X, walk * (0.05 + run * 0.12) + Math.sin(t * 1.6) * 0.008 * (1 - walk));
    this.spin('spine03', WORLD_Y, s * 0.05 * walk);
    this.spin('spine04', WORLD_Y, -s * 0.04 * walk);
    this.spin('neck01', WORLD_X, -walk * (0.03 + run * 0.1));
    this.spin2('head', WORLD_Y, -s * 0.04 * walk, WORLD_X, Math.sin(t * 1.1) * 0.012 - walk * 0.02);

    // дыхание в покое
    if (!walk) {
      const breathe = Math.sin(t * 0.9) * 0.01;
      this.spin('spine03', WORLD_X, breathe);
      this.spin('clavicleL', WORLD_Z, -breathe * 0.8);
      this.spin('clavicleR', WORLD_Z, breathe * 0.8);
    }

    // вертикальное покачивание корпуса на шаге
    this.root.position.y = moving ? Math.abs(s) * (0.008 + run * 0.03) : Math.sin(t * 0.9) * 0.004;
    this.root.rotation.z = c * 0.01 * walk;
  }

  /**
   * У разных базовых мешей MakeHuman руки в rest-позе висят по-разному: где-то
   * это A-поза (руки в стороны), где-то уже опущены вниз. Меряем угол между
   * плечом-локтем и вертикалью, чтобы `pose()` дожимал руки вниз ровно на
   * недостающий угол — иначе у части персонажей кисти уезжали к животу.
   */
  measureArms() {
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const up = this.bones.get('upperarm01L');
    const lo = this.bones.get('lowerarm01L');
    if (!up || !lo) return;
    this.root.updateMatrixWorld(true);
    up.getWorldPosition(a);
    lo.getWorldPosition(b);
    const dir = b.sub(a).normalize();
    const angle = Math.acos(Math.min(1, Math.max(-1, -dir.y)));
    this.armOffset = angle;
  }

  /** Отдельная поза руки поверх шага — бросок в баскетболе, приветствие. */
  setArmPose(side: 'L' | 'R', pitch: number, abduct: number) {
    const suffix = side;
    const sign = side === 'L' ? -1 : 1;
    this.spin2(`upperarm01${suffix}`, WORLD_X, pitch, WORLD_Z, sign * abduct);
  }

  /** Поворот головы вокруг вертикали — взгляд на игрока, не разворачивая тело. */
  setHeadYaw(yaw: number) {
    this.spin('neck02', WORLD_Y, yaw * 0.45);
    this.spin('head', WORLD_Y, yaw * 0.55);
  }

  /**
   * Мировая позиция кости, приведённая к локальным координатам корня.
   * Именно `position` кости брать нельзя: она относительна родителю, а не телу.
   */
  boneLocal(name: string): THREE.Vector3 | null {
    const bone = this.bones.get(name);
    if (!bone) return null;
    this.root.updateMatrixWorld(true);
    const v = new THREE.Vector3();
    bone.getWorldPosition(v);
    return this.root.worldToLocal(v);
  }

  /** Мировая позиция головы — к ней крепятся волосы, лицо, очки. */
  headAnchor(target = new THREE.Vector3()): THREE.Vector3 {
    const head = this.bones.get('head');
    if (!head) return target.set(0, 1.65, 0);
    head.getWorldPosition(target);
    return target;
  }

  dispose() {
    this.root.removeFromParent();
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose?.();
  }
}
