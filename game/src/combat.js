function startCombat(run, room) {
  run.combat = {
    ...Brine.beginCombatDeck(run), enemies: Brine.spawnEnemies(room, run.floor, run.random),
    turn: 1, energy: 3, maxEnergy: 3, block: 0, strength: 0, weak: 0, expose: 0,
    engine: 0, beacon: 0, retain: 0, thorns: 0, selected: null, busy: false,
    room, log: 'Read their intent. Make your first move.', played: 0, damageDealt: 0,
  };
  if (run.relics.includes('pearl')) run.combat.block = 8;
  if (run.relics.includes('tooth')) run.combat.strength = 1;
  if (run.relics.includes('battery')) run.combat.energy++;
  Brine.drawCards(run.combat, 5, run.random);
  run.screen = 'combat';
  return run.combat;
}

function applyStatus(target, status, count) {
  target[status] = Math.max(0, (target[status] || 0) + count);
}

function dealDamageToEnemy(run, enemy, amount, direct = false) {
  if (enemy.hp <= 0) return 0;
  const c = run.combat;
  const damage = direct ? amount : Math.floor(amount * (enemy.expose > 0 ? 1.5 : 1) * (c.weak > 0 ? 0.75 : 1));
  const absorbed = direct ? 0 : Math.min(enemy.block, damage);
  enemy.block -= absorbed;
  const hit = Math.max(0, damage - absorbed);
  enemy.hp = Math.max(0, enemy.hp - hit);
  c.damageDealt += hit;
  run.stats.damage += hit;
  Brine.emitEffect?.(enemy.uid, hit ? '−' + hit : 'BLOCK', hit ? 'damage' : 'block');
  if (absorbed) Brine.emitEffect?.(enemy.uid, '◇ ' + absorbed, 'block', 170);
  Brine.sound?.(hit ? 'hit' : 'block');
  if (enemy.boss && enemy.hp > 0 && enemy.hp <= enemy.maxHp / 2 && enemy.phase === 1) {
    enemy.phase = 2;
    enemy.strength += 4;
    c.log = 'THE BELL CRACKS. Its Strength rises by 4.';
    Brine.emitEffect?.(enemy.uid, 'PHASE II', 'gold', 350);
  }
  return hit;
}

function damagePlayer(run, amount) {
  const c = run.combat;
  const damage = Math.floor(amount * (c.expose > 0 ? 1.5 : 1));
  const absorbed = Math.min(c.block, damage);
  c.block -= absorbed;
  run.hp = Math.max(0, run.hp - (damage - absorbed));
  if (absorbed) Brine.emitEffect?.('diver', '◇ ' + absorbed, 'block');
  if (damage > absorbed) Brine.emitEffect?.('diver', '−' + (damage - absorbed), 'damage');
  Brine.sound?.(damage > absorbed ? 'hit' : 'block');
}

function playCard(run, uid, targetUid) {
  if (run.screen !== 'combat' || run.combat.busy) return false;
  const c = run.combat;
  const card = c.hand.find((item) => item.uid === uid);
  if (!card) return false;
  const def = Brine.cardDefinition(card);
  if (c.energy < def.cost) { Brine.toast?.('Not enough light. End your turn to refill.'); return false; }
  const target = c.enemies.find((e) => e.uid === targetUid && e.hp > 0);
  if (def.target && !target) { c.selected = uid; return false; }
  c.selected = null;
  c.energy -= def.cost;
  c.played++;
  run.stats.cardsPlayed++;
  c.hand = c.hand.filter((item) => item.uid !== uid);
  c.log = def.name + ' — ' + def.tag;
  Brine.animatePlayedCard?.(card, target?.uid);
  Brine.sound?.('card');
  if (def.block) { c.block += def.block; Brine.emitEffect?.('diver', '+' + def.block + ' BLOCK', 'block'); }
  if (def.strength) c.strength += def.strength;
  if (def.engine) c.engine += def.engine;
  if (def.beacon) c.beacon += def.beacon;
  if (def.retain) c.retain += def.retain;
  if (def.thorns) c.thorns += def.thorns;
  if (def.energy) c.energy += def.energy;
  if (def.heal) run.hp = Math.min(run.maxHp, run.hp + def.heal);
  if (def.loseHp) run.hp = Math.max(0, run.hp - def.loseHp);
  const targets = def.all ? c.enemies.filter((e) => e.hp > 0) : target ? [target] : [];
  for (const enemy of targets) {
    if (def.damage || def.ram) {
      for (let hit = 0; hit < (def.hits || 1) && enemy.hp > 0; hit++) {
        dealDamageToEnemy(run, enemy, (def.ram ? c.block + def.ram : def.damage) + c.strength);
      }
    }
    if (enemy.hp > 0 && def.expose) applyStatus(enemy, 'expose', def.expose);
    if (enemy.hp > 0 && def.poison) applyStatus(enemy, 'poison', def.poison);
  }
  if (def.exposeAll) c.enemies.filter((e) => e.hp > 0).forEach((e) => applyStatus(e, 'expose', def.exposeAll));
  if (def.weakAll) c.enemies.filter((e) => e.hp > 0).forEach((e) => applyStatus(e, 'weak', def.weakAll));
  if (def.exhaust) {
    c.exhausted.push(card);
    if (c.engine) { c.block += c.engine; Brine.drawCards(c, 1, run.random); }
    if (run.relics.includes('wick')) c.block += 3;
  } else c.discard.push(card);
  if (def.draw) Brine.drawCards(c, def.draw, run.random);
  checkCombatOutcome(run);
  return true;
}

async function resolveEnemyIntents(run) {
  if (run.screen !== 'combat' || run.combat.busy) return false;
  const c = run.combat;
  c.busy = true;
  c.selected = null;
  c.discard.push(...c.hand);
  c.hand = [];
  c.log = 'The drowned advance. Your Block absorbs their attacks.';
  Brine.render?.();
  await Brine.pause(400);
  for (const enemy of c.enemies) {
    if (enemy.hp <= 0) continue;
    if (enemy.poison) {
      dealDamageToEnemy(run, enemy, enemy.poison, true);
      enemy.poison--;
      if (enemy.hp <= 0) continue;
    }
    enemy.block = 0;
    const intent = Brine.nextEnemyIntent(enemy);
    if (intent.type === 'attack') {
      for (let i = 0; i < (intent.hits || 1) && run.hp > 0 && enemy.hp > 0; i++) {
        damagePlayer(run, intent.value);
        if (c.thorns) dealDamageToEnemy(run, enemy, c.thorns, true);
      }
    }
    if (intent.type === 'block') enemy.block += intent.value;
    if (intent.type === 'strength') enemy.strength += intent.value;
    if (intent.type === 'weak') c.weak += intent.value + 1;
    if (intent.type === 'expose') c.expose += intent.value + 1;
    enemy.expose = Math.max(0, enemy.expose - 1);
    enemy.weak = Math.max(0, enemy.weak - 1);
    enemy.step++;
    Brine.render?.();
    await Brine.pause(300);
    if (run.hp <= 0) break;
  }
  if (checkCombatOutcome(run)) return true;
  c.turn++;
  run.stats.turns++;
  c.energy = c.maxEnergy;
  c.block = Math.min(c.block, c.retain);
  c.thorns = 0;
  c.weak = Math.max(0, c.weak - 1);
  c.expose = Math.max(0, c.expose - 1);
  c.strength += c.beacon;
  if (run.relics.includes('shell')) c.block += 3;
  Brine.drawCards(c, 5, run.random);
  c.busy = false;
  c.log = 'A fresh breath. Five cards. Three light. Your move.';
  Brine.render?.();
  return true;
}

function checkCombatOutcome(run) {
  if (run.hp <= 0) {
    run.screen = 'defeat';
    run.combat.busy = true;
    Brine.sound?.('defeat');
    return true;
  }
  if (run.combat.enemies.every((e) => e.hp <= 0)) {
    run.stats.battles++;
    run.combat.busy = true;
    if (run.combat.room === 'boss') {
      run.screen = 'victory';
      run.stats.floors = 8;
      Brine.sound?.('victory');
    } else {
      Brine.rollCardReward(run);
      Brine.sound?.('victory');
    }
    return true;
  }
  return false;
}

Object.assign(Brine, { startCombat, applyStatus, playCard, dealDamageToEnemy, damagePlayer, resolveEnemyIntents, checkCombatOutcome });
