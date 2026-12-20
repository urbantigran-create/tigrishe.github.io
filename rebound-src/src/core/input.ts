import * as THREE from 'three';

export type ActionName = 'interact' | 'jump' | 'photo' | 'menu' | 'map' | 'shoot' | 'run' | 'skip';

export class Input {
  keys = new Set<string>();
  move = new THREE.Vector2();
  run = false;
  shootHeld = false;
  runHeld = false;
  look = new THREE.Vector2();
  sensitivity = 1;
  invertY = false;
  enabled = true;

  private pressed = new Set<ActionName>();
  private pointerLook = new Map<number, { x: number; y: number }>();
  /** id указателей, у которых реально была нажата кнопка мыши. */
  private mouseHeld = new Set<number>();
  private stickPointer: number | null = null;
  private stickOrigin = new THREE.Vector2();
  private stickVec = new THREE.Vector2();
  private stickZone: HTMLElement | null = null;
  private stickEl: HTMLElement | null = null;
  private isTouch = false;
  /** True while the game is in free play, so a click can capture the mouse. */
  pointerLockAllowed = false;
  private zoomDelta = 0;
  /** True while a mouse/touch drag is turning the camera (used to hide the cursor). */
  dragging = false;
  /** Геймпад включён, пока в системе есть хоть один подключённый. */
  gamepadConnected = false;
  private padPrev = new Set<number>();
  /** бег/бросок «от геймпада» — отдельно от UI и клавиатуры, чтобы не гасить чужое */
  private padRunHeld = false;
  private padShoot = false;
  private padVec = new THREE.Vector2();

  constructor(private readonly canvas: HTMLElement) {
    this.isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    this.bindKeyboard();
    this.bindPointer();
  }

  get touchMode() { return this.isTouch || this.stickPointer !== null; }

  /**
   * Геймпад (стандартная раскладка W3C): левый стик — ходьба, правый — камера,
   * A — действие, B/Start — меню и пропуск, X — бросок, Y — фото, LB — бег.
   * Опрос идёт раз в кадр: события геймпадов в браузерах ненадёжны, а опрос
   * массива — дешёвый (две пары осей и десять кнопок).
   */
  private pollGamepad() {
    if (typeof navigator === 'undefined' || typeof navigator.getGamepads !== 'function') return;
    let pad: Gamepad | null = null;
    for (const p of navigator.getGamepads()) {
      if (p && p.connected) { pad = p; break; }
    }
    this.gamepadConnected = !!pad;
    if (!pad) {
      if (this.padPrev.size) this.padPrev.clear();
      this.padRunHeld = false;
      if (this.padShoot) { this.padShoot = false; this.shootHeld = false; }
      this.padVec.set(0, 0);
      return;
    }
    const dz = 0.18;
    const axis = (i: number) => {
      const v = pad.axes[i] ?? 0;
      return Math.abs(v) < dz ? 0 : (v - Math.sign(v) * dz) / (1 - dz);
    };
    const lx = axis(0);
    const ly = axis(1);
    const rx = axis(2);
    const ry = axis(3);
    this.padVec.set(lx, ly);
    if (Math.hypot(lx, ly) > 0.85) this.padRunHeld = true;
    if (rx || ry) {
      const k = 0.052 * this.sensitivity;
      this.look.x -= rx * k;
      this.look.y += (this.invertY ? ry : -ry) * k;
    }
    const held = (i: number) => !!pad.buttons[i]?.pressed || (pad.buttons[i]?.value ?? 0) > 0.5;
    const edge = (i: number) => {
      const now = held(i);
      const was = this.padPrev.has(i);
      if (now && !was) this.padPrev.add(i);
      if (!now) this.padPrev.delete(i);
      return now && !was;
    };
    if (edge(0)) this.pressed.add('interact');
    if (edge(1)) this.pressed.add('skip');
    if (edge(2)) {
      this.padShoot = true;
      this.pressed.add('shoot');
      this.shootHeld = true;
    }
    if (!held(2) && this.padShoot) {
      this.padShoot = false;
      this.shootHeld = false;
    }
    if (edge(3)) this.pressed.add('photo');
    if (edge(8)) this.pressed.add('map');
    if (edge(9)) this.pressed.add('menu');
    if (edge(12)) this.keys.add('ArrowUp');
    if (edge(13)) this.keys.add('ArrowDown');
    if (edge(14)) this.keys.add('ArrowLeft');
    if (edge(15)) this.keys.add('ArrowRight');
    for (const [btn, key] of [[12, 'ArrowUp'], [13, 'ArrowDown'], [14, 'ArrowLeft'], [15, 'ArrowRight']] as const) {
      if (!held(btn)) this.keys.delete(key);
    }
    // бег держат LB/RB/стик-L3; отпустили всё — отпускаем и бег
    this.padRunHeld = held(4) || held(7) || held(10) || Math.hypot(lx, ly) > 0.85;
  }

  private bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement) return;
      this.keys.add(e.code);
      switch (e.code) {
        case 'Space': this.pressed.add('jump'); e.preventDefault(); break;
        case 'KeyE': this.pressed.add('interact'); break;
        case 'KeyP': this.pressed.add('photo'); break;
        case 'Escape': this.pressed.add('menu'); break;
        case 'KeyM': this.pressed.add('map'); break;
        case 'KeyF': this.pressed.add('shoot'); this.shootHeld = true; break;
        case 'ShiftLeft': case 'ShiftRight': this.run = true; break;
        case 'Enter': this.pressed.add('skip'); break;
      }
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.run = false;
      if (e.code === 'KeyF') this.shootHeld = false;
    });
    window.addEventListener('blur', () => { this.keys.clear(); this.run = false; });
  }

  private get locked() {
    return typeof document !== 'undefined' && document.pointerLockElement === this.canvas;
  }

  private bindPointer() {
    const el = this.canvas;
    // Dragging has to start anywhere on the viewport except a real control:
    // the old canvas-only listener died whenever a HUD strip happened to be
    // under the finger, which read as "the camera does not turn".
    const onDown = (e: PointerEvent) => {
      if (!this.enabled) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('button, input, select, textarea, .screen, .dialogue, .joystick, .btn')) return;
      if (e.pointerType === 'mouse') {
        this.dragging = true;
        if (e.buttons & 1 || e.button === 0) this.mouseHeld.add(e.pointerId);
      }
      this.pointerLook.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { (e.currentTarget as HTMLElement | null)?.setPointerCapture?.(e.pointerId); } catch { /* capture is a nicety */ }
    };
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerdown', (e) => {
      if (e.target === el) return; // already handled by the canvas listener
      onDown(e);
    });
    window.addEventListener('pointermove', (e) => {
      if (!this.enabled) return;
      if (this.stickPointer === e.pointerId) { this.updateStick(e.clientX, e.clientY); return; }
      if (this.locked) {
        const k = 0.0023 * this.sensitivity;
        this.look.x -= (e.movementX ?? 0) * k;
        this.look.y += (this.invertY ? 1 : -1) * (e.movementY ?? 0) * k;
        return;
      }
      const prev = this.pointerLook.get(e.pointerId);
      if (!prev) return;
      // Мышь без нажатой кнопки = отпустили вне окна и pointerup потерялся.
      // Без этой проверки камера продолжала вращаться от простого движения
      // мыши («сама крутится»).
      if (e.pointerType === 'mouse' && e.buttons === 0 && this.mouseHeld.has(e.pointerId)) {
        this.pointerLook.delete(e.pointerId);
        this.mouseHeld.delete(e.pointerId);
        this.dragging = false;
        return;
      }
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      prev.x = e.clientX; prev.y = e.clientY;
      const k = (e.pointerType === 'touch' ? 0.0055 : 0.0056) * this.sensitivity;
      this.look.x -= dx * k;
      this.look.y += (this.invertY ? dy : -dy) * k;
    });
    window.addEventListener('wheel', (e) => {
      if (!this.enabled) return;
      this.zoomDelta += Math.sign(e.deltaY);
    }, { passive: true });
    const endPointerAll = () => {
      this.dragging = false;
      this.pointerLook.clear();
      this.mouseHeld.clear();
      if (this.stickPointer !== null) this.releaseStick();
    };
    const endPointer = (e: PointerEvent) => {
      this.dragging = false;
      this.pointerLook.delete(e.pointerId);
      this.mouseHeld.delete(e.pointerId);
      if (this.stickPointer === e.pointerId) this.releaseStick();
    };
    window.addEventListener('pointerup', endPointer);
    window.addEventListener('pointercancel', endPointer);
    window.addEventListener('blur', endPointerAll);
    window.addEventListener('lostpointercapture', endPointer);
  }

  attachStick(zone: HTMLElement, knob: HTMLElement) {
    this.stickZone = zone;
    this.stickEl = knob;
    zone.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      this.stickPointer = e.pointerId;
      this.stickOrigin.set(e.clientX, e.clientY);
      knob.classList.add('on');
      knob.style.left = e.clientX + 'px';
      knob.style.top = e.clientY + 'px';
      const inner = knob.querySelector('i') as HTMLElement | null;
      if (inner) inner.style.transform = 'translate(0,0)';
    });
  }

  private updateStick(x: number, y: number) {
    const dx = x - this.stickOrigin.x;
    const dy = y - this.stickOrigin.y;
    const max = 46;
    const len = Math.hypot(dx, dy) || 1;
    const cl = Math.min(len, max);
    const nx = (dx / len) * (cl / max);
    const ny = (dy / len) * (cl / max);
    this.stickVec.set(nx, ny);
    if (this.stickEl) {
      const inner = this.stickEl.querySelector('i') as HTMLElement | null;
      if (inner) inner.style.transform = `translate(${cl * (dx / len)}px, ${cl * (dy / len)}px)`;
    }
  }

  consumeZoom() {
    const z = this.zoomDelta;
    this.zoomDelta = 0;
    return z;
  }

  /** Lets the pointer lock go (menus, dialogues, pause). */
  releasePointer() {
    if (typeof document === 'undefined') return;
    if (document.pointerLockElement === this.canvas) {
      document.exitPointerLock?.();
    }
  }

  private releaseStick() {
    this.stickPointer = null;
    this.stickVec.set(0, 0);
    this.stickEl?.classList.remove('on');
  }

  /** Call once per frame, after gameplay code has read the state. */
  update() {
    this.pollGamepad();
    let x = 0;
    let y = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    const keyboard = new THREE.Vector2(x, y);
    if (keyboard.lengthSq() > 1) keyboard.normalize();
    const stick = this.stickVec;
    if (stick.lengthSq() > 0.01) {
      this.move.set(stick.x, stick.y);
    } else if (this.padVec.lengthSq() > 0.01) {
      // геймпад: оси уже с мёртвой зоной, значения те же, что у клавиатуры
      this.move.copy(this.padVec);
    } else {
      this.move.copy(keyboard);
    }
    // бег — производное состояние: его держит Shift, UI-кнопка, LB/RB или
    // сильно отклонённый стик. Раньше флаг «залипал», если при отпускании
    // была зажата любая другая клавиша.
    this.run =
      this.runHeld ||
      this.padRunHeld ||
      this.keys.has('ShiftLeft') ||
      this.keys.has('ShiftRight') ||
      this.stickVec.length() > 0.85;
  }

  consumeLook(out: THREE.Vector2) {
    out.copy(this.look);
    this.look.set(0, 0);
    return out;
  }

  wasPressed(a: ActionName) { return this.pressed.has(a); }
  consume(a: ActionName) {
    const has = this.pressed.has(a);
    this.pressed.delete(a);
    return has;
  }
  trigger(a: ActionName) { this.pressed.add(a); }
  setShootHeld(v: boolean) { this.shootHeld = v; if (v) this.pressed.add('shoot'); }
  setRunHeld(v: boolean) { this.runHeld = v; }
  endFrame() { this.pressed.clear(); }

  releaseAll() {
    this.releasePointer();
    this.keys.clear();
    this.pressed.clear();
    this.look.set(0, 0);
    this.move.set(0, 0);
    this.run = false;
    this.releaseStick();
    this.shootHeld = false;
    this.runHeld = false;
    this.padPrev.clear();
    this.padRunHeld = false;
    this.padShoot = false;
  }
}
