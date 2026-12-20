/**
 * Проверка сохранений.
 *
 * Сохранение — единственные данные игрока, которые переживают обновление игры,
 * и единственные, которые может испортить старая версия или сам игрок. Здесь
 * проверяется, что игра не падает и не уезжает на несуществующую главу:
 *
 *   • чистый сейв читается обратно один в один;
 *   • сейв старого формата (без новых полей) доживает и получает умолчания;
 *   • мусор вместо JSON и частично битые поля не валят загрузку;
 *   • мусорные значения настроек и главы зажимаются в допустимые;
 *   • фотографии не растят localStorage без ограничения;
 *   • переполнение хранилища не роняет запись (отдаём меньше фото).
 *
 *   npx tsx scripts/save-probe.ts
 */
import type { SaveData } from '../src/core/save';

let ok = 0;
let failed = 0;
const check = (name: string, pass: boolean, detail = '') => {
  if (pass) { ok++; console.log(`  ok   ${name}${detail ? ` (${detail})` : ''}`); }
  else { failed++; console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
};

// ── заглушка localStorage ──────────────────────────────────────────────────
class Store {
  map = new Map<string, string>();
  /** сколько байт разрешено, чтобы проверить переполнение */
  limit = Infinity;
  getItem(k: string) { return this.map.get(k) ?? null; }
  setItem(k: string, v: string) {
    if (v.length > this.limit) {
      const err = new Error('QuotaExceededError');
      err.name = 'QuotaExceededError';
      throw err;
    }
    this.map.set(k, v);
  }
  removeItem(k: string) { this.map.delete(k); }
  clear() { this.map.clear(); }
}
const store = new Store();
(globalThis as unknown as { localStorage: Store }).localStorage = store;

const save = await import('../src/core/save');
const KEY = 'rebound.save.v1';

// 1. чистый сейв
store.clear();
save.clearSave();
const fresh = save.freshSave({ lang: 'en', music: 0.2 });
check('freshSave отдаёт версию 1', fresh.version === 1);
save.writeSave(fresh);
check('сейв записался в хранилище', store.getItem(KEY) !== null);
const back = save.loadSave();
check('чистый сейв читается', !!back);
check('настройки сохранились', back?.settings.lang === 'en' && back?.settings.music === 0.2);
check('прогресс на месте', back?.progress.chapter === 0 && Array.isArray(back?.progress.notes));

// 2. сейв старого формата: только прогресс и пара полей
store.clear();
save.clearSave();
store.setItem(KEY, JSON.stringify({ progress: { chapter: 2, flags: { met: true } } }));
const legacy = save.loadSave();
check('старый сейв читается', !!legacy);
check('умолчания подставлены', legacy?.settings.quality === 'high' && legacy?.settings.lang === 'ru');
check('статистика инициализирована', legacy?.progress.stats?.shots === 0);
check('глава из старого сейва цела', legacy?.progress.chapter === 2);
check('флаги из старого сейва целы', legacy?.progress.flags.met === true);

// 3. мусор
store.clear();
save.clearSave();
store.setItem(KEY, 'не json');
check('битый JSON не роняет загрузку', save.loadSave() === null);
store.clear();
save.clearSave();
store.setItem(KEY, JSON.stringify({ hello: 'world' }));
check('объект без progress отбрасывается', save.loadSave() === null);

// 4. зажим значений
store.clear();
save.clearSave();
store.setItem(KEY, JSON.stringify({
  version: 1,
  settings: { lang: 'de', quality: 'ультра', music: 7, sfx: -3, sensitivity: 99, playerName: 'x'.repeat(200) },
  progress: {
    chapter: 99,
    step: -5,
    flags: 'нет',
    notes: ['a', 5, 'b'],
    photos: [{ url: 'data:1' }, { nope: true }],
    stats: { shots: 3 },
  },
}));
const wild = save.loadSave(3)!;
check('язык откатывается на ru', wild.settings.lang === 'ru');
check('масштаб текста по умолчанию 1', wild.settings.textScale === 1, String(wild.settings.textScale));
check('меньше движения по умолчанию выключено', wild.settings.reduceMotion === false);
check('качество откатывается на high', wild.settings.quality === 'high');
check('громкость зажата в 0..1', wild.settings.music === 1 && wild.settings.sfx === 0);
check('чувствительность зажата', wild.settings.sensitivity === 3);
check('имя обрезано', wild.settings.playerName.length === 24);
check('глава зажата диапазоном игры', wild.progress.chapter === 2, String(wild.progress.chapter));
check('шаг не отрицательный', wild.progress.step === 0);
check('флаги-мусор заменены объектом', typeof wild.progress.flags === 'object' && !Array.isArray(wild.progress.flags));
check('в заметках остались только строки', wild.progress.notes.length === 2, wild.progress.notes.join(','));
check('битые фото отброшены', wild.progress.photos.length === 1);
check('статистика домержена', wild.progress.stats.shots === 3 && wild.progress.stats.photos === 0);

// 4a. задания: мусор в сохранении не ломает журнал
store.clear();
save.clearSave();
store.setItem(KEY, JSON.stringify({
  version: 1,
  settings: {},
  progress: {
    chapter: 1,
    quests: {
      q_chips_warmup: { status: 'active', steps: [2, -5, 'x'] },
      'bad id!': { status: 'active', steps: [1] },
      q_mimi_film: { status: 'finished', steps: [1] },
      q_van_proof: 'нет',
    },
  },
}));
const qs = save.loadSave()!;
check('задание с валидным id сохранено', qs.progress.quests.q_chips_warmup?.status === 'active');
check('шаги зажаты в целые неотрицательные',
  JSON.stringify(qs.progress.quests.q_chips_warmup?.steps) === '[2,0,0]',
  JSON.stringify(qs.progress.quests.q_chips_warmup?.steps));
check('мусорный id задания отброшен', !('bad id!' in qs.progress.quests));
check('неизвестный статус отброшен', !('q_mimi_film' in qs.progress.quests));
check('строка вместо задания отброшена', !('q_van_proof' in qs.progress.quests));

// 4b. доступность: только три ступени текста и явный флаг движения
store.clear();
save.clearSave();
store.setItem(KEY, JSON.stringify({
  version: 1,
  settings: { textScale: 3.7, reduceMotion: 'yes' },
  progress: { chapter: 0 },
}));
const a11y = save.loadSave()!;
check('мусорный масштаб текста → 1', a11y.settings.textScale === 1, String(a11y.settings.textScale));
check('строка вместо флага движения → false', a11y.settings.reduceMotion === false);
store.clear();
save.clearSave();
store.setItem(KEY, JSON.stringify({
  version: 1,
  settings: { textScale: 1.45, reduceMotion: true },
  progress: { chapter: 0 },
}));
const a11yOk = save.loadSave()!;
check('допустимый масштаб текста сохраняется', a11yOk.settings.textScale === 1.45, String(a11yOk.settings.textScale));
check('включённое «меньше движения» сохраняется', a11yOk.settings.reduceMotion === true);

// 5. ограничение числа фото
store.clear();
save.clearSave();
const many = save.freshSave();
for (let i = 0; i < 40; i++) {
  many.progress.photos.push({ id: `p${i}`, url: `data:image/${i}`, score: 1, subject: 's', chapter: 1 });
}
save.writeSave(many);
check('фото ограничены 12 штуками', many.progress.photos.length === 12, String(many.progress.photos.length));
check('оставлены последние', many.progress.photos[11]?.id === 'p39');

// 6. переполнение хранилища
store.clear();
save.clearSave();
store.limit = 400;
const heavy = save.freshSave();
for (let i = 0; i < 12; i++) {
  heavy.progress.photos.push({ id: `h${i}`, url: 'data:' + 'x'.repeat(200), score: 1, subject: 's', chapter: 1 });
}
let threw = false;
try { save.writeSave(heavy); } catch { threw = true; }
check('переполнение хранилища не бросает исключение', !threw);
check('после переполнения осталось 4 фото', heavy.progress.photos.length === 4, String(heavy.progress.photos.length));
store.limit = Infinity;

// 7. очистка
save.clearSave();
check('clearSave удаляет ключ', store.getItem(KEY) === null);

console.log('');
if (failed) {
  console.error(`✗ ${failed} проверок сохранения провалено`);
  process.exit(1);
}
console.log(`✓ сохранения: ${ok} проверок пройдено (старый формат, мусор, зажимы, переполнение)`);
void (null as unknown as SaveData);
