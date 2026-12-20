/**
 * Счётчик побочных заданий.
 *
 * Всё состояние — в сохранении: `{ [questId]: { status, steps } }`, где
 * `steps` — сколько раз закрыт каждый шаг. Модуль не знает ни про three.js, ни
 * про DOM: на вход события игры, на выход «что стало готово». Поэтому его
 * поведение проверяется целиком без браузера — а ошибка в счётчике шагов в
 * игре выглядит как «задание висит и не закрывается», что диагностируется
 * только реплеем.
 */
import { QUESTS, type QuestDef, type QuestStep } from '../story/quests';

export type QuestStatus = 'idle' | 'active' | 'ready' | 'done';

export interface QuestRecord {
  status: 'active' | 'done';
  /** Сколько закрыто по каждому шагу (индексы совпадают с `steps`). */
  steps: number[];
}

export type QuestStore = Record<string, QuestRecord>;

export type QuestEvent =
  | { kind: 'talk'; target: string }
  | { kind: 'photo'; target: string; score: number }
  | { kind: 'note'; target: string }
  | { kind: 'basket'; made: number };

const need = (step: QuestStep) => Math.max(1, step.count ?? 1);

/** Совпадает ли событие с шагом. */
export function matches(step: QuestStep, ev: QuestEvent): boolean {
  if (step.kind !== ev.kind) return false;
  switch (ev.kind) {
    case 'photo':
      if (step.target && step.target !== ev.target) return false;
      if (step.minScore !== undefined && ev.score < step.minScore) return false;
      return true;
    case 'talk':
    case 'note':
      return !step.target || step.target === ev.target;
    case 'basket':
      return true;
  }
}

export class QuestLog {
  constructor(private readonly store: QuestStore) {
    for (const q of QUESTS) {
      const rec = this.store[q.id];
      if (!rec) continue;
      // старый сейв мог не знать про новые шаги — добиваем нулями
      rec.steps = q.steps.map((_, i) => Math.max(0, Math.floor(Number(rec.steps?.[i]) || 0)));
    }
  }

  status(id: string): QuestStatus {
    const q = QUESTS.find((qq) => qq.id === id);
    const rec = this.store[id];
    if (!q || !rec) return 'idle';
    if (rec.status === 'done') return 'done';
    const ready = q.steps.every((s, i) => (rec.steps[i] ?? 0) >= need(s));
    return ready ? 'ready' : 'active';
  }

  /** Взять задание. Повторно нельзя — только «idle». */
  accept(id: string): boolean {
    const q = QUESTS.find((qq) => qq.id === id);
    if (!q || this.status(id) !== 'idle') return false;
    this.store[id] = { status: 'active', steps: q.steps.map(() => 0) };
    return true;
  }

  /**
   * Прогон события по всем активным заданиям. Возвращает те, что только что
   * стали готовы: игра показывает «вернись ко мне» ровно один раз.
   */
  event(ev: QuestEvent, quests: QuestDef[] = QUESTS): string[] {
    const becameReady: string[] = [];
    for (const q of quests) {
      const rec = this.store[q.id];
      if (!rec || rec.status !== 'active') continue;
      const wasReady = this.status(q.id) === 'ready';
      let changed = false;
      q.steps.forEach((step, i) => {
        if (!matches(step, ev)) return;
        const before = rec.steps[i] ?? 0;
        const after = Math.min(need(step), ev.kind === 'basket' ? before + Math.max(1, ev.made) : before + 1);
        if (after !== before) { rec.steps[i] = after; changed = true; }
      });
      if (changed && !wasReady && this.status(q.id) === 'ready') becameReady.push(q.id);
    }
    return becameReady;
  }

  /** Сдать готовое задание. Возвращает запись задания, если оно закрылось. */
  claim(id: string): QuestDef | null {
    const q = QUESTS.find((qq) => qq.id === id);
    if (!q || this.status(id) !== 'ready') return null;
    const rec = this.store[id]!;
    rec.status = 'done';
    return q;
  }

  active(): QuestDef[] {
    return QUESTS.filter((q) => {
      const st = this.status(q.id);
      return st === 'active' || st === 'ready';
    });
  }

  done(): QuestDef[] {
    return QUESTS.filter((q) => this.status(q.id) === 'done');
  }

  /** Что показывать в журнале: задание, шаги и счётчики. */
  view(): { id: string; status: QuestStatus; steps: { text: QuestStep['text']; done: number; need: number }[] }[] {
    return QUESTS.filter((q) => this.store[q.id]).map((q) => {
      const rec = this.store[q.id]!;
      return {
        id: q.id,
        status: this.status(q.id),
        steps: q.steps.map((s, i) => ({ text: s.text, done: rec.steps[i] ?? 0, need: need(s) })),
      };
    });
  }

  summary() {
    const all = QUESTS.length;
    const completed = this.done().length;
    return { done: completed, total: all };
  }
}
