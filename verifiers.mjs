#!/usr/bin/env node
import assert from 'node:assert/strict';

// 1. Tongits draw-call tiebreaker: only opened hands compare; defender wins ties against caller.
export function resolveTongitsDrawCall(players, callerIndex) {
  if (!players[callerIndex]?.opened) throw new Error('Caller must have exposed a meld');
  let best = callerIndex;
  for (let i = 0; i < players.length; i++) {
    if (i === callerIndex || !players[i].opened) continue;
    if (players[i].points < players[best].points || (best === callerIndex && players[i].points === players[callerIndex].points)) {
      best = i;
    }
  }
  return best;
}

// 2. Triple-tile 7-slot lockup bound: N designs can hold at most 2*N tiles without clearing a triple.
export const canSevenSlotTrayLock = (distinctDesigns) => distinctDesigns * 2 >= 7;

// 3. Mahjong Solitaire free-tile rule: uncovered on top AND at least one open horizontal edge.
export const isMahjongTileFree = ({ coveredAbove, blockedLeft, blockedRight }) =>
  !coveredAbove && (!blockedLeft || !blockedRight);

assert.equal(resolveTongitsDrawCall([
  { opened: true, points: 7 },
  { opened: true, points: 7 },
  { opened: false, points: 1 }
], 0), 1);
assert.equal(canSevenSlotTrayLock(3), false);
assert.equal(canSevenSlotTrayLock(4), true);
assert.equal(isMahjongTileFree({ coveredAbove: false, blockedLeft: true, blockedRight: true }), false);
assert.equal(isMahjongTileFree({ coveredAbove: false, blockedLeft: false, blockedRight: true }), true);
console.log('All puzzle & card deterministic rule checks passed.');
