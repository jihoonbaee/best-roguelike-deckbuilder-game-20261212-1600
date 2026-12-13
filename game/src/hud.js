function renderRunHUD(run) {
  document.getElementById('hud').innerHTML = `
    <button class="wordmark" data-action="map" aria-label="BRINEWAKE — open route"><span class="brand-mark">♧</span><span>BRINEWAKE<small>KEEP THE LAST LIGHT</small></span></button>
    <div class="hud-vitals"><span class="heart">♥</span><strong>${run.hp}<span> / ${run.maxHp}</span></strong><div class="hud-hp"><i style="width:${run.hp / run.maxHp * 100}%"></i></div></div>
    <div class="hud-gold"><span>◈</span><strong>${run.gold}</strong><small>GOLD</small></div>
    <button class="hud-deck" data-action="deck"><span>▤</span><strong>${run.deck.length}</strong><small>DECK</small></button>
    <div class="relics">${run.relics.map((id) => `<span class="relic" title="${Brine.RELIC_POOL[id].name}: ${Brine.RELIC_POOL[id].text}">${Brine.RELIC_POOL[id].icon}</span>`).join('')}<span class="relic-label">${run.relics.length ? 'RELICS' : 'THE LAST DIVER'}</span></div>
    <button class="icon-button" data-action="sound" aria-label="Toggle sound">${Brine.isMuted() ? '♪ OFF' : '♪ ON'}</button>
    <button class="icon-button help-button" data-action="help" aria-label="How to play">?</button>`;
}

function renderEnergyOrb(combat) {
  return `<div class="energy-orb ${combat.energy === 0 ? 'empty' : ''}"><span class="energy-spark">ϟ</span><strong>${combat.energy}</strong><span class="energy-max">/ ${combat.maxEnergy}</span></div><div class="energy-label">LIGHT<span>ENERGY / TURN</span></div>`;
}

function renderDeckPiles(combat) {
  return `<button class="pile draw-pile" data-action="pile" data-pile="draw"><span class="pile-art">▤</span><strong>${combat.draw.length}</strong><span>DRAW PILE</span></button>
  <button class="pile discard-pile" data-action="pile" data-pile="discard"><span class="pile-art">▱</span><strong>${combat.discard.length}</strong><span>DISCARD</span></button>`;
}

function renderStatusIcons(unit) {
  return `<div class="statuses">${[
    ['strength', '↑', 'STRENGTH', 'gold'], ['expose', '◎', 'EXPOSED', 'coral'], ['weak', '↓', 'WEAK', 'violet'],
    ['poison', '✺', 'BRINE', 'mint'], ['engine', '♨', 'LANTERN', 'gold'], ['beacon', '✦', 'BEACON', 'gold'], ['thorns', '✷', 'THORNS', 'mint'], ['retain', '⚓', 'RETAIN', 'blue'],
  ].filter(([key]) => unit[key] > 0).map(([key, icon, label, color]) => `<span class="status ${color}" title="${label}">${icon} ${unit[key]}<small>${label}</small></span>`).join('')}</div>`;
}

Object.assign(Brine, { renderRunHUD, renderEnergyOrb, renderDeckPiles, renderStatusIcons });
