function renderPlayableCard(card, options = {}) {
  const d = Brine.cardDefinition(card);
  const selected = options.selected === card.uid;
  const locked = options.energy !== undefined && options.energy < d.cost;
  return `<button class="card ${d.type} ${selected ? 'selected' : ''} ${locked ? 'unaffordable' : ''} ${card.upgraded ? 'upgraded' : ''}" data-action="${options.action || 'card'}" data-uid="${card.uid}" ${options.index !== undefined ? `data-index="${options.index}"` : ''} aria-label="${d.name}, ${d.cost} energy. ${d.text.replace(/<[^>]*>/g, ' ')}" style="--tilt:${options.tilt || 0}deg">
    <span class="cost-gem">${d.cost}</span>
    <span class="card-name">${d.name}</span>
    <span class="card-illustration"><span class="art-ring"></span>${Brine.cardSymbolArt(d.art)}</span>
    <span class="type-band">${d.type}${d.exhaust ? ' · EXHAUST' : ''}</span>
    <span class="card-text">${d.text}</span>
    <span class="card-flavor">${d.tag}</span>
    ${options.hotkey ? `<span class="card-key">${options.hotkey}</span>` : ''}
  </button>`;
}

function renderDeckInspector(run, mode = 'deck') {
  const c = run.combat;
  const cards = mode === 'draw' ? c.draw : mode === 'discard' ? c.discard : mode === 'exhausted' ? c.exhausted : run.deck;
  document.getElementById('overlay').innerHTML = `<div class="modal-shade"><section class="deck-modal"><div class="modal-header"><div><span class="eyebrow">YOUR INVENTORY</span><h2>${mode === 'deck' ? 'THE DIVER’S DECK' : mode.toUpperCase() + ' PILE'} <em>${cards.length}</em></h2></div><button class="small-button" data-action="close">CLOSE · ESC</button></div><div class="deck-grid">${cards.map((card) => Brine.renderPlayableCard(card, { action: mode === 'upgrade' ? 'upgrade' : 'inspect' })).join('') || '<p class="empty-pile">The water is still. This pile is empty.</p>'}</div></section></div>`;
}

Object.assign(Brine, { renderPlayableCard, renderDeckInspector });
