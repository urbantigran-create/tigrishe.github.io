/**
 * Проверка побочных заданий: данные и счётчик шагов.
 *
 * Задание — это счётчик, который живёт в сохранении и переживает перезапуск.
 * Ошибка в нём не падает: игрок просто видит «готово» навсегда или не видит
 * его никогда. Поэтому логика проверяется целиком, без игры.
 *
 *   npx tsx scripts/quest-probe.ts
 */
import { QUESTS, questById, questFor } from '../src/story/quests';
import { QuestLog, matches, type QuestStore } from '../src/systems/quest-log';
import { DIALOGUE } from '../src/story/dialogue';
import { ACHIEVEMENTS, SPEAKERS } from '../src/story/types';

let ok = 0;
let failed = 0;
const check = (name: string, pass: boolean, detail = '') => {
  if (pass) { ok++; console.log(`  ok   ${name}${detail ? ` (${detail})` : ''}`); }
  else { failed++; console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
};

// ── данные ────────────────────────────────────────────────────────────────
check('заданий пять', QUESTS.length === 5, String(QUESTS.length));
check('id уникальны', new Set(QUESTS.map((q) => q.id)).size === QUESTS.length);
check('у каждого своё дело у разных NPC',
  new Set(QUESTS.map((q) => q.npc)).size === QUESTS.length, QUESTS.map((q) => q.npc).join(','));

for (const q of QUESTS) {
  check(`${q.id}: персонаж существует`, q.npc in SPEAKERS, q.npc);
  check(`${q.id}: диалог выдачи есть`, !!DIALOGUE[q.offer], q.offer);
  check(`${q.id}: диалог сдачи есть`, !!DIALOGUE[q.done], q.done);
  check(`${q.id}: шаги не пустые`, q.steps.length > 0);
  check(`${q.id}: два языка в блице`, !!q.blurb.ru && !!q.blurb.en);
  check(`${q.id}: награда не пустая`,
    Boolean(q.reward.chips || q.reward.mimi || q.reward.achievement));
  if (q.reward.achievement) {
    check(`${q.id}: награда-достижение существует`,
      ACHIEVEMENTS.some((a) => a.id === q.reward.achievement), q.reward.achievement);
  }
  check(`${q.id}: шаги с целью ссылаются на известные id`,
    q.steps.every((s) => !s.target || s.kind === 'photo' || s.target in SPEAKERS || s.target.startsWith('n')));
}
check('questFor находит по персонажу', questFor('chips')?.id === 'q_chips_warmup');
check('questFor на незнакомого — null', questFor('nobody') === null);
check('questById находит по id', questById('q_van_proof')?.npc === 'van');

// ── сопоставление событий ─────────────────────────────────────────────────
const vanShare = QUESTS.find((q) => q.id === 'q_van_proof')!.steps[0];
check('кадр Вана на 70 подходит', matches(vanShare, { kind: 'photo', target: 'van', score: 70 }));
check('кадр Вана на 69 — нет', !matches(vanShare, { kind: 'photo', target: 'van', score: 69 }));
check('кадр Мими не закрывает задание Вана', !matches(vanShare, { kind: 'photo', target: 'mimi', score: 95 }));
check('шаг «поговори с Ваном» понятен', matches(QUESTS[3].steps[0], { kind: 'talk', target: 'van' }));
check('чужой разговор не считается', !matches(QUESTS[3].steps[0], { kind: 'talk', target: 'noah' }));

// ── счётчик ───────────────────────────────────────────────────────────────
const store: QuestStore = {};
const log = new QuestLog(store);
check('новое задание — idle', log.status('q_chips_warmup') === 'idle');
check('принять можно', log.accept('q_chips_warmup') === true);
check('после принятия — active', log.status('q_chips_warmup') === 'active');
check('повторно принять нельзя', log.accept('q_chips_warmup') === false);

log.event({ kind: 'basket', made: 1 });
check('один бросок — ещё не готово', log.status('q_chips_warmup') === 'active');
const ready1 = log.event({ kind: 'basket', made: 2 });
check('два броска догоняют до трёх', log.status('q_chips_warmup') === 'ready', String(store.q_chips_warmup.steps[0]));
check('готовность сообщается сразу', ready1[0] === 'q_chips_warmup', ready1.join(','));
check('лишний бросок не сигналит повторно', log.event({ kind: 'basket', made: 1 }).length === 0);
check('сдать готовое можно', log.claim('q_chips_warmup')?.id === 'q_chips_warmup');
check('после сдачи — done', log.status('q_chips_warmup') === 'done');
check('сдать дважды нельзя', log.claim('q_chips_warmup') === null);
check('события после сдачи не считаются', log.event({ kind: 'basket', made: 5 }).length === 0);

// готовность приходит ровно один раз
const store2: QuestStore = {};
const log2 = new QuestLog(store2);
log2.accept('q_mimi_film');
const first = log2.event({ kind: 'photo', target: 'school', score: 40 });
const second = log2.event({ kind: 'photo', target: 'tree', score: 80 });
check('первый кадр — без сигнала', first.length === 0);
check('второй кадр — задание готово и сигнал дан',
  second.length === 1 && second[0] === 'q_mimi_film', second.join(','));
check('третий кадр не сигналит повторно', log2.event({ kind: 'photo', target: 'gate', score: 60 }).length === 0);
check('счётчик шага не растёт выше нормы', store2.q_mimi_film.steps[0] === 2, String(store2.q_mimi_film.steps[0]));

// многошаговое задание: два разных собеседника
const store3: QuestStore = {};
const log3 = new QuestLog(store3);
log3.accept('q_dawn_rumor');
log3.event({ kind: 'talk', target: 'van' });
check('после одного разговора — не готово', log3.status('q_dawn_rumor') === 'active');
check('второй разговор закрывает', log3.event({ kind: 'talk', target: 'noah' }).length === 1);
check('повторный разговор не ломает счётчик', store3.q_dawn_rumor.steps[1] === 1);

// старый сейв: шагов меньше, чем в задании
const store4: QuestStore = { q_dawn_rumor: { status: 'active', steps: [1] } };
const log4 = new QuestLog(store4);
check('старый сейв добивается нулями', store4.q_dawn_rumor.steps.length === 2, JSON.stringify(store4.q_dawn_rumor.steps));
check('и остаётся рабочим', log4.status('q_dawn_rumor') === 'active');

// журнал
const store5: QuestStore = {};
const log5 = new QuestLog(store5);
log5.accept('q_noah_roof');
log5.accept('q_mimi_film');
log5.event({ kind: 'note', target: 'n5' });
const view = log5.view();
check('в журнале два задания', view.length === 2, String(view.length));
check('записка закрывает шаг задания Ноа', view.find((v) => v.id === 'q_noah_roof')?.steps[0].done === 1);
check('активных — два (одно готово)', log5.active().length === 2);
check('сводка считает сделанные', log5.done().length === 0 && log5.summary().total === 5);

console.log('');
if (failed) {
  console.error(`✗ ${failed} проверок заданий провалено`);
  process.exit(1);
}
console.log(`✓ задания: ${ok} проверок (данные, события, счётчики, старый сейв)`);
