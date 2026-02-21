// ═══════════════════════════════════════════════════════════════════════
// AINCRAD CHRONICLES — game.js
// ゲーム状態管理 & コアロジック
// ═══════════════════════════════════════════════════════════════════════

const SAVE_KEY = "aincrad_v3";

let G = createDefaultSave();
let _timerInterval = null;
let _idleInterval  = null;
let _autoHealInterval = null;

// ── セーブ/ロード ──────────────────────────────────────────────────────
function saveGame() {
  G.saveCount++;
  const encoded = encodeBase64(G);
  if(encoded) localStorage.setItem(SAVE_KEY, encoded);
  updateHeader();
  notify("セーブ完了", "");
}

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if(!raw) return;
    const decoded = decodeBase64(raw);
    if(!decoded) return;
    // バージョンが古い場合はマージで補完
    G = mergeSaveData(decoded, createDefaultSave());
  } catch(e) { console.warn("Load failed:", e); }
}

// ── ヘッダー更新 ───────────────────────────────────────────────────────
function updateHeader() {
  document.getElementById("floorBadge").textContent = `FLOOR ${G.floor} / 100`;
  document.getElementById("saveCount").textContent  = G.saveCount;
  document.getElementById("colDisplay").textContent = G.col.toLocaleString("ja");
  document.getElementById("progressDisplay").textContent = G.floor + "F";
}

// ── タイマー ────────────────────────────────────────────────────────────
function startTimer() {
  _timerInterval = setInterval(() => {
    G.elapsedSeconds++;
    const h = String(Math.floor(G.elapsedSeconds/3600)).padStart(2,"0");
    const m = String(Math.floor(G.elapsedSeconds/60%60)).padStart(2,"0");
    const s = String(G.elapsedSeconds%60).padStart(2,"0");
    document.getElementById("gameTime").textContent = `${h}:${m}:${s}`;
  }, 1000);
}

// ── 放置タスク処理 ──────────────────────────────────────────────────────
function startIdleLoop() {
  _idleInterval = setInterval(() => {
    let changed = false;
    for(const [charIdStr, taskId] of Object.entries(G.idleTasks)) {
      const charId = parseInt(charIdStr);
      const char = G.party[charId];
      if(!char || !char.alive || !taskId) continue;
      const taskType = GATHER_TASK_TYPES.find(t=>t.id===taskId);
      if(!taskType) continue;
      // 採取アイテムを1〜3個ランダムに獲得
      const items = getGatherItemsByFloor(G.idleFloor);
      if(items.length > 0) {
        const item = items[Math.floor(Math.random()*items.length)];
        const qty = 1 + Math.floor(Math.random()*3);
        addStackItem(item.id, item.name, qty);
        // 熟練度UP
        const prof = char.proficiency.gather[taskId];
        if(prof && item.id in prof) {
          prof[item.id] = Math.min(100, prof[item.id] + 1);
        }
        changed = true;
      }
    }
    if(changed && document.getElementById("panel-idle")?.classList.contains("active")) {
      renderIdle();
    }
  }, 3000);
}

// ── 自動HP回復（ダンジョン外） ─────────────────────────────────────────
function startAutoHeal() {
  _autoHealInterval = setInterval(() => {
    if(G.battle.dungeon) return;
    let healed = false;
    G.party.forEach(c => {
      if(!c.alive) return;
      if(c.hp < c.maxHp) { c.hp = Math.min(c.maxHp, c.hp + 2); healed = true; }
      if(c.mp < c.maxMp) { c.mp = Math.min(c.maxMp, c.mp + 1); healed = true; }
    });
    if(healed) renderRightPanel();
  }, 5000);
}

// ── インベントリ操作 ────────────────────────────────────────────────────
function addStackItem(id, name, qty) {
  if(!G.inventory.stackable[id]) G.inventory.stackable[id] = { name, qty:0 };
  G.inventory.stackable[id].qty += qty;
}
function removeStackItem(id, qty) {
  if(!G.inventory.stackable[id]) return false;
  if(G.inventory.stackable[id].qty < qty) return false;
  G.inventory.stackable[id].qty -= qty;
  if(G.inventory.stackable[id].qty <= 0) delete G.inventory.stackable[id];
  return true;
}
function hasItem(id, qty=1) {
  return (G.inventory.stackable[id]?.qty || 0) >= qty;
}
function addEquipment(item) {
  G.inventory.equipment.push({ uid: genUID(), ...item });
}

// ── 装備変更 ────────────────────────────────────────────────────────────
function equipItem(charId, slot, uid) {
  const char = G.party[charId];
  if(!char) return;
  // 現在の装備を外してインベントリへ
  if(char.equip[slot]) {
    addEquipment({ ...char.equip[slot] });
  }
  if(uid === null) {
    char.equip[slot] = null;
  } else {
    const idx = G.inventory.equipment.findIndex(e=>e.uid===uid);
    if(idx === -1) return;
    const item = G.inventory.equipment.splice(idx, 1)[0];
    char.equip[slot] = item;
    // 武器変更 → 称号変更
    if(slot === "weapon" && item.weaponTypeId) {
      const wt = WEAPON_TYPES.find(w=>w.id===item.weaponTypeId);
      if(wt) char.title = wt.title;
    }
  }
  renderRightPanel();
  if(document.getElementById("panel-equip")?.classList.contains("active")) renderEquip();
}

// ── マップ管理 ──────────────────────────────────────────────────────────
function getOrCreateMap(floor) {
  if(!G.floorMaps[floor]) {
    G.floorMaps[floor] = generateFloorMap(floor);
    G.floorMaps[floor].visited = [];
  }
  return G.floorMaps[floor];
}

function enterDungeon() {
  const map = getOrCreateMap(G.floor);
  G.battle.dungeon   = true;
  G.battle.active    = false;
  G.battle.mapData   = map;
  G.battle.log       = [];
  // リスポーン位置か初期位置
  if(G.battle.respawnPos && map.visited && map.visited.length > 0) {
    G.battle.playerPos = { ...G.battle.respawnPos };
  } else {
    G.battle.playerPos = { ...map.startPos };
    G.battle.respawnPos = { ...map.startPos };
  }
  if(!map.visited) map.visited = [];
  markVisited(G.battle.playerPos.x, G.battle.playerPos.y);
  addBattleLog("--- ダンジョン侵入 ---", "log-sys");
  renderBattlePanel();
}

function markVisited(x, y) {
  const map = G.battle.mapData;
  if(!map) return;
  if(!map.visited) map.visited = [];
  if(!map.visited.find(v=>v.x===x&&v.y===y)) map.visited.push({x,y});
}

function escapeDungeon() {
  if(G.floor >= 75) { notify("75層以降は脱出不可！","danger"); return; }
  G.battle.respawnPos = { ...G.battle.playerPos };
  G.battle.dungeon    = false;
  G.battle.active     = false;
  addBattleLog("--- 戦線離脱 ---","log-sys");
  notify("戦線離脱。同じ場所からリスポーン可能");
  renderBattlePanel();
}

function getAdjacentMoves() {
  const pos = G.battle.playerPos;
  const map = G.battle.mapData;
  if(!map) return [];
  const TILE = map.grid;
  const moves = [];
  const dirs = [{dx:0,dy:-1,name:"北"},{dx:1,dy:0,name:"東"},{dx:0,dy:1,name:"南"},{dx:-1,dy:0,name:"西"}];
  for(const d of dirs) {
    const nx = pos.x+d.dx, ny = pos.y+d.dy;
    if(nx<0||ny<0||nx>=MAP_SIZE||ny>=MAP_SIZE) continue;
    if(TILE[ny][nx] === 0) continue; // 壁
    const tileType = TILE[ny][nx];
    const visited  = map.visited?.find(v=>v.x===nx&&v.y===ny);
    moves.push({ nx,ny,dir:d.name, tileType, visited });
  }
  return moves;
}

function moveToTile(nx, ny) {
  const map = G.battle.mapData;
  const tile = map.grid[ny][nx];
  G.battle.playerPos = {x:nx, y:ny};
  markVisited(nx, ny);

  const WALL=0,FLOOR_TILE=1,START=2,BOSS=3,TREASURE=4,TRAP=5,HIDDEN=6;

  if(tile === BOSS) {
    addBattleLog("⚠ ボス部屋に踏み込んだ！","log-warn");
    startEncounter(true);
  } else if(tile === TREASURE) {
    const reward = 50 + G.floor * 10;
    G.col += reward;
    addBattleLog(`宝箱発見! +${reward}コル`, "log-heal");
    notify(`宝箱: +${reward}コル`);
    map.grid[ny][nx] = FLOOR_TILE; // 開封済みに
    renderBattlePanel();
  } else if(tile === TRAP) {
    const dmg = 10 + G.floor * 2;
    const c = G.party.find(p=>p.alive);
    if(c) { c.hp = Math.max(1, c.hp - dmg); }
    addBattleLog(`トラップ発動！ ${dmg}ダメージ！`,"log-warn");
    notify(`トラップ: ${dmg}ダメージ！`,"warn");
    map.grid[ny][nx] = FLOOR_TILE;
    renderBattlePanel();
  } else if(tile === HIDDEN) {
    addBattleLog("隠しエリア発見！","log-skill");
    notify("隠しエリア発見！ レアドロップチャンス！");
    startEncounter(false, true);
  } else {
    // 通常フロア: ランダムエンカウント
    if(Math.random() < 0.4) {
      startEncounter(false);
    } else {
      addBattleLog(`${G.battle.playerPos.x},${G.battle.playerPos.y} 移動`,"log-sys");
      renderBattlePanel();
    }
  }
  updateHeader();
}

// ── エンカウント ────────────────────────────────────────────────────────
const ENEMY_POOL = [
  { name:"ブルーワイリンク",  hp:80,  maxHp:80,  atk:12, agi:8,  phase:1, maxPhase:1, reward:40  },
  { name:"コボルト戦士",      hp:140, maxHp:140, atk:18, agi:10, phase:1, maxPhase:1, reward:70  },
  { name:"ストレイ・レイダー",hp:180, maxHp:180, atk:22, agi:14, phase:1, maxPhase:2, reward:110 },
  { name:"ゴブリンキャプテン",hp:160, maxHp:160, atk:20, agi:12, phase:1, maxPhase:1, reward:90  },
  { name:"デッドガード",      hp:200, maxHp:200, atk:25, agi:8,  phase:1, maxPhase:2, reward:130 },
];
const BOSS_POOL = [
  { name:"【層主】イルファング",hp:400,maxHp:400,atk:35,agi:12,phase:1,maxPhase:3,reward:500,isBoss:true },
  { name:"【層主】幻月獣",      hp:500,maxHp:500,atk:40,agi:16,phase:1,maxPhase:3,reward:600,isBoss:true },
];

function startEncounter(isBoss=false, isHidden=false) {
  let template;
  if(isBoss) {
    template = BOSS_POOL[Math.floor(Math.random()*BOSS_POOL.length)];
  } else if(isHidden) {
    template = ENEMY_POOL[ENEMY_POOL.length-1];
  } else {
    const idx = Math.min(Math.floor(G.floor/2), ENEMY_POOL.length-1);
    template = ENEMY_POOL[Math.floor(Math.random()*(idx+1))];
  }
  G.battle.enemyData = JSON.parse(JSON.stringify(template));
  G.battle.active    = true;
  buildTimeline();
  addBattleLog(`${G.battle.enemyData.name} が現れた！`, "log-warn");
  if(isBoss) addBattleLog("⚠ ボス戦！ 脱出不可！","log-warn");
  renderBattlePanel();
}

// ── CTBタイムライン ─────────────────────────────────────────────────────
function buildTimeline() {
  const units = [];
  G.party.filter(p=>p.alive).forEach(p => {
    units.push({ type:"player", id:p.id, name:p.name, icon:["⚔","🤺","🌙","🔨"][p.id]||"⚔", speed:p.agi });
  });
  if(G.battle.enemyData) {
    units.push({ type:"enemy", id:-1, name:G.battle.enemyData.name.substr(0,5), icon:"💀", speed:G.battle.enemyData.agi });
  }
  units.sort((a,b)=>b.speed-a.speed);
  G.battle.timeline = [];
  for(let i=0;i<14;i++) G.battle.timeline.push({...units[i%units.length]});
  G.battle.turnIdx = 0;
}

function getCurrentTurnUnit() {
  return G.battle.timeline[G.battle.turnIdx];
}

function nextTurn() {
  const len = G.battle.timeline.length;
  let safety = 0;
  do {
    G.battle.turnIdx = (G.battle.turnIdx+1) % len;
    const u = G.battle.timeline[G.battle.turnIdx];
    if(u.type==="enemy") break;
    if(G.party[u.id]?.alive) break;
    safety++;
  } while(safety < len+2);
  renderRightPanel();
  renderBattlePanel();
  // 敵のターンなら自動実行
  const cur = getCurrentTurnUnit();
  if(cur && cur.type==="enemy" && G.battle.active) {
    setTimeout(enemyTurn, 900);
  }
}

function playerAction(type, extra=null) {
  const cur = getCurrentTurnUnit();
  if(!cur || cur.type!=="player") return;
  const attacker = G.party[cur.id];
  if(!attacker || !attacker.alive) { nextTurn(); return; }

  // 硬直チェック
  if(attacker.stun > 0) {
    attacker.stun--;
    addBattleLog(`${attacker.name}: 硬直 (残${attacker.stun}T)`,"log-sys");
    nextTurn(); return;
  }

  if(type === "attack") {
    const dmg = ri(attacker.atk-3, attacker.atk+5);
    dealEnemyDamage(dmg);
    addBattleLog(`${attacker.name} 通常攻撃 → ${dmg}ダメージ`,"log-dmg");
    showDmgPopup(dmg, "#ff6644");
  }
  else if(type === "oss" && extra) {
    const oss = attacker.oss[extra];
    if(!oss || oss.empty) return;
    if(attacker.mp < oss.mp) { notify("MPが足りない！","warn"); return; }
    attacker.mp -= oss.mp;
    const dmg = Math.round(attacker.atk * oss.power / 100);
    dealEnemyDamage(dmg);
    attacker.stun = oss.stun;
    addBattleLog(`✨ ${attacker.name}「${oss.name}」→ ${dmg}ダメージ！ (硬直${oss.stun}T)`,"log-skill");
    showDmgPopup(dmg, "#a060ff");
  }
  else if(type === "switch") {
    attacker.row = attacker.row==="front" ? "back" : "front";
    addBattleLog(`${attacker.name} スイッチ (前後衛入替)`,"log-skill");
    renderRightPanel();
  }
  else if(type === "item" && extra) {
    useItemInBattle(attacker, extra);
  }

  checkEnemyDeath();
  if(G.battle.active) nextTurn();
}

function dealEnemyDamage(dmg) {
  const e = G.battle.enemyData;
  if(!e) return;
  e.hp = Math.max(0, e.hp - dmg);
  checkPhaseChange(e);
}

function checkPhaseChange(e) {
  if(e.maxPhase >= 2 && e.hp/e.maxHp < 0.5 && e.phase===1) {
    e.phase=2; e.atk=Math.round(e.atk*1.3);
    addBattleLog(`⚠ ${e.name} フェーズ2！ ATK上昇！`,"log-warn");
  }
  if(e.maxPhase >= 3 && e.hp/e.maxHp < 0.2 && e.phase===2) {
    e.phase=3; e.atk=Math.round(e.atk*1.2);
    addBattleLog(`⚠ ${e.name} フェーズ3！ 最終形態！`,"log-warn");
  }
}

function enemyTurn() {
  if(!G.battle.active || !G.battle.enemyData) return;
  const e    = G.battle.enemyData;
  const front = G.party.filter(p=>p.alive&&p.row==="front");
  const alive = G.party.filter(p=>p.alive);
  if(alive.length===0){ triggerGameOver(); return; }
  const target = (front.length>0?front:alive)[0];

  const actions = ["通常攻撃","連続攻撃","部位狙い"];
  if(e.isBoss) actions.push("特殊技");
  const action = actions[Math.floor(Math.random()*actions.length)];

  if(action==="連続攻撃") {
    const d1=ri(e.atk-3,e.atk+2), d2=ri(e.atk-5,e.atk);
    target.hp = Math.max(0,target.hp-d1);
    target.hp = Math.max(0,target.hp-d2);
    addBattleLog(`${e.name} 連続攻撃 → ${target.name}に${d1}+${d2}ダメージ！`,"log-dmg");
  } else if(action==="特殊技"&&e.isBoss) {
    alive.forEach(p=>{ const d=ri(e.atk-8,e.atk-2); p.hp=Math.max(0,p.hp-d); });
    addBattleLog(`⚠ ${e.name} 特殊技 → 全体攻撃！`,"log-warn");
  } else {
    const dmg = ri(e.atk-4,e.atk+4);
    target.hp = Math.max(0,target.hp-dmg);
    addBattleLog(`${e.name} ${action} → ${target.name}に${dmg}ダメージ！`,"log-dmg");
  }

  // 戦闘不能チェック
  G.party.forEach(p=>{ if(p.hp<=0) p.alive=false; });
  if(G.party.every(p=>!p.alive)) { triggerGameOver(); return; }

  renderRightPanel();
  nextTurn();
}

function checkEnemyDeath() {
  const e = G.battle.enemyData;
  if(!e || e.hp>0) return;
  G.battle.active = false;
  G.col += e.reward;
  addBattleLog(`${e.name} 撃破！ +${e.reward}コル`,"log-heal");
  notify(`${e.name} 撃破！ +${e.reward}コル`);

  // 経験値・LVアップ
  G.party.filter(p=>p.alive).forEach(p=>{
    // 武器熟練度UP
    const wt = p.weaponType;
    if(wt && p.proficiency.weapon[wt] !== undefined) {
      p.proficiency.weapon[wt] = Math.min(100, p.proficiency.weapon[wt]+1);
    }
    if(ri(1,4)===1) {
      p.lv++; p.maxHp+=8; p.hp=Math.min(p.maxHp,p.hp+8);
      p.maxMp+=4; p.mp=Math.min(p.maxMp,p.mp+4); p.atk++;
      addBattleLog(`🎉 ${p.name} Lv.${p.lv}！`,"log-heal");
    }
  });

  // ボスなら層クリア
  if(e.isBoss) {
    if(!G.clearedFloors.includes(G.floor)) G.clearedFloors.push(G.floor);
    addBattleLog(`=== ${G.floor}層クリア！ ===`,"log-skill");
    G.floor++;
    G.floorMaps[G.floor] = null; // 新フロアのマップをリセット
    G.battle.dungeon = false;
    G.battle.mapData = null;
    notify(`${G.floor-1}層クリア → ${G.floor}層へ`);
  } else {
    G.battle.enemyData = null;
    // 戦闘後にルート選択へ戻る
  }
  updateHeader();
  renderBattlePanel();
}

function useItemInBattle(char, itemId) {
  if(!hasItem(itemId)) { notify("アイテムが無い","warn"); return; }
  removeStackItem(itemId,1);
  if(itemId.includes("hp_potion")) {
    const amount = itemId.includes("_l") ? 250 : itemId.includes("_m") ? 120 : 50;
    char.hp = Math.min(char.maxHp, char.hp+amount);
    addBattleLog(`${char.name} HPポーション使用 +${amount}HP`,"log-heal");
  } else if(itemId.includes("mp_potion")) {
    const amount = itemId.includes("_m") ? 80 : 30;
    char.mp = Math.min(char.maxMp, char.mp+amount);
    addBattleLog(`${char.name} MPポーション使用 +${amount}MP`,"log-heal");
  }
  renderRightPanel();
}

function triggerGameOver() {
  G.battle.active  = false;
  G.battle.dungeon = false;
  addBattleLog("=== パーティ全滅 === GAME OVER ===","log-warn");
  setTimeout(()=>{ document.getElementById("deathOverlay").classList.add("active"); }, 600);
}

function restartGame() {
  // 熟練度を保存
  const savedProf = G.party.map(p=>JSON.parse(JSON.stringify(p.proficiency)));
  const cleared   = [...G.clearedFloors];
  G = createDefaultSave();
  G.party.forEach((p,i)=>{ p.proficiency = savedProf[i] || p.proficiency; });
  G.clearedFloors = cleared;
  G.col = 100;
  document.getElementById("deathOverlay").classList.remove("active");
  updateHeader();
  showPanel("dashboard");
  notify("熟練度保持。Lv1からリスタート！");
}

// ── バトルログ ──────────────────────────────────────────────────────────
function addBattleLog(text, cls="") {
  G.battle.log.push({text,cls});
  if(G.battle.log.length>80) G.battle.log.shift();
  const el = document.getElementById("combatLog");
  if(!el) return;
  const div = document.createElement("div");
  div.className = `log-entry ${cls}`;
  div.textContent = text;
  el.appendChild(div);
  el.scrollTop = el.scrollHeight;
}

// ── ダメージポップアップ ────────────────────────────────────────────────
function showDmgPopup(dmg, color="#ff4444") {
  const el = document.getElementById("enemyDisplayArea");
  if(!el) return;
  const rect = el.getBoundingClientRect();
  const div  = document.createElement("div");
  div.className = "damage-popup";
  div.textContent = dmg;
  div.style.cssText = `left:${rect.left+ri(20,rect.width-20)}px;top:${rect.top+ri(5,25)}px;color:${color};`;
  document.body.appendChild(div);
  setTimeout(()=>div.remove(), 1200);
}

// ── ユーティリティ ──────────────────────────────────────────────────────
function ri(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }

function notify(msg, type="") {
  const el = document.createElement("div");
  el.className = `notification ${type}`;
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(()=>el.remove(), 3000);
}

// ── 初期化 ──────────────────────────────────────────────────────────────
function initGame() {
  loadGame();
  updateHeader();
  renderRightPanel();
  showPanel("dashboard");
  startTimer();
  startIdleLoop();
  startAutoHeal();
  setTimeout(()=>notify("⚔ アインクラッド・クロニクルへようこそ"), 400);
}
