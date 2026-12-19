import * as THREE from 'three';
import type { UI } from './ui';
import type { AudioEngine } from '../core/audio';
import type { CameraRig } from './camera';
import { ls, t, type LString } from '../core/i18n';

export interface PhotoSubject {
  id: string;
  label: LString;
  object: THREE.Object3D;
  radius: number;
  bonus?: number;
  isVisible?: () => boolean;
}

export interface PhotoQuest {
  need: number;
  minScore: number;
  targets: string[] | null;
  taken: number;
  best: number;
  title: LString;
  resolve: (count: number, best: number) => void;
}

interface TargetView {
  id: string;
  label: string;
  score: number;
  x: number; y: number; w: number; h: number;
  good: boolean;
}

export interface PhotoHooks {
  isVoiceEnabled: () => boolean;
  onPhoto: (dataUrl: string, score: number, subject: string) => void;
  onFirstPhoto?: () => void;
  toast: (text: string) => void;
}

export class PhotoSystem {
  active = false;
  quest: PhotoQuest | null = null;
  subjects: PhotoSubject[] = [];
  private views: TargetView[] = [];
  private raycaster = new THREE.Raycaster();
  private v = new THREE.Vector3();
  private v2 = new THREE.Vector3();
  private captureCooldown = 0;
  private questResolveBaseline = 0;

  constructor(
    private rig: CameraRig,
    private renderer: THREE.WebGLRenderer,
    private scene: THREE.Scene,
    private ui: UI,
    private audio: AudioEngine,
    private hooks: PhotoHooks,
    private playerVisible: (v: boolean) => void,
  ) {}

  add(subject: PhotoSubject) { this.subjects.push(subject); }
  find(id: string) { return this.subjects.find((s) => s.id === id); }

  toggle() { this.active ? this.exit() : this.enter(); }

  enter() {
    if (this.active) return;
    this.active = true;
    this.rig.mode = 'photo';
    this.rig.photoZoom = 1.4;
    this.rig.camera.fov = 58 / this.rig.photoZoom;
    this.rig.camera.updateProjectionMatrix();
    this.playerVisible(false);
    this.ui.setPhotoMode(true);
    this.ui.setPhotoInfo(t('ui.photo_hint'));
    this.audio.whoosh();
    this.updateInfo();
  }

  exit() {
    if (!this.active) return;
    this.active = false;
    this.rig.mode = 'follow';
    this.rig.camera.fov = 58;
    this.rig.camera.updateProjectionMatrix();
    this.playerVisible(true);
    this.ui.setPhotoMode(false);
    this.ui.updatePhotoTargets([]);
    this.audio.click();
  }

  startQuest(need: number, minScore: number, targets: string[] | null, title: LString): Promise<{ count: number; best: number }> {
    return new Promise((resolve) => {
      this.quest = {
        need, minScore, targets, taken: 0, best: 0, title,
        resolve: (count, best) => resolve({ count, best }),
      };
      this.questResolveBaseline = 0;
      this.updateInfo();
    });
  }

  cancelQuest() {
    this.quest = null;
    this.updateInfo();
  }

  private updateInfo() {
    if (!this.active) return;
    if (this.quest) {
      const q = this.quest;
      this.ui.setPhotoInfo(`${ls(q.title)} · ${q.taken}/${q.need} · ≥${q.minScore}`);
    } else {
      this.ui.setPhotoInfo(t('ui.photo_hint'));
    }
  }

  update(dt: number, allowCapture: boolean) {
    this.captureCooldown = Math.max(0, this.captureCooldown - dt);
    if (!this.active) return;
    const cam = this.rig.camera;
    cam.updateMatrixWorld();
    const h = window.innerHeight;
    const w = window.innerWidth;
    const views: TargetView[] = [];

    for (const s of this.subjects) {
      if (s.isVisible && !s.isVisible()) continue;
      const ev = this.evaluate(s, cam, w, h);
      if (!ev.visible) continue;
      views.push(ev.view);
    }
    views.sort((a, b) => b.score - a.score);
    this.views = views.slice(0, 3);
    this.ui.updatePhotoTargets(this.views.map((v) => ({
      x: v.x, y: v.y, w: v.w, h: v.h, name: v.label, good: v.good,
    })));
    void allowCapture;
  }

  private evaluate(s: PhotoSubject, cam: THREE.PerspectiveCamera, w: number, h: number) {
    const center = s.object.getWorldPosition(this.v);
    const dist = center.distanceTo(cam.position);
    const ndc = this.v2.copy(center).project(cam);
    const onScreen = ndc.z > -1 && ndc.z < 1 && Math.abs(ndc.x) < 1.05 && Math.abs(ndc.y) < 1.05;
    if (!onScreen) return { visible: false, score: 0, view: null as unknown as TargetView };

    // project a point radius away along camera right axis
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0).multiplyScalar(s.radius);
    const edge = center.clone().add(right).project(cam);
    const px = Math.abs(edge.x - ndc.x) * w * 0.5;
    const py = Math.abs(edge.y - ndc.y) * h * 0.5;
    const screenRadius = Math.max(px, py, 6);

    const cx = ndc.x * 0.5 + 0.5;
    const cy = -ndc.y * 0.5 + 0.5;
    const centerDist = Math.hypot(ndc.x, ndc.y * 1.15);
    const composition = Math.max(0, 1 - centerDist * 1.15);
    const sizeRel = screenRadius / h;
    let sizeScore = 0;
    if (sizeRel > 0.035) sizeScore += Math.min(1, (sizeRel - 0.035) / 0.1) * 12;
    if (sizeRel > 0.3) sizeScore -= (sizeRel - 0.3) * 45;
    if (sizeRel < 0.02) sizeScore -= 15;

    const focus = Math.max(0, 1 - Math.abs(dist - 5.5) / 22) * 8;
    let score = 46 + composition * 34 + sizeScore + focus + (s.bonus ?? 0);
    score = Math.max(5, Math.min(100, Math.round(score)));

    return {
      visible: true,
      score,
      view: {
        id: s.id,
        label: ls(s.label),
        score,
        x: cx * w - screenRadius,
        y: cy * h - screenRadius,
        w: screenRadius * 2,
        h: screenRadius * 2,
        good: score >= 65,
      } as TargetView,
    };
  }

  capture(): boolean {
    if (!this.active || this.captureCooldown > 0) return false;
    this.captureCooldown = 0.7;
    this.audio.shutter();

    let best: { id: string; label: string; score: number } | null = null;
    for (const s of this.subjects) {
      if (s.isVisible && !s.isVisible()) continue;
      const ev = this.evaluate(s, this.rig.camera, window.innerWidth, window.innerHeight);
      if (!ev.visible) continue;
      if (!best || ev.score > best.score) best = { id: s.id, label: ev.view.label, score: ev.score };
    }

    let score = 30;
    let subjectName = '—';
    if (best) {
      score = best.score;
      subjectName = best.label;
    }

    // render fresh frame, then copy to a small canvas (4:3 crop)
    this.renderer.render(this.scene, this.rig.camera);
    const src = this.renderer.domElement;
    const c = document.createElement('canvas');
    const tw = 480, th = 360;
    c.width = tw; c.height = th;
    const ctx = c.getContext('2d')!;
    let sw = src.width, sh = src.height;
    let sx = 0, sy = 0;
    if (sw / sh > tw / th) { sw = sh * (tw / th); sx = (src.width - sw) / 2; }
    else { sh = sw * (th / tw); sy = (src.height - sh) / 2; }
    ctx.drawImage(src, sx, sy, sw, sh, 0, 0, tw, th);
    const url = c.toDataURL('image/jpeg', 0.72);

    this.hooks.onPhoto(url, score, subjectName);
    this.hooks.onFirstPhoto?.();
    this.ui.showScore(score, subjectName);
    if (score >= 65) this.audio.chime(); else this.audio.click();

    const q = this.quest;
    if (q) {
      const allowed = !q.targets || (best && q.targets.includes(best.id));
      if (allowed && score >= q.minScore) {
        q.taken++;
        q.best = Math.max(q.best, score);
        this.hooks.toast(`${ls(q.title)}: ${q.taken}/${q.need}`);
        this.updateInfo();
        if (q.taken >= q.need) {
          const done = q;
          this.quest = null;
          this.updateInfo();
          window.setTimeout(() => done.resolve(done.taken, done.best), 900);
        }
      } else if (best && allowed) {
        this.hooks.toast(`${t('ui.photo_score')}: ${score}/100 — ${t('ui.photo_quest')} ${q.taken}/${q.need}`);
      }
    }
    return true;
  }

  zoomBy(delta: number) {
    if (!this.active) return;
    this.rig.zoom(this.rig.photoZoom + delta);
  }
}
