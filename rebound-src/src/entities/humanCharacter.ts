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
import { buildFacePatch, buildGarment, indexBody, type BodyIndex, type BodyRegion } from './bodyKit';
import { buildHair as buildHairMesh, type HeadShape } from './hairKit';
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
  headBackZ: number;
  headHalfWidth: number;
  headCenter: THREE.Vector3;
}

/** Линейный переход 0..1 — границы одежды должны быть плавными, а не порогом. */
function ramp(x: number, lo: number, hi: number) {
  return Math.min(1, Math.max(0, (x - lo) / (hi - lo || 1e-6)));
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
    headFrontZ: headBox.isEmpty() ? 0.09 : headBox.max.z,
    headBackZ: headBox.isEmpty() ? -0.05 : headBox.min.z,
    headHalfWidth: headBox.isEmpty() ? 0.09 : Math.max(Math.abs(headBox.min.x), Math.abs(headBox.max.x)),
    headCenter: neck.clone(),
  };
}

export class HumanCharacter {
  readonly group = new THREE.Group();
  readonly options: CharacterOptions;
  readonly height: number;
  shadow: THREE.Mesh;

  /**
   * Дальний LOD: обводка гасится за 18 м (там её всё равно не видно), сама
   * модель остаётся. Возвращает true, если состояние поменялось.
   */
  setOutlines(on: boolean): boolean {
    if (this.outlinesOn === on) return false;
    this.outlinesOn = on;
    for (const m of this.outlines) m.visible = on;
    return true;
  }
  private outlinesOn = true;
  /** Низ верха одежды по высоте: нужен, чтобы считать глубину свободной посадки. */
  private topLoY = 0;

  /** Контурные копии мешей (инвертированный hull) — половина треугольников. */
  outlines: THREE.Mesh[] = [];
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
  /**
   * Одна текстура лица на персонажа, которую перерисовываем на месте.
   *
   * Раньше на каждое сочетание «эмоция × моргание × рот» создавался свой
   * canvas 512² и своя текстура: до 36 штук на человека, то есть до 36 МБ
   * видеопамяти на одного и до полугигабайта на каст, если все эмоции
   * покрутятся в диалогах. Теперь холст один, содержимое обновляется.
   */
  private faceCanvas: HTMLCanvasElement | null = null;
  private faceTexture: THREE.CanvasTexture | null = null;
  private faceKey = '';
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
      const look = { skin: this.options.skin, material: (skin: string) => toon(skin, { smooth: true }) };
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
      this.dressDetails(body);
      this.buildFace(body);
      this.buildHair(body);
      this.buildAccessories(body);
      body.pose(0, false, 0);
      // собираем обводки: на дальних дистанциях они стоят половину кадра,
      // а всё равно не читаются (это контурные копии мешей)
      this.outlines = [];
      this.group.traverse((o) => {
        if (o.userData?.outline) this.outlines.push(o as THREE.Mesh);
      });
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
    this.topLoY = torsoLo;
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
        // футболка — верхний слой над шортами, иначе край шорт прорезает подол.
        // Толщина выросла: на подростковых пропорциях (крупнее голова, уже
        // плечи) 13 мм не хватало, и грудь проступала сквозь ткань — на
        // светлой блузке это читалось как «без верха».
        thickness: 0.018,
        radial: 0.12,
        smoothCoverage: 2,
        displace: (v, i, info) => {
          const y = info.pos[i].y;
          // свободная посадка: шире к подолу, плотнее у ворота
          if (o.topLoose) {
            const t = Math.max(0, Math.min(1, (m.shoulderY - y) / (m.shoulderY - torsoLo)));
            const k = 1 + o.topLoose * (0.25 + 0.75 * t);
            v.x *= k;
            v.z *= k;
          }
          // Полосу груди специально НЕ уплощаем: попытка подтянуть ткань к
          // плоскости утопила её под кожу, и на блузе появилась «дыра» из
          // тела. Силуэт груди лучше ослаблять в самом теле (mh.py), а ткань
          // должна лежать поверх.
        },
        coverage: (i, info) => {
          const region0 = info.region[i];
          const y = info.pos[i].y;
          // у бёдер доминирует кость таза, то есть «нога»: без этого послабления
          // подол срезается ступенькой по бокам
          const region = region0 === 'leg' && y > torsoLo - h * 0.02 ? 'torso' : region0;
          // Ворот поднят к основанию шеи: при срезе на shoulderY+0.062h между
          // подбородком и плечами оставалась широкая полоса голой кожи, и
          // персонаж читался «без шеи, зато с декольте».
          const neckCut = ramp(m.shoulderY + h * 0.105 - y, 0, h * 0.02);
          if (region === 'torso') {
            const hem = ramp(y, torsoLo, torsoLo + h * 0.03);
            return neckCut * hem;
          }
          if (region === 'arm' || region === 'hand') {
            const bone = info.bone[i];
            // плечо и ключица — всегда часть рубашки, иначе на плечах дыры
            const yoke = bone.startsWith('clavicle') || bone.startsWith('shoulder01');
            // на плечах та же линия ворота, иначе ворот рвётся на стыке
            if (yoke) return neckCut;
            if (region === 'hand' || bone.startsWith('wrist')) return 0;
            // край рукава задаём по высоте вдоль висящей руки — так он выходит
            // ровным кольцом, а не по границе групп костей
            const end = sleeve === 'long' ? m.shoulderY - h * 0.40 : m.shoulderY - h * 0.145;
            return ramp(y - end, 0, h * 0.022);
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
        // 6 мм не хватало: вдоль голени сквозила кожа, брюки читались
        // «нарисованными» на ноге
        thickness: skirt ? 0.010 : 0.012,
        smoothCoverage: 2,
        coverage: (i, info) => {
          const region = info.region[i];
          const y = info.pos[i].y;
          // низ таза у MakeHuman принадлежит кости spine05 (это «торс»),
          // и без него у шорт получается дыра в паху
          const hipZone = region === 'torso' && y < m.waistY - h * 0.01;
          if (region !== 'leg' && !hipZone) return 0;
          const belowTop = ramp(m.waistY + h * 0.02 - y, 0, h * 0.014);
          if (!o.shorts && !pants && !skirt) return 0;
          if (pants) return belowTop;
          const hem = skirt ? m.hipY - h * 0.06 : shortsHem;
          return belowTop * ramp(y, hem, hem + h * 0.04);
        },
        displace: skirt
          ? (v, i, info) => {
              const y = info.pos[i].y;
              const flare = Math.max(0, (m.hipY - y) / (h * 0.35));
              v.x *= 1 + flare * 0.35;
              v.z *= 1 + flare * 0.35;
            }
          : pants && o.pantsLoose
            ? (v, i, info) => {
                // Джоггеры: расширяем книзу и в бёдрах, иначе брюки читаются
                // как легинсы, и мальчик в них выглядит девочкой.
                const y = info.pos[i].y;
                const t = Math.max(0, Math.min(1, (m.waistY - y) / (h * 0.5)));
                const k = 1 + o.pantsLoose! * (0.35 + 0.65 * t);
                v.x *= k;
                v.z *= k;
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

  /**
   * Детали костюма, которые и делают персонажа собой: расстёгнутая куртка или
   * кардиган поверх футболки, капюшон худи, матросский воротник, принт на груди,
   * бант, свисток. Всё — тонкие «слепки» с той же поверхности тела, поэтому
   * сидит по анатомии и тянется тем же скелетом.
   */
  private dressDetails(body: HumanBody) {
    const o = this.options;
    const m = this.metrics!;
    const h = m.height;
    const src = body.mesh;
    const info = indexBody(src);
    const add = (mesh: THREE.SkinnedMesh | null) => {
      if (mesh) body.root.add(mesh);
    };

    // верхняя одежда: пиджак (chips), кардиган (dawn, msjackson, maki), плед-рубашка (van)
    const outer = o.outfit === 'jacket' || o.outfit === 'cardigan' || o.plaid;
    if (outer) {
      const outerMat = o.plaid
        ? toon('#ffffff', { doubleSide: true, map: this.plaidTexture(o.accent ?? '#c96a33') })
        : toon(o.accent ?? o.top, { doubleSide: true });
      const sleeveLong = o.sleeve === 'long';
      add(
        buildGarment(src, {
          name: 'outerwear',
          material: outerMat,
          // Верхняя одежда должна лежать ПОВЕРХ футболки: у неё толщина 0.019
          // против 0.020 у низа, и они спорили за одну поверхность — пиджак
          // Chips и кардиган Dawn просвечивали только полосками по бокам, а
          // рубашка читалась «белой». Отсюда зазор в 1.6 см.
          // Зазор до базового слоя обязателен: при разнице меньше сантиметра
          // слои начинают «перемигиваться» и пиджак идёт пятнами от рубашки.
          thickness: 0.042,
          radial: 0,
          smoothCoverage: 2,
          uvMode: o.plaid ? 'planar' : 'atlas',
          uvScale: 5,
          coverage: (i, inf) => {
            const p = inf.pos[i];
            const region = inf.region[i];
            if (region === 'arm' && sleeveLong) {
              const bone = inf.bone[i];
              if (bone.startsWith('clavicle') || bone.startsWith('shoulder01')) return 1;
              const isUpper = bone.startsWith('upperarm');
              const isFore = bone.startsWith('lowerarm');
              // рукав куртки чуть короче манжеты футболки
              const cut = m.shoulderY - h * 0.30;
              const along = p.y - cut;
              if (!isUpper && !isFore) return 0;
              return Math.min(1, Math.max(0, along / (h * 0.03)));
            }
            if (region !== 'torso') return 0;
            if (p.y > m.shoulderY + h * 0.085) return 0;
            const bottom = ramp(p.y - (m.hipY + h * 0.015), 0, h * 0.02);
            if (bottom <= 0) return 0;
            // разрез по центру: плавный, иначе кромка идёт зигзагом по
            // треугольникам. У рубашки-пледа разрез шире — она носится
            // распахнутой поверх чёрной футболки.
            if (p.z > 0.01) {
              // Полы кардигана почти сходятся: при 22 мм разрез читался
              // широкой белой полосой футболки на всю грудь. Плед остаётся
              // распахнутым — он так и носится.
              const lo = o.plaid ? 0.036 : 0.010;
              // Рампа шире шага сетки тела (~15 мм): при 12 мм кромка разреза
              // попадала между вершинами и шла зигзагом.
              const gap = ramp(Math.abs(p.x), lo, lo + h * 0.012);
              return gap * bottom;
            }
            return bottom;
          },
        }),
      );
      // воротник-стойка по линии шеи
      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(m.eyeDist * 1.25, 0.016, 8, 24, Math.PI * 1.3),
        outerMat,
      );
      collar.rotation.set(Math.PI / 2 + 0.12, 0, -Math.PI * 0.15);
      collar.position.set(0, m.shoulderY + h * 0.03, -0.005);
      this.boneSpace(body, 'neck01').add(collar);
    }

    // капюшон худи: у kali это сама куртка, у kai — худи ПОД пиджаком
    if (o.outfit === 'hoodie' || o.hood) {
      // Капюшон принадлежит ХУДИ, а не пиджаку: у Kai `accent` — это тёмно-
      // синий пиджак, и капюшон красился в него, из-за чего за спиной висело
      // чёрное пятно вместо серо-голубого худи. У куртки-худи (kali) accent и
      // есть цвет куртки, там правило прежнее.
      const hoodMat = toon(o.outfit === 'hoodie' ? (o.accent ?? o.top) : o.top, { doubleSide: true });
      const neck = this.boneSpace(body, 'neck01');
      // Капюшон «под пиджаком» лежит СЗАДИ: полное кольцо вокруг шеи читалось
      // ортопедическим воротником. Дуга 1.35π с разрывом спереди + сдвиг назад
      // дают именно «худи надето», а не «шея в гипсе».
      const roll = new THREE.Mesh(
        new THREE.TorusGeometry(m.eyeDist * 1.16, 0.022, 8, 22, Math.PI * 1.35),
        hoodMat,
      );
      roll.rotation.x = Math.PI / 2;
      roll.rotation.z = Math.PI / 2 + Math.PI * 0.175;
      roll.position.set(0, m.shoulderY + h * 0.028, -0.012);
      neck.add(roll);
      const bag = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), hoodMat);
      bag.scale.set(m.eyeDist * 1.5, h * 0.075, 0.055);
      bag.position.set(0, m.shoulderY + h * 0.005, -0.075);
      neck.add(bag);
      if (!o.hood) {
      // карман-кенгуру: плоская накладка спереди
      const pocketY = m.hipY + h * 0.05;
      const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.085, 0.012), hoodMat);
      pocket.position.set(0, pocketY, this.clothZ(info, pocketY, 0.004));
      this.boneSpace(body, 'spine03').add(pocket);
      }
    }

    // матросский воротник (studentA)
    if (o.outfit === 'sailor') {
      const collarMat = toon(o.collar ?? o.accent ?? o.top, { doubleSide: true });
      const flap = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.012, 0.13), collarMat);
      flap.position.set(0, m.shoulderY + h * 0.035, -0.055);
      flap.rotation.x = -0.18;
      this.boneSpace(body, 'spine04').add(flap);
      for (const side of [-1, 1] as const) {
        const v = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.13, 0.012), collarMat);
        v.position.set(side * m.eyeDist * 0.55, m.shoulderY - h * 0.03, 0.098);
        v.rotation.z = side * 0.42;
        this.boneSpace(body, 'spine04').add(v);
      }
    }

    // принт на груди: смайлик у noah, «мордочка» у kai
    if (o.print === 'smiley' || o.print === 'tummy') {
      const tex = this.printTexture(o.print, o.accent ?? '#ffffff');
      const size = h * (o.print === 'smiley' ? 0.055 : 0.045);
      const plane = new THREE.Mesh(
        new THREE.PlaneGeometry(size, size),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
      );
      const y = m.shoulderY - h * 0.155;
      plane.position.set(0, y, this.clothZ(info, y, 0.006));
      this.boneSpace(body, 'spine03').add(plane);
    }

    // бант на воротнике (mimi)
    if (o.bow || o.ribbon) {
      const bowMat = flat(o.bow ?? o.ribbon ?? '#ffffff');
      const bow = new THREE.Group();
      for (const side of [-1, 1] as const) {
        const wing = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.05, 4), bowMat);
        wing.rotation.z = (side * Math.PI) / 2;
        wing.position.set(side * 0.024, 0, 0);
        wing.scale.set(1, 1, 0.45);
        bow.add(wing);
      }
      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 6), bowMat);
      bow.add(knot);
      const bowY = m.shoulderY - h * 0.045;
      bow.position.set(0, bowY, Math.max(0.07, this.clothZ(info, bowY, 0.006)));
      this.boneSpace(body, 'spine04').add(bow);
    }

    // фартук (maki): не коробка, а снова «слепок» тела спереди — тогда он
    // повторяет изгиб груди и живота, а не висит картонкой
    if (o.apron) {
      const mat = toon(o.apron, { doubleSide: true });
      const top = m.shoulderY - h * 0.135;
      const bottom = m.hipY - h * 0.03;
      add(
        buildGarment(src, {
          name: 'apron',
          material: mat,
          thickness: 0.023,
          coverage: (i, inf) => {
            if (inf.region[i] !== 'torso') return 0;
            const p = inf.pos[i];
            const vertical = Math.min(ramp(p.y, bottom, bottom + h * 0.02), ramp(top - p.y, 0, h * 0.02));
            if (vertical <= 0) return 0;
            if (p.z < -0.02) return 0; // только передняя половина
            const lateral = ramp(h * 0.085 - Math.abs(p.x), 0, h * 0.025);
            return vertical * lateral;
          },
        }),
      );
    }

    // свисток тренера
    if (o.whistle) {
      const cord = new THREE.Mesh(new THREE.TorusGeometry(m.eyeDist * 1.3, 0.004, 6, 20, Math.PI), toon('#e8e4d8'));
      cord.rotation.set(Math.PI / 2 + 0.1, 0, 0);
      cord.position.set(0, m.shoulderY + h * 0.01, 0);
      this.boneSpace(body, 'neck01').add(cord);
      const whistle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.045, 10), flat('#d8d2c4'));
      whistle.rotation.z = Math.PI / 2;
      whistle.position.set(m.eyeDist * 0.35, m.shoulderY - h * 0.05, 0.075);
      this.boneSpace(body, 'spine04').add(whistle);
    }
  }

  /** Самая выпирающая вперёд точка торса на заданной высоте — чтобы наклейки
   *  и карманы легли на ткань, а не утонули в ней. */
  private surfaceZ(info: BodyIndex, y: number, region: BodyRegion = 'torso'): number {
    let z = 0;
    for (let i = 0; i < info.pos.length; i++) {
      if (info.region[i] !== region) continue;
      if (Math.abs(info.pos[i].y - y) > 0.022) continue;
      z = Math.max(z, info.pos[i].z);
    }
    return z;
  }

  /** Полуширина тела на заданной высоте — чтобы вешать сумку на бок, а не в воздух. */
  private sideX(info: BodyIndex, y: number): number {
    let x = 0;
    for (let i = 0; i < info.pos.length; i++) {
      if (info.region[i] === 'arm' || info.region[i] === 'hand') continue;
      if (Math.abs(info.pos[i].y - y) > 0.035) continue;
      x = Math.max(x, Math.abs(info.pos[i].x));
    }
    return x;
  }

  /** Поверхность ткани на заданной высоте: тело + свободная посадка + толщина.
   *  Наклейки и аксессуары (принт, бант, камера, сумка) обязаны лечь НА ткань:
   *  на «свободной» блузе Mimi смещение до 15 % уносило бант внутрь, и на
   *  воротнике его просто не было видно. */
  private clothZ(info: BodyIndex, y: number, pad = 0.010): number {
    const m = this.metrics!;
    const loose = this.options.topLoose ?? 0;
    const span = Math.max(1e-4, m.shoulderY - this.topLoY);
    const t = Math.max(0, Math.min(1, (m.shoulderY - y) / span));
    const k = 1 + loose * (0.25 + 0.75 * t);
    return this.surfaceZ(info, y) * k + 0.012 + pad;
  }

  /** Клетка для рубашки: оранжевая основа, тёмные полосы в двух направлениях. */
  private plaidTexture(base: string): THREE.Texture {
    const size = 96;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);
    const dark = 'rgba(40,26,20,.55)';
    const mid = 'rgba(255,238,214,.35)';
    ctx.fillStyle = dark;
    for (const x of [0, size * 0.5]) ctx.fillRect(x, 0, size * 0.12, size);
    for (const y of [0, size * 0.5]) ctx.fillRect(0, y, size, size * 0.12);
    ctx.fillStyle = mid;
    for (const x of [size * 0.28, size * 0.78]) ctx.fillRect(x, 0, size * 0.05, size);
    for (const y of [size * 0.28, size * 0.78]) ctx.fillRect(0, y, size, size * 0.05);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  /** Текстура принта: круг с глазами и улыбкой. */
  private printTexture(kind: 'smiley' | 'tummy', color: string): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d')!;
    ctx.clearRect(0, 0, 128, 128);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(64, 64, 58, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(40,30,36,.85)';
    if (kind === 'smiley') {
      ctx.beginPath();
      ctx.arc(44, 52, 8, 0, Math.PI * 2);
      ctx.arc(84, 52, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(40,30,36,.85)';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(64, 64, 32, 0.25 * Math.PI, 0.75 * Math.PI);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(46, 54, 9, 0, Math.PI * 2);
      ctx.arc(82, 54, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(64, 84, 18, 12, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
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
      // Лицо — освещённая (туновая) наклейка, а не unlit-плоскость: она
      // повторяет нормали головы, поэтому свет и тень на ней совпадают с кожей,
      // и граница заплатки не видна.
      // alphaTest вместо прозрачности: пиксели атласа с нулевой альфой
      // отбрасываются, а не смешиваются. При обычном блендинге их чёрный цвет
      // усреднялся мипмапами в тёмную «пересыпь» по всей заплатке.
      material: Object.assign(
        toon('#ffffff', { map: this.faceTex('neutral', false, 'closed'), smooth: true }),
        { alphaTest: 0.06, depthWrite: true, polygonOffset: true, polygonOffsetFactor: -2 },
      ),
    });
    if (faceMesh) {
      // Наклейка обязана принимать тень: иначе лицо остаётся освещённым там,
      // где вся голова уже в тени (солнце сзади), и на коже виден светлый
      // прямоугольник — ровно по контуру заплатки.
      faceMesh.receiveShadow = true;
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
    if (!this.faceCanvas) {
      this.faceCanvas = document.createElement('canvas');
      this.faceCanvas.width = 512;
      this.faceCanvas.height = 512;
      const tex = new THREE.CanvasTexture(this.faceCanvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      // Мипмапы обязательны: атлас 512×512 натянут на лицо шириной ~200 px,
      // без мипмапов при минитфикации получалась «пересыпь» — всё лицо в
      // мелкую сетку, и заплатка читалась грязным прямоугольником.
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = true;
      tex.anisotropy = 4;
      tex.premultiplyAlpha = true;
      this.faceTexture = tex;
    }
    const tex = this.faceTexture!;
    if (key === this.faceKey) return tex;
    this.faceKey = key;

    const base = this.face.texture(emotion, blink).image as CanvasImageSource;
    const lips = this.face.mouth(mouth).image as CanvasImageSource;
    const ctx = this.faceCanvas.getContext('2d')!;
    // Атлас заливается ЦВЕТОМ КОЖИ, а не прозрачностью. Полупрозрачные пиксели
    // атласа (а их большинство) при минитфикации давали на лице «пересыпь» из
    // тёмных точек и серый прямоугольник-заплатку. Непрозрачная текстура,
    // которая красится в тон кожи и несёт на себе черты лица, — и заплатка
    // растворяется в голове, потому что её геометрия — копия самой головы.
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
    tex.needsUpdate = true;
    return tex;
  }

  /** Эллипсоид черепа в координатах тела — по нему строятся волосы и очки. */
  private headShape(): HeadShape {
    const m = this.metrics!;
    const ry = Math.max(0.06, (m.crownY - m.chinY) / 2);
    return {
      cx: 0,
      cy: (m.crownY + m.chinY) / 2,
      cz: (m.headFrontZ + m.headBackZ) / 2,
      rx: Math.max(0.06, m.headHalfWidth),
      ry,
      rz: Math.max(0.06, (m.headFrontZ - m.headBackZ) / 2),
      browY: m.eyeY + (m.eyeY - m.chinY) * 0.28,
      chinY: m.chinY,
      crownY: m.crownY,
      eyeY: m.eyeY,
    };
  }

  /**
   * Группа в «теловых» координатах, прикреплённая к кости головы: отменяет
   * rest-поворот кости, чтобы волосы и очки можно было ставить обычными
   * координатами (x вправо, y вверх, z вперёд).
   */
  /**
   * Система координат «как у тела» внутри кости.
   *
   * Зачем: волосы, очки, кепку и камеру на шее удобно строить в координатах
   * тела (метры от пола), но держать их надо на голове — то есть они должны
   * ехать за костью head. Значит нужен holder, чей МИРОВОЙ трансформ равен
   * трансформу body.root: тогда дети holder'а живут в координатах тела и при
   * этом наследуют поворот головы.
   *
   * Раньше это считалось по кускам (worldToLocal для позиции, inverse
   * кватерниона, обратный масштаб) — и первый же кусок был ошибкой: позицию
   * переводили в локальные координаты КОСТИ от точки, которая уже была в
   * локальных координатах КОРНЯ. Персонаж, созданный не в нуле (а все NPC
   * создаются на своих местах), получал волосы, уехавшие на двойную позицию:
   * на экране это читалось как «лысый персонаж и парик в воздухе».
   * Матрица решает это одним действием и без вырожденных случаев:
   *
   *   holderLocal = boneWorld⁻¹ · rootWorld
   */
  private boneSpace(body: HumanBody, boneName: string): THREE.Group {
    const holder = new THREE.Group();
    const bone = body.bones.get(boneName);
    if (!bone) return holder;
    // трансформы должны быть свежими: держим их в мире, а не в «как построили»
    body.root.updateMatrixWorld(true);
    bone.updateMatrixWorld(true);
    bone.add(holder);
    const m = new THREE.Matrix4().copy(bone.matrixWorld).invert().multiply(body.root.matrixWorld);
    m.decompose(holder.position, holder.quaternion, holder.scale);
    holder.updateMatrixWorld(true);
    return holder;
  }

  private headSpace(body: HumanBody): THREE.Group {
    return this.boneSpace(body, 'head');
  }

  private buildHair(body: HumanBody) {
    const o = this.options;
    const shape = this.headShape();
    const group = buildHairMesh(
      o.hairStyle,
      { hair: o.hair, shade: o.hairShade ?? o.hair, highlight: o.hairHighlight ?? o.hair },
      shape,
      !!o.cap,
    );
    // Пряди проходят в миллиметрах над черепом, и в 1024-тексельной карте
    // теней их глубина попадает в тот же тексель, что и кожа: на лице
    // появлялся прямоугольник «сетки» (self-shadow acne) по форме заплатки
    // лица. Проверено: это не атлас, не rim и не нормали. Глобальный bias
    // тоже лечит, но задирает тени по всей сцене, поэтому волосы просто не
    // пишутся в карту теней: объём чёлки в cel-shading читается по градиенту,
    // а силуэт головы на шею и плечи всё равно отдаёт тело.
    group.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) o.castShadow = false;
    });
    this.headSpace(body).add(group);
  }

  private buildAccessories(body: HumanBody) {
    // индекс тела: нужен, чтобы аксессуары легли на поверхность ткани, а не в воздух
    const info = indexBody(body.mesh);
    const o = this.options;
    const m = this.metrics!;
    const h = m.height;
    const head = this.headShape();
    const space = this.headSpace(body);
    const put = (obj: THREE.Object3D) => space.add(obj);
    const rx = head.rx;

    if (o.cap) {
      // кепка: купол по черепу + козырёк вперёд
      const crown = new THREE.Mesh(
        new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
        toon(o.cap),
      );
      crown.scale.set(rx * 1.06, head.ry * 1.02, head.rz * 1.06);
      crown.position.set(0, head.cy + head.ry * 0.10, head.cz - head.rz * 0.04);
      put(crown);
      // козырёк — сплюснутый эллипсоид, а не плоскость: плоскость пересекалась
      // с куполом и давала шахматку из z-fighting
      const brim = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 10), toon(o.capBrim ?? o.cap));
      brim.scale.set(rx * 1.02, head.ry * 0.22, head.rz * 1.02);
      brim.position.set(0, head.browY + head.ry * 0.12, head.cz + head.rz * 0.42);
      brim.rotation.x = 0.16;
      put(brim);
    }

    if (o.headband) {
      // повязка должна лежать ПОВЕРХ волос: радиус 1.02 rx уходил под оболочку
      // причёски, и главная примета Chips пропадала (на превью её не было)
      const band = new THREE.Mesh(
        new THREE.TorusGeometry(rx * 1.24, rx * 0.08, 8, 30, Math.PI * 1.30),
        toon(o.headband),
      );
      band.rotation.set(Math.PI / 2 + 0.38, 0, 0);
      band.position.set(0, head.browY + head.ry * 0.16, head.cz - head.rz * 0.03);
      put(band);
    }

    if (o.earrings) {
      // серьги: маленькие шарики по краю уха — читаются в профиль и в анфас
      const gold = toon(o.earrings);
      for (const side of [-1, 1] as const) {
        for (let i = 0; i < 2; i++) {
          const stud = new THREE.Mesh(new THREE.SphereGeometry(head.rx * 0.035, 8, 6), gold);
          stud.position.set(
            side * head.rx * 0.97,
            head.eyeY - head.ry * (0.12 + i * 0.11),
            head.cz - head.rz * 0.02,
          );
          put(stud);
        }
      }
    }

    if (o.glasses) {
      const frame = toon('#3b3b45');
      const glass = new THREE.MeshBasicMaterial({ color: '#cfe6ef', transparent: true, opacity: 0.35 });
      for (const side of [-1, 1] as const) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(m.eyeDist * 0.52, m.eyeDist * 0.075, 8, 18), frame);
        ring.position.set(side * m.eyeDist * 0.56, m.eyeY, m.headFrontZ - m.eyeDist * 0.32);
        put(ring);
        const lens = new THREE.Mesh(new THREE.CircleGeometry(m.eyeDist * 0.5, 16), glass);
        lens.position.copy(ring.position).add(new THREE.Vector3(0, 0, 0.002));
        put(lens);
      }
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(m.eyeDist * 0.3, m.eyeDist * 0.06, m.eyeDist * 0.06), frame);
      bridge.position.set(0, m.eyeY + m.eyeDist * 0.05, m.headFrontZ - m.eyeDist * 0.3);
      put(bridge);
    }

    if (o.flower) {
      const flower = new THREE.Group();
      for (let i = 0; i < 5; i++) {
        const petal = new THREE.Mesh(new THREE.SphereGeometry(rx * 0.2, 8, 6), flat(o.flower));
        const a = (i / 5) * Math.PI * 2;
        petal.position.set(Math.cos(a) * rx * 0.22, Math.sin(a) * rx * 0.22, 0);
        petal.scale.set(1, 1, 0.42);
        flower.add(petal);
      }
      flower.position.set(rx * 0.95, head.eyeY + head.ry * 0.28, head.cz + head.rz * 0.35);
      flower.rotation.y = 0.6;
      put(flower);
    }

    if (o.headphones === 'head' || o.headphones === 'neck') {
      const dark = toon('#2b2f3a');
      const onHead = o.headphones === 'head';
      const group = new THREE.Group();
      // дужка — полукруг в лобовой плоскости: от левого уха через темя к правому
      // дужка должна обнимать волосы, а не резать голову: радиус с запасом
      const arc = new THREE.Mesh(new THREE.TorusGeometry(rx * 1.22, rx * 0.075, 8, 26, Math.PI), dark);
      arc.scale.set(1, 0.88, 1);
      group.add(arc);
      for (const side of [-1, 1] as const) {
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(rx * 0.40, rx * 0.40, rx * 0.26, 14), dark);
        cup.rotation.z = Math.PI / 2;
        cup.position.set(side * rx * 1.16, -rx * 0.06, 0);
        group.add(cup);
      }
      if (onHead) {
        // на голове: центр дужки — на середине черепа, чашки на ушах
        group.position.set(0, head.cy + head.ry * 0.12, head.cz - head.rz * 0.06);
      } else {
        // на шее: кольцо лежит горизонтально на плечах
        group.rotation.x = Math.PI / 2;
        group.scale.setScalar(0.78);
        group.position.set(0, m.shoulderY + h * 0.005, head.cz - head.rz * 0.4);
      }
      put(group);
    }

    if (o.ahoge) {
      // Торчащая прядь на макушке — по карточке KAI это главная примета
      // силуэта: без неё «взлохмаченность» читается просто как грязная голова.
      const hairMat = toon(o.hair);
      const hd = this.headShape();
      const base = new THREE.Vector3(hd.cx, hd.cy + hd.ry * 0.92, hd.cz + hd.rz * 0.05);
      const curve = new THREE.CatmullRomCurve3([
        base,
        base.clone().add(new THREE.Vector3(hd.rx * 0.06, hd.ry * 0.32, hd.rz * 0.06)),
        base.clone().add(new THREE.Vector3(hd.rx * 0.3, hd.ry * 0.46, hd.rz * 0.2)),
        base.clone().add(new THREE.Vector3(hd.rx * 0.52, hd.ry * 0.32, hd.rz * 0.3)),
      ]);
      const strand = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, hd.rx * 0.05, 6, false), hairMat);
      strand.name = 'ahoge';
      space.add(strand);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(hd.rx * 0.05, hd.rx * 0.16, 6), hairMat);
      tip.position.copy(curve.getPoint(1));
      tip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), curve.getTangent(1));
      space.add(tip);
    }

    if (o.headBow) {
      // Крупный бант сбоку — визитная карточка Mimi
      const bowMat = toon(o.headBow, { doubleSide: true });
      const hd = this.headShape();
      const bow = new THREE.Group();
      for (const side of [-1, 1] as const) {
        const wing = new THREE.Mesh(new THREE.ConeGeometry(hd.rx * 0.36, hd.rx * 0.78, 5), bowMat);
        wing.rotation.z = (side * Math.PI) / 2;
        wing.position.set(side * hd.rx * 0.38, 0, 0);
        wing.scale.set(1, 1, 0.6);
        bow.add(wing);
      }
      const knot = new THREE.Mesh(new THREE.SphereGeometry(hd.rx * 0.17, 10, 8), bowMat);
      bow.add(knot);
      // Бант сидит ПОВЕРХ волос: при смещении на 0.7 радиуса он уходил
      // внутрь причёски и на рендере Mimi была «без банта».
      bow.position.set(hd.rx * 1.02, hd.cy + hd.ry * 0.82, hd.cz + hd.rz * 0.28);
      bow.rotation.set(0.25, 0.5, -0.35);
      bow.name = 'headBow';
      space.add(bow);
    }

    if (o.bracelets) {
      // Браслеты сажаем на кости запястий: иначе при взмахе рукой кольца
      // остаются висеть в воздухе. Позиция берётся из самих костей, потому что
      // boneSpace — это система координат «в метрах тела», а не узел в точке кости.
      const ringMat = toon(o.bracelets);
      const bones = body.mesh.skeleton.bones;
      const find = (n: string) => bones.find((b) => b.name === n);
      const up = new THREE.Vector3(0, 1, 0);
      body.mesh.updateMatrixWorld(true);
      for (const side of ['L', 'R'] as const) {
        const wrist = find(`wrist${side}`);
        const fore = find(`lowerarm01${side}`);
        if (!wrist || !fore) continue;
        const space = this.boneSpace(body, `wrist${side}`);
        const w = space.worldToLocal(wrist.getWorldPosition(new THREE.Vector3()));
        const f = space.worldToLocal(fore.getWorldPosition(new THREE.Vector3()));
        const dir = new THREE.Vector3().subVectors(w, f).normalize();
        for (let i = 0; i < 2; i++) {
          const geo = new THREE.TorusGeometry(m.eyeDist * 0.72, m.eyeDist * 0.07, 8, 18);
          geo.rotateX(Math.PI / 2);
          const ring = new THREE.Mesh(geo, ringMat);
          ring.position.copy(w).addScaledVector(dir, -0.018 - i * 0.03);
          ring.quaternion.setFromUnitVectors(up, dir);
          ring.name = 'bracelet';
          space.add(ring);
        }
      }
    }

    if (o.accessory === 'camera') {
      // камера на груди, чуть вбок: висит на шее, не закрывает принт
      const cam = new THREE.Group();
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.05, 0.035), flat('#2b2b33'));
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.022, 0.026, 14), flat('#15151b'));
      lens.rotation.x = Math.PI / 2;
      lens.position.z = 0.028;
      cam.add(box, lens);
      const strap = new THREE.Mesh(new THREE.TorusGeometry(m.eyeDist * 1.15, 0.004, 5, 18, Math.PI), flat('#3a3038'));
      strap.position.set(0, 0.03, -0.012);
      cam.add(strap);
      cam.scale.setScalar(0.8);
      {
        const cy = m.shoulderY - h * 0.12;
        cam.position.set(m.eyeDist * 1.05, cy, this.clothZ(info, cy, 0.012));
      }
      // камера висит на шее, а не на голове: иначе она едет за каждым
      // поворотом головы, будто приклеена к подбородку
      this.boneSpace(body, 'spine04').add(cam);
    }

    if (o.bag) {
      // Сумка висит на боку у бедра, а не плоской нашлёпкой на животе:
      // спереди она читалась как бежевый прямоугольник поверх блузы.
      const by = m.hipY + h * 0.05;
      const bx = this.sideX(info, by) + h * 0.055;
      const bag = new THREE.Mesh(new THREE.BoxGeometry(h * 0.072, h * 0.085, h * 0.032), toon(o.bag));
      bag.position.set(-bx, by, h * 0.012);
      bag.rotation.set(0, -0.22, 0.05);
      const bagSpace = this.boneSpace(body, 'spine05');
      bagSpace.add(bag);
      // лямка: тонкая дуга от сумки к плечу
      const strapLen = by - (m.shoulderY - h * 0.02);
      const strap = new THREE.Mesh(new THREE.BoxGeometry(h * 0.006, Math.abs(strapLen), h * 0.004), flat(o.accent ?? o.top));
      strap.position.set(-bx * 0.62, by + Math.abs(strapLen) * 0.5, h * 0.03);
      strap.rotation.z = -0.16;
      bagSpace.add(strap);
    }

    if (o.accessory === 'ball') {
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), toon('#e08a3c'));
      ball.position.set(m.eyeDist * 2.4, m.hipY - h * 0.14, 0.08);
      put(ball);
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
    this.faceTexture?.dispose();
    this.faceTexture = null;
    this.faceCanvas = null;
  }
}

export type HumanCharacterId = BodyId;
