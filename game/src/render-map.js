function renderBranchingRoomMap(run) {
  const reachable = Brine.reachableRooms(run).map((n) => n.id);
  const paths = run.map.flatMap((node) => node.links.map((id) => {
    const to = run.map.find((n) => n.id === id);
    const active = node.id === run.currentNode && reachable.includes(to.id);
    const completed = node.visited && to.visited;
    return `<path class="map-link ${active ? 'reachable-link' : ''} ${completed ? 'traveled-link' : ''}" d="M${node.x} ${node.y} C${node.x + 65} ${node.y},${to.x - 65} ${to.y},${to.x} ${to.y}"/>`;
  })).join('');
  const inCombat = run.combat && run.screen === 'map' && run.mapPeek;
  return `<div class="map-screen"><div class="page-heading"><div><span class="eyebrow">BRANCHING ROOM MAP · EIGHT FLOORS</span><h1>THE <em>DESCENT.</em></h1><p>Choose your path. Silence the bell below.</p></div><div class="map-progress"><strong>${String(run.stats.floors).padStart(2, '0')}<small>/ 08</small></strong><span>FLOORS DESCENDED</span></div></div>
    <div class="map-legend">${Object.values(Brine.ROOM_TYPES).filter((t) => t.label !== 'BOSS').map((t) => `<span class="${t.color}"><b>${t.icon}</b>${t.label}</span>`).join('')}<span class="legend-reachable"><i></i> REACHABLE</span></div>
    <div class="map-board"><div class="floor-labels">${Array.from({ length: 8 }, (_, i) => `<span>${i === 7 ? 'THE ABYSS' : 'FLOOR ' + String(i + 1).padStart(2, '0')}</span>`).join('')}</div><svg class="map-paths" viewBox="0 0 1100 520" aria-hidden="true">${paths}</svg>
      ${run.map.map((node) => {
        const type = Brine.ROOM_TYPES[node.type];
        const canEnter = reachable.includes(node.id) && !inCombat;
        return `<button class="map-node ${type.color} ${node.visited ? 'visited' : ''} ${canEnter ? 'reachable' : ''} ${node.type === 'boss' ? 'boss-node' : ''} ${run.currentNode === node.id ? 'current-node' : ''}" style="left:${node.x}px;top:${node.y + 25}px" data-action="room" data-node="${node.id}" ${canEnter ? '' : 'disabled'} title="${type.detail}"><span class="node-shape"><b>${node.visited ? '✓' : type.icon}</b></span><strong>${type.label}</strong>${node.type === 'boss' ? '<small>THE HOLLOW BELL</small>' : ''}${canEnter ? '<span class="node-enter">ENTER ↓</span>' : ''}</button>`;
      }).join('')}
    </div><footer class="map-footer"><span class="map-location">⚓ ${run.currentNode ? 'YOUR PATH IS WRITTEN IN SALT.' : 'THE CATHEDRAL IS WAITING.'}</span><span>${inCombat ? '<button class="primary-button" data-action="return-combat">RETURN TO COMBAT →</button>' : 'CLICK A GLOWING ROOM TO DESCEND →'}</span></footer></div>`;
}

Object.assign(Brine, { renderBranchingRoomMap });
