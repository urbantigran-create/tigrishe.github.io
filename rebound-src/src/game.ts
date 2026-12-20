import * as THREE from 'three';
import { World } from './world/world';
import { Character } from './entities/character';
import { HumanCharacter } from './entities/humanCharacter';
import type { Actor } from './entities/actor';
import { CHAR_LOOKS } from './entities/cast';
import { setOutlineViewport } from './entities/anime';
import { Player } from './entities/player';
import { CameraRig } from './systems/camera';
import { Input } from './core/input';
import { AudioEngine } from './core/audio';
import { UI } from './systems/ui';
import { DialogueSystem } from './systems/dialogue';
import { PhotoSystem } from './systems/photo';
import { BasketSystem } from './systems/basket';
import { TrainingSystem, trainingToast } from './systems/training';
import {
  loadSave, writeSave, freshSave, clearSave, type SaveData, type Settings,
} from './core/save';
import { setLang, t, ls, type LString } from './core/i18n';
import { runChapter, type ChapterHost, type Area, type NpcConfig } from './story/chapters';
import { CITY, ROOMS } from './world/city';
import { downloadAlbum } from './systems/album';
import { QuestLog, type QuestEvent } from './systems/quest-log';
import { questById, questFor } from './story/quests';
import { STEP_SECONDS, canMove, nextSpot } from './world/schedule';
import { CHAPTERS, EPILOGUES, NOTES, ACHIEVEMENTS, PEOPLE } from './story/types';
import * as T from './world/textures';
import { createRenderer } from './core/renderer';
import { BUILD } from './core/build';

interface Npc {
  id: string;
  char: Actor;
  ambient: string;
  home: THREE.Vector3;
  defaultHome?: THREE.Vector3;
  visible: boolean;
  facePlayer: boolean;
  /** накопленное время для дальнего LOD-обновления позы */
  lodT?: number;
  /** меши, которым можно выключать тени на расстоянии */
  shadowMeshes?: THREE.Mesh[];
  /** текущее состояние теней — чтобы не дёргать флаг каждый кадр */
  shadowOn?: boolean;
}

type Mode = 'boot' | 'menu' | 'play' | 'ending';

/** Все меши группы, которые умеют бросать тень (кешируется при создании NPC). */
function collectShadowCasters(root: THREE.Object3D): THREE.Mesh[] {
  const out: THREE.Mesh[] = [];
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if ((m as unknown as { isMesh?: boolean }).isMesh && m.castShadow) out.push(m);
  });
  return out;
}

export class Game {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  rig: CameraRig;
  world: World;
  input: Input;
  audio = new AudioEngine();
  ui: UI;
  save: SaveData;
  player: Player;
  playerChar: Actor;
  npcs = new Map<string, Npc>();
  dialogue: DialogueSystem;
  photo: PhotoSystem;
  basket: BasketSystem;
  training: TrainingSystem;
  mode: Mode = 'boot';

  private marker: THREE.Group;
  private markerPos = new THREE.Vector3();
  private objective: { pos: THREE.Vector3; radius: number; resolve: () => void } | null = null;
  private noteMeshes: { id: string; mesh: THREE.Object3D }[] = [];
  private interactTarget: (() => void) | null = null;
  private clock = new THREE.Clock();
  private menuAngle = 0;
  private paused = false;
  private currentPartner: Npc | null = null;
  private playSeconds = 0;
  private saveTimer = 0;
  private chapterToken = 0;
  private endedChapters = new Set<number>();
  private installPrompt: { prompt: () => Promise<void>; userChoice?: Promise<{ outcome: string }> } | null = null;

  constructor() {
    this.save = loadSave() ?? freshSave();
    this.quests = new QuestLog(this.save.progress.quests);
    setLang(this.save.settings.lang);

    this.renderer = createRenderer({
      antialias: this.save.settings.quality !== 'low',
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    const pr = this.save.settings.quality === 'low' ? 1 : this.save.settings.quality === 'ultra' ? 2 : 1.6;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, pr));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    // the headless probes stub the renderer, so ask it politely
    const buffer = this.renderer.getDrawingBufferSize?.(new THREE.Vector2());
    setOutlineViewport(buffer?.x || window.innerWidth, buffer?.y || window.innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    // Filmic tone mapping keeps cel colours from clipping to pure white under
    // the strong key light (that was the "models look washed out" bug).
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.shadowMap.enabled = this.save.settings.quality !== 'low';
    // r187 removed PCFSoftShadowMap: asking for it makes three fall back to
    // PCFShadowMap and warn. VSM is the real soft-shadow option now, but its
    // blur passes are expensive, so it is reserved for the ultra preset.
    this.renderer.shadowMap.type =
      this.save.settings.quality === 'ultra' ? THREE.VSMShadowMap : THREE.PCFShadowMap;
    T.setMaxAnisotropy(this.renderer.capabilities.getMaxAnisotropy());
    const host = document.getElementById('app')!;
    host.appendChild(this.renderer.domElement);

    this.rig = new CameraRig(window.innerWidth / window.innerHeight);
    this.input = new Input(this.renderer.domElement);
    this.ui = new UI(document.getElementById('ui')!);
    this.ui.isTouch = this.input.touchMode;
    this.audio.setVolumes({ music: this.save.settings.music, sfx: this.save.settings.sfx, vo: this.save.settings.voVolume });
    this.audio.setMusicEnabled(this.save.settings.music > 0.01);

    this.world = new World(this.save.settings.quality);
    this.world.scene = this.scene;
    this.scene.add(this.world.root);
    this.scene.fog = null;
    this.rig.colliders = this.world.colliders;

    this.playerChar = this.makeCharacter('kai');
    this.player = new Player(this.playerChar);
    this.scene.add(this.playerChar.group);
    this.player.onFootstep = () => this.audio.footstep();
    this.createNpcs();

    // objective marker
    this.marker = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.62, 0.78, 32),
      new THREE.MeshBasicMaterial({ color: 0x38d6c2, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.06;
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.16),
      new THREE.MeshBasicMaterial({ color: 0xffcf6b }),
    );
    gem.position.y = 1.9;
    gem.name = 'gem';
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 0.7, 2.2, 20, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffcf6b, transparent: true, opacity: 0.09, side: THREE.DoubleSide, depthWrite: false }),
    );
    beam.position.y = 1.1;
    this.marker.add(ring, gem, beam);
    this.marker.visible = false;
    this.scene.add(this.marker);

    this.dialogue = new DialogueSystem(this.ui, this.audio, {
      isVoiceEnabled: () => this.save.settings.voice,
      onLineStart: (who, emo, text) => {
        this.onLineStart(who, emo, text);
      },
      onLineEnd: () => this.onLineEnd(),
      onChoice: (choice) => {
        if (choice.chips) this.addBond('chips', choice.chips);
        if (choice.mimi) this.addBond('mimi', choice.mimi);
        if (choice.flag) this.save.progress.flags[choice.flag] = true;
        if (choice.note) this.collectNote(choice.note, false);
        if (choice.toast) this.ui.toast(ls(choice.toast));
        this.persist();
      },
      onDialogEnd: () => {
        this.player.locked = false;
        this.ui.letterbox(false);
        this.currentPartner = null;
        this.partnerSet = null;
        this.interactCooldown = 0.45;
        this.rig.follow();
        this.syncLock();
      },
    });

    this.photo = new PhotoSystem(this.rig, this.renderer, this.scene, this.ui, this.audio, {
      isVoiceEnabled: () => this.save.settings.voice,
      toast: (text) => this.ui.toast(text),
      onFirstPhoto: () => this.unlock('first_photo'),
      onPhoto: (url, score, subject) => {
        const p = this.save.progress;
        p.photos.push({ id: 'p' + Date.now(), url, score, subject, chapter: p.chapter + 1 });
        p.stats.photos++;
        this.ui.setJournalBadge(p.notes.length);
        if (score >= 90) this.unlock('perfect_shot');
        if (p.photos.length >= 8) this.unlock('gallery_8');
        this.persist();
        this.questEvent({ kind: 'photo', target: subject, score });
      },
    }, (v) => { this.playerChar.group.visible = v; });

    this.basket = new BasketSystem(this.scene, this.player, this.ui, this.audio, this.input, {
      onShotComplete: () => {
        this.save.progress.stats.shots = (this.save.progress.stats.shots || 0) + 1;
      },
      onRebound: () => {
        this.save.progress.stats.rebounds++;
        if (this.save.progress.stats.rebounds >= 5) this.unlock('rebound_master');
        this.persist();
      },
      toast: (text) => { if (text) this.ui.toast(text); },
      setLocked: (locked) => {
        if (!locked) this.input.setShootHeld(false);
        this.player.locked = locked;
        this.syncLock();
        this.ui.setInteractLabel(locked ? t('ui.touch_shoot') : t('ui.interact'));
      },
      getVan: () => this.npcs.get('van')?.char ?? null,
      onFinish: (res) => {
        this.save.progress.stats.made += res.made;
        if (res.made >= 3) this.unlock('hoop_3');
        this.persist();
        if (res.made > 0) this.questEvent({ kind: 'basket', made: res.made });
      },
    });

    this.training = new TrainingSystem(this.ui.root, {
      onFinish: (res) => {
        const tr = this.save.progress.training;
        tr.plays++;
        const key = res.mode === 'dribble' ? 'dribble' : 'frame';
        tr[key] = Math.max(tr[key], res.score);
        this.save.progress.stats.shots += res.mode === 'frame' ? res.hits : 0;
        if (res.grade === 'S') this.unlock('train_s');
        this.persist();
        this.ui.toast(trainingToast(res, tr[key]), 3600);
      },
      toast: (text, ms) => { if (text) this.ui.toast(text, ms ?? 2400); },
      setLocked: (locked) => {
        this.player.locked = locked;
        this.input.setShootHeld(false);
        this.syncLock();
      },
      sfx: (kind) => {
        if (kind === 'hit') this.audio.swish();
        else if (kind === 'miss') this.audio.footstep(true);
        else this.audio.chime();
      },
    });

    this.registerSubjects();
    this.registerNotes();
    this.bindUi();
    this.bindInstall();
    this.input.attachStick(this.ui.stickElements().zone, this.ui.stickElements().knob);

    window.addEventListener('resize', () => this.onResize());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.audio.stopVoice();
    });
  }

  // ═══ boot ═════════════════════════════════════════════
  async boot() {
    const fill = document.getElementById('bootFill');
    const status = document.getElementById('bootStatus');
    const setProgress = (p: number, text: string) => {
      if (fill) fill.style.width = `${Math.round(p * 100)}%`;
      if (status) status.textContent = text;
    };
    setProgress(0.12, t('ui.loading'));
    await this.nextFrame();
    setProgress(0.35, t('ui.loading'));
    await this.nextFrame();
    await this.audio.loadManifest();
    setProgress(0.62, t('ui.loading'));
    await this.nextFrame();
    this.renderer.compile(this.scene, this.rig.camera);
    setProgress(0.86, t('ui.loading'));
    await this.nextFrame();
    this.ui.setBond(this.save.progress.stats.bondChips, this.save.progress.stats.bondMimi);
    this.ui.setJournalBadge(this.save.progress.notes.length);
    this.applySettings();
    this.showMenu();
    let autostart: string | null = null;
    try {
      autostart = sessionStorage.getItem('rebound.start');
      if (autostart !== null) sessionStorage.removeItem('rebound.start');
    } catch { /* ignore */ }
    if (autostart !== null) {
      window.setTimeout(() => void this.startChapter(Number(autostart) || 0, true), 400);
    }
    this.showBuildChip();
    setProgress(1, 'OK');
    await new Promise((r) => window.setTimeout(r, 320));
    const boot = document.getElementById('boot');
    if (boot) {
      boot.classList.add('gone');
      window.setTimeout(() => boot.remove(), 800);
    }
    this.clock.start();
    this.mountStats();
    this.bindVisibility();
    this.applyAccessibility();
    this.loop();
  }

  private showBuildChip() {
    if (document.getElementById('build-chip')) return;
    const chip = document.createElement('div');
    chip.id = 'build-chip';
    chip.textContent = BUILD;
    chip.style.cssText = 'position:fixed;right:10px;bottom:8px;z-index:9999;font:600 10px/1 ui-monospace,monospace;' +
      'color:rgba(255,255,255,.55);background:rgba(8,12,20,.45);padding:5px 8px;border-radius:8px;' +
      'pointer-events:none;letter-spacing:.04em';
    document.body.appendChild(chip);
  }

  private nextFrame() {
    return new Promise<void>((r) => requestAnimationFrame(() => r()));
  }

  // ═══ characters ══════════════════════════════════════
  private makeCharacter(id: string): Actor {
    const opts = CHAR_LOOKS[id] ?? CHAR_LOOKS.kai;
    // живое тело MakeHuman; если GLB не приедет — внутри сам переключится на Character
    const c: Actor = new HumanCharacter(id, opts);
    const shadowMat = c.shadow.material as THREE.MeshBasicMaterial;
    shadowMat.map = T.shadowBlob();
    shadowMat.needsUpdate = true;
    return c;
  }

  private createNpcs() {
    const defs: { id: string; ambient: string; pos: [number, number, number] }[] = [
      { id: 'chips', ambient: 'amb_chips', pos: [13, 0, 1.5] },
      { id: 'mimi', ambient: 'amb_mimi', pos: [-4.4, 0, -26.2] },
      { id: 'van', ambient: 'amb_van', pos: [15, 0, 3] },
      { id: 'noah', ambient: 'amb_noah', pos: [8.5, 0, 12.5] },
      { id: 'dawn', ambient: 'amb_dawn', pos: [-8.6, 0, -25.4] },
      // ── the city ──────────────────────────────────────────────────────
      { id: 'msjackson', ambient: 'amb_msjackson', pos: [ROOMS.chips.x + 5.2, 0, ROOMS.chips.z + 3.0] },
      { id: 'kali', ambient: 'amb_kali', pos: [ROOMS.chips.x + 3.4, 0, ROOMS.chips.z - 1.8] },
      { id: 'bon', ambient: 'amb_bon', pos: [ROOMS.chips.x - 3.6, 0, ROOMS.chips.z + 2.4] },
      { id: 'maki', ambient: 'amb_maki', pos: [ROOMS.kai.x - 3.2, 0, ROOMS.kai.z + 2.6] },
      { id: 'coach', ambient: 'amb_coach', pos: [ROOMS.gym.x + 5.4, 0, ROOMS.gym.z + 4.4] },
      { id: 'studentA', ambient: 'amb_student_a', pos: [CITY.x - 13.2, 0, 20] },
      { id: 'studentB', ambient: 'amb_student_b', pos: [CITY.x + 13.2, 0, -14] },
      { id: 'studentC', ambient: 'amb_student_c', pos: [CITY.x + 66, 0, 112] },
    ];
    for (const d of defs) {
      const char = this.makeCharacter(d.id);
      char.group.position.set(...d.pos);
      char.group.rotation.y = Math.PI;
      this.scene.add(char.group);
      this.npcs.set(d.id, {
        id: d.id, char, ambient: d.ambient,
        home: new THREE.Vector3(...d.pos), defaultHome: new THREE.Vector3(...d.pos),
        visible: true, facePlayer: true,
        shadowMeshes: collectShadowCasters(char.group),
      });
    }
  }

  // ═══ setup helpers ════════════════════════════════════
  private registerSubjects() {
    const add = (id: string, ru: string, en: string, obj: THREE.Object3D, radius: number, bonus = 0, isVisible?: () => boolean) => {
      this.photo.add({ id, label: { ru, en }, object: obj, radius, bonus, isVisible });
    };
    const npcObj = (id: string) => this.npcs.get(id)!.char.group;
    add('chips', 'Чипс', 'Chips', npcObj('chips'), 0.95, 6, () => this.npcs.get('chips')!.char.group.visible);
    add('mimi', 'Мими', 'Mimi', npcObj('mimi'), 0.9, 6, () => this.npcs.get('mimi')!.char.group.visible);
    add('van', 'Ван', 'Van', npcObj('van'), 0.95, 4, () => this.npcs.get('van')!.char.group.visible);
    add('noah', 'Ноа', 'Noah', npcObj('noah'), 0.95, 2, () => this.npcs.get('noah')!.char.group.visible);
    add('dawn', 'Дон', 'Dawn', npcObj('dawn'), 0.9, 2, () => this.npcs.get('dawn')!.char.group.visible);
    add('sign', 'Вывеска школы', 'School sign', this.world.landmarks['sign'], 4.4, 0);
    add('notice', 'Доска объявлений', 'Notice board', this.world.landmarks['notice'], 1.4, 2);
    add('tree', 'Сакура', 'Cherry tree', this.world.landmarks['tree0'], 1.9, 3);
    add('hoop1', 'Кольцо', 'Hoop', this.world.landmarks['hoop1'], 1.7, 3);
    add('hoop2', 'Кольцо', 'Hoop', this.world.landmarks['hoop2'], 1.7, 3);
    add('fountain', 'Фонтан', 'Fountain', this.world.landmarks['fountain'], 2.1, 2);
    add('gate', 'Ворота', 'Gate', this.world.landmarks['gate'], 1.7, 1);
    add('school', 'Школа', 'School', this.world.landmarks['school'], 12, 0);
    add('cafe', 'Кафе «Пархуан»', 'Pahruan café', this.world.landmarks['sign_cafe'], 3.4, 3);
    add('cityFountain', 'Фонтан', 'Fountain', this.world.landmarks['cityFountain'], 3.0, 3);
    add('sign_arcade', 'Вывеска аркады', 'Arcade sign', this.world.landmarks['sign_arcade'], 3.0, 2);
  }

  private registerNotes() {
    for (const n of NOTES) {
      if (this.save.progress.notes.includes(n.id)) continue;
      const g = new THREE.Group();
      const paper = new THREE.Mesh(
        new THREE.PlaneGeometry(0.34, 0.44),
        new THREE.MeshBasicMaterial({ map: T.notePaper(), side: THREE.DoubleSide, transparent: true }),
      );
      paper.position.y = 1.15;
      const glow = new THREE.Mesh(
        new THREE.SphereGeometry(0.34, 12, 10),
        new THREE.MeshBasicMaterial({ color: 0xffe6a8, transparent: true, opacity: 0.16, depthWrite: false }),
      );
      glow.position.y = 1.15;
      g.add(paper, glow);
      g.position.set(n.where.x, n.where.y ?? 0, n.where.z);
      g.userData.noteId = n.id;
      g.userData.area = n.where.area;
      this.scene.add(g);
      this.noteMeshes.push({ id: n.id, mesh: g });
    }
  }

  private bindUi() {
    this.ui.onInteract = () => this.pressInteract();
    this.ui.onJump = () => this.input.trigger('jump');
    this.ui.onPhotoToggle = () => this.togglePhoto();
    this.ui.setTouchVisible(this.input.touchMode);
    this.ui.onShutter = () => this.photo.capture();
    this.ui.onMenu = () => this.togglePause();
    this.ui.onJournal = () => this.openJournal();
    this.ui.onDialogClick = () => this.dialogue.advance();
    this.ui.onScreenAction = (action, value) => this.onScreenAction(action, value);
    this.ui.getMenuData = () => this.menuData();
    this.ui.onShoot = () => this.input.setShootHeld(true);

    // Mouse QoL: a tap on the scene (no drag) shoots in photo mode and interacts otherwise.
    const surface = this.renderer.domElement as HTMLElement;
    let downX = 0;
    let downY = 0;
    let downAt = 0;
    surface.addEventListener('pointerdown', (e) => {
      downX = (e as PointerEvent).clientX ?? 0;
      downY = (e as PointerEvent).clientY ?? 0;
      downAt = performance.now();
    });
    surface.addEventListener('pointerup', (e) => {
      if ((e as PointerEvent).button !== undefined && (e as PointerEvent).button !== 0) return;
      const moved = Math.hypot(((e as PointerEvent).clientX ?? 0) - downX, ((e as PointerEvent).clientY ?? 0) - downY);
      if (moved > 8 || performance.now() - downAt > 420) return;
      if (this.mode !== 'play' || this.paused) return;
      if (this.photo.active) { this.photo.capture(); return; }
      if (this.dialogue.active) { this.ui.onDialogClick?.(); return; }
      if (this.interactCooldown <= 0) this.interactTarget?.();
    });

    // touch shoot button in ball mode: reuse interact button with hold support
    const btn = document.getElementById('ui');
    if (btn) {
      btn.addEventListener('pointerdown', (e) => {
        const target = e.target as HTMLElement;
        if (target.id === 'btn-interact' && this.basket.active) {
          this.input.setShootHeld(true);
        }
      });
      btn.addEventListener('pointerup', () => {
        if (this.basket.active) this.input.setShootHeld(false);
      });
    }
  }

  private bindInstall() {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.installPrompt = e as unknown as { prompt: () => Promise<void>; userChoice?: Promise<{ outcome: string }> };
    });
    window.addEventListener('appinstalled', () => {
      this.installPrompt = null;
      this.ui.toast(t('ui.installed'));
    });
  }

  // ═══ menu & screens ═══════════════════════════════════
  showMenu() {
    this.mode = 'menu';
    this.paused = false;
    this.input.releaseAll();
    this.ui.setTouchVisible(false);
    this.audio.startMusic('menu');
    this.world.setMood('day');
    this.player.setPosition(0, 0, 22);
    this.player.area = 'yard';
    this.player.faceYaw(Math.PI);
    this.player.locked = true;
    this.rig.yaw = 0;
    this.rig.pitch = 0.12;
    this.rig.setTargetDistance(4.4);
    for (const npc of this.npcs.values()) {
      npc.char.group.visible = true;
      npc.char.group.position.copy(npc.defaultHome ?? npc.home);
      npc.home.copy(npc.char.group.position);
      npc.char.group.rotation.y = Math.PI;
      npc.char.setEmotion('neutral');
    }
    this.ui.clear();
    this.ui.openScreen('main');
    this.ui.setBond(this.save.progress.stats.bondChips, this.save.progress.stats.bondMimi);
    this.menuAngle = this.rig.yaw;
  }

  menuData() {
    const p = this.save.progress;
    const s = this.save.settings;
    const doneFlags = (i: number) => Boolean(p.flags[`ch${i + 1}_done`]);
    return {
      settings: s,
      progress: p,
      chapters: CHAPTERS.map((c, i) => ({
        index: i,
        title: ls(c.title),
        subtitle: ls(c.subtitle),
        unlocked: i <= p.chapter || p.finished || doneFlags(i),
        done: doneFlags(i),
      })),
      notes: NOTES.filter((n) => p.notes.includes(n.id)).map((n) => ({ title: ls(n.title), desc: ls(n.text) })),
      people: PEOPLE.map((pp) => ({
        name: ls(pp.name), role: ls(pp.role), desc: ls(pp.desc),
        bond: pp.id === 'chips' ? p.stats.bondChips : pp.id === 'mimi' ? p.stats.bondMimi : undefined,
      })),
      achievements: ACHIEVEMENTS.map((a) => ({
        title: ls(a.title), desc: ls(a.desc), unlocked: p.achievements.includes(a.id),
      })),
      quests: this.quests.view().map((qv) => {
        const def = questById(qv.id);
        return {
          title: def ? ls(def.title) : qv.id,
          blurb: def ? ls(def.blurb) : '',
          status: qv.status,
          steps: qv.steps.map((st) => ({ text: ls(st.text), done: st.done, need: st.need })),
        };
      }),
      installed: window.matchMedia('(display-mode: standalone)').matches,
      canContinue: p.chapter > 0 || p.finished || Boolean(p.flags.ch1_done) || p.stats.playSeconds > 30,
    };
  }

  private onScreenAction(action: string, value?: string) {
    this.audio.click();
    switch (action) {
      case 'newgame':
        this.newGame();
        break;
      case 'continue':
        this.continueGame();
        break;
      case 'chapter':
        this.startChapter(Number(value ?? 0));
        break;
      case 'free':
        this.startFreeRoam();
        break;
      case 'resume':
        this.paused = false;
        this.ui.closeScreen();
        break;
      case 'back':
        if (this.paused && this.journalFromPlay) {
          this.journalFromPlay = false;
          this.paused = false;
          this.ui.closeScreen();
        } else if (this.paused) {
          this.ui.openScreen('pause');
        } else {
          this.ui.openScreen(this.mode === 'menu' ? 'main' : 'pause');
        }
        break;
      case 'menu':
        this.saveGame();
        this.showMenu();
        break;
      case 'restart':
        this.ui.closeScreen();
        this.startChapter(this.save.progress.chapter);
        break;
      case 'set-lang':
        this.save.settings.lang = (value as 'ru' | 'en') ?? 'ru';
        setLang(this.save.settings.lang);
        this.applySettings();
        this.persist();
        this.ui.openScreen(this.mode === 'menu' ? 'main' : 'pause');
        this.ui.openScreen('settings');
        break;
      case 'toggle-voice':
        this.save.settings.voice = !this.save.settings.voice;
        if (!this.save.settings.voice) this.audio.stopVoice();
        this.persist();
        this.ui.openScreen('settings');
        break;
      case 'toggle-motion':
        this.save.settings.reduceMotion = !this.save.settings.reduceMotion;
        this.applyAccessibility();
        this.persist();
        this.ui.openScreen('settings');
        break;
      case 'set-textScale':
        this.save.settings.textScale = [1, 1.2, 1.45].includes(Number(value)) ? Number(value) : 1;
        this.applyAccessibility();
        this.persist();
        this.ui.openScreen('settings');
        break;
      case 'toggle-subs':
        this.save.settings.subtitles = !this.save.settings.subtitles;
        this.persist();
        this.ui.openScreen('settings');
        break;
      case 'set-voVolume':
        this.save.settings.voVolume = Number(value ?? 0.9);
        this.audio.setVolumes({ music: this.save.settings.music, sfx: this.save.settings.sfx, vo: this.save.settings.voVolume });
        this.persist();
        break;
      case 'set-music':
        this.save.settings.music = Number(value ?? 0.5);
        this.audio.setVolumes({ music: this.save.settings.music, sfx: this.save.settings.sfx, vo: this.save.settings.voVolume });
        this.audio.setMusicEnabled(this.save.settings.music > 0.01);
        this.persist();
        break;
      case 'set-sfx':
        this.save.settings.sfx = Number(value ?? 0.7);
        this.audio.setVolumes({ music: this.save.settings.music, sfx: this.save.settings.sfx, vo: this.save.settings.voVolume });
        this.persist();
        break;
      case 'set-sensitivity':
        this.save.settings.sensitivity = Number(value ?? 1);
        this.applySettings();
        this.persist();
        break;
      case 'set-quality':
        this.save.settings.quality = (value as Settings['quality']) ?? 'high';
        this.persist();
        this.ui.toast(t('ui.loading'));
        window.setTimeout(() => location.reload(), 500);
        break;
      case 'fullscreen':
        if (!document.fullscreenElement) void document.documentElement.requestFullscreen?.();
        else void document.exitFullscreen?.();
        break;
      case 'install':
        void this.installApp();
        break;
      case 'reset':
        this.confirmReset();
        break;
      case 'view-photo':
        if (value) this.showPhotoOverlay(value);
        break;
      case 'album':
        void this.saveAlbumSheet();
        break;
      case 'run-hold':
        this.input.setRunHeld(value === '1');
        break;
    }
  }

  /**
   * Лист альбома: все кадры одним PNG. Кнопка в галерее, поэтому сначала
   * подтверждаем, что работа пошла — сборка двенадцати кадров на телефоне
   * занимает заметное время.
   */
  private async saveAlbumSheet() {
    if (!this.save.progress.photos.length) return;
    this.ui.toast(t('ui.album_saving'), 1200);
    const photos = [...this.save.progress.photos].map((p) => ({
      url: p.url, subject: p.subject, score: p.score,
    }));
    const done = await downloadAlbum(photos, {
      caption: `${ls({ ru: 'Рикошет сердца · кадры', en: 'Rebound of the Heart · frames' })} — ${photos.length}`,
    });
    this.ui.toast(t(done ? 'ui.album_done' : 'ui.album_fail'), 3800);
  }

  /**
   * Доступность: масштаб текста и «меньше движения». Применяется один раз при
   * старте и при каждом изменении — CSS-переменная на корне, класс на body,
   * флаг в камере. Обратной дороги нет: если игрок включил «меньше движения»,
   * значит тряска камеры ему мешает, а не украшает игру.
   */
  private applyAccessibility() {
    const { reduceMotion, textScale } = this.save.settings;
    if (typeof document !== 'undefined') {
      document.documentElement.style.setProperty('--text-scale', String(textScale));
      document.body?.classList.toggle('reduce-motion', reduceMotion);
    }
    this.rig.reducedMotion = reduceMotion;
  }

  private async installApp() {
    if (this.installPrompt) {
      try {
        await this.installPrompt.prompt();
        const choice = await this.installPrompt.userChoice;
        if (choice?.outcome === 'accepted') this.ui.toast(t('ui.installed'));
        this.installPrompt = null;
        return;
      } catch { /* ignore */ }
    }
    this.ui.toast(t('ui.install_hint'), 4200);
  }

  private confirmReset() {
    const screen = document.createElement('div');
    screen.className = 'screen';
    screen.innerHTML = `<div class="card" style="padding:24px;max-width:min(420px,92vw);text-align:center">
      <div style="font-size:16px;line-height:1.5;margin-bottom:18px">${t('ui.reset_confirm')}</div>
      <div style="display:flex;gap:10px;justify-content:center">
        <button class="btn ghost" id="cn">${t('ui.cancel')}</button>
        <button class="btn pink" id="cy">${t('ui.yes_reset')}</button>
      </div></div>`;
    document.getElementById('ui')!.appendChild(screen);
    screen.querySelector('#cn')!.addEventListener('click', () => screen.remove());
    screen.querySelector('#cy')!.addEventListener('click', () => { clearSave(); location.reload(); });
  }

  private showPhotoOverlay(url: string) {
    const screen = document.createElement('div');
    screen.className = 'screen';
    screen.style.background = 'rgba(3,6,12,.94)';
    const img = document.createElement('img');
    img.src = url;
    img.style.cssText = 'max-width:92vw;max-height:84vh;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.6)';
    screen.appendChild(img);
    screen.addEventListener('click', () => screen.remove());
    document.getElementById('ui')!.appendChild(screen);
  }

  private openJournal() {
    this.freePointer();
    this.ui.setJournalBadge(0);
    this.journalFromPlay = this.mode === 'play' && !this.paused && !this.dialogue.active;
    if (this.journalFromPlay) this.paused = true;
    this.ui.openScreen('journal');
  }

  private togglePause() {
    if (this.mode !== 'play' || this.dialogue.active || this.basket.active) return;
    this.paused = !this.paused;
    if (this.paused) {
      this.input.releaseAll();
      this.ui.openScreen('pause');
    } else {
      this.ui.closeScreen();
    }
  }

  private applySettings() {
    const s = this.save.settings;
    this.input.sensitivity = s.sensitivity;
    this.input.invertY = s.invertY;
    this.audio.setVolumes({ music: s.music, sfx: s.sfx, vo: s.voVolume });
    this.audio.setMusicEnabled(s.music > 0.01);
  }

  private persist() {
    this.save.progress.stats.playSeconds = Math.round(this.playSeconds);
    writeSave(this.save);
  }

  private saveGame() {
    if (this.mode === 'play') this.persist();
  }

  // ═══ starting chapters ═══════════════════════════════
  private newGame() {
    clearSave();
    try { sessionStorage.setItem('rebound.start', '0'); } catch { /* ignore */ }
    location.reload();
  }

  private continueGame() {
    const p = this.save.progress;
    if (p.finished) { this.startFreeRoam(); return; }
    void this.startChapter(p.chapter || 0);
  }

  async startChapter(index: number, fresh = false) {
    this.freeRoam = false;
    const token = ++this.chapterToken;
    this.mode = 'play';
    this.paused = false;
    this.endedChapters.clear();
    this.ui.closeScreen();
    this.ui.clear();
    this.dialogue.stop();
    this.basket.stop();
    this.photo.exit();
    const p = this.save.progress;
    p.chapter = Math.max(p.chapter, index);
    this.save.progress.chapter = index;
    if (fresh) {
      p.flags = {};
      p.notes = [];
      p.photos = [];
      p.stats = { shots: 0, made: 0, rebounds: 0, photos: 0, bondChips: 0, bondMimi: 0, playSeconds: 0 };
    }
    this.persist();
    this.objective = null;
    this.marker.visible = false;
    this.ui.setChapter(index + 1, ls(CHAPTERS[index].title));
    this.ui.setBond(p.stats.bondChips, p.stats.bondMimi);
    this.player.locked = false;
    this.player.area = 'yard';
    this.world.setMood('day');
    this.rig.follow();
    this.rig.setTargetDistance(4.4);
    this.rig.minY = 0.7;
    this.ui.setTouchVisible(this.input.touchMode);
    this.syncLock();
    await this.ui.fade(true, 420);
    this.audio.startMusic('day');
    // вступление играем не здесь: в этот момент экран закрыт заставкой
    // главы, и катсценка уходила бы под неё
    if (index === 0) this.pendingIntro = true;
    if (index === 0) {
      window.setTimeout(() => this.ui.toast(this.input.touchMode ? t('ui.tips_mobile') : t('ui.tips_pc'), 5200), 2600);
    }
    try {
      await runChapter(index, this.host());
    } catch (err) {
      console.error('chapter error', err);
    }
    if (token !== this.chapterToken) return;
  }

  private startFreeRoam() {
    this.mode = 'play';
    this.freeRoam = true;
    this.scheduleT = 0;
    this.scheduleStep = 0;
    this.refreshSideQuest();
    this.paused = false;
    this.ui.closeScreen();
    this.ui.clear();
    // свободная прогулка начинается там, где кончился сюжет
    const lastChapter = CHAPTERS.length - 1;
    this.save.progress.chapter = lastChapter;
    this.persist();
    this.world.setMood('sunset');
    this.audio.startMusic('roof');
    this.ui.setChapter(lastChapter + 1, ls(CHAPTERS[lastChapter].title));
    this.ui.setObjective(t('ui.tips_title'), this.input.touchMode ? t('ui.tips_mobile') : t('ui.tips_pc'));
    this.ui.setBond(this.save.progress.stats.bondChips, this.save.progress.stats.bondMimi);
    const spots: [string, [number, number, number]][] = [
      ['chips', [13, 0, 1.5]], ['mimi', [-4.4, 0, -26.2]], ['van', [15, 0, 3]],
      ['noah', [8.5, 0, 12.5]], ['dawn', [-8.6, 0, -25.4]],
    ];
    for (const [id, pos] of spots) {
      const npc = this.npcs.get(id)!;
      npc.char.group.visible = true;
      npc.char.group.position.set(...pos);
      npc.home.set(...pos);
    }
    this.player.setPosition(0, 0, 20);
    this.player.area = 'yard';
    this.player.faceYaw(Math.PI);
    this.rig.yaw = 0;
    this.rig.follow();
    this.ui.setObjective(t('ui.free_roam'), t('ui.free_roam_hint'));
    this.refreshSideQuest();
    this.ui.toast('★ ' + t('ui.free_roam'), 2600);
  }

  // ═══ dialogue hooks ═══════════════════════════════════
  /** Guarantees the speaking character stands next to the player. */
  private ensurePartner(who: string) {
    if (who === 'kai' || who === 'narr') return;
    const npc = this.npcs.get(who);
    if (!npc) return;
    const p = this.player.pos;
    const g = npc.char.group;
    const d = Math.hypot(g.position.x - p.x, g.position.z - p.z);
    const dy = Math.abs(g.position.y - p.y);
    if (g.visible && d < 6 && dy < 2) {
      npc.char.faceTowards(p, 1, 40);
      return;
    }
    const yaw = this.player.yaw;
    g.position.set(p.x + Math.sin(yaw) * 2.1, p.y, p.z + Math.cos(yaw) * 2.1);
    g.visible = true;
    npc.home.copy(g.position);
    npc.char.faceTowards(p, 1, 40);
  }

  private onLineStart(who: string, emo: string | undefined, _text: string) {
    this.ensurePartner(who);
    const npc = this.npcs.get(who);
    if (npc && npc.char.group.visible) {
      if (emo) npc.char.setEmotion(emo as never);
      npc.char.setTalking(true);
      npc.char.faceTowards(this.player.pos, 0.016, 8);
      window.setTimeout(() => npc.char.stopTalking(), 2200);
    }
    if (who === 'kai' || who === 'narr') {
      if (emo) this.playerChar.setEmotion(emo as never);
      if (who === 'kai') {
        this.playerChar.setTalking(true);
        window.setTimeout(() => this.playerChar.stopTalking(), 2000);
      }
    }
  }

  private onLineEnd() {
    for (const npc of this.npcs.values()) npc.char.stopTalking();
    this.playerChar.stopTalking();
  }

  private addBond(who: 'chips' | 'mimi', amount: number) {
    const p = this.save.progress;
    if (who === 'chips') p.stats.bondChips = Math.max(0, Math.min(100, p.stats.bondChips + amount));
    else p.stats.bondMimi = Math.max(0, Math.min(100, p.stats.bondMimi + amount));
    this.ui.setBond(p.stats.bondChips, p.stats.bondMimi);
    if (p.stats.bondChips >= 70) this.unlock('chips_bond');
    this.persist();
  }

  private unlock(id: string) {
    const p = this.save.progress;
    if (p.achievements.includes(id)) return;
    const def = ACHIEVEMENTS.find((a) => a.id === id);
    p.achievements.push(id);
    if (def) {
      this.ui.toast(`★ ${t('ui.achievement')}: ${ls(def.title)}`, 3200);
      this.audio.chime();
    }
    this.persist();
  }

  private collectNote(id: string, announce = true) {
    const n = NOTES.find((nn) => nn.id === id);
    if (!n) return;
    const p = this.save.progress;
    if (!p.notes.includes(id)) {
      p.notes.push(id);
      if (announce) {
        this.ui.toast(`📖 ${ls(n.title)}`, 3000);
        this.audio.chime();
      }
      this.ui.setJournalBadge(this.quests.active().length + 1);
      if (p.notes.length >= NOTES.length) this.unlock('all_notes');
      this.persist();
      this.questEvent({ kind: 'note', target: id });
    }
    const mesh = this.noteMeshes.find((nm) => nm.id === id);
    if (mesh) mesh.mesh.visible = false;
  }

  // ═══ interaction ══════════════════════════════════════
  private pressInteract() {
    if (this.mode !== 'play' || this.paused) return;
    if (this.dialogue.active) { this.dialogue.advance(); return; }
    if (this.basket.active) return;
    if (this.photo.active) { this.photo.capture(); return; }
    this.interactTarget?.();
  }

  private togglePhoto() {
    if (this.mode !== 'play' || this.paused || this.dialogue.active || this.basket.active) return;
    if (this.photo.active) this.photo.exit();
    else this.photo.enter();
    this.syncLock();
  }

  /** Stops mouse capture so DOM screens and dialogue boxes stay clickable. */
  private freePointer() {
    this.input.pointerLockAllowed = false;
    this.input.releasePointer();
  }

  private syncLock() {
    this.player.locked = this.dialogue.active || this.basket.active || this.photo.active || this.mode !== 'play';
    this.input.pointerLockAllowed = this.mode === 'play' && !this.paused && !this.dialogue.active && !this.basket.active;
    if (!this.input.pointerLockAllowed) this.input.releasePointer();
  }

  private nearestNpc(maxDist = 2.4): Npc | null {
    let best: Npc | null = null;
    let bestD = maxDist;
    for (const npc of this.npcs.values()) {
      if (!npc.char.group.visible) continue;
      const d = Math.hypot(npc.char.group.position.x - this.player.pos.x, npc.char.group.position.z - this.player.pos.z);
      if (d < bestD) { bestD = d; best = npc; }
    }
    return best;
  }

  private updateInteractions() {
    if (this.mode !== 'play' || this.paused || this.dialogue.active || this.basket.active || this.photo.active || this.training.active
      || this.rig.mode === 'cutscene') {
      // в катсценке подсказка «Поговорить · Мими» поверх кадра — мусор
      this.ui.hidePrompt();
      this.interactTarget = null;
      return;
    }
    let best: { d: number; label: string; act: () => void } | null = null;
    const consider = (d: number, label: string, act: () => void, max: number) => {
      if (d > max) return;
      if (!best || d < best.d) best = { d, label, act };
    };

    for (const npc of this.npcs.values()) {
      if (!npc.char.group.visible) continue;
      if (Math.abs(npc.char.group.position.y - this.player.pos.y) > 1.6) continue;
      const d = Math.hypot(npc.char.group.position.x - this.player.pos.x, npc.char.group.position.z - this.player.pos.z);
      consider(d, `${t('ui.talk')} · ${ls(NPC_NAMES[npc.id] ?? { ru: '', en: '' })}`, () => {
        if (this.dialogue.active) return;
        this.talkTo(npc);
      }, 2.6);
    }

    for (const spot of Object.values(this.world.spots)) {
      if (Math.abs(spot.pos.y - this.player.pos.y) > 3) continue;
      const d = Math.hypot(spot.pos.x - this.player.pos.x, spot.pos.z - this.player.pos.z);
      consider(d, ls(spot.label), () => this.activateSpot(spot.id), spot.radius);
    }

    for (const nm of this.noteMeshes) {
      if (!nm.mesh.visible) continue;
      if ((nm.mesh.userData.area as string) !== this.player.area) continue;
      const d = Math.hypot(nm.mesh.position.x - this.player.pos.x, nm.mesh.position.z - this.player.pos.z);
      consider(d, t('ui.read'), () => this.collectNote(nm.id), 1.7);
    }

    if (best) {
      const found = best as { d: number; label: string; act: () => void };
      this.ui.showPrompt(found.label);
      this.interactTarget = found.act;
    } else {
      this.ui.hidePrompt();
      this.interactTarget = null;
    }
  }

  /**
   * Разговор: сначала задание, потом всё остальное.
   *
   * Порядок важен — иначе игрок, у которого задание готово, получает
   * «привет, как дела» вместо сдачи и не понимает, что делать дальше.
   */
  private talkTo(npc: Npc) {
    if (this.dialogue.active) return;
    const q = questFor(npc.id);
    if (q) {
      const st = this.quests.status(q.id);
      if (st === 'idle') {
        this.startAmbient(npc);
        this.dialogue.start(q.offer, () => {
          if (!this.quests.accept(q.id)) return;
          this.persist();
          this.ui.toast(`📌 ${ls(q.title)} — ${t('ui.quest_started')}`, 3600);
          this.audio.chime();
          this.ui.setJournalBadge(this.save.progress.notes.length + this.quests.active().length);
          this.refreshSideQuest();
        });
        return;
      }
      if (st === 'ready') {
        this.startAmbient(npc);
        this.dialogue.start(q.done, () => this.claimQuest(q.id));
        return;
      }
      if (st === 'active') {
        this.ui.toast(`📌 ${ls(q.title)} — ${t('ui.quest_in_progress')}`, 2600);
      }
    }
    this.questEvent({ kind: 'talk', target: npc.id });
    this.startAmbient(npc);
  }

  /** Сдача задания: награда, достижение, тост. */
  private claimQuest(id: string) {
    const q = this.quests.claim(id);
    if (!q) return;
    if (q.reward.chips) this.addBond('chips', q.reward.chips);
    if (q.reward.mimi) this.addBond('mimi', q.reward.mimi);
    if (q.reward.achievement) this.unlock(q.reward.achievement);
    if (this.quests.summary().done >= this.quests.summary().total) this.unlock('quest_all');
    this.persist();
    this.ui.toast(`✓ ${ls(q.title)} — ${t('ui.quest_done')}`, 3600);
    this.audio.chime();
    this.refreshSideQuest();
  }

  /** Строка активного задания в HUD: ближайший незакрытый шаг. */
  private refreshSideQuest() {
    const active = this.quests.active();
    if (!active.length) { this.ui.setSideQuest(null); return; }
    const view = this.quests.view().filter((v) => v.status === 'active' || v.status === 'ready');
    const ready = view.find((v) => v.status === 'ready');
    if (ready) {
      const def = questById(ready.id);
      this.ui.setSideQuest(`✓ ${def ? ls(def.title) : ready.id} — ${t('ui.quest_ready')}`);
      return;
    }
    const first = view[0];
    const def = questById(first.id);
    const step = first.steps.find((st) => st.done < st.need);
    const counter = step && step.need > 1 ? ` (${Math.min(step.done, step.need)}/${step.need})` : '';
    this.ui.setSideQuest(
      `📌 ${def ? ls(def.title) : first.id}${step ? `: ${ls(step.text)}` : ''}${counter}`,
    );
  }

  /** Прогон события по активным заданиям; готовые подсвечиваем один раз. */
  private questEvent(ev: QuestEvent) {
    const ready = this.quests.event(ev);
    if (!ready.length) { this.refreshSideQuest(); return; }
    this.persist();
    for (const id of ready) {
      const def = this.quests.active().find((a) => a.id === id);
      if (def) this.ui.toast(`✓ ${ls(def.title)} — ${t('ui.quest_ready')}`, 3800);
    }
    this.audio.chime();
  }

  private startAmbient(npc: Npc) {
    if (this.dialogue.active) return;
    this.freePointer();
    this.dialogue.start(npc.ambient);
    this.ui.letterbox(false);
    this.player.locked = true;
    npc.char.faceTowards(this.player.pos, 0.016, 8);
  }

  private activateSpot(id: string) {
    switch (id) {
      case 'hallDoor':
        void this.teleport('hall', -100, 0, -31.6, Math.PI);
        break;
      case 'hallEntry':
        void this.teleport('yard', 0, 0, -27.0, Math.PI);
        break;
      case 'roofDoor':
        void this.teleport('roof', 120, 13, 3.6, Math.PI);
        break;
      case 'roofExit':
        void this.teleport('yard', 24, 0, -27.2, Math.PI);
        break;
      case 'studioDoor':
        void this.teleport('studio', -200, 0, -33.2, Math.PI);
        break;
      case 'studioExit':
        void this.teleport('hall', -107.4, 0, -36.4, Math.PI / 2);
        break;
      case 'ballRack':
        void this.startPractice();
        break;
      case 'trainDribble':
        void this.startTraining('dribble');
        break;
      case 'trainFrame':
        void this.startTraining('frame');
        break;
      case 'notice':
        this.ui.toast(ls({ ru: '«Весенний фестиваль: нужен фотограф» — читай в дневнике', en: '“Spring festival: photographer wanted” — see the journal' }), 3200);
        this.collectNote('n1', false);
        break;
      // ── the city ────────────────────────────────────────────────────────
      case 'cityGate':
        void this.teleport('city', this.world.citySpawn.x, 0, this.world.citySpawn.z, Math.PI);
        break;
      case 'cityBack':
        void this.teleport('yard', 0, 0, 28, Math.PI);
        break;
      case 'busStop':
        void this.teleport('yard', 0, 0, 28, Math.PI);
        this.ui.toast(ls({ ru: 'Автобус домчит до школы за пару минут.', en: 'The bus gets you to school in a couple of minutes.' }), 2600);
        break;
      case 'cityCenter':
        this.ui.toast(ls({ ru: 'Пархуан. Четыре квартала, один фонтан и слишком много сплетен.', en: 'Pahruan. Four blocks, one fountain and far too much gossip.' }), 3000);
        break;
      case 'parkFountain':
        this.ui.toast(ls({ ru: 'Вода шумит. Здесь хорошо молчать вдвоём.', en: 'The water hums. A good place to be quiet together.' }), 3000);
        break;
      case 'cafeDoor':
        void this.teleport('cafe', ROOMS.cafe.x, 0, ROOMS.cafe.z + 3.4, Math.PI);
        break;
      case 'cafeExit':
        void this.teleport('city', CITY.x - 21.6, 0, -30.8, Math.PI / 2);
        break;
      case 'storeDoor':
        void this.teleport('store', ROOMS.store.x, 0, ROOMS.store.z + 3.4, Math.PI);
        break;
      case 'storeExit':
        void this.teleport('city', CITY.x - 21.6, 0, -2.8, Math.PI / 2);
        break;
      case 'newsDoor':
        void this.teleport('news', ROOMS.news.x, 0, ROOMS.news.z + 3.4, Math.PI);
        break;
      case 'newsExit':
        void this.teleport('city', CITY.x - 21.6, 0, 27.2, Math.PI / 2);
        break;
      case 'gymDoor':
        void this.teleport('gym', ROOMS.gym.x, 0, ROOMS.gym.z + 3.4, Math.PI);
        break;
      case 'gymExit':
        void this.teleport('city', CITY.x + 21.6, 0, -30.8, -Math.PI / 2);
        break;
      case 'kaiDoor':
        void this.teleport('kai', ROOMS.kai.x, 0, ROOMS.kai.z + 3.4, Math.PI);
        break;
      case 'kaiExit':
        void this.teleport('city', CITY.x + 62, 0, 24.4, Math.PI);
        break;
      case 'chipsDoor':
        void this.teleport('chips', ROOMS.chips.x, 0, ROOMS.chips.z + 3.4, Math.PI);
        break;
      case 'chipsExit':
        void this.teleport('city', CITY.x + 62, 0, -97.6, Math.PI);
        break;
      case 'booksDoor':
        this.ui.toast(ls({ ru: '«Книги и принты» закрыты — на двери записка: «вернусь в шесть».', en: '“Books & prints” is closed — a note says “back at six”.' }), 3000);
        break;
      case 'arcadeDoor':
        this.ui.toast(ls({ ru: 'В аркаде грохочет автомат. Кажется, Бон опять обыгрывает Вана.', en: 'The arcade is thundering. Looks like Bon is beating Van again.' }), 3200);
        break;
      case 'roofView':
        this.ui.toast(ls({ ru: 'Город внизу выглядит как схема. Дыши.', en: 'The city below looks like a diagram. Breathe.' }), 3000);
        break;
      default:
        break;
    }
  }

  /**
   * Тренировка у щита: мини-игра поверх сцены.
   * Герой замирает, камера остаётся на месте, управление возвращается по выходу.
   */
  private async startTraining(mode: 'dribble' | 'frame') {
    if (this.training.active || this.basket.active || this.photo.active || this.dialogue.active) return;
    this.ui.hidePrompt();
    this.player.character.update(0, false, 0);
    const res = await this.training.start(mode);
    const best = mode === 'dribble' ? this.save.progress.training.dribble : this.save.progress.training.frame;
    this.ui.toast(trainingToast(res, best), 3800);
  }

  private async startPractice() {
    if (this.basket.active) return;
    const rim = this.world.hoops[0].rim;
    this.basket.setRim(rim, rim.z - 0.15, new THREE.Vector3(13, 0, 2.6));
    this.player.setPosition(13.2, 0, 4.2);
    this.player.area = 'yard';
    this.player.faceYaw(Math.PI);
    this.rig.yaw = 0;
    this.ui.toast(ls({ ru: 'Разминка: держи кнопку броска и отпускай в зелёной зоне', en: 'Warm-up: hold the shoot button, release in the green zone' }), 3600);
    this.audio.startMusic('court');
    const res = await this.basket.start(5, null, true);
    this.ui.toast(`${t('ui.practice_done')}: ${res.made}/5`, 2800);
    this.audio.startMusic(this.world.currentMood === 'sunset' ? 'roof' : 'day');
  }

  // ═══ teleport ════════════════════════════════════════
  async teleport(area: Area, x: number, y: number, z: number, yaw: number) {
    if (this.photo.active) this.photo.exit();
    await this.ui.fade(true, 380);
    this.player.setPosition(x, y, z);
    this.player.area = area;
    this.player.faceYaw(yaw);
    this.rig.yaw = yaw + Math.PI;
    this.rig.pitch = 0.16;
    this.rig.follow();
    this.rig.setFollow(new THREE.Vector3(x, y + 1.35, z), true);
    this.playerChar.group.visible = true;
    if (area === 'hall') this.audio.startMusic('day');
    if (area === 'roof') this.audio.startMusic('roof');
    if (area === 'city' || area === 'cafe' || area === 'store' || area === 'gym' || area === 'news' || area === 'kai' || area === 'chips') {
      this.audio.startMusic('day');
    }
    await this.ui.fade(false, 420);
  }

  // ═══ chapter host API ═════════════════════════════════
  private host(): ChapterHost {
    return {
      card: async (num, title, subtitle) => {
        this.audio.whoosh();
        await this.ui.chapterCard(num, ls(title), ls(subtitle));
      },
      dialog: async (id) => {
        // вступление — перед первой репликой главы: заставка главы уже ушла,
        // игрок уже в мире, и катсценка читается как начало сцены
        if (this.pendingIntro) {
          this.pendingIntro = false;
          await this.playShots(this.introShots(), true);
        }
        return new Promise<void>((resolve) => {
        this.freePointer();
        this.partnerSet = null;
        this.dialogue.start(id, () => resolve());
        this.player.locked = true;
        this.ui.letterbox(true);
        this.framePartner();
        this.currentPartner = this.nearestNpc(9);
        this.partnerSet = this.currentPartner?.id ?? null;
        });
      },
      objective: (text, sub, pos, radius) => new Promise<void>((resolve) => {
        if (this.objective) {
          const prev = this.objective.resolve;
          this.objective = null;
          prev();
        }
        this.ui.setObjective(ls(text), ls(sub));
        this.marker.position.copy(pos);
        this.marker.visible = true;
        this.markerPos.copy(pos);
        this.objective = { pos: pos.clone(), radius, resolve };
        this.audio.petal();
      }),
      photo: async (need, minScore, targets, title) => {
        this.ui.setObjective(ls(title), `${t('ui.photo_progress')} 0/${need}`);
        this.ui.toast(`${t('ui.enter_camera')} · P`, 2600);
        await new Promise((r) => window.setTimeout(r, 500));
        if (!this.photo.active) this.photo.enter();
        this.syncLock();
        const res = await this.photo.startQuest(need, minScore, targets, title);
        this.ui.setObjective(ls(title), `✓ ${res.count}/${need} · ★${res.best}`);
        this.photo.exit();
        this.syncLock();
        this.unlock('first_photo');
        return res;
      },
      basket: async (shots, opponent, practice) => {
        this.freePointer();
        await this.teleport('yard', 13.2, 0, 4.2, Math.PI);
        const rim = this.world.hoops[0].rim;
        this.basket.setRim(rim, rim.z - 0.15, new THREE.Vector3(13, 0, 2.6));
        this.audio.startMusic('court');
        this.ui.setObjective(t('ui.tutorial_ball'), t('ui.ball_start'));
        const res = await this.basket.start(shots, opponent, practice);
        this.audio.startMusic(this.world.currentMood === 'sunset' ? 'roof' : 'day');
        return res;
      },
      teleport: async (area, x, y, z, yaw) => {
        await this.teleport(area, x, y, z, yaw);
      },
      npc: (id, cfg) => {
        const npc = this.npcs.get(id);
        if (!npc) return;
        this.applyNpc(npc, cfg);
      },
      mood: (m) => this.world.setMood(m),
      bond: (who, amount) => this.addBond(who, amount),
      flag: (key, value) => { this.save.progress.flags[key] = value; this.persist(); },
      toast: (text) => this.ui.toast(ls(text), 3000),
      unlock: (id) => this.unlock(id),
      ending: (index) => this.chapterEnding(index),
      camSpot: async (pos, look, time = 1800) => {
        this.rig.cutTo(new THREE.Vector3(...pos), new THREE.Vector3(...look));
        await new Promise((r) => window.setTimeout(r, time));
        this.rig.follow();
      },
    };
  }

  private applyNpc(npc: Npc, cfg: NpcConfig) {
    if (cfg.visible === false) {
      npc.char.group.visible = false;
      return;
    }
    if (cfg.visible) npc.char.group.visible = true;
    if (cfg.x !== undefined && cfg.z !== undefined) {
      const y = cfg.y ?? 0;
      npc.char.group.position.set(cfg.x, y, cfg.z);
      npc.home.set(cfg.x, y, cfg.z);
    }
    if (cfg.emo) npc.char.setEmotion(cfg.emo);
    if (cfg.facePlayer) npc.char.faceTowards(this.player.pos, 1, 40);
    else npc.char.group.rotation.y = Math.PI;
  }

  /**
   * Катсценка: последовательность кадров с паузами.
   *
   * Сценарий описывает кадры в мировых координатах, а не в «сдвигах от
   * камеры», поэтому их можно ставить по геометрии сцены. Игрок на время
   * катсценки отпускается (иначе он убегает из кадра), полосы включаются,
   * в конце камера возвращается в обычную орбиту.
   */
  /** Вступление главы 1 ждёт первого диалога (см. host().dialog). */
  private pendingIntro = false;

  private async playShots(shots: { pos: THREE.Vector3; look: THREE.Vector3; dur: number }[], letterbox = true) {
    if (!shots.length) return;
    const wasLocked = this.player.locked;
    this.player.locked = true;
    this.freePointer();
    if (letterbox) this.ui.letterbox(true);
    for (const shot of shots) {
      this.rig.cutTo(shot.pos, shot.look);
      await new Promise((r) => window.setTimeout(r, Math.max(200, shot.dur * 1000)));
    }
    this.rig.follow();
    if (letterbox) this.ui.letterbox(false);
    this.player.locked = wasLocked;
  }

  /**
   * Вступление главы 1: три кадра вместо «сразу вывалились в игру».
   *   1) общий план: школа и двор, игрок спиной;
   *   2) средний план: Kaй, камера на груди;
   *   3) кадр через плечо — на того, кто стоит рядом (или на вход в школу).
   */
  private introShots(): { pos: THREE.Vector3; look: THREE.Vector3; dur: number }[] {
    const p = this.player.pos.clone();
    const yaw = this.player.yaw;
    const fwd = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
    const right = new THREE.Vector3(-fwd.z, 0, fwd.x);
    const shots: { pos: THREE.Vector3; look: THREE.Vector3; dur: number }[] = [];

    const wide = p.clone().addScaledVector(fwd, -9.5).addScaledVector(right, 3.2);
    wide.y = p.y + 4.1;
    const wideLook = p.clone().addScaledVector(fwd, 7).setY(p.y + 1.4);
    shots.push({ pos: wide, look: wideLook, dur: 2.6 });

    const face = p.clone().addScaledVector(fwd, 2.5).addScaledVector(right, 1.15);
    face.y = p.y + 1.5;
    shots.push({ pos: face, look: p.clone().setY(p.y + 1.42), dur: 2.4 });

    const partner = this.nearestNpc(9);
    const target = partner ? partner.char.group.position.clone().setY(p.y + 1.35) : p.clone().addScaledVector(fwd, 6).setY(p.y + 1.3);
    const ots = p.clone().addScaledVector(fwd, -0.9).addScaledVector(right, 0.85);
    ots.y = p.y + 1.62;
    shots.push({ pos: ots, look: target, dur: 2.6 });
    return shots;
  }

  private framePartner() {
    const partner = this.nearestNpc(9);
    if (!partner) return;
    // кадр «через плечо»: камера за спиной игрока, партнёр — в трети кадра.
    // Раньше она стояла сбоку в 3.4 м и оба висели в пустоте по краям.
    // Двухфигурный кадр: камера сбоку от середины линии «игрок — партнёр»,
    // на уровне плеч, смотрит в точку между ними. Раньше камера стояла в
    // 3.4 м сбоку и оба висели по краям кадра, а через плечо партнёр влезал
    // в объектив головой. Так в кадре обе фигуры и видно, кто с кем говорит.
    const a = this.player.pos.clone();
    const b = partner.char.group.position.clone();
    const mid = a.clone().lerp(b, 0.5);
    // Если собеседник стоит вплотную (или ровно в игроке) линия «игрок —
    // партнёр» вырождается, и камера оказывалась ровно над головой: кадр
    // «сверху», будто камера перевернулась. Тогда берём направление взгляда
    // игрока и снимаем сбоку от него.
    const delta = b.clone().sub(a).setY(0);
    const dir = delta.length() > 0.4
      ? delta.normalize()
      : new THREE.Vector3(Math.sin(this.player.yaw), 0, Math.cos(this.player.yaw));
    const side = new THREE.Vector3(-dir.z, 0, dir.x).normalize();
    const camPos = mid.clone()
      .addScaledVector(side, 2.7)
      .addScaledVector(dir, -1.35)
      .add(new THREE.Vector3(0, 1.62, 0));
    const look = mid.clone().add(new THREE.Vector3(0, 1.28, 0));
    this.rig.cutTo(camPos, look);
    this.ui.letterbox(true);
  }

  private async chapterEnding(index: number) {
    this.freePointer();
    this.endChaptersMark(index);
    const last = index >= CHAPTERS.length - 1;
    if (last) {
      this.save.progress.finished = true;
      this.unlock('the_end');
    }
    this.persist();
    this.audio.startMusic('roof');
    this.player.locked = true;
    this.rig.follow();
    const choice = await this.finalScreen(
      last ? ls({ ru: 'Конец первой арки', en: 'End of the first arc' }) : `${t('ui.chapter_done')} · ${ls(CHAPTERS[index].title)}`,
      last
        ? ls(EPILOGUES[index] ?? { ru: 'На стенде восемь кадров.', en: 'Eight frames on the stand.' })
        : ls({ ru: 'Сохранено. Следующая глава уже открыта.', en: 'Saved. The next chapter is unlocked.' }),
      last
        ? [
          { label: ls({ ru: 'Свободная прогулка', en: 'Free roam' }), value: 'free' },
          { label: t('ui.mainmenu'), value: 'menu' },
        ]
        : [
          { label: t('ui.next_chapter'), value: 'next' },
          { label: ls({ ru: 'Свободная прогулка', en: 'Free roam' }), value: 'free' },
          { label: t('ui.mainmenu'), value: 'menu' },
        ],
    );
    if (choice === 'next') {
      await this.startChapter(index + 1);
    } else if (choice === 'free') {
      this.startFreeRoam();
    } else {
      this.showMenu();
    }
  }

  private endChaptersMark(index: number) {
    this.save.progress.flags[`ch${index + 1}_done`] = true;
    this.save.progress.chapter = Math.min(index + 1, CHAPTERS.length - 1);
    this.endedChapters.add(index);
  }

  private finalScreen(title: string, subtitle: string, actions: { label: string; value: string }[]): Promise<string> {
    return new Promise((resolve) => {
      const screen = document.createElement('div');
      screen.className = 'screen';
      screen.style.background = 'radial-gradient(120% 120% at 50% 10%, rgba(38,28,48,.92), rgba(4,7,14,.97))';
      const wrap = document.createElement('div');
      wrap.className = 'menu-wrap';
      wrap.innerHTML = `<div style="font-family:var(--font-story);font-size:clamp(26px,6vw,44px);letter-spacing:1px;line-height:1.15">${title}</div>
        <div style="margin:16px 0 26px;color:#c2d1e6;font-size:13.5px;line-height:1.7;font-family:var(--font-story)">${subtitle}</div>`;
      const list = document.createElement('div');
      list.className = 'menu-list';
      for (const a of actions) {
        const b = document.createElement('button');
        b.className = 'btn ' + (a.value === 'next' ? 'pink' : 'ghost');
        b.textContent = a.label;
        b.onclick = () => {
          this.audio.click();
          screen.remove();
          resolve(a.value);
        };
        list.appendChild(b);
      }
      wrap.appendChild(list);
      screen.appendChild(wrap);
      document.getElementById('ui')!.appendChild(screen);
      this.audio.chime();
      window.setTimeout(() => this.audio.cheer(), 300);
    });
  }

  /**
   * Диагностика по адресу `?stats=1`.
   *
   * В песочнице FPS не померить (WebGL там на SwiftShader), поэтому счётчик
   * нужен в самой игре: открыть на телефоне `…/rebound/?stats=1` и посмотреть,
   * сколько кадров, вызовов и треугольников. Это единственный способ получить
   * честные цифры с реального устройства.
   */
  private statsEl: HTMLElement | null = null;
  /** подсказку про геймпад показываем один раз за сессию */
  private padHintShown = false;
  /** побочные задания: состояние живёт в сохранении */
  private quests!: QuestLog;
  /** свободная прогулка: расписание персонажей работает только в ней */
  private freeRoam = false;
  private scheduleT = 0;
  private scheduleStep = 0;
  private statsAcc = { t: 0, frames: 0 };

  private updateStats(dt: number) {
    if (!this.statsEl) return;
    const acc = this.statsAcc;
    acc.t += dt;
    acc.frames++;
    if (acc.t < 0.5) return;
    const fps = acc.frames / acc.t;
    this.adaptQuality(fps);
    acc.t = 0;
    acc.frames = 0;
    const info = (this.renderer as unknown as { info?: { render?: { calls: number; triangles: number }; memory?: { textures: number; geometries: number } } }).info;
    const calls = info?.render?.calls ?? 0;
    const tris = info?.render?.triangles ?? 0;
    const tex = info?.memory?.textures ?? 0;
    const geo = info?.memory?.geometries ?? 0;
    const lights = this.world.lightStats;
    const visibleNpc = [...this.npcs.values()].filter((n) => n.char.group.visible).length;
    this.statsEl.textContent =
      `${fps.toFixed(0)} fps · ${calls} draw · ${(tris / 1000).toFixed(0)}k тр · ` +
      `свет ${lights.pool}/${lights.anchors} · NPC ${visibleNpc}/${this.npcs.size} · ` +
      `tex ${tex} · geo ${geo} · ${(dt * 1000).toFixed(1)} мс/шаг`;
  }

  /**
   * Адаптивное разрешение.
   *
   * На слабом телефоне кадр упирается в пиксели, а не в геометрию: 3× DPR на
   * экране 400 ppi — это в девять раз больше фрагментов, чем при 1×. Если FPS
   * держится ниже 38 три замера подряд, шагами снимаем плотность до 0.75 и
   * обратно уже не поднимаем: «пила» разрешения раздражает сильнее, чем
   * стабильные 40 кадров в чуть более мягкой картинке.
   */
  private dprSteps = 0;
  private lowFpsStreak = 0;
  private adaptQuality(fps: number) {
    const quality = this.save.settings.quality;
    const base = Math.min(window.devicePixelRatio || 1, quality === 'low' ? 1 : quality === 'ultra' ? 2 : 1.6);
    if (fps < 38) this.lowFpsStreak++;
    else this.lowFpsStreak = 0;
    if (this.lowFpsStreak < 3 || this.dprSteps >= 2) return;
    this.lowFpsStreak = 0;
    this.dprSteps++;
    const ratio = Math.max(0.75, base - this.dprSteps * 0.35);
    this.renderer.setPixelRatio(ratio);
    if (this.statsEl) this.statsEl.dataset.dpr = String(ratio);
  }

  private mountStats() {
    const search = typeof location === 'undefined' ? '' : location.search;
    if (!/[?&]stats=1/.test(search)) return;
    if (typeof document === 'undefined' || !document.body) return;
    const el = document.createElement('div');
    el.style.cssText = [
      'position:fixed', 'left:8px', 'top:8px', 'z-index:9999',
      'padding:6px 10px', 'border-radius:8px',
      'background:rgba(8,12,22,.78)', 'color:#cfe3ff',
      'font:600 11px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace',
      'letter-spacing:.2px', 'pointer-events:none', 'white-space:pre',
    ].join(';');
    el.textContent = 'считаю кадры…';
    document.body.appendChild(el);
    this.statsEl = el;
  }

  /**
   * Уход со вкладки: снимаем все удержания, чтобы персонаж не «уезжал» в
   * стену, пока игрок в другом окне. При возврате выбрасываем накопленный
   * скачок времени — иначе первый кадр после паузы прыгает на секунды.
   */
  private bindVisibility() {
    if (typeof document === 'undefined') return;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.input.releaseAll();
        this.audio.suspend?.();
      } else {
        this.clock.getDelta();
        this.audio.resume?.();
      }
    });
  }

  // ═══ loop ═════════════════════════════════════════════
  private loop = () => {
    requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, this.clock.getDelta());
    try {
      this.tick(dt);
      this.renderer.render(this.scene, this.rig.camera);
      this.updateStats(dt);
    } catch (err) {
      const report = (window as unknown as { __showGameError?: (e: unknown) => void }).__showGameError;
      if (report) report(err);
      else console.error(err);
    }
  };

  /**
   * Живая школа: в свободной прогулке персонажи «расходятся» по своим делам.
   * Переставляем только тех, кто дальше FAR метров и не разговаривает —
   * игрок не должен видеть, как человек исчезает и появляется в другом месте.
   */
  private updateSchedule(dt: number) {
    if (!this.freeRoam || this.mode !== 'play' || this.dialogue.active) return;
    this.scheduleT += dt;
    if (this.scheduleT < STEP_SECONDS) return;
    this.scheduleT = 0;
    this.scheduleStep++;
    for (const npc of this.npcs.values()) {
      if (!npc.char.group.visible) continue;
      const pos = npc.char.group.position;
      const d = Math.hypot(pos.x - this.player.pos.x, pos.z - this.player.pos.z);
      if (!canMove(d)) continue;
      const spot = nextSpot(npc.id, this.scheduleStep + this.stepOffset(npc.id));
      if (!spot) continue;
      npc.char.group.position.set(spot.x, spot.y ?? 0, spot.z);
      npc.home.copy(npc.char.group.position);
      npc.char.faceTowards(this.player.pos, 1, 40);
    }
  }

  /** Сдвиг фазы: чтобы все не двигались синхронно на первом же шаге. */
  private stepOffset(id: string) {
    let h = 0;
    for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 97;
    return h;
  }

  private tick(dt: number) {
    this.updateSchedule(dt);
    this.input.update();
    if (this.input.gamepadConnected && !this.padHintShown && this.mode === 'play') {
      this.padHintShown = true;
      this.ui.toast(t('ui.tips_pad'), 5200);
    }
    this.ui.update(dt);
    const look = this.input.consumeLook(this.lookVec);

    if (this.mode === 'menu') {
      this.menuAngle += dt * 0.06;
      const r = 20;
      this.rig.camera.position.set(Math.sin(this.menuAngle) * r, 6.2, 10 + Math.cos(this.menuAngle) * r * 0.55);
      this.rig.camera.lookAt(2, 2.4, -13);
      this.world.update(dt, this.rig.camera.position);
      this.animateNpcs(dt);
      this.input.endFrame();
      return;
    }

    if (this.paused) {
      if (this.input.consume('menu')) {
        this.paused = false;
        this.ui.closeScreen();
      }
      this.input.endFrame();
      return;
    }

    // Тренировка у щита забирает кадр целиком: мини-игра рисует свой оверлей,
    // а мир под ним стоит. Иначе пробел из мини-игры улетал бы в игру (прыжок,
    // реплики катсцены), а Esc открывал паузу поверх оверлея.
    if (this.training.active) {
      this.training.update(dt);
      this.animateNpcs(dt);
      this.input.endFrame();
      return;
    }

    // global keys
    if (this.interactCooldown > 0) this.interactCooldown -= dt;
    if (this.input.consume('menu')) {
      if (this.photo.active) { this.photo.exit(); this.syncLock(); }
      else this.togglePause();
    }
    if (this.input.consume('photo') && !this.training.active) this.togglePhoto();

    this.rig.applyLook(look);
    // watchdog: a cutscene camera must never leave the player without an orbit
    if (this.rig.mode === 'cutscene') {
      this.cutTimer += dt;
      if (this.cutTimer > 14) { this.rig.follow(); this.cutTimer = 0; }
    } else {
      this.cutTimer = 0;
    }
    if (this.input.dragging) document.body.classList.add('looking');
    else document.body.classList.remove('looking');

    const zoom = this.input.consumeZoom();
    if (zoom !== 0) {
      if (this.photo.active) this.rig.zoom(Math.min(4, Math.max(1, this.rig.photoZoom - zoom * 0.3)));
      else this.rig.setTargetDistance(Math.min(7.2, Math.max(2.5, this.rig.targetDist + zoom * 0.5)));
    }
    this.input.pointerLockAllowed = false;
    this.rig.minY = this.player.pos.y + 0.55;

    if (this.photo.active) {
      if (this.input.consume('interact') || this.input.consume('jump') || this.input.consume('shoot')) this.photo.capture();
      this.photo.update(dt, true);
      this.player.character.update(dt, false, 0);
    } else {
      const jump = this.input.consume('jump');
      this.player.update(dt, this.input, this.rig.yaw, this.world.colliders, jump);
      if (this.basket.active) {
        this.basket.handleInput(dt);
      } else if (!this.dialogue.active && this.interactCooldown <= 0 && this.input.consume('interact')) {
        this.interactTarget?.();
      }
    }

    this.basket.update(dt);
    this.animateNpcs(dt);
    this.updateObjective();
    this.updateInteractions();
    this.updateNotesVisual(dt);
    this.animateMarker(dt);

    const focus = this.player.pos.clone();
    if (this.photo.active) {
      focus.y += 1.62;
      const fw = new THREE.Vector3(Math.sin(this.player.yaw), 0, Math.cos(this.player.yaw));
      focus.addScaledVector(fw, 0.12);
    } else {
      focus.y += 1.32;
    }
    this.rig.update(dt, focus, this.player.moving);

    this.world.update(dt, this.rig.camera.position);
    this.playSeconds += dt;
    this.saveTimer += dt;
    if (this.saveTimer > 20) { this.saveTimer = 0; this.persist(); }

    if (this.dialogue.active) this.updateDialogueFraming();
    this.input.endFrame();
  }

  private lookVec = new THREE.Vector2();
  private interactCooldown = 0;
  private cutTimer = 0;
  private journalFromPlay = false;

  private updateDialogueFraming() {
    const partner = this.nearestNpc(9);
    if (!partner) return;
    if (!this.partnerSet || this.partnerSet !== partner.id) {
      this.partnerSet = partner.id;
      this.framePartner();
    }
  }
  private partnerSet: string | null = null;

  /**
   * Анимация NPC с бюджетом по расстоянию.
   *
   * У каждого персонажа скелет на 163 кости и ~48 тысяч треугольников; если
   * прокручивать позу и матрицы костей всем 13 сразу каждый кадр, на телефоне
   * это половина кадра. Поэтому:
   *   • ближе 18 м — полная частота, взгляд на игрока, повороты;
   *   • 18–46 м — поза обновляется в 4 раза реже (шаг 1.1 м на 4 кадра не виден);
   *   • дальше 46 м — персонаж не рисуется и не анимируется (город в тумане,
   *     появления не видно), но логика квестов его по-прежнему видит.
   */
  private animateNpcs(dt: number) {
    for (const npc of this.npcs.values()) {
      const dist = npc.char.group.position.distanceTo(this.player.pos);
      if (dist > 46) {
        npc.char.group.visible = false;
        continue;
      }
      npc.char.group.visible = true;
      // тень дороже самого персонажа: 14 скиннированных тел в shadow map — это
      // второй проход по всем костям. Дальше 14 м она не читается, поэтому гасим.
      // обводка — это контурная копия каждого меша, то есть +100% треугольников.
      // Дальше 18 м её не видно, поэтому гасим раньше, чем сам персонаж.
      npc.char.setOutlines?.(dist < 18);
      const wantShadow = dist < 14;
      if (npc.shadowOn !== wantShadow) {
        npc.shadowOn = wantShadow;
        for (const m of npc.shadowMeshes ?? []) m.castShadow = wantShadow;
      }
      const near = dist < 18;
      if (!near) {
        // копим время и обновляем позу пачкой — реже, но без рывков в позе
        npc.lodT = (npc.lodT ?? 0) + dt;
        if (npc.lodT < 0.18) continue;
        dt = npc.lodT;
        npc.lodT = 0;
      }
      if (dist < 4.5 && !this.dialogue.active && (this.basket.active === false)) {
        npc.char.faceTowards(this.player.pos, dt, 3.2);
      }
      // eye contact: the head follows the player even when the body does not turn
      npc.char.lookAtPoint(dist < 9 ? this.player.pos : null);
      npc.char.update(dt, false, 0);
    }
  }

  private updateObjective() {
    const obj = this.objective;
    if (!obj) return;
    const dx = this.player.pos.x - obj.pos.x;
    const dz = this.player.pos.z - obj.pos.z;
    const dy = Math.abs(this.player.pos.y - obj.pos.y);
    if (Math.hypot(dx, dz) < obj.radius && dy < 3.5) {
      this.objective = null;
      this.marker.visible = false;
      this.ui.setObjectiveSub('✓ ' + t('ui.done'));
      this.audio.petal();
      const cb = obj.resolve;
      window.setTimeout(cb, 220);
    }
  }

  private animateMarker(dt: number) {
    if (!this.marker.visible) return;
    const t = performance.now() * 0.001;
    this.marker.children[0].rotation.z = t * 0.6;
    const gem = this.marker.getObjectByName('gem')!;
    gem.rotation.y = t * 1.4;
    gem.position.y = 1.9 + Math.sin(t * 2) * 0.12;
    const s = 1 + Math.sin(t * 2.4) * 0.06;
    this.marker.children[0].scale.setScalar(s);
    this.marker.children[2].rotation.y = t * 0.4;
    void dt;
  }

  private updateNotesVisual(dt: number) {
    const t = performance.now() * 0.001;
    for (const nm of this.noteMeshes) {
      if (!nm.mesh.visible) continue;
      nm.mesh.rotation.y = t * 0.7;
      nm.mesh.position.y = (nm.mesh.userData.baseY ?? (nm.mesh.userData.baseY = nm.mesh.position.y)) + Math.sin(t * 1.5 + nm.mesh.position.x) * 0.08;
    }
    void dt;
  }

  private onResize() {
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    const buffer = this.renderer.getDrawingBufferSize?.(new THREE.Vector2());
    setOutlineViewport(buffer?.x || window.innerWidth, buffer?.y || window.innerHeight);
    this.rig.resize(window.innerWidth / window.innerHeight);
    this.rig.camera.updateProjectionMatrix();
  }
}

const NPC_NAMES: Record<string, { ru: string; en: string }> = {
  chips: { ru: 'Чипс', en: 'Chips' },
  mimi: { ru: 'Мими', en: 'Mimi' },
  van: { ru: 'Ван', en: 'Van' },
  noah: { ru: 'Ноа', en: 'Noah' },
  dawn: { ru: 'Дон', en: 'Dawn' },
  bon: { ru: 'Бон', en: 'Bon' },
  kali: { ru: 'Кали', en: 'Kali' },
  msjackson: { ru: 'Миссис Джексон', en: 'Ms. Jackson' },
  maki: { ru: 'Маки', en: 'Maki' },
  coach: { ru: 'Тренер Ито', en: 'Coach Ito' },
  studentA: { ru: 'Ученик', en: 'Student' },
  studentB: { ru: 'Ученица', en: 'Student' },
  studentC: { ru: 'Ученик', en: 'Student' },
};
