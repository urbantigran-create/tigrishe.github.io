import { t, ls, type LString } from '../core/i18n';
import type { Photo, Progress, Settings } from '../core/save';

export interface ChapterInfo {
  index: number;
  title: string;
  subtitle: string;
  unlocked: boolean;
  done: boolean;
}
export interface MenuData {
  settings: Settings;
  progress: Progress;
  chapters: ChapterInfo[];
  notes: { title: string; desc: string }[];
  people: { name: string; role: string; desc: string; bond?: number }[];
  achievements: { title: string; desc: string; unlocked: boolean }[];
  quests: { title: string; blurb: string; status: string; steps: { text: string; done: number; need: number }[] }[];
  installed: boolean;
  canContinue: boolean;
}

export type ScreenName = 'main' | 'pause' | 'settings' | 'gallery' | 'journal' | 'credits' | 'chapters' | null;

export interface DialogueChoiceView { label: string; tag?: string }

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

export class UI {
  root: HTMLElement;
  hud!: HTMLElement;
  private chapterChip!: HTMLElement;
  private sideChip!: HTMLElement;
  private questCard!: HTMLElement;
  private questText!: HTMLElement;
  private questSub!: HTMLElement;
  private bondChips!: HTMLElement;
  private bondMimi!: HTMLElement;
  private promptEl!: HTMLElement;
  private promptLabel!: HTMLElement;
  private toastsEl!: HTMLElement;
  private dialogueEl!: HTMLElement;
  private dlgName!: HTMLElement;
  private dlgText!: HTMLElement;
  private dlgHint!: HTMLElement;
  private dlgNext!: HTMLElement;
  private choicesEl!: HTMLElement;
  private fadeEl!: HTMLElement;
  private letterboxEl!: HTMLElement;
  private screenEl: HTMLElement | null = null;
  private screenName: ScreenName = null;
  private photoEl!: HTMLElement;
  private targetLayer!: HTMLElement;
  private photoInfo!: HTMLElement;
  private shutterBtn!: HTMLButtonElement;
  private scoreCard!: HTMLElement;
  private ballHud!: HTMLElement;
  private meterFill!: HTMLElement;
  private ballScoreEl!: HTMLElement;
  private ballLabelEl!: HTMLElement;
  private reboundFlash!: HTMLElement;
  private touchEl!: HTMLElement;
  private stickEl!: HTMLElement;
  private stickZone!: HTMLElement;
  private journalBadge!: HTMLElement;
  private toastTimer: number[] = [];
  private typing = false;
  private typeText = '';
  private typeIdx = 0;
  private typeTimer = 0;
  private lineDone: (() => void) | null = null;

  onInteract: (() => void) | null = null;
  onJump: (() => void) | null = null;
  onPhotoToggle: (() => void) | null = null;
  onMenu: (() => void) | null = null;
  onJournal: (() => void) | null = null;
  onShutter: (() => void) | null = null;
  onShoot: (() => void) | null = null;
  onChoice: ((i: number) => void) | null = null;
  onDialogClick: (() => void) | null = null;
  onScreenAction: ((action: string, value?: string) => void) | null = null;
  getMenuData: (() => MenuData) | null = null;
  isTouch = false;

  constructor(root: HTMLElement) {
    this.root = root;
    this.isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    this.buildHud();
    this.buildDialogue();
    this.buildPhotoUI();
    this.buildTouch();
    this.bindKeys();
  }

  // ═══ BUILD ═══════════════════════════════════════════
  private buildHud() {
    this.hud = el('div');
    this.hud.id = 'hud';
    this.root.appendChild(this.hud);

    const tl = el('div', 'hud-top-left');
    this.chapterChip = el('div', 'chapter-chip');
    this.questCard = el('div', 'quest-card');
    this.questCard.innerHTML = '<div class="q-head">' + t('ui.objective') + '</div>';
    this.questText = el('div', 'q-text');
    this.questSub = el('div', 'q-sub');
    this.questCard.append(this.questText, this.questSub);
    this.questCard.classList.add('hidden');
    this.sideChip = el('div', 'side-chip hidden');
    tl.append(this.chapterChip, this.questCard, this.sideChip);
    this.hud.appendChild(tl);

    const tr = el('div', 'hud-top-right');
    const journalBtn = el('button', 'icon-btn', '📖');
    this.journalBadge = el('span', 'badge hidden', '1');
    journalBtn.appendChild(this.journalBadge);
    journalBtn.onclick = () => this.onJournal?.();
    const photoBtn = el('button', 'icon-btn', '📷');
    photoBtn.onclick = () => this.onPhotoToggle?.();
    const menuBtn = el('button', 'icon-btn', '☰');
    menuBtn.onclick = () => this.onMenu?.();
    tr.append(journalBtn, photoBtn, menuBtn);
    this.hud.appendChild(tr);

    const bonds = el('div', 'bond-panel');
    const mk = (cls: string, label: string) => {
      const row = el('div', 'bond ' + cls);
      const nm = el('span', '', label);
      const track = el('i');
      const fill = el('b');
      track.appendChild(fill);
      row.append(nm, track);
      bonds.appendChild(row);
      return fill;
    };
    this.bondChips = mk('chips', t('ui.chips'));
    this.bondMimi = mk('mimi', t('ui.mimi'));
    this.hud.appendChild(bonds);

    this.promptEl = el('div');
    this.promptEl.id = 'prompt';
    const kbd = el('kbd', '', this.isTouch ? '●' : 'E');
    this.promptLabel = el('span', '', '');
    this.promptEl.append(kbd, this.promptLabel);
    this.hud.appendChild(this.promptEl);

    this.toastsEl = el('div');
    this.toastsEl.id = 'toasts';
    this.hud.appendChild(this.toastsEl);

    this.letterboxEl = el('div');
    this.letterboxEl.id = 'letterbox';
    this.hud.appendChild(this.letterboxEl);

    this.photoEl = el('div');
    this.photoEl.id = 'photo-ui';
    this.fadeEl = el('div');
    this.fadeEl.id = 'fade';
    this.hud.append(this.photoEl, this.fadeEl);

    this.scoreCard = el('div', 'score-card');
    this.scoreCard.innerHTML = '<div class="big">0</div><div class="stars">★★★</div><div class="lbl"></div>';
    this.hud.appendChild(this.scoreCard);

    this.ballHud = el('div');
    this.ballHud.id = 'ball-hud';
    this.ballLabelEl = el('div', 'ball-hud-label', t('ui.ball_power'));
    const meter = el('div', 'meter');
    this.meterFill = el('div', 'fill');
    const sweet = el('div', 'sweet');
    meter.append(this.meterFill, sweet);
    this.ballScoreEl = el('div', 'ball-hud-score');
    this.ballHud.append(this.ballLabelEl, meter, this.ballScoreEl);
    this.hud.appendChild(this.ballHud);

    this.reboundFlash = el('div');
    this.reboundFlash.id = 'rebound-flash';
    this.hud.appendChild(this.reboundFlash);
  }

  private buildDialogue() {
    this.dialogueEl = el('div');
    this.dialogueEl.id = 'dialogue';
    this.dialogueEl.classList.add('hidden');
    const box = el('div', 'dlg-box');
    this.dlgName = el('div', 'dlg-name');
    this.dlgText = el('div', 'dlg-text');
    const foot = el('div', 'dlg-foot');
    this.dlgHint = el('div', 'dlg-hint', this.isTouch ? t('ui.tap') : 'E / Space · Enter');
    this.dlgNext = el('div', 'dlg-next', '▼');
    foot.append(this.dlgHint, this.dlgNext);
    box.append(this.dlgName, this.dlgText, foot);
    box.onclick = () => this.onDialogClick?.();
    this.choicesEl = el('div', 'choices');
    this.dialogueEl.append(this.choicesEl, box);
    this.hud.appendChild(this.dialogueEl);
  }

  private buildPhotoUI() {
    const view = el('div', 'viewfinder');
    view.innerHTML = '<div class="grid"></div><div class="corner tl"></div><div class="corner tr"></div><div class="corner bl"></div><div class="corner br"></div>';
    this.targetLayer = el('div');
    this.targetLayer.style.position = 'absolute';
    this.targetLayer.style.inset = '0';
    // target boxes are positioned in viewport space

    this.photoInfo = el('div', 'photo-info', '');
    const hud = el('div', 'photo-hud');
    this.shutterBtn = el('button', 'shutter');
    this.shutterBtn.onclick = () => this.onShutter?.();
    const exit = el('button', 'btn ghost', t('ui.exitphoto'));
    exit.onclick = () => this.onPhotoToggle?.();
    const zoomHint = el('div', 'photo-info');
    zoomHint.style.position = 'static';
    zoomHint.style.transform = 'none';
    zoomHint.textContent = t('ui.photo_hint');
    hud.append(exit, this.shutterBtn, zoomHint);
    this.photoEl.append(view, this.targetLayer, this.photoInfo, hud);
  }

  private buildTouch() {
    this.touchEl = el('div');
    this.touchEl.id = 'touch';
    this.stickZone = el('div');
    this.stickZone.id = 'stick-zone';
    this.stickEl = el('div');
    this.stickEl.id = 'stick';
    this.stickEl.innerHTML = '<i></i>';
    this.stickZone.appendChild(this.stickEl);
    const btns = el('div', 'touch-buttons');
    const row1 = el('div', 'touch-row');
    const runBtn = el('button', 'tbtn small', 'RUN');
    runBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); this.onScreenAction?.('run-hold', '1'); });
    runBtn.addEventListener('pointerup', () => this.onScreenAction?.('run-hold', '0'));
    const jumpBtn = el('button', 'tbtn', '⤒');
    jumpBtn.onclick = () => this.onJump?.();
    const row2 = el('div', 'touch-row');
    const photoBtn = el('button', 'tbtn small', '📷');
    photoBtn.onclick = () => this.onPhotoToggle?.();
    const interactBtn = el('button', 'tbtn big', t('ui.interact'));
    interactBtn.id = 'btn-interact';
    interactBtn.onclick = () => this.onInteract?.();
    row1.append(runBtn, jumpBtn);
    row2.append(photoBtn, interactBtn);
    btns.append(row1, row2);
    this.touchEl.append(this.stickZone, btns);
    this.hud.appendChild(this.touchEl);
    this.setTouchVisible(this.isTouch);
  }

  private bindKeys() {
    window.addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement) return;
      if (!this.dialogueEl.classList.contains('hidden')) {
        if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE') {
          e.preventDefault();
          this.onDialogClick?.();
        }
      }
    });
  }

  stickElements() { return { zone: this.stickZone, knob: this.stickEl }; }

  setTouchVisible(on: boolean) { this.touchEl.classList.toggle('on', on); }

  setInteractLabel(text: string) {
    const b = this.root.querySelector('#btn-interact') as HTMLElement | null;
    if (b) b.textContent = text;
  }

  // ═══ HUD ════════════════════════════════════════════
  setChapter(num: number, title: string) {
    this.chapterChip.innerHTML = `<b>${t('ui.chapter')} ${num}</b> · ${title}`;
    this.chapterChip.classList.remove('hidden');
  }

  setObjective(text: string, sub = '') {
    this.questText.textContent = text;
    this.questSub.textContent = sub;
    this.questSub.classList.toggle('done', Boolean(sub) && sub.startsWith('✓'));
    this.questCard.classList.remove('hidden');
  }

  /**
   * Строка побочного задания под целью главы: одна активная строка, чтобы не
   * занимать экран списком. `null` — задания нет, элемент прячется.
   */
  setSideQuest(text: string | null) {
    if (!text) { this.sideChip.classList.add('hidden'); return; }
    this.sideChip.textContent = text;
    this.sideChip.classList.remove('hidden');
  }

  setObjectiveSub(sub: string) {
    this.questSub.textContent = sub;
    this.questSub.classList.toggle('done', sub.startsWith('✓'));
  }

  clearObjective() { this.questCard.classList.add('hidden'); }

  setBond(chips: number, mimi: number) {
    this.bondChips.style.width = `${Math.max(0, Math.min(100, chips))}%`;
    this.bondMimi.style.width = `${Math.max(0, Math.min(100, mimi))}%`;
  }

  showPrompt(text: string, glyph = 'E') {
    const kbd = this.promptEl.querySelector('kbd');
    if (kbd) kbd.textContent = this.isTouch ? '●' : glyph;
    this.promptLabel.textContent = text;
    this.promptEl.classList.add('show');
  }

  hidePrompt() { this.promptEl.classList.remove('show'); }

  toast(text: string, ms = 2400) {
    const node = el('div', 'toast', text);
    this.toastsEl.appendChild(node);
    const timer = window.setTimeout(() => {
      node.classList.add('out');
      window.setTimeout(() => node.remove(), 320);
    }, ms);
    this.toastTimer.push(timer);
  }

  setJournalBadge(count: number) {
    this.journalBadge.textContent = String(count);
    this.journalBadge.classList.toggle('hidden', count <= 0);
  }

  fade(on: boolean, ms = 600): Promise<void> {
    this.fadeEl.style.transitionDuration = `${ms}ms`;
    this.fadeEl.classList.toggle('on', on);
    return new Promise((res) => window.setTimeout(res, ms));
  }

  letterbox(on: boolean) { this.letterboxEl.classList.toggle('on', on); }

  // ═══ DIALOGUE ═══════════════════════════════════════
  showDialogue() {
    this.dialogueEl.classList.remove('hidden');
    if (this.isTouch) this.setTouchVisible(false);
  }
  hideDialogue() {
    this.dialogueEl.classList.add('hidden');
    if (this.isTouch) this.setTouchVisible(true);
    this.choicesEl.innerHTML = '';
    this.typing = false;
  }

  showLine(name: string, kind: string, text: string, onDone?: () => void) {
    this.showDialogue();
    this.dlgName.className = 'dlg-name ' + kind;
    this.dlgName.textContent = name;
    this.dlgName.style.display = name ? '' : 'none';
    this.dlgText.textContent = '';
    this.typeText = text;
    this.typeIdx = 0;
    this.typeTimer = 0;
    this.typing = true;
    this.dlgNext.style.visibility = 'hidden';
    this.lineDone = onDone || null;
    this.choicesEl.innerHTML = '';
  }

  isTyping() { return this.typing; }

  finishTyping() {
    if (!this.typing) return false;
    this.dlgText.textContent = this.typeText;
    this.typing = false;
    this.typeIdx = this.typeText.length;
    this.dlgNext.style.visibility = 'visible';
    const cb = this.lineDone;
    this.lineDone = null;
    cb?.();
    return true;
  }

  setNextVisible(v: boolean) {
    this.dlgNext.style.visibility = v ? 'visible' : 'hidden';
  }

  showChoices(items: DialogueChoiceView[], cb: (i: number) => void) {
    this.choicesEl.innerHTML = '';
    this.dlgNext.style.visibility = 'hidden';
    items.forEach((it, i) => {
      const b = el('button', 'choice');
      b.innerHTML = `<b>${i + 1}</b>${it.label}${it.tag ? ` <span style="opacity:.6;font-size:11px">· ${it.tag}</span>` : ''}`;
      b.onclick = () => { this.choicesEl.innerHTML = ''; cb(i); };
      this.choicesEl.appendChild(b);
    });
    this.dialogueEl.classList.remove('hidden');
  }

  update(dt: number) {
    if (this.typing) {
      this.typeTimer += dt;
      const speed = 0.022;
      while (this.typeTimer > speed && this.typeIdx < this.typeText.length) {
        this.typeTimer -= speed;
        this.typeIdx++;
      }
      this.dlgText.textContent = this.typeText.slice(0, this.typeIdx);
      if (this.typeIdx >= this.typeText.length) {
        this.typing = false;
        this.dlgNext.style.visibility = 'visible';
        const cb = this.lineDone;
        this.lineDone = null;
        cb?.();
      }
    }
  }

  // ═══ CHAPTER CARD ════════════════════════════════════
  async chapterCard(num: number, title: string, subtitle: string) {
    const card = el('div', 'screen');
    card.style.background = 'radial-gradient(120% 120% at 50% 20%, rgba(24,38,64,.92), rgba(4,7,14,.97))';
    card.innerHTML = `<div style="text-align:center;max-width:min(620px,90vw)">
      <div style="font-size:11px;letter-spacing:5px;text-transform:uppercase;color:#38d6c2;margin-bottom:14px">${t('ui.chapter')} ${num}</div>
      <div style="font-family:var(--font-story);font-size:clamp(30px,7vw,52px);letter-spacing:2px;line-height:1.1">${title}</div>
      <div style="margin-top:16px;color:#b9c9df;font-size:13.5px;letter-spacing:1px;line-height:1.6">${subtitle}</div>
    </div>`;
    this.root.appendChild(card);
    await new Promise((r) => window.setTimeout(r, 200));
    card.style.transition = 'opacity .5s ease';
    await new Promise((r) => window.setTimeout(r, 1900));
    card.style.opacity = '0';
    await new Promise((r) => window.setTimeout(r, 550));
    card.remove();
  }

  // ═══ SCREENS ════════════════════════════════════════
  get activeScreen() { return this.screenName; }

  closeScreen() {
    this.screenEl?.remove();
    this.screenEl = null;
    this.screenName = null;
  }

  openScreen(name: Exclude<ScreenName, null>) {
    const data = this.getMenuData?.();
    if (!data) return;
    this.closeScreen();
    this.screenName = name;
    const screen = el('div', 'screen');
    this.screenEl = screen;
    this.root.appendChild(screen);
    switch (name) {
      case 'main': this.renderMain(screen, data); break;
      case 'pause': this.renderPause(screen, data); break;
      case 'settings': this.renderSettings(screen, data); break;
      case 'gallery': this.renderGallery(screen, data); break;
      case 'journal': this.renderJournal(screen, data); break;
      case 'credits': this.renderCredits(screen); break;
      case 'chapters': this.renderChapters(screen, data); break;
    }
  }

  private renderMain(host: HTMLElement, d: MenuData) {
    host.classList.add('has-art');
    const art = el('div', 'menu-art');
    art.style.backgroundImage = "url('./assets/keyart.jpg')";
    host.appendChild(art);
    const wrap = el('div', 'menu-wrap');
    wrap.innerHTML = `<div class="title-logo"><span class="t1">REBOUND</span><span class="t2">of the heart</span></div>
      <div class="title-sub">3D fan game · ${d.progress.chapter >= 0 ? '' : ''}${new Date().getFullYear()}</div>`;
    const list = el('div', 'menu-list');
    if (d.canContinue) {
      const cont = el('button', 'btn pink', t('ui.continue'));
      cont.onclick = () => this.onScreenAction?.('continue');
      list.appendChild(cont);
    }
    const play = el('button', d.canContinue ? 'btn ghost' : 'btn pink', t('ui.newgame'));
    play.onclick = () => this.onScreenAction?.('newgame');
    list.appendChild(play);

    const chapters = el('button', 'btn ghost', t('ui.chapters'));
    chapters.onclick = () => this.openScreen('chapters');
    const settings = el('button', 'btn ghost', t('ui.settings'));
    settings.onclick = () => this.openScreen('settings');
    const gallery = el('button', 'btn ghost', `${t('ui.gallery')}${d.progress.photos.length ? ` · ${d.progress.photos.length}` : ''}`);
    gallery.onclick = () => this.openScreen('gallery');
    const journal = el('button', 'btn ghost', t('ui.journal'));
    journal.onclick = () => this.openScreen('journal');
    list.append(chapters, settings, gallery, journal);
    if (!d.installed) {
      const install = el('button', 'btn teal', t('ui.install'));
      install.onclick = () => this.onScreenAction?.('install');
      list.appendChild(install);
    }
    const credits = el('button', 'btn ghost', t('ui.credits'));
    credits.onclick = () => this.openScreen('credits');
    list.appendChild(credits);

    const foot = el('div', 'menu-foot');
    foot.innerHTML = `${t('ui.credit_title')} <b>${t('ui.credit_authors')}</b><br>${t('ui.tips_pc')}<br><span style="opacity:.6">${t('ui.credit_disclaimer')}</span>`;
    wrap.append(list, foot);
    host.appendChild(wrap);
  }

  private renderPause(host: HTMLElement, d: MenuData) {
    const wrap = el('div', 'menu-wrap');
    wrap.innerHTML = `<div class="panel-head"><h2>${t('ui.resume')}</h2></div>`;
    const list = el('div', 'menu-list');
    const resume = el('button', 'btn pink', t('ui.resume'));
    resume.onclick = () => this.onScreenAction?.('resume');
    const settings = el('button', 'btn ghost', t('ui.settings'));
    settings.onclick = () => this.openScreen('settings');
    const gallery = el('button', 'btn ghost', t('ui.gallery'));
    gallery.onclick = () => this.openScreen('gallery');
    const journal = el('button', 'btn ghost', t('ui.journal'));
    journal.onclick = () => this.openScreen('journal');
    const restart = el('button', 'btn ghost', t('ui.restart'));
    restart.onclick = () => this.onScreenAction?.('restart');
    const menu = el('button', 'btn ghost', t('ui.mainmenu'));
    menu.onclick = () => this.onScreenAction?.('menu');
    list.append(resume, settings, gallery, journal, restart, menu);
    wrap.appendChild(list);
    host.appendChild(wrap);
    void d;
  }

  private segment(label: string, options: { label: string; value: string }[], current: string, cb: (v: string) => void) {
    const seg = el('div', 'seg');
    options.forEach((o) => {
      const b = el('button', o.value === current ? 'on' : '', o.label);
      b.onclick = () => { cb(o.value); };
      seg.appendChild(b);
    });
    return { label, seg };
  }

  private renderSettings(host: HTMLElement, d: MenuData) {
    const wrap = el('div', 'menu-wrap');
    wrap.style.width = 'min(620px, 94vw)';
    const head = el('div', 'panel-head');
    head.innerHTML = `<h2>${t('ui.settings')}</h2>`;
    const x = el('button', 'icon-btn x', '✕');
    x.onclick = () => this.onScreenAction?.('back');
    head.appendChild(x);
    const body = el('div', 'panel-body scroll');
    const s = d.settings;

    const langRow = el('div', 'settings-row');
    const langLab = el('div', 'lab', t('ui.lang'));
    const langSeg = el('div', 'seg');
    for (const [code, label] of [['ru', 'Русский'], ['en', 'English']] as const) {
      const b = el('button', s.lang === code ? 'on' : '', label);
      b.onclick = () => this.onScreenAction?.('set-lang', code);
      langSeg.appendChild(b);
    }
    langRow.append(langLab, langSeg);

    const voiceRow = el('div', 'settings-row');
    voiceRow.innerHTML = `<div class="lab">${t('ui.vo')}<small>${t('ui.credit_voice')}</small></div>`;
    const voiceSw = el('button', 'switch' + (s.voice ? ' on' : ''));
    voiceSw.onclick = () => this.onScreenAction?.('toggle-voice');
    voiceRow.appendChild(voiceSw);

    const subsRow = el('div', 'settings-row');
    subsRow.innerHTML = `<div class="lab">${t('ui.subtitles')}</div>`;
    const subsSw = el('button', 'switch' + (s.subtitles ? ' on' : ''));
    subsSw.onclick = () => this.onScreenAction?.('toggle-subs');
    subsRow.appendChild(subsSw);

    const motionRow = el('div', 'settings-row');
    motionRow.innerHTML = `<div class=\"lab\">${t('ui.reduce_motion')}<small>${t('ui.reduce_motion_note')}</small></div>`;
    const motionSw = el('button', 'switch' + (s.reduceMotion ? ' on' : ''));
    motionSw.onclick = () => this.onScreenAction?.('toggle-motion');
    motionRow.appendChild(motionSw);

    const textRow = el('div', 'settings-row');
    textRow.innerHTML = `<div class=\"lab\">${t('ui.text_size')}</div>`;
    const textSeg = el('div', 'seg');
    for (const [scale, label] of [[1, 'A'], [1.2, 'A+'], [1.45, 'A++']] as const) {
      const b = el('button', Math.abs(s.textScale - scale) < 0.01 ? 'on' : '', label);
      b.onclick = () => this.onScreenAction?.('set-textScale', String(scale));
      textSeg.appendChild(b);
    }
    textRow.appendChild(textSeg);

    const mkRange = (label: string, key: 'voVolume' | 'music' | 'sfx' | 'sensitivity', val: number) => {
      const row = el('div', 'settings-row');
      const lab = el('div', 'lab', label);
      const inp = el('input') as HTMLInputElement;
      inp.type = 'range';
      inp.min = '0'; inp.max = '2'; inp.step = '0.05'; inp.value = String(val);
      inp.oninput = () => this.onScreenAction?.('set-' + key, inp.value);
      row.append(lab, inp);
      return row;
    };

    const qualityRow = el('div', 'settings-row');
    qualityRow.innerHTML = `<div class="lab">${t('ui.quality')}<small>${t('ui.quality_note')}</small></div>`;
    const qSeg = el('div', 'seg');
    (['low', 'high', 'ultra'] as const).forEach((q) => {
      const b = el('button', s.quality === q ? 'on' : '', t('ui.' + q));
      b.onclick = () => this.onScreenAction?.('set-quality', q);
      qSeg.appendChild(b);
    });
    qualityRow.appendChild(qSeg);

    const fsRow = el('div', 'settings-row');
    fsRow.innerHTML = `<div class="lab">${t('ui.fullscreen')}</div>`;
    const fsBtn = el('button', 'btn ghost', '⛶');
    fsBtn.style.padding = '7px 12px';
    fsBtn.onclick = () => this.onScreenAction?.('fullscreen');
    fsRow.appendChild(fsBtn);

    const resetRow = el('div', 'settings-row');
    resetRow.innerHTML = `<div class="lab">${t('ui.reset')}</div>`;
    const resetBtn = el('button', 'btn ghost', t('ui.reset'));
    resetBtn.style.background = 'rgba(255,95,141,.18)';
    resetBtn.style.color = '#ffd7e2';
    resetBtn.onclick = () => this.onScreenAction?.('reset');
    resetRow.appendChild(resetBtn);

    body.append(langRow, voiceRow, subsRow, motionRow, textRow, mkRange(t('ui.vo') + ' · %', 'voVolume', s.voVolume),
      mkRange(t('ui.music'), 'music', s.music), mkRange(t('ui.sfx'), 'sfx', s.sfx),
      mkRange(t('ui.sens'), 'sensitivity', s.sensitivity),
      qualityRow, fsRow);
    if (d.installed) {
      const inst = el('div', 'settings-row');
      inst.innerHTML = `<div class="lab">${t('ui.installed')} ✓</div>`;
      body.appendChild(inst);
    } else {
      const instRow = el('div', 'settings-row');
      instRow.innerHTML = `<div class="lab">${t('ui.install')}<small>${t('ui.install_hint')}</small></div>`;
      const ib = el('button', 'btn teal', t('ui.install'));
      ib.style.padding = '7px 12px';
      ib.onclick = () => this.onScreenAction?.('install');
      instRow.appendChild(ib);
      body.appendChild(instRow);
    }
    body.appendChild(resetRow);
    wrap.append(head, body);
    host.appendChild(wrap);
  }

  private renderGallery(host: HTMLElement, d: MenuData) {
    const wrap = el('div', 'menu-wrap');
    wrap.style.width = 'min(760px, 94vw)';
    const head = el('div', 'panel-head');
    head.innerHTML = `<h2>${t('ui.gallery')}</h2>`;
    const x = el('button', 'icon-btn x', '✕');
    x.onclick = () => this.onScreenAction?.('back');
    head.appendChild(x);
    const body = el('div', 'panel-body');
    if (!d.progress.photos.length) {
      body.innerHTML = `<div class="empty-note">${t('ui.gallery_empty')}</div>`;
    } else {
      const grid = el('div', 'gallery-grid');
      [...d.progress.photos].reverse().forEach((p: Photo) => {
        const card = el('div', 'shot');
        const img = el('img') as HTMLImageElement;
        img.src = p.url;
        img.alt = p.subject;
        const meta = el('div', 'meta');
        meta.innerHTML = `<span>${p.subject}</span><span>${p.score}/100</span>`;
        card.append(img, meta);
        card.onclick = () => this.onScreenAction?.('view-photo', p.url);
        grid.appendChild(card);
      });
      body.appendChild(grid);
      const tools = el('div', 'panel-actions');
      const save = el('button', 'btn pink', t('ui.album_save'));
      save.onclick = () => this.onScreenAction?.('album', 'save');
      tools.appendChild(save);
      body.appendChild(tools);
    }
    wrap.append(head, body);
    host.appendChild(wrap);
  }

  private renderJournal(host: HTMLElement, d: MenuData) {
    const wrap = el('div', 'menu-wrap');
    wrap.style.width = 'min(720px, 94vw)';
    const head = el('div', 'panel-head');
    head.innerHTML = `<h2>${t('ui.journal')}</h2>`;
    const x = el('button', 'icon-btn x', '✕');
    x.onclick = () => this.onScreenAction?.('back');
    head.appendChild(x);
    const tabs = el('div', 'journal-tabs');
    const body = el('div', 'panel-body scroll');
    const renderTab = (name: string) => {
      body.innerHTML = '';
      [...tabs.children].forEach((c) => c.classList.toggle('on', (c as HTMLElement).dataset.tab === name));
      if (name === 'notes') {
        if (!d.notes.length) body.innerHTML = `<div class="empty-note">${t('ui.journal_empty')}</div>`;
        d.notes.forEach((n) => {
          const e = el('div', 'entry');
          e.innerHTML = `<div class="ehead">${n.title}</div><div class="edesc">${n.desc}</div>`;
          body.appendChild(e);
        });
      } else if (name === 'people') {
        d.people.forEach((p) => {
          const e = el('div', 'entry');
          e.innerHTML = `<div class="ehead">${p.name} · ${p.role}</div><div>${p.desc}</div>`;
          body.appendChild(e);
        });
      } else if (name === 'quests') {
        if (!d.quests.length) body.innerHTML = `<div class=\"empty-note\">${t('ui.quests_empty')}</div>`;
        d.quests.forEach((q) => {
          const e = el('div', 'entry');
          const mark = q.status === 'done' ? '✓' : q.status === 'ready' ? '●' : '○';
          const steps = q.steps
            .map((st) => `<div class="estep">${st.done >= st.need ? '✓' : '·'} ${st.text}${st.need > 1 ? ` (${Math.min(st.done, st.need)}/${st.need})` : ''}</div>`)
            .join('');
          e.style.opacity = q.status === 'done' ? '.65' : '1';
          e.innerHTML = `<div class="ehead">${mark} ${q.title}</div><div class="edesc">${q.blurb}</div>${steps}`;
          body.appendChild(e);
        });
      } else if (name === 'stats') {
        const st = d.progress.stats;
        const rows: [string, string][] = [
          [t('ui.shots'), `${st.made}/${st.shots}`],
          [t('ui.rebounds'), String(st.rebounds)],
          [t('ui.photos'), String(st.photos)],
          [t('ui.notes'), String(d.progress.notes.length)],
          [t('ui.time'), `${Math.floor(st.playSeconds / 60)} мин`],
        ];
        rows.forEach(([k, v]) => {
          const r = el('div', 'stat-row');
          r.innerHTML = `<span>${k}</span><b>${v}</b>`;
          body.appendChild(r);
        });
      } else {
        d.achievements.forEach((a) => {
          const e = el('div', 'entry');
          e.style.opacity = a.unlocked ? '1' : '.5';
          e.innerHTML = `<div class="ehead">${a.unlocked ? '★ ' : '☆ '}${a.title}</div><div class="edesc">${a.desc}</div>`;
          body.appendChild(e);
        });
      }
    };
    const items: [string, string][] = [
      ['quests', t('ui.quests_tab')], ['notes', t('ui.notes_tab')], ['people', t('ui.people_tab')],
      ['stats', t('ui.stats_tab')], ['ach', t('ui.achievements_tab')],
    ];
    items.forEach(([id, label]) => {
      const b = el('button', '', label);
      b.dataset.tab = id;
      b.onclick = () => renderTab(id);
      tabs.appendChild(b);
    });
    wrap.append(head, tabs, body);
    host.appendChild(wrap);
    renderTab('notes');
  }

  private renderChapters(host: HTMLElement, d: MenuData) {
    const wrap = el('div', 'menu-wrap');
    wrap.style.width = 'min(560px, 94vw)';
    const head = el('div', 'panel-head');
    head.innerHTML = `<h2>${t('ui.chapter_select')}</h2>`;
    const x = el('button', 'icon-btn x', '✕');
    x.onclick = () => this.onScreenAction?.('back');
    head.appendChild(x);
    const list = el('div', 'menu-list');
    d.chapters.forEach((c) => {
      const b = el('button', 'btn ghost', '');
      b.style.opacity = c.unlocked ? '1' : '.45';
      b.innerHTML = `<span style="display:flex;justify-content:space-between;gap:10px"><span>${t('ui.chapter')} ${c.index + 1} · ${c.title}</span><span style="opacity:.7;font-size:12px">${c.done ? '✓' : c.unlocked ? '' : t('ui.locked')}</span></span>`;
      if (c.unlocked) b.onclick = () => this.onScreenAction?.('chapter', String(c.index));
      list.appendChild(b);
    });
    const free = el('button', 'btn teal', '★ ' + t('ui.free_roam'));
    free.style.display = d.progress.finished ? '' : 'none';
    free.onclick = () => this.onScreenAction?.('free');
    list.appendChild(free);
    wrap.append(head, list);
    host.appendChild(wrap);
  }

  private renderCredits(host: HTMLElement) {
    const wrap = el('div', 'menu-wrap');
    wrap.style.width = 'min(620px, 94vw)';
    const head = el('div', 'panel-head');
    head.innerHTML = `<h2>${t('ui.credits')}</h2>`;
    const x = el('button', 'icon-btn x', '✕');
    x.onclick = () => this.onScreenAction?.('back');
    head.appendChild(x);
    const body = el('div', 'panel-body');
    body.innerHTML = `
      <div class="entry"><div class="ehead">${t('ui.credit_title')}</div><div>${t('ui.credit_authors')}</div>
      <div class="edesc" style="margin-top:8px">${t('ui.credit_disclaimer')}</div></div>
      <div class="entry"><div class="ehead">Engine</div><div>${t('ui.credit_engine')}</div></div>
      <div class="entry"><div class="ehead">Voices</div><div class="edesc">${t('ui.credit_voice')}</div></div>
      <div class="entry" style="text-align:center;font-family:var(--font-story);font-size:16px">${t('ui.credit_thanks')}</div>`;
    wrap.append(head, body);
    host.appendChild(wrap);
  }

  // ═══ PHOTO MODE ═════════════════════════════════════
  setPhotoMode(on: boolean) {
    this.photoEl.classList.toggle('on', on);
    this.photoInfo.classList.toggle('hidden', !on);
  }

  setPhotoInfo(text: string) { this.photoInfo.textContent = text; }

  updatePhotoTargets(boxes: { x: number; y: number; w: number; h: number; name: string; good: boolean }[]) {
    this.targetLayer.innerHTML = '';
    for (const b of boxes) {
      const d = el('div', 'target-box' + (b.good ? ' good' : ''));
      d.style.left = `${b.x}px`;
      d.style.top = `${b.y}px`;
      d.style.width = `${b.w}px`;
      d.style.height = `${b.h}px`;
      const n = el('div', 'tname', b.name);
      d.appendChild(n);
      this.targetLayer.appendChild(d);
    }
  }

  showScore(score: number, subject: string) {
    const stars = score >= 85 ? '★★★' : score >= 65 ? '★★☆' : score >= 40 ? '★☆☆' : '☆☆☆';
    this.scoreCard.querySelector('.big')!.textContent = String(score);
    this.scoreCard.querySelector('.stars')!.textContent = stars;
    this.scoreCard.querySelector('.lbl')!.textContent = subject;
    this.scoreCard.classList.add('show');
    window.setTimeout(() => this.scoreCard.classList.remove('show'), 2200);
  }

  // ═══ BASKETBALL ═════════════════════════════════════
  showBallHud(on: boolean) {
    this.ballHud.classList.toggle('on', on);
    if (!on) this.ballHud.style.pointerEvents = 'none';
  }
  setBallMeter(v: number, charging: boolean) {
    this.meterFill.style.width = `${Math.max(0, Math.min(1, v)) * 100}%`;
    this.ballLabelEl.textContent = charging ? t('ui.ball_power') : t('ui.ball_shoot');
  }
  setBallScore(made: number, shots: number, label?: string) {
    this.ballScoreEl.textContent = label ?? `${t('ui.ball_score')}: ${made}/${shots}`;
  }
  flashRebound(text = t('ui.ball_rebound')) {
    this.reboundFlash.textContent = text;
    this.reboundFlash.classList.remove('show');
    void this.reboundFlash.offsetWidth;
    this.reboundFlash.classList.add('show');
  }

  showBanner(text: string, ms = 1600) {
    const b = el('div', 'toast', text);
    b.style.fontSize = '15px';
    b.style.padding = '14px 24px';
    this.toastsEl.appendChild(b);
    window.setTimeout(() => { b.classList.add('out'); window.setTimeout(() => b.remove(), 300); }, ms);
  }

  clear() {
    this.closeScreen();
    this.hideDialogue();
    this.hidePrompt();
    this.showBallHud(false);
    this.setPhotoMode(false);
    this.letterbox(false);
    this.toastsEl.innerHTML = '';
  }
}
