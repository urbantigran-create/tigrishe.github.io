import type { CharacterOptions } from './character';

/**
 * Canon looks from the «Rebound of the Heart» cast art (octo_pie_ & pokuyaki).
 * Every value maps to a piece of the procedural model.
 *
 * Kai is the pale photographer with blond-into-brown hair, a plaster on his
 * cheek and a white tee; Chips is the tall, dark-skinned ball player
 * with freckles, locs and headphones round his neck; Van is the blond in the
 * black cap and orange plaid; Dawn is the newspaper president with the afro,
 * round glasses and yellow knit; Mimi is pink-haired with green eyes; Noah is
 * the class president with headphones on his head.
 */
export const CHAR_LOOKS: Record<string, CharacterOptions> = {
  // Kai Han — по официальной карточке персонажа (арт @octo__pie):
  // пепельно-белёсые волосы с торчащей прядью, серо-голубые глаза, серое худи
  // под тёмно-синим пиджаком, чёрные карго, белые кроссовки, камера на шее.
  kai: {
    // цвет волос снят пипеткой с карточки: тёплый блонд сверху, карамельные
    // кончики в тени. Прежний '#e6dcc4' уходил в белёсо-кремовый и на рендере
    // читался сединой, а не блондом.
    skin: '#f0d3ba', hair: '#d9c9a8', hairStyle: 'shaggy', top: '#8e9ab8', bottom: '#20222a', shoes: '#f4f5f7',
    accent: '#2e3448', collar: '#333a52', outfit: 'cardigan', sleeve: 'long', pants: true, bareLegs: false, pantsLoose: 0.17, topLoose: 0.02,
    hairShade: '#9d8462', hairHighlight: '#f0e7d0', ahoge: true, hood: true, print: undefined,
    socks: '#f3f4f6', sole: '#d8d8d2', bandaid: true, accessory: 'camera', earrings: '#1b1b20',
    freckles: true, blush: '#ef9f8e',
    eye: '#aabfd4', eyeDark: '#3f5266', lash: '#4a4152', height: 1.70,
  },
  // Chips Jackson — brown locs, freckles, headphones round the neck, olive jacket.
  chips: {
    skin: '#9a6849', hair: '#4a332a', hairShade: '#33221b', hairHighlight: '#6b4a38',
    hairStyle: 'long', top: '#f4f0e6', bottom: '#22232a', shoes: '#f1eee4', sole: '#d6d0c2',
    freckles: true,
    accent: '#8c9a5c', outfit: 'jacket', sleeve: 'long', pants: true, pantsLoose: 0.16, topLoose: 0.05, boots: false,
    headphones: 'neck', eye: '#d3a34a', eyeDark: '#6d4d18', lash: '#2b2018',
    mouth: '#7e3f4c', blush: '#e08a86', headband: '#2f8f97', earrings: '#e8c15a',
    height: 1.80, build: 1.05,
  },
  // Mimi Rose — по листам персонажа: розовые волнистые волосы с длинными
  // прядями у лица, крупный бант на голове, розовая лента на воротнике белой
  // блузы, розовая малиновая радужка.
  mimi: {
    skin: '#f6d4b4', hair: '#f7c3d6', hairShade: '#e08fb0', hairHighlight: '#ffdce9',
    // на листах персонажа волосы длинные — до лопаток, с прядями у лица,
    hairStyle: 'long', top: '#fdfbf5', bottom: '#e2628f', accent: '#fdfbf5', topLoose: 0.15,
    shoes: '#c08a58', sole: '#f4e6d0', outfit: 'blouse', sleeve: 'long', skirt: true, bareLegs: true,
    socks: '#fdfbf6', sockStripe: '#f0b9cc', collar: '#fdfbf5', ribbon: '#e04a86', bow: '#f2a0bf',
    headBow: '#e6427f', bag: '#f3e8d6', eye: '#e0608c', eyeDark: '#8d2b50', lash: '#7a4257', height: 1.57,
  },
  // Van Morozov — blond, black cap, orange plaid overshirt, red sneakers.
  van: {
    skin: '#f0cfae', hair: '#e8d9b4', hairShade: '#c6b183', hairHighlight: '#f8eed4',
    hairStyle: 'spiky', top: '#231f26', bottom: '#4a4038', shoes: '#d94a3d', sole: '#f4efe6',
    accent: '#df7f3f', outfit: 'tee', sleeve: 'long', plaid: true, pants: true, pantsLoose: 0.13, topLoose: 0.05,
    cap: '#232028', capBrim: '#181720', eye: '#8fb4d6', eyeDark: '#32536f', lash: '#6b5b45',
    height: 1.82, build: 1.04,
  },
  // Noah Collins — silver hair, headphones, red smiley tee, grey shorts.
  noah: {
    // По страницам комикса: тёмная кожа, очень объёмные тёмно-каштановые
    // кудри, бирюзовая повязка на лбу, круглые очки, веснушки на скулах,
    // оливковая рубашка поверх белой, тёмные шорты и красные кроссовки.
    // Прежняя запись (белые волосы, красная футболка) — не Ной, а другой
    // герой; из-за неё персонаж и не читался как себя.
    skin: '#8b5a40', hair: '#2e2018', hairShade: '#1d130e', hairHighlight: '#4a3325',
    hairStyle: 'long', top: '#6b7245', accent: '#f2efe6', bottom: '#2b2b33', shoes: '#cc3b3b',
    sole: '#f4efe6', outfit: 'tee', sleeve: 'short', shorts: true, bareLegs: true, topLoose: 0.07,
    socks: '#f4f1ea', collar: '#f7f4ee', glasses: true, freckles: true, headband: '#2f8f97',
    bracelets: '#2fa8a0', lash: '#2b2118', mouth: '#8a4a52', blush: '#d98a6a',
    eye: '#9ec9e0', eyeDark: '#39607a', height: 1.73,
  },
  // Dawn Miller — afro, round glasses, yellow knit over a white shirt, jeans.
  dawn: {
    skin: '#8b5a40', hair: '#2a2129', hairShade: '#3d3038', hairHighlight: '#4d3d47',
    hairStyle: 'wavy', top: '#fbf7ee', bottom: '#4d5f7a', shoes: '#f2f2f0', sole: '#dcdcd6',
    accent: '#f0cf5e', outfit: 'cardigan', sleeve: 'long', pants: true, bareLegs: false,
    glasses: true, collar: '#fbf7ee', lash: '#1d1620', mouth: '#8d4459', blush: '#d97a72',
    eye: '#b07c40', eyeDark: '#5c3a1d', height: 1.63, build: 1.02,
  },

  // ── family & townsfolk ────────────────────────────────────────────────
  // Bon Jackson — Chips' little sister: candy in hand, two puffs, big grin.
  bon: {
    skin: '#9a6849', hair: '#3b2820', hairShade: '#2a1c16', hairHighlight: '#5b4030',
    hairStyle: 'bob', top: '#f0a6c4', bottom: '#4a5b8a', shoes: '#f4f4f2', sole: '#dfe3ea',
    accent: '#f0a6c4', outfit: 'tee', sleeve: 'short', shorts: true, bareLegs: true,
    socks: '#fdfbf6', freckles: true, eye: '#c8a13c', eyeDark: '#6d4d18', lash: '#2b2018',
    height: 1.24, build: 0.92, proportions: 0.93, drink: '#f2c94c', accessory: 'none',
  },
  // Kali Jackson — the older sister: tall, long locs, varsity hoodie.
  kali: {
    skin: '#8d5f45', hair: '#33231c', hairShade: '#241812', hairHighlight: '#4e3628',
    hairStyle: 'long', top: '#2f3b52', bottom: '#2a2f3a', shoes: '#f2f2ee', sole: '#d8d8d0',
    accent: '#3c4a66', outfit: 'hoodie', sleeve: 'long', pants: true, bareLegs: false,
    eye: '#c8a13c', eyeDark: '#6d4d18', lash: '#241a14', freckles: true,
    height: 1.70, build: 1.02,
  },
  // Ms. Jackson — Chips' mum: bun, cardigan, warm and tired.
  msjackson: {
    skin: '#8a5b41', hair: '#2e211b', hairShade: '#221812', hairHighlight: '#4a3327',
    hairStyle: 'ponytail', top: '#efe6d6', bottom: '#3f4a5c', shoes: '#6b5340', sole: '#e6ddcf',
    accent: '#c58a4a', outfit: 'cardigan', sleeve: 'long', pants: true, bareLegs: false,
    eye: '#8c6236', eyeDark: '#4b2e17', lash: '#241811', mouth: '#8d4459',
    height: 1.66, build: 1.03, proportions: 1.04,
  },
  // Maki — Kai's guardian: short ash hair, apron over a sweater, kind eyes.
  maki: {
    skin: '#f0d2b6', hair: '#6b5a52', hairShade: '#4e413b', hairHighlight: '#8d7b71',
    hairStyle: 'bob', top: '#e8e2d6', bottom: '#4a4a54', shoes: '#4a4038', sole: '#ded6c8',
    accent: '#9fb4a0', outfit: 'cardigan', sleeve: 'long', pants: true, bareLegs: false,
    eye: '#6a8fa8', eyeDark: '#33505f', lash: '#4a4038', collar: '#fbf7ee',
    apron: '#5f6f66', height: 1.63, build: 1.0, proportions: 1.03,
  },
  // Coach Ito — PE teacher, whistle round the neck, tracksuit.
  coach: {
    skin: '#e0b48c', hair: '#2b2b33', hairShade: '#1e1e24', hairHighlight: '#45454f',
    hairStyle: 'short', top: '#2f6b70', bottom: '#2f6b70', shoes: '#f2f2ee', sole: '#d8d8d0',
    accent: '#f2e2a8', outfit: 'tee', sleeve: 'long', pants: true, bareLegs: false,
    eye: '#5b5b66', eyeDark: '#2a2a33', lash: '#222', height: 1.78, build: 1.06, proportions: 1.02,
    whistle: true,
  },
  // background students — same pipeline, different palettes
  studentA: {
    skin: '#f3d6bd', hair: '#4a3a35', hairShade: '#332622', hairHighlight: '#6b554c',
    hairStyle: 'short', top: '#dfe6f0', bottom: '#3a4152', shoes: '#f2f2ee', sole: '#dcdcd4',
    accent: '#dfe6f0', outfit: 'sailor', sleeve: 'long', pants: true, bareLegs: false,
    eye: '#7a9bb5', eyeDark: '#33505f', height: 1.68,
  },
  studentB: {
    skin: '#c58f66', hair: '#231a15', hairShade: '#171110', hairHighlight: '#3b2a22',
    hairStyle: 'bob', top: '#f2e4ea', bottom: '#4a4458', shoes: '#2f2f35', sole: '#e8e4da',
    accent: '#f2e4ea', outfit: 'blouse', sleeve: 'short', skirt: true, bareLegs: true, socks: '#fdfbf6',
    eye: '#8f6f43', eyeDark: '#4a3320', height: 1.58,
  },
  studentC: {
    skin: '#eed3b4', hair: '#7a5a3a', hairShade: '#5b4029', hairHighlight: '#9c7850',
    hairStyle: 'wavy', top: '#c9d8c4', bottom: '#43506b', shoes: '#f2f0e8', sole: '#dcd8cc',
    accent: '#c9d8c4', outfit: 'tee', sleeve: 'short', pants: true, bareLegs: false,
    eye: '#6f9e7a', eyeDark: '#31543c', height: 1.71,
  },
};
