import * as THREE from 'three';
import * as T from '../world/textures';
import type { UI } from './ui';
import type { AudioEngine } from '../core/audio';
import type { Input } from '../core/input';
import type { Character } from '../entities/character';
import type { Player } from '../entities/player';
import { t } from '../core/i18n';

export interface BasketHooks {
  onShotComplete: () => void;
  onRebound: () => void;
  toast: (text: string) => void;
  setLocked: (locked: boolean) => void;
  onFinish: (res: BasketResult) => void;
  getVan?: () => Character | null;
}

export interface BasketResult {
  made: number;
  shots: number;
  oppMade: number;
}

type Phase = 'idle' | 'aim' | 'charge' | 'flight' | 'resolve' | 'opponent' | 'done';

const G = 9.8;

export class BasketSystem {
  ball: THREE.Mesh;
  active = false;
  private phase: Phase = 'idle';
  private power = 0;
  private powerDir = 1;
  private charge = 0;
  private vel = new THREE.Vector3();
  private prevPos = new THREE.Vector3();
  private made = 0;
  private shots = 0;
  private shotIndex = 0;
  private totalShots = 5;
  private oppMade = 0;
  private oppShots = 0;
  private oppIndex = 0;
  private opponent: number | null = null;
  private reboundWindow = 0;
  private resolveTimer = 0;
  private rimCenter = new THREE.Vector3(13, 3.05, -3.6);
  private boardZ = -3.75;
  private boardDir = 1;
  private spot = new THREE.Vector3(13, 0, 2.6);
  private resolvePromise: ((r: BasketResult) => void) | null = null;
  private practice = false;
  private lastShotMade = false;
  private streak = 0;
  private ballHome = new THREE.Vector3();
  private heldPos = new THREE.Vector3();
  private held = true;

  constructor(
    private scene: THREE.Scene,
    private player: Player,
    private ui: UI,
    private audio: AudioEngine,
    private input: Input,
    private hooks: BasketHooks,
  ) {
    const mat = new THREE.MeshStandardMaterial({ map: T.basketballTexture(), roughness: 0.75, metalness: 0.02 });
    this.ball = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 16), mat);
    this.ball.castShadow = true;
    this.ball.visible = false;
    this.scene.add(this.ball);
  }

  setRim(rim: THREE.Vector3, boardZ: number, spot: THREE.Vector3) {
    this.rimCenter.copy(rim);
    this.boardZ = boardZ;
    this.spot.copy(spot);
    // board is behind the rim from the shooter's perspective
    this.boardDir = 1;
  }

  start(shots: number, opponentShots: number | null, practice = false): Promise<BasketResult> {
    this.active = true;
    this.practice = practice;
    this.totalShots = shots;
    this.shotIndex = 0;
    this.made = 0;
    this.shots = 0;
    this.oppMade = 0;
    this.oppShots = opponentShots ?? 0;
    this.oppIndex = 0;
    this.opponent = opponentShots;
    this.held = true;
    this.ball.visible = true;
    this.phase = 'aim';
    this.hooks.setLocked(true);
    this.ui.showBallHud(true);
    this.ui.setBallMeter(0, false);
    this.ui.setBallScore(0, this.totalShots);
    this.ui.showBanner(practice ? t('ui.ball_start') : t('ui.ball_start'), 1700);
    this.audio.cheer();
    this.updateHeldBall();
    return new Promise((resolve) => { this.resolvePromise = resolve; });
  }

  stop() {
    this.active = false;
    this.phase = 'idle';
    this.ball.visible = false;
    this.ui.showBallHud(false);
    this.hooks.setLocked(false);
    this.resolvePromise = null;
  }

  private updateHeldBall() {
    const forward = new THREE.Vector3(Math.sin(this.player.yaw), 0, Math.cos(this.player.yaw));
    this.heldPos.copy(this.player.pos).add(new THREE.Vector3(0, 1.15, 0)).add(forward.multiplyScalar(0.28));
    this.heldPos.x += Math.cos(this.player.yaw) * 0.16;
    this.heldPos.z -= Math.sin(this.player.yaw) * 0.16;
    this.ball.position.copy(this.heldPos);
  }

  handleInput(dt: number) {
    if (!this.active) return;
    const holding = this.input.shootHeld;

    if (this.phase === 'aim') {
      if (holding) {
        this.phase = 'charge';
        this.power = 0;
        this.powerDir = 1;
        this.audio.click();
        this.player.character.shootPose = 0.6;
      }
    } else if (this.phase === 'charge') {
      this.charge += dt;
      this.power += this.powerDir * dt * 1.15;
      if (this.power >= 1) { this.power = 1; this.powerDir = -1; }
      if (this.power <= 0) { this.power = 0; this.powerDir = 1; }
      this.ui.setBallMeter(this.power, true);
      this.player.character.shootPose = Math.min(1, 0.5 + this.power * 0.6);
      if (!holding || this.charge > 4) {
        this.shoot(this.power);
      }
    } else if (this.phase === 'flight' || this.phase === 'resolve' || this.phase === 'opponent') {
      if (this.reboundWindow > 0) {
        if (this.input.consume('interact') || this.input.consume('shoot') || holding) {
          this.reboundWindow = 0;
          this.hooks.onRebound();
          this.ui.flashRebound();
          this.audio.cheer();
        }
      }
    }
  }

  private shoot(power: number) {
    this.phase = 'flight';
    this.held = false;
    this.player.character.shootPose = 0;
    const sweetMin = 0.6;
    const sweetMax = 0.88;
    let err = 0;
    if (power < sweetMin) err = (sweetMin - power) / sweetMin;
    else if (power > sweetMax) err = (power - sweetMax) / (1 - sweetMax);
    const accuracy = Math.max(0, 1 - err);

    const start = this.heldPos.clone();
    const target = this.rimCenter.clone();
    const dx = target.x - start.x;
    const dz = target.z - start.z;
    const dy = target.y - start.y;
    const dist = Math.hypot(dx, dz);
    const flight = 1.05 + dist * 0.045;
    const lateral = new THREE.Vector3(dz, 0, -dx).normalize();
    const spread = (1 - accuracy) * 1.4 + 0.03;
    const sideOffset = (Math.random() * 2 - 1) * spread;
    const depthOffset = (Math.random() * 2 - 1) * spread * 0.8;

    const tgt = target.clone()
      .add(lateral.multiplyScalar(sideOffset))
      .add(new THREE.Vector3(dx, 0, dz).normalize().multiplyScalar(depthOffset));
    const vx = (tgt.x - start.x) / flight;
    const vz = (tgt.z - start.z) / flight;
    const vy = (tgt.y - start.y + 0.5 * G * flight * flight) / flight;
    this.vel.set(vx, vy, vz);
    this.ball.position.copy(start);
    this.prevPos.copy(start);
    this.shots++;
    this.shotIndex++;
    this.ui.setBallScore(this.made, Math.max(this.totalShots, this.shotIndex));
    this.audio.whoosh();
    this.resolveTimer = 0;
    this.lastShotMade = false;
    this.hooks.onShotComplete();
    this.ui.setBallMeter(0, false);
  }

  private score() {
    this.made++;
    this.lastShotMade = true;
    this.streak++;
    this.ui.setBallScore(this.made, Math.max(this.totalShots, this.shotIndex));
    this.ui.flashRebound('SWISH!');
    this.audio.swish();
    window.setTimeout(() => this.audio.cheer(), 120);
    this.phase = 'resolve';
    this.resolveTimer = 1.2;
  }

  private miss(reason: 'ground' | 'out') {
    this.streak = 0;
    if (reason === 'ground') this.audio.ballBounce();
    this.phase = 'resolve';
    this.resolveTimer = 1.0;
    void this.made;
  }

  update(dt: number) {
    if (!this.active) return;
    if (this.phase === 'aim' || this.phase === 'charge') {
      this.updateHeldBall();
      this.ball.rotation.y += dt * 2;
      return;
    }
    if (this.phase === 'flight') {
      this.prevPos.copy(this.ball.position);
      this.vel.y -= G * dt;
      this.ball.position.addScaledVector(this.vel, dt);
      this.ball.rotation.x -= dt * 6;
      this.ball.rotation.z -= dt * 2;

      const pos = this.ball.position;
      const rimY = this.rimCenter.y;
      const horiz = Math.hypot(pos.x - this.rimCenter.x, pos.z - this.rimCenter.z);

      // score: crossing the rim plane downward, inside the hoop
      if (this.prevPos.y > rimY && pos.y <= rimY && this.vel.y < 0 && horiz < 0.21) {
        this.score();
        return;
      }

      // rim collision
      if (Math.abs(pos.y - rimY) < 0.09 && horiz > 0.2 && horiz < 0.33) {
        const nx = (pos.x - this.rimCenter.x) / (horiz || 1);
        const nz = (pos.z - this.rimCenter.z) / (horiz || 1);
        this.vel.x = nx * 1.5 + (Math.random() - 0.5) * 0.7;
        this.vel.z = nz * 1.5 + (Math.random() - 0.5) * 0.7;
        this.vel.y = Math.abs(this.vel.y) * 0.35 + 0.9;
        this.audio.rim();
        this.reboundWindow = 1.1;
        this.ui.flashRebound();
      }

      // backboard
      if (this.prevPos.z > this.boardZ && pos.z <= this.boardZ && Math.abs(pos.x - this.rimCenter.x) < 0.95 && pos.y > 2.7 && pos.y < 4.0) {
        pos.z = this.boardZ + 0.06;
        this.vel.z = Math.abs(this.vel.z) * 0.55;
        this.vel.x *= 0.7;
        this.vel.y *= 0.6;
        this.audio.backboard();
        this.reboundWindow = 1.1;
      }

      if (this.reboundWindow > 0) this.reboundWindow -= dt;

      if (pos.y <= 0.12) {
        pos.y = 0.12;
        if (Math.abs(this.vel.y) > 1.2) {
          this.vel.y = Math.abs(this.vel.y) * 0.5;
          this.vel.x *= 0.6;
          this.vel.z *= 0.6;
          this.audio.ballBounce();
        } else {
          this.miss('ground');
        }
      }
      if (pos.x < 2 || pos.x > 25 || pos.z < -12 || pos.z > 22) this.miss('out');
      if (this.ball.position.y > 40) this.miss('out');
      return;
    }

    if (this.phase === 'resolve') {
      this.resolveTimer -= dt;
      if (this.resolveTimer <= 0) {
        if (this.shotIndex < this.totalShots) {
          this.phase = 'aim';
          this.held = true;
          this.updateHeldBall();
          this.player.character.shootPose = 0;
        } else if (this.opponent !== null) {
          this.startOpponent();
        } else {
          this.finish();
        }
      }
      return;
    }

    if (this.phase === 'opponent') {
      this.resolveTimer -= dt;
      if (this.resolveTimer <= 0) {
        if (this.oppIndex < this.oppShots) {
          this.oppIndex++;
          // opponent skill ~62%
          const make = Math.random() < 0.62;
          if (make) this.oppMade++;
          this.ui.setBallScore(this.made, this.totalShots, `VAN: ${this.oppMade}/${this.oppShots}`);
          this.audio.ballBounce();
          if (make) window.setTimeout(() => this.audio.swish(), 180);
          this.resolveTimer = 0.85;
        } else {
          this.finish();
        }
      }
    }
  }

  private startOpponent() {
    this.phase = 'opponent';
    this.oppIndex = 0;
    this.resolveTimer = 0.5;
    const van = this.hooks.getVan?.() ?? null;
    if (van) van.shootPose = 0.8;
    this.ui.showBanner(`${t('ui.ball_turn')} · VAN`, 1400);
  }

  private finish() {
    this.phase = 'done';
    this.active = false;
    this.ui.showBallHud(false);
    this.hooks.setLocked(false);
    const van = this.hooks.getVan?.() ?? null;
    if (van) van.shootPose = 0;
    this.player.character.shootPose = 0;
    this.ball.visible = false;
    const res = { made: this.made, shots: this.totalShots, oppMade: this.oppMade };
    this.hooks.onFinish(res);
    const cb = this.resolvePromise;
    this.resolvePromise = null;
    cb?.(res);
  }

  reset() { this.stop(); }
}
