import { Card, cardToString } from '../models/card';

export function isSet(a: Card, b: Card, c: Card): boolean {
  const allSameOrAllDiff = <T>(x: T, y: T, z: T) => {
    const same = x === y && y === z;
    const diff = x !== y && x !== z && y !== z;
    return same || diff;
  };
  return (
    allSameOrAllDiff(a.color, b.color, c.color) &&
    allSameOrAllDiff(a.shape, b.shape, c.shape) &&
    allSameOrAllDiff(a.quantity, b.quantity, c.quantity)
  );
}

export function hasSet(cards: Card[]): boolean {
  for (let i = 0; i < cards.length; i++) {
    for (let j = i + 1; j < cards.length; j++) {
      for (let k = j + 1; k < cards.length; k++) {
        if (isSet(cards[i], cards[j], cards[k])) return true;
      }
    }
  }
  return false;
}

export function findSetIndexes(cards: Card[]): [number, number, number] | null {
  for (let i = 0; i < cards.length; i++) {
    for (let j = i + 1; j < cards.length; j++) {
      for (let k = j + 1; k < cards.length; k++) {
        if (isSet(cards[i], cards[j], cards[k])) return [i, j, k];
      }
    }
  }
  return null;
}

