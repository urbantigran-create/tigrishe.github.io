/**
 * Cel-shaded anime character built entirely from procedural geometry.
 *
 * Looks are modelled on the cast sheet of "Rebound of the Heart"
 * (octo_pie_ & pokuyaki): flat toon colours, ink outlines, big graphic eyes on
 * a curved face decal, layered hair locks and outfit-specific details.
 *
 * The rig is hierarchical (hips → spine → chest → neck → head, plus knee and
 * elbow joints) so the walk/run cycle actually bends limbs.
 */
import * as THREE from 'three';
import { addOutline, canvasTexture, flat, mixHex, ribbon, shirtTexture, taperedTube, teePrint, toon } from './anime';
import { FaceAtlas, type Emotion, type MouthShape } from './animeFace';
import type { FaceStyle } from './animeFace';

export type { Emotion };
export type HairStyle = 'short' | 'shaggy' | 'bob' | 'long' | 'ponytail' | 'spiky' | 'wavy';
export type Outfit = 'tee' | 'blouse' | 'jacket' | 'cardigan' | 'sailor' | 'hoodie';

export interface CharacterOptions {
  skin: string;
  hair: string;
  hairStyle: HairStyle;
  top: string;
  bottom: string;
  shoes: string;
  accent: string;
  skirt?: boolean;
  shorts?: boolean;
  accessory?: 'camera' | 'ball' | 'headphones' | 'none';
  height?: number;
  build?: number;
  hairHighlight?: string;
  glasses?: boolean;
  /** свисток на шнурке — у тренера */
  whistle?: boolean;
  /** цвет фартука — у Maki */
  apron?: string;

  // ── new look controls
  eye?: string;
  eyeDark?: string;
  hairShade?: string;
  outfit?: Outfit;
  sleeve?: 'short' | 'long';
  socks?: string;
  sockStripe?: string;
  sole?: string;
  pants?: boolean;
  /** Насколько брюки свободнее тела: 0 — в обтяжку, 0.14 — широкие джоггеры. */
  pantsLoose?: number;
  /** Насколько верх свободнее тела: 0 — в обтяжку, 0.09 — блуза/свитер. */
  topLoose?: number;
  bareLegs?: boolean;
  cap?: string;
  /** Fabric band across the brow, like Chips wears in the comic. */
  headband?: string;
  /** цвет серёг (маленькие шарики по краю уха) */
  earrings?: string;
  /** Hair ornament tucked behind the ear, like Noah's hibiscus. */
  flower?: string;
  capBrim?: string;
  goggles?: boolean;
  bandaid?: boolean;
  lash?: string;
  mouth?: string;
  blush?: string;
  bow?: string;
  headphones?: 'head' | 'neck';
  /** Торчащая прядь-антенна на макушке (по карточке KAI). */
  ahoge?: boolean;
  /** Крупный бант на голове — у Mimi он на правой стороне. */
  headBow?: string;
  /** Капюшон худи под пиджаком/курткой: валик ткани у шеи. */
  hood?: boolean;
  /** цвет браслетов на запястьях (по канону у Noah) */
  bracelets?: string;
  fannyPack?: string;
  bag?: string;
  drink?: string;
  print?: 'hearts' | 'smiley' | 'plaid' | 'stripes' | 'tummy';
  plaid?: boolean;
  collar?: string;
  ribbon?: string;
  boots?: boolean;
  freckles?: boolean;
  /** 1 = teen (default); <1 = child, >1 = adult build. */
  proportions?: number;
}

const HEAD_R = 0.1435;   // ~7.4 heads tall at 1.74 m, the anime-friendly middle

/** Shared skull deformation: tapers the jaw into a soft anime chin. */
function taperHead(geo: THREE.BufferGeometry, amount = 3.2, start = 0.034) {
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    if (y < start) {
      const t = Math.min(1, (start - y) / (HEAD_R * 1.1));
      const k = 1 - amount * 0.135 * Math.pow(t, 1.35);
      pos.setX(i, pos.getX(i) * k);
      pos.setZ(i, pos.getZ(i) * (k * 1.03));
      // pull the chin slightly forward
      if (pos.getZ(i) > 0) pos.setZ(i, pos.getZ(i) + t * t * HEAD_R * 0.1);
    }
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

export class Character {
  readonly group = new THREE.Group();
  readonly body = new THREE.Group();
  readonly head = new THREE.Group();
  readonly hairGroup = new THREE.Group();
  readonly options: CharacterOptions;
  readonly height: number;
  shadow!: THREE.Mesh;

  private spine = new THREE.Group();
  private chest = new THREE.Group();
  private hips = new THREE.Group();
  private armL = new THREE.Group();
  private armR = new THREE.Group();
  private foreL = new THREE.Group();
  private foreR = new THREE.Group();
  private legL = new THREE.Group();
  private legR = new THREE.Group();
  private shinL = new THREE.Group();
  private shinR = new THREE.Group();
  private faceMesh!: THREE.Mesh;
  private mouthMesh!: THREE.Mesh;
  private mouthShape: MouthShape = 'closed';
  private baseMouth: MouthShape = 'closed';
  private mouthTimer = 0;
  private mouthFrame = 0;
  private skirt: THREE.Mesh | null = null;
  private lookPoint: THREE.Vector3 | null = null;
  private skullGroup!: THREE.Group;
  private face: FaceAtlas;
  private mouthless = true;
  private hairTail: THREE.Object3D | null = null;
  private eyes: THREE.Mesh[] = [];

  private phase = Math.random() * Math.PI * 2;
  private t = Math.random() * 10;
  private emotion: Emotion = 'neutral';
  private blinkIn = 2.2 + Math.random() * 3.5;
  private blinkFor = 0;
  private talkT = 0;
  private headBaseY = 0;
  private baseArmRot = 0.06;
  shootPose = 0;

  constructor(options: CharacterOptions) {
    this.options = options;
    this.height = options.height ?? 1.7;
    const scale = this.height / 1.7;
    const build = options.build ?? 1;
    this.group.add(this.body);
    this.body.scale.set(scale * build, scale, scale * build);
    this.group.rotation.y = 0;

    const eye = options.eye ?? '#5fbfe8';
    const eyeDark = options.eyeDark ?? '#23507f';
    const style: FaceStyle = {
      skin: options.skin,
      brow: options.hairShade ?? options.hair,
      eye,
      eyeDark,
      lash: options.lash ?? mixHex(options.hairShade ?? options.hair, '#1a1420', 0.55),
      mouth: options.mouth ?? '#a34a63',
      blush: options.blush ?? '#ff8fa8',
      fang: false,
      freckles: options.freckles,
      glasses: options.glasses,
      bandaid: options.bandaid,
    };
    this.face = new FaceAtlas(options.hair + eye, style);

    this.buildLegs();
    this.buildTorso();
    this.buildArms();
    this.buildHead();
    const prop = options.proportions ?? 1;
    if (prop !== 1) {
      this.skullGroup.scale.setScalar(prop);
      this.head.position.y = 0.456 * (prop < 1 ? 0.94 : 1.02);
    }
    this.buildHair();
    this.buildExtras();
    this.buildShadow();
    this.setEmotion('neutral');
  }

  // ── construction ──────────────────────────────────────────────────────────
  private buildLegs() {
    const o = this.options;
    const skinM = toon(o.skin);
    const legM = o.bareLegs ? skinM : toon(o.bottom);
    const shoeM = toon(o.shoes);
    const soleM = toon(o.sole ?? '#f3efe6');

    for (const [root, shin, side] of [[this.legL, this.shinL, -1], [this.legR, this.shinR, 1]] as const) {
      root.position.set(0.082 * side, 0.88, 0);
      // hip cap: closes the seam with the pelvis when the leg swings. Under
      // shorts it must be the shorts colour, or the bare thigh pops out at the
      // top of the stride.
      const hipM = o.shorts ? toon(o.bottom) : legM;
      const hip = new THREE.Mesh(new THREE.SphereGeometry(0.079, 14, 12), hipM);
      hip.scale.set(1, 0.92, 1);
      root.add(hip);
      // quad belly + taper toward the knee instead of one capsule radius
      const thigh = new THREE.Mesh(
        taperedTube(0.088, 0.058, 0.435, { bulge: 0.008, bulgeAt: 0.32, flat: 0.93, seg: 18, rings: 14 }),
        legM,
      );
      thigh.position.y = 0.012;
      thigh.castShadow = true;
      addOutline(thigh, 0.028);
      root.add(thigh);

      // shorts: the leg opening rides the thigh, so a stride can't clip through it
      if (o.shorts) {
        const shortsM = toon(o.bottom);
        const legOpening = new THREE.Mesh(new THREE.CylinderGeometry(0.091, 0.097, 0.19, 16), shortsM);
        legOpening.position.y = -0.082;
        legOpening.scale.set(1, 1, 0.95);
        legOpening.castShadow = true;
        addOutline(legOpening, 0.026);
        root.add(legOpening);
        const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.100, 0.024, 16), shortsM);
        hem.position.y = -0.176;
        hem.scale.set(1, 1, 0.95);
        root.add(hem);
      }

      shin.position.y = -0.42;
      const knee = new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 12), legM);
      knee.scale.set(1, 0.9, 0.95);
      shin.add(knee);
      const calf = new THREE.Mesh(
        taperedTube(0.057, 0.031, 0.36, { bulge: 0.011, bulgeAt: 0.24, flat: 0.88, seg: 16, rings: 12 }),
        legM,
      );
      calf.position.y = -0.01;
      calf.castShadow = true;
      addOutline(calf, 0.026);
      shin.add(calf);

      if (o.socks) {
        const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.13, 12), toon(o.socks));
        sock.position.y = -0.31;
        addOutline(sock, 0.024);
        shin.add(sock);
        if (o.sockStripe) {
          const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.022, 12), toon(o.sockStripe));
          stripe.position.y = -0.27;
          shin.add(stripe);
        }
      }

      const foot = new THREE.Group();
      foot.position.set(0, -0.36, 0.012);
      // rounded upper instead of a box: a sneaker is wider at the ball, narrow
      // at the heel and lifts slightly over the toes
      const shoeBody = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), shoeM);
      shoeBody.scale.set(0.052, 0.046, 0.108);
      shoeBody.position.set(0, -0.026, 0.030);
      shoeBody.castShadow = true;
      addOutline(shoeBody, 0.026);
      const toe = new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 10), shoeM);
      toe.scale.set(1, 0.66, 1.25);
      toe.position.set(0, -0.036, 0.108);
      addOutline(toe, 0.024);
      // toe cap + heel in a lighter tone: reads as a sneaker, not a block
      const toeCap = new THREE.Mesh(new THREE.SphereGeometry(0.049, 14, 10), soleM);
      toeCap.scale.set(0.98, 0.34, 1.06);
      toeCap.position.set(0, -0.062, 0.112);
      const heel = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.05, 0.06), soleM);
      heel.position.set(0, -0.052, -0.058);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.112, 0.034, 0.212), soleM);
      sole.position.set(0, -0.076, 0.032);
      addOutline(sole, 0.022);
      // ankle collar: the opening the foot disappears into
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.043, 0.011, 8, 18), shoeM);
      collar.rotation.x = Math.PI / 2 - 0.12;
      collar.scale.set(1.06, 1.0, 0.86);
      collar.position.set(0, 0.012, -0.012);
      foot.add(collar);
      // laces
      for (let i = 0; i < 3; i++) {
        const lace = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.006, 0.012), flat('#f6f4ef'));
        lace.position.set(0, 0.012 - i * 0.014, 0.045 + i * 0.02);
        foot.add(lace);
      }
      foot.add(shoeBody, toe, toeCap, heel, sole);
      if (o.boots) {
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.07, 0.16, 12), shoeM);
        shaft.position.set(0, 0.05, 0);
        addOutline(shaft, 0.024);
        foot.add(shaft);
      }
      shin.add(foot);

      root.add(shin);
      this.body.add(root);
    }
  }

  private buildTorso() {
    const o = this.options;
    const topM = toon(o.top);
    const bottomM = toon(o.bottom);
    const skinM = toon(o.skin);

    this.body.add(this.hips);
    this.hips.position.y = 0.88;

    // pelvis / seat
    const pelvicPts: THREE.Vector2[] = [
      new THREE.Vector2(0.001, -0.14),
      new THREE.Vector2(0.075, -0.13),
      new THREE.Vector2(0.112, -0.09),
      new THREE.Vector2(0.116, -0.02),
      new THREE.Vector2(0.110, 0.04),
      new THREE.Vector2(0.001, 0.05),
    ];
    // shorts cover the seat too: bare legs start below the hem, not at the hips
    const pelvisMat = o.shorts ? bottomM : o.bareLegs ? skinM : bottomM;
    const pelvis = new THREE.Mesh(new THREE.LatheGeometry(pelvicPts, 18), pelvisMat);
    pelvis.scale.set(1, 1, 0.8);
    pelvis.castShadow = true;
    addOutline(pelvis, 0.028);
    this.hips.add(pelvis);

    if (o.skirt) {
      const pleats = 18;
      const skirtGeo = new THREE.CylinderGeometry(0.135, 0.255, 0.29, pleats, 1, true);
      const pos = skirtGeo.attributes.position as THREE.BufferAttribute;
      // zig-zag the hem into pleats
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        if (y < 0) {
          const x = pos.getX(i);
          const z = pos.getZ(i);
          const a = Math.atan2(z, x);
          const k = 1 + Math.cos(a * pleats) * 0.055;
          pos.setX(i, x * k);
          pos.setZ(i, z * k);
        }
      }
      pos.needsUpdate = true;
      skirtGeo.computeVertexNormals();
      const skirt = new THREE.Mesh(skirtGeo, toon(o.bottom, { doubleSide: true }));
      skirt.position.y = -0.16;
      this.skirt = skirt;
      skirt.castShadow = true;
      addOutline(skirt, 0.026);
      this.hips.add(skirt);
      const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.258, 0.262, 0.035, 18, 1, true), toon(o.accent === o.bottom ? o.top : o.accent, { doubleSide: true }));
      hem.position.y = -0.3;
      this.hips.add(hem);
      // waistband
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.126, 0.138, 0.05, 18), toon(o.accent === o.bottom ? o.top : o.accent));
      band.position.y = -0.005;
      this.hips.add(band);
    }

    if (o.shorts) {
      // the seat is static, the leg openings live on the thighs (see buildLegs)
      // rounded hem instead of a straight-sided box
      const seatProfile = [
        new THREE.Vector2(0.001, -0.112),
        new THREE.Vector2(0.070, -0.108),
        new THREE.Vector2(0.097, -0.086),
        new THREE.Vector2(0.106, -0.040),
        new THREE.Vector2(0.105, 0.006),
        new THREE.Vector2(0.098, 0.044),
        new THREE.Vector2(0.001, 0.050),
      ];
      const seat = new THREE.Mesh(new THREE.LatheGeometry(seatProfile, 20), bottomM);
      seat.position.y = -0.052;
      seat.scale.z = 0.84;
      addOutline(seat, 0.026);
      this.hips.add(seat);
    }

    // ── spine
    this.hips.add(this.spine);
    this.spine.position.y = 0.11;

    // Hips → waist → rib cage → chest → clavicle shelf. The old profile was a
    // near-cone, which is why the tee read as a paper bag.
    const torsoPts: THREE.Vector2[] = [
      new THREE.Vector2(0.001, -0.078),
      new THREE.Vector2(0.086, -0.074),
      new THREE.Vector2(0.092, -0.010),
      new THREE.Vector2(0.090, 0.055),
      new THREE.Vector2(0.100, 0.120),
      new THREE.Vector2(0.114, 0.190),
      new THREE.Vector2(0.126, 0.255),
      new THREE.Vector2(0.132, 0.310),
      new THREE.Vector2(0.130, 0.355),
      new THREE.Vector2(0.118, 0.392),
      new THREE.Vector2(0.088, 0.412),
      new THREE.Vector2(0.060, 0.424),
      new THREE.Vector2(0.001, 0.430),
    ];
    const torsoGeo = new THREE.LatheGeometry(torsoPts, 22);
    const torsoScale = new THREE.Vector3(1, 1, 0.78);
    const torsoMaterial = o.print === 'hearts' || o.print === 'smiley' || o.print === 'tummy'
      ? toon('#ffffff', { map: shirtTexture(o.print, o.top) })
      : topM;
    const torso = new THREE.Mesh(torsoGeo, torsoMaterial);
    torso.scale.copy(torsoScale);
    torso.position.y = 0.0;
    torso.castShadow = true;
    addOutline(torso, 0.028);
    this.spine.add(torso);

    // chest volume + collar area
    this.spine.add(this.chest);
    this.chest.position.y = 0.22;

    const neckM = skinM;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.058, 0.105, 14), neckM);
    neck.position.y = 0.432;
    this.spine.add(neck);

    // trapezius: fills the corner between neck and shoulder, the single detail
    // that separates a person from a mannequin in a front view
    for (const side of [-1, 1] as const) {
      const trap = new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 10), topM);
      trap.scale.set(1.45, 0.5, 0.85);
      trap.position.set(0.052 * side, 0.398, -0.004);
      trap.rotation.z = -0.30 * side;
      this.spine.add(trap);
    }

    // collarbone / neckline skin patch
    const neckline = new THREE.Mesh(new THREE.SphereGeometry(0.062, 14, 10), skinM);
    neckline.scale.set(1.25, 0.62, 0.9);
    neckline.position.y = 0.405;
    this.spine.add(neckline);

    if (o.outfit === 'sailor') {
      const collarM = toon(o.collar ?? o.accent, { doubleSide: true });
      const collar = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.15, 18, 1, true), collarM);
      collar.scale.set(1, 1, 0.72);
      collar.position.y = 0.325;
      collar.rotation.x = Math.PI;
      this.spine.add(collar);
      const flap = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.09, 0.012), collarM);
      flap.position.set(0, 0.31, -0.1);
      flap.rotation.x = 0.25;
      this.spine.add(flap);
    } else if (o.outfit === 'blouse' || o.outfit === 'cardigan') {
      const collarM = toon(o.collar ?? '#f7f4ee');
      const neckBand = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.075, 0.055, 14, 1, true), collarM);
      neckBand.position.y = 0.4;
      this.spine.add(neckBand);
    }

    if (o.ribbon) {
      const rb = new THREE.Group();
      const m = toon(o.ribbon);
      for (const side of [-1, 1] as const) {
        const wing = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.075, 6), m);
        wing.rotation.z = side * Math.PI * 0.5;
        wing.rotation.x = 0.2;
        wing.position.set(side * 0.04, 0, 0);
        addOutline(wing, 0.02);
        rb.add(wing);
      }
      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), m);
      rb.add(knot);
      rb.position.set(0, 0.355, 0.078);
      this.spine.add(rb);
    }

    // jacket / cardigan shell
    if (o.outfit === 'jacket' || o.outfit === 'cardigan') {
      const shellPts: THREE.Vector2[] = [
        new THREE.Vector2(0.001, 0.0),
        new THREE.Vector2(0.1, 0.0),
        new THREE.Vector2(0.112, 0.08),
        new THREE.Vector2(0.126, 0.2),
        new THREE.Vector2(0.145, 0.3),
        new THREE.Vector2(0.148, 0.368),
        new THREE.Vector2(0.1, 0.39),
      ];
      const jacketM = toon(o.accent === o.top ? o.top : o.accent, { doubleSide: true });
      // open front: the lathe only wraps the back and the sides
      const shell = new THREE.Mesh(new THREE.LatheGeometry(shellPts, 22, 0.62, Math.PI * 2 - 1.24), jacketM);
      shell.scale.set(1.04, 1.0, 0.86);
      shell.position.y = 0.005;
      addOutline(shell, 0.028);
      this.spine.add(shell);
      // lapels along the opening
      for (const side of [-1, 1] as const) {
        const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.36, 0.016), jacketM);
        lapel.position.set(side * 0.062, 0.208, 0.088);
        lapel.rotation.y = -side * 0.28;
        lapel.rotation.z = side * 0.04;
        addOutline(lapel, 0.02);
        this.spine.add(lapel);
      }
    }

    if (o.plaid) {
      const plaidTex = teePrint('plaid', o.accent);
      const shirtTexture = toon('#ffffff', { map: plaidTex });
      const over = new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.118, 0.3, 16, 1, true), shirtTexture);
      over.scale.z = 0.72;
      over.position.y = 0.245;
      over.material.side = THREE.DoubleSide;
      addOutline(over, 0.028);
      this.spine.add(over);
    }

    void this.mouthless;
    void teePrint;
  }

  private buildArms() {
    const o = this.options;
    const topM = toon(o.top);
    const skinM = toon(o.skin);
    const sleeveLong = o.sleeve !== 'short';
    const outerM = o.outfit === 'jacket' || o.outfit === 'cardigan'
      ? toon(o.accent === o.top ? o.top : o.accent)
      : topM;
    const armM = sleeveLong ? outerM : skinM;

    for (const [root, fore, side] of [[this.armL, this.foreL, -1], [this.armR, this.foreR, 1]] as const) {
      root.position.set(0.128 * side, 0.362, 0);
      root.rotation.z = -this.baseArmRot * side;

      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 12), outerM);
      shoulder.scale.set(1, 0.82, 0.92);
      shoulder.position.set(-0.006 * side, 0.006, 0);
      root.add(shoulder);
      const upper = new THREE.Mesh(
        taperedTube(0.056, 0.041, 0.275, { bulge: 0.007, bulgeAt: 0.42, flat: 0.95, seg: 14, rings: 12 }),
        armM,
      );
      upper.position.y = -0.015;
      upper.castShadow = true;
      addOutline(upper, 0.026);
      root.add(upper);

      if (!sleeveLong) {
        const sleeve = new THREE.Mesh(
          taperedTube(0.063, 0.052, 0.155, { seg: 14, rings: 6 }),
          outerM,
        );
        sleeve.position.y = 0.026;
        addOutline(sleeve, 0.026);
        root.add(sleeve);
      }

      fore.position.y = -0.292;
      const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.047, 12, 10), armM);
      fore.add(elbow);
      fore.rotation.x = -0.16;
      const lower = new THREE.Mesh(
        taperedTube(0.047, 0.027, 0.235, { bulge: 0.006, bulgeAt: 0.26, flat: 0.93, seg: 14, rings: 12 }),
        armM,
      );
      lower.position.y = -0.008;
      lower.castShadow = true;
      addOutline(lower, 0.024);
      fore.add(lower);

      if (sleeveLong) {
        const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.047, 0.05, 12), toon(o.collar ?? o.top));
        cuff.position.y = -0.235;
        fore.add(cuff);
      }

      const handGroup = new THREE.Group();
      handGroup.position.y = -0.242;
      const palm = new THREE.Mesh(new THREE.SphereGeometry(0.040, 12, 10), skinM);
      palm.scale.set(0.80, 1.05, 0.55);
      palm.castShadow = true;
      addOutline(palm, 0.02);
      for (let i = 0; i < 4; i++) {
        const length = [0.045, 0.05, 0.048, 0.04][i];
        const finger = new THREE.Mesh(
          taperedTube(0.0095, 0.007, length, { seg: 8, rings: 4 }),
          skinM,
        );
        finger.position.set((i - 1.5) * 0.0105, -0.040, 0.004 + Math.abs(i - 1.5) * 0.002);
        finger.rotation.x = 0.22;
        finger.castShadow = true;
        handGroup.add(finger);
      }
      const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.026, 3, 8), skinM);
      thumb.position.set(-0.031 * side, -0.008, 0.012);
      thumb.rotation.z = side * 0.5;
      handGroup.add(palm, thumb);
      fore.add(handGroup);

      root.add(fore);
      this.spine.add(root);
    }
  }

  /** Point on the hair shell, az=0 is the face, el=0 the eye line. */
  private hp(az: number, el: number, rmul = 1.05, squashZ = 0.97) {
    return new THREE.Vector3(
      Math.sin(az) * Math.cos(el) * HEAD_R * rmul,
      Math.sin(el) * HEAD_R * rmul * 1.13,
      Math.cos(az) * Math.cos(el) * HEAD_R * rmul * squashZ,
    );
  }

  private buildHead() {
    this.head.position.y = 0.456;
    this.headBaseY = 0.456;
    this.spine.add(this.head);

    const skullGroup = new THREE.Group();
    skullGroup.position.y = 0.115;
    skullGroup.name = 'skull';
    this.head.add(skullGroup);
    this.skullGroup = skullGroup;

    const skinM = toon(this.options.skin);

    const skullGeo = new THREE.SphereGeometry(HEAD_R, 40, 30);
    skullGeo.scale(0.97, 1.14, 0.94);
    taperHead(skullGeo);
    const skull = new THREE.Mesh(skullGeo, skinM);
    skull.castShadow = true;
    addOutline(skull, 0.03);
    skullGroup.add(skull);

    // ears
    for (const side of [-1, 1] as const) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), skinM);
      ear.scale.set(0.4, 1, 0.62);
      ear.position.set(0.118 * side, -0.005, -0.005);
      skullGroup.add(ear);
    }

    // face decal — a sphere patch sharing the skull deformation
    const faceGeo = new THREE.SphereGeometry(HEAD_R * 1.012, 48, 36, Math.PI / 2 - 0.92, 1.84, 0.52, 2.06);
    faceGeo.scale(0.97, 1.14, 0.94);
    taperHead(faceGeo);
    const faceMat = new THREE.MeshBasicMaterial({
      map: this.face.texture('neutral'),
      transparent: true,
      depthWrite: false,
      alphaTest: 0.02,
      toneMapped: false,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    this.faceMesh = new THREE.Mesh(faceGeo, faceMat);
    this.faceMesh.renderOrder = 2;
    this.faceMesh.frustumCulled = false;
    skullGroup.add(this.faceMesh);

    // mouth: separate decal so it can actually move while speaking
    const mouthGeo = new THREE.SphereGeometry(HEAD_R * 1.018, 24, 16, Math.PI / 2 - 0.34, 0.68, 1.72, 0.3);
    mouthGeo.scale(0.97, 1.14, 0.94);
    taperHead(mouthGeo);
    const mouthMat = new THREE.MeshBasicMaterial({
      map: this.face.mouth('closed'),
      transparent: true,
      depthWrite: false,
      alphaTest: 0.02,
      toneMapped: false,
      polygonOffset: true,
      polygonOffsetFactor: -5,
      polygonOffsetUnits: -5,
    });
    this.mouthMesh = new THREE.Mesh(mouthGeo, mouthMat);
    this.mouthMesh.renderOrder = 3;
    this.mouthMesh.frustumCulled = false;
    skullGroup.add(this.mouthMesh);
  }

  private buildHair() {
    const o = this.options;
    const hairM = toon(o.hair, { doubleSide: true });
    const shadeM = toon(o.hairShade ?? o.hairHighlight ?? o.hair, { doubleSide: true });
    const target = this.skullGroup;

    // cap: covers the crown and the back, deliberately open at the face
    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(HEAD_R * 1.075, 32, 22, Math.PI / 2 + 0.58, Math.PI * 2 - 1.16, 0, Math.PI * 0.75),
      hairM,
    );
    cap.scale.set(1, 1.13, 1.0);
    cap.castShadow = true;
    addOutline(cap, 0.034);
    target.add(cap);

    // a slightly larger back shell gives the hair real volume
    const back = new THREE.Mesh(
      new THREE.SphereGeometry(HEAD_R * 1.12, 30, 20, Math.PI / 2 + 1.5, Math.PI * 2 - 3.0, 0.5, Math.PI * 0.6),
      hairM,
    );
    back.scale.set(1, 1.12, 1.02);
    target.add(back);

    const lock = (
      pts: [number, number, number][],
      w: number, tip: number, mat = hairM, thickness = 0.028,
    ) => {
      const flatPts = pts.map(([az, el, rmul]) => this.hp(az, el, rmul));
      const mid = flatPts[Math.floor(flatPts.length / 2)];
      const push = mid.clone().normalize();
      const mesh = ribbon(flatPts, { width: w, tipWidth: tip, thickness, material: mat, segments: 9, push });
      target.add(mesh);
      return mesh;
    };

    // fringe: locks from the crown down over the forehead, V-shaped hems
    const fringeSpec: [number, number][][] = [
      [[-0.06, 1.24], [-0.16, 0.66], [-0.24, 0.18]],
      [[0.08, 1.24], [0.20, 0.68], [0.28, 0.14]],
      [[-0.32, 1.18], [-0.44, 0.58], [-0.54, 0.22]],
      [[0.32, 1.18], [0.46, 0.60], [0.56, 0.24]],
      [[-0.60, 1.10], [-0.74, 0.50], [-0.84, 0.06]],
      [[0.62, 1.10], [0.78, 0.52], [0.88, 0.08]],
      [[-0.86, 1.02], [-1.00, 0.42], [-1.08, 0.0]],
      [[0.86, 1.02], [1.02, 0.44], [1.10, 0.02]],
      [[0.16, 1.22], [0.30, 0.74], [0.38, 0.34]],
      [[-0.20, 1.20], [-0.34, 0.72], [-0.42, 0.32]],
      [[0.0, 1.26], [0.02, 0.80], [0.04, 0.42]],
    ];
    for (let i = 0; i < fringeSpec.length; i++) {
      const f = fringeSpec[i];
      lock(
        f.map(([az, el]) => [az, el, 1.075] as [number, number, number]),
        0.05, 0.006, i % 5 === 4 ? shadeM : hairM, 0.018,
      );
    }

    // side locks framing the face
    for (const side of [-1, 1] as const) {
      lock([
        [side * 1.18, 0.78, 1.08],
        [side * 1.30, 0.05, 1.10],
        [side * 1.16, -0.62, 1.04],
      ], 0.078, 0.02, shadeM, 0.026);
      // shorter inner strand so the side of the face is framed, not curtained
      lock([
        [side * 0.92, 0.62, 1.06],
        [side * 1.02, 0.02, 1.09],
        [side * 0.94, -0.42, 1.03],
      ], 0.05, 0.012, hairM, 0.022);
    }

    switch (o.hairStyle) {
      case 'short': {
        // messy crown: short spikes radiating from the top-back
        for (let i = 0; i < 9; i++) {
          const az = 1.9 + (i / 8) * 2.6;
          const el0 = 0.95 + (i % 3) * 0.1;
          lock([
            [az, el0, 1.06],
            [az + 0.06, el0 - 0.35, 1.16],
            [az + 0.12, el0 - 0.62, 1.2],
          ], 0.075, 0.014, i % 2 ? shadeM : hairM, 0.03);
        }
        // a couple of strands on top
        lock([[0.0, 1.42, 1.02], [0.1, 1.62, 1.02], [0.22, 1.72, 0.98]], 0.06, 0.008, hairM, 0.02);
        lock([[-0.2, 1.4, 1.02], [-0.34, 1.58, 1.0], [-0.48, 1.62, 0.95]], 0.055, 0.008, shadeM, 0.02);
        break;
      }
      case 'bob': {
        for (let i = 0; i < 7; i++) {
          const az = Math.PI - 1.3 + (i / 6) * 2.6;
          lock([[az, 0.55, 1.09], [az, -0.1, 1.11], [az * 1.03, -0.72, 1.05]], 0.085, 0.03, i % 2 ? shadeM : hairM, 0.028);
        }
        break;
      }
      case 'long': {
        // long hair: shoulder-blade length strands at the back
        for (let i = 0; i < 9; i++) {
          const az = Math.PI - 1.45 + (i / 8) * 2.9;
          lock([
            [az, 0.75, 1.08],
            [az * 1.02, -0.15, 1.14],
            [az * 1.05, -1.25, 1.1],
          ], 0.12, 0.045, i % 2 ? shadeM : hairM, 0.03);
        }
        const tail = new THREE.Group();
        tail.position.set(0, -0.03, -HEAD_R * 0.9);
        for (let i = 0; i < 3; i++) {
          const t2 = ribbon([
            new THREE.Vector3((i - 1) * 0.045, 0.02, 0),
            new THREE.Vector3((i - 1) * 0.06, -HEAD_R * 1.5, -0.02),
            new THREE.Vector3((i - 1) * 0.07, -HEAD_R * 3.2, 0.03),
          ], { width: 0.11, tipWidth: 0.035, thickness: 0.035, material: i % 2 ? shadeM : hairM, segments: 8 });
          tail.add(t2);
        }
        target.add(tail);
        this.hairTail = tail;
        break;
      }
      case 'ponytail': {
        for (let i = 0; i < 5; i++) {
          const az = Math.PI - 0.9 + (i / 4) * 1.8;
          lock([[az, 0.6, 1.08], [az, 0.0, 1.12], [az, -0.6, 1.06]], 0.1, 0.03, i % 2 ? shadeM : hairM, 0.026);
        }
        const pony = new THREE.Group();
        pony.position.set(0, HEAD_R * 0.55, -HEAD_R * 1.0);
        for (let i = 0; i < 4; i++) {
          pony.add(ribbon([
            new THREE.Vector3((i - 1.5) * 0.02, 0.0, 0),
            new THREE.Vector3((i - 1.5) * 0.04, -HEAD_R * 1.1, -HEAD_R * 0.25),
            new THREE.Vector3((i - 1.5) * 0.05, -HEAD_R * 2.2, -HEAD_R * 0.1),
          ], { width: 0.1, tipWidth: 0.028, thickness: 0.04, material: i % 2 ? shadeM : hairM, segments: 8 }));
        }
        pony.add(new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.011, 6, 12), toon(this.options.accent)));
        target.add(pony);
        this.hairTail = pony;
        break;
      }
      case 'spiky': {
        for (let i = 0; i < 11; i++) {
          const az = (i / 11) * Math.PI * 2;
          const el = 0.75 + (i % 3) * 0.18;
          lock([
            [az, el, 1.05],
            [az + 0.05, el + 0.35, 1.12],
            [az + 0.1, el + 0.62, 1.18],
          ], 0.07, 0.006, i % 2 ? hairM : shadeM, 0.028);
        }
        break;
      }
      case 'wavy': {
        // two afro puffs high on the sides
        for (const side of [-1, 1] as const) {
          const puff = new THREE.Group();
          puff.position.copy(this.hp(side * 1.02, 1.05, 1.0));
          const ball = new THREE.Mesh(new THREE.SphereGeometry(HEAD_R * 0.58, 18, 14), hairM);
          ball.scale.set(1, 0.94, 1);
          ball.castShadow = true;
          addOutline(ball, 0.032);
          puff.add(ball);
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const curl = new THREE.Mesh(new THREE.SphereGeometry(HEAD_R * 0.22, 10, 8), i % 2 ? shadeM : hairM);
            curl.position.set(Math.cos(a) * HEAD_R * 0.5, Math.sin(a) * HEAD_R * 0.5, Math.sin(a * 2) * HEAD_R * 0.18);
            puff.add(curl);
          }
          target.add(puff);
        }
        // forehead curls
        for (let i = 0; i < 7; i++) {
          const az = -0.95 + i * 0.32;
          const curl = new THREE.Mesh(new THREE.SphereGeometry(HEAD_R * 0.155, 10, 8), i % 2 ? shadeM : hairM);
          curl.scale.set(1, 0.85, 0.7);
          curl.position.copy(this.hp(az, 0.74 + (i % 2) * 0.06, 1.1));
          target.add(curl);
        }
        break;
      }
    }

    // thin flyaway strands for silhouette interest
    lock([[0.9, 1.15, 1.0], [1.25, 1.3, 1.02], [1.5, 1.12, 1.0]], 0.03, 0.002, shadeM, 0.01);
    lock([[-0.9, 1.15, 1.0], [-1.25, 1.3, 1.02], [-1.5, 1.12, 1.0]], 0.03, 0.002, shadeM, 0.01);

    // Chips wears a fabric band across the brow — one torus, clearly readable
    if (o.headband) {
      const band = new THREE.Mesh(
        new THREE.TorusGeometry(HEAD_R * 1.02, HEAD_R * 0.085, 10, 40),
        toon(o.headband),
      );
      band.rotation.x = Math.PI / 2.06;
      band.position.copy(this.hp(Math.PI, 0.42, 1.02));
      band.scale.set(1, 1, 0.72);
      target.add(band);
    }

    // Noah's hibiscus, tucked above the ear on his left
    if (o.flower) {
      // unlit so the bloom keeps its colour from every angle
      const petalM = flat(o.flower, { doubleSide: true });
      const coreM = flat('#f2b23c');
      const bloom = new THREE.Group();
      for (let i = 0; i < 5; i++) {
        const petal = new THREE.Mesh(new THREE.SphereGeometry(HEAD_R * 0.19, 12, 8), petalM);
        petal.scale.set(1, 0.34, 0.78);
        const a = (i / 5) * Math.PI * 2;
        petal.position.set(Math.cos(a) * HEAD_R * 0.17, Math.sin(a) * HEAD_R * 0.17, 0);
        petal.rotation.z = a;
        bloom.add(petal);
      }
      const core = new THREE.Mesh(new THREE.SphereGeometry(HEAD_R * 0.075, 10, 8), coreM);
      bloom.add(core);
      bloom.position.copy(this.hp(-1.30, 0.78, 1.10));
      bloom.rotation.set(0.25, -1.15, 0.2);
      bloom.scale.setScalar(1.15);
      target.add(bloom);
    }
  }

  private buildExtras() {
    const o = this.options;

    // baseball cap (Van)
    if (o.cap) {
      const g = new THREE.Group();
      const crownM = toon(o.cap);
      const crown = new THREE.Mesh(new THREE.SphereGeometry(HEAD_R * 1.12, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), crownM);
      crown.scale.set(1, 0.85, 1.02);
      addOutline(crown, 0.03);
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.13, 0.016, 20, 1, false, -Math.PI * 0.55, Math.PI * 1.1), toon(o.capBrim ?? o.cap));
      brim.position.set(0, 0.012, 0.055);
      brim.scale.set(1, 1, 1.18);
      addOutline(brim, 0.024);
      const button = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), toon(o.capBrim ?? o.cap));
      button.position.y = HEAD_R * 0.56;
      g.add(crown, brim, button);
      g.position.set(0, 0.062, -0.012);
      g.rotation.x = -0.06;
      this.skullGroup.add(g);
    }

    // goggles pushed up on the forehead (Kai)
    if (o.goggles) {
      const g = new THREE.Group();
      const strapM = flat('#3a3446');
      const strap = new THREE.Mesh(new THREE.TorusGeometry(HEAD_R * 1.02, 0.009, 6, 26, Math.PI * 1.55), strapM);
      strap.rotation.x = Math.PI / 2;
      strap.rotation.z = Math.PI * 0.22;
      strap.position.y = HEAD_R * 0.52;
      const lensM = toon('#9be6ff');
      const frameM = toon('#f0e9d8');
      for (const side of [-1, 1] as const) {
        const frame = new THREE.Mesh(new THREE.CylinderGeometry(0.029, 0.029, 0.018, 14), frameM);
        frame.rotation.x = Math.PI / 2 - 0.48;
        frame.position.set(side * 0.05, HEAD_R * 0.62, 0.072);
        const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.02, 14), lensM);
        lens.rotation.x = Math.PI / 2 - 0.48;
        lens.position.set(side * 0.05, HEAD_R * 0.63, 0.075);
        addOutline(frame, 0.02);
        g.add(frame, lens);
      }
      g.add(strap);
      this.skullGroup.add(g);
    }

    // bow (Mimi)
    if (o.bow) {
      const g = new THREE.Group();
      const m = toon(o.bow);
      for (const side of [-1, 1] as const) {
        const wing = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.052, 6), m);
        wing.rotation.z = side * Math.PI * 0.5;
        wing.rotation.y = side * 0.2;
        wing.position.set(side * 0.028, 0, 0);
        addOutline(wing, 0.02);
        g.add(wing);
      }
      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.015, 10, 8), m);
      g.add(knot);
      g.position.set(0.062, HEAD_R * 0.82, -0.02);
      g.rotation.set(0.1, 0.5, -0.3);
      this.skullGroup.add(g);
    }

    // headphones
    if (o.headphones) {
      const g = new THREE.Group();
      const m = toon('#2c2b36');
      const band = new THREE.Mesh(new THREE.TorusGeometry(HEAD_R * 1.06, 0.016, 8, 24, Math.PI), m);
      band.rotation.z = Math.PI;
      band.position.y = HEAD_R * 0.34;
      g.add(band);
      for (const side of [-1, 1] as const) {
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.028, 14), m);
        cup.rotation.z = Math.PI / 2;
        cup.position.set(side * HEAD_R * 1.06, 0.0, 0.0);
        const pad = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.011, 6, 16), toon(o.accent));
        pad.rotation.y = Math.PI / 2;
        pad.position.set(side * (HEAD_R * 1.06 - 0.016 * side), 0, 0);
        addOutline(cup, 0.02);
        g.add(cup, pad);
      }
      if (o.headphones === 'neck') {
        // resting on the collarbones: a tilted ring with the cups hanging in front
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.014, 8, 24), m);
        ring.rotation.x = Math.PI / 2 - 0.5;
        ring.position.set(0, 0.378, 0.006);
        ring.scale.set(1.05, 1.0, 1.0);
        addOutline(ring, 0.016);
        this.spine.add(ring);
        for (const side of [-1, 1] as const) {
          const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.024, 14), m);
          cup.rotation.z = Math.PI / 2;
          cup.rotation.x = -0.35;
          cup.position.set(side * 0.079, 0.352, 0.03);
          addOutline(cup, 0.016);
          const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.026, 12), toon(o.accent));
          pad.rotation.z = Math.PI / 2;
          pad.rotation.x = -0.35;
          pad.position.set(side * 0.079, 0.352, 0.038);
          this.spine.add(cup, pad);
        }
      } else {
        g.position.y = 0.02;
        this.skullGroup.add(g);
      }
    }

    // cross-body fanny pack (Kai)
    if (o.fannyPack) {
      // worn on the hip, not slung across the chest (that read as a bandage)
      const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.062, 0.042), toon(o.fannyPack));
      pouch.position.set(0.095, 0.01, 0.062);
      pouch.rotation.z = -0.16;
      addOutline(pouch, 0.022);
      this.spine.add(pouch);
      const belt = new THREE.Mesh(new THREE.TorusGeometry(0.118, 0.009, 5, 20), toon(o.fannyPack));
      belt.rotation.x = Math.PI / 2 - 0.16;
      belt.scale.set(1, 0.72, 1);
      belt.position.y = 0.012;
      this.spine.add(belt);
    }

    // shopping bag in hand (Mimi)
    if (o.bag) {
      const g = new THREE.Group();
      const bag = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.13, 0.055), toon(o.bag));
      bag.position.y = -0.07;
      addOutline(bag, 0.022);
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.005, 5, 14, Math.PI), flat('#e7dccb'));
      handle.position.y = 0.0;
      g.add(bag, handle);
      g.position.set(0.01, -0.33, 0.03);
      g.rotation.z = 0.08;
      this.foreR.add(g);
    }

    // iced drink in hand (Dawn)
    if (o.drink) {
      const g = new THREE.Group();
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.026, 0.1, 12), flat(o.drink));
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.012, 12), flat('#f6f2ea'));
      lid.position.y = 0.055;
      const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.09, 6), flat('#ff7ba8'));
      straw.position.set(0.008, 0.09, 0);
      straw.rotation.z = 0.2;
      g.add(cup, lid, straw);
      g.position.set(0, -0.35, 0.05);
      this.foreL.add(g);
    }

    if (o.accessory === 'camera') {
      const g = new THREE.Group();
      const camM = toon('#25252e');
      const cam = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.065, 0.045), camM);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.026, 0.042, 16), toon('#41414f'));
      lens.rotation.x = Math.PI / 2;
      lens.position.z = 0.038;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.005, 6, 18), toon('#c8c8d6'));
      ring.position.z = 0.057;
      const flash = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.018, 0.012), flat('#fdfdff'));
      flash.position.set(0.034, 0.038, 0.016);
      addOutline(cam, 0.02);
      g.add(cam, lens, ring, flash);
      // hung at the hip on its strap, the way Kai carries it
      g.position.set(-0.088, -0.028, 0.088);
      g.rotation.z = 0.12;
      this.spine.add(g);
      // thin neck strap
      const strap = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.006, 5, 22, Math.PI * 0.9), toon('#33323f'));
      strap.position.set(0.01, 0.29, 0.01);
      strap.rotation.set(0.15, 0.2, Math.PI * 0.55);
      this.spine.add(strap);
    }
  }

  private buildShadow() {
    this.shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.95, 0.95),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.34, depthWrite: false, toneMapped: false }),
    );
    this.shadow.name = 'shadow';
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = 0.014;
    this.group.add(this.shadow);
  }

  // ── expression ────────────────────────────────────────────────────────────
  private mouthForEmotion(e: Emotion): MouthShape {
    switch (e) {
      case 'smile': return 'smile';
      case 'laugh': return 'wide';
      case 'surprise': return 'o';
      case 'sad': return 'frown';
      case 'shy': return 'soft';
      case 'angry': return 'closed';
      case 'smug': return 'smirk';
      case 'soft': return 'soft';
      default: return 'closed';
    }
  }

  private setMouth(shape: MouthShape) {
    if (this.mouthShape === shape || !this.mouthMesh) return;
    this.mouthShape = shape;
    const mat = this.mouthMesh.material as THREE.MeshBasicMaterial;
    mat.map = this.face.mouth(shape);
    mat.needsUpdate = true;
  }

  setEmotion(e: Emotion) {
    this.emotion = e;
    this.baseMouth = this.mouthForEmotion(e);
    if (this.talkT <= 0) this.setMouth(this.baseMouth);
    if (this.faceMesh) {
      (this.faceMesh.material as THREE.MeshBasicMaterial).map = this.face.texture(e, this.blinkFor > 0);
      (this.faceMesh.material as THREE.MeshBasicMaterial).needsUpdate = true;
    }
  }

  setTalking(talking: boolean) {
    if (talking) {
      this.talkT = 0.001;
      this.mouthTimer = 0;
    }
  }

  stopTalking() {
    this.talkT = 0;
  }

  wave() {
    const t0 = performance.now();
    const anim = () => {
      const k = (performance.now() - t0) / 900;
      if (k >= 1) return;
      this.armR.rotation.z = 1.9 * Math.sin(Math.min(1, k) * Math.PI) * (0.6 + 0.4 * Math.sin(k * Math.PI * 6));
      requestAnimationFrame(anim);
    };
    anim();
  }

  /** Point the head (not the whole body) at something — used for eye contact. */
  lookAtPoint(target: THREE.Vector3 | null) {
    this.lookPoint = target;
  }

  faceTowards(target: THREE.Vector3, dt: number, rate = 6) {
    const dx = target.x - this.group.position.x;
    const dz = target.z - this.group.position.z;
    if (dx * dx + dz * dz < 0.0004) return;
    const want = Math.atan2(dx, dz);
    let cur = this.group.rotation.y;
    let diff = want - cur;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    this.group.rotation.y = cur + diff * Math.min(1, dt * rate);
  }

  // ── animation ─────────────────────────────────────────────────────────────
  update(dt: number, moving: boolean, speed = 0) {
    this.t += dt;
    const run = Math.min(1, speed / 5.2);
    const walk = moving ? Math.min(1, 0.35 + speed * 0.2) : 0;
    this.phase += dt * (moving ? 6.2 + run * 5.5 : 1.5);

    const s = Math.sin(this.phase);
    const c = Math.cos(this.phase);

    // legs: hip swing + knee bend on the back stroke
    this.legL.rotation.x = s * (0.42 + run * 0.35) * walk;
    this.legR.rotation.x = -s * (0.42 + run * 0.35) * walk;
    this.shinL.rotation.x = -Math.max(0, Math.sin(this.phase - 1.1)) * (0.75 + run * 0.5) * walk;
    this.shinR.rotation.x = -Math.max(0, Math.sin(this.phase - 1.1 + Math.PI)) * (0.75 + run * 0.5) * walk;

    // arms swing opposite the legs
    const armSwing = s * (0.5 + run * 0.35) * walk;
    this.armL.rotation.x = -armSwing;
    this.armR.rotation.x = armSwing;
    this.armL.rotation.z = -this.baseArmRot - walk * 0.05;
    this.armR.rotation.z = this.baseArmRot + walk * 0.05;
    this.foreL.rotation.x = -0.16 - Math.max(0, -armSwing) * 0.9 - walk * 0.25;
    this.foreR.rotation.x = -0.16 - Math.max(0, armSwing) * 0.9 - walk * 0.25;

    // torso / hips counter-rotation and bob
    const bob = moving
      ? Math.abs(Math.sin(this.phase)) * (0.02 + run * 0.03)
      : Math.sin(this.t * 1.6) * 0.006;
    this.body.position.y = bob;
    this.hips.rotation.z = c * 0.035 * walk;
    this.hips.rotation.y = -s * 0.06 * walk;
    this.spine.rotation.y = s * 0.09 * walk;
    this.spine.rotation.x = walk * (0.04 + run * 0.1);
    this.spine.rotation.z = -c * 0.02 * walk;
    this.chest.scale.setScalar(1 + Math.sin(this.t * 1.9) * 0.012 * (1 - walk));

    // head: counter-rotation, idle tilt, look-up breathing
    this.head.rotation.y = -s * 0.05 * walk;
    this.head.rotation.z = Math.sin(this.t * 0.7) * 0.02 * (1 - walk);
    this.head.rotation.x = Math.sin(this.t * 1.1) * 0.015;
    this.head.position.y = this.headBaseY + Math.sin(this.t * 1.9) * 0.004;

    if (this.hairTail) {
      this.hairTail.rotation.x = Math.sin(this.phase * 0.8) * (0.06 + walk * 0.14);
      this.hairTail.rotation.z = Math.cos(this.phase * 0.6) * (0.03 + walk * 0.08);
    }

    // shooting pose (basketball)
    if (this.shootPose > 0) {
      const k = this.shootPose;
      this.armR.rotation.x = -2.35 * k;
      this.armL.rotation.x = -2.0 * k;
      this.foreR.rotation.x = -0.9 * k;
      this.foreL.rotation.x = -0.75 * k;
      this.armR.rotation.z = 0.22 * k;
      this.armL.rotation.z = -0.18 * k;
      this.spine.rotation.x = -0.12 * k;
    }

    // blinking (texture swap; zero cost)
    this.blinkIn -= dt;
    if (this.blinkIn <= 0) {
      this.blinkIn = 2.4 + Math.random() * 4;
      this.blinkFor = 0.11;
      const mat = this.faceMesh.material as THREE.MeshBasicMaterial;
      mat.map = this.face.texture(this.emotion, true);
      mat.needsUpdate = true;
    }
    if (this.blinkFor > 0) {
      this.blinkFor -= dt;
      if (this.blinkFor <= 0) {
        const mat = this.faceMesh.material as THREE.MeshBasicMaterial;
        mat.map = this.face.texture(this.emotion, false);
        mat.needsUpdate = true;
      }
    }

    // talking: lip-sync on the mouth decal + a small head bob
    if (this.talkT > 0) {
      this.talkT -= dt;
      this.mouthTimer -= dt;
      if (this.mouthTimer <= 0) {
        this.mouthTimer = 0.06 + Math.random() * 0.085;
        const frames: MouthShape[] = ['open', 'soft', 'wide', 'open', 'soft', 'o'];
        this.mouthFrame = (this.mouthFrame + 1) % frames.length;
        this.setMouth(frames[this.mouthFrame]);
      }
      this.head.rotation.x += Math.sin(this.t * 26) * 0.012;
      if (this.talkT <= 0) this.setMouth(this.baseMouth);
    }

    // head tracks the player within human limits
    if (this.lookPoint) {
      const dx = this.lookPoint.x - this.group.position.x;
      const dz = this.lookPoint.z - this.group.position.z;
      const dy = this.lookPoint.y - (this.group.position.y + this.height * 0.9);
      const worldYaw = Math.atan2(dx, dz);
      let rel = worldYaw - this.group.rotation.y;
      while (rel > Math.PI) rel -= Math.PI * 2;
      while (rel < -Math.PI) rel += Math.PI * 2;
      const wantYaw = THREE.MathUtils.clamp(rel, -0.75, 0.75);
      const wantPitch = THREE.MathUtils.clamp(Math.atan2(dy, Math.hypot(dx, dz)), -0.35, 0.35);
      this.head.rotation.y += (wantYaw - this.head.rotation.y) * Math.min(1, dt * 7);
      this.head.rotation.x += (-wantPitch - this.head.rotation.x) * Math.min(1, dt * 6);
    }

    // cloth: skirt swings behind the hips
    if (this.skirt) {
      const target = -Math.min(0.22, speed * 0.045) - Math.sin(this.phase * 2) * 0.02 * walk;
      this.skirt.rotation.x += (target - this.skirt.rotation.x) * Math.min(1, dt * 6);
      this.skirt.rotation.z = Math.sin(this.phase * 0.8) * 0.03 * (0.4 + walk);
    }
  }

  dispose() {
    this.face.dispose();
  }
}

/** Soft radial shadow texture used for the blob under every character. */
export function makeBlobTexture() {
  return canvasTexture(128, 128, (ctx) => {
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, 'rgba(0,0,0,.55)');
    g.addColorStop(0.55, 'rgba(0,0,0,.22)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  });
}
