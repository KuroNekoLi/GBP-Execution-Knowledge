'use strict';

(() => {
  const $ = id => document.getElementById(id);
  const viewport = $('viewport');
  const nodes = $('nodes');
  const status = $('graph-status');
  const panel = $('search-panel');
  const search = $('search');
  const results = $('results');
  const inspector = $('inspector');
  const inspection = $('inspection');
  const executionPanel = $('execution-panel');
  const canvas = createCanvas(viewport, $('world'), $('zoom-reset'));
  const flows = new Map();
  const opened = new Set();
  const pending = new Map();
  const visible = new Map();
  let config;
  let latestGraph;
  let sharedIndex=[];
  let notation;
  let marked = true;
  let index;
  let selected = null;
  let navigation = 0;
  let searchRequest = 0;
  let evidenceRequest = 0;
  let scenario;
  let requirement="yes";
  const branchFocus={};
  let mappingRows=[];
  let executionSession = null;
  let playbackTimer = null;
  let executionTab = 'overview';
  const decisionLabels = {
    initializeApi: { '6037': '6037 · /transaction/initialize', '100000': '100000 · /transaction/v2/initialize' },
    confirmApi: { '6038': '6038 · /transaction/confirm', '100030': '100030 · /orch_api/transaction/save-confirm' },
    confirmRoute: { put: 'yes · OP6', create: 'no · OP1' },
    authorizeApi: { '6039': '6039 · /transaction/authorize', '6097': '6097 · /transaction/v2/authorize' },
    rekeyValidated: { yes: 'yes · 通過', no: 'no · 未通過' },
    authorizerAction: { approve: 'Approve', sendBack: 'Send Back', reject: 'Reject' },
    approvalCompleted: { yes: 'yes · 已滿足', no: 'no · 未滿足', unknown: '待查' },
    exceptionRaised: { no: 'no · 無例外', yes: 'yes · 有例外', unknown: '待查' },
    menuInitiation: { yes: 'captureForm', no: 'initiate' }
  };
  const prerequisites = {
    initializeApi: [],
    confirmApi: [],
    confirmRoute: ['confirmApi'],
    authorizeApi: [],
    rekeyValidated: ['authorizeApi'],
    authorizerAction: ['authorizeApi','rekeyValidated'],
    approvalCompleted: ['authorizeApi','rekeyValidated','authorizerAction'],
    exceptionRaised: ['authorizeApi','rekeyValidated','authorizerAction','approvalCompleted'],
    menuInitiation: ['authorizeApi','rekeyValidated','authorizerAction']
  };

  function setView(reading) {
    document.body.classList.toggle('lx-reading',reading);
    $('layered').hidden=!reading;
    viewport.hidden=reading;
    $('view-toggle').textContent=reading?'技術畫布':'精簡視角';
    $('view-toggle').setAttribute('aria-pressed',String(reading));
    if(!reading && config) {draw();canvas.reset();}
  }
  $('view-toggle').addEventListener('click',()=>setView($('layered').hidden));
  function decisionChoices(key) {
    const makerAxes = ['initializeApi','confirmApi','confirmRoute'];
    const isMaker = makerAxes.includes(key);
    const authAxes = ['authorizeApi','rekeyValidated','authorizerAction','approvalCompleted','exceptionRaised','menuInitiation'];
    const preserve = isMaker ? [...authAxes,...makerAxes.filter(k=>k!==key && !(key==="confirmApi" && k==="confirmRoute"))] : makerAxes;
    const all = (config.scenarios || []).filter(s =>
      [...(prerequisites[key] || []), ...preserve].every(k => s.values[k] === scenario.values[k]));
    return [...new Set(all.map(s => s.values[key]).filter(v => v && v !== 'n/a'))].map(value => {
      const active = scenario.values[key] === value;
      const candidates = all.filter(s => s.values[key] === value);
      const score = s => Object.keys(scenario.values).filter(k => k !== key && s.values[k] === scenario.values[k]).length;
      const candidate = active ? scenario : ['authorizeApi','confirmApi'].includes(key) ? candidates.sort((a,b)=>score(b)-score(a))[0] : candidates[0];
      return { id: candidate.id, value, label: decisionLabels[key]?.[value] || value, active, scope: candidate.scope };
    });
  }

  function refreshScenarioSummary() {
    if (!config.scenarios?.length) return;
    $('graph-scope').textContent = scenario.values.initializeApi+' / '+scenario.values.confirmApi+(scenario.values.confirmApi==='100030'?'（Save + Confirm）':'')+' · '+scenario.label;
    $('graph-scope').title = scenario.scope + (scenario.values.confirmApi==='100030'?'；100030 OP2 → SaveAndConfirmProcess → Save → OP10 → 共用 Confirm；選定內層條件未驗個案':'');
    $('handoff-key').hidden = scenario.values.authorizerAction !== 'sendBack' || scenario.values.authorizeApi !== '6039';
  }

  function selectScenario(id, anchorPath = null) {
    const next = config.scenarios?.find(s => s.id === id);
    if (!next || next.id === scenario.id) return;
    const anchor = anchorPath && visible.get(anchorPath);
    const sameApi = scenario.values.authorizeApi === next.values.authorizeApi;
    navigation++;
    pending.clear();
    closeInspector();
    setSearch(false);
    // Preserve preceding work, including the completion subtree when only its result changes.
    for (const path of opened) {
      if (path === 'maker-rework' || path.startsWith('maker-rework/')) {
        if (next.values.authorizerAction !== 'sendBack' || next.values.authorizeApi !== '6039') opened.delete(path);
        continue;
      }
      if (path.startsWith('maker-create/') && scenario.values.initializeApi !== next.values.initializeApi) { opened.delete(path); continue; }
      if (path.startsWith('maker-submit/') && scenario.values.confirmApi !== next.values.confirmApi) { opened.delete(path); continue; }
      if (path.startsWith('authorize/') && !sameApi) opened.delete(path);
    }
    for(const key of Object.keys(branchFocus)){
      const item=visible.get(key);
      if(item?.branchAxis&&scenario.values[item.branchAxis]!==next.values[item.branchAxis])delete branchFocus[key];
    }
    scenario = next;
    executionSession?.setScenario(next);
    Layered.render(scenario.values);
    selected = anchorPath;
    refreshScenarioSummary();
    message('');
    draw();
    const current = anchorPath && visible.get(anchorPath);
    if (anchor && current) {
      canvas.keepPosition(anchor, current);
      current.element.querySelector('.decision-options [aria-pressed="true"]')?.focus({ preventScroll: true });
    }
  }

  function message(text, alert = false) {
    status.textContent = text;
    status.classList.toggle('error', alert);
    status.hidden = !text;
  }

  async function loadFlow(id) {
    if (!flows.has(id)) flows.set(id, await Data.load('flows/' + id));
    return flows.get(id);
  }

  function canvasPresentation(item,{initOk=true,confOk=true}={}) {
    const v=scenario?.values||{},p=item.path,lines=[],s=item.step;
    if(!item.open){
      if(p==='maker-create')lines.push('BFF '+v.initializeApi+' → BAR 6097 / process_bar_016','WFMSRV0021 → EJ / Instance / Task');
      if(p==='maker-submit')lines.push(v.confirmApi==='100030'?'Save → OP10 → Confirm v186':'Confirm v186 → AUTH001','YES：Queue → Navigate；NO：OP1 / OP3');
      if(p==='authorize')lines.push('BFF '+v.authorizeApi+' → AUTH010 / AUTH008','Queue / EJ；User Task 獨立追蹤');
      if(p==='checker')lines.push('僅 authorizationRequired = YES 接續');
    }
    if(!item.open){
      if(s.node==='makerBpm6037'||s.node==='makerBpm100000')lines.push((s.node==='makerBpm100000'?'OP1 → ':'')+'BOA_BPM_007','BAR 6097 → WFMSRV0021');
      if(s.node==='makerBpm6038'||s.node==='saveConfirmInner')lines.push('AUTH001 → YES／NO','YES：AUTH002；NO：OP1／OP3','共同 BOA_BPM_008 → User BPM');
      if(s.node==='makerBpm100030')lines.push('BPM009 Save → BusinessProcessor OP10','載入共用 Confirm v186');
      if(s.node==='authBpm6039'||s.node==='authBpm6097')lines.push('EJ019 → Approve／Reject／Send Back','核決操作、Queue、EJ 與 Task 界線');
    }
    const uri=p.match(/\/bpm-(6037|100000|6038|100030|6039|6097)(?:\/|$)/)?.[1];
    const op=(s.code||index[s.node]?.tech||'').match(/^(?:OP)([0-9]+)\b/)?.[1] || (s.node==='saveConfirmOp10'?'10':null);
    const txn=$('canvas-txn').value;
    if(uri&&op&&txn!=='generic'&&mappingRows.length){
      const row=mappingRows.find(r=>r[2]===uri&&r[3]===txn&&r[4]===op)||mappingRows.find(r=>r[2]===uri&&r[3]==='-1'&&r[4]===op);
      const target=row?(row[6]!=='—'?row[6]:row[5]):'無匹配列 · fallback 未驗';
      lines.push('TXN '+(row?row[3]:txn)+' · '+(row?(row[6]!=='—'?'Business Service':'BPM Process'):'查無配置'));
      lines.push(target);
    }
    if(s.node==='initEnd')lines.push('預期：EJ · HBC_TXN_DTL 建立／更新','Instance · BOA_ACT_RU_EXECUTION 建立','Task · BOA_ACT_RU_TASK 初始工作');
    if(['confirmEnd','saveConfirmEnd'].includes(s.node)){
      if(s.node==='saveConfirmEnd'&&!confOk)lines.push('內層例外 End 正常返回時外層結束','未經 BPM008；不直接接 Checker');
      else lines.push('預期：EJ · HBC_TXN_DTL 依結果更新',requirement==='yes'?'Queue · HBC_TXN_AUTH_QUEUE_DTL 建立':'Queue · 不經 AUTH002，不建立','Task · '+(requirement==='yes'?'導航至 authorization':'依 User BPM 導航，不接 Checker'));
    }
    if(s.node==='confirmExceptionEnd')lines.push('EJ023 保存例外 · 未經 BPM008','不直接接 Checker');
    if(s.node==='initLimitEnd')lines.push('未執行 BPM007 · 不接新建表單');
    if(s.node==='initNavigateEnd')lines.push('已執行 BPM008 · 下一 Task 依 User BPM');
    if(s.node==='initDirectEnd')lines.push('兩次業務例外檢查均 no','不推定 User BPM 已結束');
    if(s.node==='initQueueEnd')lines.push('AUTH002 建立核決工作（條件式）','此分支未經 BPM008，不推定 Task 位置');
    if(s.node==='authEnd')lines.push('預期：Queue／EJ 依核決及例外更新',p.includes('sendback')?(v.authorizeApi==='6097'?'Task · V2 Navigate 結果待驗':'Task · 依 Navigate 條件回 Maker'):'Task · Approve／Reject 不保證結束');
    return {lines};
  }
  $('canvas-txn').addEventListener('change',()=>draw());
  function draw(focusPath) {
    const graph = GraphLayout.compute(config.root, opened, flows, index, marked, config.review, {...scenario?.values,authorizationRequired:requirement,branchFocus,sharedFocusPath:executionSession?.getState().currentPath||selected},canvasPresentation,config.sharedServices,sharedIndex.filter(e=>e.scenarios.includes(scenario.id)));
    latestGraph=graph;
    View.draw(graph, index, $('edges'), nodes, selected, pending, notation, marked, decisionChoices);
    const focus=executionSession?.getState().currentPath||selected;
    if(focus)for(const el of $('edges').querySelectorAll('.shared-merged-edge')){
      const matches=JSON.parse(el.dataset.contexts||'[]').some(c=>c.from===focus||c.to===focus);
      el.classList.toggle('shared-edge-focus',matches);
    }
    applySystemFocus();
    visible.clear();
    for (const item of graph.nodes) {visible.set(item.path,item);for(const alias of item.aliases||[])visible.set(alias,item);}
    const run = executionSession?.getState();
    if (run) {
      for (const path of run.executedPaths) visible.get(path)?.element.classList.add('execution-done');
      if (run.currentPath && visible.has(run.currentPath)) {
        const current=visible.get(run.currentPath);current.element.classList.add('execution-current');
        if(current.sharedDefinition)current.element.classList.add('shared-current');
      }
    }
    visible.get(focusPath)?.element.querySelector('.node-action').focus({ preventScroll: true });
  }

  async function toggle(item) {
    const path = item.path;
    if (pending.has(path)) return;
    navigation++;
    selected = path;
    if (opened.has(path)) {
      for (const expanded of opened) {
        if (expanded === path || expanded.startsWith(path + '/')) opened.delete(expanded);
      }
      for (const key of pending.keys()) {
        if (key.startsWith(path + '/')) pending.delete(key);
      }
      draw(path);
      canvas.show(visible.get(path));
      return;
    }
    const token = Symbol();
    pending.set(path, token);
    draw(path);
    try {
      await loadFlow(item.step.detail);
      if (pending.get(path) !== token) return;
      opened.add(path);
      message('');
      draw(path);
      const parent = visible.get(path);
      const children = GraphLayout.project(flows.get(item.step.detail), scenario?.values).map(step => visible.get(path + '/' + step.id));
      const localCard=n=>n&&!n.sharedDefinition||n?.sharedContexts?.[0]?.path.startsWith(path+'/');
      // Opening a local flow must not pan away to a shared service anchored in another API.
      const branch = [parent, ...children.filter(localCard)];
      const successor=parent.successor&&visible.get(parent.successor.path);
      if (localCard(successor) && parent.successor.depth >= parent.depth - 1) branch.push(successor);
      canvas.fitBranch(branch);
    } catch (error) {
      if (pending.get(path) === token) message(error.message, true);
    } finally {
      if (pending.get(path) === token) {
        pending.delete(path);
        draw(document.activeElement.closest('.graph-node')?.dataset.path);
      }
    }
  }

  async function openSelectedApi(path) {
    const axis = {'authorize':'authorizeApi','maker-create':'initializeApi','maker-submit':'confirmApi'}[path];
    if (!axis) return;
    const api = scenario.values[axis];
    const root = visible.get(path);
    if (root && !root.open) await toggle(root);
    if (scenario.values[axis] !== api) return;
    const bpm = visible.get(path+'/bpm-' + api);
    if (bpm && !bpm.open) await toggle(bpm);
  }

  function setSearch(show) {
    panel.hidden = !show;
    $('search-toggle').setAttribute('aria-expanded', String(show));
    if (show) {
      search.focus();
      search.select();
    }
  }

  async function reveal(path) {
    if(!$("layered").hidden)setView(false);
    if(path[0]==='@shared'){
      const id=path[1],definition=config.sharedServices?.[id];
      if(!definition || path.length>3 || path[2]&&!definition.details.includes(path[2])){message('找不到該共用服務',true);return;}
      const rootPath='@shared/'+id;
      if(!visible.has(rootPath)){
        const fi=await Data.load('flow-index');
        const candidates=fi.steps.filter(s=>s.shared===id);
        const caller=candidates.find(s=>s.scenarios.includes(scenario.id))||candidates[0];
        if(!caller){message('此服務尚無可定位的呼叫點',true);return;}
        await reveal(caller.path);
      }
      if(path.length===3)opened.add(rootPath);
      selected=path.join('/');draw();
      if(visible.has(selected)){closeInspector();canvas.show(visible.get(selected));message('');}
      return;
    }
    if (path[0] === 'authorize' && path.length > 1 && !/^(api|mapping|bpm)-(6039|6097)$/.test(path[1])) {
      path = ['authorize','bpm-6039',...path.slice(1)];
    }
    if (path[0]==='maker-create' && path.length>1 && !/^(api|mapping|bpm)-(6037|100000)$/.test(path[1]) && !['form','summary'].includes(path[1])) path=['maker-create','bpm-6037',...path.slice(1)];
    if (path[0]==='maker-submit' && path.length>1 && !/^(api|mapping|bpm)-(6038|100030)$/.test(path[1])) path=['maker-submit','bpm-6038',...path.slice(1)];
    if (path[0]==='maker-submit' && path[1]==='bpm-100030' && path.length>2 && !['save','op10','confirm-bpm','end'].includes(path[2])) path=['maker-submit','bpm-100030','confirm-bpm',...path.slice(2)];
    closeInspector();
    let request = ++navigation;
    try {
      const flowIndex = await Data.load('flow-index');
      if (request !== navigation) return;
      const entry = flowIndex.steps.find(s => s.path.join('/') === path.join('/'));
      if (!entry) throw new Error('找不到該流程位置：' + path.join('/'));
      if (entry.scenarios?.length && !entry.scenarios.includes(scenario.id)) {
        const candidates = config.scenarios.filter(s=>entry.scenarios.includes(s.id));
        const score = s=>Object.keys(scenario.values).filter(k=>s.values[k]===scenario.values[k]).length;
        selectScenario(candidates.sort((a,b)=>score(b)-score(a))[0]?.id || entry.scenarios[0]);
        request = ++navigation;
      }
      let flowId = config.root;
      let occurrence = '';
      const toOpen = [];
      for (const [i, segment] of path.entries()) {
        const step = GraphLayout.project(flows.get(flowId), scenario?.values).find(item => item.id === segment);
        if (!step) throw new Error('找不到該步驟');
        occurrence = occurrence ? occurrence + '/' + segment : segment;
        if (i === path.length - 1) break;
        await loadFlow(step.detail);
        if (request !== navigation) return;
        toOpen.push(occurrence);
        flowId = step.detail;
      }
      for (const id of toOpen) opened.add(id);
      selected = occurrence;
      message('');
      draw();
      if (!visible.has(occurrence)) throw new Error('此情境沒有該步驟');
      const target=visible.get(occurrence);
      if(target.branchKey){
        const base=occurrence.slice(0,occurrence.lastIndexOf('/'));
        const local=target.flow.routes?.edges.filter(e=>e[0]===target.step.id).map(e=>visible.get(base+'/'+e[1])).filter(Boolean)||[];
        const nearby=local.filter(n=>!n.sharedDefinition||n.sharedContexts[0]?.path.startsWith(base+'/'));
        if(nearby.length>1)canvas.fitBranch([target,...nearby]);else canvas.show(target);
        target.element.querySelector('.node-action').focus({preventScroll:true});
      }else canvas.show(target);
    } catch (error) {
      if (request === navigation) message(error.message, true);
    }
  }

  function applySystemFocus() {
    const focus = $("system-focus").value || "all";
    let matches = 0;
    nodes.querySelectorAll(".graph-node").forEach(el => {
      const match = focus === "all" || el.dataset.systems.split(" ").includes(focus);
      el.classList.toggle("system-muted", !match);
      if(match) matches++;
    });
    $("focus-count").textContent = focus === "all" ? "顯示全部可見節點" : "目前可見節點符合 " + matches + " 筆；其他步驟保留";
    $("focus-hint").hidden = focus === "all" || matches > 0;
    $("system-focus").title = $("focus-count").textContent;
  }

  function closeInspector() {
    evidenceRequest++;
    inspector.hidden = true;
    inspector.classList.remove("architecture-mode");
    inspector.classList.remove('execution-inspector');
  }

  function openInspector(title) {
    const newlyOpened = inspector.hidden;
    inspector.hidden = false;
    inspector.classList.remove("architecture-mode");
    inspector.classList.remove('execution-inspector');
    $('inspector-title').textContent = title;
    inspection.textContent = '載入研究資料…';
    if (newlyOpened) $('inspector-close').focus({ preventScroll: true });
    return ++evidenceRequest;
  }

  const escapeHtml = value => View.esc(String(value ?? ''));
  function renderExecutionControls(state = executionSession?.getState()) {
    if (!state) return;
    const labels = { idle:'尚未開始', running:'執行中', paused:'已暫停', 'awaiting-evidence':'待補證據／人工接續', ended:'已到流程終點', stopped:'已停止' };
    $('exec-status').textContent = labels[state.status] || state.status;
    $('exec-position').textContent = `${state.progress.current} / ${state.progress.total}`;
    $('exec-progress').max = Math.max(1, state.progress.total);
    $('exec-progress').value = state.progress.current;
    $('exec-current').textContent = state.currentTitle ? `${state.currentTitle} · ${state.currentPath || ''}` : (state.waiting?.source || '');
    $('exec-next').disabled = ['idle','stopped','ended','awaiting-evidence'].includes(state.status);
    $('exec-prev').disabled = state.progress.current === 0;
    $('exec-into').disabled = !state.currentStep?.detail;
    $('exec-over').disabled = !state.currentStep?.detail;
    $('exec-out').disabled = state.stack.length < 2;
    $('exec-play').disabled = ['idle','stopped','ended','awaiting-evidence'].includes(state.status);
    $('exec-pause').disabled = !playbackTimer;
    $('exec-stack').innerHTML = state.stack.map((f,i)=>`<li ${i===state.stack.length-1?'aria-current="step"':''}>${escapeHtml(f.flowId)} · ${escapeHtml(f.path || 'root')}</li>`).join('');
    $('exec-history').innerHTML = state.history.slice(-12).map((h,i)=>`<li ${i===state.history.length-1?'aria-current="step"':''} title="${escapeHtml(h.occurrencePath)}">${escapeHtml(h.title)} · ${escapeHtml(h.status)}</li>`).join('');
  }
  async function revealExecutionPath(path) {
    if (!path) return;
    const segments = path.split('/');
    let flowId = config.root, prefix = '';
    for (let i=0;i<segments.length;i++) {
      const flow = await loadFlow(flowId);
      const step = flow.steps.find(item=>item.id===segments[i]);
      if (!step) break;
      prefix = prefix ? prefix+'/'+step.id : step.id;
      if (i < segments.length-1 && step.detail) {
        opened.add(prefix);
        flowId = step.detail;
      }
    }
    draw();
    const node = visible.get(path);
    if (node && $('exec-follow').checked) canvas.show(node, false);
  }
  function renderExecutionInspector(tab = executionTab) {
    if (!executionSession) return;
    executionTab = tab;
    const state = executionSession.getState();
    inspector.hidden = false;
    inspector.classList.remove('architecture-mode');
    inspector.classList.add('execution-inspector');
    $('inspector-title').textContent = '執行檢查器';
    const tabs = [['overview','概覽'],['input','輸入'],['output','輸出'],['variables','變數'],['state','狀態轉移'],['evidence','證據']];
    const body = $('inspection');
    body.innerHTML = `<nav class="execution-tabs" aria-label="執行檢查器分頁">${tabs.map(([key,label])=>`<button type="button" data-exec-tab="${key}" aria-pressed="${key===tab}">${label}</button>`).join('')}</nav><div class="execution-pane" id="execution-pane">載入中…</div>`;
    const pane = $('execution-pane');
    if (tab === 'variables') {
      const rows = Object.entries(state.variables).map(([path,v])=>`<tr><td>${escapeHtml(path)}</td><td>${escapeHtml(v.name)}</td><td>${escapeHtml(v.value)}</td><td>${escapeHtml(v.possibleValues?.join(', ')||'UNKNOWN')}</td><td>${escapeHtml(v.scope)}</td><td>${escapeHtml(v.status)}</td><td class="${v.producerStatus==='UNKNOWN'?'trust-unknown':'trust-simulated'}">${escapeHtml(v.producer)} · ${escapeHtml(v.producerStatus)}<br>${escapeHtml(v.input)}</td><td>${v.evidenceReference?`<button type="button" data-record="${escapeHtml(v.evidenceReference)}">${escapeHtml(v.evidenceReference)}</button>`:'UNKNOWN'}</td></tr>`);
      pane.innerHTML = rows.length ? `<table class="execution-table"><thead><tr><th>Occurrence</th><th>變數</th><th>值</th><th>可能值</th><th>Scope</th><th>選值狀態</th><th>Producer / Input</th><th>證據</th></tr></thead><tbody>${rows.join('')}</tbody></table><p>變數值是教學情境或使用者選擇；靜態來源推導不代表 producer 在 runtime 已執行。未有來源證據者保持 UNKNOWN。</p>` : '<p class="trust-unknown">目前沒有已導出的變數；流程 producer 未建模時顯示 UNKNOWN。</p>';
      return;
    }
    const step = state.currentStep || state.history.at(-1);
    if (!step) { pane.innerHTML = '<p>開始執行後顯示目前步驟資訊。</p>'; return; }
    const nodeId = step.node || step.nodeId;
    const renderEvidence = evidence => {
      if (!evidence) { pane.innerHTML = '<p class="trust-unknown">沒有可讀取的靜態證據。未推造 runtime payload。</p>'; return; }
      if (tab === 'overview') pane.innerHTML = `<p><strong>${escapeHtml(step.title)}</strong></p><p>${escapeHtml(step.occurrencePath || state.currentPath || '')}</p><p class="trust-simulated">執行狀態：SIMULATED · 教學導覽，不代表執行了 GBP 交易。</p><p>證據可信度：${escapeHtml(evidence.kind || 'UNKNOWN')}</p>`;
      else if (tab === 'input' || tab === 'output') {
        const value = evidence[tab === 'input' ? 'inp' : 'out'];
        pane.innerHTML = value ? `<p>${escapeHtml(evidence.kind || '靜態資料')} · ${escapeHtml(evidence.source || '')}</p><pre>${escapeHtml(value)}</pre>` : '<p class="trust-unknown">此步驟沒有記錄輸入／輸出證據（UNKNOWN）。沒有合成 payload。</p>';
      } else if (tab === 'state') {
        const transitions = evidence.execution?.effects || [];
        pane.innerHTML = transitions.length ? `<p>${escapeHtml(evidence.execution.basis || '')}</p><ul>${transitions.map(x=>`<li>${escapeHtml(x)}</li>`).join('')}</ul>` : '<p class="trust-unknown">此步驟沒有已建模的狀態轉移；標示 UNKNOWN。</p>';
      } else pane.innerHTML = `<dl><dt>來源</dt><dd>${escapeHtml(evidence.source || 'UNKNOWN')}</dd><dt>資料類型</dt><dd>${escapeHtml(evidence.kind || 'UNKNOWN')}</dd><dt>限制與註記</dt><dd>${escapeHtml(evidence.note || '沒有附加註記')}</dd></dl>`;
    };
    if (!nodeId) { pane.innerHTML = '<p class="trust-unknown">此步驟未關聯研究節點；證據為 UNKNOWN。</p>'; return; }
    Data.evidence(nodeId).then(renderEvidence).catch(()=>renderEvidence(null));
  }
  function stopPlayback() { if (playbackTimer) clearTimeout(playbackTimer); playbackTimer = null; renderExecutionControls(); }
  function schedulePlayback() {
    if (playbackTimer || !executionSession) return;
    playbackTimer = setTimeout(async () => {
      playbackTimer = null;
      const state = await executionSession.next();
      renderExecutionControls(state); draw();
      if (state.currentPath) await revealExecutionPath(state.currentPath);
      if (state.status === 'running') schedulePlayback();
      else stopPlayback();
    }, Number($('exec-speed').value));
    renderExecutionControls();
  }

  async function showRecord(id, childFlow) {
    const request = openInspector(index[id]?.title || '技術細節與依據');
    try {
      const flow = childFlow ? await loadFlow(childFlow) : null;
      const [node, evidence] = id ? await Promise.all([Data.node(id), Data.evidence(id)]) : [];
      if (request !== evidenceRequest) return;
      if (flow && !id) $('inspector-title').textContent = flow.title;
      inspection.innerHTML = (flow ? View.context(flow, index) : '') + (id ? View.record(id, node, evidence, index, notation) : '');
      const shared=Object.entries(config.sharedServices||{}).filter(([,s])=>s.node===id||s.callerNodes.includes(id)||s.details.includes(id));
      if(shared.length){
        const fi=await Data.load('flow-index');
        if(request!==evidenceRequest)return;
        inspection.insertAdjacentHTML('beforeend',shared.map(([key,s])=>{
          const label=path=>{
            const entry=fi.steps.find(x=>x.path.join('/')===path);
            return entry?.tech||entry?.title||path;
          };
          const rows=fi.steps.filter(x=>x.shared===key).map(x=>{
            const path=x.path.join('/');
            const incoming=(latestGraph?.logicalEdges||[]).filter(e=>e.to.path===path).map(e=>label(e.from.path));
            const outgoing=(latestGraph?.logicalEdges||[]).filter(e=>e.from.path===path&&e.kind!=='enter').map(e=>label(e.to.path));
            const child=fi.steps.find(e=>e.path.length===x.path.length+1&&e.path.slice(0,-1).join('/')===path);
            return `<li class="call-context"><button type="button" data-path-result="${View.esc(path)}">${View.esc(x.path.join(' / '))}</button><small>前置：${View.esc(incoming.join(' ／ ')||'未展開')}</small><small>接續：${View.esc(outgoing.join(' ／ ')||'未展開')}</small>${child?`<button type="button" data-path-result="${View.esc(child.path.join('/'))}">查看此呼叫的執行細節</button>`:''}</li>`;
          }).join('');
          return `<section class="shared-inspector"><h3>共用服務 · 各呼叫上下文</h3><p>畫布只繪製一張服務卡；點選呼叫位置高亮對應入線與出線。不同呼叫的執行與返回仍依各自 BPMN。</p><button type="button" data-path-result="@shared/${View.esc(key)}">定位共用服務</button><ul>${rows}</ul></section>`;
        }).join(''));
      }
    } catch (error) {
      if (request === evidenceRequest) inspection.textContent = error.message;
    }
  }

  async function updateSearch() {
    if (!config) return;
    const request = ++searchRequest;
    const query = search.value.trim().toLowerCase();
    if (!query) {
      results.textContent = '輸入關鍵字，定位圖上的步驟或開啟研究依據。';
      return;
    }
    try {
      const flowIndex = await Data.load('flow-index');
      if (request !== searchRequest) return;
      const stepIds = new Set(flowIndex.steps.map(step => step.node));
      const records = Object.entries(index).filter(([id]) => !stepIds.has(id))
        .map(([id, item]) => ({ ...item, node: id }));
      const matches = [...flowIndex.steps, ...records].map(item => {
        const title = item.title.toLowerCase(), code = item.tech.toLowerCase();
        const meta = index[item.node];
        const labels = [...(meta?.layer ? [notation.layers[meta.layer], ...meta.effects.map(key => notation.effects[key])] : []), ...ViewSystem.matches(meta).map(key => notation.systems[key]).filter(Boolean)];
        const tagMatch = labels.some(label => label.toLowerCase().includes(query));
        const score = query === code ? 0 : code.startsWith(query) ? 1 :
          title.includes(query) ? 2 : code.includes(query) || item.node?.toLowerCase().includes(query) ? 3 : tagMatch ? 4 : Infinity;
        return { ...item, score, matchedLabels: labels.filter(label => label.toLowerCase().includes(query)) };
      }).filter(item => Number.isFinite(item.score)).sort((a, b) => a.score - b.score);
      results.innerHTML = matches.length ? matches.map(item =>
        `<button type="button" ${item.path ? `data-path-result="${View.esc(item.path.join('/'))}"` : `data-record="${View.esc(item.node)}"`}>
          <strong>${View.esc(item.title)}</strong><span>${View.esc(item.tech)} · ${item.path ? (item.scenarios && !item.scenarios.includes(scenario.id) ? '切換情境定位 · ' + (config.scenarios?.find(s => s.id === item.scenarios[0])?.label || '') : '圖上步驟') : '研究依據'}${item.matchedLabels.length ? ' · ' + View.esc(item.matchedLabels.join('、')) : ''}</span></button>`).join('')
        : '找不到符合的資料。';
    } catch (error) {
      if (request === searchRequest) results.textContent = error.message;
    }
  }

  async function restoreLink() {
    if (!location.hash || !config) return;
    const raw = location.hash.slice(1);
    const request = ++navigation;
    try {
      const flowIndex = await Data.load('flow-index');
      if (request !== navigation) return;
      const [page, id] = decodeURIComponent(raw).split('/');
      const alias = id?.replace(/^stage-/, '');
      const record = index[alias || page];
      if (raw.startsWith('at=')) {
        let segments = decodeURIComponent(raw.slice(3)).split('/');
        // Preserve links shared before Checker submission became a root step.
        if (segments[0] === 'checker' && segments[1] === 'approve') segments = ['authorize', ...segments.slice(2)];
        return await reveal(segments);
      }
      if (record?.path) return await reveal(record.path);
      if (alias === 'authwf' && flowIndex.flows.authwf2010?.length) return await reveal(flowIndex.flows.authwf2010);
      if (record) return await showRecord(alias || page);
      const path = flowIndex.flows[page];
      if (path?.length) return await reveal(path);
      if (!path) message('找不到該研究資料或流程位置', true);
    } catch (error) {
      if (request === navigation) message(error.message, true);
    }
  }

  nodes.addEventListener('click', event => {
    const card = event.target.closest('.graph-node');
    if (!card) return;
    const sharedCaller=event.target.closest('[data-shared-caller]');
    if(sharedCaller){
      setSearch(false);
      reveal(sharedCaller.dataset.sharedCaller.split('/')).catch(error=>message(error.message,true));
      return;
    }
    const revisit = event.target.closest('[data-revisit]');
    if (revisit) {
      reveal(revisit.dataset.revisit.split('/')).catch(error => message(error.message, true));
      return;
    }
    const branchChoice=event.target.closest('[data-branch-choice]');
    if(branchChoice){
      const anchor=visible.get(card.dataset.path);
      const value=branchChoice.dataset.branchChoice;
      if(anchor?.branchAxis==='authorizationRequired')requirement=value;
      if(branchChoice.dataset.scenario)selectScenario(branchChoice.dataset.scenario);
      const run = executionSession?.getState();
      if (run?.currentPath === card.dataset.path && executionSession) {
        executionSession.chooseGate(card.dataset.path, value);
        stopPlayback();
      }
      branchFocus[card.dataset.path]=value;
      selected=card.dataset.path;
      draw();
      if(anchor&&visible.has(anchor.path))canvas.keepPosition(anchor,visible.get(anchor.path));
      visible.get(card.dataset.path)?.element.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
      return;
    }
    const choice = event.target.closest('[data-scenario]');
    if (choice) {
      const isApi = ['authorize','maker-create','maker-submit'].includes(card.dataset.path);
      selectScenario(choice.dataset.scenario, card.dataset.path);
      if (isApi) openSelectedApi(card.dataset.path);

      return;
    }
    const item = visible.get(card.dataset.path);
    if(!item)return;
    if(item.sharedDefinition&&!event.target.closest('.node-evidence')){
      if(item.open){
        opened.delete(item.path);
        for(const context of item.sharedContexts)for(const p of [...opened])if(p===context.path||p.startsWith(context.path+'/'))opened.delete(p);
        selected=item.path;draw(item.path);canvas.show(visible.get(item.path));
      }else{
        const preferred=executionSession?.getState().currentPath||selected;
        const context=item.sharedContexts.find(c=>c.path===preferred&&c.detail)||item.sharedContexts.find(c=>c.detail&&!c.inactive)||item.sharedContexts.find(c=>c.detail);
        const target=item.path;opened.add(target);
        (async()=>{if(context){await loadFlow(context.detail);opened.add(context.path);}selected=target;draw(target);canvas.show(visible.get(target));})().catch(error=>message(error.message,true));
      }
      return;
    }
    if (event.target.closest('.node-evidence') || !item.step.detail) {
      showRecord(item.step.node, item.step.detail);
    } else {
      setSearch(false);
      closeInspector();
      toggle(item);
    }
  });
  $('search-toggle').addEventListener('click', () => {
    if (panel.hidden) closeInspector();
    setSearch(panel.hidden);
    updateSearch();
  });
  search.addEventListener('input', updateSearch);
  search.addEventListener('keydown', event => {
    if (event.key === 'Enter') results.querySelector('button')?.click();
  });
  document.addEventListener('click', event => {
    const match = event.target.closest('[data-path-result], [data-record]');
    if (!match) {
      if (!event.target.closest('#search-panel, #search-toggle') && !panel.hidden) setSearch(false);
      return;
    }
    if (!panel.hidden) setSearch(false);
    if (match.dataset.pathResult) reveal(match.dataset.pathResult.split('/')).catch(error => message(error.message, true));
    else showRecord(match.dataset.record);
  });
  $('inspector-close').addEventListener('click', closeInspector);
  $('execution-toggle').addEventListener('click', async () => {
    const show = executionPanel.hidden;
    executionPanel.hidden = !show;
    $('execution-toggle').setAttribute('aria-pressed', String(show));
    if (show && executionSession?.getState().status === 'idle') await executionSession.start(config.root);
    renderExecutionControls(); draw();
  });
  $('exec-start').addEventListener('click', async () => { stopPlayback(); await executionSession.start(config.root); renderExecutionControls(); draw(); });
  const runCommand = async command => {
    if (!executionSession) return;
    stopPlayback();
    const state = await executionSession[command]();
    renderExecutionControls(state); draw();
    if (state.currentPath) await revealExecutionPath(state.currentPath);
  };
  $('exec-prev').addEventListener('click',()=>runCommand('previous'));
  $('exec-next').addEventListener('click',()=>runCommand('next'));
  $('exec-into').addEventListener('click',()=>runCommand('stepInto'));
  $('exec-over').addEventListener('click',()=>runCommand('stepOver'));
  $('exec-out').addEventListener('click',()=>runCommand('stepOut'));
  $('exec-play').addEventListener('click',schedulePlayback);
  $('exec-pause').addEventListener('click',stopPlayback);
  $('exec-stop').addEventListener('click',()=>{stopPlayback();executionSession.stop();draw();});
  $('exec-reset').addEventListener('click',()=>{stopPlayback();executionSession.reset();draw();});
  $('exec-inspect').addEventListener('click',()=>renderExecutionInspector());
  $('execution-panel').addEventListener('click',event=>{const tab=event.target.closest('[data-exec-tab]');if(tab)renderExecutionInspector(tab.dataset.execTab);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPlayback();});
  window.addEventListener('pagehide',stopPlayback);
  $("system-focus").addEventListener("change", applySystemFocus);
  $("architecture-toggle").addEventListener("click", () => {
    if (!config) return;
    setSearch(false);
    openInspector("GBP V2｜跨系統架構總覽");
    inspector.classList.add("architecture-mode");
    inspection.innerHTML = ViewSystem.architecture();
  });
  $('references').addEventListener('click', async () => {
    if (!config) return;
    const request = openInspector('研究資料');
    try {
      const lineages = await Data.load('lineage');
      if (request === evidenceRequest) inspection.innerHTML = View.references(config, lineages, index);
    } catch (error) {
      if (request === evidenceRequest) inspection.textContent = error.message;
    }
  });
  $('collapse').addEventListener('click', () => {
    if (!config || !flows.has(config.root)) return;
    navigation++;
    opened.clear();
    pending.clear();
    selected = null;
    if (location.hash) history.replaceState(null, '', location.href.split('#')[0]);
    setSearch(false);
    closeInspector();
    message('');
    draw();
    canvas.reset();
  });
  $('mark-toggle').addEventListener('click', () => {
    if (!config || !flows.has(config.root)) return;
    marked = !marked;
    $('mark-toggle').setAttribute('aria-pressed', String(marked));
    const anchor = Array.from(visible.values()).find(item => {
      const box = item.element.getBoundingClientRect();
      return box.bottom > viewport.offsetTop && box.top < window.innerHeight && box.right > 0 && box.left < window.innerWidth;
    });
    draw();
    if (anchor) canvas.keepPosition(anchor, visible.get(anchor.path));
  });
  $('zoom-in').addEventListener('click', () => canvas.zoomBy(1.15));
  $('zoom-out').addEventListener('click', () => canvas.zoomBy(1 / 1.15));
  $('zoom-reset').addEventListener('click', canvas.reset);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!panel.hidden) {
      setSearch(false);
      $('search-toggle').focus();
    } else if (!inspector.hidden) closeInspector();
  });
  window.addEventListener('hashchange', restoreLink);

  (async () => {
    try {
      [config, index, notation] = await Promise.all([Data.load('graph-root'), Data.load('catalog'), Data.load('notation')]);
      for (const [id,label] of Object.entries(notation.systems)) {
        const opt = document.createElement("option"); opt.value=id; opt.textContent=label; $("system-focus").append(opt);
      }
      scenario = config.scenarios?.find(s => s.id === config.defaultScenario) || config.scenarios?.[0] || { id: 'default', values: {} };
      executionSession = GbpExecution.create({root:config.root,scenario,loadFlow,getFlow:id=>flows.get(id),onChange:state=>{renderExecutionControls(state);draw();}});
      const root = await loadFlow(config.root);
      $('graph-title').textContent = root.title;
      $('graph-scope').textContent = [root.code, root.summary].filter(Boolean).join(' · ');
      refreshScenarioSummary();
      document.title = root.title + ' · ' + config.title;
      canvas.reset();
      draw();
      message('');
      const [mapping,flowIndex]=await Promise.all([Data.evidence('v3TransactionMappings'),Data.load('flow-index')]);
      Layered.init($('layered'),{choices:decisionChoices,values:()=>scenario.values,select:id=>selectScenario(id),technical:()=>setView(false)},mapping,flowIndex);
      mappingRows=mapping.examples[0].rows;
      sharedIndex=flowIndex.steps.filter(e=>e.shared);
      draw();
      if(location.hash)setView(false);
      await restoreLink();
    } catch (error) {
      message(error.message, true);
    }
  })();
})();
