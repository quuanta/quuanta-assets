// People in the background: passers-by, friends talking, shoppers, somebody on the phone. Everyone looks different and is always busy.
import { rnd } from './core';
import type { Acting, Held, Pattern, Person, Top, Wear } from './paper';

export type Busy = 'walk' | 'chat' | 'phone' | 'carry' | 'look' | 'wave';
const pick = <T,>(L: readonly T[], q: number) => L[Math.min(L.length - 1, Math.floor(q * L.length))];
const TOPS_M: Top[] = ['tee', 'polo', 'shirt', 'hoodie', 'jacket', 'sweater', 'denim', 'bomber', 'dashiki', 'jersey', 'blazer', 'overalls'], TOPS_W: Top[] = ['tee', 'blouse', 'dress', 'cardigan', 'shirt', 'sweater', 'denim', 'dress', 'apron', 'hoodie'];
const CLOTH = ['#C8553D', '#E9B44C', '#3C7A6B', '#4F6D9A', '#8C4F7C', '#D98A5B', '#6A8F4E', '#B8B0A0', '#2F4858', '#A23E48', '#E6D3B3', '#5D5A88', '#CF7A9B', '#4AA3A2'], LOW = ['#2E3A4E', '#5A4A3C', '#3E4A3A', '#6A6458', '#24303A', '#7A5A44'], PRINTS: Pattern[] = ['stripes', 'checks', 'plaid', 'dots', 'kitenge', 'floral', 'zigzag', 'bands'], SKINS = ['#8A5636', '#C68642', '#E0AC82', '#5E3824', '#F0C8A0', '#A87048'], INKS = ['#1E1714', '#1E1714', '#2B1F1B', '#4A3324', '#7A7470'];

/** Person number i of a crowd. Most take after the people of the story, some come from elsewhere. */
export const stranger = (i: number, kin: string[] = [], child = false): Person => {
  const q = (n: number) => rnd(i * 31.7 + n * 7.13 + 2), her = q(0) < 0.5, skin = kin.length && q(1) < 0.8 ? pick(kin, q(2)) : pick(SKINS, q(2)), top = pick(her ? TOPS_W : TOPS_M, q(3)), covered = q(4) < 0.32, wear: Wear[] = q(5) < 0.22 ? ['backpack'] : q(5) < 0.42 ? ['satchel'] : q(5) < 0.55 && her ? ['beads'] : q(5) < 0.62 ? ['scarf'] : [];
  return { sounds: her ? 'woman' : 'man', height: child ? 1.05 + q(6) * 0.3 : (her ? 1.55 : 1.66) + q(6) * 0.2, build: 0.4 + q(7) * 1.3, skin, face: { wide: 0.92 + q(8) * 0.16, long: 0.93 + q(9) * 0.16, jaw: 0.84 + q(10) * 0.2, brows: 0.8 + q(11) * 0.5, lines: q(12) > 0.86 },
    hair: { style: her ? pick(['braids', 'bun', 'long', 'curly', 'scarf', 'cloud', 'locs'] as const, q(13)) : pick(['short', 'fade', 'afro', 'bald', 'locs', 'swept', 'balding'] as const, q(13)), color: her && covered ? pick(CLOTH, q(14)) : pick(INKS, q(14)) }, ...(her ? { earrings: q(15) < 0.6, lashes: true } : { beard: child ? 'none' : pick(['none', 'none', 'stubble', 'short', 'moustache', 'goatee', 'full'] as const, q(15)) }), glasses: q(16) < 0.2 ? pick(['round', 'square', 'sun'] as const, q(17)) : 'none',
    ...(covered && !her ? { hat: pick(['cap', 'beanie', 'bucket', 'fedora', 'kufi', 'sunhat'] as const, q(18)), hatColor: pick(CLOTH, q(19)) } : {}), top, topColor: pick(CLOTH, q(20)), second: pick(CLOTH, q(21)), ...(q(22) < 0.4 && !['jersey', 'denim'].includes(top) ? { pattern: pick(PRINTS, q(23)), print: pick(CLOTH, q(24)) } : {}), bottom: her ? pick(['skirt', 'jeans', 'long', 'trousers'] as const, q(25)) : pick(['trousers', 'jeans', 'shorts', 'cargo'] as const, q(25)), bottomColor: pick(LOW, q(26)), shoes: pick(['#2A2220', '#F0ECE2', '#6A4A34', '#A23E48'], q(27)), shoeStyle: pick(['plain', 'sneakers', 'sandals', 'boots'] as const, q(28)), wear };
};
const CARRY: Held[] = ['bag', 'basket', 'parcel', 'sack', 'umbrella', 'bread'];
/** What that person looks like t seconds in. way is where they face or walk: 1 is right. */
export const busy = (kind: Busy, i: number, way: 1 | -1, t: number): Acting => {
  const turn = way > 0 ? 'right' : 'left', b = Math.floor((t + rnd(i + 0.5) * 3) / (0.55 + 0.35 * rnd(i + 3))), r = rnd(b * 3.3 + i), talk = Math.floor(t * 6 + i) % 2 ? 'a' as const : 'm' as const;
  if (kind === 'walk' || kind === 'carry') return { pose: kind === 'carry' ? 'hold' : 'walk', step: (Math.floor(t * 4 + i) % 2) as 0 | 1, turn, mouth: 'smile', ...(kind === 'carry' ? { hold: pick(CARRY, rnd(i + 9)) } : {}) };
  if (kind === 'phone') return b % 5 === 4 ? { pose: 'hold', hold: 'phone', turn: 'front', mouth: 'smile' } : { pose: 'read', hold: 'phone', turn: 'front', look: [0, 0.8], mouth: 'rest' };
  if (kind === 'chat') return (b + (way > 0 ? 0 : 1)) % 4 < 2 ? { pose: pick(['talk', 'shrug', 'point', 'hips'] as const, r), turn, mouth: talk } : { pose: pick(['stand', 'hips', 'think'] as const, r), turn, mouth: 'smile' };
  if (kind === 'wave') return { pose: b % 3 ? 'wave' : 'cheer', turn, mouth: 'grin' };
  return { pose: pick(['stand', 'think', 'hips'] as const, r), turn: r < 0.5 ? turn : 'front', look: [r - 0.5, 0], mouth: 'rest' };
};
