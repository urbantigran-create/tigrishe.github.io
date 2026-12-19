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

  constructor(private readonly canvas: HTMLElement) {
    this.isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    this.bindKeyboard();
    this.bindPointer();
  }

  get touchMode() { return this.isTouch || this.stickPointer !== null; }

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
      if (e.pointerType === 'mouse') this.dragging = true;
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
    const endPointer = (e: PointerEvent) => {
      this.dragging = false;
      this.pointerLook.delete(e.pointerId);
      if (this.stickPointer === e.pointerId) this.releaseStick();
    };
    window.addEventListener('pointerup', endPointer);
    window.addEventListener('pointercancel', endPointer);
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
    } else {
      this.move.copy(keyboard);
    }
    if (this.stickVec.lengthSq() > 0.35) this.run = this.stickVec.length() > 0.82;
    if (this.keys.size === 0 && !this.runHeld) this.run = this.stickVec.length() > 0.85;
    if (this.runHeld) this.run = true;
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
  }
}
