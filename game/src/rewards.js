const RELIC_POOL = {
  pearl: { name: 'Dawn Pearl', icon: '◉', text: 'Start each combat with 8 Block.' },
  tooth: { name: 'Saint’s Tooth', icon: '♜', text: 'Start each combat with 1 Strength.' },
  battery: { name: 'Stormglass', icon: 'ϟ', text: 'One extra energy on your first turn.' },
  wick: { name: 'Living Wick', icon: '♨', text: 'Whenever you Exhaust, gain 3 Block.' },
  shell: { name: 'Echo Shell', icon: '◔', text: 'Gain 3 Block at the start of each turn.' },
};

function rollCardReward(run) {
  const pool = Object.keys(Brine.CARD_LIBRARY).filter((id) => !['harpoon', 'ward'].includes(id));
  const cards = Brine.shuffleWithCurrent(pool, run.random).slice(0, 3).map((id) => Brine.createCard(id, run.random() < 0.12));
  const gold = run.combat.room === 'elite' ? 42 : 23 + Math.floor(run.random() * 12);
  run.gold += gold;
  const relics = run.combat.room === 'elite' ? Brine.shuffleWithCurrent(Object.keys(RELIC_POOL).filter((id) => !run.relics.includes(id)), run.random).slice(0, 2) : [];
  run.reward = { cards, gold, relics, chosen: false, relicChosen: false };
  run.screen = 'reward';
}

function chooseRewardCard(run, index) {
  if (!run.reward || run.reward.chosen || !run.reward.cards[index]) return false;
  run.deck.push(run.reward.cards[index]);
  run.reward.chosen = true;
  run.reward.selectedIndex = index;
  Brine.sound?.('card');
  return true;
}

function rollShop(run) {
  const ids = Brine.shuffleWithCurrent(Object.keys(Brine.CARD_LIBRARY).filter((id) => !['harpoon', 'ward'].includes(id)), run.random).slice(0, 3);
  run.shop = { cards: ids.map((id) => ({ card: Brine.createCard(id), price: Brine.CARD_LIBRARY[id].type === 'power' ? 65 : 45, sold: false })), removed: false };
}

function buyShopCard(run, index) {
  const item = run.shop.cards[index];
  if (!item || item.sold || run.gold < item.price) return false;
  run.gold -= item.price;
  run.deck.push(item.card);
  item.sold = true;
  Brine.sound?.('card');
  return true;
}

Object.assign(Brine, { RELIC_POOL, rollCardReward, chooseRewardCard, rollShop, buyShopCard });
