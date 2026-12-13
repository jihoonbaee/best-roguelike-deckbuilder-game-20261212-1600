const CARD_LIBRARY = {
  harpoon: { name: 'Harpoon', cost: 1, type: 'attack', art: 'harpoon', text: 'Deal <b>8</b> damage.', damage: 8, target: true, tag: 'A steady hand', upgrade: { damage: 12, text: 'Deal <b>12</b> damage.' } },
  ward: { name: 'Tideglass', cost: 1, type: 'skill', art: 'shield', text: 'Gain <b>7</b> Block.', block: 7, tag: 'Hold the line', upgrade: { block: 11, text: 'Gain <b>11</b> Block.' } },
  flare: { name: 'Salt Flare', cost: 1, type: 'attack', art: 'flare', text: 'Deal <b>5</b> damage.<br>Apply <b>2 Exposed</b>.', damage: 5, expose: 2, target: true, tag: 'Exposed → +50% damage', upgrade: { damage: 8, expose: 3, text: 'Deal <b>8</b> damage.<br>Apply <b>3 Exposed</b>.' } },
  twin: { name: 'Twin Fangs', cost: 1, type: 'attack', art: 'fangs', text: 'Deal <b>4</b> damage<br><b>3 times</b>.', damage: 4, hits: 3, target: true, tag: 'Each hit gains Strength', upgrade: { damage: 6, text: 'Deal <b>6</b> damage<br><b>3 times</b>.' } },
  kindle: { name: 'Kindle', cost: 0, type: 'power', art: 'lantern', text: 'Gain <b>2 Strength</b><br>this combat.', strength: 2, exhaust: true, tag: 'Feed every attack', upgrade: { strength: 3, text: 'Gain <b>3 Strength</b><br>this combat.' } },
  undertow: { name: 'Undertow', cost: 1, type: 'skill', art: 'wave', text: 'Draw <b>2</b> cards.<br>Gain <b>1</b> energy.', draw: 2, energy: 1, tag: 'Find your next answer', upgrade: { draw: 3, text: 'Draw <b>3</b> cards.<br>Gain <b>1</b> energy.' } },
  ballast: { name: 'Ballast', cost: 1, type: 'skill', art: 'anchor', text: 'Gain <b>11 Block</b>.<br>Exhaust.', block: 11, exhaust: true, tag: 'A little less to carry', upgrade: { block: 16, text: 'Gain <b>16 Block</b>.<br>Exhaust.' } },
  ram: { name: 'Hullbreaker', cost: 1, type: 'attack', art: 'anchor', text: 'Deal <b>Block + 4</b><br>damage.', ram: 4, target: true, tag: 'Defense becomes offense', upgrade: { ram: 8, text: 'Deal <b>Block + 8</b><br>damage.' } },
  shoal: { name: 'Razor Shoal', cost: 2, type: 'attack', art: 'fangs', text: '<b>12</b> damage.<br><b>ALL</b> enemies.', damage: 12, all: true, tag: 'Clear the deep', upgrade: { damage: 17, text: '<b>17</b> damage.<br><b>ALL</b> enemies.' } },
  brine: { name: 'Brine Bloom', cost: 1, type: 'skill', art: 'bloom', text: 'Apply <b>6 Brine</b>.<br>Damage / turn.', poison: 6, target: true, tag: 'Let the ocean work', upgrade: { poison: 9, text: 'Apply <b>9 Brine</b>.<br>Damage / turn.' } },
  siphon: { name: 'Soul Siphon', cost: 1, type: 'attack', art: 'soul', text: 'Deal <b>7</b> damage.<br>Heal <b>3</b> HP.', damage: 7, heal: 3, target: true, tag: 'A light for a life', upgrade: { damage: 11, heal: 4, text: 'Deal <b>11</b> damage.<br>Heal <b>4</b> HP.' } },
  lantern: { name: 'Last Lantern', cost: 1, type: 'power', art: 'lantern', text: 'On <b>Exhaust</b>:<br><b>4 Block</b>.<br>Draw <b>1</b>.', engine: 4, exhaust: true, tag: 'Build an exhaust engine', upgrade: { engine: 6, text: 'On <b>Exhaust</b>:<br><b>6 Block</b>.<br>Draw <b>1</b>.' } },
  cinder: { name: 'Cinder', cost: 0, type: 'attack', art: 'flare', text: 'Deal <b>6</b> damage.<br>Exhaust.', damage: 6, exhaust: true, target: true, tag: 'One brilliant moment', upgrade: { damage: 10, text: 'Deal <b>10</b> damage.<br>Exhaust.' } },
  eclipse: { name: 'Blackwater', cost: 2, type: 'skill', art: 'wave', text: 'Gain <b>18 Block</b>.<br>Apply <b>2 Weak</b> to all.', block: 18, weakAll: 2, tag: 'Weak → −25% attack', upgrade: { block: 24, text: 'Gain <b>24 Block</b>.<br>Apply <b>2 Weak</b> to all.' } },
  salvage: { name: 'Salvage', cost: 0, type: 'skill', art: 'anchor', text: 'Draw <b>2</b> cards.<br>Exhaust.', draw: 2, exhaust: true, tag: 'Fuel for the lantern', upgrade: { draw: 3, text: 'Draw <b>3</b> cards.<br>Exhaust.' } },
  beacon: { name: 'Beacon', cost: 2, type: 'power', art: 'flare', text: 'Each turn:<br>gain <b>1 Strength</b>.', beacon: 1, exhaust: true, tag: 'A growing fire', upgrade: { beacon: 2, text: 'Each turn:<br>gain <b>2 Strength</b>.' } },
  riposte: { name: 'Reef Guard', cost: 1, type: 'skill', art: 'shield', text: 'Gain <b>8 Block</b>.<br>Gain <b>4 Thorns</b> this turn.', block: 8, thorns: 4, tag: 'Every strike stings back', upgrade: { block: 12, thorns: 6, text: 'Gain <b>12 Block</b>.<br>Gain <b>6 Thorns</b> this turn.' } },
  pressure: { name: 'Depth Charge', cost: 2, type: 'attack', art: 'bloom', text: '<b>22</b> damage.<br>Apply <b>1 Exposed</b>.', damage: 22, expose: 1, target: true, tag: 'Crack the shell', upgrade: { damage: 30, text: '<b>30</b> damage.<br>Apply <b>1 Exposed</b>.' } },
  ebb: { name: 'Ebb & Flow', cost: 1, type: 'skill', art: 'wave', text: 'Gain <b>5 Block</b>.<br>Draw <b>2</b> cards.', block: 5, draw: 2, tag: 'Stay in motion', upgrade: { block: 8, text: 'Gain <b>8 Block</b>.<br>Draw <b>2</b> cards.' } },
  flood: { name: 'Floodlight', cost: 1, type: 'skill', art: 'lantern', text: '<b>2 Exposed</b>.<br><b>ALL</b> enemies.', exposeAll: 2, tag: 'Set up a killing tide', upgrade: { exposeAll: 3, text: '<b>3 Exposed</b>.<br><b>ALL</b> enemies.' } },
  oath: { name: 'Diver’s Oath', cost: 0, type: 'skill', art: 'soul', text: 'Lose <b>3 HP</b>.<br>Gain <b>2</b> energy. Exhaust.', loseHp: 3, energy: 2, exhaust: true, tag: 'Pay the deep its due', upgrade: { loseHp: 1, text: 'Lose <b>1 HP</b>.<br>Gain <b>2</b> energy. Exhaust.' } },
  anchor: { name: 'Iron Memory', cost: 1, type: 'power', art: 'anchor', text: 'Keep up to <b>12 Block</b><br>between turns.', retain: 12, exhaust: true, tag: 'Make your defenses last', upgrade: { retain: 20, text: 'Keep up to <b>20 Block</b><br>between turns.' } },
  needle: { name: 'Salt Needle', cost: 0, type: 'attack', art: 'harpoon', text: 'Deal <b>4</b> damage.<br>Apply <b>1 Brine</b>.', damage: 4, poison: 1, target: true, tag: 'Small cuts. Deep wounds.', upgrade: { damage: 7, poison: 2, text: 'Deal <b>7</b> damage.<br>Apply <b>2 Brine</b>.' } },
  tempest: { name: 'Bellstorm', cost: 2, type: 'attack', art: 'bell', text: 'Deal <b>6</b> damage<br><b>3 times</b> to ALL.', damage: 6, hits: 3, all: true, tag: 'Let the cathedral ring', upgrade: { damage: 8, text: 'Deal <b>8</b> damage<br><b>3 times</b> to ALL.' } },
};

const COMBO_PLANS = ['Exposed + multi-hit', 'Block + Hullbreaker', 'Exhaust + Last Lantern'];
const STARTER_DECK = ['harpoon', 'harpoon', 'harpoon', 'ward', 'ward', 'ward', 'flare', 'twin', 'kindle', 'undertow'];

function cardDefinition(card) {
  const base = CARD_LIBRARY[card.id];
  return card.upgraded ? { ...base, ...base.upgrade, name: base.name + '+' } : base;
}

function createCard(id, upgraded = false) {
  return { id, upgraded, uid: ++Brine.cardSerial };
}

Brine.cardSerial = 0;
Object.assign(Brine, { CARD_LIBRARY, COMBO_PLANS, STARTER_DECK, cardDefinition, createCard });
