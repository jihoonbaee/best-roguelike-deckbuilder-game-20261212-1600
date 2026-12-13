function renderVictoryReward(run) {
  const reward = run.reward;
  return `<div class="reward-screen ${reward.relics.length ? 'elite-rewards' : ''}"><div class="reward-heading"><span class="eyebrow">ENCOUNTER WON · DEPTH ${(run.floor + 1) * 40} M</span><h1>THE DEEP <em>YIELDS.</em></h1><p>Take a new instrument of survival.</p><div class="reward-currency"><span>◈ <strong>+${reward.gold}</strong> GOLD SALVAGED</span><span>▤ <strong>${run.deck.length}</strong> CARDS IN DECK</span></div></div>
    <div class="reward-cards">${reward.cards.map((card, index) => `<div class="reward-option ${reward.chosen ? 'chosen' : ''} ${reward.selectedIndex === index ? 'reward-taken' : ''}">${Brine.renderPlayableCard(card, { action: 'reward', index })}<span class="reward-card-label">${reward.chosen ? reward.selectedIndex === index ? '✓ ADDED TO YOUR DECK' : 'LEFT IN THE DEEP' : 'CHOOSE THIS CARD'}</span></div>`).join('')}</div>
    ${reward.relics.length ? `<div class="relic-reward"><span class="eyebrow">ELITE TREASURE · CHOOSE A RELIC</span>${reward.relics.map((id) => `<button class="relic-choice" data-action="relic" data-relic="${id}" ${reward.relicChosen ? 'disabled' : ''}><b>${Brine.RELIC_POOL[id].icon}</b><span><strong>${Brine.RELIC_POOL[id].name}</strong><small>${Brine.RELIC_POOL[id].text}</small></span></button>`).join('')}</div>` : '<div class="reward-whisper">A little stronger. A little deeper.</div>'}
    <div class="reward-footer"><span>${reward.chosen ? 'YOUR DECK HAS GROWN. THE DESCENT CONTINUES.' : 'CHOOSE 1 CARD · OR KEEP YOUR DECK LEAN'}</span><button class="primary-button" data-action="reward-continue">${reward.chosen ? 'CONTINUE DESCENT' : 'SKIP & CONTINUE'} →</button></div></div>`;
}

Object.assign(Brine, { renderVictoryReward });
