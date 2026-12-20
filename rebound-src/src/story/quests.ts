/**
 * Побочные задания свободной прогулки.
 *
 * Каждый персонаж даёт одно короткое дело — не «принеси 10 шкурок», а то, что
 * про него самого: Чипс просит размяться на площадке, Вану нужно доказать, что
 * его можно снять, Мими — что плёнка ещё жива. Задания дают повод вернуться к
 * людям после финала и не требуют ни навигации, ни новых сцен: шаги считаются
 * по событиям, которые игра и так производит (разговор, кадр, бросок, записка).
 *
 * Данные здесь, логика — в `systems/quest-log.ts`. Разделение не формальность:
 * тексты правит сценарист, а счётчики шагов проверяются без браузера.
 */
import type { LString } from '../core/i18n';

export type StepKind = 'talk' | 'photo' | 'note' | 'basket';

export interface QuestStep {
  kind: StepKind;
  /** Кому/чему: id персонажа, субъекта кадра, записки. Для бросков не нужен. */
  target?: string;
  /** Сколько раз нужно событие (по умолчанию 1). */
  count?: number;
  /** Минимальная оценка кадра — только для photo. */
  minScore?: number;
  text: LString;
}

export interface QuestReward {
  chips?: number;
  mimi?: number;
  achievement?: string;
}

export interface QuestDef {
  id: string;
  /** Кто даёт задание (id персонажа). */
  npc: string;
  title: LString;
  blurb: LString;
  steps: QuestStep[];
  reward: QuestReward;
  /** Диалог при выдаче и при сдаче — id сцен в story/dialogue.ts. */
  offer: string;
  done: string;
}

export const QUESTS: QuestDef[] = [
  {
    id: 'q_chips_warmup',
    npc: 'chips',
    title: { ru: 'Разминка', en: 'Warm-up' },
    blurb: {
      ru: 'Чипс говорит, что бросок — единственное, о чём он не умеет говорить. Три попадания, и он признает, что ты не только смотреть умеешь.',
      en: 'Chips says a shot is the only thing he can’t talk about. Three baskets and he’ll admit you can do more than watch.',
    },
    steps: [
      { kind: 'basket', count: 3, text: { ru: 'Забрось три мяча', en: 'Make three baskets' } },
    ],
    reward: { chips: 10, achievement: 'quest_first' },
    offer: 'quest_chips_offer',
    done: 'quest_chips_done',
  },
  {
    id: 'q_mimi_film',
    npc: 'mimi',
    title: { ru: 'Плёнка жива', en: 'Film is alive' },
    blurb: {
      ru: 'Мими нужны два кадра для школьной газеты — любые, лишь бы снятые до звонка.',
      en: 'Mimi needs two frames for the school paper — any frames, as long as they’re shot before the bell.',
    },
    steps: [
      { kind: 'photo', count: 2, text: { ru: 'Сними два кадра', en: 'Take two frames' } },
    ],
    reward: { mimi: 10, achievement: 'quest_first' },
    offer: 'quest_mimi_offer',
    done: 'quest_mimi_done',
  },
  {
    id: 'q_van_proof',
    npc: 'van',
    title: { ru: 'Докажи', en: 'Prove it' },
    blurb: {
      ru: 'Ван хочет кадр, где он не позирует. Хороший кадр — от 70 баллов.',
      en: 'Van wants a frame where he isn’t posing. A good one — 70 or better.',
    },
    steps: [
      { kind: 'photo', target: 'van', minScore: 70, count: 1, text: { ru: 'Сними Вана на 70+', en: 'Shoot Van at 70+' } },
    ],
    reward: { achievement: 'van_shot' },
    offer: 'quest_van_offer',
    done: 'quest_van_done',
  },
  {
    id: 'q_dawn_rumor',
    npc: 'dawn',
    title: { ru: 'Слухи', en: 'Rumours' },
    blurb: {
      ru: 'Дон хочет знать, о чём молчат Ван и Ноа. Спроси обоих — и расскажи ей.',
      en: 'Dawn wants to know what Van and Noah aren’t saying. Ask them both, then tell her.',
    },
    steps: [
      { kind: 'talk', target: 'van', text: { ru: 'Поговори с Ваном', en: 'Talk to Van' } },
      { kind: 'talk', target: 'noah', text: { ru: 'Поговори с Ноа', en: 'Talk to Noah' } },
    ],
    reward: { mimi: 6, achievement: 'quest_first' },
    offer: 'quest_dawn_offer',
    done: 'quest_dawn_done',
  },
  {
    id: 'q_noah_roof',
    npc: 'noah',
    title: { ru: 'Крыша', en: 'The roof' },
    blurb: {
      ru: 'Ноа оставил на крыше записку и хочет, чтобы её нашёл ты, а не уборщица.',
      en: 'Noah left a note on the roof and wants you to find it, not the janitor.',
    },
    steps: [
      { kind: 'note', target: 'n5', text: { ru: 'Найди записку на крыше', en: 'Find the note on the roof' } },
    ],
    reward: { chips: 4, achievement: 'quest_first' },
    offer: 'quest_noah_offer',
    done: 'quest_noah_done',
  },
];

/** Задание по персонажу — у каждого одно. */
export function questFor(npc: string): QuestDef | null {
  return QUESTS.find((q) => q.npc === npc) ?? null;
}

export function questById(id: string): QuestDef | null {
  return QUESTS.find((q) => q.id === id) ?? null;
}
