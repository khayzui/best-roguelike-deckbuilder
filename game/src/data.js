// Emberfall content data: cards, enemies, relics, events, potions, statuses.
// Card fields: dmg/hits/block/draw/energy/vuln/weak/poison/strength/thorns/heal.
// `up` holds the upgraded overrides; `unlock:true` cards come from the meta ledger.

export const CARDS = [
  // ---- Attacks (18) ----
  { id: 'strike', name: 'Ember Strike', type: 'attack', rarity: 'common', cost: 1, target: 'enemy', dmg: 6, desc: 'Deal 6 damage.', up: { dmg: 9, desc: 'Deal 9 damage.' } },
  { id: 'heavy_blow', name: 'Keelbreaker', type: 'attack', rarity: 'common', cost: 2, target: 'enemy', dmg: 14, desc: 'Deal 14 damage.', up: { dmg: 19, desc: 'Deal 19 damage.' } },
  { id: 'twin_sparks', name: 'Twin Sparks', type: 'attack', rarity: 'common', cost: 1, target: 'enemy', dmg: 4, hits: 2, desc: 'Deal 4 damage twice.', up: { dmg: 6, desc: 'Deal 6 damage twice.' } },
  { id: 'cinder_fan', name: 'Cinder Fan', type: 'attack', rarity: 'common', cost: 1, target: 'all', dmg: 4, desc: 'Deal 4 damage to ALL enemies.', up: { dmg: 6, desc: 'Deal 6 damage to ALL enemies.' } },
  { id: 'piercing_ash', name: 'Piercing Ash', type: 'attack', rarity: 'common', cost: 1, target: 'enemy', dmg: 5, vuln: 2, desc: 'Deal 5 damage. Apply 2 Vulnerable.', up: { dmg: 7, vuln: 3, desc: 'Deal 7 damage. Apply 3 Vulnerable.' } },
  { id: 'lantern_lash', name: 'Lantern Lash', type: 'attack', rarity: 'common', cost: 0, target: 'enemy', dmg: 3, draw: 1, desc: 'Deal 3 damage. Draw 1 card.', up: { dmg: 5, desc: 'Deal 5 damage. Draw 1 card.' } },
  { id: 'ferry_hook', name: 'Ferry Hook', type: 'attack', rarity: 'uncommon', cost: 1, target: 'enemy', dmg: 7, weak: 2, desc: 'Deal 7 damage. Apply 2 Weak.', up: { dmg: 9, weak: 3, desc: 'Deal 9 damage. Apply 3 Weak.' } },
  { id: 'smoke_venom', name: 'Smoke Venom', type: 'attack', rarity: 'uncommon', cost: 1, target: 'enemy', dmg: 3, poison: 4, desc: 'Deal 3 damage. Apply 4 Poison.', up: { dmg: 4, poison: 6, desc: 'Deal 4 damage. Apply 6 Poison.' } },
  { id: 'bell_toll', name: 'Bell Toll', type: 'attack', rarity: 'uncommon', cost: 2, target: 'all', dmg: 8, weak: 1, desc: 'Deal 8 damage to ALL. Apply 1 Weak to ALL.', up: { dmg: 11, weak: 2, desc: 'Deal 11 damage to ALL. Apply 2 Weak to ALL.' } },
  { id: 'oar_sweep', name: 'Oar Sweep', type: 'attack', rarity: 'uncommon', cost: 1, target: 'all', dmg: 5, block: 4, desc: 'Deal 5 damage to ALL. Gain 4 Block.', up: { dmg: 7, block: 6, desc: 'Deal 7 damage to ALL. Gain 6 Block.' } },
  { id: 'kindled_edge', name: 'Kindled Edge', type: 'attack', rarity: 'uncommon', cost: 1, target: 'enemy', dmg: 6, strength: 1, desc: 'Deal 6 damage. Gain 1 Strength.', up: { dmg: 8, strength: 2, desc: 'Deal 8 damage. Gain 2 Strength.' } },
  { id: 'dusk_volley', name: 'Dusk Volley', type: 'attack', rarity: 'uncommon', cost: 2, target: 'enemy', dmg: 3, hits: 4, desc: 'Deal 3 damage 4 times.', up: { dmg: 4, hits: 5, desc: 'Deal 4 damage 5 times.' }, unlock: true },
  { id: 'regents_ruin', name: "Regent's Ruin", type: 'attack', rarity: 'rare', cost: 2, target: 'enemy', dmg: 10, vuln: 3, desc: 'Deal 10 damage. Apply 3 Vulnerable.', up: { dmg: 14, vuln: 4, desc: 'Deal 14 damage. Apply 4 Vulnerable.' } },
  { id: 'first_light', name: 'First Light', type: 'attack', rarity: 'rare', cost: 3, target: 'all', dmg: 16, desc: 'Deal 16 damage to ALL enemies.', up: { dmg: 22, desc: 'Deal 22 damage to ALL enemies.' } },
  { id: 'midnight_cut', name: 'Midnight Cut', type: 'attack', rarity: 'rare', cost: 1, target: 'enemy', dmg: 5, poison: 3, draw: 1, desc: 'Deal 5 damage. Apply 3 Poison. Draw 1.', up: { dmg: 7, poison: 5, draw: 2, desc: 'Deal 7 damage. Apply 5 Poison. Draw 2.' } },
  { id: 'emberfall_strike', name: 'Emberfall Strike', type: 'attack', rarity: 'rare', cost: 2, target: 'enemy', dmg: 12, energy: 1, desc: 'Deal 12 damage. Gain 1 Energy.', up: { dmg: 16, energy: 1, desc: 'Deal 16 damage. Gain 1 Energy.' }, unlock: true },
  { id: 'grave_candle', name: 'Grave Candle', type: 'attack', rarity: 'uncommon', cost: 1, target: 'enemy', dmg: 4, poison: 3, heal: 2, desc: 'Deal 4 damage. Apply 3 Poison. Heal 2.', up: { dmg: 6, poison: 4, heal: 3, desc: 'Deal 6 damage. Apply 4 Poison. Heal 3.' }, unlock: true },
  { id: 'spirefall', name: 'Spirefall', type: 'attack', rarity: 'rare', cost: 3, target: 'enemy', dmg: 26, desc: 'Deal 26 damage.', up: { dmg: 34, desc: 'Deal 34 damage.' }, unlock: true },
  // ---- Skills (22) ----
  { id: 'defend', name: 'Ash Guard', type: 'skill', rarity: 'common', cost: 1, target: 'self', block: 5, desc: 'Gain 5 Block.', up: { block: 8, desc: 'Gain 8 Block.' } },
  { id: 'lantern_light', name: 'Ferry Lantern', type: 'skill', rarity: 'common', cost: 1, target: 'self', draw: 2, desc: 'Draw 2 cards.', up: { draw: 3, desc: 'Draw 3 cards.' } },
  { id: 'brace', name: 'Brace the Hull', type: 'skill', rarity: 'common', cost: 1, target: 'self', block: 7, desc: 'Gain 7 Block.', up: { block: 10, desc: 'Gain 10 Block.' } },
  { id: 'quick_step', name: 'Quick Step', type: 'skill', rarity: 'common', cost: 0, target: 'self', block: 3, draw: 1, desc: 'Gain 3 Block. Draw 1 card.', up: { block: 5, desc: 'Gain 5 Block. Draw 1 card.' } },
  { id: 'soot_screen', name: 'Soot Screen', type: 'skill', rarity: 'common', cost: 1, target: 'self', block: 4, weakAll: 1, desc: 'Gain 4 Block. Apply 1 Weak to ALL.', up: { block: 6, weakAll: 2, desc: 'Gain 6 Block. Apply 2 Weak to ALL.' } },
  { id: 'second_wind', name: 'Second Wind', type: 'skill', rarity: 'common', cost: 1, target: 'self', energy: 1, draw: 1, exhaust: true, desc: 'Gain 1 Energy. Draw 1. Exhaust.', up: { energy: 2, desc: 'Gain 2 Energy. Draw 1. Exhaust.' } },
  { id: 'iron_mast', name: 'Iron Mast', type: 'skill', rarity: 'uncommon', cost: 2, target: 'self', block: 12, desc: 'Gain 12 Block.', up: { block: 16, desc: 'Gain 16 Block.' } },
  { id: 'thorn_shroud', name: 'Thorn Shroud', type: 'skill', rarity: 'uncommon', cost: 1, target: 'self', thorns: 3, block: 4, desc: 'Gain 3 Thorns and 4 Block.', up: { thorns: 5, block: 6, desc: 'Gain 5 Thorns and 6 Block.' } },
  { id: 'deep_breath', name: 'Deep Breath', type: 'skill', rarity: 'uncommon', cost: 0, target: 'self', draw: 2, exhaust: true, desc: 'Draw 2 cards. Exhaust.', up: { draw: 3, desc: 'Draw 3 cards. Exhaust.' } },
  { id: 'war_chant', name: 'War Chant', type: 'skill', rarity: 'uncommon', cost: 1, target: 'self', strength: 2, desc: 'Gain 2 Strength.', up: { strength: 3, desc: 'Gain 3 Strength.' } },
  { id: 'ash_poultice', name: 'Ash Poultice', type: 'skill', rarity: 'uncommon', cost: 1, target: 'self', heal: 6, exhaust: true, desc: 'Heal 6 HP. Exhaust.', up: { heal: 9, desc: 'Heal 9 HP. Exhaust.' } },
  { id: 'read_the_current', name: 'Read the Current', type: 'skill', rarity: 'uncommon', cost: 1, target: 'self', draw: 2, block: 4, desc: 'Draw 2 cards. Gain 4 Block.', up: { draw: 3, block: 6, desc: 'Draw 3 cards. Gain 6 Block.' } },
  { id: 'ember_surge', name: 'Ember Surge', type: 'skill', rarity: 'uncommon', cost: 0, target: 'self', energy: 2, exhaust: true, desc: 'Gain 2 Energy. Exhaust.', up: { energy: 3, desc: 'Gain 3 Energy. Exhaust.' } },
  { id: 'glass_ward', name: 'Glass Ward', type: 'skill', rarity: 'uncommon', cost: 1, target: 'self', block: 8, thorns: 2, desc: 'Gain 8 Block and 2 Thorns.', up: { block: 11, thorns: 3, desc: 'Gain 11 Block and 3 Thorns.' } },
  { id: 'vuln_mark', name: 'Mark of Dawn', type: 'skill', rarity: 'common', cost: 1, target: 'enemy', vuln: 3, desc: 'Apply 3 Vulnerable.', up: { vuln: 4, desc: 'Apply 4 Vulnerable.' } },
  { id: 'sapping_mist', name: 'Sapping Mist', type: 'skill', rarity: 'common', cost: 1, target: 'enemy', weak: 3, desc: 'Apply 3 Weak.', up: { weak: 4, desc: 'Apply 4 Weak.' } },
  { id: 'toxic_rain', name: 'Toxic Rain', type: 'skill', rarity: 'uncommon', cost: 1, target: 'all', poison: 3, desc: 'Apply 3 Poison to ALL enemies.', up: { poison: 5, desc: 'Apply 5 Poison to ALL enemies.' }, unlock: true },
  { id: 'dawn_chorus', name: 'Dawn Chorus', type: 'skill', rarity: 'rare', cost: 2, target: 'self', draw: 3, energy: 1, desc: 'Draw 3 cards. Gain 1 Energy.', up: { draw: 4, energy: 1, desc: 'Draw 4 cards. Gain 1 Energy.' } },
  { id: 'unbreakable', name: 'Unbreakable', type: 'skill', rarity: 'rare', cost: 2, target: 'self', block: 15, thorns: 3, desc: 'Gain 15 Block and 3 Thorns.', up: { block: 20, thorns: 4, desc: 'Gain 20 Block and 4 Thorns.' } },
  { id: 'ferrymans_toll', name: "Ferryman's Toll", type: 'skill', rarity: 'rare', cost: 1, target: 'self', energy: 2, draw: 2, exhaust: true, desc: 'Gain 2 Energy. Draw 2. Exhaust.', up: { energy: 2, draw: 3, desc: 'Gain 2 Energy. Draw 3. Exhaust.' }, unlock: true },
  { id: 'suns_return', name: "Sun's Return", type: 'skill', rarity: 'rare', cost: 2, target: 'self', heal: 12, block: 8, exhaust: true, desc: 'Heal 12 HP. Gain 8 Block. Exhaust.', up: { heal: 16, block: 10, desc: 'Heal 16 HP. Gain 10 Block. Exhaust.' }, unlock: true },
  { id: 'ashen_aegis', name: 'Ashen Aegis', type: 'skill', rarity: 'uncommon', cost: 1, target: 'self', block: 6, strength: 1, desc: 'Gain 6 Block and 1 Strength.', up: { block: 9, strength: 2, desc: 'Gain 9 Block and 2 Strength.' }, unlock: true },
  // ---- Powers (8) ----
  { id: 'ember_heart', name: 'Ember Heart', type: 'power', rarity: 'uncommon', cost: 1, target: 'self', power: { strengthPerTurn: 1 }, desc: 'At the start of your turn, gain 1 Strength.', up: { power: { strengthPerTurn: 2 }, desc: 'At the start of your turn, gain 2 Strength.' } },
  { id: 'thorn_crown', name: 'Thorn Crown', type: 'power', rarity: 'uncommon', cost: 1, target: 'self', power: { thorns: 3 }, desc: 'Gain 3 Thorns for this fight.', up: { power: { thorns: 5 }, desc: 'Gain 5 Thorns for this fight.' } },
  { id: 'lantern_oil', name: 'Lantern Oil', type: 'power', rarity: 'rare', cost: 1, target: 'self', power: { energyPerTurn: 1 }, desc: 'Gain 1 extra Energy each turn.', up: { cost: 0, power: { energyPerTurn: 1 }, desc: 'Gain 1 extra Energy each turn.' }, unlock: true },
  { id: 'ash_armor', name: 'Ash Armor', type: 'power', rarity: 'uncommon', cost: 1, target: 'self', power: { blockPerTurn: 4 }, desc: 'At the start of your turn, gain 4 Block.', up: { power: { blockPerTurn: 6 }, desc: 'At the start of your turn, gain 6 Block.' } },
  { id: 'venom_coil', name: 'Venom Coil', type: 'power', rarity: 'uncommon', cost: 1, target: 'self', power: { poisonPerTurn: 2 }, desc: 'At the start of your turn, apply 2 Poison to ALL enemies.', up: { power: { poisonPerTurn: 3 }, desc: 'At the start of your turn, apply 3 Poison to ALL enemies.' } },
  { id: 'dawn_pact', name: 'Dawn Pact', type: 'power', rarity: 'rare', cost: 2, target: 'self', power: { drawPerTurn: 1, healPerTurn: 1 }, desc: 'Draw 1 extra card and heal 1 each turn.', up: { power: { drawPerTurn: 1, healPerTurn: 2 }, desc: 'Draw 1 extra card and heal 2 each turn.' }, unlock: true },
  { id: 'regent_bane', name: 'Regent Bane', type: 'power', rarity: 'rare', cost: 1, target: 'self', power: { vulnPerTurn: 1 }, desc: 'At the start of your turn, apply 1 Vulnerable to ALL enemies.', up: { power: { vulnPerTurn: 2 }, desc: 'At the start of your turn, apply 2 Vulnerable to ALL enemies.' }, unlock: true },
  { id: 'bell_guardian', name: 'Bell Guardian', type: 'power', rarity: 'rare', cost: 2, target: 'self', power: { blockPerTurn: 3, thorns: 2 }, desc: 'Gain 3 Block each turn and 2 Thorns.', up: { power: { blockPerTurn: 5, thorns: 3 }, desc: 'Gain 5 Block each turn and 3 Thorns.' }, unlock: true },
];

export const STARTER_DECK = ['strike', 'strike', 'strike', 'strike', 'strike', 'defend', 'defend', 'defend', 'defend', 'lantern_light'];

export const STATUSES = {
  strength: { name: 'Strength', icon: '💪', desc: 'Attacks deal +N damage.' },
  vulnerable: { name: 'Vulnerable', icon: '🎯', desc: 'Takes 50% more attack damage.' },
  weak: { name: 'Weak', icon: '🌀', desc: 'Deals 25% less attack damage.' },
  poison: { name: 'Poison', icon: '☠', desc: 'Loses N HP at turn start, then N decreases by 1.' },
  thorns: { name: 'Thorns', icon: '🌵', desc: 'Attackers take N damage back.' },
  block: { name: 'Block', icon: '🛡', desc: 'Absorbs damage. Resets each turn.' },
};

// Intent kinds: attack, multi, block, buff, debuff(weak|vuln), charge -> heavy.
export const ENEMIES = [
  { id: 'cinder_imp', name: 'Cinder Imp', hp: [24, 30], kind: 'imp', pattern: [{ kind: 'attack', dmg: 5 }, { kind: 'attack', dmg: 6 }, { kind: 'multi', dmg: 2, hits: 3 }] },
  { id: 'ash_rat', name: 'Ash Rat', hp: [20, 26], kind: 'rat', pattern: [{ kind: 'multi', dmg: 3, hits: 2 }, { kind: 'attack', dmg: 5 }] },
  { id: 'soot_sprite', name: 'Soot Sprite', hp: [22, 28], kind: 'sprite', pattern: [{ kind: 'debuff', effect: 'weak', amt: 2 }, { kind: 'attack', dmg: 6 }, { kind: 'attack', dmg: 7 }] },
  { id: 'drowned_acolyte', name: 'Drowned Acolyte', hp: [30, 38], kind: 'acolyte', pattern: [{ kind: 'attack', dmg: 7 }, { kind: 'block', amt: 8 }, { kind: 'attack', dmg: 9 }] },
  { id: 'rust_hound', name: 'Rust Hound', hp: [28, 36], kind: 'hound', pattern: [{ kind: 'attack', dmg: 8 }, { kind: 'multi', dmg: 3, hits: 3 }, { kind: 'attack', dmg: 8 }] },
  { id: 'bell_wraith', name: 'Bell Wraith', hp: [26, 34], kind: 'wraith', pattern: [{ kind: 'debuff', effect: 'vuln', amt: 2 }, { kind: 'attack', dmg: 8 }, { kind: 'charge' }, { kind: 'heavy', dmg: 16 }] },
  { id: 'ember_cultist', name: 'Ember Cultist', hp: [32, 40], kind: 'cultist', pattern: [{ kind: 'buff', str: 2 }, { kind: 'attack', dmg: 7 }, { kind: 'attack', dmg: 9 }] },
  { id: 'spire_gargoyle', name: 'Spire Gargoyle', hp: [38, 48], kind: 'gargoyle', pattern: [{ kind: 'block', amt: 10 }, { kind: 'attack', dmg: 10 }, { kind: 'charge' }, { kind: 'heavy', dmg: 18 }] },
  { id: 'tar_skeleton', name: 'Tar Skeleton', hp: [30, 38], kind: 'skeleton', pattern: [{ kind: 'attack', dmg: 8 }, { kind: 'attack', dmg: 8 }, { kind: 'multi', dmg: 2, hits: 4 }] },
  { id: 'mist_serpent', name: 'Mist Serpent', hp: [34, 44], kind: 'serpent', pattern: [{ kind: 'debuff', effect: 'weak', amt: 2 }, { kind: 'multi', dmg: 4, hits: 2 }, { kind: 'attack', dmg: 11 }] },
  { id: 'ash_knight', name: 'Ash Knight', hp: [44, 54], kind: 'knight', pattern: [{ kind: 'attack', dmg: 10 }, { kind: 'block', amt: 12 }, { kind: 'attack', dmg: 12 }] },
  { id: 'lantern_ghoul', name: 'Lantern Ghoul', hp: [36, 46], kind: 'ghoul', pattern: [{ kind: 'attack', dmg: 9 }, { kind: 'buff', str: 2 }, { kind: 'multi', dmg: 3, hits: 3 }] },
  { id: 'dusk_mage', name: 'Dusk Mage', hp: [34, 42], kind: 'mage', pattern: [{ kind: 'debuff', effect: 'vuln', amt: 2 }, { kind: 'charge' }, { kind: 'heavy', dmg: 17 }, { kind: 'attack', dmg: 8 }] },
  { id: 'spire_brute', name: 'Spire Brute', hp: [52, 64], kind: 'brute', pattern: [{ kind: 'attack', dmg: 11 }, { kind: 'charge' }, { kind: 'heavy', dmg: 20 }, { kind: 'attack', dmg: 11 }] },
];

export const ELITES = [
  { id: 'elite_ferryman', name: 'The Drowned Ferryman', hp: [85, 95], kind: 'ferryman', pattern: [{ kind: 'attack', dmg: 11 }, { kind: 'multi', dmg: 4, hits: 3 }, { kind: 'debuff', effect: 'weak', amt: 2 }, { kind: 'charge' }, { kind: 'heavy', dmg: 22 }] },
  { id: 'elite_bellkeeper', name: 'Bellkeeper of Ash', hp: [95, 108], kind: 'bellkeeper', pattern: [{ kind: 'buff', str: 2 }, { kind: 'attack', dmg: 12 }, { kind: 'block', amt: 14 }, { kind: 'charge' }, { kind: 'heavy', dmg: 24 }] },
  { id: 'elite_cinderqueen', name: 'Cinder Queen', hp: [88, 100], kind: 'queen', pattern: [{ kind: 'multi', dmg: 5, hits: 2 }, { kind: 'debuff', effect: 'vuln', amt: 2 }, { kind: 'attack', dmg: 13 }, { kind: 'charge' }, { kind: 'heavy', dmg: 23 }] },
];

export const BOSS = {
  id: 'ashen_regent', name: 'The Ashen Regent', hp: 165, kind: 'regent',
  pattern: [{ kind: 'attack', dmg: 12 }, { kind: 'debuff', effect: 'vuln', amt: 2 }, { kind: 'multi', dmg: 4, hits: 3 }, { kind: 'block', amt: 14 }, { kind: 'charge' }, { kind: 'heavy', dmg: 24 }],
  phase2: [{ kind: 'buff', str: 3 }, { kind: 'attack', dmg: 14 }, { kind: 'multi', dmg: 5, hits: 3 }, { kind: 'charge' }, { kind: 'heavy', dmg: 28 }, { kind: 'debuff', effect: 'weak', amt: 2 }],
};

export const RELICS = [
  { id: 'ember_locket', name: 'Ember Locket', icon: '🔥', desc: 'Start each combat with 6 Block.', fx: { startBlock: 6 } },
  { id: 'ferry_token', name: 'Ferry Token', icon: '🪙', desc: 'Gain 25% more gold.', fx: { goldMul: 1.25 } },
  { id: 'ashen_charm', name: 'Ashen Charm', icon: '🧿', desc: 'Heal 3 HP after each combat.', fx: { healAfterCombat: 3 } },
  { id: 'kindling', name: 'Kindling Bundle', icon: '🪵', desc: 'Start each combat with 1 Strength.', fx: { startStrength: 1 } },
  { id: 'thorn_brooch', name: 'Thorn Brooch', icon: '🌹', desc: 'Start each combat with 2 Thorns.', fx: { startThorns: 2 } },
  { id: 'oil_flask', name: 'Oil Flask', icon: '🫙', desc: 'Draw 1 extra card on turn 1.', fx: { firstDraw: 1 } },
  { id: 'bell_shard', name: 'Bell Shard', icon: '🔔', desc: 'Your first attack each combat deals +4 damage.', fx: { firstAttackBonus: 4 } },
  { id: 'regents_seal', name: "Regent's Seal", icon: '👑', desc: 'Start each combat: apply 2 Vulnerable to ALL enemies.', fx: { startVulnAll: 2 } },
  { id: 'mist_veil', name: 'Mist Veil', icon: '🌫', desc: 'Start each combat: apply 2 Weak to ALL enemies.', fx: { startWeakAll: 2 } },
  { id: 'venom_vial', name: 'Venom Vial', icon: '🧪', desc: 'Start each combat: apply 3 Poison to ALL enemies.', fx: { startPoisonAll: 3 } },
  { id: 'iron_keel', name: 'Iron Keel', icon: '⚓', desc: '+10 Max HP.', fx: { maxHp: 10 } },
  { id: 'sun_coin', name: 'Sun Coin', icon: '☀', desc: 'Gain 1 extra Energy on turn 1.', fx: { firstEnergy: 1 } },
  { id: 'card_sleeve', name: 'Gilded Sleeve', icon: '✨', desc: 'Card rewards offer 1 extra choice.', fx: { rewardPlus: 1 } },
  { id: 'merchant_mark', name: 'Merchant Mark', icon: '🏷', desc: 'Shop prices are 20% lower.', fx: { shopDiscount: 0.2 } },
  { id: 'campfire_ember', name: 'Campfire Ember', icon: '🏕', desc: 'Resting heals 50% more.', fx: { restHealMul: 1.5 } },
  { id: 'blood_lantern', name: 'Blood Lantern', icon: '🏮', desc: 'Heal 2 HP whenever an enemy dies.', fx: { healOnKill: 2 } },
  { id: 'war_drum', name: 'War Drum', icon: '🥁', desc: 'Gain 1 Strength whenever an enemy dies.', fx: { strengthOnKill: 1 } },
  { id: 'stone_skin', name: 'Stone Skin', icon: '🪨', desc: 'Keep half your Block between turns (rounded down).', fx: { retainBlock: 0.5 } },
  { id: 'potion_belt', name: 'Potion Belt', icon: '🧴', desc: '+1 potion slot.', fx: { potionSlots: 1 } },
  { id: 'echo_bell', name: 'Echo Bell', icon: '🎐', desc: 'Playing a Power gives 5 Block.', fx: { blockOnPower: 5 } },
  { id: 'dawn_feather', name: 'Dawn Feather', icon: '🪶', desc: 'Draw 1 extra card each turn.', fx: { drawPerTurn: 1 } },
  { id: 'ember_crown', name: 'Ember Crown', icon: '👑', desc: 'Gain 1 extra Energy each turn. Enemies have +10% HP.', fx: { energyPerTurn: 1, enemyHpMul: 1.1 } },
  { id: 'grave_coin', name: 'Grave Coin', icon: '⚰', desc: 'Start each combat with 2 Strength, lose 4 HP.', fx: { startStrength: 2, startLoseHp: 4 } },
  { id: 'first_flame', name: 'First Flame', icon: '🕯', desc: 'Heal 8 HP after elite and boss fights.', fx: { healAfterElite: 8 } },
];

export const POTIONS = [
  { id: 'ember_draught', name: 'Ember Draught', icon: '🧡', desc: 'Gain 2 Energy.', fx: { energy: 2 } },
  { id: 'swift_tonic', name: 'Swift Tonic', icon: '💨', desc: 'Draw 3 cards.', fx: { draw: 3 } },
  { id: 'iron_elixir', name: 'Iron Elixir', icon: '🛡', desc: 'Gain 12 Block.', fx: { block: 12 } },
  { id: 'venom_flask', name: 'Venom Flask', icon: '☠', desc: 'Apply 8 Poison to ALL enemies.', fx: { poisonAll: 8 } },
  { id: 'fury_brew', name: 'Fury Brew', icon: '💥', desc: 'Gain 2 Strength.', fx: { strength: 2 } },
  { id: 'dawn_salve', name: 'Dawn Salve', icon: '🌅', desc: 'Heal 10 HP.', fx: { heal: 10 } },
];

export const EVENTS = [
  { id: 'sunken_shrine', name: 'Sunken Shrine', text: 'A shrine of the First Light glows beneath black water. Coins glitter on its steps.', choices: [
    { label: 'Offer 30 gold', fx: { gold: -30, heal: 12 }, out: 'Warm light knits your wounds. Heal 12 HP.' },
    { label: 'Pry loose the coins', fx: { gold: 45, hp: -6 }, out: 'You take 45 gold. Something in the water bites: lose 6 HP.' },
    { label: 'Leave', fx: {}, out: 'You row on, lantern low.' } ] },
  { id: 'ashen_library', name: 'Ashen Library', text: 'Shelves of burned books. One page still smoulders with a usable trick.', choices: [
    { label: 'Study the page', fx: { upgradeRandom: true }, out: 'A random card in your deck is upgraded.' },
    { label: 'Take a charred tome', fx: { card: true }, out: 'You add a random card to your deck.' },
    { label: 'Leave', fx: {}, out: 'Ash settles behind you.' } ] },
  { id: 'ferryman_ghost', name: 'Ghost of the Ferry', text: 'A translucent ferryman holds out a hollow hand. "One fare, one favour."', choices: [
    { label: 'Pay 40 gold', fx: { gold: -40, relic: true }, out: 'He gives you a relic from the drowned hold.' },
    { label: 'Give a card', fx: { removeRandom: true, gold: 60 }, out: 'A random card dissolves; he pays 60 gold.' },
    { label: 'Refuse', fx: {}, out: 'His lantern fades.' } ] },
  { id: 'ember_well', name: 'Ember Well', text: 'A well of living embers. Drinking deep could temper or burn you.', choices: [
    { label: 'Drink deep', fx: { maxHp: 6, hp: -8 }, out: '+6 Max HP, but lose 8 HP now.' },
    { label: 'Sip carefully', fx: { heal: 8 }, out: 'Heal 8 HP.' },
    { label: 'Leave', fx: {}, out: 'You keep your distance.' } ] },
  { id: 'broken_bell', name: 'The Broken Bell', text: 'A fallen bell, cracked. Its tone still bends the air.', choices: [
    { label: 'Ring it', fx: { upgradeRandom: true, hp: -5 }, out: 'The tone upgrades a random card. Lose 5 HP.' },
    { label: 'Melt a shard', fx: { gold: 50 }, out: 'You sell the shard for 50 gold.' },
    { label: 'Leave', fx: {}, out: 'Silence returns.' } ] },
  { id: 'dusk_market', name: 'Dusk Market', text: 'A stall of impossible goods, priced in memories.', choices: [
    { label: 'Buy a potion (25g)', fx: { gold: -25, potion: true }, out: 'You gain a random potion.' },
    { label: 'Buy a card (45g)', fx: { gold: -45, card: true }, out: 'You add a random card to your deck.' },
    { label: 'Leave', fx: {}, out: 'The stall folds into mist.' } ] },
  { id: 'thorn_garden', name: 'Thorn Garden', text: 'Black roses grow through a drowned chapel. Their thorns hum.', choices: [
    { label: 'Gather thorns', fx: { card: true, hp: -4 }, out: 'You gain a card. Lose 4 HP to the thorns.' },
    { label: 'Rest among roses', fx: { heal: 10 }, out: 'Heal 10 HP.' },
    { label: 'Leave', fx: {}, out: 'Petals close behind you.' } ] },
  { id: 'regents_tax', name: "Regent's Tax", text: 'An ash-collector demands the Regent’s toll.', choices: [
    { label: 'Pay 35 gold', fx: { gold: -35 }, out: 'He stamps your hand and vanishes.' },
    { label: 'Refuse', fx: { hp: -9, gold: 20 }, out: 'You fight him off: lose 9 HP, take 20 gold.' },
    { label: 'Hide', fx: {}, out: 'You slip away in the mist.' } ] },
  { id: 'first_light_spark', name: 'Spark of First Light', text: 'A spark of the stolen dawn drifts above the water, waiting.', choices: [
    { label: 'Catch it', fx: { maxHp: 4, heal: 4 }, out: '+4 Max HP and heal 4.' },
    { label: 'Bottle it', fx: { potion: true }, out: 'You gain a random potion.' },
    { label: 'Leave', fx: {}, out: 'The spark drifts on.' } ] },
  { id: 'sunken_vault', name: 'Sunken Vault', text: 'A vault door, half-open. Gold — and a trap of ash.', choices: [
    { label: 'Force it', fx: { gold: 80, hp: -10 }, out: 'Take 80 gold. The trap costs 10 HP.' },
    { label: 'Disarm carefully', fx: { gold: 40 }, out: 'Take 40 gold, cleanly.' },
    { label: 'Leave', fx: {}, out: 'Some doors stay shut.' } ] },
];
