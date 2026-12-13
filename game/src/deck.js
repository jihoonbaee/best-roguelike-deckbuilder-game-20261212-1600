function drawCards(combat, amount, random) {
  const drawn = [];
  for (let i = 0; i < amount && combat.hand.length < 9; i++) {
    if (!combat.draw.length) shuffleDiscardIntoDeck(combat, random);
    if (!combat.draw.length) break;
    const card = combat.draw.pop();
    combat.hand.push(card);
    drawn.push(card);
  }
  return drawn;
}

function shuffleDiscardIntoDeck(combat, random) {
  if (!combat.discard.length) return;
  combat.draw = Brine.shuffleWithCurrent(combat.discard, random);
  combat.discard = [];
  combat.reshuffles++;
}

function beginCombatDeck(run) {
  return { draw: Brine.shuffleWithCurrent(run.deck, run.random), hand: [], discard: [], exhausted: [], reshuffles: 0 };
}

Object.assign(Brine, { drawCards, shuffleDiscardIntoDeck, beginCombatDeck });
