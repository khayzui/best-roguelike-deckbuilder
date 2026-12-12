// Emberfall UI rendering (HTML strings; main.js wires events).
import { cardById, cardDef, relicById, potionById } from './engine.js';
import { STATUSES } from './data.js';
import { sennaArt, enemyArt, cardIcon, nodeIcon, intentIcon } from './art.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function cardHtml(inst, opts = {}) {
  const def = cardDef(inst);
  const playable = opts.playable !== false;
  const key = opts.index != null ? `<span class="card-key">${opts.index + 1}</span>` : '';
  return `<div class="card rarity-${def.rarity} type-${def.type} ${playable ? '' : 'unplayable'} ${opts.selected ? 'selected' : ''}"
    ${opts.action ? `data-action="${opts.action}" data-index="${opts.index ?? ''}"` : ''} title="${esc(def.desc)}">
    <div class="card-cost">${def.cost}</div>${key}
    <div class="card-name">${esc(def.name)}${inst.up ? '+' : ''}</div>
    <div class="card-art">${cardIcon(def.type, 40)}</div>
    <div class="card-type">${def.type} · ${def.rarity}</div>
    <div class="card-desc">${esc(def.desc)}</div>
  </div>`;
}

function statusChips(list) {
  return list.filter(([, v]) => v > 0).map(([k, v]) =>
    `<span class="chip chip-${k}" title="${STATUSES[k]?.desc ?? ''}">${STATUSES[k]?.icon ?? ''} ${STATUSES[k]?.name ?? k} ${v}</span>`).join('');
}

function intentHtml(e) {
  const it = e.intent;
  let label = '';
  if (it.kind === 'attack') label = `${it.dmg}`;
  else if (it.kind === 'multi') label = `${it.dmg}×${it.hits}`;
  else if (it.kind === 'heavy') label = `${it.dmg}!`;
  else if (it.kind === 'block') label = `+${it.amt}`;
  else if (it.kind === 'buff') label = `+${it.str} Str`;
  else if (it.kind === 'debuff') label = it.effect === 'weak' ? 'Weak' : 'Vuln';
  else if (it.kind === 'charge') label = 'Charging…';
  return `<div class="intent intent-${it.kind}">${intentIcon(it.kind)}<span>${label}</span></div>`;
}

function enemyHtml(e, idx, selectedTarget) {
  const pct = Math.max(0, Math.round((e.hp / e.maxHp) * 100));
  const dead = e.hp <= 0;
  return `<div class="enemy ${dead ? 'dead' : ''} ${selectedTarget === idx ? 'targeted' : ''} ${e.boss ? 'boss' : ''} ${e.enraged ? 'enraged' : ''}"
    data-action="target" data-index="${idx}">
    ${intentHtml(e)}
    <div class="enemy-art">${enemyArt(e.kind, e.boss ? 150 : 110)}</div>
    <div class="enemy-name">${esc(e.name)}${e.enraged ? ' <span class="enrage-tag">ENRAGED</span>' : ''}</div>
    <div class="hpbar"><div class="hpfill" style="width:${pct}%"></div><span>${Math.max(0, e.hp)}/${e.maxHp}</span></div>
    <div class="enemy-status">${e.block > 0 ? `<span class="chip chip-block">🛡 ${e.block}</span>` : ''}${statusChips([['strength', e.strength], ['vulnerable', e.vuln], ['weak', e.weak], ['poison', e.poison]])}</div>
  </div>`;
}

export function hudHtml(state) {
  const run = state.run;
  if (!run) return `<div class="hud-title">🔥 Emberfall — The Last Hand Before Dawn</div>`;
  const relics = run.relics.map((id) => `<span class="relic" title="${esc(relicById(id).name)}: ${esc(relicById(id).desc)}">${relicById(id).icon}</span>`).join('');
  const potions = Array.from({ length: run.potionSlots }, (_, i) => {
    const p = run.potions[i];
    return p
      ? `<button class="potion" data-action="potion" data-index="${i}" title="${esc(potionById(p).name)}: ${esc(potionById(p).desc)}">${potionById(p).icon}</button>`
      : `<span class="potion empty">·</span>`;
  }).join('');
  return `<div class="hud-left">
      <span class="hud-hp">❤ ${run.hp}/${run.maxHp}</span>
      <span class="hud-gold">🪙 ${run.gold}</span>
      <span class="hud-floor">Floor ${run.floor + 1}/15</span>
      ${run.ascension ? `<span class="hud-asc">Ember ${run.ascension}</span>` : ''}
      <span class="hud-score">Score ${run.score}</span>
    </div>
    <div class="hud-mid">${relics || '<span class="dim">no relics yet</span>'}</div>
    <div class="hud-right">${potions}
      <button data-action="deck">Deck (${run.deck.length})</button>
      <button data-action="map">Map</button>
      <button data-action="mute">${state.muted ? '🔇' : '🔊'}</button>
    </div>`;
}

export function titleHtml(state) {
  const L = state.ledger;
  const asc = state.ascension ?? 0;
  return `<div class="screen title-screen">
    <div class="title-art">${sennaArt(170)}</div>
    <h1>Emberfall</h1>
    <h2>The Last Hand Before Dawn</h2>
    <p class="story">Senna, last card-reader of the Ember Ferry, climbs the Sunken Spire to win back the First Light from the Ashen Regent — before the midnight bell tolls. Fifteen floors. One deck. No second dawn.</p>
    <div class="title-controls">
      <label>Seed <input id="seed-input" value="${esc(state.seed)}" maxlength="24"></label>
      ${L.ascension > 0 ? `<label>Ember level <select id="asc-input">${Array.from({ length: L.ascension + 1 }, (_, i) => `<option value="${i}" ${i === asc ? 'selected' : ''}>${i}</option>`).join('')}</select></label>` : ''}
      <button class="big-btn" data-action="start">▶ Start Run</button>
      <button data-action="howto">How to Play</button>
    </div>
    <div class="ledger">
      <h3>📖 Ferryman's Ledger</h3>
      <div class="ledger-grid">
        <span>Runs <b>${L.runs}</b></span><span>Wins <b>${L.wins}</b></span>
        <span>Best score <b>${L.bestScore}</b></span><span>Best floor <b>${L.bestFloor}</b></span>
        <span>Kills <b>${L.kills}</b></span><span>Elite kills <b>${L.eliteKills}</b></span>
        <span>Cards unlocked <b>${L.unlocked.length}/12</b></span><span>Ember ascension <b>${L.ascension}/5</b></span>
      </div>
    </div>
    ${state.showHowto ? `<div class="howto">
      <h3>How to Play</h3>
      <p>Each turn you draw 5 cards and gain 3 ⚡ Energy. Play cards with mouse or keys <b>1–9</b>, click an enemy to target it, press <b>E</b> to end your turn. Enemies telegraph their next move with intent badges — block the heavy blows, punish the charges.</p>
      <p>Win fights to draft new cards, take relics from elites, rest to heal or upgrade, and reach floor 15 to face the Ashen Regent. <b>Vulnerable</b> takes +50% damage, <b>Weak</b> deals −25%, <b>Poison</b> ticks down each turn, <b>Thorns</b> bite back, <b>Block</b> resets every turn. Keys: <b>M</b> map, <b>D</b> deck, <b>Esc</b> cancel.</p>
    </div>` : ''}
  </div>`;
}

export function mapHtml(state) {
  const run = state.run;
  const W = 720, H = 560;
  const pos = (n) => ({ x: 90 + n.col * 180, y: H - 30 - n.floor * ((H - 60) / 14) });
  let lines = '';
  for (const n of Object.values(run.map.byId)) {
    for (const nx of n.next) {
      const a = pos(n), b = pos(run.map.byId[nx]);
      const taken = run.path.includes(n.id) && run.path.includes(nx);
      lines += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="map-line ${taken ? 'taken' : ''}"/>`;
    }
  }
  let nodes = '';
  for (const n of Object.values(run.map.byId)) {
    const p = pos(n);
    const avail = run.available.includes(n.id) && run.phase === 'map';
    const here = run.nodeId === n.id;
    nodes += `<g class="map-node ${avail ? 'avail' : ''} ${n.visited ? 'visited' : ''} ${here ? 'here' : ''}" ${avail ? `data-action="node" data-index="${n.id}"` : ''} transform="translate(${p.x - 22},${p.y - 22})">
      <circle cx="22" cy="22" r="21" class="node-bg type-${n.type}"/>
      <g transform="translate(8,8)">${nodeIcon(n.type, 28)}</g>
    </g>`;
  }
  return `<div class="screen map-screen">
    <h2>The Sunken Spire — choose your path</h2>
    <div class="map-wrap"><svg viewBox="0 0 ${W} ${H}" class="map-svg">${lines}${nodes}</svg>
    <div class="map-legend">
      <span>${nodeIcon('fight', 18)} Fight</span><span>${nodeIcon('elite', 18)} Elite</span>
      <span>${nodeIcon('shop', 18)} Shop</span><span>${nodeIcon('rest', 18)} Rest</span>
      <span>${nodeIcon('event', 18)} Event</span><span>${nodeIcon('treasure', 18)} Treasure</span>
      <span>${nodeIcon('boss', 18)} The Ashen Regent</span>
    </div></div>
    <p class="dim">Glowing nodes are reachable. The gold path is the one you climbed. Every road ends at the Regent.</p>
  </div>`;
}

export function combatHtml(state) {
  const run = state.run;
  const c = run.combat;
  const enemies = c.enemies.map((e, i) => enemyHtml(e, i, state.target)).join('');
  const hand = c.hand.map((inst, i) => {
    const def = cardDef(inst);
    return cardHtml(inst, { index: i, playable: def.cost <= c.energy, action: 'card', selected: state.selectedCard === i });
  }).join('');
  const floaters = c.floaters.slice(-6).map((f) => `<span class="floater floater-${f.kind}">${esc(f.text)}</span>`).join('');
  const powers = c.powers.length ? `<div class="powers">Powers: ${c.powers.map((p) => `<span class="chip chip-power">${esc(Object.keys(p).join(' '))}</span>`).join('')}</div>` : '';
  return `<div class="screen combat-screen">
    <div class="combat-top">
      <div class="player-panel">
        <div class="player-art">${sennaArt(110)}</div>
        <div class="player-name">Senna</div>
        <div class="hpbar player"><div class="hpfill" style="width:${Math.round((run.hp / run.maxHp) * 100)}%"></div><span>❤ ${run.hp}/${run.maxHp}</span></div>
        <div class="player-status">${c.playerBlock > 0 ? `<span class="chip chip-block">🛡 Block ${c.playerBlock}</span>` : ''}${statusChips([['strength', c.playerStr], ['vulnerable', c.playerVuln], ['weak', c.playerWeak], ['thorns', c.playerThorns]])}</div>
        <div class="energy-orb">⚡<b>${c.energy}</b><small>/${c.maxEnergy}</small></div>
        ${powers}
      </div>
      <div class="enemies">${enemies}</div>
    </div>
    <div class="floaters">${floaters}</div>
    <div class="combat-bottom">
      <div class="piles">
        <span>🂠 Draw ${c.drawPile.length}</span><span>🗑 Discard ${c.discard.length}</span><span>🔥 Exhaust ${c.exhaust.length}</span>
      </div>
      <div class="hand">${hand || '<p class="dim">No cards in hand.</p>'}</div>
      <button class="end-turn" data-action="end-turn">End Turn<br><small>Turn ${c.turn} · E</small></button>
    </div>
    <div class="combat-log">${run.log.slice(-3).map((l) => `<div>${esc(l)}</div>`).join('')}</div>
  </div>`;
}

export function rewardHtml(state) {
  const run = state.run;
  const r = run.reward;
  const cards = r.cards.map((id, i) => cardHtml({ id, up: false }, { index: i, action: 'reward-card' })).join('');
  return `<div class="screen reward-screen">
    <h2>Victory!</h2>
    <p class="reward-gold">🪙 +${r.gold} gold${r.relic ? ` · Relic: ${relicById(r.relic).icon} <b>${esc(relicById(r.relic).name)}</b> — ${esc(relicById(r.relic).desc)}` : ''}${r.potion ? ` · Potion: ${potionById(r.potion).icon} ${esc(potionById(r.potion).name)}` : ''}</p>
    <h3>Choose a card for your deck</h3>
    <div class="reward-cards">${cards}</div>
    <button class="big-btn" data-action="reward-skip">Skip card</button>
  </div>`;
}

export function shopHtml(state) {
  const run = state.run;
  const s = run.shop;
  const cardRow = s.cards.map((it, i) => it.sold
    ? `<div class="shop-slot sold">Sold</div>`
    : `<div class="shop-slot">${cardHtml({ id: it.id, up: false }, {})}<button data-action="buy-card" data-index="${i}" ${run.gold < it.price ? 'disabled' : ''}>Buy · ${it.price}g</button></div>`).join('');
  const relicRow = s.relics.map((it, i) => it.sold
    ? `<div class="shop-item sold">Sold</div>`
    : `<div class="shop-item"><span class="shop-icon">${relicById(it.id).icon}</span><div><b>${esc(relicById(it.id).name)}</b><br><small>${esc(relicById(it.id).desc)}</small></div><button data-action="buy-relic" data-index="${i}" ${run.gold < it.price ? 'disabled' : ''}>${it.price}g</button></div>`).join('');
  const potionRow = s.potions.map((it, i) => it.sold
    ? `<div class="shop-item sold">Sold</div>`
    : `<div class="shop-item"><span class="shop-icon">${potionById(it.id).icon}</span><div><b>${esc(potionById(it.id).name)}</b><br><small>${esc(potionById(it.id).desc)}</small></div><button data-action="buy-potion" data-index="${i}" ${run.gold < it.price ? 'disabled' : ''}>${it.price}g</button></div>`).join('');
  return `<div class="screen shop-screen">
    <h2>🪙 The Ember Market — you have ${run.gold} gold</h2>
    <div class="shop-cards">${cardRow}</div>
    <div class="shop-cols"><div><h3>Relics</h3>${relicRow}</div><div><h3>Potions</h3>${potionRow}</div></div>
    <div class="shop-actions">
      <button data-action="shop-remove-mode" ${s.removed || run.gold < s.removePrice ? 'disabled' : ''}>Remove a card · ${s.removePrice}g</button>
      <button class="big-btn" data-action="leave-shop">Leave</button>
    </div>
    ${state.shopRemoveMode ? `<h3>Choose a card to remove</h3><div class="deck-grid">${run.deck.map((c, i) => cardHtml(c, { index: i, action: 'shop-remove' })).join('')}</div>` : ''}
  </div>`;
}

export function restHtml(state) {
  const run = state.run;
  return `<div class="screen rest-screen">
    <h2>🏕 A quiet landing</h2>
    <p>The ferry lantern burns low. Rest, or sharpen a card for the climb ahead. (HP ${run.hp}/${run.maxHp})</p>
    <div class="rest-actions">
      <button class="big-btn" data-action="rest-heal">Rest — heal 35%</button>
      <button class="big-btn" data-action="rest-upgrade-mode">Upgrade a card</button>
    </div>
    ${state.restUpgradeMode ? `<h3>Choose a card to upgrade</h3><div class="deck-grid">${run.deck.map((c, i) => c.up ? '' : cardHtml(c, { index: i, action: 'rest-upgrade' })).join('')}</div>` : ''}
  </div>`;
}

export function eventHtml(state) {
  const ev = state.run.event;
  return `<div class="screen event-screen">
    <h2>❓ ${esc(ev.def.name)}</h2>
    <p class="event-text">${esc(ev.def.text)}</p>
    ${ev.resolved
      ? `<p class="event-out">${esc(ev.resolved)}</p><button class="big-btn" data-action="leave-event">Continue</button>`
      : `<div class="event-choices">${ev.def.choices.map((ch, i) => `<button class="choice-btn" data-action="event-choice" data-index="${i}">${esc(ch.label)}</button>`).join('')}</div>`}
  </div>`;
}

export function treasureHtml(state) {
  return `<div class="screen treasure-screen">
    <h2>💎 A drowned strongbox</h2>
    <p>Something glints inside the rusted chest — gold, and maybe more.</p>
    <button class="big-btn" data-action="open-treasure">Open it</button>
  </div>`;
}

export function endHtml(state) {
  const run = state.run;
  const won = run.phase === 'victory';
  return `<div class="screen end-screen ${won ? 'won' : 'lost'}">
    <h1>${won ? '🌅 The First Light Returns' : '🌑 The Bell Tolls'}</h1>
    <p>${won
      ? 'The Ashen Regent shatters like cooling glass. Senna raises the First Light over the Ember Ferry as dawn breaks the spire open. You win!'
      : `Senna's lantern gutters out on floor ${run.floor + 1}. The spire keeps its light — this time.`}</p>
    <div class="score-grid">
      <span>Final score <b>${run.score}</b></span><span>Floor reached <b>${run.floor + 1}/15</b></span>
      <span>Kills <b>${run.kills}</b></span><span>Elite kills <b>${run.eliteKills}</b></span>
      <span>Gold <b>${run.gold}</b></span><span>Deck size <b>${run.deck.length}</b></span>
      <span>Relics <b>${run.relics.length}</b></span><span>Seed <b>${esc(run.seed)}</b></span>
    </div>
    <button class="big-btn" data-action="to-title">Back to Title</button>
  </div>`;
}

export function deckOverlayHtml(state) {
  const run = state.run;
  const counts = {};
  for (const c of run.deck) counts[c.id + (c.up ? '+' : '')] = (counts[c.id + (c.up ? '+' : '')] ?? 0) + 1;
  return `<div class="overlay"><div class="overlay-box">
    <h2>Your Deck (${run.deck.length} cards)</h2>
    <div class="deck-grid">${run.deck.map((c) => cardHtml(c, {})).join('')}</div>
    <button class="big-btn" data-action="close-overlay">Close (Esc)</button>
  </div></div>`;
}

export function mapOverlayHtml(state) {
  return `<div class="overlay"><div class="overlay-box wide">${mapHtml({ ...state, run: state.run })}<button class="big-btn" data-action="close-overlay">Close (Esc)</button></div></div>`;
}
