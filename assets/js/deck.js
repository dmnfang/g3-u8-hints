/* deck.js: one lap through the picked words, then endless random laps.
   The first lap keeps the order if Shuffle is off. Later laps are always shuffled and never start on the word just finished. */
import { shuffled } from './words.js';

export function makeDeck(words, shuffleFirst) {
  let pass = 0, i = 0, order = [];
  const build = lastId => {
    const o = (pass === 0 && !shuffleFirst) ? words.slice() : shuffled(words);
    if (lastId && o.length > 1 && o[0].id === lastId) o.push(o.shift());
    return o;
  };
  order = build(null);
  return {
    get word() { return order[i]; },
    next() { if (i < order.length - 1) i += 1; else { pass += 1; order = build(order[i].id); i = 0; } },
    prev() { if (i > 0) { i -= 1; return true; } return false; },
  };
}
