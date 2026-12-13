function svgFrame(body, viewBox = '0 0 240 240', className = '') {
  return `<svg viewBox="${viewBox}" class="${className}" aria-hidden="true">${body}</svg>`;
}

function lanternDiverArt() {
  return svgFrame(`
    <ellipse cx="119" cy="254" rx="75" ry="13" fill="#030e15"/>
    <path d="M99 145 69 214 63 246 91 247 109 209 116 173 133 213 142 247 171 247 159 203 145 145" fill="#102d38" stroke="#62958b" stroke-width="3"/>
    <path d="m82 102-24 53 18 20 22-44 17 9 29-9 24 38 20-15-32-52-29-10" fill="#235052" stroke="#80b29c" stroke-width="3"/>
    <path d="M101 105 95 169 150 169 142 105" fill="#193e46" stroke="#a8b99b" stroke-width="3"/>
    <path d="M100 129h46m-49 22h52" stroke="#b4a580" stroke-width="5"/>
    <circle cx="122" cy="77" r="39" fill="#3d6260" stroke="#c3b68d" stroke-width="5"/>
    <circle cx="122" cy="78" r="27" fill="#09242d" stroke="#b9bd96" stroke-width="3"/>
    <path d="M108 64q20-9 29 9M108 86q13 9 26 0" fill="none" stroke="#75f5c9" stroke-width="3"/>
    <circle cx="113" cy="76" r="4" fill="#effbc1"/><circle cx="131" cy="76" r="4" fill="#effbc1"/>
    <path d="M92 53q-20-11-25 11t10 32" fill="none" stroke="#d3bc7e" stroke-width="5"/>
    <path d="m56 161-9 55m-8 0h22l-2-39H41Z" fill="#d7be7a" stroke="#f7dda0" stroke-width="2"/>
    <ellipse cx="49" cy="194" rx="24" ry="33" fill="#c6ffb4" opacity=".08"/>
    <path d="M48 181q-13 20 1 23 14-6-1-23" fill="#ceff97"/>
    <path d="m178 158 39-113 6 4-38 114m31-120 11-15 3 22" fill="#93baa5" stroke="#d6cba2" stroke-width="3"/>
    <path d="M87 109q-26 13-37 55" fill="none" stroke="#8b775c" stroke-width="6"/>
    <circle cx="122" cy="111" r="6" fill="#e9d29a"/>
  `, '0 0 250 280', 'diver-art');
}

function gutterAnglerArt() {
  return svgFrame(`
    <ellipse cx="120" cy="213" rx="83" ry="12" fill="#021217"/>
    <path d="M60 118 20 84 28 153 62 162M162 103l37-35 5 46 23 27-49 32" fill="#723d49" stroke="#f38f79" stroke-width="3"/>
    <path d="m57 101 26-27 47-11 41 25 23 44-15 53-55 20-58-19-22-38Z" fill="#334e50" stroke="#d6927c" stroke-width="3"/>
    <path d="M65 133q63-27 113 2l-12 42q-55 34-94-5Z" fill="#09171f" stroke="#edb1a0" stroke-width="3"/>
    <path d="m75 134 10 22 10-27 13 25 12-27 12 25 13-22 10 25 12-20m-85 39 9-17 13 23 11-22 13 23 13-24 10 17" fill="#f4dcc1"/>
    <circle cx="83" cy="110" r="12" fill="#fa825e"/><circle cx="85" cy="110" r="5" fill="#19282b"/>
    <path d="M121 67q-15-57 24-47l10 19" fill="none" stroke="#de9f80" stroke-width="4"/>
    <circle cx="157" cy="44" r="12" fill="#d9ffa0"/><circle cx="157" cy="44" r="24" fill="#d9ffa0" opacity=".1"/>
    <path d="m97 76 4-16 14 11m26 5 13-16 5 25M59 164l-9 20 23-6m79 15 13 18 9-27" fill="#e38d77"/>
    <path d="m69 101 7-8m74 7 11 8m-23 80-21 3" stroke="#6da397" stroke-width="3"/>
  `, '0 0 240 230', 'creature-art');
}

function saltSentinelArt() {
  return svgFrame(`
    <ellipse cx="120" cy="218" rx="77" ry="10" fill="#021217"/>
    <path d="m79 154-10 54h34l15-48 9 48h34l-9-64" fill="#18383c" stroke="#8ba796" stroke-width="3"/>
    <path d="M76 79 52 109 61 163 89 150 101 107m60-26 27 25-8 60-29-21-7-40" fill="#2f5955" stroke="#9fbaa0" stroke-width="3"/>
    <path d="m87 83-2 77 67 2 1-79-26-15Z" fill="#294a47" stroke="#c0c3a1" stroke-width="4"/>
    <path d="M94 104h50m-48 20h45m-42 18h38" stroke="#8faa8b" stroke-width="4"/>
    <path d="m98 34-10 25 9 30 43-1 13-27-14-28Z" fill="#4a6960" stroke="#c2c3a0" stroke-width="4"/>
    <path d="M95 58h50l-5 16h-39Z" fill="#08282b"/><path d="M106 64h28" stroke="#c6ffbf" stroke-width="5"/>
    <path d="M102 35 91 12l22 16 9-22 9 23 21-14-13 25" fill="#8aab91" stroke="#d9d0a5" stroke-width="2"/>
    <path d="m52 124-25 65 32 17 33-57Z" fill="#356d60" stroke="#b0d1aa" stroke-width="4"/>
    <path d="m45 147 23 10m-28 3 23 12m-27 3 20 10" stroke="#73b89a" stroke-width="3"/>
    <path d="m178 124 19 78m-11-24-13 15 26 14 14-26m-17-13-1-23" fill="none" stroke="#bbbc9c" stroke-width="6"/>
    <path d="m74 91 4-15m73 22 10-16M74 188l-9 14" stroke="#78d9ab" stroke-width="3"/>
  `, '0 0 240 230', 'creature-art');
}

function drownedChoirArt() {
  return svgFrame(`
    <ellipse cx="120" cy="218" rx="74" ry="10" fill="#021217"/>
    <path d="m111 67-35 55-23 91 32-16 17 17 16-17 19 20 18-17 30 17-20-96-32-54" fill="#443e69" stroke="#b4a0d2" stroke-width="3"/>
    <path d="m110 90-12 67 12 31m20-97 14 57-12 43m-43-52-19 48m87-40 15 42" fill="none" stroke="#7d72aa" stroke-width="3"/>
    <path d="M82 70q1-59 38-62 43 9 45 64l-28 31-32-1Z" fill="#342b54" stroke="#b8a3ce" stroke-width="3"/>
    <path d="M98 49q23-24 44 1l-5 36-17 13-18-16Z" fill="#d4c9be"/>
    <path d="m102 57 12 4-4 9m27-13-12 4 4 9" fill="#594c7c"/>
    <ellipse cx="120" cy="81" rx="6" ry="11" fill="#39304d"/>
    <path d="m83 113-33 20-15-11m120-7 36 22 14-13" fill="none" stroke="#c7b5cb" stroke-width="8"/>
    <path d="M30 85h18v25H30Zm167-17h17v27h-17ZM14 161h14v22H14Z" fill="none" stroke="#bd96f1" stroke-width="3"/>
    <circle cx="39" cy="111" r="5" fill="#bd96f1"/><circle cx="206" cy="98" r="5" fill="#bd96f1"/>
    <circle cx="120" cy="123" r="9" fill="#bb99f3"/><circle cx="120" cy="123" r="23" fill="#bb99f3" opacity=".1"/>
  `, '0 0 240 230', 'creature-art');
}

function hollowBellBossArt() {
  return svgFrame(`
    <ellipse cx="215" cy="331" rx="173" ry="17" fill="#010e13"/>
    <path d="M117 35 99 1m35 26L128 0m170 37 19-37m-39 25 9-25" stroke="#8e9a83" stroke-width="8"/>
    <path d="M156 65q60-29 118 0" fill="none" stroke="#d9be7f" stroke-width="7"/>
    <path d="m115 137-44 59-20 91 33-8 19-65 42-37m160-43 46 50 30 96-38 5-21-63-38-44" fill="#254c49" stroke="#acb093" stroke-width="4"/>
    <path d="M106 234q24-77 32-138 5-43 76-47 75 5 83 51 7 61 36 134l34 42q-150 72-304 0Z" fill="#5d6654" stroke="#d4bd83" stroke-width="5"/>
    <path d="M135 225q28-90 29-133m124 133q-30-88-29-133M188 87l-9 151m60-151 12 151" stroke="#8c9673" stroke-width="7"/>
    <path d="M115 229q103 47 203 0m-222 26q120 57 242 0" fill="none" stroke="#d6bd83" stroke-width="7"/>
    <path d="m182 132 28 9 29-9 10 43-35 38-35-36Z" fill="#071e25" stroke="#acb28e" stroke-width="3"/>
    <path d="m187 148 19 9m33-9-18 9" stroke="#e8ffad" stroke-width="6"/>
    <path d="M203 180q11-11 22 0" fill="none" stroke="#e6fba5" stroke-width="4"/>
    <path d="M159 91 133 58l37 14 12-43 24 33 28-40 11 43 42-13-19 37" fill="#7d8b68" stroke="#dbc88c" stroke-width="4"/>
    <path d="m233 65-18 34 12 20-19 24 11 33-15 31 11 30-15 24" fill="none" stroke="#d9fba3" stroke-width="4"/>
    <path d="m180 292 16 37h33l18-38" fill="#a7a581" stroke="#e4cc8d" stroke-width="4"/>
    <path d="m85 285-15 39m273-37 13 35" stroke="#708a75" stroke-width="6"/>
    <circle cx="213" cy="163" r="84" fill="#dbff9c" opacity=".025"/>
  `, '0 0 430 350', 'boss-art');
}

function cardSymbolArt(symbol) {
  const drawings = {
    harpoon: '<path d="m38 84 52-55m-9 0h16v17M34 76l14 14m-9-5-10 11"/>',
    shield: '<path d="m64 19 32 13-5 36q-8 20-27 30-23-12-29-30l-4-36Z"/><path d="m48 58 12 13 24-29"/>',
    flare: '<path d="M64 17v18m0 57v18M17 64h18m57 0h18M30 30l13 13m43 43 13 13M30 98l13-13m43-43 13-13"/><path d="m64 39 9 17 18 8-18 9-9 18-9-18-18-9 18-8Z"/>',
    fangs: '<path d="m29 29 29 16-20 50 6-45Zm70 0L71 45l20 50-6-45Z"/>',
    lantern: '<path d="M51 32q0-24 13-24t13 24M43 36h42l9 61H34ZM43 103h42M49 39v53m30-53v53"/><path d="M64 50q-26 31 0 37 24-11 0-37Z"/>',
    wave: '<path d="M19 76q17-27 36 0t39 0l14-13M20 93q17-27 36 0t39 0M28 54q3-29 26-30t17 21q-10-8-17-1 2 12 20 12h23"/>',
    anchor: '<circle cx="64" cy="27" r="12"/><path d="M64 40v63M43 52h42M25 68q0 33 39 35 39-3 39-35m-89 8 12-11 11 12m56 0 11-12 12 11"/>',
    bloom: '<path d="M64 25q40-30 31 20 45 4 7 34 10 39-27 20-26 35-34-8-44 4-20-30-17-34 23-28Z"/><circle cx="64" cy="64" r="14"/>',
    soul: '<path d="M64 18q-36 30-34 55 2 28 34 30 34-5 34-32-3-25-34-53Z"/><path d="M49 63h1m27 0h1M54 81q11 8 20-1"/>',
    bell: '<path d="M42 50q0-26 22-26 23 0 23 26l6 32 12 13H23l12-13Zm12 47q10 23 21 0M57 23V13h15v10"/>',
  };
  return svgFrame(`<g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${drawings[symbol] || drawings.flare}</g>`, '0 0 128 128', 'card-symbol');
}

function creatureArt(kind) {
  return kind === 'angler' ? gutterAnglerArt() : kind === 'choir' ? drownedChoirArt() : kind === 'bell' ? hollowBellBossArt() : saltSentinelArt();
}

Object.assign(Brine, { lanternDiverArt, cardSymbolArt, creatureArt, hollowBellBossArt });
