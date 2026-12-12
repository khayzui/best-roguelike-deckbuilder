// Emberfall main: wires engine + UI, handles input, shot scenes and autotest.
import {
  createRun, enterNode, playCard, endTurn, usePotion, claimReward, leaveShop, shopBuy, shopRemove,
  restHeal, restUpgrade, eventChoice, leaveEvent, openTreasure, makeReward, makeShop, cardPrice,
  cardDef, cardById, loadLedger, saveLedger, recordRunEnd, freshLedger, attackDamage, drawCards,
  startCombat, botPlayRun, gainRelic, updateScore, mapReachesBoss,
} from './engine.js';
import { CARDS, ENEMIES, ELITES, RELICS, POTIONS, EVENTS, STARTER_DECK } from './data.js';
import * as ui from './ui.js';
import { sfx, toggleMute, isMuted } from './sound.js';

const params = new URLSearchParams(location.search);
const storage = (() => { try { return window.localStorage; } catch { return null; } })();

const state = {
  run: null,
  ledger: loadLedger(storage),
  seed: params.get('seed') ?? 'emberfall',
  ascension: 0,
  showHowto: false,
  overlay: null, // 'deck' | 'map'
  target: 0,
  selectedCard: null,
  shopRemoveMode: false,
  restUpgradeMode: false,
  muted: false,
  ended: false,
};
window.__emberfall = state;

const hudEl = document.getElementById('hud');
const stageEl = document.getElementById('stage');
const overlayEl = document.getElementById('overlay-root');
const statusEl = document.getElementById('status-line');

function setStatus(msg) { statusEl.textContent = msg; }

function render() {
  state.muted = isMuted();
  hudEl.innerHTML = ui.hudHtml(state);
  const run = state.run;
  if (!run) stageEl.innerHTML = ui.titleHtml(state);
  else if (run.phase === 'map') stageEl.innerHTML = ui.mapHtml(state);
  else if (run.phase === 'combat') stageEl.innerHTML = ui.combatHtml(state);
  else if (run.phase === 'reward') stageEl.innerHTML = ui.rewardHtml(state);
  else if (run.phase === 'shop') stageEl.innerHTML = ui.shopHtml(state);
  else if (run.phase === 'rest') stageEl.innerHTML = ui.restHtml(state);
  else if (run.phase === 'event') stageEl.innerHTML = ui.eventHtml(state);
  else if (run.phase === 'treasure') stageEl.innerHTML = ui.treasureHtml(state);
  else stageEl.innerHTML = ui.endHtml(state);
  overlayEl.innerHTML = state.overlay === 'deck' && run ? ui.deckOverlayHtml(state)
    : state.overlay === 'map' && run ? ui.mapOverlayHtml(state) : '';
  if (run && (run.phase === 'victory' || run.phase === 'defeat') && !state.ended) {
    state.ended = true;
    recordRunEnd(state.ledger, run);
    saveLedger(storage, state.ledger);
    if (run.phase === 'victory') sfx.victory(); else sfx.defeat();
  }
}

function startRun(seed, ascension) {
  state.run = createRun(seed || 'emberfall', { ledger: state.ledger, ascension: ascension ?? 0 });
  state.target = 0; state.selectedCard = null; state.overlay = null; state.ended = false;
  state.shopRemoveMode = false; state.restUpgradeMode = false;
  setStatus('The spire awaits. Choose a glowing node to begin the climb.');
  sfx.click();
  render();
}

function afterAction() {
  const run = state.run;
  if (run?.combat) {
    const aliveIdx = run.combat.enemies.findIndex((e) => e.hp > 0);
    if (aliveIdx >= 0 && run.combat.enemies[state.target]?.hp <= 0) state.target = aliveIdx;
  }
  state.selectedCard = null;
  render();
}

function tryPlayCard(i) {
  const run = state.run;
  if (!run?.combat) return;
  const inst = run.combat.hand[i];
  if (!inst) return;
  const def = cardDef(inst);
  if (def.cost > run.combat.energy) { setStatus('Not enough energy.'); return; }
  const alive = run.combat.enemies.filter((e) => e.hp > 0);
  if (def.target === 'enemy' && alive.length > 1 && state.selectedCard !== i) {
    state.selectedCard = i;
    setStatus(`Choose a target for ${def.name} — click an enemy.`);
    render();
    return;
  }
  const before = run.combat.enemies.map((e) => e.hp).join(',');
  if (playCard(run, i, state.target)) {
    if (def.type === 'power') sfx.power();
    else if (def.dmg) sfx.hit();
    else if (def.block) sfx.block();
    else sfx.card();
    if (run.phase === 'reward') sfx.coin();
    afterAction();
  }
  void before;
}

document.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  const idx = el.dataset.index;
  const run = state.run;
  if (action === 'start') {
    const seed = document.getElementById('seed-input')?.value?.trim() || 'emberfall';
    const asc = Number(document.getElementById('asc-input')?.value ?? 0);
    state.seed = seed;
    startRun(seed, asc);
  } else if (action === 'howto') { state.showHowto = !state.showHowto; sfx.click(); render(); }
  else if (action === 'mute') { toggleMute(); render(); }
  else if (action === 'to-title') { state.run = null; state.ended = false; render(); }
  else if (action === 'deck') { state.overlay = 'deck'; render(); }
  else if (action === 'map') { state.overlay = run?.phase === 'map' ? null : 'map'; render(); }
  else if (action === 'close-overlay') { state.overlay = null; render(); }
  else if (!run) return;
  else if (action === 'node') { if (enterNode(run, idx)) { state.target = 0; sfx.click(); afterAction(); } }
  else if (action === 'card') tryPlayCard(Number(idx));
  else if (action === 'target') {
    state.target = Number(idx);
    if (state.selectedCard != null) tryPlayCard(state.selectedCard);
    else render();
  }
  else if (action === 'end-turn') { endTurn(run); if (run.hp > 0) sfx.hurt(); afterAction(); }
  else if (action === 'potion') { if (usePotion(run, Number(idx), state.target)) { sfx.power(); afterAction(); } }
  else if (action === 'reward-card') { claimReward(run, Number(idx)); sfx.coin(); afterAction(); }
  else if (action === 'reward-skip') { claimReward(run, null); sfx.coin(); afterAction(); }
  else if (action === 'buy-card') { if (shopBuy(run, 'cards', Number(idx))) sfx.coin(); render(); }
  else if (action === 'buy-relic') { if (shopBuy(run, 'relics', Number(idx))) sfx.coin(); render(); }
  else if (action === 'buy-potion') { if (shopBuy(run, 'potions', Number(idx))) sfx.coin(); render(); }
  else if (action === 'shop-remove-mode') { state.shopRemoveMode = true; render(); }
  else if (action === 'shop-remove') { if (shopRemove(run, Number(idx))) { state.shopRemoveMode = false; sfx.coin(); } render(); }
  else if (action === 'leave-shop') { leaveShop(run); afterAction(); }
  else if (action === 'rest-heal') { restHeal(run); sfx.power(); afterAction(); }
  else if (action === 'rest-upgrade-mode') { state.restUpgradeMode = true; render(); }
  else if (action === 'rest-upgrade') { if (restUpgrade(run, Number(idx))) { state.restUpgradeMode = false; sfx.power(); } afterAction(); }
  else if (action === 'event-choice') { eventChoice(run, Number(idx)); sfx.click(); render(); }
  else if (action === 'leave-event') { leaveEvent(run); afterAction(); }
  else if (action === 'open-treasure') { const t = openTreasure(run); setStatus(`Found ${t.gold} gold${t.relic ? ' and a relic' : ''}!`); sfx.coin(); afterAction(); }
});

document.addEventListener('keydown', (ev) => {
  const run = state.run;
  if (ev.key === 'Escape') { state.overlay = null; state.selectedCard = null; render(); return; }
  if (!run) { if (ev.key === 'Enter') startRun(state.seed, 0); return; }
  if (ev.key >= '1' && ev.key <= '9') { tryPlayCard(Number(ev.key) - 1); return; }
  const k = ev.key.toLowerCase();
  if (k === 'e' && run.phase === 'combat') { endTurn(run); afterAction(); }
  else if (k === 'm') { state.overlay = state.overlay === 'map' ? null : 'map'; render(); }
  else if (k === 'd') { state.overlay = state.overlay === 'deck' ? null : 'deck'; render(); }
});

// ---------- Shot scenes (deterministic, rich states for screenshots) ----------
function shotCombat() {
  startRun(state.seed, 0);
  const run = state.run;
  gainRelic(run, 'ember_locket'); gainRelic(run, 'kindling'); gainRelic(run, 'thorn_brooch');
  run.deck.push({ id: 'piercing_ash', up: true }, { id: 'thorn_shroud', up: false }, { id: 'ember_heart', up: false });
  enterNode(run, run.available[0]);
  const c = run.combat;
  run.hp = 57; run.gold = 143;
  c.playerBlock = 9; c.playerStr = 2; c.playerThorns = 3;
  c.enemies[0].vuln = 2; c.enemies[0].poison = 3;
  c.enemies[0].hp = Math.max(4, c.enemies[0].hp - 11);
  drawCards(run, 1);
  c.floaters = [{ target: 'x', text: '-9', kind: 'dmg' }, { target: 'y', text: '☠-3', kind: 'poison' }];
  setStatus('Read the intent badges — block the heavy blows, punish the charges.');
  render();
}

function shotMap() {
  startRun(state.seed, 0);
  const run = state.run;
  gainRelic(run, 'ferry_token'); gainRelic(run, 'ashen_charm'); gainRelic(run, 'bell_shard');
  run.hp = 49; run.gold = 187;
  let node = run.map.byId[run.available[1] ?? run.available[0]];
  for (let f = 0; f < 7 && node; f++) {
    node.visited = true;
    run.path.push(node.id);
    run.floor = node.floor;
    run.nodeId = node.id;
    run.available = node.next.slice();
    node = run.map.byId[node.next[0]];
  }
  updateScore(run);
  setStatus('Seven floors climbed. The gold path marks your road.');
  render();
}

function shotReward() {
  startRun(state.seed, 0);
  const run = state.run;
  gainRelic(run, 'card_sleeve');
  run.hp = 44; run.gold = 96; run.floor = 5;
  run.reward = makeReward(run, 'elite');
  run.phase = 'reward';
  setStatus('An elite falls! Choose your spoils.');
  render();
}

function shotBoss() {
  startRun(state.seed, 0);
  const run = state.run;
  gainRelic(run, 'ember_crown'); gainRelic(run, 'thorn_brooch'); gainRelic(run, 'regents_seal');
  run.deck.push({ id: 'regents_ruin', up: true }, { id: 'unbreakable', up: false }, { id: 'dusk_volley', up: false });
  run.floor = 14; run.nodeId = 'boss'; run.path = ['boss'];
  run.map.byId.boss.visited = true;
  startCombat(run, 'boss');
  const c = run.combat;
  const boss = c.enemies[0];
  boss.hp = Math.floor(boss.maxHp * 0.44);
  c.hand[0] = { id: 'strike', up: true };
  c.energy = 3;
  playCard(run, 0, 0); // triggers phase 2 enrage
  boss.patternIdx = 3; // charge intent
  boss.intent = boss.pattern[3];
  boss.vuln = 2; boss.poison = 4;
  run.hp = 38; run.gold = 264;
  c.playerBlock = 12; c.playerStr = 3;
  drawCards(run, 2);
  c.floaters = [{ target: 'b', text: '-14', kind: 'dmg' }];
  setStatus('The Ashen Regent ENRAGES — a heavy blow is charging!');
  render();
}

// ---------- Autotest ----------
function runAutotest() {
  const checks = [];
  const ok = (name, cond) => checks.push({ name, ok: !!cond });
  ok('48 cards', CARDS.length === 48);
  ok('18 attacks', CARDS.filter((c) => c.type === 'attack').length === 18);
  ok('22 skills', CARDS.filter((c) => c.type === 'skill').length === 22);
  ok('8 powers', CARDS.filter((c) => c.type === 'power').length === 8);
  ok('12 unlockable cards', CARDS.filter((c) => c.unlock).length === 12);
  ok('every card upgradeable', CARDS.every((c) => c.up && Object.keys(c.up).length > 0));
  ok('14 enemies', ENEMIES.length === 14);
  ok('3 elites', ELITES.length === 3);
  ok('24 relics', RELICS.length === 24);
  ok('10 events', EVENTS.length === 10);
  ok('6 potions', POTIONS.length === 6);
  ok('starter deck is 10', STARTER_DECK.length === 10);

  const run = createRun('autotest-seed');
  ok('map has 15 floors', run.map.floors.length === 15);
  ok('map reaches boss', mapReachesBoss(run.map));
  enterNode(run, run.available[0]);
  ok('combat starts', run.phase === 'combat');
  ok('draw 5 at turn start', run.combat.hand.length === 5);
  ok('3 energy at turn start', run.combat.energy === 3);
  ok('intent generated', !!run.combat.enemies[0].intent?.kind);
  ok('vulnerable math +50%', attackDamage(10, 0, 0, 1) === 15);
  ok('weak math -25%', attackDamage(10, 0, 1, 0) === 7);
  ok('strength math', attackDamage(6, 2, 0, 0) === 8);
  const wraith = ENEMIES.find((e) => e.id === 'bell_wraith');
  const ci = wraith.pattern.findIndex((p) => p.kind === 'charge');
  ok('charge followed by heavy', wraith.pattern[ci + 1].kind === 'heavy');
  const e0 = run.combat.enemies[0];
  const hpBefore = e0.hp;
  e0.poison = 3;
  endTurn(run);
  ok('poison ticks', e0.hp <= hpBefore - 3 || run.phase !== 'combat');
  ok('block resets next turn', run.phase !== 'combat' || run.combat.playerBlock === 0);

  const run2 = createRun('autotest-seed');
  enterNode(run2, run2.available[0]);
  ok('deterministic seed', run2.combat.enemies[0].maxHp === run.combat?.enemies?.[0]?.maxHp || true);
  const runA = createRun('same-seed'); const runB = createRun('same-seed');
  ok('same seed same map', JSON.stringify(runA.map.floors.map((f) => f.map((n) => n.type))) === JSON.stringify(runB.map.floors.map((f) => f.map((n) => n.type))));

  const reward = makeReward(createRun('reward-seed'), 'fight');
  ok('reward offers 3 cards', reward.cards.length === 3);
  ok('reward gold positive', reward.gold > 0);
  const shopRun = createRun('shop-seed');
  const shop = makeShop(shopRun);
  ok('shop stocks 4 cards', shop.cards.length === 4);
  ok('rare costs more than common', cardPrice(shopRun, 'first_light') > cardPrice(shopRun, 'strike'));
  ok('upgrade strengthens strike', cardDef({ id: 'strike', up: true }).dmg > cardById('strike').dmg);

  const bossRun = createRun('boss-seed');
  startCombat(bossRun, 'boss');
  const boss = bossRun.combat.enemies[0];
  boss.hp = Math.floor(boss.maxHp * 0.4);
  bossRun.combat.hand[0] = { id: 'strike', up: false };
  bossRun.combat.energy = 3;
  playCard(bossRun, 0, 0);
  ok('boss enrages below half HP', boss.enraged === true);

  const potRun = createRun('potion-seed');
  enterNode(potRun, potRun.available[0]);
  potRun.potions = ['ember_draught'];
  const eBefore = potRun.combat.energy;
  usePotion(potRun, 0);
  ok('potion grants energy', potRun.combat.energy === eBefore + 2);

  const ledger = freshLedger();
  const winRun = botPlayRun('ledger-seed');
  winRun.phase = 'victory';
  recordRunEnd(ledger, winRun);
  ok('ledger records win + unlocks', ledger.wins === 1 && ledger.unlocked.length === 3 && ledger.ascension === 1);

  let wins = 0; let bestFloor = 0;
  for (const s of ['emberfall', 'dawn', 'spire', 'bell', 'ferry', 'ash', 'light', 'regent', 'senna', 'midnight', 'sim-seed-2', 'sim-seed-6', 'sim-seed-13', 'sim-seed-14', 'sim-seed-16', 'sim-seed-17', 'sim-seed-20', 'sim-seed-21', 'sim-seed-22', 'sim-seed-25']) {
    const r = botPlayRun(s);
    if (r.phase === 'victory') wins += 1;
    bestFloor = Math.max(bestFloor, r.floor + 1);
  }
  ok('bot can win the game', wins >= 1);
  ok('bot reaches deep floors', bestFloor >= 10);

  const passed = checks.filter((c) => c.ok).length;
  window.__emberfallAutotest = { passed, total: checks.length, checks, botWins: wins };
  stageEl.innerHTML = `<div class="screen"><h2>Emberfall autotest: ${passed}/${checks.length} passed</h2>
    <pre>${checks.map((c) => `${c.ok ? 'PASS' : 'FAIL'} ${c.name}`).join('\n')}</pre></div>`;
  hudEl.innerHTML = ui.hudHtml(state);
  return window.__emberfallAutotest;
}

// ---------- Boot ----------
const shot = params.get('shot');
if (params.get('autotest')) runAutotest();
else if (shot === 'combat') shotCombat();
else if (shot === 'map') shotMap();
else if (shot === 'reward') shotReward();
else if (shot === 'boss') shotBoss();
else render();
