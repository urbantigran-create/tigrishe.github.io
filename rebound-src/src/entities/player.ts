import * as THREE from 'three';
import { Character } from './character';
import type { Collider } from '../world/world';
import type { Area } from '../story/chapters';
import type { Input } from '../core/input';

export class Player {
  readonly character: Character;
  readonly pos = new THREE.Vector3(0, 0, 24);
  yaw = Math.PI;
  groundY = 0;
  radius = 0.33;
  speed = 0;
  moving = 0;
  onGround = true;
  locked = false;
  private vy = 0;
  private stepTimer = 0;
  private targetYaw = Math.PI;
  private temp = new THREE.Vector3();
  area: Area = 'yard';
  onFootstep: ((soft: boolean) => void) | null = null;

  constructor(character: Character) {
    this.character = character;
    character.group.position.copy(this.pos);
  }

  setPosition(x: number, y: number, z: number) {
    this.pos.set(x, y, z);
    this.groundY = y;
    this.character.group.position.copy(this.pos);
    this.vy = 0;
    this.onGround = true;
  }

  faceYaw(yaw: number) {
    this.yaw = yaw;
    this.targetYaw = yaw;
    this.character.group.rotation.y = yaw;
  }

  update(dt: number, input: Input, cameraYaw: number, colliders: Collider[], jumpPressed: boolean) {
    const move = input.move;
    const wantMove = !this.locked && move.lengthSq() > 0.001;
    const running = input.run && !this.locked;
    const maxSpeed = running ? 5.2 : 2.6;

    const forward = this.temp.set(-Math.sin(cameraYaw), 0, -Math.cos(cameraYaw));
    const rightX = -forward.z;
    const rightZ = forward.x;

    let dirX = 0;
    let dirZ = 0;
    if (wantMove) {
      dirX = forward.x * (-move.y) + rightX * move.x;
      dirZ = forward.z * (-move.y) + rightZ * move.x;
      const len = Math.hypot(dirX, dirZ) || 1;
      dirX /= len; dirZ /= len;
      this.targetYaw = Math.atan2(dirX, dirZ);
    }

    const targetSpeed = wantMove ? maxSpeed * Math.min(1, move.length()) : 0;
    this.speed += (targetSpeed - this.speed) * Math.min(1, dt * (wantMove ? 9 : 12));
    if (this.speed < 0.02) this.speed = 0;

    if (wantMove) {
      this.pos.x += dirX * this.speed * dt;
      this.pos.z += dirZ * this.speed * dt;
    }

    this.resolveCollisions(colliders);

    // jump / gravity
    if (jumpPressed && this.onGround && !this.locked) {
      this.vy = 5.4;
      this.onGround = false;
      this.character.group.position.y = this.pos.y;
    }
    if (!this.onGround) {
      this.vy -= 16 * dt;
      this.pos.y += this.vy * dt;
      if (this.pos.y <= this.groundY) {
        this.pos.y = this.groundY;
        this.vy = 0;
        this.onGround = true;
      }
    } else {
      this.pos.y = this.groundY;
    }

    // rotate towards movement
    let diff = this.targetYaw - this.yaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    this.yaw += diff * Math.min(1, dt * 11);
    this.character.group.rotation.y = this.yaw;
    this.character.group.position.set(this.pos.x, this.pos.y, this.pos.z);

    this.moving += ((this.speed / 5.2) - this.moving) * Math.min(1, dt * 8);
    this.character.update(dt, this.speed > 0.15, this.speed);

    if (this.speed > 0.4) {
      this.stepTimer -= dt * (running ? 1.55 : 1);
      if (this.stepTimer <= 0) {
        this.stepTimer = 0.34;
        this.onFootstep?.(false);
      }
    } else {
      this.stepTimer = 0;
    }
  }

  private resolveCollisions(colliders: Collider[]) {
    const r = this.radius;
    for (const c of colliders) {
      if (c.kind === 'box') {
        const nx = Math.max(c.x1, Math.min(this.pos.x, c.x2));
        const nz = Math.max(c.z1, Math.min(this.pos.z, c.z2));
        const dx = this.pos.x - nx;
        const dz = this.pos.z - nz;
        const d2 = dx * dx + dz * dz;
        if (d2 < r * r) {
          const inside = d2 < 0.000001;
          if (inside) {
            // push out of the nearest edge
            const left = Math.abs(this.pos.x - c.x1);
            const right = Math.abs(c.x2 - this.pos.x);
            const up = Math.abs(this.pos.z - c.z1);
            const down = Math.abs(c.z2 - this.pos.z);
            const min = Math.min(left, right, up, down);
            if (min === left) this.pos.x = c.x1 - r;
            else if (min === right) this.pos.x = c.x2 + r;
            else if (min === up) this.pos.z = c.z1 - r;
            else this.pos.z = c.z2 + r;
          } else {
            const d = Math.sqrt(d2);
            this.pos.x = nx + (dx / d) * r;
            this.pos.z = nz + (dz / d) * r;
          }
        }
      } else {
        const dx = this.pos.x - c.x;
        const dz = this.pos.z - c.z;
        const min = r + c.r;
        const d2 = dx * dx + dz * dz;
        if (d2 < min * min && d2 > 0.000001) {
          const d = Math.sqrt(d2);
          this.pos.x = c.x + (dx / d) * min;
          this.pos.z = c.z + (dz / d) * min;
        }
      }
    }
  }

  get position() { return this.character.group.position; }
}
