/**
 * Проверка расписания свободной прогулки.
 *
 * Расписание — данные, и ошибка в них не падает, а тихо портит сцену:
 * персонаж оказывается в другой зоне (или в стене) и «живой двор» становится
 * полтергейстом. Поэтому проверяем маршруты целиком, без игры.
 *
 *   npx tsx scripts/schedule-probe.ts
 */
import { FAR, SCHEDULES, STEP_SECONDS, canMove, nextSpot } from '../src/world/schedule';
import { SPEAKERS } from '../src/story/types';

let ok = 0;
let failed = 0;
const check = (name: string, pass: boolean, detail = '') => {
  if (pass) { ok++; console.log(`  ok   ${name}${detail ? ` (${detail})` : ''}`); }
  else { failed++; console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ''}`); }
};

const ids = Object.keys(SCHEDULES);
check('маршрутов не меньше пяти', ids.length >= 5, ids.join(', '));

for (const id of ids) {
  const route = SCHEDULES[id];
  check(`${id}: маршрут из 3+ точек`, route.length >= 3, String(route.length));
  check(`${id}: точки не повторяются`, new Set(route.map((s) => `${s.x},${s.z}`)).size === route.length);
  check(`${id}: все точки на земле`, route.every((s) => (s.y ?? 0) === 0));
  check(`${id}: координаты в пределах города`,
    route.every((s) => Math.abs(s.x) < 400 && Math.abs(s.z) < 400));
  check(`${id}: точка меняется через шаг`,
    (() => {
      for (let step = 0; step < 12; step++) {
        if (nextSpot(id, step) === nextSpot(id, step + 1)) return false;
      }
      return true;
    })());
}

check('неизвестный персонаж не двигается', nextSpot('nosuch', 3) === null);
check('отрицательный шаг не ломается', nextSpot('chips', -7) !== null);
check('ротация возвращается к началу',
  nextSpot('chips', 0) === nextSpot('chips', SCHEDULES.chips.length));

check('id расписания — реальные персонажи с репликами',
  ids.every((id) => id in SPEAKERS), ids.filter((id) => !(id in SPEAKERS)).join(',') || 'все известны');

check('близко — не двигаем', canMove(FAR - 1) === false);
check('далеко — двигаем', canMove(FAR + 1) === true);
check('шаг расписания не меньше 20 секунд', STEP_SECONDS >= 20, String(STEP_SECONDS));

console.log('');
if (failed) {
  console.error(`✗ ${failed} проверок расписания провалено`);
  process.exit(1);
}
console.log(`✓ расписание: ${ok} проверок (маршруты, ротация, дистанция)`);
