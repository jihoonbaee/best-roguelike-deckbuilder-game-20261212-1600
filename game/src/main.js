function createDiverRun(seed) {
  const random = Brine.createSeededCurrent(seed);
  return {
    seed, random, screen: 'map', hp: 76, maxHp: 76, gold: 65,
    deck: Brine.STARTER_DECK.map((id) => Brine.createCard(id)), relics: [],
    map: Brine.generateRoomMap(random), currentNode: null, floor: 0, roomType: null,
    combat: null, reward: null, shop: null, mapPeek: false,
    stats: { floors: 0, battles: 0, turns: 0, cardsPlayed: 0, damage: 0 },
  };
}

function enterReachableRoom(run, id) {
  const node = Brine.reachableRooms(run).find((n) => n.id === id);
  if (!node || run.mapPeek) return false;
  node.visited = true;
  run.currentNode = node.id;
  run.floor = node.floor;
  run.roomType = node.type;
  run.stats.floors = node.floor + 1;
  run.combat = null;
  if (['battle', 'elite', 'boss'].includes(node.type)) Brine.startCombat(run, node.type);
  else {
    run.screen = node.type;
    if (node.type === 'shop') Brine.rollShop(run);
  }
  Brine.sound('card');
  return true;
}

function returnToRoomMap(run) {
  run.screen = 'map';
  run.mapPeek = false;
  run.combat = null;
}

async function dispatchDeckbuilderAction(action, data = {}) {
  const run = Brine.run;
  const c = run.combat;
  if (action === 'card' && run.screen === 'combat' && !c.busy) {
    const card = c.hand.find((item) => item.uid === Number(data.uid));
    if (card) {
      const def = Brine.cardDefinition(card);
      if (def.cost > c.energy) Brine.toast('Not enough light. End your turn to refill.');
      else if (def.target) c.selected = c.selected === card.uid ? null : card.uid;
      else Brine.playCard(run, card.uid);
    }
  }
  if (action === 'target' && c?.selected) Brine.playCard(run, c.selected, data.target);
  if (action === 'end-turn') await Brine.resolveEnemyIntents(run);
  if (action === 'room' && run.screen === 'map') enterReachableRoom(run, data.node);
  if (action === 'map') {
    if (run.screen === 'combat' && !c.busy) { run.mapPeek = true; run.screen = 'map'; }
    else if (run.screen === 'map' && run.mapPeek) { run.screen = 'combat'; run.mapPeek = false; }
  }
  if (action === 'return-combat') { run.screen = 'combat'; run.mapPeek = false; }
  if (action === 'reward' && run.screen === 'reward') Brine.chooseRewardCard(run, Number(data.index));
  if (action === 'relic' && run.screen === 'reward' && !run.reward.relicChosen && run.reward.relics.includes(data.relic)) {
    run.relics.push(data.relic); run.reward.relicChosen = true;
  }
  if (action === 'reward-continue' && run.screen === 'reward') {
    if (run.reward.relics.length && !run.reward.relicChosen) { Brine.toast('Choose your relic before descending.'); return; }
    returnToRoomMap(run);
  }
  if (action === 'rest-heal' && run.screen === 'rest') { run.hp = Math.min(run.maxHp, run.hp + 24); returnToRoomMap(run); Brine.toast('Suit mended. +24 HP.'); }
  if (action === 'rest-upgrade' && run.screen === 'rest') run.screen = 'upgrade';
  if (action === 'upgrade' && run.screen === 'upgrade') {
    const card = run.deck.find((item) => item.uid === Number(data.uid) && !item.upgraded);
    if (card) { card.upgraded = true; returnToRoomMap(run); Brine.toast(Brine.cardDefinition(card).name + ' burns brighter.'); }
  }
  if (action === 'buy' && run.screen === 'shop') {
    if (!Brine.buyShopCard(run, Number(data.index))) Brine.toast('You need more gold for that salvage.');
  }
  if (action === 'shop-remove' && run.screen === 'shop' && !run.shop.removed && run.gold >= 50) run.screen = 'remove';
  if (action === 'remove-card' && run.screen === 'remove' && run.gold >= 50 && !run.shop.removed) {
    run.deck = run.deck.filter((card) => card.uid !== Number(data.uid)); run.gold -= 50; run.shop.removed = true; run.screen = 'shop';
  }
  if (action === 'return-shop') run.screen = 'shop';
  if (action === 'event' && run.screen === 'event') {
    if (data.choice === 'blood') { run.hp = Math.max(1, run.hp - 9); if (!run.relics.includes('tooth')) run.relics.push('tooth'); else run.gold += 30; }
    if (data.choice === 'gold') run.gold += 45;
    if (data.choice === 'heal') run.hp = Math.min(run.maxHp, run.hp + 12);
    returnToRoomMap(run);
  }
  if (action === 'map-after-room') returnToRoomMap(run);
  if (action === 'deck') Brine.renderDeckInspector(run);
  if (action === 'pile' && c) Brine.renderDeckInspector(run, data.pile);
  if (action === 'close') document.getElementById('overlay').innerHTML = '';
  if (action === 'sound') Brine.toggleSound();
  if (action === 'help') showDiveInstructions();
  if (action === 'restart') Brine.run = createDiverRun((run.seed + 7919) >>> 0);
  renderDiverRun();
}

function renderDiverRun() {
  const run = Brine.run;
  Brine.renderRunHUD(run);
  const screens = {
    combat: () => Brine.renderCombatScreen(run), map: () => Brine.renderBranchingRoomMap(run),
    reward: () => Brine.renderVictoryReward(run), rest: () => Brine.renderRestRoom(run),
    shop: () => Brine.renderShopRoom(run), event: () => Brine.renderCathedralEvent(run),
    upgrade: () => Brine.renderUpgradeChoices(run), remove: () => Brine.renderUpgradeChoices(run, true),
    victory: () => Brine.renderRunEnding(run, true), defeat: () => Brine.renderRunEnding(run, false),
  };
  document.getElementById('screen').innerHTML = (screens[run.screen] || screens.map)();
  for (const [id, until] of Object.entries(Brine.impacts || {})) {
    if (until > performance.now()) document.getElementById(id)?.classList.add('impact');
    else delete Brine.impacts[id];
  }
}

function showDiveInstructions() {
  document.getElementById('overlay').innerHTML = `<div class="modal-shade"><section class="help-modal"><span class="eyebrow">FIELD NOTES · THE LAST DIVER</span><h2>KEEP THE LAST LIGHT.</h2><p>Descend through <b>eight rooms</b> and silence the Hollow Bell. Your HP carries between fights. Your deck grows with your choices.</p><div class="help-columns"><div><h3>MAKE YOUR MOVE</h3><p>Each turn: <b>5 cards · 3 energy</b>.<br>Click a card, then an enemy.<br>Skills and powers play immediately.</p><p><b>1–9</b> Select a card<br><b>E / Space</b> End your turn<br><b>Esc</b> Cancel / close<br><b>M</b> Inspect the route</p></div><div><h3>BUILD A PLAN</h3><p><b>Exposed</b>: take 50% more damage.<br><b>Weak</b>: deal 25% less damage.<br><b>Strength</b>: boosts every attack hit.<br><b>Brine</b>: damage before enemy acts.<br><b>Block</b>: absorbs hits; clears next turn.<br><b>Exhaust</b>: gone until the next fight.</p></div></div><p class="help-tip">Salt Flare → Twin Fangs. Tideglass → Hullbreaker. Last Lantern → Exhaust. Read the intent above every enemy before ending your turn.</p><button class="primary-button" data-action="close">BACK TO THE DEEP →</button></section></div>`;
}

function emitCombatEffect(id, text, type, delay = 0) {
  const target = document.getElementById(id);
  if (!target) return;
  const gameRect = document.getElementById('game').getBoundingClientRect();
  const rect = target.getBoundingClientRect();
  const scale = gameRect.width / 1280;
  const effect = document.createElement('span');
  effect.className = 'floating-number ' + type;
  effect.textContent = text;
  effect.style.left = (rect.left - gameRect.left + rect.width / 2) / scale + 'px';
  effect.style.top = (rect.top - gameRect.top + rect.height * 0.42) / scale + 'px';
  effect.style.animationDelay = delay + 'ms';
  document.getElementById('effects').append(effect);
  Brine.impacts ||= {};
  if (type === 'damage') Brine.impacts[id] = performance.now() + 350;
  target.classList.add('impact');
  setTimeout(() => effect.remove(), 1400 + delay);
}

function animatePlayedCard(card, target) {
  const el = document.querySelector(`.hand [data-uid="${card.uid}"]`);
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const gameRect = document.getElementById('game').getBoundingClientRect();
  const scale = gameRect.width / 1280;
  const ghost = el.cloneNode(true);
  ghost.className += ' played-ghost';
  ghost.style.left = (rect.left - gameRect.left) / scale + 'px';
  ghost.style.top = (rect.top - gameRect.top) / scale + 'px';
  ghost.style.setProperty('--flight-x', target ? '200px' : '-130px');
  document.getElementById('effects').append(ghost);
  setTimeout(() => ghost.remove(), 550);
}

function showDiveToast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.add('visible');
  clearTimeout(Brine.toastTimer);
  Brine.toastTimer = setTimeout(() => el.classList.remove('visible'), 2300);
}

function fitCathedralToViewport() {
  const scale = Math.min(innerWidth / 1280, innerHeight / 800);
  const game = document.getElementById('game');
  game.style.transform = `translate(-50%, -50%) scale(${scale})`;
}

// Demonstration states are part of the offline game, and stay fully playable.
function stagePlayableDemo(run, name) {
  if (name === 'map') {
    run.map[0].visited = true; run.currentNode = run.map[0].id; run.stats.floors = 1;
    return;
  }
  if (name === 'boss' || name === 'complete') {
    run.floor = 7; run.stats.floors = 8; run.roomType = 'boss';
    run.currentNode = Brine.bossNode(run).id;
    run.map.forEach((n) => { if (n.lane === 0) n.visited = true; });
    run.deck.push(...['ram', 'lantern', 'ballast', 'tempest', 'salvage', 'brine'].map((id) => Brine.createCard(id, ['ram', 'tempest'].includes(id))));
    run.relics = ['pearl', 'tooth', 'wick']; run.hp = 59; run.gold = 117;
    Brine.startCombat(run, 'boss');
    const wanted = ['lantern', 'ballast', 'ram', 'tempest', 'salvage'];
    stageDemoHand(run, wanted); run.combat.block = 18; run.combat.strength = 3;
    run.combat.enemies[0].hp = 134; run.combat.enemies[0].step = 2;
    run.combat.log = 'THE PLAN: Exhaust → draw & Block → Hullbreaker.';
    if (name === 'complete') {
      const c = run.combat;
      c.enemies[0].hp = 10;
      c.energy = 3;
      c.block = 24;
      const finisher = c.hand.find((card) => card.id === 'ram');
      Brine.playCard(run, finisher.uid, c.enemies[0].uid);
      run.stats.damage = 487;
      run.stats.battles = 5;
      run.stats.cardsPlayed = 53;
    }
    return;
  }
  run.floor = 3; run.stats.floors = 4; run.roomType = 'battle';
  run.currentNode = run.map.find((n) => n.floor === 3).id;
  Brine.startCombat(run, 'battle');
  if (name === 'reward') {
    run.combat.enemies.forEach((e) => { e.hp = 0; });
    Brine.rollCardReward(run);
    run.reward.cards = ['ram', 'lantern', 'tempest'].map((id) => Brine.createCard(id));
  } else {
    run.deck.push(Brine.createCard('ram'), Brine.createCard('ballast'), Brine.createCard('cinder'));
    stageDemoHand(run, ['flare', 'twin', 'ward', 'ram', 'kindle']);
    run.combat.energy = 2; run.combat.block = 11; run.combat.strength = 2;
    run.hp = 64;
    run.combat.enemies[0].hp -= 8; run.combat.enemies[0].expose = 2;
    run.combat.log = 'EXPOSED + TWIN FANGS = 27 DAMAGE. Choose your target.';
    run.combat.selected = run.combat.hand[1].uid;
    run.combat.discard.push(...run.combat.draw.splice(0, 3));
  }
}

function stageDemoHand(run, ids) {
  const deck = [...run.deck];
  run.combat.hand = ids.map((id) => {
    const index = deck.findIndex((card) => card.id === id);
    return index >= 0 ? deck.splice(index, 1)[0] : Brine.createCard(id);
  });
  run.combat.draw = Brine.shuffleWithCurrent(deck, run.random);
  run.combat.discard = [];
}

Object.assign(Brine, {
  createDiverRun, enterReachableRoom, dispatchAction: dispatchDeckbuilderAction, render: renderDiverRun,
  emitEffect: emitCombatEffect, animatePlayedCard, toast: showDiveToast,
  pause: (ms) => new Promise((resolve) => setTimeout(resolve, Brine.fastMode ? 0 : ms)),
  stagePlayableDemo,
});
const diveParams = new URLSearchParams(location.search);
Brine.run = createDiverRun(Number(diveParams.get('seed')) || (Date.now() % 1000000 + 1));
if (diveParams.get('demo')) stagePlayableDemo(Brine.run, diveParams.get('demo'));
Brine.installDeckbuilderControls();
window.addEventListener('resize', fitCathedralToViewport);
fitCathedralToViewport();
renderDiverRun();
