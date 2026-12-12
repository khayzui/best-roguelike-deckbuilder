// Emberfall engine: pure game logic, no DOM. Deterministic per seed.
import { makeRng } from './rng.js';
import { CARDS, STARTER_DECK, ENEMIES, ELITES, BOSS, RELICS, POTIONS, EVENTS } from './data.js';

export const cardById = (id) => CARDS.find((c) => c.id === id);
export const relicById = (id) => RELICS.find((r) => r.id === id);
export const potionById = (id) => POTIONS.find((p) => p.id === id);

export function cardDef(inst) {
  const base = cardById(inst.id);
  if (!inst.up) return base;
  return { ...base, ...base.up, up: base.up };
}

export function freshLedger() {
  return { runs: 0, wins: 0, bestScore: 0, bestFloor: 0, kills: 0, eliteKills: 0, unlocked: [], ascension: 0 };
}

export function loadLedger(storage) {
  try {
    const raw = storage?.getItem('emberfall-ledger');
    if (raw) return { ...freshLedger(), ...JSON.parse(raw) };
  } catch { /* storage unavailable */ }
  return freshLedger();
}

export function saveLedger(storage, ledger) {
  try { storage?.setItem('emberfall-ledger', JSON.stringify(ledger)); } catch { /* ignore */ }
}

export function recordRunEnd(ledger, run) {
  ledger.runs += 1;
  if (run.phase === 'victory') ledger.wins += 1;
  ledger.bestScore = Math.max(ledger.bestScore, run.score);
  ledger.bestFloor = Math.max(ledger.bestFloor, run.floor + 1);
  ledger.kills += run.kills;
  ledger.eliteKills += run.eliteKills;
  ledger.ascension = Math.min(5, ledger.wins);
  const locked = CARDS.filter((c) => c.unlock && !ledger.unlocked.includes(c.id));
  const grants = run.phase === 'victory' ? 3 : (run.floor >= 4 ? 2 : 1);
  for (let i = 0; i < Math.min(grants, locked.length); i++) ledger.unlocked.push(locked[i].id);
  return ledger;
}

// ---------- Map ----------
const NODE_TYPES = ['fight', 'fight', 'fight', 'event', 'shop', 'rest', 'elite', 'treasure'];

export function generateMap(rng) {
  const floors = [];
  for (let f = 0; f < 14; f++) {
    const count = f === 0 ? 3 : rng.range(2, 4);
    const cols = rng.shuffle([0, 1, 2, 3]).slice(0, count).sort((a, b) => a - b);
    const nodes = cols.map((col, i) => {
      let type = 'fight';
      if (f === 7) type = i === 0 ? 'treasure' : rng.pick(['fight', 'event', 'shop']);
      else if (f === 13) type = 'rest';
      else if (f > 0) {
        type = rng.pick(NODE_TYPES);
        if (f < 4 && type === 'elite') type = 'fight';
        if (f < 2 && (type === 'shop' || type === 'rest')) type = 'event';
      }
      return { id: `f${f}n${i}`, floor: f, col, type, next: [], visited: false };
    });
    floors.push(nodes);
  }
  floors.push([{ id: 'boss', floor: 14, col: 1, type: 'boss', next: [], visited: false }]);
  for (let f = 0; f < 14; f++) {
    const cur = floors[f], nxt = floors[f + 1];
    for (const n of cur) {
      const sorted = nxt.slice().sort((a, b) => Math.abs(a.col - n.col) - Math.abs(b.col - n.col));
      n.next.push(sorted[0].id);
      if (sorted[1] && rng.chance(0.55)) n.next.push(sorted[1].id);
    }
    for (const m of nxt) {
      if (!cur.some((n) => n.next.includes(m.id))) {
        const nearest = cur.slice().sort((a, b) => Math.abs(a.col - m.col) - Math.abs(b.col - m.col))[0];
        nearest.next.push(m.id);
      }
    }
  }
  const all = floors.flat();
  const byId = Object.fromEntries(all.map((n) => [n.id, n]));
  return { floors, byId };
}

export function mapReachesBoss(map) {
  const seen = new Set();
  const stack = map.floors[0].map((n) => n.id);
  while (stack.length) {
    const id = stack.pop();
    if (seen.has(id)) continue;
    seen.add(id);
    if (id === 'boss') return true;
    for (const nx of map.byId[id].next) stack.push(nx);
  }
  return false;
}

// ---------- Run ----------
export function createRun(seed, opts = {}) {
  const rng = makeRng(seed);
  const ledger = opts.ledger ?? freshLedger();
  const ascension = Math.min(opts.ascension ?? 0, ledger.ascension ?? 0);
  const run = {
    seed: String(seed), rng, ledger, ascension,
    map: generateMap(rng), floor: 0, nodeId: null, path: [],
    hp: 80, maxHp: 80, gold: 99,
    deck: STARTER_DECK.map((id) => ({ id, up: false })),
    relics: [], potions: [], potionSlots: 3,
    phase: 'map', combat: null, reward: null, shop: null, event: null,
    score: 0, kills: 0, eliteKills: 0, log: [],
  };
  run.available = run.map.floors[0].map((n) => n.id);
  return run;
}

export function relicFx(run) {
  const fx = {};
  for (const id of run.relics) Object.assign(fx, relicById(id)?.fx ?? {});
  return fx;
}

function log(run, msg) { run.log.push(msg); if (run.log.length > 60) run.log.shift(); }

// ---------- Combat ----------
function scaleHp(run, base) {
  const fx = relicFx(run);
  return Math.round(base * (1 + 0.08 * run.ascension) * (fx.enemyHpMul ?? 1));
}

function makeEnemy(run, def) {
  const hp = Array.isArray(def.hp) ? run.rng.range(def.hp[0], def.hp[1]) : def.hp;
  const scaled = scaleHp(run, hp + Math.floor(run.floor * 0.9));
  return {
    defId: def.id, name: def.name, kind: def.kind, hp: scaled, maxHp: scaled,
    block: 0, strength: 0, vuln: 0, weak: 0, poison: 0,
    pattern: def.pattern, phase2: def.phase2 ?? null, patternIdx: 0,
    intent: def.pattern[0], enraged: false, elite: ELITES.some((e) => e.id === def.id), boss: def.id === BOSS.id,
  };
}

export function pickEnemies(run, type) {
  const rng = run.rng;
  if (type === 'boss') return [makeEnemy(run, BOSS)];
  if (type === 'elite') {
    const elite = makeEnemy(run, rng.pick(ELITES));
    if (run.floor >= 9 && rng.chance(0.4)) return [elite, makeEnemy(run, rng.pick(ENEMIES.slice(0, 6)))];
    return [elite];
  }
  const tier = run.floor < 4 ? ENEMIES.slice(0, 6) : run.floor < 9 ? ENEMIES.slice(2, 11) : ENEMIES.slice(5);
  const count = run.floor < 2 ? 1 : rng.pick([1, 2, 2, 2, 3]);
  const list = [];
  for (let i = 0; i < count; i++) list.push(makeEnemy(run, rng.pick(tier)));
  return list;
}

export function startCombat(run, type) {
  const fx = relicFx(run);
  const enemies = pickEnemies(run, type);
  for (const e of enemies) {
    if (fx.startVulnAll) e.vuln += fx.startVulnAll;
    if (fx.startWeakAll) e.weak += fx.startWeakAll;
    if (fx.startPoisonAll) e.poison += fx.startPoisonAll;
  }
  if (fx.startLoseHp) run.hp = Math.max(1, run.hp - fx.startLoseHp);
  run.combat = {
    type, enemies,
    drawPile: run.rng.shuffle(run.deck.map((c) => ({ ...c }))),
    hand: [], discard: [], exhaust: [],
    energy: 3, maxEnergy: 3 + (fx.energyPerTurn ?? 0),
    turn: 0, playerBlock: fx.startBlock ?? 0,
    playerStr: fx.startStrength ?? 0, playerVuln: 0, playerWeak: 0,
    playerThorns: fx.startThorns ?? 0, powers: [], firstAttackUsed: false,
    floaters: [],
  };
  run.phase = 'combat';
  startPlayerTurn(run, true);
  log(run, `Combat begins: ${enemies.map((e) => e.name).join(', ')}.`);
}

export function drawCards(run, n) {
  const c = run.combat;
  for (let i = 0; i < n; i++) {
    if (c.drawPile.length === 0) {
      if (c.discard.length === 0) break;
      c.drawPile = run.rng.shuffle(c.discard);
      c.discard = [];
    }
    c.hand.push(c.drawPile.pop());
  }
}

function startPlayerTurn(run, first = false) {
  const c = run.combat;
  const fx = relicFx(run);
  c.turn += 1;
  const retained = fx.retainBlock ? Math.floor(c.playerBlock * fx.retainBlock) : 0;
  c.playerBlock = first ? c.playerBlock : retained;
  c.energy = c.maxEnergy + (first ? (fx.firstEnergy ?? 0) : 0);
  for (const p of c.powers) {
    if (p.strengthPerTurn) c.playerStr += p.strengthPerTurn;
    if (p.blockPerTurn) c.playerBlock += p.blockPerTurn;
    if (p.energyPerTurn) c.energy += p.energyPerTurn;
    if (p.healPerTurn) run.hp = Math.min(run.maxHp, run.hp + p.healPerTurn);
    if (p.poisonPerTurn) for (const e of c.enemies) if (e.hp > 0) e.poison += p.poisonPerTurn;
    if (p.vulnPerTurn) for (const e of c.enemies) if (e.hp > 0) e.vuln += p.vulnPerTurn;
  }
  if (c.playerVuln > 0) c.playerVuln -= 1;
  if (c.playerWeak > 0) c.playerWeak -= 1;
  const drawN = 5 + (fx.drawPerTurn ?? 0) + (first ? (fx.firstDraw ?? 0) : 0)
    + c.powers.reduce((s, p) => s + (p.drawPerTurn ?? 0), 0);
  drawCards(run, drawN);
}

export function attackDamage(base, attackerStr, attackerWeak, targetVuln) {
  let d = base + attackerStr;
  if (attackerWeak > 0) d = Math.floor(d * 0.75);
  if (targetVuln > 0) d = Math.floor(d * 1.5);
  return Math.max(0, d);
}

function damageEnemy(run, e, amount, isAttack = true) {
  const c = run.combat;
  let dmg = amount;
  if (isAttack) dmg = attackDamage(amount, c.playerStr, c.playerWeak, e.vuln);
  const blocked = Math.min(e.block, dmg);
  e.block -= blocked;
  const dealt = dmg - blocked;
  e.hp -= dealt;
  c.floaters.push({ target: e.defId + c.enemies.indexOf(e), text: dealt > 0 ? `-${dealt}` : 'Blocked', kind: 'dmg' });
  if (e.hp <= 0 && !e.counted) {
    e.counted = true;
    run.kills += 1;
    if (e.elite) run.eliteKills += 1;
    const fx = relicFx(run);
    if (fx.healOnKill) run.hp = Math.min(run.maxHp, run.hp + fx.healOnKill);
    if (fx.strengthOnKill) c.playerStr += fx.strengthOnKill;
    log(run, `${e.name} falls.`);
  }
  if (e.boss && !e.enraged && e.hp > 0 && e.hp < e.maxHp / 2) {
    e.enraged = true;
    e.pattern = e.phase2;
    e.patternIdx = 0;
    e.intent = e.pattern[0];
    e.strength += 2;
    log(run, 'The Ashen Regent ENRAGES — phase 2!');
  }
}

function damagePlayer(run, amount, isAttack = true, attacker = null) {
  const c = run.combat;
  let dmg = amount;
  if (isAttack && attacker) dmg = attackDamage(amount, attacker.strength, attacker.weak, c.playerVuln);
  const blocked = Math.min(c.playerBlock, dmg);
  c.playerBlock -= blocked;
  const dealt = dmg - blocked;
  run.hp -= dealt;
  c.floaters.push({ target: 'player', text: dealt > 0 ? `-${dealt}` : 'Blocked', kind: 'hurt' });
  if (attacker && c.playerThorns > 0 && dealt >= 0 && dmg > 0) {
    attacker.hp -= c.playerThorns;
    if (attacker.hp <= 0 && !attacker.counted) { attacker.counted = true; run.kills += 1; if (attacker.elite) run.eliteKills += 1; }
  }
  if (run.hp <= 0) { run.hp = 0; endRun(run, false); }
}

export function playCard(run, handIdx, targetIdx = null) {
  const c = run.combat;
  if (!c || run.phase !== 'combat') return false;
  const inst = c.hand[handIdx];
  if (!inst) return false;
  const def = cardDef(inst);
  if (def.cost > c.energy) return false;
  const alive = c.enemies.filter((e) => e.hp > 0);
  let target = null;
  if (def.target === 'enemy') {
    target = (targetIdx != null && c.enemies[targetIdx]?.hp > 0) ? c.enemies[targetIdx] : alive[0];
    if (!target) return false;
  }
  c.energy -= def.cost;
  c.hand.splice(handIdx, 1);
  const targets = def.target === 'all' ? alive : def.target === 'enemy' ? [target] : [];
  if (def.dmg) {
    const fx = relicFx(run);
    let bonus = 0;
    if (!c.firstAttackUsed && fx.firstAttackBonus) { bonus = fx.firstAttackBonus; }
    c.firstAttackUsed = true;
    for (const t of targets) for (let h = 0; h < (def.hits ?? 1); h++) damageEnemy(run, t, def.dmg + bonus);
  }
  for (const t of targets) {
    if (def.vuln) t.vuln += def.vuln;
    if (def.weak) t.weak += def.weak;
    if (def.poison) t.poison += def.poison;
  }
  if (def.weakAll) for (const t of alive) t.weak += def.weakAll;
  if (def.block) c.playerBlock += def.block;
  if (def.strength) c.playerStr += def.strength;
  if (def.thorns) c.playerThorns += def.thorns;
  if (def.heal) run.hp = Math.min(run.maxHp, run.hp + def.heal);
  if (def.energy) c.energy += def.energy;
  if (def.power) {
    c.powers.push(def.power);
    if (def.power.thorns) c.playerThorns += def.power.thorns;
    const fx = relicFx(run);
    if (fx.blockOnPower) c.playerBlock += fx.blockOnPower;
  }
  if (def.draw) drawCards(run, def.draw);
  if (def.exhaust || def.type === 'power') c.exhaust.push(inst); else c.discard.push(inst);
  log(run, `Played ${def.name}.`);
  checkCombatEnd(run);
  return true;
}

export function usePotion(run, potionIdx, targetIdx = null) {
  const c = run.combat;
  const id = run.potions[potionIdx];
  if (!id || !c) return false;
  const fx = potionById(id).fx;
  run.potions.splice(potionIdx, 1);
  if (fx.energy) c.energy += fx.energy;
  if (fx.draw) drawCards(run, fx.draw);
  if (fx.block) c.playerBlock += fx.block;
  if (fx.strength) c.playerStr += fx.strength;
  if (fx.heal) run.hp = Math.min(run.maxHp, run.hp + fx.heal);
  if (fx.poisonAll) for (const e of c.enemies) if (e.hp > 0) e.poison += fx.poisonAll;
  log(run, `Used ${potionById(id).name}.`);
  return true;
}

function enemyAct(run, e) {
  const c = run.combat;
  const it = e.intent;
  if (it.kind === 'attack') damagePlayer(run, it.dmg, true, e);
  else if (it.kind === 'multi') for (let h = 0; h < it.hits && run.hp > 0; h++) damagePlayer(run, it.dmg, true, e);
  else if (it.kind === 'heavy') damagePlayer(run, it.dmg, true, e);
  else if (it.kind === 'block') e.block += it.amt;
  else if (it.kind === 'buff') e.strength += it.str;
  else if (it.kind === 'debuff') { if (it.effect === 'weak') c.playerWeak += it.amt; else c.playerVuln += it.amt; }
  else if (it.kind === 'charge') { e.block += 4; log(run, `${e.name} is charging a heavy blow!`); }
  e.patternIdx += 1;
  e.intent = e.pattern[e.patternIdx % e.pattern.length];
}

export function endTurn(run) {
  const c = run.combat;
  if (!c || run.phase !== 'combat') return;
  c.discard.push(...c.hand);
  c.hand = [];
  for (const e of c.enemies) {
    if (e.hp <= 0) continue;
    e.block = 0;
    if (e.poison > 0) {
      e.hp -= e.poison;
      c.floaters.push({ target: e.defId + c.enemies.indexOf(e), text: `☠-${e.poison}`, kind: 'poison' });
      e.poison -= 1;
      if (e.hp <= 0 && !e.counted) { e.counted = true; run.kills += 1; if (e.elite) run.eliteKills += 1; log(run, `${e.name} succumbs to poison.`); }
      if (e.boss && !e.enraged && e.hp > 0 && e.hp < e.maxHp / 2) { e.enraged = true; e.pattern = e.phase2; e.patternIdx = 0; e.intent = e.pattern[0]; e.strength += 2; }
    }
    // Poison ticks at the start of the enemy's turn, but a surviving enemy still acts.
    if (run.hp > 0 && e.hp > 0) enemyAct(run, e);
    if (e.vuln > 0) e.vuln -= 1;
    if (e.weak > 0) e.weak -= 1;
  }
  if (run.phase !== 'combat') return;
  if (checkCombatEnd(run)) return;
  startPlayerTurn(run);
}

function checkCombatEnd(run) {
  const c = run.combat;
  if (!c) return true;
  if (run.hp <= 0) return true;
  if (c.enemies.every((e) => e.hp <= 0)) {
    const fx = relicFx(run);
    if (fx.healAfterCombat) run.hp = Math.min(run.maxHp, run.hp + fx.healAfterCombat);
    if ((c.type === 'elite' || c.type === 'boss') && fx.healAfterElite) run.hp = Math.min(run.maxHp, run.hp + fx.healAfterElite);
    if (c.type === 'boss') { endRun(run, true); return true; }
    run.reward = makeReward(run, c.type);
    run.phase = 'reward';
    run.combat = null;
    return true;
  }
  return false;
}

export function rewardPool(run) {
  return CARDS.filter((c) => c.id !== 'strike' && c.id !== 'defend' && (!c.unlock || run.ledger.unlocked.includes(c.id)));
}

export function rollRewardCards(run, n) {
  const pool = rewardPool(run);
  const out = [];
  const used = new Set();
  for (let i = 0; i < n; i++) {
    const roll = run.rng.next();
    const rarity = roll < 0.6 ? 'common' : roll < 0.9 ? 'uncommon' : 'rare';
    const options = pool.filter((c) => c.rarity === rarity && !used.has(c.id));
    const pickFrom = options.length ? options : pool.filter((c) => !used.has(c.id));
    if (!pickFrom.length) break;
    const card = run.rng.pick(pickFrom);
    used.add(card.id);
    out.push(card.id);
  }
  return out;
}

export function makeReward(run, type) {
  const fx = relicFx(run);
  const goldBase = type === 'elite' ? run.rng.range(35, 55) : run.rng.range(12, 24);
  const reward = {
    cards: rollRewardCards(run, 3 + (fx.rewardPlus ?? 0)),
    gold: Math.round(goldBase * (fx.goldMul ?? 1)),
    relic: null, potion: null,
  };
  if (type === 'elite') {
    const avail = RELICS.filter((r) => !run.relics.includes(r.id));
    if (avail.length) reward.relic = run.rng.pick(avail).id;
  }
  if (run.rng.chance(0.3) && run.potions.length < run.potionSlots) reward.potion = run.rng.pick(POTIONS).id;
  return reward;
}

export function claimReward(run, cardIdx) {
  const r = run.reward;
  if (!r) return;
  run.gold += r.gold;
  if (cardIdx != null && r.cards[cardIdx]) run.deck.push({ id: r.cards[cardIdx], up: false });
  if (r.relic) gainRelic(run, r.relic);
  if (r.potion && run.potions.length < run.potionSlots) run.potions.push(r.potion);
  run.reward = null;
  advanceAfterNode(run);
}

export function gainRelic(run, id) {
  if (run.relics.includes(id)) return;
  run.relics.push(id);
  const fx = relicById(id).fx;
  if (fx.maxHp) { run.maxHp += fx.maxHp; run.hp += fx.maxHp; }
  if (fx.potionSlots) run.potionSlots += fx.potionSlots;
  log(run, `Gained relic: ${relicById(id).name}.`);
}

// ---------- Nodes ----------
export function enterNode(run, nodeId) {
  if (!run.available.includes(nodeId)) return false;
  const node = run.map.byId[nodeId];
  node.visited = true;
  run.nodeId = nodeId;
  run.floor = node.floor;
  run.path.push(nodeId);
  if (node.type === 'fight' || node.type === 'elite' || node.type === 'boss') startCombat(run, node.type);
  else if (node.type === 'shop') { run.shop = makeShop(run); run.phase = 'shop'; }
  else if (node.type === 'rest') run.phase = 'rest';
  else if (node.type === 'event') { run.event = { def: run.rng.pick(EVENTS), resolved: null }; run.phase = 'event'; }
  else if (node.type === 'treasure') run.phase = 'treasure';
  return true;
}

function advanceAfterNode(run) {
  const node = run.map.byId[run.nodeId];
  run.available = node.next.slice();
  run.phase = 'map';
  updateScore(run);
}

export function updateScore(run) {
  run.score = (run.floor + 1) * 100 + run.kills * 25 + run.eliteKills * 150 + run.gold + run.hp * 2 + (run.phase === 'victory' ? 1000 : 0);
  return run.score;
}

function endRun(run, won) {
  run.phase = won ? 'victory' : 'defeat';
  run.combat = null;
  updateScore(run);
}

// ---------- Shop / Rest / Event / Treasure ----------
export function cardPrice(run, cardId) {
  const r = cardById(cardId).rarity;
  const base = r === 'rare' ? 140 : r === 'uncommon' ? 75 : 50;
  const fx = relicFx(run);
  return Math.round(base * (1 - (fx.shopDiscount ?? 0)));
}

export function makeShop(run) {
  const fx = relicFx(run);
  const disc = 1 - (fx.shopDiscount ?? 0);
  const cards = rollRewardCards(run, 4).map((id) => ({ id, price: cardPrice(run, id), sold: false }));
  const relicPool = RELICS.filter((r) => !run.relics.includes(r.id));
  const relics = [];
  for (let i = 0; i < 2 && relicPool.length; i++) {
    const r = run.rng.pick(relicPool);
    relicPool.splice(relicPool.indexOf(r), 1);
    relics.push({ id: r.id, price: Math.round(run.rng.range(150, 190) * disc), sold: false });
  }
  const potions = [0, 1].map(() => ({ id: run.rng.pick(POTIONS).id, price: Math.round(run.rng.range(40, 55) * disc), sold: false }));
  return { cards, relics, potions, removePrice: Math.round(75 * disc), removed: false };
}

export function shopBuy(run, kind, idx) {
  const s = run.shop;
  if (!s) return false;
  const item = s[kind]?.[idx];
  if (!item || item.sold || run.gold < item.price) return false;
  if (kind === 'potions' && run.potions.length >= run.potionSlots) return false;
  run.gold -= item.price;
  item.sold = true;
  if (kind === 'cards') run.deck.push({ id: item.id, up: false });
  if (kind === 'relics') gainRelic(run, item.id);
  if (kind === 'potions') run.potions.push(item.id);
  return true;
}

export function shopRemove(run, deckIdx) {
  const s = run.shop;
  if (!s || s.removed || run.gold < s.removePrice || !run.deck[deckIdx]) return false;
  run.gold -= s.removePrice;
  s.removed = true;
  run.deck.splice(deckIdx, 1);
  return true;
}

export function leaveShop(run) { run.shop = null; advanceAfterNode(run); }

export function restHealAmount(run) {
  const fx = relicFx(run);
  return Math.round(run.maxHp * 0.35 * (fx.restHealMul ?? 1));
}

export function restHeal(run) { run.hp = Math.min(run.maxHp, run.hp + restHealAmount(run)); advanceAfterNode(run); }

export function restUpgrade(run, deckIdx) {
  const c = run.deck[deckIdx];
  if (!c || c.up) return false;
  c.up = true;
  advanceAfterNode(run);
  return true;
}

export function eventChoice(run, idx) {
  const ev = run.event;
  if (!ev || ev.resolved) return null;
  const choice = ev.def.choices[idx];
  if (!choice) return null;
  const fx = choice.fx;
  if (fx.gold) run.gold = Math.max(0, run.gold + fx.gold);
  if (fx.hp) run.hp += fx.hp;
  if (fx.heal) run.hp = Math.min(run.maxHp, run.hp + fx.heal);
  if (fx.maxHp) { run.maxHp += fx.maxHp; run.hp += fx.maxHp; }
  if (fx.card) { const [id] = rollRewardCards(run, 1); if (id) run.deck.push({ id, up: false }); }
  if (fx.relic) { const avail = RELICS.filter((r) => !run.relics.includes(r.id)); if (avail.length) gainRelic(run, run.rng.pick(avail).id); }
  if (fx.potion && run.potions.length < run.potionSlots) run.potions.push(run.rng.pick(POTIONS).id);
  if (fx.upgradeRandom) { const opts = run.deck.filter((c) => !c.up); if (opts.length) run.rng.pick(opts).up = true; }
  if (fx.removeRandom && run.deck.length > 5) run.deck.splice(run.rng.range(0, run.deck.length - 1), 1);
  ev.resolved = choice.out;
  if (run.hp <= 0) { run.hp = 0; endRun(run, false); }
  return choice.out;
}

export function leaveEvent(run) { run.event = null; if (run.phase === 'event') advanceAfterNode(run); }

export function openTreasure(run) {
  const avail = RELICS.filter((r) => !run.relics.includes(r.id));
  const gold = run.rng.range(30, 60);
  run.gold += gold;
  let relic = null;
  if (avail.length) { relic = run.rng.pick(avail).id; gainRelic(run, relic); }
  advanceAfterNode(run);
  return { gold, relic };
}

// ---------- Greedy bot (sim + autotest winnable-path check) ----------
function incomingDamage(run) {
  const c = run.combat;
  let total = 0;
  for (const e of c.enemies) {
    if (e.hp <= 0) continue;
    const it = e.intent;
    if (it.kind === 'attack' || it.kind === 'heavy') total += attackDamage(it.dmg, e.strength, e.weak, c.playerVuln);
    else if (it.kind === 'multi') total += attackDamage(it.dmg, e.strength, e.weak, c.playerVuln) * it.hits;
  }
  return total;
}

function botCombat(run) {
  let guard = 0;
  while (run.phase === 'combat' && guard++ < 200) {
    const c = run.combat;
    if (run.hp < run.maxHp * 0.35) {
      const pi = run.potions.findIndex((p) => potionById(p).fx.heal);
      if (pi >= 0) usePotion(run, pi);
    }
    let acted = true;
    let inner = 0;
    while (acted && run.phase === 'combat' && inner++ < 30) {
      acted = false;
      const incoming = incomingDamage(run);
      const hand = c.hand.map((inst, i) => ({ inst, def: cardDef(inst), i })).filter((x) => x.def.cost <= c.energy);
      if (!hand.length) break;
      const powers = hand.filter((x) => x.def.type === 'power');
      if (powers.length) { playCard(run, powers[0].i); acted = true; continue; }
      const attacks = hand.filter((x) => x.def.dmg);
      const blocks = hand.filter((x) => x.def.block && !x.def.dmg);
      const target = c.enemies.filter((e) => e.hp > 0).sort((a, b) => a.hp - b.hp)[0];
      const ti = c.enemies.indexOf(target);
      if (incoming - c.playerBlock > 6 && blocks.length) {
        blocks.sort((a, b) => (b.def.block ?? 0) - (a.def.block ?? 0));
        playCard(run, blocks[0].i); acted = true; continue;
      }
      if (attacks.length) {
        attacks.sort((a, b) => ((b.def.dmg ?? 0) * (b.def.hits ?? 1)) - ((a.def.dmg ?? 0) * (a.def.hits ?? 1)));
        playCard(run, attacks[0].i, ti); acted = true; continue;
      }
      const utility = hand.filter((x) => x.def.draw || x.def.energy || x.def.strength || x.def.vuln || x.def.weak || x.def.poison || x.def.heal || x.def.block);
      if (utility.length) { playCard(run, utility[0].i, ti); acted = true; continue; }
    }
    if (run.phase === 'combat') endTurn(run);
  }
}

function botPickNode(run) {
  const nodes = run.available.map((id) => run.map.byId[id]);
  const by = (t) => nodes.find((n) => n.type === t);
  if (run.hp < run.maxHp * 0.45 && by('rest')) return by('rest').id;
  if (by('treasure')) return by('treasure').id;
  if (run.gold >= 140 && by('shop')) return by('shop').id;
  if (run.hp > run.maxHp * 0.65 && run.floor >= 5 && by('elite')) return by('elite').id;
  if (by('event') && run.hp > run.maxHp * 0.4) return by('event').id;
  return (by('fight') ?? nodes[0]).id;
}

export function botPlayRun(seed, opts = {}) {
  const run = createRun(seed, opts);
  let guard = 0;
  while (!['victory', 'defeat'].includes(run.phase) && guard++ < 500) {
    if (run.phase === 'map') enterNode(run, botPickNode(run));
    else if (run.phase === 'combat') botCombat(run);
    else if (run.phase === 'reward') {
      const cards = run.reward.cards.map((id, i) => ({ id, i, def: cardById(id) }));
      cards.sort((a, b) => ((b.def.dmg ?? 0) + (b.def.block ?? 0) + (b.def.draw ?? 0) * 3) - ((a.def.dmg ?? 0) + (a.def.block ?? 0) + (a.def.draw ?? 0) * 3));
      claimReward(run, cards.length ? cards[0].i : null);
    } else if (run.phase === 'shop') {
      const s = run.shop;
      const affordable = s.cards.map((c, i) => ({ c, i })).filter((x) => !x.c.sold && x.c.price <= run.gold)
        .sort((a, b) => (cardById(b.c.id).dmg ?? 0) - (cardById(a.c.id).dmg ?? 0));
      if (affordable.length) shopBuy(run, 'cards', affordable[0].i);
      const relicIdx = s.relics.findIndex((r) => !r.sold && r.price <= run.gold);
      if (relicIdx >= 0) shopBuy(run, 'relics', relicIdx);
      leaveShop(run);
    } else if (run.phase === 'rest') {
      if (run.hp < run.maxHp * 0.6) restHeal(run);
      else {
        const idx = run.deck.findIndex((c) => !c.up && cardById(c.id).type === 'attack');
        if (idx >= 0) restUpgrade(run, idx); else restHeal(run);
      }
    } else if (run.phase === 'event') {
      const idx = run.event.def.choices.findIndex((ch) => (ch.fx.heal ?? 0) > 0 || ch.fx.relic || ch.fx.upgradeRandom);
      eventChoice(run, idx >= 0 ? idx : run.event.def.choices.length - 1);
      leaveEvent(run);
    } else if (run.phase === 'treasure') openTreasure(run);
    else break;
  }
  updateScore(run);
  return run;
}
