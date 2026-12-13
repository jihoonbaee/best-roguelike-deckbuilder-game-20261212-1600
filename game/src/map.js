const ROOM_TYPES = {
  battle: { icon: '⚔', label: 'BATTLE', color: 'coral', detail: 'Defeat a patrol. Choose a card.' },
  elite: { icon: '♜', label: 'ELITE', color: 'violet', detail: 'A fierce guardian. A rare relic.' },
  rest: { icon: '✚', label: 'REST', color: 'mint', detail: 'Heal 24 HP or upgrade a card.' },
  shop: { icon: '◈', label: 'SHOP', color: 'gold', detail: 'Buy supplies. Refine your deck.' },
  event: { icon: '?', label: 'EVENT', color: 'blue', detail: 'The cathedral offers a bargain.' },
  boss: { icon: '♛', label: 'BOSS', color: 'gold', detail: 'Silence the Hollow Bell. End the run.' },
};

function generateRoomMap(random) {
  const layouts = [
    ['battle'], ['battle', 'event'], ['rest', 'elite', 'shop'],
    ['battle', 'event'], ['elite', 'shop', 'battle'], ['rest', 'event'], ['rest', 'battle'], ['boss'],
  ];
  const rows = layouts.map((types, floor) => types.map((type, lane) => ({
    id: `${floor}-${lane}`, floor, lane, type: floor > 0 && floor < 7 && random() < 0.18 && type === 'event' ? 'shop' : type,
    x: 72 + floor * 132, y: types.length === 1 ? 257 : types.length === 2 ? 166 + lane * 186 : 80 + lane * 178,
    visited: false, links: [],
  })));
  for (let floor = 0; floor < rows.length - 1; floor++) {
    for (const node of rows[floor]) {
      const next = rows[floor + 1];
      node.links = next.filter((n) => Math.abs(n.y - node.y) <= 200).map((n) => n.id);
      if (!node.links.length) node.links = [next[0].id];
    }
  }
  return rows.flat();
}

function reachableRooms(run) {
  if (!run.currentNode) return run.map.filter((n) => n.floor === 0);
  const current = run.map.find((n) => n.id === run.currentNode);
  return run.map.filter((n) => current.links.includes(n.id));
}

function bossNode(run) { return run.map.find((n) => n.type === 'boss'); }

Object.assign(Brine, { ROOM_TYPES, generateRoomMap, reachableRooms, bossNode });
