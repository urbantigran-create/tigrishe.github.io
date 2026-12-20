import type { Lang } from './i18n';

type Mood = 'day' | 'court' | 'roof' | 'tension' | 'menu' | 'none';

const MOODS: Record<Exclude<Mood, 'none'>, { bpm: number; chords: number[][]; bassEvery: number; arp: number[]; bright: number }> = {
  // chords are semitone offsets from A2
  day: {
    bpm: 88,
    chords: [[0, 4, 7, 11], [-3, 2, 5, 9], [-5, 0, 4, 7], [5, 9, 12, 14]],
    bassEvery: 2, arp: [0, 2, 1, 3, 2, 1, 3, 2], bright: 2400,
  },
  court: {
    bpm: 104,
    chords: [[0, 3, 7, 10], [-2, 2, 5, 9], [-4, 0, 3, 7], [3, 7, 10, 12]],
    bassEvery: 1, arp: [0, 1, 2, 3, 2, 1, 3, 1], bright: 3200,
  },
  roof: {
    bpm: 66,
    chords: [[0, 3, 7, 10], [-4, 0, 3, 7], [3, 7, 10, 14], [-2, 2, 5, 9]],
    bassEvery: 2, arp: [0, 2, 3, 1, 2, 0, 1, 3], bright: 1500,
  },
  tension: {
    bpm: 92,
    chords: [[0, 3, 7, 10], [1, 4, 8, 11], [0, 3, 7, 10], [-1, 3, 6, 10]],
    bassEvery: 1, arp: [0, 0, 3, 2, 0, 1, 3, 2], bright: 2000,
  },
  menu: {
    bpm: 72,
    chords: [[0, 4, 7, 11], [5, 9, 12, 16], [-3, 2, 5, 9], [-5, 0, 4, 7]],
    bassEvery: 2, arp: [0, 2, 1, 3, 2, 3, 1, 2], bright: 1800,
  },
};

const A2 = 110;

export class AudioEngine {
  ctx: AudioContext | null = null;
  private master!: GainNode;
  private musicGain!: GainNode;
  private sfxGain!: GainNode;
  private conv!: ConvolverNode;
  private noiseBuf!: AudioBuffer;
  private musicOn = true;
  private mood: Mood = 'none';
  private nextNote = 0;
  private step = 0;
  private timer: number | null = null;
  volume = { music: 0.45, sfx: 0.7, vo: 0.9 };
  private voiceEl: HTMLAudioElement | null = null;
  private voiceEl2: HTMLAudioElement | null = null;
  private speechUnlocked = false;
  private currentSpeech: SpeechSynthesisUtterance | null = null;
  private windGain: GainNode | null = null;
  voManifest: Record<Lang, Record<string, number>> = { ru: {}, en: {} };

  get ready() { return this.ctx !== null; }

  /** Пауза звука, когда игрок ушёл в другую вкладку. */
  suspend() {
    try { void this.ctx?.suspend(); } catch { /* браузер мог уже всё закрыть */ }
  }

  /** Возврат: контекст возобновляем только по жесту игрока — иначе браузер молчит. */
  resume() {
    try {
      if (this.ctx?.state === 'suspended') void this.ctx.resume();
    } catch { /* игнорируем: возобновит первый клик */ }
  }

  async init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') await this.ctx.resume();
      return;
    }
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctor({ latencyHint: 'interactive' });
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0.9;
    this.master.connect(ctx.destination);
    this.musicGain = ctx.createGain();
    this.musicGain.gain.value = this.volume.music;
    this.musicGain.connect(this.master);
    this.sfxGain = ctx.createGain();
    this.sfxGain.gain.value = this.volume.sfx;
    this.sfxGain.connect(this.master);

    this.conv = ctx.createConvolver();
    this.conv.buffer = this.makeImpulse(2.4, 0.55);
    const revGain = ctx.createGain();
    revGain.gain.value = 0.42;
    this.conv.connect(revGain).connect(this.master);

    this.noiseBuf = this.makeNoise(2);
    this.startWind();
    if (this.mood !== 'none') this.startMusic(this.mood);
  }

  private makeImpulse(seconds: number, decay: number) {
    const ctx = this.ctx!;
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay * 3);
      }
    }
    return buf;
  }

  private makeNoise(seconds: number) {
    const ctx = this.ctx!;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  private startWind() {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const filt = ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = 420;
    filt.Q.value = 0.6;
    const g = ctx.createGain();
    g.gain.value = 0.035;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.022;
    lfo.connect(lfoGain).connect(g.gain);
    src.connect(filt).connect(g).connect(this.master);
    src.start();
    lfo.start();
    this.windGain = g;
  }

  setVolumes(v: { music: number; sfx: number; vo: number }) {
    this.volume = { ...v };
    if (this.ctx) {
      this.musicGain.gain.setTargetAtTime(v.music, this.ctx.currentTime, 0.08);
      this.sfxGain.gain.setTargetAtTime(v.sfx, this.ctx.currentTime, 0.08);
    }
  }

  setMusicEnabled(on: boolean) {
    this.musicOn = on;
    if (this.ctx) this.musicGain.gain.setTargetAtTime(on ? this.volume.music : 0, this.ctx.currentTime, 0.2);
  }

  startMusic(mood: Mood) {
    if (this.mood === mood && this.timer !== null) return;
    this.mood = mood;
    if (!this.ctx) return;
    if (this.timer !== null) { window.clearInterval(this.timer); this.timer = null; }
    if (mood === 'none') { this.musicGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.4); return; }
    this.musicGain.gain.setTargetAtTime(this.musicOn ? this.volume.music : 0, this.ctx.currentTime, 0.6);
    this.nextNote = this.ctx.currentTime + 0.15;
    this.step = 0;
    this.timer = window.setInterval(() => this.schedule(), 40);
  }

  private schedule() {
    const ctx = this.ctx;
    if (!ctx || this.mood === 'none') return;
    const conf = MOODS[this.mood];
    const spb = 60 / conf.bpm / 2; // eighth notes
    while (this.nextNote < ctx.currentTime + 0.25) {
      const chordIdx = Math.floor(this.step / 8) % conf.chords.length;
      const chord = conf.chords[chordIdx];
      const t = this.nextNote;
      if (this.step % 8 === 0) this.pad(t, chord, spb * 8, conf.bright);
      if (this.step % 2 === 0) {
        const noteIdx = conf.arp[(this.step / 2) % conf.arp.length];
        const semi = chord[noteIdx % chord.length] + (noteIdx >= chord.length ? 12 : 0);
        this.pluck(t, A2 * 2 * Math.pow(2, semi / 12), 0.22, 0.35);
      }
      if (this.step % (8 * conf.bassEvery) === 0) this.bass(t, A2 * Math.pow(2, chord[0] / 12), 0.5);
      if (this.step % 16 === 8) this.bell(t + 0.02, A2 * 4 * Math.pow(2, (chord[2] + 12) / 12));
      this.nextNote += spb;
      this.step++;
    }
  }

  private pad(t: number, chord: number[], dur: number, bright: number) {
    const ctx = this.ctx!;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.075, t + 0.9);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const filt = ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = bright;
    filt.Q.value = 0.5;
    g.connect(filt);
    filt.connect(this.musicGain);
    filt.connect(this.conv);
    for (const semi of chord) {
      for (const det of [-4, 4]) {
        const o = ctx.createOscillator();
        o.type = 'triangle';
        o.frequency.value = A2 * Math.pow(2, semi / 12);
        o.detune.value = det;
        o.connect(g);
        o.start(t);
        o.stop(t + dur + 0.1);
      }
    }
  }

  private pluck(t: number, freq: number, dur: number, amp: number) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.value = freq;
    const o2 = ctx.createOscillator();
    o2.type = 'triangle';
    o2.frequency.value = freq * 2.002;
    const g = ctx.createGain();
    const g2 = ctx.createGain();
    g2.gain.value = 0.25;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(amp, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); o2.connect(g2).connect(g);
    g.connect(this.musicGain);
    g.connect(this.conv);
    o.start(t); o.stop(t + dur + 0.05);
    o2.start(t); o2.stop(t + dur + 0.05);
  }

  private bass(t: number, freq: number, dur: number) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.value = freq / 2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.11, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.musicGain);
    o.start(t); o.stop(t + dur + 0.05);
  }

  private bell(t: number, freq: number) {
    const ctx = this.ctx!;
    for (const [mult, amp] of [[1, 0.06], [2.01, 0.03], [3.03, 0.012]] as const) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = freq * mult;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(amp, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
      o.connect(g);
      g.connect(this.musicGain);
      g.connect(this.conv);
      o.start(t); o.stop(t + 1.7);
    }
  }

  // ── SFX ────────────────────────────────────────────────
  private burst(freq: number, dur: number, type: BiquadFilterType, amp: number, target: AudioNode = this.sfxGain, sweepTo?: number) {
    const ctx = this.ctx;
    if (!ctx) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.playbackRate.value = 0.8 + Math.random() * 0.4;
    const filt = ctx.createBiquadFilter();
    filt.type = type;
    filt.frequency.setValueAtTime(freq, ctx.currentTime);
    if (sweepTo) filt.frequency.exponentialRampToValueAtTime(sweepTo, ctx.currentTime + dur);
    filt.Q.value = 0.9;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(amp, ctx.currentTime + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    src.connect(filt).connect(g).connect(target);
    src.start();
    src.stop(ctx.currentTime + dur + 0.02);
  }

  private tone(freq: number, dur: number, amp: number, type: OscillatorType = 'sine', slideTo?: number) {
    const ctx = this.ctx;
    if (!ctx) return;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(amp, ctx.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.connect(g).connect(this.sfxGain);
    o.start();
    o.stop(ctx.currentTime + dur + 0.02);
  }

  footstep(soft = false) { this.burst(soft ? 500 : 700, 0.11, 'bandpass', soft ? 0.05 : 0.08, this.sfxGain, 260); }
  jump() { this.tone(300, 0.14, 0.05, 'sine', 520); }
  land() { this.burst(240, 0.13, 'lowpass', 0.09); }
  click() { this.tone(880, 0.05, 0.035, 'triangle'); this.tone(1320, 0.04, 0.02, 'sine'); }
  hover() { this.tone(1200, 0.03, 0.015, 'sine'); }
  shutter() { this.burst(2600, 0.045, 'highpass', 0.14); window.setTimeout(() => this.burst(1500, 0.07, 'bandpass', 0.1), 70); }
  ballBounce() { this.tone(160, 0.14, 0.16, 'sine', 70); this.burst(900, 0.06, 'bandpass', 0.05); }
  rim() { this.tone(880, 0.22, 0.06, 'triangle', 760); this.tone(1320, 0.18, 0.03, 'sine'); }
  backboard() { this.burst(420, 0.14, 'lowpass', 0.12); this.tone(220, 0.1, 0.05, 'sine', 140); }
  swish() { this.burst(3200, 0.35, 'bandpass', 0.12, this.sfxGain, 900); }
  cheer() {
    const ctx = this.ctx;
    if (!ctx) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 1400; bp.Q.value = 0.7;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.6);
    src.connect(bp).connect(g).connect(this.sfxGain);
    src.start(); src.stop(ctx.currentTime + 1.7);
    this.tone(523, 0.5, 0.04, 'triangle'); this.tone(659, 0.6, 0.03, 'triangle'); this.tone(784, 0.8, 0.025, 'triangle');
  }
  chime() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => window.setTimeout(() => this.tone(f, 0.5, 0.055, 'triangle'), i * 90));
  }
  whoosh() { this.burst(400, 0.5, 'bandpass', 0.07, this.sfxGain, 2400); }
  heartbeat() { this.tone(58, 0.2, 0.2, 'sine'); window.setTimeout(() => this.tone(52, 0.26, 0.14, 'sine'), 220); }
  petal() { this.tone(1400 + Math.random() * 400, 0.06, 0.012, 'sine'); }

  // ── VOICE ──────────────────────────────────────────────
  hasClip(lang: Lang, id: string) { return Boolean(this.voManifest[lang]?.[id]); }

  async loadManifest(base = './assets/vo/') {
    try {
      const res = await fetch(base + 'manifest.json', { cache: 'no-cache' });
      if (!res.ok) return;
      const data = await res.json() as { ru?: Record<string, number>; en?: Record<string, number> };
      this.voManifest = { ru: data.ru || {}, en: data.en || {} };
    } catch { /* no voice pack */ }
  }

  stopVoice() {
    this.voiceEl?.pause();
    this.voiceEl2?.pause();
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
    }
    this.currentSpeech = null;
  }

  /** Plays a pre-recorded neural voice line. Resolves true when it actually played. */
  async playClip(lang: Lang, id: string): Promise<boolean> {
    if (!this.hasClip(lang, id)) return false;
    this.stopVoice();
    const el = lang === 'ru' ? (this.voiceEl ||= new Audio()) : (this.voiceEl2 ||= new Audio());
    el.src = `./assets/vo/${lang}/${id}.mp3`;
    el.volume = this.volume.vo;
    try {
      await el.play();
      return true;
    } catch {
      return false;
    }
  }

  private voiceCache: SpeechSynthesisVoice[] = [];

  private allVoices(): SpeechSynthesisVoice[] {
    if (!('speechSynthesis' in window)) return [];
    const v = window.speechSynthesis.getVoices();
    if (v.length) this.voiceCache = v;
    return this.voiceCache;
  }

  /** Scores the installed system voices so each character gets the closest match. */
  private pickVoice(lang: Lang, female: boolean): SpeechSynthesisVoice | undefined {
    const pool = this.allVoices().filter(v => v.lang.toLowerCase().startsWith(lang));
    if (!pool.length) return undefined;
    const femaleNames = /(female|woman|alina|alena|alyona|milena|katya|irina|anna|maria|mary|samantha|victoria|karen|moira|tessa|zira|aria|jenny|sonia|elena|daria|olga|yelena|susan|fiona|serena|amelie|joana)/;
    const maleNames = /(male|man|pavel|dmitri|dmitry|yuri|yuriy|alexander|aleksandr|daniel|fred|george|arthur|guy|david|mark|thomas|oliver|jorge|diego|aleksey|maxim)/;
    const score = (v: SpeechSynthesisVoice) => {
      const n = v.name.toLowerCase();
      let s = 0;
      if (v.lang.toLowerCase().replace('_', '-') === (lang === 'ru' ? 'ru-ru' : 'en-us')) s += 2;
      if (/natural|neural|premium|enhanced|online|wavenet/.test(n)) s += 6;
      if (/google/.test(n)) s += 3;
      if (v.localService) s += 2;
      if (female && femaleNames.test(n)) s += 4;
      if (!female && maleNames.test(n)) s += 4;
      if (/compact|espeak|robot/.test(n)) s -= 3;
      return s;
    };
    return pool.slice().sort((a, b) => score(b) - score(a))[0];
  }

  /** Fallback speech synthesis, tuned per character. */
  speak(text: string, lang: Lang, profile: { pitch: number; rate: number; voiceHint?: string }) {
    if (!('speechSynthesis' in window) || !text.trim()) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const female = profile.pitch > 1;
      const hint = profile.voiceHint
        ? this.allVoices().find(v => v.name.toLowerCase().includes((profile.voiceHint || '').toLowerCase()))
        : undefined;
      const voice = hint ?? this.pickVoice(lang, female);
      if (voice) u.voice = voice;
      u.lang = lang === 'ru' ? 'ru-RU' : 'en-US';
      u.pitch = profile.pitch;
      u.rate = profile.rate;
      u.volume = this.volume.vo;
      this.currentSpeech = u;
      window.speechSynthesis.speak(u);
      this.speechUnlocked = true;
    } catch { /* ignore */ }
  }
}
