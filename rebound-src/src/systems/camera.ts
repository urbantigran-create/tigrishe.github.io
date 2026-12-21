import * as THREE from 'three';
import type { Input } from '../core/input';
import type { Collider } from '../world/world';

const CAM_BOOM_STEPS = 14;
/** На сколько точка вращения выше фокуса (фокус — грудь персонажа). */
const PIVOT_LIFT = 0.55;
/** Минимальная доля бума: ближе подпускать нельзя, иначе камера в голове. */
const BOOM_MIN = 0.18;
/** Ближе этого к цели камеру не подпускаем: иначе lookAt вырождается. */
const MIN_AIM_DIST = 0.4;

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
  private lookTarget = new THREE.Vector3();
  private bobT = 0;
  /** Доступность: отключает покачивание и тряску. */
  reducedMotion = false;
  private shakeT = 0;
  private shakeAmp = 0;
  private roll = 0;
  sensitivity = 1;
  allowLook = true;
  /** Lowest world Y the camera may reach (keeps it above floors). */
  minY = 0.7;
  colliders: Collider[] = [];
  private camRadius = 0.34;
  /** Seconds during which a scripted cut is ignored because the player just looked. */
  private lookHold = 0;
  /** Время с начала кадра-катсценки: по нему едет «дыхание» камеры. */
  private shotTime = 0;
  /** Насколько катсценка уже «села» на место (0..1). */
  private shotSettle = 0;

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
    if (look.x === 0 && look.y === 0) return;
    // A cutscene takes the camera away; the moment the player touches the mouse
    // or the stick we hand it straight back, otherwise the drag feels dead.
    if (this.mode === 'cutscene') this.follow();
    this.lookHold = 2.5;
    // Знаки именно такие: тянем мышь вправо — обзор уходит вправо, тянем вниз —
    // камера поднимается и смотрит вниз. Раньше было наоборот (как «таскание
    // мира» в OrbitControls), и на мыши это читалось как инверсия.
    // look.x отрицателен при драге вправо (см. Input), pitch>0 = камера выше
    // точки вращения, поэтому yaw += look.x, а pitch -= look.y.
    this.yaw += look.x * this.sensitivity;
    this.pitch -= look.y * this.sensitivity;
    this.clampPitch();
    // keep the angle bounded: an ever-growing float drifts after minutes of play
    const TAU = Math.PI * 2;
    this.yaw = ((this.yaw + Math.PI) % TAU + TAU) % TAU - Math.PI;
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
      this.pos.copy(this.pivot()).add(this.offset());
      this.camera.position.copy(this.pos);
      this.aim(new THREE.Vector3(focus.x, focus.y + 0.25, focus.z));
    }
  }

  /**
   * Навести камеру так, чтобы её никогда не переворачивало.
   *
   * THREE.lookAt строит базис из направления и вектора up. Если направление
   * почти вертикальное (камера над целью или строго под ней) или если камера
   * случайно оказалась в самой цели, крестное произведение вырождается — и
   * картинка встаёт с ног на голову (или трясётся кадр за кадром). Отсюда и
   * «камера переворачивается». Держим: минимальную дистанцию до цели и
   * запасной up, если смотрим почти вертикально.
   */
  private aim(target: THREE.Vector3) {
    const pos = this.camera.position;
    const dir = target.clone().sub(pos);
    let len = dir.length();
    if (len < 1e-4) {
      // камера ровно в цели — отодвигаем назад по прежнему взгляду
      const back = new THREE.Vector3(0, 0, 1).applyQuaternion(this.camera.quaternion);
      pos.addScaledVector(back, 0.35);
      return;
    }
    if (len < MIN_AIM_DIST) {
      dir.multiplyScalar(MIN_AIM_DIST / len);
      pos.copy(target).sub(dir);
      len = MIN_AIM_DIST;
    }
    dir.multiplyScalar(1 / len);

    // «Верх» камеры: мировой верх, спроецированный на плоскость взгляда.
    // Цепочка «прошлый верх» тут не годится — крен медленно уползал, и в
    // какой-то момент кадр переворачивался. У мирового верха абсолютная
    // привязка, поэтому горизонт всегда ровный. Вырожденный случай — взгляд
    // строго вниз/вверх: там проекция нулевая, и мы держим прежний верх,
    // чтобы не было рывка.
    const worldUp = new THREE.Vector3(0, 1, 0);
    const up = worldUp.addScaledVector(dir, -worldUp.dot(dir));
    if (up.lengthSq() < 1e-4) {
      const prevUp = new THREE.Vector3(0, 1, 0).applyQuaternion(this.camera.quaternion);
      up.copy(prevUp).addScaledVector(dir, -prevUp.dot(dir));
      if (up.lengthSq() < 1e-6) up.set(0, 0, -1).addScaledVector(dir, dir.z);
    }
    this.camera.up.copy(up.normalize());
    this.camera.lookAt(pos.clone().add(dir));
  }

  /** Точка вращения: чуть выше головы персонажа. */
  private pivot(out = new THREE.Vector3()) {
    return out.copy(this.followFocus).setY(this.followFocus.y + PIVOT_LIFT);
  }

  /**
   * Смещение камеры от точки вращения — честная сфера. Раньше сверху
   * добавлялось постоянное +0.85, из-за чего орбита была не сферой, а
   * сплющенной: при драге по вертикали персонаж уезжал из кадра, а «угол»
   * не соответствовал картинке.
   */
  private offset(out = new THREE.Vector3()) {
    const cp = Math.cos(this.pitch);
    return out.set(Math.sin(this.yaw) * cp * this.dist, Math.sin(this.pitch) * this.dist, Math.cos(this.yaw) * cp * this.dist);
  }

  /**
   * Пределы наклона. Раньше вместо этого прижималась готовой позиции Y
   * (desired.y = minY), и нижняя половина орбиты превращалась в скольжение по
   * полу: угол менялся, камера по высоте стояла, персонаж полз по экрану.
   * Правильно — упереться в пол углом и дальше не пускать.
   */
  private clampPitch() {
    if (this.mode === 'photo') {
      this.pitch = Math.max(-0.85, Math.min(1.05, this.pitch));
      return;
    }
    const pivotY = this.followFocus.y + PIVOT_LIFT;
    const reach = Math.max(0.8, Math.min(this.dist, this.targetDist));
    const sinMin = (this.minY - pivotY) / reach;
    const floorPitch = Math.asin(Math.max(-0.995, Math.min(0.995, sinMin)));
    this.pitch = Math.max(floorPitch, Math.min(1.0, this.pitch));
  }

  update(dt: number, focus: THREE.Vector3, moving: number) {
    if (this.lookHold > 0) this.lookHold = Math.max(0, this.lookHold - dt);
    this.dist += (this.targetDist - this.dist) * Math.min(1, dt * 4);
    if (this.mode === 'follow') {
      this.followFocus.lerp(focus, Math.min(1, dt * 10));
      // угол уже ограничен полом (clampPitch), поэтому позицию не поджимаем:
      // иначе сфера превращается в скольжение вдоль пола
      this.clampPitch();
      const pivot = this.pivot();
      const desired = pivot.clone().add(this.offset());
      // Бум укорачивается геометрией и только он: идём от точки вращения
      // наружу и останавливаемся на первой же преграде. Раньше шаг шёл
      // снаружи внутрь и принимал дальнюю свободную точку — за стеной дома
      // это давало камеру по ту сторону стены, то есть взгляд «сквозь дом».
      let t = 1;
      for (let i = 1; i <= CAM_BOOM_STEPS; i++) {
        const probe = pivot.clone().lerp(desired, i / CAM_BOOM_STEPS);
        if (this.boomBlocked(probe)) { t = Math.max(BOOM_MIN, (i - 1) / CAM_BOOM_STEPS); break; }
      }
      const goal = pivot.clone().lerp(desired, t);
      if (goal.y < this.minY) goal.y = this.minY;
      // short booms snap, because easing into a wall looks worse than a cut
      const rate = goal.distanceTo(pivot) < 0.9 ? dt * 26 : dt * 12;
      this.pos.lerp(goal, Math.min(1, rate));
      this.camera.position.copy(this.pos);
      this.bobT += dt * (4 + moving * 10);
      const bob = this.reducedMotion ? 0 : Math.sin(this.bobT) * 0.02 * moving;
      this.camera.position.y += bob;
      this.aim(this.lookTarget.set(this.followFocus.x, this.followFocus.y + 0.25, this.followFocus.z));
      // Крен — поворот вокруг собственной оси взгляда. Через camera.rotation.z
      // нельзя: rotation — это Euler 'XYZ', и запись одной компоненты после
      // lookAt пересобирает кватернион в другой последовательности. На
      // повёрнутой камере (yaw ±1.3) это заваливало горизонт — right.y доходил
      // до 0.68 при нулевом крене, и «поворот камеры» выглядел как наклон мира.
      this.roll *= 0.9;
      if (Math.abs(this.roll) > 1e-5) this.camera.rotateZ(this.roll);
    } else if (this.mode === 'photo') {
      this.followFocus.lerp(focus, Math.min(1, dt * 20));
      this.camera.position.copy(this.followFocus);
      // -pitch: matches the follow rig, where a positive pitch means "camera high, looking down"
      this.camera.rotation.set(-this.pitch, this.yaw, 0, 'YXZ');
      this.camera.fov += ((58 / this.photoZoom) - this.camera.fov) * Math.min(1, dt * 8);
      this.camera.updateProjectionMatrix();
    } else if (this.mode === 'cutscene') {
      // Катсценка не должна стоять как штатив: после того как камера села,
      // добавляем медленное «дыхание» — микро-наезд и уход вбок. Это то, что
      // отличает живой кадр от статичной картинки.
      this.shotTime += dt;
      const ease = Math.min(1, dt * 3.2);
      this.pos.lerp(this.fixedPos, ease);
      this.lookGoal.lerp(this.fixedLook, ease);
      const settled = this.pos.distanceTo(this.fixedPos) < 0.12;
      this.shotSettle = Math.max(this.shotSettle, settled ? Math.min(1, this.shotSettle + dt * 1.4) : 0);
      const drift = this.shotSettle * 0.16;
      const dir = new THREE.Vector3().subVectors(this.lookGoal, this.pos);
      if (dir.lengthSq() > 1e-6) {
        dir.normalize();
        const side = new THREE.Vector3(-dir.z, 0, dir.x).normalize();
        const sway = Math.sin(this.shotTime * 0.42) * drift;
        const push = Math.cos(this.shotTime * 0.31) * drift * 0.5;
        this.camera.position.copy(this.pos).addScaledVector(side, sway).addScaledVector(dir, push);
      } else {
        this.camera.position.copy(this.pos);
      }
      this.aim(this.lookGoal);
    }
    if (this.reducedMotion) this.shakeT = 0;
    if (this.shakeT > 0) {
      this.shakeT -= dt;
      this.camera.position.x += (Math.random() - 0.5) * this.shakeAmp;
      this.camera.position.y += (Math.random() - 0.5) * this.shakeAmp;
    }
  }

  /** True when a point is inside a collider the camera should not enter. */
  private boomBlocked(p: THREE.Vector3) {
    const r = this.camRadius;
    for (const c of this.colliders) {
      if (c.kind === 'box') {
        const h = c.h ?? Infinity;
        if (p.y > h + 0.4) continue;
        if (p.x > c.x1 - r && p.x < c.x2 + r && p.z > c.z1 - r && p.z < c.z2 + r) return true;
      } else {
        const h = c.h ?? 2.8;
        if (p.y > h + 0.4) continue;
        const dx = p.x - c.x;
        const dz = p.z - c.z;
        if (dx * dx + dz * dz < (c.r + r) * (c.r + r)) return true;
      }
    }
    return false;
  }

  setPhotoFov(reset = false) {
    if (reset) { this.photoZoom = 1; this.camera.fov = 58; this.camera.updateProjectionMatrix(); }
  }

  cutTo(pos: THREE.Vector3, look: THREE.Vector3, instant = false) {
    // Кадр «сверху вниз» запрещён конструктивно: если камера стоит почти над
    // точкой взгляда, верх камеры не определён, и картинка встаёт с ног на
    // голову. Отводим камеру в сторону, если разнос меньше 1.2 м.
    const flat = new THREE.Vector3(pos.x - look.x, 0, pos.z - look.z);
    if (flat.length() < 1.2) {
      const away = flat.lengthSq() > 1e-6
        ? flat.clone().normalize()
        : new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
      if (away.lengthSq() < 1e-6) away.set(0, 0, 1);
      pos = pos.clone().addScaledVector(away.normalize(), 1.2 - flat.length() + 0.02);
    }
    // The chapter scripts call cutTo on every beat. If the player is actively
    // orbiting, that turns into a tug of war and the camera looks frozen, so a
    // fresh look wins for a couple of seconds.
    if (this.lookHold > 0) return;
    this.mode = 'cutscene';
    this.shotTime = 0;
    this.shotSettle = 0;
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
