export type CardColor = 'g' | 'r' | 'p';
export type CardShape = 'd' | 'o' | 's';
export type CardQuantity = '1' | '2' | '3';

export interface Card {
  color: CardColor;
  shape: CardShape;
  quantity: CardQuantity;
}

export function cardToString(card: Card): string {
  return `${card.color}${card.shape}${card.quantity}`;
}

