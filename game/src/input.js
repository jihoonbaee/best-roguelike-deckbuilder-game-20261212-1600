function installDeckbuilderControls() {
  document.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-action]');
    if (!button || button.disabled) return;
    await Brine.dispatchAction(button.dataset.action, button.dataset);
  });
  document.addEventListener('keydown', async (event) => {
    if (event.repeat || !Brine.run) return;
    if (event.key === 'Escape') {
      document.getElementById('overlay').innerHTML = '';
      if (Brine.run.combat) Brine.run.combat.selected = null;
      Brine.render();
    }
    if (document.getElementById('overlay').innerHTML) return;
    if (Brine.run.screen === 'combat' && (event.code === 'Space' || event.key.toLowerCase() === 'e')) {
      event.preventDefault();
      await Brine.dispatchAction('end-turn');
    }
    if (Brine.run.screen === 'combat' && /^[1-9]$/.test(event.key)) {
      const card = Brine.run.combat.hand[Number(event.key) - 1];
      if (card) await Brine.dispatchAction('card', { uid: card.uid });
    }
    if (event.key.toLowerCase() === 'm') await Brine.dispatchAction('map');
  });
}

Brine.installDeckbuilderControls = installDeckbuilderControls;
