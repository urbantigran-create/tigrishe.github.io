import * as THREE from 'three';
import type { LString } from '../core/i18n';
import type { Emotion } from '../entities/character';
import type { BasketResult } from '../systems/basket';
import { CHAPTERS } from './types';

export type Area =
  | 'yard' | 'hall' | 'studio' | 'roof'
  | 'city' | 'cafe' | 'store' | 'gym' | 'news' | 'kai' | 'chips';

export interface NpcConfig {
  x?: number; y?: number; z?: number;
  visible?: boolean;
  emo?: Emotion;
  facePlayer?: boolean;
}

export interface ChapterHost {
  card(num: number, title: LString, subtitle: LString): Promise<void>;
  dialog(id: string): Promise<void>;
  objective(text: LString, sub: LString, pos: THREE.Vector3, radius: number): Promise<void>;
  photo(need: number, minScore: number, targets: string[] | null, title: LString): Promise<{ count: number; best: number }>;
  basket(shots: number, opponent: number | null, practice: boolean): Promise<BasketResult>;
  teleport(area: Area, x: number, y: number, z: number, yaw: number): Promise<void>;
  npc(id: string, cfg: NpcConfig): void;
  mood(m: 'day' | 'sunset'): void;
  bond(who: 'chips' | 'mimi', amount: number): void;
  flag(key: string, value: string | number | boolean): void;
  toast(text: LString): void;
  unlock(id: string): void;
  ending(index: number): Promise<void>;
  camSpot(pos: [number, number, number], look: [number, number, number], time?: number): Promise<void>;
}

const YARD_DOOR = new THREE.Vector3(-6.2, 0, -27.8);
const COURT = new THREE.Vector3(13, 0, 1.2);

export async function runChapter(index: number, host: ChapterHost): Promise<void> {
  const meta = CHAPTERS[index] ?? CHAPTERS[0];
  host.mood(meta.mood);

  if (index === 0) {
    await runChapter1(host);
  } else if (index === 1) {
    await runChapter2(host);
  } else if (index === 2) {
    await runChapter3(host);
  } else {
    await runChapter4(host);
  }
}

async function runChapter1(host: ChapterHost) {
  // she opens the chapter standing right next to Kai, then waits by the board
  host.npc('mimi', { x: -1.8, z: 23.2, visible: true, emo: 'smile', facePlayer: true });
  host.npc('chips', { visible: false });
  host.npc('van', { visible: false });
  host.npc('noah', { x: 8.5, z: 12.5, visible: true, facePlayer: false });
  host.npc('dawn', { x: -8.6, z: -25.4, visible: true, facePlayer: false });
  host.npc('noah', { x: 7.5, z: 13.4, visible: true });
  await host.teleport('yard', 0, 0, 25, Math.PI);
  await host.card(1, CHAPTERS[0].title, CHAPTERS[0].subtitle);
  await host.dialog('ch1_open');
  await host.objective({ ru: 'Подойди к доске объявлений', en: 'Go to the notice board' },
    { ru: 'Мими ждёт у входа в школу', en: 'Mimi is waiting by the school entrance' },
    YARD_DOOR, 2.6);
  host.npc('mimi', { x: -4.4, z: -26.2, emo: 'smile' });
  await host.dialog('ch1_notice');
  await host.photo(3, 55, ['mimi', 'notice', 'tree', 'sign', 'fountain', 'gate', 'school', 'hoop1'], {
    ru: 'Фотоохота: три кадра', en: 'Photo hunt: three frames',
  });
  host.toast({ ru: 'Мими: «Уже лучше. Теперь — люди»', en: 'Mimi: “Better. Now shoot people.”' });
  await host.teleport('yard', 13.2, 0, 4.2, Math.PI);
  host.npc('chips', { x: 13, z: 0.6, visible: true, emo: 'smile', facePlayer: true });
  await host.dialog('ch1_ball');
  await host.basket(3, null, false);
  await host.dialog('ch1_after');
  host.flag('ch1_done', true);
  host.bond('chips', 6);
  await host.ending(0);
}

async function runChapter2(host: ChapterHost) {
  host.npc('chips', { x: 12.4, z: 2.2, visible: true, emo: 'neutral', facePlayer: false });
  host.npc('mimi', { x: -104.6, z: -36.2, visible: true, emo: 'smile', facePlayer: false });
  host.npc('van', { x: -101.6, z: -33.4, visible: true, emo: 'angry', facePlayer: true });
  host.npc('noah', { x: 8.5, z: 12.5, visible: true });
  host.npc('dawn', { x: -8.6, z: -25.4, visible: true });
  await host.teleport('hall', -100, 0, -34.4, Math.PI);
  await host.card(2, CHAPTERS[1].title, CHAPTERS[1].subtitle);
  await host.dialog('ch2_hall');
  await host.objective({ ru: 'Зайди в фотоклуб', en: 'Visit the photo club' },
    { ru: 'Кабинет 204 — дверь в холле слева', en: 'Room 204 — the door on the left of the hall' },
    new THREE.Vector3(-107.2, 0, -36.4), 2.0);
  host.npc('mimi', { x: -201.4, z: -37.0, visible: true, emo: 'smile', facePlayer: true });
  await host.teleport('studio', -200, 0, -33.4, Math.PI);
  await host.dialog('ch2_mimi');
  await host.teleport('hall', -104.5, 0, -36.4, Math.PI / 2);
  await host.objective({ ru: 'Выйди во двор', en: 'Go back outside' },
    { ru: 'Через главный вход', en: 'Through the main entrance' },
    new THREE.Vector3(-100, 0, -32.2), 1.9);
  host.npc('mimi', { x: 2.4, z: -22.0, visible: true, emo: 'smile', facePlayer: false });
  await host.teleport('yard', 0, 0, -25.5, Math.PI);
  await host.objective({ ru: 'Сними школу', en: 'Photograph the school' },
    { ru: 'Три кадра про жизнь, а не про спорт', en: 'Three frames about life, not sport' },
    new THREE.Vector3(2, 0, -14), 6.0);
  await host.photo(3, 58, ['chips', 'mimi', 'tree', 'hoop2', 'hoop1', 'fountain', 'notice', 'school', 'gate'], {
    ru: 'Живые кадры: три', en: 'Living frames: three',
  });
  await host.objective({ ru: 'Подойди к площадке', en: 'Head to the court' },
    { ru: 'Ван ждёт. И Чипс тоже', en: 'Van is waiting. So is Chips' },
    COURT, 4.5);
  host.npc('van', { x: 12.0, z: 0.4, visible: true, emo: 'smug', facePlayer: true });
  host.npc('chips', { x: 14.4, z: 2.2, visible: true, emo: 'smile', facePlayer: true });
  await host.dialog('ch2_court');
  const res = await host.basket(5, 5, false);
  host.flag('ch2_score', `${res.made}/${res.shots}`);
  if (res.made > res.oppMade) {
    host.flag('beat_van', true);
    host.bond('chips', 6);
  } else {
    host.bond('chips', 3);
  }
  host.npc('van', { x: 15.2, z: 1.2, emo: res.made > res.oppMade ? 'surprise' : 'smug', facePlayer: true });
  await host.dialog('ch2_after');
  host.flag('ch2_done', true);
  await host.ending(1);
}

async function runChapter3(host: ChapterHost) {
  host.mood('sunset');
  host.npc('chips', { x: 120.2, y: 13, z: -4.4, visible: true, emo: 'soft', facePlayer: true });
  host.npc('mimi', { visible: false });
  host.npc('van', { visible: false });
  host.npc('noah', { visible: false });
  host.npc('dawn', { visible: false });
  await host.teleport('roof', 120, 13, 3.6, Math.PI);
  await host.card(3, CHAPTERS[2].title, CHAPTERS[2].subtitle);
  await host.dialog('ch3_roof');
  await host.objective({ ru: 'Сними Чипса на закате', en: 'Photograph Chips at sunset' },
    { ru: 'Один кадр. Лучший', en: 'One frame. The best one' },
    new THREE.Vector3(120.2, 13, -3.2), 2.6);
  await host.photo(1, 65, ['chips'], { ru: 'Кадр для стенда', en: 'The stand photo' });
  host.npc('mimi', { x: 117.4, y: 13, z: 0.6, visible: true, emo: 'smile', facePlayer: true });
  await host.dialog('ch3_final');
  host.flag('ch3_done', true);
  await host.ending(2);
}

/** Глава 4: выставка. Восемь кадров, главный выбирает игрок. */
async function runChapter4(host: ChapterHost) {
  host.mood('day');
  host.npc('mimi', { x: -101.6, z: -36.4, visible: true, emo: 'smile', facePlayer: true });
  host.npc('dawn', { x: -96.4, z: -37.6, visible: true, emo: 'smug', facePlayer: false });
  host.npc('chips', { visible: false });
  host.npc('van', { visible: false });
  host.npc('noah', { visible: false });
  await host.teleport('hall', -100, 0, -34.4, Math.PI);
  await host.card(4, CHAPTERS[3].title, CHAPTERS[3].subtitle);
  await host.dialog('ch4_open');
  await host.objective({ ru: 'Донеси папку до стенда', en: 'Carry the folder to the stand' },
    { ru: 'Восемь мест, одно большое — по центру', en: 'Eight spots, one big one in the middle' },
    new THREE.Vector3(-100, 0, -36.2), 2.2);
  await host.dialog('ch4_stand');
  await host.dialog('ch4_hang');
  host.npc('van', { x: -103.2, z: -33.2, visible: true, emo: 'angry', facePlayer: true });
  await host.dialog('ch4_van');
  host.npc('chips', { x: -98.2, z: -33.6, visible: true, emo: 'smile', facePlayer: true });
  await host.dialog('ch4_chips');
  host.bond('chips', 6);
  await host.dialog('ch4_after');
  await host.objective({ ru: 'Сними открытие', en: 'Shoot the opening' },
    { ru: 'Школа входит. Два кадра', en: 'The school walks in. Two frames' },
    new THREE.Vector3(-100, 0, -34.0), 3.4);
  await host.photo(2, 60, ['mimi', 'chips', 'van', 'dawn'], {
    ru: 'Открытие: два кадра', en: 'The opening: two frames',
  });
  host.unlock('exhibition');
  host.flag('ch4_done', true);
  await host.ending(3);
}

export function chapterCount() { return CHAPTERS.length; }
