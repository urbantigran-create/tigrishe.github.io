/**
 * Аудит содержания: диалоги, главы, озвучка, тексты интерфейса.
 *
 * Проверяется то, что ломает игру не падением, а тишиной:
 *   • реплика говорит голосом, которого нет в SPEAKERS (актёр не пошевелится);
 *   • переход диалога ведёт в никуда (сцена обрывается);
 *   • сцена недостижима ни из одной главы (написана и забыта);
 *   • у реплики есть только один язык (в переключении останется пусто);
 *   • VO-файла нет (игра прочитает синтезом — но это слышно);
 *   • строка длиннее, чем влезает в плашку диалога;
 *   • типографика: двойные пробелы, пробел перед знаком, латиница внутри
 *     русских слов, непарные «ёлочки».
 *
 *   npx tsx scripts/content-audit.ts
 *   npx tsx scripts/content-audit.ts --strict   # предупреждения тоже валят прогон
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const strict = process.argv.includes('--strict');

const { DIALOGUE } = await import('../src/story/dialogue');
const { SPEAKERS } = await import('../src/story/types');
const { chapterCount } = await import('../src/story/chapters');

type Node = {
  id: string;
  lines: { who: string; text: { ru: string; en: string }; vo?: string; emo?: string }[];
  choices?: { text: { ru: string; en: string }; next?: string | null }[];
  next?: string | null;
};

const nodes = DIALOGUE as unknown as Record<string, Node>;
const ids = Object.keys(nodes);

const errors: string[] = [];
const warnings: string[] = [];

// ── 1. структура ───────────────────────────────────────────────────────────
const targets = new Set<string>();
for (const [id, node] of Object.entries(nodes)) {
  if (node.id !== id) errors.push(`узел ${id} объявлен под чужим id «${node.id}»`);
  if (!node.lines?.length && !node.choices?.length) errors.push(`узел ${id} пустой`);
  if (node.next) targets.add(node.next);
  for (const c of node.choices ?? []) if (c.next) targets.add(c.next);
}
for (const t of targets) if (!nodes[t]) errors.push(`переход в несуществующий узел «${t}»`);

// корни — всё, что вызывается из глав (dialog('id')) и не является чьим-то next
const chapterSrc = fs.readFileSync(path.join(root, 'src/story/chapters.ts'), 'utf8');
const called = new Set<string>();
// ambient-сцены зовутся динамически: dialog('amb_' + id) — считаем их корнями
for (const id of ids) if (id.startsWith('amb_')) called.add(id);
for (const m of chapterSrc.matchAll(/dialog\(\s*'([\w.]+)'/g)) called.add(m[1]);
for (const m of chapterSrc.matchAll(/next:\s*'([\w.]+)'/g)) called.add(m[1]);
const roots = [...called].filter((c) => nodes[c]);
for (const c of called) if (!nodes[c]) errors.push(`глава зовёт несуществующий диалог «${c}»`);

// достижимость
const reach = new Set<string>();
const queue = [...roots];
while (queue.length) {
  const id = queue.pop()!;
  if (reach.has(id) || !nodes[id]) continue;
  reach.add(id);
  const n = nodes[id];
  if (n.next) queue.push(n.next);
  for (const c of n.choices ?? []) if (c.next) queue.push(c.next);
}
const orphans = ids.filter((id) => !reach.has(id));

// ── 2. реплики ─────────────────────────────────────────────────────────────
const known = new Set(Object.keys(SPEAKERS));
const voIds: string[] = [];
const typography = (text: string, where: string) => {
  if (/ {2,}/.test(text)) warnings.push(`${where}: двойной пробел`);
  if (/\s[,.;:!?]/.test(text)) warnings.push(`${where}: пробел перед знаком препинания`);
  if (/(^|\s)[a-zA-Z]+(?=[а-яА-ЯёЁ])/.test(text) || /[а-яА-ЯёЁ][a-zA-Z]{2,}/.test(text)) {
    warnings.push(`${where}: латиница вплотную к кириллице`);
  }
  const open = (text.match(/«/g) ?? []).length;
  const close = (text.match(/»/g) ?? []).length;
  if (open !== close) warnings.push(`${where}: непарные «ёлочки»`);
};

const MAX_RU = 240;
const MAX_EN = 260;
let linesTotal = 0;
let choicesTotal = 0;
for (const [id, node] of Object.entries(nodes)) {
  for (const [i, line] of (node.lines ?? []).entries()) {
    linesTotal++;
    const where = `${id}#${i + 1}`;
    if (!known.has(line.who)) errors.push(`${where}: неизвестный говорящий «${line.who}»`);
    if (!line.text?.ru?.trim()) errors.push(`${where}: нет русского текста`);
    if (!line.text?.en?.trim()) errors.push(`${where}: нет английского текста`);
    if (line.vo) voIds.push(line.vo);
    if (line.text?.ru && line.text.ru.length > MAX_RU) {
      warnings.push(`${where}: ru ${line.text.ru.length} симв. — не влезет в плашку (${MAX_RU})`);
    }
    if (line.text?.en && line.text.en.length > MAX_EN) {
      warnings.push(`${where}: en ${line.text.en.length} симв. — не влезет в плашку (${MAX_EN})`);
    }
    typography(line.text?.ru ?? '', `${where} ru`);
    typography(line.text?.en ?? '', `${where} en`);
  }
  for (const [i, choice] of (node.choices ?? []).entries()) {
    choicesTotal++;
    if (!choice.text?.ru?.trim()) errors.push(`${id} выбор ${i + 1}: нет ru`);
    if (!choice.text?.en?.trim()) errors.push(`${id} выбор ${i + 1}: нет en`);
    if (choice.text?.ru && choice.text.ru.length > 120) warnings.push(`${id} выбор ${i + 1}: длинный ru (${choice.text.ru.length})`);
  }
}

// ── 3. озвучка ─────────────────────────────────────────────────────────────
const manifestPath = path.join(root, 'public/assets/vo/manifest.json');
/** наличие озвучки по языкам: { ru: Set, en: Set } */
let voHave: { ru: Set<string>; en: Set<string> } = { ru: new Set(), en: new Set() };
if (fs.existsSync(manifestPath)) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as Record<string, unknown>;
  for (const lang of ['ru', 'en'] as const) {
    const bucket = manifest[lang];
    if (Array.isArray(bucket)) bucket.forEach((k) => voHave[lang].add(String(k)));
    else if (bucket && typeof bucket === 'object') Object.keys(bucket).forEach((k) => voHave[lang].add(k));
  }
}
const voMissingRu = voIds.filter((v) => !voHave.ru.has(v));
const voMissingEn = voIds.filter((v) => !voHave.en.has(v));
const voDangling = [...voHave.ru].filter((v) => !voIds.includes(v));

// ── 4. итог ────────────────────────────────────────────────────────────────
console.log(`диалогов: ${ids.length} · реплик: ${linesTotal} · выборов: ${choicesTotal}`);
console.log(`глав: ${chapterCount()} · сцен, вызванных из глав: ${roots.length}`);
console.log(`достижимо сцен: ${reach.size}/${ids.length}${orphans.length ? ` · недостижимые: ${orphans.join(', ')}` : ''}`);
console.log(`озвучка ru: ${voIds.length - voMissingRu.length}/${voIds.length} · en: ${voIds.length - voMissingEn.length}/${voIds.length}`);
if (voMissingRu.length) console.log(`  нет ru: ${voMissingRu.slice(0, 8).join(', ')}${voMissingRu.length > 8 ? '…' : ''}`);
if (voDangling.length) console.log(`  файлы без реплики: ${voDangling.slice(0, 8).join(', ')}`);

if (errors.length) {
  console.log(`\nОШИБКИ (${errors.length}):`);
  for (const e of errors) console.log('  ✗ ' + e);
} else {
  console.log('\nструктура: ошибок нет');
}
if (warnings.length) {
  console.log(`\nпредупреждения (${warnings.length}):`);
  for (const w of warnings.slice(0, 25)) console.log('  ! ' + w);
  if (warnings.length > 25) console.log(`  … ещё ${warnings.length - 25}`);
}

if (errors.length || (strict && warnings.length)) process.exit(1);
