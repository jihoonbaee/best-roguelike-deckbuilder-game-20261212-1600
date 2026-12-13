const ENEMY_INTENT_PATTERNS = {
  angler: { name: 'GUTTER ANGLER', hp: 30, art: 'angler', color: 'coral', intents: [{ type: 'attack', value: 7, name: 'SNAP' }, { type: 'weak', value: 2, name: 'DROWN SONG' }, { type: 'attack', value: 5, hits: 2, name: 'DOUBLE BITE' }] },
  sentinel: { name: 'SALT SENTINEL', hp: 38, art: 'sentinel', color: 'mint', intents: [{ type: 'block', value: 12, name: 'FORTIFY' }, { type: 'attack', value: 11, name: 'ANCHOR SWING' }, { type: 'strength', value: 3, name: 'AWAKEN' }] },
  choir: { name: 'DROWNED CHOIR', hp: 27, art: 'choir', color: 'violet', intents: [{ type: 'strength', value: 2, name: 'DARK HYMN' }, { type: 'attack', value: 9, name: 'SOUL NOTE' }, { type: 'expose', value: 2, name: 'CRACKING SONG' }] },
  warden: { name: 'ABYSS WARDEN', hp: 76, art: 'sentinel', color: 'gold', intents: [{ type: 'attack', value: 13, name: 'CRUSH' }, { type: 'block', value: 18, name: 'IRON TIDE' }, { type: 'attack', value: 8, hits: 2, name: 'TWIN ANCHORS' }, { type: 'strength', value: 3, name: 'PRESSURE' }] },
  bell: { name: 'THE HOLLOW BELL', hp: 210, art: 'bell', color: 'gold', boss: true, intents: [{ type: 'attack', value: 16, name: 'DEATH KNELL' }, { type: 'expose', value: 2, name: 'SHATTERING PEAL' }, { type: 'attack', value: 8, hits: 3, name: 'THREE TOLLS' }, { type: 'block', value: 24, name: 'SILENT VIGIL' }, { type: 'strength', value: 4, name: 'DEEP AWAKENS' }] },
};

function spawnEnemies(room, floor, random) {
  let kinds = room === 'boss' ? ['bell'] : room === 'elite' ? ['warden', 'choir'] : floor <= 1 ? ['angler', 'sentinel'] : floor >= 4 ? ['angler', 'sentinel', 'choir'] : ['angler', random() > 0.5 ? 'choir' : 'sentinel'];
  return kinds.map((kind, i) => {
    const pattern = ENEMY_INTENT_PATTERNS[kind];
    const hp = pattern.hp + (room === 'boss' ? 0 : Math.max(0, floor - 1) * 2);
    return { ...pattern, kind, uid: 'enemy-' + i, hp, maxHp: hp, block: 0, strength: 0, expose: 0, weak: 0, poison: 0, step: 0, phase: 1 };
  });
}

function nextEnemyIntent(enemy) {
  const intent = { ...enemy.intents[enemy.step % enemy.intents.length] };
  if (intent.type === 'attack') {
    intent.value = Math.floor((intent.value + enemy.strength) * (enemy.weak > 0 ? 0.75 : 1));
  }
  return intent;
}

Object.assign(Brine, { ENEMY_INTENT_PATTERNS, spawnEnemies, nextEnemyIntent });
