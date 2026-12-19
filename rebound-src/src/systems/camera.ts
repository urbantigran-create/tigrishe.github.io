import * as THREE from 'three';
import type { Input } from '../core/input';

export type CameraMode = 'follow' | 'fixed' | 'photo' | 'cutscene';

export class CameraRig {
  camera: THREE.PerspectiveCamera;
  yaw = Math.PI;
  pitch = 0.16;
  dist = 4.4;
  targetDist = 4.4;
  mode: CameraMode = 'follow';
  photoZoom = 1;
  private pos = new THREE.Vector3();
  private lookGoal = new THREE.Vector3();
  private fixedPos = new THREE.Vector3();
  private fixedLook = new THREE.Vector3();
  private followFocus = new THREE.Vector3();
  private bobT = 0;
  private shakeT = 0;
  private shakeAmp = 0;
  private roll = 0;
  sensitivity = 1;
  allowLook = true;

  constructor(aspect: number) {
    this.camera = new THREE.PerspectiveCamera(58, aspect, 0.1, 420);
    this.camera.position.set(0, 3, 10);
  }

  resize(aspect: number) {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }

  setTargetDistance(d: number) { this.targetDist = d; }

  applyLook(look: THREE.Vector2) {
    if (!this.allowLook) return;
    this.yaw -= look.x * this.sensitivity;
    this.pitch += look.y * this.sensitivity;
    const min = this.mode === 'photo' ? -0.65 : -0.55;
    const max = this.mode === 'photo' ? 1.0 : 0.95;
    this.pitch = Math.max(min, Math.min(max, this.pitch));
  }

  forward(out = new THREE.Vector3()) {
    return out.set(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.yaw) * Math.cos(this.pitch)).normalize();
  }

  flatForward(out = new THREE.Vector3()) {
    return out.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)).normalize();
  }

  setFollow(focus: THREE.Vector3, instant = false) {
    this.followFocus.copy(focus);
    if (instant) {
      const off = this.offset();
      this.pos.copy(focus).add(off);
      this.camera.position.copy(this.pos);
      this.camera.lookAt(focus);
    }
  }

  private offset(out = new THREE.Vector3()) {
    const cp = Math.cos(this.pitch);
    return out.set(Math.sin(this.yaw) * cp * this.dist, Math.sin(this.pitch) * this.dist + 0.85, Math.cos(this.yaw) * cp * this.dist);
  }

  update(dt: number, focus: THREE.Vector3, moving: number) {
    this.dist += (this.targetDist - this.dist) * Math.min(1, dt * 4);
    if (this.mode === 'follow') {
      this.followFocus.lerp(focus, Math.min(1, dt * 10));
      const off = this.offset();
      const desired = this.followFocus.clone().add(off);
      if (desired.y < this.followFocus.y - 0.4) desired.y = this.followFocus.y - 0.4;
      this.pos.lerp(desired, Math.min(1, dt * 9));
      this.camera.position.copy(this.pos);
      this.bobT += dt * (4 + moving * 10);
      const bob = Math.sin(this.bobT) * 0.02 * moving;
      this.camera.position.y += bob;
      this.camera.lookAt(this.followFocus.x, this.followFocus.y + 0.25, this.followFocus.z);
      this.roll *= 0.9;
      this.camera.rotation.z = this.roll;
    } else if (this.mode === 'photo') {
      this.followFocus.lerp(focus, Math.min(1, dt * 20));
      this.camera.position.copy(this.followFocus);
      this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
      this.camera.fov += ((58 / this.photoZoom) - this.camera.fov) * Math.min(1, dt * 8);
      this.camera.updateProjectionMatrix();
    } else if (this.mode === 'cutscene') {
      this.pos.lerp(this.fixedPos, Math.min(1, dt * 3.2));
      this.lookGoal.lerp(this.fixedLook, Math.min(1, dt * 3.2));
      this.camera.position.copy(this.pos);
      this.camera.lookAt(this.lookGoal);
    }
    if (this.shakeT > 0) {
      this.shakeT -= dt;
      this.camera.position.x += (Math.random() - 0.5) * this.shakeAmp;
      this.camera.position.y += (Math.random() - 0.5) * this.shakeAmp;
    }
  }

  setPhotoFov(reset = false) {
    if (reset) { this.photoZoom = 1; this.camera.fov = 58; this.camera.updateProjectionMatrix(); }
  }

  cutTo(pos: THREE.Vector3, look: THREE.Vector3, instant = false) {
    this.mode = 'cutscene';
    this.fixedPos.copy(pos);
    this.fixedLook.copy(look);
    if (instant) {
      this.pos.copy(pos);
      this.lookGoal.copy(look);
      this.camera.position.copy(pos);
      this.camera.lookAt(look);
    }
  }

  follow() {
    this.mode = 'follow';
    this.camera.fov = 58;
    this.camera.updateProjectionMatrix();
  }

  shake(amp = 0.08, time = 0.3) {
    this.shakeAmp = amp;
    this.shakeT = time;
  }

  zoom(level: number) {
    this.photoZoom = Math.max(1, Math.min(6, level));
  }
}
