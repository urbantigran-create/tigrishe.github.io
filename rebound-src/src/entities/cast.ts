import type { CharacterOptions } from './character';

/**
 * Canon looks from the «Rebound of the Heart» cast sheet (octo_pie_ & pokuyaki).
 * Every value maps to a piece of the procedural model.
 */
export const CHAR_LOOKS: Record<string, CharacterOptions> = {
  // Kai Han — photographer. Silver-white hair, goggles pushed up, graphic tee.
  kai: {
    skin: '#f4d0a8', hair: '#eae4ee', hairShade: '#c3b8cb', hairHighlight: '#f6f2f8',
    hairStyle: 'short', top: '#f8f5ef', bottom: '#2f6b70', shoes: '#3f8fd4', sole: '#f4f7fa',
    accent: '#8fd3d6', outfit: 'tee', sleeve: 'short', shorts: true, bareLegs: true, print: 'hearts',
    goggles: true, fannyPack: '#3b3a47', socks: '#f6f3ec',
    eye: '#6fc6ea', eyeDark: '#27547d', height: 1.74, accessory: 'camera',
  },
  // Chips Jackson — headphones round the neck, olive jacket, black trousers.
  chips: {
    skin: '#7d4b34', hair: '#241f24', hairShade: '#3a3238', hairHighlight: '#4a4048',
    hairStyle: 'long', top: '#2b2b31', bottom: '#22232a', shoes: '#5d3a26', sole: '#e8dcc8',
    freckles: true,
    accent: '#8c9a5c', outfit: 'jacket', sleeve: 'long', pants: true, boots: true,
    headphones: 'neck', eye: '#c8a13c', eyeDark: '#6d4d18',
    height: 1.87, build: 1.05,
  },
  // Mimi Rose — pink bob, cream blouse, pink skirt, shopping bag.
  mimi: {
    skin: '#f9ddc2', hair: '#f4a6c2', hairShade: '#dd7ea8', hairHighlight: '#ffc4d8',
    hairStyle: 'bob', top: '#f8ecd6', bottom: '#f0a4bc', accent: '#f8ecd6',
    shoes: '#c08a58', sole: '#f4e6d0', outfit: 'blouse', sleeve: 'long', skirt: true, bareLegs: true,
    socks: '#fdfbf6', sockStripe: '#f0b9cc', collar: '#f8ecd6', ribbon: '#e35d7a', bow: '#fdfbf6',
    bag: '#f6eedb', eye: '#5fae86', eyeDark: '#2f6b4a', height: 1.6,
  },
  // Van Morozov — black cap, orange plaid overshirt, red sneakers.
  van: {
    skin: '#f0cfae', hair: '#e3b96a', hairShade: '#c99a45', hairHighlight: '#f2d18b',
    hairStyle: 'spiky', top: '#231f26', bottom: '#4a4038', shoes: '#d94a3d', sole: '#f4efe6',
    accent: '#df7f3f', outfit: 'tee', sleeve: 'long', plaid: true, pants: true,
    cap: '#232028', capBrim: '#181720', eye: '#6f9e7a', eyeDark: '#31543c',
    height: 1.88, build: 1.04,
  },
  // Noah Collins — silver hair, headphones, red smiley tee, grey shorts.
  noah: {
    skin: '#f1d3b4', hair: '#eef0f5', hairShade: '#c6cad8', hairHighlight: '#fbfcff',
    hairStyle: 'short', top: '#c8433f', accent: '#f2b3ae', bottom: '#6e6b74', shoes: '#cc3b3b',
    sole: '#f4efe6', outfit: 'tee', sleeve: 'short', shorts: true, bareLegs: true,
    socks: '#f4f1ea', print: 'smiley', headphones: 'head',
    eye: '#7fb7d8', eyeDark: '#2f5b78', height: 1.78,
  },
  // Dawn Miller — two afro puffs, glasses, yellow cardigan, long teal skirt.
  dawn: {
    skin: '#7b4b34', hair: '#2a2129', hairShade: '#3d3038', hairHighlight: '#4d3d47',
    hairStyle: 'wavy', top: '#f7f2e6', bottom: '#31606a', shoes: '#e8b93f', sole: '#f8f1dd',
    accent: '#f0d67a', outfit: 'cardigan', sleeve: 'long', skirt: true, bareLegs: true,
    glasses: true, drink: '#7fd6c9', collar: '#f7f2e6',
    eye: '#a97a3c', eyeDark: '#5c3a1d', height: 1.69, build: 1.02,
  },
};
