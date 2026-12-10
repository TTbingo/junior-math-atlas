
const DOMAINS = {
  m1: { name: '数与代数', color: 'var(--m1)', soft: 'var(--m1-soft)', desc: '有理数与实数、整式分式根式、方程与不等式、三大函数模型' },
  m2: { name: '图形与几何', color: 'var(--m2)', soft: 'var(--m2-soft)', desc: '相交平行、全等与相似、四边形与圆、图形变换与锐角三角函数' },
  m3: { name: '统计与概率', color: 'var(--m3)', soft: 'var(--m3-soft)', desc: '数据收集与图表、集中趋势与方差箱线图、随机事件与频率概率' }
};

const VOLS = ['七上', '七下', '八上', '八下', '九上', '九下'];

const LAB_META = {
  numline:      { vol: '七上', dom: 'm1', title: '📏 数轴、相反数与绝对值实验台', desc: '拖动点 a 与点 b，直观查看相反数 -a、到原点距离 |a| 及两点距离 |a-b|。', mission: '把 a 拖到 -4、b 拖到 3，观察 |a| 与 |a-b| 在数轴上分别是哪一段长度？', sample: 'm1-00-03-number-line-opposite-absolute' },
  inequality:   { vol: '七下', dom: 'm1', title: '🔀 不等式组数轴求交集台', desc: '调节两个边界值与不等号方向，直观验证「同大取大、同小取小、中间找、无解」。', mission: '把两条不等式分别设为 x > -1 和 x ≤ 3，观察公共阴影区间与空心/实心端点。', sample: 'm1-02-06-inequality' },
  linear:       { vol: '八下', dom: 'm1', title: '📈 一次函数 y = kx + b 动态台', desc: '调节斜率 k 与截距 b，实时旋转平移直线，同步判定象限与增减性。', mission: '把 k 从 +2 拖到 -2，观察直线倾斜方向与增减性如何瞬间反转！', sample: 'm1-03-02-linear-function' },
  inverse:      { vol: '九上', dom: 'm1', title: '⚡ 反比例函数与 k 的几何意义台', desc: '拖动双曲线上的动点 P(x, y)，亲眼验证垂线围成的矩形面积恒等于 |k|。', mission: '保持 k = 6 不变，沿双曲线左右拖动点 P，看看矩形面积有没有变化？', sample: 'm1-03-04-inverse-proportion' },
  quadratic:    { vol: '九上', dom: 'm1', title: '🎯 二次函数 y = a(x-h)² + k 抛物线台', desc: '拖动开口系数 a 与顶点坐标 (h, k)，实时绘制抛物线、对称轴与最值。', mission: '把 a 从 +1 拖到 -1，再左右移动 h，观察顶点和开口方向的对应规律。', sample: 'm1-03-05-quadratic-function' },
  discriminant: { vol: '九上', dom: 'm1', title: '🧮 判别式 Δ 与求根公式联动台', desc: '调节 ax²+bx+c=0 的系数，实时联动抛物线交点个数、Δ 符号与韦达定理。', mission: '保持 a=1, b=-4，把 c 从 3 慢慢加到 5，观察 Δ 从正变 0 再变负的临界瞬间！', sample: 'm1-02-04-discriminant-vieta' },
  parallel:     { vol: '七下', dom: 'm2', title: '📐 平行线与三线八角实验台', desc: '旋转截线角度，实时高亮同位角、内错角与同旁内角并验证相等与互补。', mission: '把截线倾角从 60° 拖到 120°，观察同旁内角之和是否始终保持 180°。', sample: 'm2-01-03-parallel-lines' },
  pythagoras:   { vol: '八下', dom: 'm2', title: '📐 勾股定理面积拼图实验台', desc: '调节直角边 a, b（含经典勾股数快捷按钮），直观验证外接正方形面积 a² + b² = c²。', mission: '依次点击 3-4-5 与 5-12-13 快捷按钮，对比两个小正方形面积之和与斜边正方形。', sample: 'm2-02-05-pythagoras' },
  circleangle:  { vol: '九上', dom: 'm2', title: '⭕ 圆周角与圆心角定理实验台', desc: '拖动圆周上动点 P 与弧度，实时验证圆周角恒等于同弧圆心角的一半。', mission: '把圆心角固定在 120°，沿优弧自由拖动点 P，看看圆周角 ∠APB 变不变？', sample: 'm2-04-02-central-inscribed-angles' },
  similar:      { vol: '九下', dom: 'm2', title: '🔍 相似三角形与位似缩放台', desc: '拖动相似比 k（0.5～2.0），实时对比边长比 k、周长比 k 与面积比 k²。', mission: '把相似比 k 调到 2.0，看看新三角形的面积变成了原三角形的几倍？', sample: 'm2-05-02-similar-triangles' },
  trig:         { vol: '九下', dom: 'm2', title: '🔺 锐角三角函数 sin/cos/tan 实验台', desc: '拖动锐角 α（含 30°/45°/60° 特殊角），实时查看对边/邻边/斜边比值与平方和。', mission: '依次点击 30°、45°、60°，观察 sin α 递增而 cos α 递减，且 sin²α+cos²α 恒为 1。', sample: 'm2-07-01-trig-ratios' },
  stats:        { vol: '八下', dom: 'm3', title: '📊 平均数、中位数与方差实验台', desc: '拖动 5 个样本数据点，实时对比平均数、中位数与方差 s² 对离散程度的刻画。', mission: '把第 5 个数拉到 20（制造极端值），对比平均数和中位数谁被拉偏得更狠？', sample: 'm3-01-04-variance' }
};

const SEARCH_SYNONYMS = {
  '韦达': '根与系数', '抛物线': '二次函数', '双曲线': '反比例', '将军饮马': '动点',
  '隐圆': '动点', '勾股': '勾股定理', '垂径': '垂径定理', '切线': '切线',
  '三线八角': '平行线', '同位角': '平行线', '正弦': '锐角三角函数', '余弦': '锐角三角函数',
  '正切': '锐角三角函数', '箱线': '四分位数', '中位数': '集中趋势', '众数': '集中趋势',
  '展开图': '几何图形', '折叠': '变换与坐标', '十字相乘': '因式分解'
};

const PMAP = Object.fromEntries(POINTS.map((p, i) => [p.id, { ...p, _idx: i }]));
const DOWNSTREAM = {};
POINTS.forEach(p => { p.pr.forEach(pid => { if (!DOWNSTREAM[pid]) DOWNSTREAM[pid] = []; DOWNSTREAM[pid].push(p.id); }); });

const HUB_IDS = new Set(
  [...POINTS]
    .sort((a, b) => ((b.pr.length + (DOWNSTREAM[b.id]||[]).length) - (a.pr.length + (DOWNSTREAM[a.id]||[]).length)))
    .slice(0, 8).map(p => p.id)
);

function getUpstreamChain(id) {
  const vis = new Set(), stack = [...(PMAP[id]?.pr || [])];
  while (stack.length) {
    const cur = stack.pop();
    if (!cur || vis.has(cur) || !PMAP[cur]) continue;
    vis.add(cur);
    PMAP[cur].pr.forEach(x => stack.push(x));
  }
  return vis;
}

const STATE = {
  view: 'home', homeTab: 'atlas', domainFilter: 'all', onlyReview: false, focusGoalVol: false,
  selectedId: 'm1-03-05-quadratic-function',
  activeVol: '九上', goalVol: '九上', detailId: 'm1-03-05-quadratic-function',
  history: [], progress: {},
  // 12 Junior Labs state
  nlA: -4, nlB: 3,
  iqA: -1, iqB: 3, iqOp1: '>', iqOp2: '<=',
  linK: 1.5, linB: 1,
  invK: 6, invX: 2,
  qA: 1, qH: 1, qK: -2,
  dA: 1, dB: -4, dC: 3,
  parAng: 62,
  pyA: 3, pyB: 4,
  caCenter: 110, caP: 240,
  simK: 1.5,
  trigDeg: 30,
  stVals: [6, 8, 9, 10, 12]
};

try {
  const s = JSON.parse(localStorage.getItem('junior_math_atlas_prog') || 'null');
  if (s && typeof s === 'object') STATE.progress = s;
  const gv = localStorage.getItem('junior_math_goal_vol');
  if (gv && VOLS.includes(gv)) STATE.goalVol = gv;
} catch (e) {}
function saveProgress() { try { localStorage.setItem('junior_math_atlas_prog', JSON.stringify(STATE.progress)); } catch (e) {} }

let toastTimer = null, lastUndo = null;
function showToast(msg, undoFn = null) {
  const el = document.getElementById('toast'), msgEl = document.getElementById('toast-msg'), uBtn = document.getElementById('toast-undo');
  msgEl.textContent = msg; lastUndo = undoFn; uBtn.hidden = !undoFn;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.classList.remove('show'); lastUndo = null; }, undoFn ? 4200 : 2400);
}

function isInGoalVol(p) { return p.vol === STATE.goalVol; }

function updateGoalFilterPill(cnt) {
  const btn = document.getElementById('filter-goal-btn'); if (!btn) return;
  const n = typeof cnt === 'number' ? cnt : POINTS.filter(isInGoalVol).length;
  btn.classList.toggle('active', STATE.focusGoalVol);
  btn.textContent = STATE.focusGoalVol ? `🎯 本学期：${STATE.goalVol} (${n}) ×` : `🎯 聚焦本学期 (${STATE.goalVol})`;
}

function updateStats() {
  let m = 0, r = 0;
  Object.values(STATE.progress).forEach(v => { if (v === 'mastered') m++; else if (v === 'review') r++; });
  document.getElementById('stat-mastered').textContent = m;
  document.getElementById('stat-review').textContent = r;
  const list = POINTS.filter(isInGoalVol);
  const done = list.filter(p => STATE.progress[p.id] === 'mastered').length;
  const pct = list.length ? Math.round(done / list.length * 100) : 0;
  const rem = list.length - done;
  document.getElementById('goal-bar-fill').style.width = pct + '%';
  document.getElementById('goal-msg').textContent = rem === 0 && list.length > 0
    ? `🎉 本册已全部点亮 (${done}/${list.length})`
    : `已完成 ${done}/${list.length} · 还差 ${rem} 篇点亮本册`;
  updateGoalFilterPill(list.length);
}

function setNodeState(id, st, isUndo = false) {
  const prev = STATE.progress[id] || '';
  if (prev === st) return;
  if (!st) delete STATE.progress[id]; else STATE.progress[id] = st;
  saveProgress(); updateStats();
  if (STATE.view === 'home') {
    renderAtlasSVG(); renderSwimlane(); renderInspector();
    if (STATE.homeTab === 'grade') renderVolGrid();
    if (STATE.homeTab === 'domain') renderDomainList();
  } else if (STATE.detailId === id) { renderDetailSide(); renderMobileStateBar(); }
  const label = st === 'mastered' ? '已掌握 ✓' : st === 'review' ? '需复习 🔖' : '未学';
  showToast(PMAP[id].t + ' → ' + label, isUndo ? null : () => setNodeState(id, prev, true));
}

/* ---- 6-SEMESTER × 3-DOMAIN SPIRAL ATLAS LAYOUT ---- */
const LAYOUT = {};
(function computeLayout() {
  const domainX = { m1: [86, 440], m2: [470, 775], m3: [800, 900] };
  const buckets = {};
  POINTS.forEach(p => { const k = p.d + '-' + p.vo; if (!buckets[k]) buckets[k] = []; buckets[k].push(p); });
  Object.entries(buckets).forEach(([key, list]) => {
    const [dom, vStr] = key.split('-'), vo = parseInt(vStr, 10);
    const [x0, x1] = domainX[dom], yBase = 560 - (vo - 1) * 92;
    list.forEach((p, idx) => {
      const cols = Math.min(list.length, dom === 'm1' ? 5 : (dom === 'm2' ? 4 : 2));
      const row = Math.floor(idx / cols), col = idx % cols, rows = Math.ceil(list.length / cols);
      const x = cols === 1 ? (x0 + x1) / 2 : x0 + (col + 0.5) * ((x1 - x0) / cols);
      const y = yBase + (row - (rows - 1) / 2) * 24;
      LAYOUT[p.id] = { x: Math.round(x), y: Math.round(y) };
    });
  });
})();

function showAtlasTip(p, evt) {
  const tip = document.getElementById('atlas-tooltip'), sc = document.getElementById('atlas-scroll');
  if (!tip || !sc) return;
  const r = sc.getBoundingClientRect();
  tip.textContent = `${p.vol} · ${p.t}${p.lab?' 🧪':''} 🖼️`;
  const left = Math.min(Math.max(8, evt.clientX - r.left + sc.scrollLeft + 12), sc.scrollWidth - 230);
  const top = Math.max(8, evt.clientY - r.top - 36);
  tip.style.left = left + 'px'; tip.style.top = top + 'px';
  tip.classList.add('show');
}
function hideAtlasTip() { const tip = document.getElementById('atlas-tooltip'); if (tip) tip.classList.remove('show'); }

function renderAtlasSVG() {
  const svg = document.getElementById('atlas-svg'), sel = STATE.selectedId;
  const upSet = getUpstreamChain(sel), downSet = new Set(DOWNSTREAM[sel] || []);
  const ns = 'http://www.w3.org/2000/svg'; svg.innerHTML = '';
  const add = (t, a, par = svg) => { const e = document.createElementNS(ns, t); for (const [k,v] of Object.entries(a)) e.setAttribute(k, v); par.appendChild(e); return e; };
  VOLS.forEach((v, i) => {
    const y = 560 - i * 92;
    add('line', { x1: 62, y1: y - 46, x2: 908, y2: y - 46, stroke: 'var(--line)', 'stroke-dasharray': '4 4' });
    add('text', { x: 16, y: y + 4, fill: 'var(--text-faint)', 'font-size': 12.5, 'font-weight': 700 }).textContent = v;
  });
  [['m1',263,'数与代数 (39)'],['m2',622,'图形与几何 (35)'],['m3',850,'统计概率 (9)']].forEach(([d,x,l]) => {
    add('text', { x, y: 26, 'text-anchor': 'middle', fill: DOMAINS[d].color, 'font-size': 13, 'font-weight': 800 }).textContent = l;
  });
  const edgeG = add('g', {});
  POINTS.forEach(p => {
    const p2 = LAYOUT[p.id];
    p.pr.forEach(pid => {
      const p1 = LAYOUT[pid]; if (!p1 || !p2) return;
      const isUp = (p.id === sel || upSet.has(p.id)) && (upSet.has(pid) || pid === sel);
      const isDn = (pid === sel && downSet.has(p.id));
      const stroke = isUp ? 'var(--warn)' : isDn ? 'var(--ok)' : 'var(--line-strong)';
      add('path', { d: `M${p1.x},${p1.y} Q${(p1.x+p2.x)/2},${(p1.y+p2.y)/2-12} ${p2.x},${p2.y}`, fill: 'none', stroke, 'stroke-width': isUp||isDn?2.4:1, opacity: isUp||isDn?0.92:0.2 }, edgeG);
    });
  });
  const nodeG = add('g', {}), labelG = add('g', {});
  const sorted = [...POINTS].sort((a,b) => (a.id===sel?3:(upSet.has(a.id)||downSet.has(a.id)?2:1)) - (b.id===sel?3:(upSet.has(b.id)||downSet.has(b.id)?2:1)));
  const placedBoxes = [];
  const collides = (bx, by, bw, bh) => placedBoxes.some(b => bx < b.x + b.w + 4 && bx + bw + 4 > b.x && by < b.y + b.h + 3 && by + bh + 3 > b.y);

  sorted.forEach(p => {
    const pt = LAYOUT[p.id], mD = STATE.domainFilter==='all'||p.d===STATE.domainFilter, st = STATE.progress[p.id]||'';
    const mR = !STATE.onlyReview || st==='review';
    const inGoal = isInGoalVol(p), goalOn = STATE.focusGoalVol;
    const isSel = p.id===sel, isUp = upSet.has(p.id), isDn = downSet.has(p.id), act = isSel||isUp||isDn;
    let nodeOpacity = 0.5;
    if (!mD || !mR) nodeOpacity = 0.1;
    else if (goalOn) nodeOpacity = (isSel || inGoal) ? 1 : (act ? 0.68 : 0.14);
    else nodeOpacity = act ? 1 : 0.5;

    const g = add('g', {
      class: 'atlas-node', tabindex: '0', role: 'button',
      'aria-label': `${p.vol} ${p.t}${inGoal&&goalOn?'（本学期目标）':''}`,
      transform: `translate(${pt.x},${pt.y})`,
      style: `cursor:pointer;opacity:${nodeOpacity}`
    }, nodeG);
    const selectThis = () => { STATE.selectedId = p.id; renderAtlasSVG(); renderSwimlane(); renderInspector(); };
    g.addEventListener('click', selectThis);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectThis(); } });
    g.addEventListener('mouseenter', e => showAtlasTip(p, e));
    g.addEventListener('mouseleave', hideAtlasTip);
    if (goalOn && inGoal && mD && mR) {
      add('circle', { r: isSel?17.5:12.5, fill: 'var(--primary-soft)', stroke: 'var(--primary)', 'stroke-width': 1.8, opacity: 0.78 }, g);
    }
    add('circle', { class: 'node-ring', r: isSel?15:11, fill: 'none', stroke: st==='mastered'?'var(--ok)':(st==='review'?'var(--warn)':'transparent'), 'stroke-width': 2.2, 'stroke-dasharray': st==='review'?'3 2':'none' }, g);
    add('circle', { r: isSel?10.5:(goalOn&&inGoal?8.5:(isUp||isDn?8:6.5)), fill: isSel?'var(--primary)':isUp?'var(--warn)':isDn?'var(--ok)':DOMAINS[p.d].color, stroke: 'var(--surface)', 'stroke-width': 2 }, g);

    const showGoalLbl = !act && goalOn && inGoal && mD && mR;
    const showHub = !act && !goalOn && HUB_IDS.has(p.id) && mD && mR;
    if (act || showGoalLbl || showHub) {
      const maxLen = isSel ? 11 : (act ? 9 : 6);
      const shortT = p.t.length > maxLen ? p.t.slice(0, maxLen) + '…' : p.t;
      const fs = isSel ? 11.5 : (act ? 10 : 9.5);
      const pw = shortT.length * (fs + 0.4) + 12, ph = isSel ? 21 : 17;
      const candidates = isSel ? [-22, 24, -40, 42] : [-18, 22, -36, 40, -54, 58];
      let chosenY = null, lx = Math.max(66 + pw/2, Math.min(906 - pw/2, pt.x));
      for (const dy of candidates) {
        const cy = pt.y + dy, bx = lx - pw/2, by = cy - ph + 4;
        if (by > 34 && by + ph < 614 && !collides(bx, by, pw, ph)) {
          chosenY = cy; placedBoxes.push({ x: bx, y: by, w: pw, h: ph }); break;
        }
      }
      if (chosenY !== null) {
        const lg = add('g', { style: 'pointer-events:none' }, labelG);
        if (showHub) {
          add('text', { x: lx, y: chosenY, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': fs, 'font-weight': 600, opacity: 0.78 }, lg).textContent = shortT;
        } else if (showGoalLbl) {
          add('rect', { x: lx-pw/2, y: chosenY-ph+4, width: pw, height: ph, rx: 5, fill: 'var(--primary-soft)', stroke: 'var(--primary)', 'stroke-width': 1, opacity: 0.95 }, lg);
          add('text', { x: lx, y: chosenY, 'text-anchor': 'middle', fill: 'var(--primary-deep)', 'font-size': 9.5, 'font-weight': 700 }, lg).textContent = shortT;
        } else {
          add('rect', { x: lx-pw/2, y: chosenY-ph+4, width: pw, height: ph, rx: 5, fill: isSel?'var(--primary)':'var(--surface)', stroke: isSel?'none':(isUp?'var(--warn)':'var(--ok)'), 'stroke-width': 1.2, opacity: 0.97 }, lg);
          add('text', { x: lx, y: chosenY, 'text-anchor': 'middle', fill: isSel?'#fff':'var(--title)', 'font-size': fs, 'font-weight': isSel?800:700 }, lg).textContent = shortT;
        }
      }
    }
  });
}

function renderSwimlane() {
  const box = document.getElementById('swimlane-view'); if (!box) return;
  const filtered = POINTS.filter(p => (STATE.domainFilter==='all'||p.d===STATE.domainFilter) && (!STATE.onlyReview || STATE.progress[p.id]==='review') && (!STATE.focusGoalVol || isInGoalVol(p)));
  let html = '';
  VOLS.forEach(v => {
    const arr = filtered.filter(p => p.vol === v);
    if (!arr.length) return;
    html += `<div class="swim-row"><div class="swim-g">${v}（${arr.length} 篇）</div><div class="swim-chips">` +
      arr.map(p => `<button class="swim-chip ${p.id===STATE.selectedId?'sel':''}" data-swim="${p.id}"><span class="dot" style="background:${DOMAINS[p.d].color};width:8px;height:8px;border-radius:50%"></span>${p.t}${STATE.progress[p.id]==='mastered'?' ✓':''}</button>`).join('') +
      `</div></div>`;
  });
  box.innerHTML = html || '<p class="muted-sm" style="text-align:center;padding:16px">当前筛选条件下暂无知识点</p>';
  box.querySelectorAll('[data-swim]').forEach(b => b.addEventListener('click', () => {
    STATE.selectedId = b.getAttribute('data-swim'); renderAtlasSVG(); renderSwimlane(); renderInspector();
  }));
}

function renderInspector() {
  const box = document.getElementById('node-inspector'), p = PMAP[STATE.selectedId];
  if (!p) return;
  const dom = DOMAINS[p.d], st = STATE.progress[p.id] || '';
  const upSet = Array.from(getUpstreamChain(p.id)), downList = DOWNSTREAM[p.id] || [];
  box.innerHTML = `
    <span class="insp-tag" style="background:${dom.soft};color:${dom.color}">${dom.name} · ${p.vol}</span>
    <h3 class="insp-title">${p.t}</h3>
    <div class="insp-meta">
      <span class="meta-chip">${p.tb}</span>
      <span class="meta-chip">${p.ex.length} 题</span>
      <span class="meta-chip">🖼️ ${p.md.length} 图</span>
      ${p.lab ? `<span class="meta-chip" style="background:var(--m2-soft);color:var(--m2);border:0">🧪 含互动实验台</span>` : ''}
    </div>
    <div class="insp-plain"><strong>核心直觉：</strong>${p.s}</div>
    <div class="state-seg">
      <button class="${st===''?'on-none':''}" data-set-st="">未学</button>
      <button class="${st==='review'?'on-review':''}" data-set-st="review">需复习</button>
      <button class="${st==='mastered'?'on-mastered':''}" data-set-st="mastered">已掌握</button>
    </div>
    <button class="btn-primary" style="width:100%" id="insp-open-detail">📖 进入完整详解与通法页</button>
    <div class="chain-box">
      <div class="chain-h">🧭 上游先修排查链（${upSet.length} 项）</div>
      <div class="chain-list">
        ${upSet.length ? upSet.slice(0,7).map(id => `<button class="chain-chip" data-pick="${id}">${PMAP[id].vol}·${PMAP[id].t.slice(0,9)}</button>`).join('') : '<span class="muted-xs">起点知识，无站内前置</span>'}
      </div>
    </div>
    <div class="chain-box">
      <div class="chain-h">🚀 直接后续延伸（${downList.length} 项）</div>
      <div class="chain-list">
        ${downList.length ? downList.slice(0,5).map(id => `<button class="chain-chip" data-pick="${id}">${PMAP[id].vol}·${PMAP[id].t.slice(0,9)}</button>`).join('') : '<span class="muted-xs">衔接高中数学</span>'}
      </div>
    </div>`;
  box.querySelectorAll('[data-set-st]').forEach(b => b.addEventListener('click', () => setNodeState(p.id, b.getAttribute('data-set-st'))));
  box.querySelector('#insp-open-detail').addEventListener('click', () => openDetail(p.id));
  box.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => { STATE.selectedId = b.getAttribute('data-pick'); renderAtlasSVG(); renderSwimlane(); renderInspector(); }));
}

function renderVolPills() {
  const w = document.getElementById('vol-pills');
  w.innerHTML = VOLS.map(v => `<button class="vol-pill ${STATE.activeVol===v?'active':''}" data-vol="${v}">人教版 ${v}</button>`).join('');
  w.querySelectorAll('.vol-pill').forEach(b => b.addEventListener('click', () => { STATE.activeVol = b.getAttribute('data-vol'); renderVolPills(); renderVolGrid(); }));
}
function renderVolGrid() {
  const grid = document.getElementById('vol-grid');
  const list = POINTS.filter(p => p.vol === STATE.activeVol);
  grid.innerHTML = list.map(p => {
    const dom = DOMAINS[p.d], st = STATE.progress[p.id];
    const stTag = st==='mastered'?'<span class="meta-chip" style="background:var(--ok-soft);color:var(--ok-text);border:0">已掌握 ✓</span>':st==='review'?'<span class="meta-chip" style="background:var(--warn-soft);color:var(--warn-text);border:0">需复习</span>':'';
    return `<button class="pt-card" data-open="${p.id}">
      <div class="pt-card-top"><span class="insp-tag" style="margin:0;background:${dom.soft};color:${dom.color}">${dom.name} · ${p.tn}</span>${stTag}</div>
      <span class="pt-card-title">${p.t}${p.lab?' 🧪':''}</span>
      <p class="pt-card-desc">${p.s}</p>
      <div class="pt-card-foot"><span class="meta-chip">${p.ex.length} 题</span><span class="meta-chip">🖼️ ${p.md.length} 图</span></div>
    </button>`;
  }).join('');
  grid.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openDetail(b.getAttribute('data-open'))));
}
function renderDomainList() {
  const box = document.getElementById('domain-list');
  box.innerHTML = Object.entries(DOMAINS).map(([did, dom]) => {
    const list = POINTS.filter(p => p.d === did), done = list.filter(p => STATE.progress[p.id]==='mastered').length, pct = Math.round(done/list.length*100);
    const groups = {}; list.forEach(p => { if (!groups[p.tn]) groups[p.tn] = []; groups[p.tn].push(p); });
    return `<div class="domain-block">
      <div class="domain-head"><div><h3 style="font-size:18px;color:${dom.color}">${dom.name}（${list.length} 篇）</h3><p class="muted-sm">${dom.desc}</p></div>
      <div style="text-align:right"><div class="muted-xs t-num" style="font-weight:700;margin-bottom:4px">已掌握 ${done} / ${list.length}（${pct}%）</div><div class="domain-bar"><i style="width:${pct}%;background:${dom.color}"></i></div></div></div>
      ${Object.entries(groups).map(([gn, arr]) => `<div class="group-sub"><h4>${gn}（${arr.length}）</h4><div class="chain-list">${arr.map(p => `<button class="chain-chip" data-open="${p.id}">${p.vol}·${p.t}${p.lab?' 🧪':''}${STATE.progress[p.id]==='mastered'?' ✓':''}</button>`).join('')}</div></div>`).join('')}
    </div>`;
  }).join('');
  box.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openDetail(b.getAttribute('data-open'))));
}
function renderLabsHub() {
  const grid = document.getElementById('labs-grid');
  grid.innerHTML = Object.entries(LAB_META).map(([k, m]) => {
    const dom = DOMAINS[m.dom], cnt = POINTS.filter(p => p.lab === k).length;
    return `<button class="pt-card" data-open="${m.sample}">
      <div class="pt-card-top"><span class="insp-tag" style="margin:0;background:${dom.soft};color:${dom.color}">${dom.name} · ${m.vol}</span><span class="meta-chip">适配 ${cnt} 篇</span></div>
      <span class="pt-card-title">${m.title}</span>
      <p class="pt-card-desc">${m.desc}</p>
      <div class="pt-card-foot"><span class="meta-chip">直达：${PMAP[m.sample].t}</span></div>
    </button>`;
  }).join('');
  grid.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openDetail(b.getAttribute('data-open'))));
}

function renderBlocks(arr) {
  if (!arr || !arr.length) return '';
  return arr.map(item => (typeof item === 'object' && item.sub) ? `<div class="sub-div">${item.sub}</div>` : `<p style="margin:0 0 10px">${item}</p>`).join('');
}
function renderOrderedSteps(arr) {
  if (!arr || !arr.length) return '';
  let h = '', inOl = false;
  arr.forEach(item => {
    if (typeof item === 'object' && item.sub) { if (inOl) { h += '</ol>'; inOl = false; } h += `<div class="sub-div">${item.sub}</div>`; }
    else { if (!inOl) { h += '<ol class="prose-list">'; inOl = true; } h += `<li>${item}</li>`; }
  });
  if (inOl) h += '</ol>';
  return h;
}

let suppressHash = false;
function setHashSafe(h) { suppressHash = true; if (location.hash !== h) location.hash = h; setTimeout(() => { suppressHash = false; }, 50); }
function openDetail(id, opts = {}) {
  if (!PMAP[id]) return;
  if (!opts.fromHistory && STATE.view === 'detail' && STATE.detailId && STATE.detailId !== id) {
    if (STATE.history[STATE.history.length - 1] !== STATE.detailId) STATE.history.push(STATE.detailId);
    if (STATE.history.length > 6) STATE.history.shift();
  }
  STATE.detailId = id; STATE.selectedId = id; STATE.view = 'detail';
  document.getElementById('view-home').classList.remove('active');
  document.getElementById('view-detail').classList.add('active');
  document.getElementById('mobile-toc-bar').hidden = false;
  document.getElementById('mtoc-lab-btn').hidden = !PMAP[id].lab;
  if (!opts.skipHash) setHashSafe('#point/' + id);
  renderDetailMain(); renderDetailSide();
  window.scrollTo({ top: 0, behavior: 'instant' });
}
function goHome(tab, opts = {}) {
  STATE.view = 'home'; STATE.history = [];
  document.getElementById('view-detail').classList.remove('active');
  document.getElementById('view-home').classList.add('active');
  document.getElementById('mobile-toc-bar').hidden = true;
  if (tab) switchHomeTab(tab, { skipHash: true });
  if (!opts.skipHash) setHashSafe('#tab/' + STATE.homeTab);
  renderAtlasSVG(); renderSwimlane(); renderInspector();
  window.scrollTo({ top: 0, behavior: 'instant' });
}
function applyHashRoute() {
  if (suppressHash) return;
  const h = location.hash || '';
  if (h.startsWith('#point/')) {
    const id = h.slice(7);
    if (PMAP[id]) { openDetail(id, { skipHash: true, fromHistory: true }); return; }
  } else if (h.startsWith('#tab/')) {
    const t = h.slice(5);
    if (['atlas','labs','grade','domain'].includes(t)) { goHome(t, { skipHash: true }); return; }
  }
  if (STATE.view !== 'home') goHome(STATE.homeTab, { skipHash: true });
}

function renderMobileStateBar() {
  const el = document.getElementById('mobile-state-wrap'); if (!el) return;
  const p = PMAP[STATE.detailId], st = STATE.progress[p.id] || '';
  el.innerHTML = `<div class="state-seg" style="margin:12px 0 0"><button class="${st===''?'on-none':''}" data-ms="">未学</button><button class="${st==='review'?'on-review':''}" data-ms="review">需复习</button><button class="${st==='mastered'?'on-mastered':''}" data-ms="mastered">已掌握</button></div>`;
  el.querySelectorAll('[data-ms]').forEach(b => b.addEventListener('click', () => setNodeState(p.id, b.getAttribute('data-ms'))));
}
function openLightbox(fname, capHtml) {
  const m = document.getElementById('lightbox-modal');
  document.getElementById('lightbox-cap').innerHTML = capHtml || '原版配图';
  document.getElementById('lightbox-body').innerHTML = MEDIA_SVGS[fname] || '';
  m.hidden = false; document.body.style.overflow = 'hidden';
}
function closeLightbox() { document.getElementById('lightbox-modal').hidden = true; document.body.style.overflow = ''; }

function renderDetailMain() {
  const p = PMAP[STATE.detailId], dom = DOMAINS[p.d];
  document.getElementById('back-prev-point-btn').hidden = STATE.history.length === 0;
  const crumbEl = document.getElementById('detail-breadcrumb');
  const crumbs = [`<button class="crumb-btn" data-crumb-home="1">${dom.name}</button>`];
  STATE.history.slice(-2).forEach(hid => crumbs.push(`<span>›</span><button class="crumb-btn" data-crumb-id="${hid}">${PMAP[hid].t.slice(0,8)}</button>`));
  crumbs.push(`<span>›</span><strong style="color:var(--title)">${p.t}</strong>`);
  crumbEl.innerHTML = crumbs.join('');
  crumbEl.querySelector('[data-crumb-home]')?.addEventListener('click', () => goHome('atlas'));
  crumbEl.querySelectorAll('[data-crumb-id]').forEach(b => b.addEventListener('click', () => {
    const tid = b.getAttribute('data-crumb-id'), pos = STATE.history.indexOf(tid);
    if (pos >= 0) STATE.history = STATE.history.slice(0, pos);
    openDetail(tid, { fromHistory: true });
  }));

  const main = document.getElementById('detail-main');
  const prevP = POINTS[p._idx - 1], nextP = POINTS[p._idx + 1];

  const labHTML = p.lab ? `<article class="cpa-card" id="sec-cpa-lab">
    <span class="cpa-step" style="background:var(--m2-soft);color:var(--m2)">🧪 互动实验台 · 拖一拖就懂本质</span>
    <h2>${LAB_META[p.lab].title.replace(/^[^\s]+\s/, '')}</h2>
    <div class="lab-mission">🎯 3 秒探索任务：${LAB_META[p.lab].mission}</div>
    <div class="lab-wrap" id="lab-mount"></div>
  </article>` : '';

  const figsHTML = p.md.length ? `<div class="fig-grid ${p.md.length > 1 ? 'multi' : ''}">
    ${p.md.map((m, i) => `<figure class="orig-fig">
      <div class="orig-fig-box" tabindex="0" role="button" data-zoom="${m.f}" data-zidx="${i}" aria-label="放大查看：${m.a.replace(/"/g, '&quot;')}">${MEDIA_SVGS[m.f] || ''}</div>
      <figcaption>${m.c}</figcaption>
    </figure>`).join('')}
  </div>` : '';

  const extraCount = Math.max(0, p.ex.length - 2);
  const exHTML = p.ex.map((ex, i) => `<div class="ex-card ${i >= 2 ? 'extra-ex' : ''}" ${i >= 2 ? 'hidden' : ''}>
    <div class="ex-top"><strong style="color:var(--title)">例 ${i+1}${i<2?' · 核心母题':''}</strong>${ex.sc?`<span class="ex-scene">${ex.sc}</span>`:''}${(ex.tg||[]).map(t=>`<span class="meta-chip">${t}</span>`).join('')}</div>
    ${ex.cx?`<p class="muted-sm">${ex.cx}</p>`:''}
    <p style="margin:0;font-weight:600;color:var(--title)">${ex.q}</p>
    <details class="ex-details"><summary>▸ 先自己列式/画图想一想，再点开看思路与答案</summary><div class="ex-sol"><div><strong>思路：</strong>${ex.so}</div><div class="ex-ans">答案：${ex.an}</div></div></details>
  </div>`).join('');

  main.innerHTML = `
    <article class="cpa-card" id="sec-cpa-1">
      <span class="cpa-step" style="background:${dom.soft};color:${dom.color}">① 核心直觉 · ${dom.name} · ${p.tn}</span>
      <h1 style="font-size:clamp(22px,4vw,30px);margin-bottom:8px">${p.t}</h1>
      <div class="insp-meta">
        <span class="meta-chip">${p.tb}</span>
        <span class="meta-chip">🖼️ ${p.md.length} 张原版配图</span>
        ${p.lit.map(l => `<span class="meta-chip teacher-only">素养：${l}</span>`).join('')}
      </div>
      <div class="plain-box"><p><strong>核心摘要：</strong>${p.s}</p></div>
      ${p.it ? `<p class="muted-sm" style="margin-bottom:0"><strong>💡 直观画面：</strong>${p.it}</p>` : ''}
      <div id="mobile-state-wrap"></div>
    </article>

    ${labHTML}

    <article class="cpa-card" id="sec-cpa-2">
      <span class="cpa-step" style="background:var(--m1-soft);color:var(--m1)">② 原理、原版图解与解题通法</span>
      <h2>概念、图解与推导</h2>
      ${figsHTML}
      ${renderBlocks(p.ep)}
      ${(p.ws.length || p.we) ? `<div style="background:var(--surface-2);border:1px solid var(--line);border-radius:12px;padding:14px 16px;margin-top:12px">
        <div style="font-size:13.5px;font-weight:800;color:var(--primary);margin-bottom:8px">🔍 为什么是这样（一步步推出来）</div>
        ${renderOrderedSteps(p.ws)}
        ${p.we ? `<p style="margin:8px 0 0;padding-top:8px;border-top:1px dashed var(--line)">${p.we}</p>` : ''}
      </div>` : ''}
      ${p.mt.length ? `<div class="method-box"><strong style="color:var(--m2);font-size:14px;display:block;margin-bottom:6px">🛠️ 可复用解题通法</strong>${renderOrderedSteps(p.mt)}</div>` : ''}
      ${p.inf.length ? `<div class="teacher-only" style="margin-top:14px"><div class="sub-div">常用推论与二级结论</div>${renderBlocks(p.inf)}</div>` : ''}
    </article>

    <article class="cpa-card" id="sec-cpa-3">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px">
        <div><span class="cpa-step" style="background:var(--m2-soft);color:var(--m2);margin-bottom:6px">③ 典型考法 · 先思后看</span><h2>${p.ex.length} 道精编例题</h2></div>
        <button class="btn-secondary" id="toggle-all-ex" style="min-height:38px">展开全部解答</button>
      </div>
      ${p.sc.length ? `<div class="teacher-only" style="margin-bottom:14px;padding:12px 14px;background:var(--surface-2);border-radius:10px;font-size:14px"><strong style="display:block;margin-bottom:6px;color:var(--title)">常见考查场景</strong>${renderBlocks(p.sc)}</div>` : ''}
      ${exHTML}
      ${extraCount ? `<button class="more-ex-btn" id="show-more-ex">＋ 展开其余 ${extraCount} 道变式例题</button>` : ''}
    </article>

    <article class="cpa-card" id="sec-cpa-4">
      <span class="cpa-step" style="background:var(--warn-soft);color:var(--warn-text)">④ 易错避坑与知识关联</span>
      <h2>常见易错点（${p.pf.length} 条）</h2>
      ${p.pf.map(pf => `<div class="pf-card"><div class="pf-row"><span class="pf-badge pf-w">常犯错</span>${pf.w}</div><div class="pf-row"><span class="pf-badge pf-y">为什么</span>${pf.y}</div><div class="pf-row"><span class="pf-badge pf-r">正解</span>${pf.r}</div></div>`).join('')}
      ${p.ca.length ? `<div class="teacher-only" style="margin-top:14px"><div class="sub-div">解题注意点</div>${renderBlocks(p.ca)}</div>` : ''}
      ${p.tbn ? `<div class="teacher-only sec-divider"><h3 class="sec-h3">👩‍🏫 教材定位说明（${p.tb}）</h3><p class="muted-sm">${p.tbn}</p></div>` : ''}
      <div class="sec-divider">
        <h3 class="sec-h3">🧭 关联知识点</h3>
        ${p.rl.map(r => {
          const target = PMAP[r.id];
          const color = r.k==='前置'?'var(--warn-text)':r.k==='后续'?'var(--ok-text)':'var(--primary)';
          const bg = r.k==='前置'?'var(--warn-soft)':r.k==='后续'?'var(--ok-soft)':'var(--primary-soft)';
          return `<div style="padding:8px 0;border-bottom:1px solid var(--line);font-size:14px"><span style="display:inline-block;font-size:11.5px;font-weight:700;padding:1px 7px;border-radius:5px;background:${bg};color:${color};margin-right:6px">${r.k}</span>${target?`<button class="chain-chip" style="min-height:28px;padding:2px 10px" data-open="${target.id}">${target.t}</button>`:`<strong>${r.id.replace(/^ext:/,'')}（衔接延伸）</strong>`}<div class="muted-xs" style="margin-top:3px">${r.n}</div></div>`;
        }).join('')}
      </div>
    </article>

    <div class="pager">
      ${prevP?`<button data-open="${prevP.id}"><small>← 上一篇</small><strong>${prevP.t}</strong></button>`:'<div></div>'}
      ${nextP?`<button class="p-next" data-open="${nextP.id}"><small>下一篇 →</small><strong>${nextP.t}</strong></button>`:'<div></div>'}
    </div>`;

  renderMobileStateBar();
  main.querySelectorAll('[data-zoom]').forEach(el => {
    const openZ = () => openLightbox(el.getAttribute('data-zoom'), p.md[+el.getAttribute('data-zidx')]?.c);
    el.addEventListener('click', openZ);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openZ(); } });
  });
  const moreBtn = main.querySelector('#show-more-ex');
  if (moreBtn) moreBtn.addEventListener('click', () => { main.querySelectorAll('.extra-ex').forEach(el => el.hidden = false); moreBtn.remove(); });
  const tBtn = main.querySelector('#toggle-all-ex');
  tBtn.addEventListener('click', () => {
    main.querySelectorAll('.extra-ex').forEach(el => el.hidden = false);
    main.querySelector('#show-more-ex')?.remove();
    const ds = Array.from(main.querySelectorAll('.ex-details'));
    const op = ds.some(d => !d.open); ds.forEach(d => d.open = op);
    tBtn.textContent = op ? '收起全部解答' : '展开全部解答';
  });
  main.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openDetail(b.getAttribute('data-open'))));
  if (p.lab) mountLab(p.lab);
}

function renderDetailSide() {
  const side = document.getElementById('detail-side'), p = PMAP[STATE.detailId], st = STATE.progress[p.id] || '';
  const pres = p.pr.map(id => PMAP[id]).filter(Boolean), downs = (DOWNSTREAM[p.id] || []).map(id => PMAP[id]).filter(Boolean);
  side.innerHTML = `
    <div class="side-card"><div class="side-h">学习进度三态</div><div class="state-seg" style="margin:0"><button class="${st===''?'on-none':''}" data-ds="">未学</button><button class="${st==='review'?'on-review':''}" data-ds="review">需复习</button><button class="${st==='mastered'?'on-mastered':''}" data-ds="mastered">已掌握</button></div></div>
    <div class="side-card"><div class="side-h">本页目录</div><ul class="dtoc-list">
      <li><a href="#sec-cpa-1" class="active" data-djump="sec-cpa-1">① 核心直觉</a></li>
      ${p.lab?'<li><a href="#sec-cpa-lab" data-djump="sec-cpa-lab">🧪 互动实验台</a></li>':''}
      <li><a href="#sec-cpa-2" data-djump="sec-cpa-2">② 原理与解题通法</a></li>
      <li><a href="#sec-cpa-3" data-djump="sec-cpa-3">③ 典型例题</a></li>
      <li><a href="#sec-cpa-4" data-djump="sec-cpa-4">④ 易错与延伸</a></li>
    </ul></div>
    <div class="side-card"><div class="side-h">局部知识图谱（1 跳）</div>
      <div style="font-size:12px;color:var(--warn-text);font-weight:700;margin-bottom:6px">↑ 前置基础</div>
      <div class="chain-list" style="margin-bottom:10px">${pres.length?pres.map(x=>`<button class="chain-chip" data-open="${x.id}">${x.t.slice(0,10)}</button>`).join(''):'<span class="muted-xs">无站内前置</span>'}</div>
      <div style="font-size:12px;color:var(--ok-text);font-weight:700;margin-bottom:6px">↓ 后续延伸</div>
      <div class="chain-list">${downs.length?downs.slice(0,5).map(x=>`<button class="chain-chip" data-open="${x.id}">${x.t.slice(0,10)}</button>`).join(''):'<span class="muted-xs">衔接高中数学</span>'}</div>
    </div>`;
  side.querySelectorAll('[data-ds]').forEach(b => b.addEventListener('click', () => setNodeState(p.id, b.getAttribute('data-ds'))));
  side.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openDetail(b.getAttribute('data-open'))));
  side.querySelectorAll('[data-djump]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); jumpToSection(a.getAttribute('data-djump')); }));
}

/* ============ 12 JUNIOR HIGH INTERACTIVE VIRTUAL MANIPULATIVES ============ */
function svgHelper(id) {
  const svg = document.getElementById(id), ns = 'http://www.w3.org/2000/svg';
  svg.innerHTML = '';
  return (t, a, par = svg) => { const e = document.createElementNS(ns, t); for (const [k,v] of Object.entries(a)) e.setAttribute(k, v); par.appendChild(e); return e; };
}
function drawAxes(add, ox, oy, sx, sy, w = 640, h = 230) {
  for (let x = ox % sx; x < w; x += sx) add('line', { x1: x, y1: 12, x2: x, y2: h - 12, stroke: 'var(--line)', 'stroke-width': 1 });
  for (let y = oy % sy; y < h; y += sy) add('line', { x1: 16, y1: y, x2: w - 16, y2: y, stroke: 'var(--line)', 'stroke-width': 1 });
  add('line', { x1: 16, y1: oy, x2: w - 16, y2: oy, stroke: 'var(--title)', 'stroke-width': 1.8 });
  add('line', { x1: ox, y1: 12, x2: ox, y2: h - 12, stroke: 'var(--title)', 'stroke-width': 1.8 });
  add('text', { x: w - 24, y: oy - 6, fill: 'var(--title)', 'font-size': 12, 'font-weight': 700 }).textContent = 'x';
  add('text', { x: ox + 8, y: 22, fill: 'var(--title)', 'font-size': 12, 'font-weight': 700 }).textContent = 'y';
  add('text', { x: ox - 12, y: oy + 14, fill: 'var(--text-faint)', 'font-size': 11 }).textContent = 'O';
}

function mountLab(kind) {
  const m = document.getElementById('lab-mount'); if (!m) return;
  if (kind === 'numline') {
    m.innerHTML = `<div class="lab-controls two">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>点 a 的位置</span><span id="l-nla">${STATE.nlA}</span></div><input type="range" id="r-nla" min="-7" max="7" value="${STATE.nlA}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>点 b 的位置</span><span id="l-nlb">${STATE.nlB}</span></div><input type="range" id="r-nlb" min="-7" max="7" value="${STATE.nlB}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 160" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelector('#r-nla').addEventListener('input', e => { STATE.nlA = +e.target.value; drawNumline(); });
    m.querySelector('#r-nlb').addEventListener('input', e => { STATE.nlB = +e.target.value; drawNumline(); });
    drawNumline();
  } else if (kind === 'inequality') {
    m.innerHTML = `<div class="lab-controls two">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>不等式 ① 边界 a</span><span id="l-iqa">${STATE.iqOp1} ${STATE.iqA}</span></div>
        <input type="range" id="r-iqa" min="-5" max="5" value="${STATE.iqA}">
        <div class="k-btns" style="margin-top:6px">${['>','>=','<','<='].map(op=>`<button class="k-btn ${STATE.iqOp1===op?'active':''}" data-op1="${op}">x ${op.replace('>=','≥').replace('<=','≤')} a</button>`).join('')}</div></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>不等式 ② 边界 b</span><span id="l-iqb">${STATE.iqOp2} ${STATE.iqB}</span></div>
        <input type="range" id="r-iqb" min="-5" max="5" value="${STATE.iqB}">
        <div class="k-btns" style="margin-top:6px">${['>','>=','<','<='].map(op=>`<button class="k-btn ${STATE.iqOp2===op?'active':''}" data-op2="${op}">x ${op.replace('>=','≥').replace('<=','≤')} b</button>`).join('')}</div></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 150" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelector('#r-iqa').addEventListener('input', e => { STATE.iqA = +e.target.value; drawInequality(); });
    m.querySelector('#r-iqb').addEventListener('input', e => { STATE.iqB = +e.target.value; drawInequality(); });
    m.querySelectorAll('[data-op1]').forEach(b => b.addEventListener('click', () => { STATE.iqOp1 = b.getAttribute('data-op1'); m.querySelectorAll('[data-op1]').forEach(x=>x.classList.toggle('active', x===b)); drawInequality(); }));
    m.querySelectorAll('[data-op2]').forEach(b => b.addEventListener('click', () => { STATE.iqOp2 = b.getAttribute('data-op2'); m.querySelectorAll('[data-op2]').forEach(x=>x.classList.toggle('active', x===b)); drawInequality(); }));
    drawInequality();
  } else if (kind === 'linear') {
    m.innerHTML = `<div class="lab-controls two">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>斜率 k（倾斜方向与陡度）</span><span id="l-lk">${STATE.linK}</span></div><input type="range" id="r-lk" min="-3" max="3" step="0.5" value="${STATE.linK}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>截距 b（与 y 轴交点）</span><span id="l-lb">${STATE.linB}</span></div><input type="range" id="r-lb" min="-4" max="4" step="0.5" value="${STATE.linB}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 230" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelector('#r-lk').addEventListener('input', e => { STATE.linK = +e.target.value; drawLinear(); });
    m.querySelector('#r-lb').addEventListener('input', e => { STATE.linB = +e.target.value; drawLinear(); });
    drawLinear();
  } else if (kind === 'inverse') {
    m.innerHTML = `<div class="lab-controls two">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>比例系数 k</span><span id="l-ik">${STATE.invK}</span></div>
        <div class="k-btns">${[-8,-4,4,6,8].map(k=>`<button class="k-btn ${STATE.invK===k?'active':''}" data-ik="${k}">k = ${k}</button>`).join('')}</div></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>动点 P 横坐标 x</span><span id="l-ix">${STATE.invX}</span></div><input type="range" id="r-ix" min="1" max="5" step="0.25" value="${STATE.invX}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 230" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelectorAll('[data-ik]').forEach(b => b.addEventListener('click', () => { STATE.invK = +b.getAttribute('data-ik'); m.querySelectorAll('[data-ik]').forEach(x=>x.classList.toggle('active', x===b)); drawInverse(); }));
    m.querySelector('#r-ix').addEventListener('input', e => { STATE.invX = +e.target.value; drawInverse(); });
    drawInverse();
  } else if (kind === 'quadratic') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>开口系数 a</span><span id="l-qa">${STATE.qA}</span></div><input type="range" id="r-qa" min="-2" max="2" step="0.5" value="${STATE.qA}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>对称轴 x = h</span><span id="l-qh">${STATE.qH}</span></div><input type="range" id="r-qh" min="-3" max="3" step="0.5" value="${STATE.qH}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>顶点纵坐标 k</span><span id="l-qk">${STATE.qK}</span></div><input type="range" id="r-qk" min="-3" max="3" step="0.5" value="${STATE.qK}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 230" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelector('#r-qa').addEventListener('input', e => { STATE.qA = +e.target.value || 0.5; drawQuadratic(); });
    m.querySelector('#r-qh').addEventListener('input', e => { STATE.qH = +e.target.value; drawQuadratic(); });
    m.querySelector('#r-qk').addEventListener('input', e => { STATE.qK = +e.target.value; drawQuadratic(); });
    drawQuadratic();
  } else if (kind === 'discriminant') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>二次项系数 a</span><span id="l-da">${STATE.dA}</span></div><input type="range" id="r-da" min="1" max="3" value="${STATE.dA}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>一次项系数 b</span><span id="l-db">${STATE.dB}</span></div><input type="range" id="r-db" min="-6" max="6" value="${STATE.dB}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>常数项 c</span><span id="l-dc">${STATE.dC}</span></div><input type="range" id="r-dc" min="-4" max="6" value="${STATE.dC}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 220" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelector('#r-da').addEventListener('input', e => { STATE.dA = +e.target.value; drawDiscriminant(); });
    m.querySelector('#r-db').addEventListener('input', e => { STATE.dB = +e.target.value; drawDiscriminant(); });
    m.querySelector('#r-dc').addEventListener('input', e => { STATE.dC = +e.target.value; drawDiscriminant(); });
    drawDiscriminant();
  } else if (kind === 'parallel') {
    m.innerHTML = `<div class="lab-controls two">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>旋转截线倾角</span><span id="l-pa">${STATE.parAng}°</span></div><input type="range" id="r-pa" min="30" max="150" value="${STATE.parAng}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>快捷角度</span><span>垂直 / 经典角</span></div>
        <div class="k-btns">${[45,60,90,120,135].map(a=>`<button class="k-btn" data-pa="${a}">${a}°</button>`).join('')}</div></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 200" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    const r = m.querySelector('#r-pa');
    r.addEventListener('input', () => { STATE.parAng = +r.value; drawParallel(); });
    m.querySelectorAll('[data-pa]').forEach(b => b.addEventListener('click', () => { STATE.parAng = +b.getAttribute('data-pa'); r.value = STATE.parAng; drawParallel(); }));
    drawParallel();
  } else if (kind === 'pythagoras') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>直角边 a</span><span id="l-pya">${STATE.pyA}</span></div><input type="range" id="r-pya" min="2" max="12" value="${STATE.pyA}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>直角边 b</span><span id="l-pyb">${STATE.pyB}</span></div><input type="range" id="r-pyb" min="2" max="12" value="${STATE.pyB}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>经典勾股数组</span><span>一键切换</span></div>
        <div class="k-btns"><button class="k-btn" data-py="3,4">3-4-5</button><button class="k-btn" data-py="5,12">5-12-13</button><button class="k-btn" data-py="6,8">6-8-10</button></div></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 220" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    const ra = m.querySelector('#r-pya'), rb = m.querySelector('#r-pyb');
    ra.addEventListener('input', () => { STATE.pyA = +ra.value; drawPythagoras(); });
    rb.addEventListener('input', () => { STATE.pyB = +rb.value; drawPythagoras(); });
    m.querySelectorAll('[data-py]').forEach(b => b.addEventListener('click', () => { const [a,bv] = b.getAttribute('data-py').split(',').map(Number); STATE.pyA = a; STATE.pyB = bv; ra.value = a; rb.value = bv; drawPythagoras(); }));
    drawPythagoras();
  } else if (kind === 'circleangle') {
    m.innerHTML = `<div class="lab-controls two">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>圆心角 ∠AOB</span><span id="l-cac">${STATE.caCenter}°</span></div><input type="range" id="r-cac" min="40" max="180" step="2" value="${STATE.caCenter}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>拖动圆周动点 P</span><span id="l-cap">${STATE.caP}°</span></div><input type="range" id="r-cap" min="195" max="345" value="${STATE.caP}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 220" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelector('#r-cac').addEventListener('input', e => { STATE.caCenter = +e.target.value; drawCircleAngle(); });
    m.querySelector('#r-cap').addEventListener('input', e => { STATE.caP = +e.target.value; drawCircleAngle(); });
    drawCircleAngle();
  } else if (kind === 'similar') {
    m.innerHTML = `<div class="lab-controls two">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>相似比（位似比）k</span><span id="l-sk">${STATE.simK.toFixed(1)}</span></div><input type="range" id="r-sk" min="0.5" max="2.0" step="0.1" value="${STATE.simK}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>快捷比例</span><span>面积比 = k²</span></div>
        <div class="k-btns">${[0.5,1.0,1.5,2.0].map(k=>`<button class="k-btn" data-sk="${k}">k=${k}</button>`).join('')}</div></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 205" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    const r = m.querySelector('#r-sk');
    r.addEventListener('input', () => { STATE.simK = +r.value; drawSimilar(); });
    m.querySelectorAll('[data-sk]').forEach(b => b.addEventListener('click', () => { STATE.simK = +b.getAttribute('data-sk'); r.value = STATE.simK; drawSimilar(); }));
    drawSimilar();
  } else if (kind === 'trig') {
    m.innerHTML = `<div class="lab-controls two">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>锐角 α</span><span id="l-td">${STATE.trigDeg}°</span></div><input type="range" id="r-td" min="15" max="75" value="${STATE.trigDeg}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>特殊角快捷切换</span><span>必背三角函数值</span></div>
        <div class="k-btns">${[30,45,60].map(a=>`<button class="k-btn ${STATE.trigDeg===a?'active':''}" data-td="${a}">${a}°</button>`).join('')}</div></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 210" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    const r = m.querySelector('#r-td');
    r.addEventListener('input', () => { STATE.trigDeg = +r.value; drawTrig(); });
    m.querySelectorAll('[data-td]').forEach(b => b.addEventListener('click', () => { STATE.trigDeg = +b.getAttribute('data-td'); r.value = STATE.trigDeg; drawTrig(); }));
    drawTrig();
  } else if (kind === 'stats') {
    m.innerHTML = `<div class="lab-controls five">
      ${[0,1,2,3,4].map(i=>`<div class="ctrl-box"><div class="ctrl-lbl"><span>x${i+1}</span><span id="l-sv-${i}">${STATE.stVals[i]}</span></div><input type="range" data-svi="${i}" min="1" max="20" value="${STATE.stVals[i]}"></div>`).join('')}
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 190" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelectorAll('[data-svi]').forEach(r => r.addEventListener('input', e => { STATE.stVals[+r.getAttribute('data-svi')] = +e.target.value; drawStats(); }));
    drawStats();
  }
}

function drawNumline() {
  const a = STATE.nlA, b = STATE.nlB;
  document.getElementById('l-nla').textContent = a; document.getElementById('l-nlb').textContent = b;
  const add = svgHelper('lab-svg'), ox = 320, sc = 36, y = 92;
  add('line', { x1: 36, y1: y, x2: 604, y2: y, stroke: 'var(--title)', 'stroke-width': 2.5 });
  for (let i = -7; i <= 7; i++) {
    const x = ox + i * sc;
    add('line', { x1: x, y1: y - 6, x2: x, y2: y + 6, stroke: 'var(--text-sub)', 'stroke-width': i===0?2.5:1.2 });
    add('text', { x, y: y + 22, 'text-anchor': 'middle', fill: i===0?'var(--title)':'var(--text-faint)', 'font-size': 11.5, 'font-weight': i===0?800:600 }).textContent = i;
  }
  const xa = ox + a * sc, xb = ox + b * sc, xna = ox - a * sc;
  // Distance arc |a - b|
  add('path', { d: `M${xa},${y-10} Q${(xa+xb)/2},${y-52} ${xb},${y-10}`, fill: 'none', stroke: 'var(--m2)', 'stroke-width': 2.5, 'stroke-dasharray': '5 3' });
  add('text', { x: (xa+xb)/2, y: y - 42, 'text-anchor': 'middle', fill: 'var(--m2)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `|a - b| = ${Math.abs(a-b)}`;
  add('circle', { cx: xna, cy: y, r: 6, fill: 'none', stroke: 'var(--m3)', 'stroke-width': 2, 'stroke-dasharray': '2 2' });
  add('text', { x: xna, y: y + 38, 'text-anchor': 'middle', fill: 'var(--m3)', 'font-size': 11, 'font-weight': 700 }).textContent = `-a=${-a}`;
  add('circle', { cx: xa, cy: y, r: 8, fill: 'var(--m1)' });
  add('text', { x: xa, y: y - 14, 'text-anchor': 'middle', fill: 'var(--m1)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `a=${a}`;
  add('circle', { cx: xb, cy: y, r: 8, fill: 'var(--warn)' });
  add('text', { x: xb, y: y - 14, 'text-anchor': 'middle', fill: 'var(--warn)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `b=${b}`;
  document.getElementById('lab-out').innerHTML = `|a| = <strong>${Math.abs(a)}</strong>，相反数 -a = <strong>${-a}</strong>，两点距离 |a - b| = <strong>${Math.abs(a-b)}</strong>，和 a + b = <strong>${a+b}</strong>。`;
}

function drawInequality() {
  const a = STATE.iqA, b = STATE.iqB, op1 = STATE.iqOp1, op2 = STATE.iqOp2;
  document.getElementById('l-iqa').textContent = `x ${op1.replace('>=','≥').replace('<=','≤')} ${a}`;
  document.getElementById('l-iqb').textContent = `x ${op2.replace('>=','≥').replace('<=','≤')} ${b}`;
  const add = svgHelper('lab-svg'), ox = 320, sc = 46, y = 96;
  add('line', { x1: 30, y1: y, x2: 610, y2: y, stroke: 'var(--title)', 'stroke-width': 2.2 });
  for (let i = -6; i <= 6; i++) {
    const x = ox + i * sc;
    add('line', { x1: x, y1: y - 5, x2: x, y2: y + 5, stroke: 'var(--text-sub)' });
    add('text', { x, y: y + 20, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 11 }).textContent = i;
  }
  const drawRay = (val, op, ry, clr) => {
    const x = ox + val * sc, right = op.startsWith('>'), closed = op.endsWith('=');
    add('line', { x1: x, y1: ry, x2: right ? 605 : 35, y2: ry, stroke: clr, 'stroke-width': 3.5 });
    add('line', { x1: x, y1: ry, x2: x, y2: y, stroke: clr, 'stroke-width': 1.5, 'stroke-dasharray': '3 2' });
    add('circle', { cx: x, cy: y, r: 6, fill: closed ? clr : 'var(--surface)', stroke: clr, 'stroke-width': 2.5 });
  };
  drawRay(a, op1, 56, 'var(--m1)');
  drawRay(b, op2, 34, 'var(--m2)');
  // Intersection check
  const sat = (x, v, op) => op==='>'?x>v:op==='>='?x>=v:op==='<'?x<v:x<=v;
  let xs = [];
  for (let x = -6.2; x <= 6.2; x += 0.1) if (sat(x, a, op1) && sat(x, b, op2)) xs.push(x);
  if (xs.length) {
    const x1 = Math.max(35, ox + xs[0] * sc), x2 = Math.min(605, ox + xs[xs.length-1] * sc);
    add('rect', { x: x1, y: y - 34, width: Math.max(4, x2 - x1), height: 34, fill: 'var(--ok)', opacity: 0.2 });
  }
  let lo = -Infinity, loEq = false, hi = Infinity, hiEq = false;
  [[a,op1],[b,op2]].forEach(([v,op]) => {
    if (op.startsWith('>')) { if (v > lo || (v === lo && !op.endsWith('='))) { lo = v; loEq = op.endsWith('='); } }
    else { if (v < hi || (v === hi && !op.endsWith('='))) { hi = v; hiEq = op.endsWith('='); } }
  });
  let ans = '';
  if (lo > hi || (lo === hi && !(loEq && hiEq))) ans = '无解（大大小小无解，两条射线没有公共区间）';
  else if (lo === hi) ans = `唯一解 x = ${lo}`;
  else if (lo === -Infinity) ans = `x ${hiEq?'≤':'<'} ${hi}（同小取小）`;
  else if (hi === Infinity) ans = `x ${loEq?'≥':'>'} ${lo}（同大取大）`;
  else ans = `${lo} ${loEq?'≤':'<'} x ${hiEq?'≤':'<'} ${hi}（大小小大中间找）`;
  document.getElementById('lab-out').innerHTML = `不等式组解集：<strong>${ans}</strong>（实心点表示含等号，空心圆表示不含等号）。`;
}

function drawLinear() {
  const k = STATE.linK, b = STATE.linB;
  document.getElementById('l-lk').textContent = k; document.getElementById('l-lb').textContent = b;
  const add = svgHelper('lab-svg'), ox = 320, oy = 115, sc = 24;
  drawAxes(add, ox, oy, sc, sc);
  const x1 = -12, y1 = k * x1 + b, x2 = 12, y2 = k * x2 + b;
  add('line', { x1: ox + x1*sc, y1: oy - y1*sc, x2: ox + x2*sc, y2: oy - y2*sc, stroke: 'var(--m1)', 'stroke-width': 3 });
  add('circle', { cx: ox, cy: oy - b*sc, r: 5.5, fill: 'var(--err)' });
  if (k !== 0) add('circle', { cx: ox + (-b/k)*sc, cy: oy, r: 5.5, fill: 'var(--m2)' });
  const trend = k > 0 ? 'y 随 x 增大而增大（递增）' : k < 0 ? 'y 随 x 增大而减小（递减）' : '水平常函数（k=0）';
  const xInt = k !== 0 ? `(${(-b/k).toFixed(2)}, 0)` : '无（平行于 x 轴）';
  document.getElementById('lab-out').innerHTML = `解析式：<strong>y = ${k}x ${b>=0?'+ '+b:'- '+Math.abs(b)}</strong> ｜ 与 y 轴交点 (0, ${b})，与 x 轴交点 ${xInt} ｜ ${trend}。`;
}

function drawInverse() {
  const k = STATE.invK, px = STATE.invX, py = k / px;
  document.getElementById('l-ik').textContent = k; document.getElementById('l-ix').textContent = px.toFixed(2);
  const add = svgHelper('lab-svg'), ox = 320, oy = 115, sc = 22;
  drawAxes(add, ox, oy, sc, sc);
  [-1, 1].forEach(sign => {
    let d = '';
    for (let t = 0.35; t <= 11; t += 0.15) {
      const x = sign * t, y = k / x;
      const sx = ox + x * sc, sy = oy - y * sc;
      if (sy > 8 && sy < 222) d += (d ? ' L' : 'M') + sx.toFixed(1) + ',' + sy.toFixed(1);
    }
    if (d) add('path', { d, fill: 'none', stroke: 'var(--m1)', 'stroke-width': 2.6 });
  });
  const rx = ox + px * sc, ry = oy - py * sc;
  add('rect', { x: Math.min(ox, rx), y: Math.min(oy, ry), width: Math.abs(rx - ox), height: Math.abs(ry - oy), fill: 'var(--m2-soft)', stroke: 'var(--m2)', 'stroke-width': 2 });
  add('circle', { cx: rx, cy: ry, r: 6, fill: 'var(--err)' });
  add('text', { x: rx + 8, y: ry - 6, fill: 'var(--title)', 'font-size': 12, 'font-weight': 800 }).textContent = `P(${px.toFixed(1)}, ${py.toFixed(2)})`;
  document.getElementById('lab-out').innerHTML = `反比例函数 y = ${k}/x：矩形面积 S = |x·y| = <strong>|k| = ${Math.abs(k)}</strong>（无论点 P 怎么动都恒定！），直角三角形面积 = <strong>${(Math.abs(k)/2).toFixed(1)}</strong>。`;
}

function drawQuadratic() {
  const a = STATE.qA, h = STATE.qH, k = STATE.qK;
  document.getElementById('l-qa').textContent = a; document.getElementById('l-qh').textContent = h; document.getElementById('l-qk').textContent = k;
  const add = svgHelper('lab-svg'), ox = 320, oy = 120, sc = 24;
  drawAxes(add, ox, oy, sc, sc);
  add('line', { x1: ox + h*sc, y1: 12, x2: ox + h*sc, y2: 218, stroke: 'var(--warn)', 'stroke-dasharray': '5 4', 'stroke-width': 1.8 });
  let d = '';
  for (let x = -11; x <= 11; x += 0.12) {
    const y = a * (x - h) * (x - h) + k, sx = ox + x * sc, sy = oy - y * sc;
    if (sy >= 6 && sy <= 224) d += (d ? ' L' : 'M') + sx.toFixed(1) + ',' + sy.toFixed(1);
  }
  if (d) add('path', { d, fill: 'none', stroke: 'var(--m1)', 'stroke-width': 2.8 });
  add('circle', { cx: ox + h*sc, cy: oy - k*sc, r: 6, fill: 'var(--err)' });
  const ext = a > 0 ? `开口向上，最小值 y = ${k}` : `开口向下，最大值 y = ${k}`;
  document.getElementById('lab-out').innerHTML = `顶点式：<strong>y = ${a}(x ${h>=0?'- '+h:'+ '+Math.abs(h)})² ${k>=0?'+ '+k:'- '+Math.abs(k)}</strong> ｜ 顶点 (${h}, ${k})，对称轴 x = ${h} ｜ ${ext}。`;
}

function drawDiscriminant() {
  const a = STATE.dA, b = STATE.dB, c = STATE.dC, D = b*b - 4*a*c;
  document.getElementById('l-da').textContent = a; document.getElementById('l-db').textContent = b; document.getElementById('l-dc').textContent = c;
  const add = svgHelper('lab-svg'), ox = 320, oy = 135, sc = 26;
  drawAxes(add, ox, oy, sc, sc, 640, 220);
  let d = '';
  for (let x = -9; x <= 9; x += 0.1) {
    const y = a*x*x + b*x + c, sx = ox + x*sc, sy = oy - y*sc;
    if (sy >= 6 && sy <= 214) d += (d ? ' L' : 'M') + sx.toFixed(1) + ',' + sy.toFixed(1);
  }
  if (d) add('path', { d, fill: 'none', stroke: 'var(--m1)', 'stroke-width': 2.6 });
  let msg = '';
  if (D > 0) {
    const r1 = (-b - Math.sqrt(D)) / (2*a), r2 = (-b + Math.sqrt(D)) / (2*a);
    add('circle', { cx: ox + r1*sc, cy: oy, r: 6, fill: 'var(--ok)' });
    add('circle', { cx: ox + r2*sc, cy: oy, r: 6, fill: 'var(--ok)' });
    msg = `Δ = <strong>${D} > 0</strong> → 2 个不等实根：x₁ ≈ ${r1.toFixed(2)}，x₂ ≈ ${r2.toFixed(2)} ｜ 韦达：x₁+x₂ = ${(-b/a).toFixed(2)}，x₁·x₂ = ${(c/a).toFixed(2)}`;
  } else if (D === 0) {
    const r = -b / (2*a);
    add('circle', { cx: ox + r*sc, cy: oy, r: 6.5, fill: 'var(--warn)' });
    msg = `Δ = <strong>0</strong> → 2 个相等实根（与 x 轴相切）：x₁ = x₂ = ${r.toFixed(2)}`;
  } else {
    msg = `Δ = <strong>${D} < 0</strong> → 无实数根（抛物线完全在 x 轴上方，与 x 轴无交点）`;
  }
  document.getElementById('lab-out').innerHTML = `${a}x² ${b>=0?'+ '+b:'- '+Math.abs(b)}x ${c>=0?'+ '+c:'- '+Math.abs(c)} = 0 ｜ ${msg}。`;
}

function drawParallel() {
  const ang = STATE.parAng, sup = 180 - ang, rad = ang * Math.PI / 180;
  document.getElementById('l-pa').textContent = ang + '°';
  const add = svgHelper('lab-svg');
  const y1 = 68, y2 = 140;
  add('line', { x1: 70, y1: y1, x2: 570, y2: y1, stroke: 'var(--title)', 'stroke-width': 3 });
  add('line', { x1: 70, y1: y2, x2: 570, y2: y2, stroke: 'var(--title)', 'stroke-width': 3 });
  const cx = 320, cy = (y1+y2)/2, dx = 130 / Math.tan(rad);
  const xTop = cx + (cy - 18) / Math.tan(rad), xBot = cx - (186 - cy) / Math.tan(rad);
  add('line', { x1: xTop, y1: 18, x2: xBot, y2: 186, stroke: 'var(--m1)', 'stroke-width': 3 });
  const ix1 = cx + (cy - y1) / Math.tan(rad), ix2 = cx - (y2 - cy) / Math.tan(rad);
  add('circle', { cx: ix1, cy: y1, r: 4.5, fill: 'var(--err)' });
  add('circle', { cx: ix2, cy: y2, r: 4.5, fill: 'var(--err)' });
  add('text', { x: ix1 + 22, y: y1 - 10, fill: 'var(--m1)', 'font-size': 13, 'font-weight': 800 }).textContent = `∠1=${ang}°`;
  add('text', { x: ix2 + 22, y: y2 - 10, fill: 'var(--m1)', 'font-size': 13, 'font-weight': 800 }).textContent = `∠2=${ang}°`;
  add('text', { x: ix1 - 54, y: y1 + 18, fill: 'var(--m2)', 'font-size': 13, 'font-weight': 800 }).textContent = `∠3=${ang}°`;
  add('text', { x: ix1 + 22, y: y1 + 18, fill: 'var(--warn)', 'font-size': 13, 'font-weight': 800 }).textContent = `∠4=${sup}°`;
  document.getElementById('lab-out').innerHTML = `两直线平行：同位角 ∠1 = ∠2 = <strong>${ang}°</strong>，内错角 ∠3 = ∠2 = <strong>${ang}°</strong>，同旁内角 ∠4 + ∠2 = ${sup}° + ${ang}° = <strong>180°</strong>！`;
}

function drawPythagoras() {
  const a = STATE.pyA, b = STATE.pyB, c2 = a*a + b*b, c = Math.sqrt(c2);
  document.getElementById('l-pya').textContent = a; document.getElementById('l-pyb').textContent = b;
  const add = svgHelper('lab-svg');
  const sc = Math.min(11, 115 / Math.max(a, b)), A = a * sc, B = b * sc;
  const x0 = 260, y0 = 152;
  // Triangle
  add('polygon', { points: `${x0},${y0} ${x0+B},${y0} ${x0},${y0-A}`, fill: 'var(--surface-2)', stroke: 'var(--title)', 'stroke-width': 2.2 });
  // Square on a (left)
  add('rect', { x: x0 - A, y: y0 - A, width: A, height: A, fill: 'var(--m1-soft)', stroke: 'var(--m1)', 'stroke-width': 2 });
  add('text', { x: x0 - A/2, y: y0 - A/2 + 5, 'text-anchor': 'middle', fill: 'var(--m1)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `a²=${a*a}`;
  // Square on b (bottom)
  add('rect', { x: x0, y: y0, width: B, height: B/1.9, fill: 'var(--m2-soft)', stroke: 'var(--m2)', 'stroke-width': 2 });
  add('text', { x: x0 + B/2, y: y0 + B/3.8 + 4, 'text-anchor': 'middle', fill: 'var(--m2)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `b²=${b*b}`;
  // Square on c (hypotenuse, right side summary block)
  const cx = x0 + B + 36;
  add('rect', { x: cx, y: 46, width: 118, height: 118, rx: 10, fill: 'var(--m3-soft)', stroke: 'var(--m3)', 'stroke-width': 2.2 });
  add('text', { x: cx + 59, y: 98, 'text-anchor': 'middle', fill: 'var(--m3)', 'font-size': 15, 'font-weight': 800 }).textContent = `c² = ${c2}`;
  add('text', { x: cx + 59, y: 122, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 12.5, 'font-weight': 700 }).textContent = `c = ${Number.isInteger(c)?c:c.toFixed(2)}`;
  document.getElementById('lab-out').innerHTML = `勾股定理：a² + b² = ${a*a} + ${b*b} = <strong>${c2} = c²</strong> → 斜边 c = <strong>${Number.isInteger(c)?c:'√'+c2+' ≈ '+c.toFixed(2)}</strong>。`;
}

function drawCircleAngle() {
  const cen = STATE.caCenter, pDeg = STATE.caP;
  document.getElementById('l-cac').textContent = cen + '°'; document.getElementById('l-cap').textContent = pDeg + '°';
  const add = svgHelper('lab-svg'), cx = 320, cy = 112, R = 86;
  add('circle', { cx, cy, r: R, fill: 'var(--surface-2)', stroke: 'var(--line-strong)', 'stroke-width': 2 });
  const a1 = (90 - cen/2) * Math.PI/180, a2 = (90 + cen/2) * Math.PI/180, ap = pDeg * Math.PI/180;
  const ax = cx + R*Math.cos(a1), ay = cy + R*Math.sin(a1), bx = cx + R*Math.cos(a2), by = cy + R*Math.sin(a2);
  const px = cx + R*Math.cos(ap), py = cy + R*Math.sin(ap);
  add('path', { d: `M${cx},${cy} L${ax.toFixed(1)},${ay.toFixed(1)} M${cx},${cy} L${bx.toFixed(1)},${by.toFixed(1)}`, stroke: 'var(--warn)', 'stroke-width': 2.5 });
  add('path', { d: `M${px.toFixed(1)},${py.toFixed(1)} L${ax.toFixed(1)},${ay.toFixed(1)} M${px.toFixed(1)},${py.toFixed(1)} L${bx.toFixed(1)},${by.toFixed(1)}`, stroke: 'var(--m1)', 'stroke-width': 2.8 });
  add('circle', { cx, cy, r: 4.5, fill: 'var(--warn)' });
  add('circle', { cx: ax, cy: ay, r: 5, fill: 'var(--m2)' });
  add('circle', { cx: bx, cy: by, r: 5, fill: 'var(--m2)' });
  add('circle', { cx: px, cy: py, r: 6.5, fill: 'var(--m1)' });
  add('text', { x: cx + 10, y: cy + 4, fill: 'var(--warn)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `O (${cen}°)`;
  add('text', { x: px, y: py - 10, 'text-anchor': 'middle', fill: 'var(--m1)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `P (${(cen/2).toFixed(0)}°)`;
  document.getElementById('lab-out').innerHTML = `圆周角定理：同弧所对圆周角 ∠APB = <strong>${(cen/2).toFixed(1)}°</strong> = ½ × 圆心角 ∠AOB（${cen}°）${cen===180?' —— 直径所对圆周角恒为 90°！':''}`;
}

function drawSimilar() {
  const k = STATE.simK; document.getElementById('l-sk').textContent = k.toFixed(1);
  const add = svgHelper('lab-svg');
  // Original triangle (base 80, height 60)
  add('polygon', { points: '90,170 190,170 130,95', fill: 'var(--m1-soft)', stroke: 'var(--m1)', 'stroke-width': 2.4 });
  add('text', { x: 140, y: 192, 'text-anchor': 'middle', fill: 'var(--m1)', 'font-size': 12.5, 'font-weight': 800 }).textContent = '原△ABC（底=4, 高=3, 面积=6）';
  const bx = 290, bw = 100 * k, bh = 75 * k;
  add('polygon', { points: `${bx},170 ${bx+bw},170 ${bx+40*k},${170-bh}`, fill: 'var(--m2-soft)', stroke: 'var(--m2)', 'stroke-width': 2.4 });
  add('text', { x: bx + bw/2, y: 192, 'text-anchor': 'middle', fill: 'var(--m2)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `相似△A'B'C'（k=${k.toFixed(1)}）`;
  document.getElementById('lab-out').innerHTML = `相似比 k = <strong>${k.toFixed(1)}</strong> → 对应边比 = 周长比 = <strong>${k.toFixed(1)}</strong>，面积比 = k² = <strong>${(k*k).toFixed(2)}</strong>（面积 = ${(6*k*k).toFixed(2)}）！`;
}

function drawTrig() {
  const deg = STATE.trigDeg, rad = deg * Math.PI / 180;
  document.getElementById('l-td').textContent = deg + '°';
  const add = svgHelper('lab-svg'), x0 = 170, y0 = 176, hyp = 160;
  const adj = hyp * Math.cos(rad), opp = hyp * Math.sin(rad);
  add('polygon', { points: `${x0},${y0} ${x0+adj},${y0} ${x0+adj},${y0-opp}`, fill: 'var(--m1-soft)', stroke: 'var(--m1)', 'stroke-width': 2.5 });
  add('rect', { x: x0+adj-12, y: y0-12, width: 12, height: 12, fill: 'none', stroke: 'var(--title)', 'stroke-width': 1.5 });
  add('text', { x: x0 + adj/2, y: y0 + 18, 'text-anchor': 'middle', fill: 'var(--m2)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `邻边 cos=${Math.cos(rad).toFixed(3)}`;
  add('text', { x: x0 + adj + 10, y: y0 - opp/2, fill: 'var(--err)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `对边 sin=${Math.sin(rad).toFixed(3)}`;
  add('text', { x: x0 + adj/2 - 22, y: y0 - opp/2 - 8, fill: 'var(--m1)', 'font-size': 12.5, 'font-weight': 800 }).textContent = '斜边 = 1';
  const s = Math.sin(rad), c = Math.cos(rad), t = Math.tan(rad);
  document.getElementById('lab-out').innerHTML = `α = <strong>${deg}°</strong>：sin α = <strong>${s.toFixed(3)}</strong>，cos α = <strong>${c.toFixed(3)}</strong>，tan α = <strong>${t.toFixed(3)}</strong> ｜ sin²α + cos²α = <strong>${(s*s+c*c).toFixed(2)}</strong>。`;
}

function drawStats() {
  const vals = STATE.stVals, n = vals.length;
  vals.forEach((v,i) => document.getElementById('l-sv-'+i).textContent = v);
  const mean = vals.reduce((a,b)=>a+b,0) / n;
  const sorted = [...vals].sort((a,b)=>a-b), med = sorted[2];
  const variance = vals.reduce((acc, v) => acc + (v - mean) * (v - mean), 0) / n;
  const add = svgHelper('lab-svg'), yBase = 165, sc = 6.8;
  vals.forEach((v, i) => {
    const x = 86 + i * 100, h = v * sc;
    add('rect', { x, y: yBase - h, width: 54, height: h, rx: 6, fill: 'var(--m1)', opacity: 0.8 });
    add('text', { x: x + 27, y: yBase - h - 6, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 12.5, 'font-weight': 800 }).textContent = v;
  });
  const ym = yBase - mean * sc, ymed = yBase - med * sc;
  add('line', { x1: 50, y1: ym, x2: 575, y2: ym, stroke: 'var(--err)', 'stroke-width': 2.4, 'stroke-dasharray': '6 4' });
  add('text', { x: 580, y: ym + 4, fill: 'var(--err)', 'font-size': 11.5, 'font-weight': 800 }).textContent = '均 ' + mean.toFixed(1);
  add('line', { x1: 50, y1: ymed, x2: 575, y2: ymed, stroke: 'var(--m2)', 'stroke-width': 2, 'stroke-dasharray': '3 3' });
  document.getElementById('lab-out').innerHTML = `平均数 x̄ = <strong>${mean.toFixed(2)}</strong> ｜ 中位数 = <strong>${med}</strong> ｜ 极差 = <strong>${sorted[4]-sorted[0]}</strong> ｜ 方差 s² = <strong>${variance.toFixed(2)}</strong>（数据越分散，方差越大）。`;
}

/* ---- SCROLL SPY (SAFE: container.scrollTo ONLY) ---- */
let spyLockUntil = 0;
function jumpToSection(id) {
  const el = document.getElementById(id); if (!el) return;
  spyLockUntil = Date.now() + 600; setActiveToc(id);
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (window.innerWidth < 1024 ? 116 : 74), behavior: 'smooth' });
}
function setActiveToc(id) {
  const bar = document.getElementById('mobile-toc-bar');
  bar.querySelectorAll('.mtoc-pill').forEach(p => {
    const on = p.getAttribute('data-jump') === id;
    p.classList.toggle('active', on);
    if (on && window.innerWidth < 1024) bar.scrollTo({ left: Math.max(0, p.offsetLeft - (bar.clientWidth - p.clientWidth)/2), behavior: 'smooth' });
  });
  document.querySelectorAll('.dtoc-list a').forEach(a => a.classList.toggle('active', a.getAttribute('data-djump') === id));
}
function switchHomeTab(tab, opts = {}) {
  STATE.homeTab = tab;
  document.querySelectorAll('[data-home-tab]').forEach(b => {
    const on = b.getAttribute('data-home-tab') === tab;
    b.classList.toggle('active', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  ['atlas','labs','grade','domain'].forEach(t => document.getElementById('panel-'+t).hidden = t !== tab);
  if (!opts.skipHash) setHashSafe('#tab/' + tab);
  if (tab === 'grade') { renderVolPills(); renderVolGrid(); }
  if (tab === 'domain') renderDomainList();
  if (tab === 'labs') renderLabsHub();
}

function coreQuery(q) {
  let s = q.replace(/^(请问|我想知道|想知道|什么是|怎么|如何|为什么)\s*/, '').replace(/(是什么意思|是什么|怎么算|怎么求|怎么做)\s*$/, '').trim();
  Object.entries(SEARCH_SYNONYMS).forEach(([k, v]) => { if (s.includes(k)) s = s.replace(k, v); });
  return s;
}
function openSearch() { document.getElementById('search-modal').hidden = false; document.body.style.overflow = 'hidden'; const inp = document.getElementById('search-input'); inp.focus(); inp.select(); runSearch(); }
function closeSearch() { document.getElementById('search-modal').hidden = true; document.body.style.overflow = ''; }
function runSearch() {
  const raw = document.getElementById('search-input').value.trim().toLowerCase(), q = coreQuery(raw) || raw, list = document.getElementById('search-list');
  const matches = !q ? POINTS.slice(0,10) : POINTS.filter(p => {
    const hay = (p.t+' '+p.kw.join(' ')+' '+p.s+' '+p.tn+' '+p.vol+' '+p.tb).toLowerCase();
    return hay.includes(q) || hay.includes(raw);
  }).slice(0,22);
  if (!matches.length) { list.innerHTML = '<li style="padding:18px;text-align:center;color:var(--text-faint);font-size:14px">未找到匹配知识点，试试「韦达」「抛物线」「垂径」「勾股」「将军饮马」</li>'; return; }
  list.innerHTML = matches.map(p => `<li><button data-sopen="${p.id}"><span class="sr-title">${p.t}${p.lab?' 🧪':''} <span style="font-size:12px;font-weight:600;color:${DOMAINS[p.d].color}">· ${DOMAINS[p.d].name} · ${p.vol}</span></span><span class="sr-sub">${p.s.replace(/<[^>]+>/g,'').slice(0,68)}</span></button></li>`).join('');
  list.querySelectorAll('[data-sopen]').forEach(b => b.addEventListener('click', () => { closeSearch(); openDetail(b.getAttribute('data-sopen')); }));
}

document.addEventListener('DOMContentLoaded', () => {
  const gSel = document.getElementById('goal-vol-select');
  gSel.innerHTML = VOLS.map(v => `<option value="${v}" ${v===STATE.goalVol?'selected':''}>人教版 ${v}</option>`).join('');
  gSel.addEventListener('change', () => {
    STATE.goalVol = gSel.value; STATE.focusGoalVol = true;
    try { localStorage.setItem('junior_math_goal_vol', STATE.goalVol); } catch (e) {}
    const volPts = POINTS.filter(isInGoalVol);
    const firstTarget = volPts.find(p => STATE.progress[p.id] !== 'mastered') || volPts[0];
    if (firstTarget) STATE.selectedId = firstTarget.id;
    if (STATE.homeTab === 'grade') { STATE.activeVol = STATE.goalVol; renderVolPills(); renderVolGrid(); }
    updateStats(); renderAtlasSVG(); renderSwimlane(); renderInspector();
    showToast(`🎯 已在图谱点亮「人教版 ${STATE.goalVol}」共 ${volPts.length} 个知识点`);
  });
  document.getElementById('filter-goal-btn').addEventListener('click', () => {
    STATE.focusGoalVol = !STATE.focusGoalVol;
    if (STATE.focusGoalVol) {
      const volPts = POINTS.filter(isInGoalVol);
      if (volPts.length && !isInGoalVol(PMAP[STATE.selectedId])) STATE.selectedId = (volPts.find(p => STATE.progress[p.id] !== 'mastered') || volPts[0]).id;
    }
    updateGoalFilterPill(); renderAtlasSVG(); renderSwimlane(); renderInspector();
  });

  updateStats(); renderAtlasSVG(); renderSwimlane(); renderInspector();
  if (location.hash) applyHashRoute();
  window.addEventListener('hashchange', applyHashRoute);

  document.getElementById('toast-undo').addEventListener('click', () => { if (lastUndo) { const fn = lastUndo; lastUndo = null; fn(); } });
  document.getElementById('go-home-btn').addEventListener('click', () => goHome('atlas'));
  document.getElementById('back-to-atlas-btn').addEventListener('click', () => goHome('atlas'));
  document.getElementById('back-prev-point-btn').addEventListener('click', () => { const prev = STATE.history.pop(); if (prev) openDetail(prev, { fromHistory: true }); });
  document.getElementById('print-card-btn').addEventListener('click', () => window.print());

  document.getElementById('export-prog-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ app: 'junior-math-atlas-complete', exported: new Date().toISOString(), progress: STATE.progress }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'junior-math-progress.json'; document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000); showToast('💾 学习进度已导出为 JSON');
  });
  const impInput = document.getElementById('import-file-input');
  document.getElementById('import-prog-btn').addEventListener('click', () => impInput.click());
  impInput.addEventListener('change', e => {
    const f = e.target.files?.[0]; if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(String(reader.result || '{}'));
        const p = obj.progress && typeof obj.progress === 'object' ? obj.progress : obj;
        const clean = {};
        Object.entries(p).forEach(([k, v]) => { if (PMAP[k] && (v === 'mastered' || v === 'review')) clean[k] = v; });
        STATE.progress = clean; saveProgress(); updateStats();
        renderAtlasSVG(); renderSwimlane(); renderInspector();
        showToast(`📥 已恢复 ${Object.keys(clean).length} 条学习进度`);
      } catch (err) { showToast('⚠️ JSON 文件格式无效，无法导入'); }
      impInput.value = '';
    };
    reader.readAsText(f);
  });

  const mobToggle = document.getElementById('mobile-atlas-toggle');
  mobToggle.addEventListener('click', () => {
    const panel = document.getElementById('atlas-panel');
    const next = panel.getAttribute('data-mobile-view') === 'swim' ? 'svg' : 'swim';
    panel.setAttribute('data-mobile-view', next);
    mobToggle.textContent = next === 'swim' ? '🗺️ 切到螺旋画布' : '📋 切回学期泳道';
  });

  document.querySelectorAll('[data-home-tab]').forEach(b => b.addEventListener('click', () => switchHomeTab(b.getAttribute('data-home-tab'))));
  document.querySelectorAll('#atlas-filters [data-df]').forEach(b => b.addEventListener('click', () => {
    STATE.domainFilter = b.getAttribute('data-df');
    document.querySelectorAll('#atlas-filters [data-df]').forEach(x => x.classList.toggle('active', x === b));
    renderAtlasSVG(); renderSwimlane();
  }));
  const revBtn = document.getElementById('filter-review-btn');
  revBtn.addEventListener('click', () => { STATE.onlyReview = !STATE.onlyReview; revBtn.classList.toggle('active', STATE.onlyReview); renderAtlasSVG(); renderSwimlane(); });
  document.querySelectorAll('[data-mode-set]').forEach(b => b.addEventListener('click', () => {
    const m = b.getAttribute('data-mode-set'); document.documentElement.setAttribute('data-mode', m);
    document.querySelectorAll('[data-mode-set]').forEach(x => x.classList.toggle('active', x === b));
    showToast(m==='student'?'已切换至「学生自学」聚焦模式':'已切换至「备课·拓展」全量模式');
  }));
  const themeBtn = document.getElementById('theme-toggle-btn');
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next); themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
  });
  document.querySelectorAll('#mobile-toc-bar .mtoc-pill').forEach(p => p.addEventListener('click', () => jumpToSection(p.getAttribute('data-jump'))));
  window.addEventListener('scroll', () => {
    if (STATE.view !== 'detail' || Date.now() < spyLockUntil) return;
    const ids = ['sec-cpa-1','sec-cpa-lab','sec-cpa-2','sec-cpa-3','sec-cpa-4'].filter(id => document.getElementById(id));
    let cur = ids[0]; for (const id of ids) { if (document.getElementById(id).getBoundingClientRect().top <= 140) cur = id; }
    if (cur) setActiveToc(cur);
  }, { passive: true });
  document.getElementById('open-search-btn').addEventListener('click', openSearch);
  document.getElementById('close-search-btn').addEventListener('click', closeSearch);
  document.getElementById('search-modal').addEventListener('click', e => { if (e.target.id === 'search-modal') closeSearch(); });
  document.getElementById('search-input').addEventListener('input', runSearch);
  document.getElementById('close-lightbox-btn').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-modal').addEventListener('click', e => { if (e.target.id === 'lightbox-modal') closeLightbox(); });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') {
      if (!document.getElementById('search-modal').hidden) closeSearch();
      if (!document.getElementById('lightbox-modal').hidden) closeLightbox();
    }
  });
});
