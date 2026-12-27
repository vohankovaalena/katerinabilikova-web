export type LeafTone = 'forest' | 'leaf' | 'berry' | 'lime';

const CARD_TONES = ['forest', 'leaf', 'berry'] as const;

/** Střídá barvy lístků v řadě karet tak, aby červená zůstala jen jako akcent. */
export const cardLeafTone = (index: number): LeafTone => CARD_TONES[index % CARD_TONES.length] ?? 'forest';

export const listLeafTone = (index: number): LeafTone => (index % 2 === 0 ? 'forest' : 'leaf');
