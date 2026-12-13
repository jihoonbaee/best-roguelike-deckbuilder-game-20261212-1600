function renderEnemyIntentBadge(enemy) {
  const intent = Brine.nextEnemyIntent(enemy);
  const icons = { attack: '⚔', block: '◇', strength: '↑', weak: '↓', expose: '◎' };
  return `<div class="intent ${intent.type}" title="${intent.name}"><span>${icons[intent.type]}</span><strong>${intent.value}${intent.hits ? `<small>×${intent.hits}</small>` : ''}</strong><label>${intent.type === 'attack' ? 'ATTACK' : intent.type === 'block' ? 'BLOCK' : intent.type === 'strength' ? 'STRENGTH' : intent.type === 'weak' ? 'WEAK' : 'EXPOSE'}</label></div>`;
}

function renderRouteRibbon(run) {
  const floors = Array.from({ length: 8 }, (_, floor) => {
    const visited = run.map.find((n) => n.floor === floor && n.visited);
    const type = floor === 7 ? 'boss' : visited?.type || (floor === run.floor ? run.roomType : 'battle');
    return `<span class="route-stop ${floor < run.floor ? 'complete' : ''} ${floor === run.floor ? 'current' : ''} ${floor === 7 ? 'last' : ''}">${Brine.ROOM_TYPES[type]?.icon || '·'}</span>`;
  });
  return `<button class="route-ribbon" data-action="map"><span class="route-caption">ROOM MAP <b>${String(run.floor + 1).padStart(2, '0')} / 08</b></span><span class="route-track">${floors.join('<i></i>')}</span><span class="route-boss">BOSS ♛</span></button>`;
}

function previewAttackPlan(combat, card, enemy) {
  if (!card || !enemy) return '<span>VS</span><i></i>';
  const d = Brine.cardDefinition(card);
  if (!d.damage && !d.ram) return '<span>VS</span><i></i>';
  const each = Math.floor(((d.ram ? combat.block + d.ram : d.damage) + combat.strength) * (enemy.expose ? 1.5 : 1) * (combat.weak ? 0.75 : 1));
  const hits = d.hits || 1;
  const total = Math.max(0, each * hits - enemy.block);
  return `<div class="attack-preview"><small>COMBO READY</small><strong>${total}</strong><b>DAMAGE</b><span>${hits} × ${each}${enemy.expose ? '<br>ON EXPOSED' : ''}</span></div>`;
}

function renderCombatScreen(run) {
  const c = run.combat;
  const boss = c.room === 'boss';
  const alive = c.enemies.filter((e) => e.hp > 0);
  const selected = c.hand.find((card) => card.uid === c.selected);
  const title = boss ? 'THE HOLLOW BELL' : c.room === 'elite' ? 'GUARDIAN OF THE DEEP' : ['THE SUNKEN NAVE', 'THE DROWNED GALLERY', 'THE SALT VAULT'][run.floor % 3];
  return `<div class="combat-screen ${boss ? 'boss-fight' : ''} ${selected ? 'targeting' : ''}">
    <div class="room-heading"><div><span class="eyebrow">${boss ? 'FINAL ENCOUNTER · THE BELL MUST FALL' : 'DEPTH ' + String((run.floor + 1) * 40).padStart(3, '0') + ' M · ' + (c.room === 'elite' ? 'ELITE ENCOUNTER' : 'COMBAT ENCOUNTER')}</span><h1>${title}</h1></div>${renderRouteRibbon(run)}</div>
    <div class="combat-stage">
      <div class="diver-unit" id="diver"><span class="diver-caption">THE LANTERN KEEPER</span>${Brine.lanternDiverArt()}<div class="diver-health"><span>♥ ${run.hp}<small> / ${run.maxHp}</small></span><span class="block-chip">◇ ${c.block}<small>BLOCK</small></span></div>${Brine.renderStatusIcons(c)}</div>
      <div class="battle-divider">${previewAttackPlan(c, selected, alive[0])}</div>
      <div class="enemy-rank ${alive.length === 3 ? 'three-enemies' : ''} ${boss ? 'boss-rank' : ''}">${c.enemies.map((enemy) => `<button class="enemy-unit ${enemy.hp <= 0 ? 'dead' : ''} ${enemy.boss ? 'boss-unit' : ''}" id="${enemy.uid}" data-action="target" data-target="${enemy.uid}" aria-label="Target ${enemy.name}, ${enemy.hp} health">${enemy.hp > 0 ? renderEnemyIntentBadge(enemy) : '<div class="vanquished">SILENCED</div>'}${Brine.creatureArt(enemy.art)}<span class="enemy-name">${enemy.name}${enemy.boss ? `<small>PHASE ${enemy.phase === 1 ? 'I · THE SLEEPING CHIME' : 'II · THE CRACKED CHIME'}</small>` : ''}</span><div class="enemy-health"><i style="width:${enemy.hp / enemy.maxHp * 100}%"></i><span>♥ ${enemy.hp} / ${enemy.maxHp}${enemy.block ? ` <b>◇ ${enemy.block}</b>` : ''}</span></div>${Brine.renderStatusIcons(enemy)}</button>`).join('')}</div>
    </div>
    <div class="turn-strip"><span class="turn-name"><i></i>${c.busy ? 'ENEMY TURN' : 'YOUR TURN'} <b>${String(c.turn).padStart(2, '0')}</b></span><span class="combat-log">${selected ? 'CHOOSE A TARGET FOR ' + Brine.cardDefinition(selected).name.toUpperCase() : c.log}</span><span class="intent-hint">${selected ? 'ESC · CANCEL' : 'INTENTS RESOLVE ON END TURN'}</span></div>
    <div class="hand-zone"><aside class="energy-column">${Brine.renderEnergyOrb(c)}<button class="exhaust-count" data-action="pile" data-pile="exhausted">EXHAUST ${c.exhausted.length}</button></aside>
      <div class="hand" style="--hand-count:${c.hand.length}">${c.hand.map((card, i) => Brine.renderPlayableCard(card, { selected: c.selected, energy: c.energy, hotkey: i + 1, tilt: (i - (c.hand.length - 1) / 2) * 1.2 })).join('')}${c.hand.length ? '' : `<div class="empty-hand">${c.busy ? 'THE DEEP TAKES ITS TURN' : 'YOUR LANTERN NEEDS A BREATH'}<small>End your turn to draw five cards.</small></div>`}</div>
      <aside class="turn-column">${Brine.renderDeckPiles(c)}<button class="end-turn" data-action="end-turn" ${c.busy ? 'disabled' : ''}>${c.busy ? 'WAIT…' : 'END TURN'}<span>${c.busy ? 'THE DROWNED ADVANCE' : 'E / SPACE  →'}</span></button></aside>
    </div>
    <footer class="combat-footer"><span><kbd>1</kbd>–<kbd>9</kbd> SELECT CARD <i>·</i> CLICK ENEMY TO STRIKE <i>·</i> <kbd>ESC</kbd> CANCEL</span><span>EVERY LIGHT CASTS A SHADOW.</span></footer>
  </div>`;
}

Object.assign(Brine, { renderCombatScreen, renderEnemyIntentBadge });
