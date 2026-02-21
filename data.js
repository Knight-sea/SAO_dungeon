// ═══════════════════════════════════════════════════════════════════════
// AINCRAD CHRONICLES — data.js
// 静的マスターデータ（変更しても既存セーブが壊れないよう分離）
// ═══════════════════════════════════════════════════════════════════════

const GAME_VERSION = "0.3.0";

// ── 武器種 20種 ────────────────────────────────────────────────────────
const WEAPON_TYPES = [
  { id:"sword1h",  name:"片手剣",   icon:"⚔",  category:"刃",   title:"剣士" },
  { id:"sword2h",  name:"両手剣",   icon:"🗡",  category:"刃",   title:"大剣士" },
  { id:"rapier",   name:"レイピア", icon:"🤺",  category:"刃",   title:"細剣使い" },
  { id:"dagger",   name:"短剣",     icon:"🔪",  category:"刃",   title:"暗殺者" },
  { id:"katana",   name:"片手曲刀", icon:"🌙",  category:"刃",   title:"侍" },
  { id:"katana2h", name:"両手曲刀", icon:"⛩",  category:"刃",   title:"剣鬼" },
  { id:"axe1h",    name:"片手斧",   icon:"🪓",  category:"重",   title:"斧使い" },
  { id:"axe2h",    name:"両手斧",   icon:"🏔",  category:"重",   title:"大斧士" },
  { id:"mace",     name:"メイス",   icon:"🔨",  category:"重",   title:"鈍器士" },
  { id:"hammer",   name:"大槌",     icon:"⚒",  category:"重",   title:"鍛冶屋兼士" },
  { id:"spear",    name:"槍",       icon:"🔱",  category:"穿",   title:"槍使い" },
  { id:"halberd",  name:"薙刀",     icon:"🏮",  category:"穿",   title:"薙刀士" },
  { id:"lance",    name:"ランス",   icon:"🎯",  category:"穿",   title:"騎兵" },
  { id:"wand",     name:"杖",       icon:"🪄",  category:"術",   title:"術士" },
  { id:"staff",    name:"魔法棒",   icon:"✨",  category:"術",   title:"魔術師" },
  { id:"bow",      name:"弓",       icon:"🏹",  category:"遠",   title:"射手" },
  { id:"crossbow", name:"クロスボウ",icon:"🎖", category:"遠",   title:"狙撃手" },
  { id:"shield1h", name:"盾+片手",  icon:"🛡",  category:"防",   title:"盾士" },
  { id:"knuckle",  name:"拳",       icon:"👊",  category:"体",   title:"格闘士" },
  { id:"whip",     name:"鞭",       icon:"〰",  category:"特",   title:"鞭使い" },
];

// 武器種ごとの動作プリセット
const WEAPON_MOVES = {
  sword1h:  [
    { id:"su_up",    name:"切り上げ",   icon:"↗", mp:2, power:90,  effect:"" },
    { id:"su_horiz", name:"横薙ぎ",     icon:"→", mp:2, power:85,  effect:"" },
    { id:"su_stab",  name:"突き",       icon:"⤴", mp:3, power:110, effect:"" },
    { id:"su_down",  name:"縦斬り",     icon:"↓", mp:3, power:100, effect:"" },
    { id:"su_step",  name:"踏み込み",   icon:"👣", mp:1, power:70,  effect:"" },
    { id:"su_spin",  name:"回転斬り",   icon:"🔄", mp:4, power:130, effect:"全体攻撃" },
    { id:"su_parry", name:"受け流し",   icon:"🛡", mp:2, power:0,   effect:"次攻撃回避率+50%" },
    { id:"su_rush",  name:"突進",       icon:"💨", mp:3, power:120, effect:"先制" },
  ],
  rapier:   [
    { id:"rp_thrust","name":"連突き",   icon:"▶▶", mp:2, power:80,  effect:"" },
    { id:"rp_feint", name:"フェイント", icon:"🔀", mp:2, power:0,   effect:"次攻撃クリット+30%" },
    { id:"rp_lunge", name:"ランジュ",   icon:"🎯", mp:4, power:160, effect:"部位狙い" },
    { id:"rp_blade", name:"ブレード",   icon:"⚡", mp:3, power:110, effect:"" },
    { id:"rp_spin",  name:"スピン",     icon:"🌀", mp:3, power:100, effect:"" },
    { id:"rp_counter","name":"カウンター",icon:"↩",mp:3, power:140, effect:"反撃発動時のみ" },
  ],
  katana:   [
    { id:"kt_iai",   name:"居合い",     icon:"⚡", mp:4, power:180, effect:"先制" },
    { id:"kt_draw",  name:"抜刀",       icon:"🌙", mp:2, power:95,  effect:"" },
    { id:"kt_slash", name:"流し斬り",   icon:"〰", mp:2, power:100, effect:"" },
    { id:"kt_wind",  name:"風斬り",     icon:"💨", mp:3, power:115, effect:"" },
    { id:"kt_void",  name:"無の構え",   icon:"⭕", mp:2, power:0,   effect:"次攻撃威力+50%" },
    { id:"kt_flash", name:"閃光斬",     icon:"✨", mp:5, power:200, effect:"" },
  ],
  axe2h:    [
    { id:"ax_chop",  name:"薙ぎ払い",   icon:"🪓", mp:3, power:140, effect:"" },
    { id:"ax_smash", name:"叩き割り",   icon:"💥", mp:4, power:160, effect:"防御無視" },
    { id:"ax_spin",  name:"旋転斬",     icon:"🔄", mp:4, power:150, effect:"全体攻撃" },
    { id:"ax_leap",  name:"跳躍斬",     icon:"⬆", mp:5, power:200, effect:"スタン" },
    { id:"ax_guard", name:"斧受け",     icon:"🛡", mp:2, power:0,   effect:"ダメージ軽減30%" },
  ],
  hammer:   [
    { id:"hm_bash",  name:"強打",       icon:"⚒", mp:3, power:130, effect:"スタン30%" },
    { id:"hm_crush", name:"粉砕",       icon:"💢", mp:4, power:160, effect:"防御ダウン" },
    { id:"hm_quake", name:"地震打",     icon:"🌊", mp:5, power:120, effect:"全体攻撃" },
    { id:"hm_forge", name:"鍛冶打ち",   icon:"🔥", mp:2, power:100, effect:"" },
  ],
  spear:    [
    { id:"sp_thrust","name":"槍突き",   icon:"🔱", mp:2, power:110, effect:"" },
    { id:"sp_range", name:"間合い刺し", icon:"↔", mp:3, power:120, effect:"遠距離" },
    { id:"sp_sweep", name:"薙ぎ払い",   icon:"〰", mp:3, power:100, effect:"全体" },
    { id:"sp_drive", name:"一閃突き",   icon:"⚡", mp:4, power:170, effect:"" },
    { id:"sp_block", name:"槍防御",     icon:"🛡", mp:2, power:0,   effect:"ダメージ軽減" },
    { id:"sp_leap",  name:"飛び込み槍", icon:"🚀", mp:4, power:150, effect:"先制" },
  ],
  bow:      [
    { id:"bw_shot",  name:"矢射ち",     icon:"🏹", mp:1, power:80,  effect:"" },
    { id:"bw_rapid", name:"速射",       icon:"🎯", mp:3, power:70,  effect:"2回攻撃" },
    { id:"bw_aim",   name:"狙い撃ち",   icon:"👁", mp:3, power:160, effect:"部位狙い" },
    { id:"bw_rain",  name:"矢雨",       icon:"🌧", mp:5, power:90,  effect:"全体攻撃" },
    { id:"bw_power", name:"強弓",       icon:"💪", mp:4, power:200, effect:"" },
  ],
  knuckle:  [
    { id:"kn_jab",   name:"ジャブ",     icon:"👊", mp:1, power:70,  effect:"" },
    { id:"kn_hook",  name:"フック",     icon:"🥊", mp:2, power:95,  effect:"" },
    { id:"kn_combo", name:"連撃",       icon:"💥", mp:3, power:80,  effect:"3回攻撃" },
    { id:"kn_kick",  name:"蹴り",       icon:"🦵", mp:2, power:100, effect:"" },
    { id:"kn_throw", name:"投げ",       icon:"🤸", mp:3, power:110, effect:"スタン" },
    { id:"kn_surge", name:"気功打",     icon:"⚡", mp:5, power:220, effect:"" },
  ],
  wand:     [
    { id:"wd_hit",   name:"魔法打撃",   icon:"🪄", mp:2, power:90,  effect:"" },
    { id:"wd_wave",  name:"魔力波",     icon:"〰", mp:3, power:110, effect:"" },
    { id:"wd_burst", name:"爆発",       icon:"💥", mp:5, power:180, effect:"全体攻撃" },
    { id:"wd_buff",  name:"強化",       icon:"⬆", mp:3, power:0,   effect:"ATK+20%" },
  ],
  // デフォルト（上記以外の武器に適用）
  _default: [
    { id:"df_atk",  name:"攻撃",       icon:"⚔", mp:2, power:100, effect:"" },
    { id:"df_heavy", name:"重撃",      icon:"💥", mp:4, power:150, effect:"" },
    { id:"df_guard","name":"防御",     icon:"🛡", mp:2, power:0,   effect:"ダメージ軽減" },
    { id:"df_jump", name:"跳躍攻撃",   icon:"⬆", mp:3, power:120, effect:"" },
  ],
};
// 定義されていない武器種は_defaultを使う
function getMovesForWeapon(weaponTypeId) {
  return WEAPON_MOVES[weaponTypeId] || WEAPON_MOVES._default;
}

// ── 武器派生ツリー（各武器種Tier1〜10 + 派生）─────────────────────────
function generateWeaponTree(weaponTypeId) {
  const wt = WEAPON_TYPES.find(w=>w.id===weaponTypeId);
  if(!wt) return [];
  const tiers = [];
  for(let t=1; t<=10; t++) {
    const base = { id:`${weaponTypeId}_t${t}`, name:`T${t} ${wt.name}`, tier:t, type:weaponTypeId, branch:"標準", atk: 8 + t*4 };
    const branches = [base];
    if(t >= 3) branches.push({ id:`${weaponTypeId}_t${t}_a`, name:`T${t} ${wt.name}【速】`, tier:t, type:weaponTypeId, branch:"速攻型", atk: 7+t*4, agi:t });
    if(t >= 5) branches.push({ id:`${weaponTypeId}_t${t}_b`, name:`T${t} ${wt.name}【重】`, tier:t, type:weaponTypeId, branch:"重撃型", atk:10+t*4, str:t });
    if(t >= 7) branches.push({ id:`${weaponTypeId}_t${t}_c`, name:`T${t} ${wt.name}【銘】`, tier:t, type:weaponTypeId, branch:"銘入専用", atk:11+t*4, special:"銘入り時のみ強化可能", inscribed:true });
    tiers.push({ tier:t, weapons: branches });
  }
  return tiers;
}

// ── 防具種 ──────────────────────────────────────────────────────────────
const ARMOR_CATEGORIES = [
  { id:"head",  name:"頭部", icon:"⛑" },
  { id:"body",  name:"胴体", icon:"🦺" },
  { id:"legs",  name:"脚部", icon:"🦾" },
  { id:"acc",   name:"装飾", icon:"💍" },
];
const ARMOR_TYPES = {
  head:  [
    { id:"leather_helm", name:"革兜",     baseVit:3 },
    { id:"iron_helm",    name:"鉄兜",     baseVit:6 },
    { id:"knight_helm",  name:"騎士兜",   baseVit:10 },
    { id:"magic_crown",  name:"魔法冠",   baseVit:4, mp:10 },
    { id:"light_cap",    name:"軽装帽",   baseVit:2, agi:3 },
  ],
  body:  [
    { id:"leather_armor","name":"革鎧",   baseVit:5 },
    { id:"chain_mail",   name:"鎖帷子",   baseVit:8 },
    { id:"iron_armor",   name:"鉄鎧",     baseVit:12 },
    { id:"knight_armor", name:"騎士鎧",   baseVit:18 },
    { id:"battle_robe",  name:"戦闘ローブ",baseVit:6, mp:15 },
  ],
  legs:  [
    { id:"leather_legs", name:"革脚当て", baseVit:3 },
    { id:"iron_legs",    name:"鉄脚当て", baseVit:6 },
    { id:"swift_boots",  name:"疾風の靴", baseVit:2, agi:5 },
    { id:"heavy_boots",  name:"重戦靴",   baseVit:8, str:3 },
    { id:"magic_sandal", name:"魔法の草鞋",baseVit:2, mp:8 },
  ],
  acc:   [
    { id:"iron_ring",    name:"鉄の指輪", baseVit:1, atk:2 },
    { id:"speed_amulet", name:"速度の首飾り",baseVit:0, agi:4 },
    { id:"power_bangle", name:"力の腕輪", baseVit:0, str:5 },
    { id:"magic_orb",    name:"魔力の珠", baseVit:0, mp:20 },
    { id:"guard_charm",  name:"守護の護符",baseVit:4 },
  ],
};

// ── 消耗品 ──────────────────────────────────────────────────────────────
const CONSUMABLE_CATEGORIES = [
  { id:"potion",  name:"ポーション", icon:"🧪" },
  { id:"food",    name:"料理",       icon:"🍖" },
  { id:"buff",    name:"強化アイテム",icon:"⬆" },
  { id:"special", name:"特殊アイテム",icon:"💎" },
];
const CONSUMABLE_TYPES = {
  potion: [
    { id:"hp_potion_s",  name:"HPポーション(S)",  effect:"HP+50",    mats:[{name:"ラルシアの草", qty:2}] },
    { id:"hp_potion_m",  name:"HPポーション(M)",  effect:"HP+120",   mats:[{name:"ラルシアの草", qty:5},{name:"清水", qty:1}] },
    { id:"hp_potion_l",  name:"HPポーション(L)",  effect:"HP+250",   mats:[{name:"ラルシアの草",qty:10},{name:"精製水",qty:2}] },
    { id:"mp_potion_s",  name:"MPポーション(S)",  effect:"MP+30",    mats:[{name:"マナの露草", qty:2}] },
    { id:"mp_potion_m",  name:"MPポーション(M)",  effect:"MP+80",    mats:[{name:"マナの露草", qty:5},{name:"清水",qty:1}] },
    { id:"antidote",     name:"解毒薬",            effect:"毒解除",   mats:[{name:"解毒草",qty:3}] },
    { id:"elixir",       name:"エリクサー",        effect:"HP/MP全回復",mats:[{name:"ラルシアの草",qty:15},{name:"マナの露草",qty:15},{name:"竜の涙",qty:1}] },
  ],
  food: [
    { id:"grilled_meat", name:"焼き肉",     effect:"HP+30, STR+1(3ターン)", mats:[{name:"生肉",qty:2}] },
    { id:"fish_stew",    name:"魚のシチュー",effect:"HP+50, VIT+2(5ターン)", mats:[{name:"川魚",qty:2},{name:"塩",qty:1}] },
    { id:"mushroom_soup",name:"キノコスープ",effect:"MP+40, INT+1(3ターン)", mats:[{name:"輝くキノコ",qty:3}] },
    { id:"roast_boar",   name:"猪の丸焼き",  effect:"HP+80, ATK+3(5ターン)", mats:[{name:"猪肉",qty:4},{name:"香草",qty:2}] },
    { id:"crystal_bread",name:"水晶パン",    effect:"HP/MP+40",              mats:[{name:"水晶麦",qty:3},{name:"清水",qty:1}] },
  ],
  buff: [
    { id:"speed_oil",    name:"速度の油",   effect:"AGI+3(5ターン)",   mats:[{name:"素早い虫の羽",qty:5}] },
    { id:"power_stone",  name:"力の石",     effect:"STR+5(3ターン)",   mats:[{name:"赤い鉱石",qty:3}] },
    { id:"iron_skin",    name:"鉄皮の薬",   effect:"VIT+5(5ターン)",   mats:[{name:"鉄鱗",qty:4}] },
    { id:"critical_gem", name:"急所の宝石", effect:"クリット率+20%(3ターン)",mats:[{name:"鋭角水晶",qty:2}] },
  ],
  special: [
    { id:"escape_crystal","name":"脱出の水晶",effect:"任意のタイミングで脱出(1F-74Fのみ)",mats:[{name:"透明な欠片",qty:5}] },
    { id:"scout_crystal", name:"索敵の水晶", effect:"マップ3マス先を可視化",             mats:[{name:"透明な欠片",qty:3}] },
    { id:"repair_kit",    name:"修理キット", effect:"装備耐久度+30",                     mats:[{name:"T1鉄鉱石",qty:3}] },
  ],
};

// ── 採取アイテムマスター（フロア帯別）──────────────────────────────────
const GATHER_ITEMS_BY_FLOOR_BAND = {
  "1-10": [
    { id:"iron_ore",      name:"鉄鉱石",       tier:1, type:"ore",  icon:"⛏" },
    { id:"copper_ore",    name:"銅鉱石",        tier:1, type:"ore",  icon:"⛏" },
    { id:"birch_wood",    name:"白樺の木材",    tier:1, type:"wood", icon:"🌲" },
    { id:"pine_wood",     name:"松の木材",      tier:1, type:"wood", icon:"🌲" },
    { id:"leather",       name:"革",            tier:1, type:"mat",  icon:"🐄" },
    { id:"herb_larcia",   name:"ラルシアの草",  tier:1, type:"herb", icon:"🌿" },
    { id:"herb_mana",     name:"マナの露草",    tier:1, type:"herb", icon:"🌿" },
    { id:"clear_water",   name:"清水",          tier:1, type:"misc", icon:"💧" },
    { id:"small_bone",    name:"小さな骨",      tier:1, type:"mat",  icon:"🦴" },
    { id:"wolf_fang",     name:"狼の牙",        tier:1, type:"mat",  icon:"🐺" },
    { id:"spider_silk",   name:"蜘蛛の糸",      tier:1, type:"mat",  icon:"🕷" },
    { id:"slime_gel",     name:"スライムゲル",  tier:1, type:"mat",  icon:"🫧" },
    { id:"wild_mushroom", name:"野生のキノコ",  tier:1, type:"herb", icon:"🍄" },
    { id:"stone_pebble",  name:"砂利石",        tier:1, type:"misc", icon:"🪨" },
    { id:"bronze_scrap",  name:"青銅の欠片",    tier:1, type:"ore",  icon:"✨" },
    { id:"raw_meat",      name:"生肉",          tier:1, type:"food", icon:"🍖" },
    { id:"river_fish",    name:"川魚",          tier:1, type:"food", icon:"🐟" },
    { id:"fresh_salt",    name:"塩",            tier:1, type:"misc", icon:"🧂" },
    { id:"fairy_dust",    name:"妖精の粉",      tier:1, type:"rare", icon:"💫" },
    { id:"clear_shard",   name:"透明な欠片",    tier:1, type:"rare", icon:"💎" },
    { id:"fire_seed",     name:"火種の石",      tier:1, type:"misc", icon:"🔥" },
    { id:"cold_spring",   name:"冷泉",          tier:1, type:"misc", icon:"🌊" },
    { id:"vine_fiber",    name:"蔓の繊維",      tier:1, type:"mat",  icon:"🌱" },
    { id:"shadow_herb",   name:"影草",          tier:1, type:"herb", icon:"🖤" },
    { id:"beast_claw",    name:"獣の爪",        tier:1, type:"mat",  icon:"🐾" },
    { id:"mud_crystal",   name:"泥水晶",        tier:1, type:"ore",  icon:"🔶" },
    { id:"pine_resin",    name:"松脂",          tier:1, type:"misc", icon:"🟡" },
    { id:"toad_skin",     name:"ヒキガエルの皮",tier:1, type:"mat",  icon:"🐸" },
    { id:"red_ore",       name:"赤い鉱石",      tier:1, type:"ore",  icon:"🔴" },
    { id:"swift_wing",    name:"素早い虫の羽",  tier:1, type:"mat",  icon:"🦋" },
  ],
  "11-25": [
    { id:"iron_ore_2",    name:"精鉄鉱石",      tier:2, type:"ore",  icon:"⛏" },
    { id:"mithril_shard", name:"ミスリル欠片",  tier:2, type:"ore",  icon:"💜" },
    { id:"oak_wood",      name:"樫の木材",      tier:2, type:"wood", icon:"🌳" },
    { id:"iron_scale",    name:"鉄鱗",          tier:2, type:"mat",  icon:"🐉" },
    { id:"sharp_crystal", name:"鋭角水晶",      tier:2, type:"ore",  icon:"💎" },
    { id:"boar_meat",     name:"猪肉",          tier:2, type:"food", icon:"🥩" },
    { id:"golden_herb",   name:"黄金草",        tier:2, type:"herb", icon:"🌿" },
    { id:"pure_water",    name:"精製水",        tier:2, type:"misc", icon:"💧" },
    { id:"magic_ore",     name:"魔力鉱石",      tier:2, type:"ore",  icon:"⚡" },
    { id:"crystal_wheat", name:"水晶麦",        tier:2, type:"food", icon:"🌾" },
    { id:"wyvern_scale",  name:"ワイバーン鱗",  tier:2, type:"mat",  icon:"🦎" },
    { id:"dragon_tear",   name:"竜の涙",        tier:2, type:"rare", icon:"💧" },
    { id:"antidote_herb", name:"解毒草",        tier:2, type:"herb", icon:"🌿" },
    { id:"glowing_mush",  name:"輝くキノコ",    tier:2, type:"herb", icon:"🍄" },
    { id:"iron_bark",     name:"鉄樹皮",        tier:2, type:"wood", icon:"🌲" },
    { id:"spice_stone",   name:"香草",          tier:2, type:"misc", icon:"🌶" },
    { id:"silver_fish",   name:"銀魚",          tier:2, type:"food", icon:"🐠" },
    { id:"frost_crystal", name:"氷晶",          tier:2, type:"ore",  icon:"❄" },
    { id:"storm_feather", name:"嵐羽根",        tier:2, type:"mat",  icon:"🌪" },
    { id:"ancient_bark",  name:"古代樹の皮",    tier:2, type:"wood", icon:"🌳" },
    { id:"spirit_stone",  name:"精霊石",        tier:2, type:"rare", icon:"🔮" },
    { id:"prism_shard",   name:"プリズム欠片",  tier:2, type:"rare", icon:"🌈" },
    { id:"dark_iron",     name:"黒鉄鉱石",      tier:2, type:"ore",  icon:"⬛" },
    { id:"titan_hide",    name:"タイタンの皮",  tier:2, type:"mat",  icon:"🦏" },
    { id:"ether_mist",    name:"エーテルの霧",  tier:2, type:"misc", icon:"🌫" },
    { id:"rune_stone",    name:"ルーン石",      tier:2, type:"rare", icon:"🔣" },
    { id:"sea_salt",      name:"海塩",          tier:2, type:"misc", icon:"🧂" },
    { id:"thunder_ore",   name:"雷鉱石",        tier:2, type:"ore",  icon:"⚡" },
    { id:"chaos_fragment",name:"混沌の欠片",    tier:2, type:"rare", icon:"🌀" },
    { id:"crystal_dew",   name:"水晶の露",      tier:2, type:"misc", icon:"✨" },
  ],
};
// フロアからアイテムリストを取得
function getGatherItemsByFloor(floor) {
  if(floor <= 10) return GATHER_ITEMS_BY_FLOOR_BAND["1-10"];
  if(floor <= 25) return GATHER_ITEMS_BY_FLOOR_BAND["11-25"];
  // 高層は上位帯を返す（将来拡張）
  return GATHER_ITEMS_BY_FLOOR_BAND["11-25"];
}

// ── 採取タスク種別 ──────────────────────────────────────────────────────
const GATHER_TASK_TYPES = [
  { id:"hunt",    name:"狩り",      icon:"⚔",  desc:"モンスター素材を集める" },
  { id:"mining",  name:"採掘",      icon:"⛏",  desc:"鉱石・石材を採掘する" },
  { id:"logging", name:"伐採",      icon:"🪓",  desc:"木材・樹皮を集める" },
  { id:"herb",    name:"採草",      icon:"🌿",  desc:"薬草・香草を採取する" },
  { id:"fishing", name:"釣り",      icon:"🎣",  desc:"魚・水系素材を集める" },
  { id:"scavenge",name:"探索採取",  icon:"🔍",  desc:"各種雑多な素材を拾う" },
];

// ── クラフト材料生成（Tier×武器種から計算）─────────────────────────────
function getCraftMaterials(category, typeId, tier) {
  const baseOre = tier <= 3 ? "鉄鉱石" : tier <= 6 ? "精鉄鉱石" : "黒鉄鉱石";
  const baseWood = tier <= 3 ? "白樺の木材" : tier <= 6 ? "樫の木材" : "古代樹の皮";
  const baseMat  = tier <= 3 ? "革" : tier <= 6 ? "鉄鱗" : "タイタンの皮";
  const qty = tier * 3;
  if(category === "weapon") {
    return [
      { name:`T${tier} ${baseOre}`, qty: qty },
      { name:`T${tier} ${baseWood}`, qty: Math.ceil(qty/2) },
      { name:`コル`, qty: tier * 100 },
    ];
  }
  if(category === "armor") {
    return [
      { name:`T${tier} ${baseMat}`, qty: qty },
      { name:`T${tier} ${baseOre}`, qty: Math.ceil(qty/3) },
      { name:`コル`, qty: tier * 80 },
    ];
  }
  return [{ name:`T${tier} ラルシアの草`, qty: tier*2 }, { name:`コル`, qty: tier*50 }];
}

// ── 宿屋マスター（フロア帯別）──────────────────────────────────────────
function getInnsByFloor(floor) {
  const band = Math.ceil(floor/10)*10;
  return [
    { id:`inn_basic_${band}`,  name:`${floor}層 基本宿屋`,    cost: 50*Math.ceil(floor/10), type:"basic",   facilities:["HP/MP回復","セーブ","放置拠点"] },
    { id:`inn_forge_${band}`,  name:`${floor}層 鍛冶付き宿屋`, cost:120*Math.ceil(floor/10), type:"forge",   facilities:["HP/MP回復","セーブ","放置拠点","放置クラフト"] },
    { id:`inn_tavern_${band}`, name:`${floor}層 居酒屋宿`,    cost: 80*Math.ceil(floor/10), type:"tavern",  facilities:["HP/MP回復","料理バフ","セーブ"] },
    { id:`house_${band}`,      name:`${floor}層 マイホーム`,  cost:0, type:"house", own:false,
      buyReq:`T${Math.ceil(floor/10)} 木材×50 + ${5000*Math.ceil(floor/10)}コル`,
      facilities:["宿泊費永久免除","施設カスタマイズ"] },
  ];
}

// ── 初期パーティ定義 ──────────────────────────────────────────────────
const INITIAL_PARTY = [
  { id:0, name:"キリト",  weaponType:"sword1h",  row:"front" },
  { id:1, name:"アスナ",  weaponType:"rapier",   row:"front" },
  { id:2, name:"クライン",weaponType:"katana",   row:"back"  },
  { id:3, name:"リズベット",weaponType:"hammer", row:"back"  },
];

// ── マップ生成 ──────────────────────────────────────────────────────────
const MAP_SIZE = 15;

function generateFloorMap(floor, seed) {
  // シード付き疑似乱数
  let s = seed || (floor * 9301 + 49297);
  function rng() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
  function ri(min,max){ return Math.floor(rng()*(max-min+1))+min; }

  const WALL=0, FLOOR_TILE=1, START=2, BOSS=3, TREASURE=4, TRAP=5, HIDDEN=6, VISITED=7;

  // 全部壁で初期化
  const grid = Array(MAP_SIZE).fill(null).map(()=>Array(MAP_SIZE).fill(WALL));

  // ランダムウォークでダンジョン生成
  function carve(x,y) {
    grid[y][x] = FLOOR_TILE;
    const dirs = [[0,-2],[0,2],[-2,0],[2,0]].sort(()=>rng()-0.5);
    for(const [dx,dy] of dirs) {
      const nx=x+dx, ny=y+dy;
      if(nx>0&&nx<MAP_SIZE-1&&ny>0&&ny<MAP_SIZE-1&&grid[ny][nx]===WALL) {
        grid[y+dy/2][x+dx/2] = FLOOR_TILE;
        carve(nx,ny);
      }
    }
  }
  carve(1,1);

  // スタート設定
  grid[1][1] = START;

  // ボス部屋（右下エリアのどこか）
  let bossX, bossY;
  for(let attempts=0;attempts<50;attempts++){
    bossX = ri(MAP_SIZE-5, MAP_SIZE-2);
    bossY = ri(MAP_SIZE-5, MAP_SIZE-2);
    if(grid[bossY][bossX] === FLOOR_TILE){ grid[bossY][bossX] = BOSS; break; }
  }

  // 宝箱を散らす
  let treasures = 0;
  while(treasures < 4){
    const tx=ri(1,MAP_SIZE-2), ty=ri(1,MAP_SIZE-2);
    if(grid[ty][tx]===FLOOR_TILE){ grid[ty][tx]=TREASURE; treasures++; }
  }

  // トラップ
  let traps = 0;
  while(traps < 3){
    const tx=ri(1,MAP_SIZE-2), ty=ri(1,MAP_SIZE-2);
    if(grid[ty][tx]===FLOOR_TILE){ grid[ty][tx]=TRAP; traps++; }
  }

  // 隠しエリア（低確率）
  if(rng()<0.3){
    for(let a=0;a<20;a++){
      const hx=ri(1,MAP_SIZE-2), hy=ri(1,MAP_SIZE-2);
      if(grid[hy][hx]===FLOOR_TILE){ grid[hy][hx]=HIDDEN; break; }
    }
  }

  return { grid, bossPos:{x:bossX,y:bossY}, startPos:{x:1,y:1}, seed:s };
}

// ── バージョン管理 ─────────────────────────────────────────────────────
const SAVE_VERSION = 3;

// デフォルトセーブデータの「形」
function createDefaultSave() {
  const party = INITIAL_PARTY.map(p => {
    const wt = WEAPON_TYPES.find(w=>w.id===p.weaponType);
    return {
      id: p.id,
      name: p.name,
      title: wt ? wt.title : "冒険者",
      weaponType: p.weaponType,
      row: p.row,
      lv: 8,
      hp: 120, maxHp: 120,
      mp:  60, maxMp:  60,
      str: 18, atk: 22, vit: 15, agi: 16,
      alive: true,
      stun: 0,
      statusEffects: [],
      // 装備スロット
      equip: {
        weapon: null,
        head:   null,
        body:   null,
        legs:   null,
        acc:    null,
      },
      // 熟練度: weaponType→lv, craft→category→type→lv, gather→taskType→item→lv
      proficiency: {
        weapon:  Object.fromEntries(WEAPON_TYPES.map(w=>[w.id, 0])),
        craft:   {
          weapon:  Object.fromEntries(WEAPON_TYPES.map(w=>[w.id, 0])),
          head:    Object.fromEntries(ARMOR_TYPES.head.map(a=>[a.id,0])),
          body:    Object.fromEntries(ARMOR_TYPES.body.map(a=>[a.id,0])),
          legs:    Object.fromEntries(ARMOR_TYPES.legs.map(a=>[a.id,0])),
          acc:     Object.fromEntries(ARMOR_TYPES.acc.map(a=>[a.id,0])),
          potion:  Object.fromEntries(CONSUMABLE_TYPES.potion.map(c=>[c.id,0])),
          food:    Object.fromEntries(CONSUMABLE_TYPES.food.map(c=>[c.id,0])),
          buff:    Object.fromEntries(CONSUMABLE_TYPES.buff.map(c=>[c.id,0])),
          special: Object.fromEntries(CONSUMABLE_TYPES.special.map(c=>[c.id,0])),
        },
        gather:  Object.fromEntries(
          GATHER_TASK_TYPES.map(t=>[t.id,
            Object.fromEntries([
              ...GATHER_ITEMS_BY_FLOOR_BAND["1-10"],
              ...GATHER_ITEMS_BY_FLOOR_BAND["11-25"]
            ].map(it=>[it.id,0]))
          ])
        ),
      },
      // OSS (10スロット)
      oss: Array(10).fill(null).map((_,i)=>({ slot:i, name:"", sequence:[], mp:0, stun:0, power:0, empty:true })),
    };
  });

  return {
    _version: SAVE_VERSION,
    _gameVersion: GAME_VERSION,
    floor: 1,
    node: 0,
    col: 1200,
    saveCount: 0,
    elapsedSeconds: 0,
    party: party,
    selectedChar: 0,

    // 戦闘状態
    battle: {
      active: false,
      dungeon: false,   // ダンジョン侵入フラグ
      enemyData: null,
      timeline: [],
      turnIdx: 0,
      log: [],
      mapData: null,    // 現在マップ
      playerPos: {x:1, y:1},
      visitedNodes: [], // 訪問済みセル [{x,y}]
      respawnPos: {x:1, y:1},
    },

    // タスク割り当て (charId → taskId)
    idleTasks: {},
    idleFloor: 1,

    // 宿屋
    currentInnId: "inn_basic_10",
    innFloor: 1,

    // インベントリ (アイテムID→数量 or 装備オブジェクト配列)
    inventory: {
      stackable: {},   // id→qty
      equipment: [],   // [{uid, itemId, name, type, tier, stats, inscribed}]
    },

    // マップ記録 (floor→mapData)
    floorMaps: {},
    // 踏破フラグ
    clearedFloors: [],
  };
}

// Object.assignベースのマージ（将来バージョン変更でも安全）
function mergeSaveData(saved, defaults) {
  if(!saved || typeof saved !== 'object') return defaults;
  function deepMerge(def, sv) {
    if(sv === null || sv === undefined) return def;
    if(typeof def !== 'object' || Array.isArray(def)) return sv !== undefined ? sv : def;
    const result = Object.assign({}, def);
    for(const key of Object.keys(def)) {
      if(key in sv) {
        result[key] = deepMerge(def[key], sv[key]);
      }
    }
    return result;
  }
  return deepMerge(defaults, saved);
}

// Base64エンコード/デコード（UTF-8対応）
function encodeBase64(obj) {
  try {
    return btoa(encodeURIComponent(JSON.stringify(obj)).replace(/%([0-9A-F]{2})/g,(_,p1)=>String.fromCharCode('0x'+p1)));
  } catch(e){ return null; }
}
function decodeBase64(str) {
  try {
    return JSON.parse(decodeURIComponent(Array.from(atob(str),c=>'%'+c.charCodeAt(0).toString(16).padStart(2,'0')).join('')));
  } catch(e){ return null; }
}

// UID生成
function genUID() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2,5);
}
