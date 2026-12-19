import * as THREE from 'three';
import { toonGradient } from '../world/textures';

export type Emotion = 'neutral' | 'smile' | 'laugh' | 'surprise' | 'sad' | 'shy' | 'angry' | 'smug' | 'soft';

export interface CharacterOptions {
  skin: string;
  hair: string;
  hairStyle: 'short' | 'bob' | 'long' | 'ponytail' | 'spiky' | 'wavy';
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
}

const OUTLINE = new THREE.MeshBasicMaterial({ color: 0x172033, side: THREE.BackSide });
const grad = () => toonGradient(3);

function mat(color: string, opts: Partial<THREE.MeshToonMaterialParameters> = {}) {
  return new THREE.MeshToonMaterial({ color: new THREE.Color(color), gradientMap: grad(), ...opts });
}

export class Character {
  readonly group = new THREE.Group();
  readonly body = new THREE.Group();
  head = new THREE.Group();
  hairGroup = new THREE.Group();
  torso: THREE.Mesh;
  armL = new THREE.Group();
  armR = new THREE.Group();
  legL = new THREE.Group();
  legR = new THREE.Group();
  mouth: THREE.Mesh;
  browL: THREE.Mesh;
  browR: THREE.Mesh;
  eyeL: THREE.Mesh;
  eyeR: THREE.Mesh;
  blushL: THREE.Mesh;
  blushR: THREE.Mesh;
  shadow: THREE.Mesh;
  height: number;
  private walkPhase = 0;
  private idlePhase = Math.random() * Math.PI * 2;
  private emotion: Emotion = 'neutral';
  private emotionT = 0;
  private blinkT = 2 + Math.random() * 4;
  private hairTail: THREE.Object3D | null = null;
  private headBaseY = 0;
  private speechT = 0;
  shootPose = 0;
  readonly options: CharacterOptions;

  constructor(options: CharacterOptions) {
    this.options = options;
    this.height = options.height ?? 1.68;
    const scale = this.height / 1.68;
    const build = options.build ?? 1;
    this.group.add(this.body);
    this.body.scale.set(scale * build, scale, scale * build);

    const skin = mat(options.skin);
    const topM = mat(options.top);
    const bottomM = mat(options.bottom);
    const shoeM = mat(options.shoes);

    // ── legs
    const legGeo = new THREE.CapsuleGeometry(0.075, 0.58, 4, 10);
    for (const [grp, side] of [[this.legL, -1], [this.legR, 1]] as const) {
      grp.position.set(0.085 * side, 0.8, 0);
      const leg = new THREE.Mesh(legGeo, bottomM);
      leg.position.y = -0.32;
      leg.castShadow = true;
      grp.add(leg);
      this.addOutline(leg, 1.06);
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.1, 0.26), shoeM);
      shoe.position.set(0, -0.62, 0.04);
      shoe.castShadow = true;
      grp.add(shoe);
      this.body.add(grp);
    }

    if (options.skirt || options.shorts) {
      const skirt = new THREE.Mesh(
        new THREE.CylinderGeometry(options.skirt ? 0.2 : 0.2, options.skirt ? 0.31 : 0.24, options.skirt ? 0.3 : 0.22, 14),
        bottomM,
      );
      skirt.position.y = 0.7;
      skirt.castShadow = true;
      this.body.add(skirt);
      this.addOutline(skirt, 1.05);
    }

    // ── torso
    const torsoGeo = new THREE.CapsuleGeometry(0.19, 0.34, 5, 14);
    this.torso = new THREE.Mesh(torsoGeo, topM);
    this.torso.position.y = 1.08;
    this.torso.scale.set(1, 1, 0.78);
    this.torso.castShadow = true;
    this.body.add(this.torso);
    this.addOutline(this.torso, 1.055);

    // collar
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.14, 0.08, 14), mat(options.accent));
    collar.position.y = 1.31;
    this.body.add(collar);

    // neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.1, 10), skin);
    neck.position.y = 1.35;
    this.body.add(neck);

    // ── arms
    const armGeo = new THREE.CapsuleGeometry(0.058, 0.42, 4, 8);
    const handGeo = new THREE.SphereGeometry(0.062, 10, 8);
    for (const [grp, side] of [[this.armL, -1], [this.armR, 1]] as const) {
      grp.position.set(0.225 * side * (options.build ?? 1), 1.26, 0);
      const arm = new THREE.Mesh(armGeo, topM);
      arm.position.y = -0.24;
      arm.castShadow = true;
      grp.add(arm);
      this.addOutline(arm, 1.07);
      const hand = new THREE.Mesh(handGeo, skin);
      hand.position.y = -0.5;
      grp.add(hand);
      this.body.add(grp);
    }

    // ── head
    this.head.position.y = 1.5;
    this.headBaseY = 1.5;
    this.body.add(this.head);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.2, 22, 18), skin);
    skull.scale.set(1, 1.05, 0.97);
    skull.castShadow = true;
    this.head.add(skull);
    this.addOutline(skull, 1.05);

    const eyeGeo = new THREE.SphereGeometry(0.032, 12, 10);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x231a2b });
    const hiMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.eyeL = new THREE.Mesh(eyeGeo, eyeMat);
    this.eyeR = new THREE.Mesh(eyeGeo, eyeMat);
    for (const [eye, side] of [[this.eyeL, -1], [this.eyeR, 1]] as const) {
      eye.position.set(0.072 * side, 0.012, 0.183);
      eye.scale.set(1, 1.28, 0.55);
      this.head.add(eye);
      const hi = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 6), hiMat);
      hi.position.set(0.072 * side + 0.012, 0.03, 0.196);
      this.head.add(hi);
    }

    const browGeo = new THREE.BoxGeometry(0.062, 0.011, 0.014);
    const browMat = new THREE.MeshBasicMaterial({ color: options.hair });
    this.browL = new THREE.Mesh(browGeo, browMat);
    this.browR = new THREE.Mesh(browGeo, browMat);
    this.browL.position.set(-0.074, 0.078, 0.186);
    this.browR.position.set(0.074, 0.078, 0.186);
    this.head.add(this.browL, this.browR);

    this.mouth = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), new THREE.MeshBasicMaterial({ color: 0x8c3a4b }));
    this.mouth.position.set(0, -0.072, 0.188);
    this.mouth.scale.set(1.1, 0.4, 0.4);
    this.head.add(this.mouth);

    const blushMat = new THREE.MeshBasicMaterial({ color: 0xff8fa8, transparent: true, opacity: 0.0 });
    const blushGeo = new THREE.CircleGeometry(0.036, 12);
    this.blushL = new THREE.Mesh(blushGeo, blushMat);
    this.blushR = new THREE.Mesh(blushGeo, blushMat.clone());
    this.blushL.position.set(-0.115, -0.028, 0.168);
    this.blushR.position.set(0.115, -0.028, 0.168);
    this.blushL.rotation.y = -0.45;
    this.blushR.rotation.y = 0.45;
    this.head.add(this.blushL, this.blushR);

    if (options.glasses) {
      const gl = new THREE.Mesh(
        new THREE.TorusGeometry(0.05, 0.006, 6, 18),
        new THREE.MeshBasicMaterial({ color: 0x2a3346 }),
      );
      gl.position.set(-0.072, 0.012, 0.19);
      const gr = gl.clone();
      gr.position.x = 0.072;
      this.head.add(gl, gr);
    }

    this.buildHair(options);
    this.buildAccessory(options);
    this.head.add(this.hairGroup);

    // blob shadow
    this.shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 0.9),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.28, depthWrite: false }),
    );
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = 0.012;
    this.group.add(this.shadow);
  }

  private addOutline(mesh: THREE.Mesh, scale: number) {
    const o = new THREE.Mesh(mesh.geometry, OUTLINE);
    o.scale.multiplyScalar(scale);
    mesh.add(o);
  }

  private buildHair(o: CharacterOptions) {
    const hairM = mat(o.hair);
    const hiM = mat(o.hairHighlight ?? o.hair, {});
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.212, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), hairM);
    cap.position.y = 0.012;
    cap.scale.set(1.02, 1.06, 1.04);
    cap.castShadow = true;
    this.hairGroup.add(cap);
    this.addOutline(cap, 1.045);

    // front fringe
    const fringe = new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 12, 0, Math.PI, Math.PI * 0.05, Math.PI * 0.34), hairM);
    fringe.position.set(0, 0.055, 0.02);
    fringe.rotation.x = -0.25;
    fringe.scale.set(1.03, 0.9, 1.03);
    this.hairGroup.add(fringe);

    if (o.hairStyle === 'bob') {
      const sideL = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.15, 4, 8), hairM);
      sideL.position.set(-0.185, -0.06, 0.01);
      const sideR = sideL.clone(); sideR.position.x = 0.185;
      const back = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.1, 4, 10), hairM);
      back.position.set(0, -0.06, -0.11);
      back.scale.set(1.1, 1, 0.7);
      this.hairGroup.add(sideL, sideR, back);
    } else if (o.hairStyle === 'long' || o.hairStyle === 'ponytail' || o.hairStyle === 'wavy') {
      const back = new THREE.Mesh(new THREE.CapsuleGeometry(0.135, 0.34, 5, 12), hairM);
      back.position.set(0, -0.28, -0.1);
      back.scale.set(1.06, 1, 0.6);
      back.castShadow = true;
      this.hairGroup.add(back);
      const sideL = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.24, 4, 8), hairM);
      sideL.position.set(-0.19, -0.16, 0.03);
      const sideR = sideL.clone(); sideR.position.x = 0.19;
      this.hairGroup.add(sideL, sideR);
      if (o.hairStyle === 'ponytail' || o.hairStyle === 'wavy') {
        const tail = new THREE.Group();
        tail.position.set(0, 0.02, -0.18);
        const t1 = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.42, 5, 10), hairM);
        t1.position.set(0, -0.26, -0.06);
        t1.rotation.x = 0.16;
        const t2 = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.2, 4, 8), hiM);
        t2.position.set(0.02, -0.52, -0.11);
        t2.rotation.z = 0.12;
        tail.add(t1, t2);
        this.hairGroup.add(tail);
        this.hairTail = tail;
      }
    } else if (o.hairStyle === 'spiky') {
      for (let i = 0; i < 7; i++) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.16, 6), hairM);
        const a = (i / 7) * Math.PI * 2;
        spike.position.set(Math.cos(a) * 0.14, 0.16 + Math.sin(a * 2) * 0.02, Math.sin(a) * 0.13);
        spike.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5);
        this.hairGroup.add(spike);
      }
    }
  }

  private buildAccessory(o: CharacterOptions) {
    if (o.accessory === 'camera') {
      const g = new THREE.Group();
      const bodyM = mat('#22262f');
      const cam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.07), bodyM);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.06, 14), mat('#3a4152'));
      lens.rotation.x = Math.PI / 2;
      lens.position.z = 0.06;
      const flash = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.02), mat('#f4f7ff'));
      flash.position.set(0.05, 0.06, 0.02);
      g.add(cam, lens, flash);
      g.position.set(0, 1.03, 0.17);
      this.body.add(g);
      const strap = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.008, 4, 20, Math.PI), mat('#31384a'));
      strap.position.set(0, 1.18, 0.06);
      strap.rotation.x = Math.PI / 2;
      strap.rotation.z = Math.PI;
      this.body.add(strap);
    } else if (o.accessory === 'headphones') {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.018, 6, 20, Math.PI), mat('#2a2f3d'));
      band.position.y = 0.06;
      band.rotation.z = Math.PI;
      const cupL = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 12), mat('#2a2f3d'));
      cupL.rotation.z = Math.PI / 2;
      cupL.position.set(-0.2, -0.01, 0.01);
      const cupR = cupL.clone(); cupR.position.x = 0.2;
      this.hairGroup.add(band, cupL, cupR);
    }
  }

  setEmotion(e: Emotion) {
    this.emotion = e;
    this.emotionT = 0;
    const brows = {
      neutral: [0, 0], smile: [-0.05, 0.05], laugh: [-0.08, 0.08], surprise: [0.12, 0.12],
      sad: [0.14, -0.14], shy: [0.06, -0.06], angry: [-0.18, 0.18], smug: [-0.1, 0.04], soft: [0, 0],
    } as const;
    const [a, b] = brows[e];
    this.browL.rotation.z = -a;
    this.browR.rotation.z = b;
    const mouth = {
      neutral: [1.1, 0.4, 0.028], smile: [1.5, 0.5, 0.02], laugh: [1.9, 1.2, 0.03], surprise: [0.7, 0.9, 0.026],
      sad: [1.0, 0.35, 0.024], shy: [1.2, 0.45, 0.022], angry: [0.9, 0.5, 0.026], smug: [1.4, 0.35, 0.024], soft: [1.3, 0.45, 0.022],
    } as const;
    const [mx, my, mz] = mouth[e];
    this.mouth.scale.set(mx, my, mz / 0.028 * 0.4);
    this.mouth.position.y = e === 'surprise' ? -0.082 : -0.072;
    const blush = e === 'shy' || e === 'laugh' ? 0.5 : e === 'smile' || e === 'soft' ? 0.22 : 0;
    (this.blushL.material as THREE.MeshBasicMaterial).opacity = blush;
    (this.blushR.material as THREE.MeshBasicMaterial).opacity = blush;
    const eyeY = e === 'surprise' ? 1.5 : e === 'laugh' ? 0.55 : 1;
    this.eyeL.scale.y = 1.28 * eyeY;
    this.eyeR.scale.y = 1.28 * eyeY;
  }

  setTalking(talking: boolean) {
    if (talking) this.speechT = Math.max(this.speechT, 0.001);
  }

  update(dt: number, moving: boolean, speed = 0) {
    this.emotionT += dt;
    this.idlePhase += dt * (moving ? 6.2 * Math.max(0.6, speed) : 1.5);
    const walk = moving ? Math.min(1, speed / 4.4) : 0;
    const swing = Math.sin(this.idlePhase) * (0.55 + walk * 0.45) * walk;
    this.legL.rotation.x = swing;
    this.legR.rotation.x = -swing;
    this.armL.rotation.x = -swing * 0.85;
    this.armR.rotation.x = swing * 0.85;
    this.armL.rotation.z = 0.08 + walk * 0.06;
    this.armR.rotation.z = -0.08 - walk * 0.06;

    const bob = moving ? Math.abs(Math.sin(this.idlePhase)) * 0.035 * walk : Math.sin(this.idlePhase * 0.9) * 0.008;
    this.body.position.y = bob;
    this.torso.rotation.z = Math.sin(this.idlePhase) * 0.02 * walk;
    this.head.rotation.z = -this.torso.rotation.z * 0.5;
    this.head.position.y = this.headBaseY + Math.sin(this.idlePhase * 2) * 0.004;

    if (this.hairTail) this.hairTail.rotation.x = Math.sin(this.idlePhase * 0.9) * 0.05 * (1 + walk);

    if (this.shootPose > 0) {
      this.armR.rotation.x = -2.35 * this.shootPose;
      this.armL.rotation.x = -2.1 * this.shootPose;
      this.armR.rotation.z = -0.25;
      this.armL.rotation.z = 0.25;
    }

    // blink
    this.blinkT -= dt;
    if (this.blinkT < 0) {
      this.blinkT = 2.4 + Math.random() * 4.5;
      this.eyeL.scale.y = 0.15;
      this.eyeR.scale.y = 0.15;
      window.setTimeout(() => {
        this.eyeL.scale.y = this.emotion === 'surprise' ? 1.8 : 1.28;
        this.eyeR.scale.y = this.emotion === 'surprise' ? 1.8 : 1.28;
      }, 120);
    }

    // talking mouth flutter
    if (this.speechT > 0) {
      this.speechT -= dt;
      const open = 0.6 + Math.abs(Math.sin(performance.now() * 0.018)) * 1.4;
      this.mouth.scale.y = open;
      if (this.speechT <= 0) this.setEmotion(this.emotion);
    }
  }

  stopTalking() {
    this.speechT = 0;
    this.mouth.scale.y = 0.4;
  }

  wave() {
    const t0 = performance.now();
    const anim = () => {
      const k = (performance.now() - t0) / 900;
      if (k >= 1) { this.armR.rotation.z = -0.08; return; }
      this.armR.rotation.z = -2.2 + Math.sin(k * Math.PI * 4) * 0.28;
      this.armR.rotation.x = -0.35;
      requestAnimationFrame(anim);
    };
    anim();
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
}
