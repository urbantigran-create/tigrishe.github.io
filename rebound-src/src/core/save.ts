import type { Lang } from './i18n';

export type Quality = 'low' | 'high' | 'ultra';
export type SpotId = 'courtyard' | 'court' | 'hall' | 'roof' | 'studio';

export interface Settings {
  lang: Lang;
  voice: boolean;
  voVolume: number;
  music: number;
  sfx: number;
  quality: Quality;
  sensitivity: number;
  subtitles: boolean;
  invertY: boolean;
  playerName: string;
  /** Меньше движения: без тряски камеры, покачивания и анимаций интерфейса. */
  reduceMotion: boolean;
  /** Масштаб текста интерфейса и реплик: 1, 1.2 или 1.45. */
  textScale: number;
}

export interface Stats {
  shots: number;
  made: number;
  rebounds: number;
  photos: number;
  bondChips: number;
  bondMimi: number;
  playSeconds: number;
}

export interface Progress {
  chapter: number;
  step: number;
  flags: Record<string, boolean | number | string>;
  notes: string[];
  achievements: string[];
  /** Побочные задания: id → { status, счётчики шагов }. */
  quests: Record<string, { status: 'active' | 'done'; steps: number[] }>;
  stats: Stats;
  photos: Photo[];
  seenTitles: number[];
  finished: boolean;
  /** Тренировки у щита: лучшие очки по каждой мини-игре. */
  training: { dribble: number; frame: number; plays: number };
}

export interface Photo {
  id: string;
  url: string;
  score: number;
  subject: string;
  chapter: number;
}

export interface SaveData {
  version: number;
  settings: Settings;
  progress: Progress;
  savedAt: number;
}

const KEY = 'rebound.save.v1';

export const defaultSettings: Settings = {
  lang: 'ru',
  voice: true,
  voVolume: 0.9,
  music: 0.45,
  sfx: 0.7,
  quality: 'high',
  sensitivity: 1,
  subtitles: true,
  invertY: false,
  playerName: '',
  reduceMotion: false,
  textScale: 1,
};

/** Задания: только известные формы, счётчики — неотрицательные целые. */
/** Лучшие очки тренировок: числа 0…10000, иначе старый сейв без поля. */
function sanitizeTraining(raw: unknown): Progress['training'] {
  const rec = (raw ?? {}) as { dribble?: unknown; frame?: unknown; plays?: unknown };
  const num = (v: unknown) =>
    typeof v === 'number' && Number.isFinite(v) ? Math.min(10000, Math.max(0, Math.round(v))) : 0;
  return { dribble: num(rec.dribble), frame: num(rec.frame), plays: num(rec.plays) };
}

function sanitizeQuests(raw: unknown): Progress['quests'] {
  const out: Progress['quests'] = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  for (const [id, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!/^[a-z0-9_]{1,40}$/.test(id)) continue;
    const rec = value as { status?: unknown; steps?: unknown };
    if (!rec || typeof rec !== 'object') continue;
    if (rec.status !== 'active' && rec.status !== 'done') continue;
    const steps = Array.isArray(rec.steps)
      ? rec.steps.slice(0, 8).map((n) => Math.max(0, Math.min(99, Math.floor(Number(n) || 0))))
      : [];
    out[id] = { status: rec.status, steps };
  }
  return out;
}

export function freshProgress(): Progress {
  return {
    chapter: 0,
    step: 0,
    flags: {},
    notes: [],
    achievements: [],
    quests: {},
    stats: { shots: 0, made: 0, rebounds: 0, photos: 0, bondChips: 0, bondMimi: 0, playSeconds: 0 },
    photos: [],
    seenTitles: [],
    finished: false,
    training: { dribble: 0, frame: 0, plays: 0 },
  };
}

export function freshSave(settings: Partial<Settings> = {}): SaveData {
  return {
    version: 1,
    settings: { ...defaultSettings, ...settings },
    progress: freshProgress(),
    savedAt: Date.now(),
  };
}

let cached: SaveData | null = null;

/**
 * Привести сохранение в порядок после чтения.
 *
 * Сохранение — это единственные данные игрока, которые переживают обновление
 * игры, и единственные, которые может испортить пользователь (или старая
 * версия). Поэтому здесь каждая ветка защищена: неизвестная графика
 * откатывается на 'high', громкости зажимаются в 0..1, глава — в диапазон,
 * который игра реально умеет запускать.
 */
function sanitize(data: SaveData, chapters: number): SaveData {
  const s: Partial<Settings> = data.settings ?? {};
  const clamp01 = (v: unknown, fallback: number) =>
    typeof v === 'number' && Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : fallback;
  data.settings = {
    ...defaultSettings,
    ...s,
    lang: s.lang === 'en' ? 'en' : 'ru',
    quality: s.quality === 'low' || s.quality === 'ultra' ? s.quality : 'high',
    voVolume: clamp01(s.voVolume, defaultSettings.voVolume),
    music: clamp01(s.music, defaultSettings.music),
    sfx: clamp01(s.sfx, defaultSettings.sfx),
    sensitivity: typeof s.sensitivity === 'number' && Number.isFinite(s.sensitivity)
      ? Math.min(3, Math.max(0.2, s.sensitivity))
      : defaultSettings.sensitivity,
    voice: s.voice !== false,
    subtitles: s.subtitles !== false,
    invertY: s.invertY === true,
    playerName: typeof s.playerName === 'string' ? s.playerName.slice(0, 24) : '',
    reduceMotion: s.reduceMotion === true,
    // произвольное число не принимаем: только три ступени, иначе вёрстка едет
    textScale: [1, 1.2, 1.45].includes(Number(s.textScale)) ? Number(s.textScale) : 1,
  };
  const base = freshProgress();
  const p = data.progress ?? base;
  const chapter = Number(p.chapter);
  const step = Number(p.step);
  data.progress = {
    ...base,
    ...p,
    chapter: Number.isFinite(chapter) ? Math.min(Math.max(0, Math.round(chapter)), Math.max(0, chapters - 1)) : 0,
    step: Number.isFinite(step) ? Math.max(0, Math.round(step)) : 0,
    flags: p.flags && typeof p.flags === 'object' ? p.flags : {},
    notes: Array.isArray(p.notes) ? p.notes.filter((n) => typeof n === 'string').slice(-40) : [],
    achievements: Array.isArray(p.achievements) ? p.achievements.filter((a) => typeof a === 'string') : [],
    quests: sanitizeQuests(p.quests),
    seenTitles: Array.isArray(p.seenTitles) ? p.seenTitles.filter((n) => Number.isFinite(n)) : [],
    photos: Array.isArray(p.photos) ? p.photos.filter((ph) => ph && typeof ph.url === 'string').slice(-12) : [],
    stats: { ...base.stats, ...(p.stats ?? {}) },
    finished: p.finished === true,
    training: sanitizeTraining(p.training),
  };
  data.version = typeof data.version === 'number' ? data.version : 1;
  return data;
}

export function loadSave(chapters = 3): SaveData | null {
  if (cached) return cached;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as SaveData;
    if (!data || typeof data !== 'object' || !data.progress) return null;
    cached = sanitize(data, chapters);
    return cached;
  } catch {
    return null;
  }
}

export function writeSave(data: SaveData) {
  cached = data;
  data.savedAt = Date.now();
  try {
    // photos are heavy: keep at most 12
    if (data.progress.photos.length > 12) data.progress.photos = data.progress.photos.slice(-12);
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch (e) {
    // storage full — drop photos and retry once
    try {
      data.progress.photos = data.progress.photos.slice(-4);
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch { /* ignore */ }
  }
}

export function clearSave() {
  cached = null;
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}
