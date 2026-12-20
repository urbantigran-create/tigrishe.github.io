/**
 * Аудит словарей: ключи ru/en, пропуски, дубли, «пустые» строки и ключи,
 * которые никто не использует, а также ключи, которые код просит, а словарь
 * не знает (типичный источник «ui.some_key» в интерфейсе).
 *
 *   npx tsx scripts/i18n-audit.ts
 *   npx tsx scripts/i18n-audit.ts --json
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const json = process.argv.includes('--json');

/** Достаём ключи прямо из исходника: словари — обычные литералы `Record<string,string>`. */
function dictFrom(src: string, name: 'ru' | 'en'): Record<string, string> {
  const start = src.indexOf(`const ${name}: Dict = {`);
  if (start < 0) throw new Error(`словарь ${name} не найден`);
  const open = src.indexOf('{', start);
  let depth = 0;
  let end = open;
  for (let i = open; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') {
      depth--;
      if (depth === 0) { end = i; break; }
    }
  }
  const body = src.slice(open, end + 1);
  const out: Record<string, string> = {};
  // ключ: 'значение' — с экранированием внутри значения
  const re = /'([\w.]+)'\s*:\s*'((?:[^'\\]|\\.)*)'/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body))) out[m[1]] = m[2].replace(/\\'/g, "'");
  return out;
}

const i18nSrc = fs.readFileSync(path.join(root, 'src/core/i18n.ts'), 'utf8');
const ru = dictFrom(i18nSrc, 'ru');
const en = dictFrom(i18nSrc, 'en');

const ruKeys = Object.keys(ru);
const enKeys = Object.keys(en);
const missingEn = ruKeys.filter((k) => !(k in en));
const missingRu = enKeys.filter((k) => !(k in ru));
const empty = [...new Set([...ruKeys, ...enKeys])].filter((k) => !ru[k]?.trim() || !en[k]?.trim());

// ключи, которые встречаются в коде (t('...')) и их нет в словаре
const files: string[] = [];
(function walk(dir: string) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (p.endsWith('.ts')) files.push(p);
  }
})(path.join(root, 'src'));

const used = new Set<string>();
const usedRe = /\bt\(\s*'([\w.]+)'/g;
const usedRe2 = /'(ui|dlg|obj|toast)\.[\w.]+'/g;
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  let m: RegExpExecArray | null;
  while ((m = usedRe.exec(src))) used.add(m[1]);
  while ((m = usedRe2.exec(src))) used.add(m[0].slice(1, -1));
}
const unknown = [...used].filter((k) => !(k in ru) && !(k in en)).sort();
const unused = ruKeys.filter((k) => !used.has(k)).sort();

// одинаковые значения в ru — возможная копипаста
const dupes = new Map<string, string[]>();
for (const k of ruKeys) {
  const v = ru[k];
  if (!v || v.length < 3) continue;
  const arr = dupes.get(v) ?? [];
  arr.push(k);
  dupes.set(v, arr);
}
const dupGroups = [...dupes.entries()].filter(([, ks]) => ks.length > 1);

const report = {
  ru: ruKeys.length,
  en: enKeys.length,
  missingEn,
  missingRu,
  empty,
  unknown,
  unused,
  dupGroups: dupGroups.map(([v, ks]) => ({ value: v, keys: ks })),
};

if (json) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`ru: ${report.ru} ключей · en: ${report.en}`);
  console.log(`нет в en (${missingEn.length}): ${missingEn.slice(0, 20).join(', ') || '—'}`);
  console.log(`нет в ru (${missingRu.length}): ${missingRu.slice(0, 20).join(', ') || '—'}`);
  console.log(`пустые (${empty.length}): ${empty.join(', ') || '—'}`);
  console.log(`код просит, словарь не знает (${unknown.length}): ${unknown.join(', ') || '—'}`);
  console.log(`в словаре есть, код не зовёт (${unused.length}): ${unused.slice(0, 25).join(', ')}${unused.length > 25 ? '…' : ''}`);
  console.log(`одинаковые значения (${dupGroups.length}):`);
  for (const [v, ks] of dupGroups.slice(0, 8)) console.log(`  «${v}» → ${ks.join(', ')}`);
}
