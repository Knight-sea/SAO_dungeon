// ═══════════════════════════════════════════════════════════════════════
// AINCRAD CHRONICLES — ui.js
// 全タブ描画ロジック
// ═══════════════════════════════════════════════════════════════════════

let _currentPanel = "dashboard";

// ── パネル切替 ──────────────────────────────────────────────────────────
function showPanel(id) {
  _currentPanel = id;
  document.querySelectorAll(".panel").forEach(p=>p.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.remove("active"));
  const panel = document.getElementById("panel-"+id);
  const navEl  = document.getElementById("nav-"+id);
  if(panel) panel.classList.add("active");
  if(navEl)  navEl.classList.add("active");
  refreshPanel(id);
}

function refreshPanel(id) {
  switch(id) {
    case "dashboard":  renderDashboard(); break;
    case "battle":     renderBattlePanel(); break;
    case "map":        renderMapPanel(); break;
    case "oss":        renderOSSPanel(); break;
    case "skills":     renderSkillsPanel(); break;
    case "idle":       renderIdle(); break;
    case "craft":      renderCraft(); break;
    case "inn":        renderInn(); break;
    case "inventory":  renderInventory(); break;
    case "equip":      renderEquip(); break;
  }
  renderRightPanel();
}

// ── 右パネル（パーティステータス）──────────────────────────────────────
function renderRightPanel() {
  const container = document.getElementById("partyCards");
  if(!container) return;
  container.innerHTML = "";
  G.party.forEach((c,i) => {
    const div = document.createElement("div");
    div.className = `char-card ${c.row==="front"?"front-row":"back-row"} ${i===G.selectedChar?"selected":""} ${!c.alive?"dead":""}`;
    div.onclick = ()=>{ G.selectedChar=i; renderRightPanel(); };
    div.innerHTML = `
      <div class="char-name">${c.name}</div>
      <div class="char-title">${c.title||"冒険者"}</div>
      <div class="stat-bar">
        <div class="stat-bar-label"><span>HP</span><span>${c.hp}/${c.maxHp}</span></div>
        <div class="bar-track"><div class="bar-fill hp" style="width:${pct(c.hp,c.maxHp)}%"></div></div>
      </div>
      <div class="stat-bar">
        <div class="stat-bar-label"><span>MP</span><span>${c.mp}/${c.maxMp}</span></div>
        <div class="bar-track"><div class="bar-fill mp" style="width:${pct(c.mp,c.maxMp)}%"></div></div>
      </div>
      ${!c.alive?'<div class="dead-label">── 戦闘不能 ──</div>':""}
      ${c.stun>0?`<div class="stun-label">⚡ 硬直${c.stun}T</div>`:""}
    `;
    container.appendChild(div);
  });

  const c = G.party[G.selectedChar];
  if(!c) return;
  document.getElementById("selectedCharStats").innerHTML = `
    <div class="stats-grid">
      <div class="stat-box"><div class="stat-name">LV</div><div class="stat-val">${c.lv}</div></div>
      <div class="stat-box"><div class="stat-name">HP</div><div class="stat-val" style="font-size:14px">${c.hp}</div></div>
      <div class="stat-box"><div class="stat-name">MP</div><div class="stat-val" style="font-size:14px">${c.mp}</div></div>
      <div class="stat-box"><div class="stat-name">STR</div><div class="stat-val">${c.str}</div></div>
      <div class="stat-box"><div class="stat-name">ATK</div><div class="stat-val">${c.atk}</div></div>
      <div class="stat-box"><div class="stat-name">VIT</div><div class="stat-val">${c.vit}</div></div>
      <div class="stat-box"><div class="stat-name">AGI</div><div class="stat-val">${c.agi}</div></div>
    </div>
    <div style="margin-top:8px; font-size:10px; color:var(--text-secondary);">
      武器種: <span style="color:var(--accent-purple)">${WEAPON_TYPES.find(w=>w.id===c.weaponType)?.name||"未設定"}</span>
    </div>
  `;

  const weaponEquip = c.equip?.weapon;
  const headEquip   = c.equip?.head;
  document.getElementById("equipInfo").innerHTML = `
    <div style="font-size:11px; line-height:2; color:var(--text-secondary);">
      <div>武器: <span style="color:var(--text-primary)">${weaponEquip?.name||"なし"}</span></div>
      <div>頭部: <span style="color:var(--text-primary)">${headEquip?.name||"なし"}</span></div>
      <div>胴体: <span style="color:var(--text-primary)">${c.equip?.body?.name||"なし"}</span></div>
      <div>脚部: <span style="color:var(--text-primary)">${c.equip?.legs?.name||"なし"}</span></div>
      <div>装飾: <span style="color:var(--text-primary)">${c.equip?.acc?.name||"なし"}</span></div>
    </div>
  `;
}

function pct(v,mx){ return Math.max(0,Math.min(100,Math.round(v/mx*100))); }

// ══════════════════════════════════════════════════════════════════════
// DASHBOARD
// ══════════════════════════════════════════════════════════════════════
function renderDashboard() {
  document.getElementById("dashFloor").textContent = G.floor+"F";
  document.getElementById("dashNode").textContent  = `(${G.battle.playerPos?.x||1},${G.battle.playerPos?.y||1})`;
  document.getElementById("dashArea").textContent  = G.battle.dungeon?"ダンジョン探索中":"始まりの街";
  document.getElementById("dashStatus").textContent = G.battle.active?"⚔ 戦闘中":G.battle.dungeon?"🗺 探索中":"🏠 街";

  const ov = document.getElementById("partyOverview");
  ov.innerHTML = "";
  G.party.forEach(c=>{
    const div=document.createElement("div");
    div.className=`char-card ${!c.alive?"dead":""}`;
    div.innerHTML=`
      <div class="char-name">${c.name}</div>
      <div class="char-title">${c.title||"冒険者"}</div>
      <div class="stat-bar">
        <div class="stat-bar-label"><span>HP</span><span>${c.hp}/${c.maxHp}</span></div>
        <div class="bar-track"><div class="bar-fill hp" style="width:${pct(c.hp,c.maxHp)}%"></div></div>
      </div>
    `;
    ov.appendChild(div);
  });

  const taskCount = Object.keys(G.idleTasks).filter(k=>G.idleTasks[k]).length;
  document.getElementById("dashTasks").textContent = taskCount > 0 ? `${taskCount}人が放置タスク中` : "全員待機中";
}

// ══════════════════════════════════════════════════════════════════════
// BATTLE
// ══════════════════════════════════════════════════════════════════════
function renderBattlePanel() {
  // ダンジョン未侵入
  if(!G.battle.dungeon) {
    document.getElementById("battleNotStarted").style.display = "block";
    document.getElementById("battleActive").style.display     = "none";
    document.getElementById("battleRouteSelect").style.display = "none";
    document.getElementById("battleFightUI").style.display    = "none";
    return;
  }
  document.getElementById("battleNotStarted").style.display = "none";
  document.getElementById("battleActive").style.display     = "block";

  // 戦闘中
  if(G.battle.active) {
    document.getElementById("battleRouteSelect").style.display = "none";
    document.getElementById("battleFightUI").style.display     = "block";
    renderFightUI();
  } else {
    // ルート選択
    document.getElementById("battleRouteSelect").style.display = "block";
    document.getElementById("battleFightUI").style.display     = "none";
    renderRouteSelect();
  }
  document.getElementById("battleFloorLabel").textContent = `${G.floor}F — (${G.battle.playerPos?.x||1},${G.battle.playerPos?.y||1})`;
}

function renderRouteSelect() {
  const moves = getAdjacentMoves();
  const el    = document.getElementById("routeMoves");
  el.innerHTML = "";
  if(moves.length===0) {
    el.innerHTML = '<div class="text-dim">移動可能な方向がない</div>';
    return;
  }
  const TILE_NAMES = {1:"通路",2:"スタート",3:"⚠ボス部屋",4:"宝箱",5:"トラップ",6:"隠しエリア"};
  moves.forEach(mv=>{
    const tileLabel = TILE_NAMES[mv.tileType]||"通路";
    const knownBoss = mv.tileType===3;
    const btn=document.createElement("button");
    btn.className = `route-btn ${mv.visited?"visited":""} ${knownBoss?"route-boss":""}`;
    btn.innerHTML = `
      <span class="route-dir">${mv.dir}</span>
      <span class="route-tile">${mv.visited?"[踏破済み] ":""}<span style="color:${knownBoss?"var(--accent-red)":"inherit"}">${tileLabel}</span></span>
      <span class="route-coords">(${mv.nx},${mv.ny})</span>
    `;
    btn.onclick = ()=> moveToTile(mv.nx, mv.ny);
    el.appendChild(btn);
  });

  // 現在位置のミニマップ表示
  renderMiniMapInBattle();
}

function renderMiniMapInBattle() {
  const map = G.battle.mapData;
  if(!map) return;
  const el = document.getElementById("battleMiniMap");
  if(!el) return;
  const pos = G.battle.playerPos;
  const viewR = 4; // 視野半径
  el.innerHTML = "";

  for(let dy=-viewR; dy<=viewR; dy++){
    const row=document.createElement("div");
    row.style.display="flex";
    for(let dx=-viewR; dx<=viewR; dx++){
      const tx=pos.x+dx, ty=pos.y+dy;
      const cell=document.createElement("div");
      cell.className="mini-cell";
      if(tx<0||ty<0||tx>=MAP_SIZE||ty>=MAP_SIZE||map.grid[ty][tx]===0) {
        cell.classList.add("mc-wall");
      } else {
        const visited = map.visited?.find(v=>v.x===tx&&v.y===ty);
        if(dx===0&&dy===0) { cell.classList.add("mc-player"); cell.textContent="@"; }
        else if(visited) {
          const t=map.grid[ty][tx];
          cell.classList.add("mc-visited");
          cell.textContent = t===3?"B":t===4?"T":t===5?"!":t===6?"?":"·";
        } else { cell.classList.add("mc-fog"); }
      }
      row.appendChild(cell);
    }
    el.appendChild(row);
  }
}

function renderFightUI() {
  const e = G.battle.enemyData;
  if(!e) return;
  document.getElementById("enemyName").textContent  = e.name;
  document.getElementById("enemyPhase").textContent = `PHASE ${e.phase} / ${e.maxPhase}${e.isBoss?" [BOSS]":""}`;
  document.getElementById("enemyHPText").textContent= `${e.hp} / ${e.maxHp}`;
  document.getElementById("enemyHPBar").style.width = pct(e.hp,e.maxHp)+"%";

  // タイムライン
  const tl=document.getElementById("timelineTrack");
  if(tl){ tl.innerHTML="";
    G.battle.timeline.forEach((u,i)=>{
      const stunned=u.type==="player"&&G.party[u.id]?.stun>0;
      const div=document.createElement("div"); div.className="tl-unit";
      div.innerHTML=`
        <div class="tl-icon ${u.type} ${i===G.battle.turnIdx?"current":""}" style="${stunned?"filter:grayscale(1);":""}">
          ${stunned?"⚡":u.icon}
        </div>
        <div class="tl-name">${u.name}</div>`;
      tl.appendChild(div);
    });
  }

  const cur = getCurrentTurnUnit();
  const isPlayer = cur?.type==="player";
  const turnEl = document.getElementById("turnIndicator");
  if(turnEl){
    if(isPlayer){
      const c=G.party[cur.id];
      turnEl.textContent=`${c?.name} のターン`;
      turnEl.style.color="var(--accent-cyan)";
      document.getElementById("actionTitle").textContent=`行動選択: ${c?.name}`;
    } else {
      turnEl.textContent=`${e.name} のターン`;
      turnEl.style.color="var(--accent-red)";
    }
  }

  // ボタン有効/無効
  document.querySelectorAll(".action-btn").forEach(b=>b.disabled=!isPlayer);
  const escBtn=document.getElementById("btnEscape");
  if(escBtn) escBtn.disabled=!isPlayer||(G.floor>=75)||e.isBoss;

  // OSS一覧
  if(isPlayer) {
    renderOSSQuickList(cur.id);
  }
}

function renderOSSQuickList(charId) {
  const char=G.party[charId];
  const el=document.getElementById("ossQuickList");
  if(!el||!char) return;
  el.innerHTML="";
  char.oss.forEach((oss,i)=>{
    if(oss.empty) return;
    const canUse=char.mp>=oss.mp;
    const btn=document.createElement("button");
    btn.className="oss-quick-btn";
    btn.disabled=!canUse;
    btn.innerHTML=`<span class="oqb-name">${oss.name}</span><span class="oqb-mp">MP:${oss.mp}</span><span class="oqb-pow">${oss.power}%</span>`;
    btn.onclick=()=>playerAction("oss",i);
    el.appendChild(btn);
  });
}

// ══════════════════════════════════════════════════════════════════════
// MAP
// ══════════════════════════════════════════════════════════════════════
function renderMapPanel() {
  const map = getOrCreateMap(G.floor);
  const el  = document.getElementById("mainMapGrid");
  if(!el) return;
  el.innerHTML="";

  const TILE_COLORS = {0:"var(--map-wall)",1:"var(--map-floor)",2:"var(--accent-green)",
    3:"var(--accent-red)",4:"var(--accent-gold)",5:"#ff8800",6:"var(--accent-purple)"};

  for(let y=0;y<MAP_SIZE;y++){
    const row=document.createElement("div");
    row.className="map-row";
    for(let x=0;x<MAP_SIZE;x++){
      const cell=document.createElement("div");
      const tile=map.grid[y][x];
      const isPlayer=G.battle.playerPos?.x===x&&G.battle.playerPos?.y===y;
      const visited=map.visited?.find(v=>v.x===x&&v.y===y);
      cell.className="map-cell";
      if(isPlayer){
        cell.classList.add("mc-player-main"); cell.textContent="@";
      } else if(tile===0){
        cell.classList.add("mc-wall-main");
      } else if(visited){
        cell.classList.add("mc-visited-main");
        if(tile===3) cell.textContent="B";
        else if(tile===4) cell.textContent="T";
        else if(tile===5) cell.textContent="!";
        else if(tile===6) cell.textContent="?";
        else if(tile===2) cell.textContent="S";
      } else {
        cell.classList.add("mc-fog-main");
      }
      row.appendChild(cell);
    }
    el.appendChild(row);
  }

  document.getElementById("mapFloorNum").textContent = G.floor;
  document.getElementById("mapVisited").textContent  = (map.visited?.length||0)+"/"+
    map.grid.flat().filter(t=>t>0).length;
}

// ══════════════════════════════════════════════════════════════════════
// OSS
// ══════════════════════════════════════════════════════════════════════
let _ossCharSel = 0;
let _ossSlotSel = -1;
let _ossBuildSeq = [];

function renderOSSPanel() {
  // キャラ選択
  const charSel=document.getElementById("ossCharSelect");
  charSel.innerHTML=G.party.map((c,i)=>`
    <button class="char-sel-btn ${i===_ossCharSel?"active":""}" onclick="_ossCharSel=${i};renderOSSPanel()">
      ${c.name}<br><span style="font-size:9px;color:var(--accent-purple)">${WEAPON_TYPES.find(w=>w.id===c.weaponType)?.name||""}</span>
    </button>
  `).join("");

  const char = G.party[_ossCharSel];
  const wt   = WEAPON_TYPES.find(w=>w.id===char.weaponType);
  document.getElementById("ossCharWeapon").textContent = wt?.name||"未設定";

  // OSSスロット一覧
  const slotList=document.getElementById("ossSlotList");
  slotList.innerHTML="";
  char.oss.forEach((oss,i)=>{
    const div=document.createElement("div");
    div.className=`oss-slot ${i===_ossSlotSel?"active":""} ${oss.empty?"empty":""}`;
    div.onclick=()=>{ _ossSlotSel=i; _ossBuildSeq=oss.empty?[]:[...oss.sequence]; renderOSSPanel(); };
    if(oss.empty){
      div.innerHTML=`<div class="text-dim">スロット${i+1}: 空き</div>`;
    } else {
      div.innerHTML=`
        <div class="oss-name">▶ ${oss.name}</div>
        <div class="oss-sequence">${oss.sequence.map(s=>`<div class="oss-step">${s.icon||""} ${s.name}</div>`).join("")}</div>
        <div class="oss-stats">
          <div>MP: <span class="oss-stat-val">${oss.mp}</span></div>
          <div>硬直: <span style="color:var(--accent-gold)">${oss.stun}T</span></div>
          <div>威力: <span style="color:var(--accent-red)">${oss.power}%</span></div>
        </div>
      `;
    }
    slotList.appendChild(div);
  });

  // ビルダー（スロット選択中のみ）
  const builderEl=document.getElementById("ossBuilderSection");
  if(_ossSlotSel<0){ builderEl.style.display="none"; return; }
  builderEl.style.display="block";

  const currentOss=char.oss[_ossSlotSel];
  if(currentOss && !currentOss.empty){
    document.getElementById("ossNameInput").value=currentOss.name;
  }

  // 動作ボタン
  const moves=getMovesForWeapon(char.weaponType);
  const movesGrid=document.getElementById("ossMovesGrid");
  movesGrid.innerHTML="";
  moves.forEach(m=>{
    const btn=document.createElement("button");
    btn.className="move-btn";
    btn.innerHTML=`<div style="font-size:16px">${m.icon}</div><div>${m.name}</div><div class="text-dim" style="font-size:9px">MP:${m.mp} 威力:${m.power}%</div>`;
    btn.onclick=()=>{
      _ossBuildSeq.push(m);
      updateOSSBuildPreview();
    };
    movesGrid.appendChild(btn);
  });

  updateOSSBuildPreview();
}

function updateOSSBuildPreview() {
  const cur=document.getElementById("ossBuildCurrent");
  if(_ossBuildSeq.length===0){
    cur.innerHTML='<span class="text-dim">動作を追加してください</span>';
  } else {
    cur.innerHTML=_ossBuildSeq.map(m=>`<div class="oss-step">${m.icon} ${m.name}</div>`).join("");
  }
  const totalMP=_ossBuildSeq.reduce((a,m)=>a+m.mp,0);
  const power  =_ossBuildSeq.reduce((a,m)=>a+m.power,0);
  const stun   =Math.max(0,_ossBuildSeq.length-2);
  document.getElementById("ossPreviewMP").textContent    = totalMP;
  document.getElementById("ossPreviewStun").textContent  = stun;
  document.getElementById("ossPreviewPower").textContent = power;
}

function ossClear(){ _ossBuildSeq=[]; updateOSSBuildPreview(); }

function ossSave(){
  if(_ossSlotSel<0) return;
  const name=document.getElementById("ossNameInput").value.trim()||`技${_ossSlotSel+1}`;
  if(_ossBuildSeq.length===0){ notify("動作を追加してください","warn"); return; }
  const totalMP=_ossBuildSeq.reduce((a,m)=>a+m.mp,0);
  const power  =_ossBuildSeq.reduce((a,m)=>a+m.power,0);
  const stun   =Math.max(0,_ossBuildSeq.length-2);
  const char   =G.party[_ossCharSel];
  char.oss[_ossSlotSel]={ slot:_ossSlotSel, name, sequence:[..._ossBuildSeq], mp:totalMP, stun, power, empty:false };
  notify(`「${name}」登録完了`);
  renderOSSPanel();
}

function ossDelete(){
  if(_ossSlotSel<0) return;
  const char=G.party[_ossCharSel];
  char.oss[_ossSlotSel]={ slot:_ossSlotSel, name:"", sequence:[], mp:0, stun:0, power:0, empty:true };
  _ossSlotSel=-1; _ossBuildSeq=[];
  renderOSSPanel();
}

// ══════════════════════════════════════════════════════════════════════
// SKILLS (熟練度)
// ══════════════════════════════════════════════════════════════════════
let _skillCharSel   = 0;
let _skillCategory  = "weapon"; // weapon / craft / gather
let _skillSubCat    = null;

function renderSkillsPanel() {
  // キャラ選択
  const charSel=document.getElementById("skillCharSelect");
  charSel.innerHTML=G.party.map((c,i)=>`
    <button class="char-sel-btn ${i===_skillCharSel?"active":""}" onclick="_skillCharSel=${i};renderSkillsPanel()">
      ${c.name}
    </button>
  `).join("");

  // カテゴリボタン
  document.getElementById("skillCatWeapon").className=`tab-btn ${_skillCategory==="weapon"?"active":""}`;
  document.getElementById("skillCatCraft").className =`tab-btn ${_skillCategory==="craft"?"active":""}`;
  document.getElementById("skillCatGather").className=`tab-btn ${_skillCategory==="gather"?"active":""}`;

  const char=G.party[_skillCharSel];
  const content=document.getElementById("skillContent");
  content.innerHTML="";

  if(_skillCategory==="weapon"){
    // 武器20種、カテゴリごとにグループ
    const groups={};
    WEAPON_TYPES.forEach(wt=>{
      if(!groups[wt.category]) groups[wt.category]=[];
      groups[wt.category].push(wt);
    });
    for(const [cat,wts] of Object.entries(groups)){
      const sec=document.createElement("div"); sec.className="skill-section";
      sec.innerHTML=`<div class="skill-group-title">${cat}</div>`;
      wts.forEach(wt=>{
        const lv=char.proficiency.weapon[wt.id]||0;
        sec.appendChild(makeProfRow(wt.name, lv, wt.id===char.weaponType?"current":""));
      });
      content.appendChild(sec);
    }
  }
  else if(_skillCategory==="craft"){
    // サブカテゴリ: weapon/head/body/legs/acc/potion/food/buff/special
    const craftSubs=[
      { id:"weapon",  name:"武器", items: WEAPON_TYPES.map(w=>({id:w.id,name:w.name})) },
      { id:"head",    name:"頭部防具", items: ARMOR_TYPES.head },
      { id:"body",    name:"胴体防具", items: ARMOR_TYPES.body },
      { id:"legs",    name:"脚部防具", items: ARMOR_TYPES.legs },
      { id:"acc",     name:"装飾品",   items: ARMOR_TYPES.acc  },
      { id:"potion",  name:"ポーション",items: CONSUMABLE_TYPES.potion },
      { id:"food",    name:"料理",     items: CONSUMABLE_TYPES.food },
      { id:"buff",    name:"強化アイテム",items:CONSUMABLE_TYPES.buff },
      { id:"special", name:"特殊アイテム",items:CONSUMABLE_TYPES.special },
    ];
    const selSub=_skillSubCat||"weapon";
    // サブカテゴリボタン
    const subBar=document.createElement("div"); subBar.className="sub-cat-bar";
    craftSubs.forEach(s=>{
      const b=document.createElement("button");
      b.className=`sub-cat-btn ${selSub===s.id?"active":""}`;
      b.textContent=s.name;
      b.onclick=()=>{ _skillSubCat=s.id; renderSkillsPanel(); };
      subBar.appendChild(b);
    });
    content.appendChild(subBar);
    const sub=craftSubs.find(s=>s.id===selSub);
    if(sub){
      const sec=document.createElement("div"); sec.className="skill-section";
      sub.items.forEach(it=>{
        const lv=char.proficiency.craft[selSub]?.[it.id]||0;
        sec.appendChild(makeProfRow(it.name, lv));
      });
      content.appendChild(sec);
    }
  }
  else if(_skillCategory==="gather"){
    const selSub=_skillSubCat||"hunt";
    // タスク種別ボタン
    const subBar=document.createElement("div"); subBar.className="sub-cat-bar";
    GATHER_TASK_TYPES.forEach(t=>{
      const b=document.createElement("button");
      b.className=`sub-cat-btn ${selSub===t.id?"active":""}`;
      b.innerHTML=`${t.icon} ${t.name}`;
      b.onclick=()=>{ _skillSubCat=t.id; renderSkillsPanel(); };
      subBar.appendChild(b);
    });
    content.appendChild(subBar);

    // 全アイテムの熟練度（0でも表示）
    const allItems=[
      ...GATHER_ITEMS_BY_FLOOR_BAND["1-10"],
      ...GATHER_ITEMS_BY_FLOOR_BAND["11-25"],
    ];
    const sec=document.createElement("div"); sec.className="skill-section";
    const gatherProf=char.proficiency.gather[selSub]||{};
    allItems.forEach(it=>{
      const lv=gatherProf[it.id]||0;
      sec.appendChild(makeProfRow(`${it.icon} ${it.name}`, lv));
    });
    content.appendChild(sec);
  }
}

function makeProfRow(name, lv, extra="") {
  const div=document.createElement("div");
  div.className=`prof-item ${extra}`;
  div.innerHTML=`
    <div class="prof-name">${name}</div>
    <div class="prof-level">${lv}</div>
    <div class="prof-bar-wrap">
      <div class="prof-bar"><div class="prof-fill" style="width:${lv}%"></div></div>
    </div>
  `;
  return div;
}

// ══════════════════════════════════════════════════════════════════════
// IDLE TASKS
// ══════════════════════════════════════════════════════════════════════
function renderIdle() {
  // フロア選択
  const floorSel=document.getElementById("idleFloorSelect");
  if(floorSel) floorSel.value=G.idleFloor;

  // 採取アイテム一覧
  const items=getGatherItemsByFloor(G.idleFloor);
  const itemEl=document.getElementById("idleItemList");
  if(itemEl){
    itemEl.innerHTML=`<div class="text-dim" style="font-size:10px;margin-bottom:6px;">${G.idleFloor}層で採取できるアイテム (全${items.length}種)</div>`;
    const grid=document.createElement("div");
    grid.style.cssText="display:flex;flex-wrap:wrap;gap:4px;";
    items.slice(0,15).forEach(it=>{
      const s=document.createElement("span");
      s.style.cssText="background:rgba(255,255,255,0.05);border:1px solid var(--border);padding:2px 6px;font-size:10px;";
      s.textContent=`${it.icon} ${it.name}`;
      grid.appendChild(s);
    });
    if(items.length>15){
      const more=document.createElement("span");
      more.style.cssText="font-size:10px;color:var(--text-dim);align-self:center;";
      more.textContent=`+${items.length-15}種`;
      grid.appendChild(more);
    }
    itemEl.appendChild(grid);
  }

  // タスク割り当て
  const assignEl=document.getElementById("idleAssignments");
  if(!assignEl) return;
  assignEl.innerHTML="";
  G.party.forEach((c,ci)=>{
    const currentTask=G.idleTasks[ci];
    const row=document.createElement("div");
    row.style.cssText="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--border);";
    row.innerHTML=`
      <div style="width:80px;">
        <div style="font-size:12px;color:var(--text-primary);">${c.name}</div>
        <div style="font-size:9px;color:var(--accent-purple);">${c.title||""}</div>
      </div>
      <select onchange="idleAssign(${ci},this.value)" style="flex:1;background:var(--bg-card);border:1px solid var(--border);color:var(--text-primary);padding:4px 6px;font-size:11px;font-family:inherit;cursor:pointer;">
        <option value="">── 待機 ──</option>
        ${GATHER_TASK_TYPES.map(t=>`<option value="${t.id}" ${currentTask===t.id?"selected":""}>${t.icon} ${t.name}</option>`).join("")}
      </select>
    `;
    assignEl.appendChild(row);
  });

  // 現在の採取状況
  const statusEl=document.getElementById("idleStatus");
  if(!statusEl) return;
  statusEl.innerHTML="";
  const active=Object.entries(G.idleTasks).filter(([,v])=>v);
  if(active.length===0){
    statusEl.innerHTML='<div class="text-dim">全員待機中</div>';
  } else {
    active.forEach(([charId,taskId])=>{
      const c=G.party[parseInt(charId)];
      const t=GATHER_TASK_TYPES.find(t=>t.id===taskId);
      if(!c||!t) return;
      const d=document.createElement("div");
      d.style.cssText="display:flex;gap:8px;align-items:center;padding:4px 0;font-size:11px;";
      d.innerHTML=`<span style="color:var(--text-primary)">${c.name}</span><span class="text-dim">→</span><span style="color:var(--accent-green)">${t.icon} ${t.name}</span>`;
      statusEl.appendChild(d);
    });
  }
}

function idleFloorChange(val){
  G.idleFloor=parseInt(val)||1;
  renderIdle();
}

function idleAssign(charId, taskId){
  G.idleTasks[charId] = taskId || null;
  renderIdle();
}

// ══════════════════════════════════════════════════════════════════════
// CRAFT
// ══════════════════════════════════════════════════════════════════════
let _craftCat    = null; // weapon / armor / consumable
let _craftSub    = null; // weapon type id / armor cat / consumable cat
let _craftItem   = null; // specific item id
let _craftTier   = null;

function renderCraft() {
  // カテゴリ選択
  ["weapon","armor","consumable"].forEach(c=>{
    const b=document.getElementById(`craftCat_${c}`);
    if(b) b.className=`tab-btn ${_craftCat===c?"active":""}`;
  });

  const content=document.getElementById("craftContent");
  content.innerHTML="";

  if(!_craftCat){
    content.innerHTML='<div class="text-dim" style="padding:20px;text-align:center;">上のカテゴリを選択してください</div>';
    return;
  }

  if(_craftCat==="weapon"){
    renderCraftWeaponTree(content);
  } else if(_craftCat==="armor"){
    renderCraftArmorTree(content);
  } else if(_craftCat==="consumable"){
    renderCraftConsumableTree(content);
  }
}

function renderCraftWeaponTree(container) {
  if(!_craftSub){
    // 武器種選択
    const grid=document.createElement("div"); grid.className="craft-type-grid";
    WEAPON_TYPES.forEach(wt=>{
      const btn=document.createElement("button");
      btn.className="craft-type-btn";
      btn.innerHTML=`<div class="ct-icon">${wt.icon}</div><div class="ct-name">${wt.name}</div>`;
      btn.onclick=()=>{ _craftSub=wt.id; _craftItem=null; _craftTier=null; renderCraft(); };
      grid.appendChild(btn);
    });
    container.appendChild(grid);
    return;
  }

  const wt=WEAPON_TYPES.find(w=>w.id===_craftSub);
  const back=document.createElement("button");
  back.className="btn btn-sm"; back.textContent="← 戻る";
  back.onclick=()=>{ _craftSub=null; _craftItem=null; _craftTier=null; renderCraft(); };
  container.appendChild(back);

  const title=document.createElement("div");
  title.className="craft-section-title";
  title.innerHTML=`${wt?.icon||""} ${wt?.name||"武器"} クラフトツリー`;
  container.appendChild(title);

  if(!_craftTier){
    // Tier選択
    for(let t=1;t<=10;t++){
      const tierRow=document.createElement("div"); tierRow.className="craft-tier-row";
      tierRow.innerHTML=`<div class="tier-label">T${t}</div>`;
      const tree=generateWeaponTree(_craftSub);
      const tierData=tree.find(tr=>tr.tier===t);
      if(tierData){
        tierData.weapons.forEach(w=>{
          const btn=document.createElement("button");
          btn.className="craft-item-btn";
          btn.innerHTML=`${w.name}<br><span class="text-dim" style="font-size:9px">${w.branch}</span>`;
          btn.onclick=()=>{ _craftItem=w; _craftTier=t; renderCraft(); };
          tierRow.appendChild(btn);
        });
      }
      container.appendChild(tierRow);
    }
  } else {
    // 素材表示
    renderCraftDetail(container, "weapon", _craftSub, _craftTier, _craftItem);
  }
}

function renderCraftArmorTree(container){
  if(!_craftSub){
    const grid=document.createElement("div"); grid.className="craft-type-grid";
    ARMOR_CATEGORIES.forEach(cat=>{
      const btn=document.createElement("button");
      btn.className="craft-type-btn";
      btn.innerHTML=`<div class="ct-icon">${cat.icon}</div><div class="ct-name">${cat.name}</div>`;
      btn.onclick=()=>{ _craftSub=cat.id; _craftItem=null; _craftTier=null; renderCraft(); };
      grid.appendChild(btn);
    });
    container.appendChild(grid);
    return;
  }
  const cat=ARMOR_CATEGORIES.find(c=>c.id===_craftSub);
  const back=document.createElement("button"); back.className="btn btn-sm"; back.textContent="← 戻る";
  back.onclick=()=>{ _craftSub=null; _craftItem=null; _craftTier=null; renderCraft(); };
  container.appendChild(back);

  const types=ARMOR_TYPES[_craftSub]||[];
  if(!_craftItem){
    const title=document.createElement("div"); title.className="craft-section-title";
    title.textContent=`${cat?.name} — 種類を選択`;
    container.appendChild(title);
    types.forEach(at=>{
      const btn=document.createElement("button"); btn.className="craft-item-btn craft-item-btn-wide";
      btn.textContent=at.name;
      btn.onclick=()=>{ _craftItem=at; _craftTier=null; renderCraft(); };
      container.appendChild(btn);
    });
  } else {
    if(!_craftTier){
      const back2=document.createElement("button"); back2.className="btn btn-sm"; back2.style.marginLeft="6px"; back2.textContent="← 戻る";
      back2.onclick=()=>{ _craftItem=null; renderCraft(); };
      container.appendChild(back2);
      const title=document.createElement("div"); title.className="craft-section-title";
      title.textContent=`${_craftItem.name} — Tierを選択`;
      container.appendChild(title);
      for(let t=1;t<=10;t++){
        const btn=document.createElement("button"); btn.className="craft-item-btn";
        btn.textContent=`Tier ${t}`;
        btn.onclick=()=>{ _craftTier=t; renderCraft(); };
        container.appendChild(btn);
      }
    } else {
      renderCraftDetail(container, "armor", _craftSub, _craftTier, _craftItem);
    }
  }
}

function renderCraftConsumableTree(container){
  if(!_craftSub){
    const grid=document.createElement("div"); grid.className="craft-type-grid";
    CONSUMABLE_CATEGORIES.forEach(cat=>{
      const btn=document.createElement("button");
      btn.className="craft-type-btn";
      btn.innerHTML=`<div class="ct-icon">${cat.icon}</div><div class="ct-name">${cat.name}</div>`;
      btn.onclick=()=>{ _craftSub=cat.id; _craftItem=null; renderCraft(); };
      grid.appendChild(btn);
    });
    container.appendChild(grid);
    return;
  }
  const back=document.createElement("button"); back.className="btn btn-sm"; back.textContent="← 戻る";
  back.onclick=()=>{ _craftSub=null; _craftItem=null; renderCraft(); };
  container.appendChild(back);
  const types=CONSUMABLE_TYPES[_craftSub]||[];
  if(!_craftItem){
    types.forEach(ct=>{
      const btn=document.createElement("button"); btn.className="craft-item-btn craft-item-btn-wide";
      btn.innerHTML=`${ct.name}<br><span class="text-dim" style="font-size:9px">${ct.effect}</span>`;
      btn.onclick=()=>{ _craftItem=ct; renderCraft(); };
      container.appendChild(btn);
    });
  } else {
    renderCraftConsumableDetail(container, _craftItem);
  }
}

function renderCraftDetail(container, category, subId, tier, item) {
  const back=document.createElement("button"); back.className="btn btn-sm"; back.textContent="← Tier選択";
  back.onclick=()=>{ _craftTier=null; renderCraft(); };
  container.appendChild(back);

  const mats=getCraftMaterials(category, subId, tier);
  const itemName=item?.name||"アイテム";
  const canCraft=mats.every(m=>{
    if(m.name==="コル") return G.col>=m.qty;
    const key=Object.keys(G.inventory.stackable).find(k=>G.inventory.stackable[k].name===m.name);
    return key && G.inventory.stackable[key].qty>=m.qty;
  });

  const detailEl=document.createElement("div"); detailEl.className="craft-detail-card";
  detailEl.innerHTML=`
    <div class="craft-detail-title">${itemName} T${tier}</div>
    <div class="craft-detail-mats">
      <div class="text-dim" style="margin-bottom:6px;">必要素材:</div>
      ${mats.map(m=>{
        const have = m.name==="コル" ? G.col : (G.inventory.stackable[Object.keys(G.inventory.stackable).find(k=>G.inventory.stackable[k].name===m.name)]?.qty||0);
        const ok=have>=m.qty;
        return `<div class="mat-row"><span class="mat-name">${m.name}</span><span class="mat-qty" style="color:${ok?"var(--accent-green)":"var(--accent-red)"}">必要:${m.qty} / 所持:${have}</span></div>`;
      }).join("")}
    </div>
    <button class="btn ${canCraft?"btn-gold":"btn-red"}" onclick="doCraft('${category}','${subId}',${tier},'${item?.id||""}')" ${canCraft?"":"disabled"}>
      ${canCraft?"クラフト開始":"素材不足"}
    </button>
  `;
  container.appendChild(detailEl);
}

function renderCraftConsumableDetail(container, item){
  const back=document.createElement("button"); back.className="btn btn-sm"; back.textContent="← 戻る";
  back.onclick=()=>{ _craftItem=null; renderCraft(); };
  container.appendChild(back);
  const canCraft=item.mats.every(m=>{
    const key=Object.keys(G.inventory.stackable).find(k=>G.inventory.stackable[k].name===m.name);
    return key && G.inventory.stackable[key].qty>=m.qty;
  });
  const detailEl=document.createElement("div"); detailEl.className="craft-detail-card";
  detailEl.innerHTML=`
    <div class="craft-detail-title">${item.name}</div>
    <div class="text-dim" style="margin-bottom:8px;">${item.effect}</div>
    <div class="craft-detail-mats">
      ${item.mats.map(m=>{
        const key=Object.keys(G.inventory.stackable).find(k=>G.inventory.stackable[k].name===m.name);
        const have=G.inventory.stackable[key]?.qty||0;
        const ok=have>=m.qty;
        return `<div class="mat-row"><span class="mat-name">${m.name}</span><span class="mat-qty" style="color:${ok?"var(--accent-green)":"var(--accent-red)"}">必要:${m.qty} / 所持:${have}</span></div>`;
      }).join("")}
    </div>
    <button class="btn ${canCraft?"btn-gold":"btn-red"}" onclick="doCraftConsumable('${item.id}')" ${canCraft?"":"disabled"}>
      ${canCraft?"クラフト開始":"素材不足"}
    </button>
  `;
  container.appendChild(detailEl);
}

function doCraft(category, subId, tier, itemId){
  const mats=getCraftMaterials(category, subId, tier);
  for(const m of mats){
    if(m.name==="コル"){ G.col-=m.qty; updateHeader(); continue; }
    const key=Object.keys(G.inventory.stackable).find(k=>G.inventory.stackable[k].name===m.name);
    if(key) G.inventory.stackable[key].qty-=m.qty;
  }
  const isMeistro=Math.random()<0.15+(G.party[0].proficiency.craft.weapon[subId]||0)*0.005;
  const wt=WEAPON_TYPES.find(w=>w.id===subId);
  const itemName=`T${tier} ${wt?.name||"アイテム"}${isMeistro?" (銘入り)":""}`;
  addEquipment({ name:itemName, type:category==="weapon"?"weapon":"armor", tier, weaponTypeId:subId, inscribed:isMeistro,
    stats:{ atk: category==="weapon"?(8+tier*4):0, vit: category!=="weapon"?(4+tier*3):0 } });
  G.party.filter(p=>p.alive).forEach(p=>{
    if(p.proficiency.craft.weapon[subId]!==undefined)
      p.proficiency.craft.weapon[subId]=Math.min(100,(p.proficiency.craft.weapon[subId]||0)+1);
  });
  notify(`完成: ${itemName}${isMeistro?" ★銘入り達成！":""}`);
  renderCraft();
}

function doCraftConsumable(itemId){
  const item=Object.values(CONSUMABLE_TYPES).flat().find(c=>c.id===itemId);
  if(!item) return;
  item.mats.forEach(m=>{
    const key=Object.keys(G.inventory.stackable).find(k=>G.inventory.stackable[k].name===m.name);
    if(key) G.inventory.stackable[key].qty-=m.qty;
  });
  addStackItem(itemId, item.name, 1);
  notify(`完成: ${item.name}`);
  renderCraft();
}

// ══════════════════════════════════════════════════════════════════════
// INN
// ══════════════════════════════════════════════════════════════════════
function renderInn(){
  const floorSel=document.getElementById("innFloorSelect");
  if(floorSel) floorSel.value=G.innFloor;
  const inns=getInnsByFloor(G.innFloor);
  const list=document.getElementById("innList");
  if(!list) return;
  list.innerHTML="";
  inns.forEach(inn=>{
    const isCurrent=G.currentInnId===inn.id;
    const div=document.createElement("div"); div.className=`inn-card ${isCurrent?"inn-current":""}`;
    div.innerHTML=`
      <div class="inn-name">${inn.name} ${isCurrent?"<span class='badge-current'>現在地</span>":""}</div>
      <div class="inn-cost">${inn.type==="house"?"購入制":`${inn.cost}コル/日`}</div>
      <div class="inn-facilities">${inn.facilities.map(f=>`<span>✓ ${f}</span>`).join("")}</div>
      ${inn.type==="house"?`<div class="text-dim" style="font-size:10px;margin-top:4px;">${inn.buyReq}</div>`:""}
      ${!isCurrent?`<button class="btn btn-sm mt8" onclick="switchInn('${inn.id}',${inn.cost||0},'${inn.type||""}')">
        ${inn.type==="house"?"購入":"この宿に移る"}
      </button>`:""}
    `;
    list.appendChild(div);
  });
}

function innFloorChange(val){ G.innFloor=parseInt(val)||1; renderInn(); }

function switchInn(id, cost, type){
  if(type==="house"){ notify("家の購入は素材+コルが必要です","warn"); return; }
  if(cost>G.col){ notify("コルが足りない！","warn"); return; }
  G.currentInnId=id;
  notify("宿を変更しました");
  renderInn();
}

// ══════════════════════════════════════════════════════════════════════
// INVENTORY
// ══════════════════════════════════════════════════════════════════════
let _invFilter = { type:"all", search:"", sort:"name" };

function renderInventory(){
  const searchEl=document.getElementById("invSearch");
  const typeEl  =document.getElementById("invTypeFilter");
  const sortEl  =document.getElementById("invSort");
  if(searchEl) _invFilter.search=searchEl.value.toLowerCase();
  if(typeEl)   _invFilter.type=typeEl.value;
  if(sortEl)   _invFilter.sort=sortEl.value;

  // スタック系
  const stackEl=document.getElementById("invStackList");
  if(stackEl){
    let items=Object.entries(G.inventory.stackable).map(([id,v])=>({id,name:v.name,qty:v.qty,type:"stack"}));
    if(_invFilter.type!=="all"&&_invFilter.type!=="stack") items=[];
    if(_invFilter.search) items=items.filter(it=>it.name.includes(_invFilter.search));
    if(_invFilter.sort==="qty") items.sort((a,b)=>b.qty-a.qty);
    else items.sort((a,b)=>a.name.localeCompare(b.name,"ja"));
    stackEl.innerHTML=items.length===0?'<div class="text-dim">なし</div>':
      items.map(it=>`
        <div class="inv-row">
          <span class="inv-name">${it.name}</span>
          <span class="inv-qty mono">× ${it.qty}</span>
        </div>
      `).join("");
  }

  // 装備品
  const equipEl=document.getElementById("invEquipList");
  if(equipEl){
    let items=[...G.inventory.equipment];
    if(_invFilter.type!=="all"&&_invFilter.type!=="equip") items=[];
    if(_invFilter.search) items=items.filter(it=>it.name.toLowerCase().includes(_invFilter.search));
    if(_invFilter.sort==="tier") items.sort((a,b)=>(b.tier||0)-(a.tier||0));
    else items.sort((a,b)=>a.name.localeCompare(b.name,"ja"));
    equipEl.innerHTML=items.length===0?'<div class="text-dim">なし</div>':
      items.map(it=>`
        <div class="inv-row inv-equip-row" onclick="showEquipDetail('${it.uid}')">
          <span class="inv-name">${it.name}${it.inscribed?'<span class="inscribed-badge">銘</span>':""}</span>
          <span class="inv-tier text-dim">T${it.tier||1}</span>
          <button class="btn btn-sm" onclick="event.stopPropagation();quickEquip('${it.uid}')">装備</button>
        </div>
      `).join("");
  }
  document.getElementById("invCount").textContent =
    Object.keys(G.inventory.stackable).length + G.inventory.equipment.length;
}

function quickEquip(uid){
  const item=G.inventory.equipment.find(e=>e.uid===uid);
  if(!item) return;
  const slot=item.type==="weapon"?"weapon":item.type==="armor"?
    (item.armorCat||"body"):"body";
  equipItem(G.selectedChar, slot, uid);
  renderInventory();
  notify(`${G.party[G.selectedChar].name} に装備：${item.name}`);
}

// ══════════════════════════════════════════════════════════════════════
// EQUIP TAB
// ══════════════════════════════════════════════════════════════════════
let _equipCharSel = 0;

function renderEquip(){
  // キャラ選択
  const charSel=document.getElementById("equipCharSelect");
  charSel.innerHTML=G.party.map((c,i)=>`
    <button class="char-sel-btn ${i===_equipCharSel?"active":""}" onclick="_equipCharSel=${i};renderEquip()">
      ${c.name}<br><span style="font-size:9px;color:var(--text-secondary)">${c.title||""}</span>
    </button>
  `).join("");

  const char=G.party[_equipCharSel];
  const slots=[
    {id:"weapon", name:"武器",  icon:"⚔"},
    {id:"head",   name:"頭部",  icon:"⛑"},
    {id:"body",   name:"胴体",  icon:"🦺"},
    {id:"legs",   name:"脚部",  icon:"🦾"},
    {id:"acc",    name:"装飾",  icon:"💍"},
  ];

  const slotsEl=document.getElementById("equipSlots");
  slotsEl.innerHTML="";
  slots.forEach(s=>{
    const current=char.equip?.[s.id];
    const div=document.createElement("div"); div.className="equip-slot-row";
    div.innerHTML=`
      <div class="equip-slot-label">${s.icon} ${s.name}</div>
      <div class="equip-slot-current">
        ${current?`<span class="equip-name">${current.name}${current.inscribed?'<span class="inscribed-badge">銘</span>':""}</span>`:
          '<span class="text-dim">なし</span>'}
      </div>
      <div class="equip-slot-actions">
        <button class="btn btn-sm" onclick="openSlotEquipPicker(${_equipCharSel},'${s.id}')">変更</button>
        ${current?`<button class="btn btn-sm btn-red" onclick="equipItem(${_equipCharSel},'${s.id}',null)">外す</button>`:""}
      </div>
    `;
    slotsEl.appendChild(div);
  });

  // ステータス確認
  const baseAtk=(char.equip?.weapon?.stats?.atk||0);
  const baseVit=(char.equip?.head?.stats?.vit||0)+(char.equip?.body?.stats?.vit||0)+(char.equip?.legs?.stats?.vit||0)+(char.equip?.acc?.stats?.vit||0);
  document.getElementById("equipStatPreview").innerHTML=`
    <div class="stats-grid">
      <div class="stat-box"><div class="stat-name">ATK</div><div class="stat-val">${char.atk+baseAtk}</div></div>
      <div class="stat-box"><div class="stat-name">VIT</div><div class="stat-val">${char.vit+baseVit}</div></div>
      <div class="stat-box"><div class="stat-name">武器</div><div class="stat-val" style="font-size:11px">${WEAPON_TYPES.find(w=>w.id===char.weaponType)?.name||"未"}</div></div>
    </div>
  `;
}

function openSlotEquipPicker(charId, slot) {
  const modal=document.getElementById("equipPickerModal");
  const list =document.getElementById("equipPickerList");
  modal.style.display="flex";

  // スロットに合うアイテムをフィルタ
  const items=G.inventory.equipment.filter(it=>{
    if(slot==="weapon") return it.type==="weapon";
    return it.type==="armor" && (it.armorCat===slot||!it.armorCat);
  });

  document.getElementById("equipPickerTitle").textContent=`${slot} 装備を選択`;
  list.innerHTML="";
  if(items.length===0){
    list.innerHTML='<div class="text-dim">該当装備なし（クラフトか入手が必要）</div>';
  } else {
    items.forEach(it=>{
      const btn=document.createElement("button"); btn.className="equip-picker-btn";
      btn.innerHTML=`
        <span class="ep-name">${it.name}${it.inscribed?'<span class="inscribed-badge">銘</span>':""}</span>
        <span class="ep-tier text-dim">T${it.tier||1}</span>
        <span class="ep-stats text-dim">${it.stats?Object.entries(it.stats).map(([k,v])=>`${k}+${v}`).join(" "):"─"}</span>
      `;
      btn.onclick=()=>{ equipItem(charId,slot,it.uid); closeEquipPicker(); renderEquip(); };
      list.appendChild(btn);
    });
  }
}

function closeEquipPicker(){
  document.getElementById("equipPickerModal").style.display="none";
}
