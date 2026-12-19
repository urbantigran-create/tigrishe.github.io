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
  stats: Stats;
  photos: Photo[];
  seenTitles: number[];
  finished: boolean;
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
};

export function freshProgress(): Progress {
  return {
    chapter: 0,
    step: 0,
    flags: {},
    notes: [],
    achievements: [],
    stats: { shots: 0, made: 0, rebounds: 0, photos: 0, bondChips: 0, bondMimi: 0, playSeconds: 0 },
    photos: [],
    seenTitles: [],
    finished: false,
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

export function loadSave(): SaveData | null {
  if (cached) return cached;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as SaveData;
    if (!data || typeof data !== 'object' || !data.progress) return null;
    data.settings = { ...defaultSettings, ...(data.settings || {}) };
    const p = data.progress;
    p.stats = { ...freshProgress().stats, ...(p.stats || {}) };
    p.notes ||= [];
    p.achievements ||= [];
    p.photos ||= [];
    p.flags ||= {};
    p.seenTitles ||= [];
    cached = data;
    return data;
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
