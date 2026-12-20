import type { LString } from '../core/i18n';
import type { Emotion } from '../entities/character';

export type SpeakerId =
  | 'kai' | 'chips' | 'mimi' | 'van' | 'dawn' | 'noah' | 'narr'
  | 'bon' | 'kali' | 'msjackson' | 'maki' | 'coach';

export interface SpeakerInfo {
  name: LString;
  short: LString;
  plate: string;
  pitch: number;
  rate: number;
  color: string;
}

export const SPEAKERS: Record<SpeakerId, SpeakerInfo> = {
  kai: { name: { ru: 'Кай Хан', en: 'Kai Han' }, short: { ru: 'Кай', en: 'Kai' }, plate: 'kai', pitch: 0.95, rate: 0.97, color: '#8ecbff' },
  chips: { name: { ru: 'Чипс Джексон', en: 'Chips Jackson' }, short: { ru: 'Чипс', en: 'Chips' }, plate: 'chips', pitch: 0.78, rate: 0.92, color: '#ffd98a' },
  mimi: { name: { ru: 'Мими Роуз', en: 'Mimi Rose' }, short: { ru: 'Мими', en: 'Mimi' }, plate: 'mimi', pitch: 1.18, rate: 1.06, color: '#ffb3c8' },
  van: { name: { ru: 'Ван Морозов', en: 'Van Morozov' }, short: { ru: 'Ван', en: 'Van' }, plate: 'van', pitch: 0.72, rate: 0.94, color: '#b9c6da' },
  dawn: { name: { ru: 'Дон Миллер', en: 'Dawn Miller' }, short: { ru: 'Дон', en: 'Dawn' }, plate: 'mimi', pitch: 1.1, rate: 1.0, color: '#ffcfe0' },
  noah: { name: { ru: 'Ноа Коллинс', en: 'Noah Collins' }, short: { ru: 'Ноа', en: 'Noah' }, plate: 'van', pitch: 0.86, rate: 1.02, color: '#c7d5e8' },
  narr: { name: { ru: '', en: '' }, short: { ru: '', en: '' }, plate: 'narr', pitch: 0.92, rate: 0.9, color: '#cfe0f5' },
  bon: { name: { ru: 'Бон Джексон', en: 'Bon Jackson' }, short: { ru: 'Бон', en: 'Bon' }, plate: 'bon', pitch: 1.45, rate: 1.12, color: '#ffc4d8' },
  kali: { name: { ru: 'Кали Джексон', en: 'Kali Jackson' }, short: { ru: 'Кали', en: 'Kali' }, plate: 'kali', pitch: 1.02, rate: 1.0, color: '#c8a13c' },
  msjackson: { name: { ru: 'Миссис Джексон', en: 'Ms. Jackson' }, short: { ru: 'Миссис Джексон', en: 'Ms. Jackson' }, plate: 'msjackson', pitch: 1.02, rate: 0.94, color: '#e0b48c' },
  maki: { name: { ru: 'Маки', en: 'Maki' }, short: { ru: 'Маки', en: 'Maki' }, plate: 'maki', pitch: 1.08, rate: 0.96, color: '#a8c8dc' },
  coach: { name: { ru: 'Тренер Ито', en: 'Coach Ito' }, short: { ru: 'Тренер', en: 'Coach' }, plate: 'coach', pitch: 0.7, rate: 1.02, color: '#8fd3a0' },
};

export interface DLine {
  who: SpeakerId;
  text: LString;
  emo?: Emotion;
  vo?: string;
}

export interface DChoice {
  text: LString;
  next?: string | null;
  chips?: number;
  mimi?: number;
  flag?: string;
  note?: string;
  toast?: LString;
}

export interface DNode {
  id: string;
  lines: DLine[];
  choices?: DChoice[];
  next?: string | null;
}

export interface ChapterMeta {
  index: number;
  title: LString;
  subtitle: LString;
  mood: 'day' | 'sunset';
}

export const CHAPTERS: ChapterMeta[] = [
  {
    index: 0,
    title: { ru: 'Первый кадр', en: 'First frame' },
    subtitle: { ru: 'Утро. Двор. Камера в рюкзаке и ни одной идеи.', en: 'Morning. The courtyard. A camera in the bag and not a single idea.' },
    mood: 'day',
  },
  {
    index: 1,
    title: { ru: 'Отскок', en: 'Rebound' },
    subtitle: { ru: 'Иногда, чтобы двигаться дальше, нужно поймать мяч после промаха.', en: 'Sometimes, to move on, you have to catch the ball after a miss.' },
    mood: 'day',
  },
  {
    index: 2,
    title: { ru: 'После уроков', en: 'After class' },
    subtitle: { ru: 'Закат, крыша и разговор, который ты откладывал три недели.', en: 'Sunset, the rooftop, and the conversation you postponed for three weeks.' },
    mood: 'sunset',
  },
  {
    index: 3,
    title: { ru: 'Восемь кадров', en: 'Eight frames' },
    subtitle: { ru: 'Утро выставки. Один большой кадр в центре — и его выбираешь ты.', en: 'The morning of the exhibition. One big frame in the middle — and you choose it.' },
    mood: 'day',
  },
];

/** Финальный экран после последней главы: у каждой свой текст. */
export const EPILOGUES: LString[] = [
  { ru: 'Дверь открывается. Школа входит и разглядывает себя.', en: 'The door opens. The school walks in and looks at itself.' },
  { ru: 'Восемь кадров. Восемь способов не отвернуться.', en: 'Eight frames. Eight ways of not looking away.' },
  { ru: 'Закат догорел. Разговор остался.', en: 'The sunset burned out. The conversation stayed.' },
  { ru: 'На стенде восемь кадров. На самом большом — Чипс у парапета, за секунду до того, как он повернулся.', en: 'Eight photos on the stand. The biggest one: Chips by the parapet, a second before he turned around.' },
];

export interface NoteDef {
  id: string;
  title: LString;
  text: LString;
  where: { x: number; z: number; y?: number; area: 'yard' | 'hall' | 'studio' | 'roof' };
}

export const NOTES: NoteDef[] = [
  {
    id: 'n1',
    title: { ru: 'Записка на доске объявлений', en: 'Note on the notice board' },
    text: {
      ru: '«Весенний фестиваль. Нужен фотограф. Если умеешь видеть свет — комната 204». Подпись: Мими.',
      en: '“Spring festival. Photographer wanted. If you can see the light — room 204.” Signed: Mimi.',
    },
    where: { x: -6.2, z: -27.4, area: 'yard' },
  },
  {
    id: 'n2',
    title: { ru: 'Кадр, который не получился', en: 'The shot that did not work' },
    text: {
      ru: 'Снимок размытый, но в углу видно, как Чипс смеётся. Я оставил его в рюкзаке. Не выбросил.',
      en: 'The photo is blurry, but in the corner Chips is laughing. I kept it in my bag. I did not throw it away.',
    },
    where: { x: 4.6, z: 15.4, area: 'yard' },
  },
  {
    id: 'n3',
    title: { ru: 'Расписание тренировок', en: 'Practice schedule' },
    text: {
      ru: 'Пн/Ср/Пт — 16:00, площадка. «Кто приходит — тот и играет» — приписано от руки.',
      en: 'Mon/Wed/Fri — 4 PM, the court. “Whoever shows up, plays” — handwritten at the bottom.',
    },
    where: { x: -92.6, z: -31.4, area: 'hall' },
  },
  {
    id: 'n4',
    title: { ru: 'Обратная сторона постера', en: 'The back of a poster' },
    text: {
      ru: '«Свет — это не то, что ты снимаешь. Это то, что ты выбираешь». Почерк Мими. Наверное, она не знала, что я прочту.',
      en: '“Light is not what you shoot. It is what you choose.” Mimi’s handwriting. She probably didn’t know I’d read it.',
    },
    where: { x: -203.2, z: -38.6, area: 'studio' },
  },
  {
    id: 'n5',
    title: { ru: 'Снимок с крыши', en: 'A photo from the roof' },
    text: {
      ru: 'Город внизу выглядит как схема. Если долго смотреть, становится не так страшно ошибаться.',
      en: 'The city below looks like a diagram. If you look long enough, making mistakes stops being so scary.',
    },
    where: { x: 125.4, z: -5.4, area: 'roof' },
  },
  {
    id: 'n6',
    title: { ru: 'Черновик письма', en: 'A draft of a letter' },
    text: {
      ru: '«Чипс, я снял тебя на закате. Я не знаю, показать ли тебе. Пока оставлю здесь».',
      en: '“Chips, I photographed you at sunset. I don’t know whether to show you. I’ll leave it here for now.”',
    },
    where: { x: 118.2, z: -7.2, area: 'roof' },
  },
];

export interface AchievementDef {
  id: string;
  title: LString;
  desc: LString;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first_photo', title: { ru: 'Первый кадр', en: 'First frame' }, desc: { ru: 'Сделай свой первый снимок в фоторежиме.', en: 'Take your first photo in camera mode.' } },
  { id: 'gallery_8', title: { ru: 'Восемь мгновений', en: 'Eight moments' }, desc: { ru: 'Собери 8 снимков в галерее.', en: 'Collect 8 photos in the gallery.' } },
  { id: 'perfect_shot', title: { ru: 'Идеальный кадр', en: 'Perfect shot' }, desc: { ru: 'Сними кадр с оценкой 90 и выше.', en: 'Take a photo rated 90 or higher.' } },
  { id: 'hoop_3', title: { ru: 'Три из трёх', en: 'Three for three' }, desc: { ru: 'Забрось три мяча подряд.', en: 'Make three shots in a row.' } },
  { id: 'train_s', title: { ru: 'Идеальный ритм', en: 'Perfect rhythm' }, desc: { ru: 'Пройди тренировку у щита на оценку S.', en: 'Finish a training drill with grade S.' } },
  { id: 'rebound_master', title: { ru: 'Хозяин отскока', en: 'Rebound master' }, desc: { ru: 'Поймай 5 подборов.', en: 'Catch 5 rebounds.' } },
  { id: 'beat_van', title: { ru: 'Не в этот раз, Ван', en: 'Not today, Van' }, desc: { ru: 'Обыграй Вана на площадке.', en: 'Beat Van on the court.' } },
  { id: 'chips_bond', title: { ru: 'Ближе', en: 'Closer' }, desc: { ru: 'Доверие Чипса достигло 70.', en: 'Chips’ trust reached 70.' } },
  { id: 'all_notes', title: { ru: 'Внимательный', en: 'Observant' }, desc: { ru: 'Найди все шесть заметок.', en: 'Find all six notes.' } },
  { id: 'the_end', title: { ru: 'Рикошет сердца', en: 'Rebound of the heart' }, desc: { ru: 'Пройди все четыре главы.', en: 'Finish all four chapters.' } },
  { id: 'van_shot', title: { ru: 'В воздухе', en: 'In the air' }, desc: { ru: 'Сними Вана в движении — 70 баллов и выше.', en: 'Shoot Van in motion at 70 or better.' } },
  { id: 'quest_first', title: { ru: 'Не только смотреть', en: 'More than watching' }, desc: { ru: 'Выполни первое побочное задание.', en: 'Complete your first side quest.' } },
  { id: 'quest_all', title: { ru: 'Свой человек', en: 'One of them' }, desc: { ru: 'Выполни все пять побочных заданий.', en: 'Complete all five side quests.' } },
  { id: 'exhibition', title: { ru: 'На стенде', en: 'On the wall' }, desc: { ru: 'Доведи выставку до открытия.', en: 'Get the exhibition to opening night.' } },
];

export const PEOPLE: { id: string; name: LString; role: LString; desc: LString }[] = [
  {
    id: 'kai', name: { ru: 'Кай Хан', en: 'Kai Han' }, role: { ru: 'Ты. Фотограф.', en: 'You. Photographer.' },
    desc: {
      ru: 'Первокурсник, который снимает лучше, чем говорит. Три недели не открывал камеру. Умеет замечать свет — и пропускать собственную жизнь.',
      en: 'A first-year who shoots better than he speaks. Hasn’t opened his camera in three weeks. He notices the light — and misses his own life.',
    },
  },
  {
    id: 'chips', name: { ru: 'Чипс Джексон', en: 'Chips Jackson' }, role: { ru: 'Баскетбол. Длинные волосы.', en: 'Basketball. Long hair.' },
    desc: {
      ru: 'Звезда школьной команды. Шутит так, что не обидно, и смотрит так, будто правда слушает. Никогда не спрашивает «как дела» из вежливости.',
      en: 'The school team’s star. Teases without the sting, looks at you like he is actually listening. Never asks “how are you” just to be polite.',
    },
  },
  {
    id: 'mimi', name: { ru: 'Мими Роуз', en: 'Mimi Rose' }, role: { ru: 'Фотоклуб, кабинет 204.', en: 'Photo club, room 204.' },
    desc: {
      ru: 'Президент фотоклуба. Громкая, быстрая, уверенная настолько, что за неё хватаешься как за поручень. Знает про плёнку больше, чем твой телефон.',
      en: 'Photo club president. Loud, fast, and confident enough to hold on to like a handrail. Knows more about film than your phone does.',
    },
  },
  {
    id: 'van', name: { ru: 'Ван Морозов', en: 'Van Morozov' }, role: { ru: 'Соперник. Капитан.', en: 'Rival. Captain.' },
    desc: {
      ru: 'Капитан команды и главный спорщик школы. Считает, что мир должен быть честным и предсказуемым. Ошибается в обе стороны.',
      en: 'Team captain and the school’s main arguer. Believes the world should be fair and predictable. Wrong on both counts.',
    },
  },
  {
    id: 'dawn', name: { ru: 'Дон Миллер', en: 'Dawn Miller' }, role: { ru: 'Подруга Мими.', en: 'Mimi’s friend.' },
    desc: {
      ru: 'Видит всё и комментирует раньше, чем ты успеваешь ответить. Тот человек, который говорит «а я же говорила» нежно.',
      en: 'Sees everything and comments before you can answer. The kind of person who says “told you so” warmly.',
    },
  },
  {
    id: 'noah', name: { ru: 'Ноа Коллинс', en: 'Noah Collins' }, role: { ru: 'Второй номер команды.', en: 'Team’s number two.' },
    desc: {
      ru: 'Держит команду вместе, пока Ван держит счёт. Половина шуток Чипса — его.',
      en: 'Keeps the team together while Van keeps score. Half of Chips’ jokes are his.',
    },
  },
];
