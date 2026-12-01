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
  const canvas = createCanvas(viewport, $('world'), $('zoom-reset'));
  const flows = new Map();
  const opened = new Set();
  const pending = new Map();
  const visible = new Map();
  let config;
  let notation;
  let marked = true;
  let index;
  let selected = null;
  let navigation = 0;
  let searchRequest = 0;
  let evidenceRequest = 0;
  let scenario;
  const decisionLabels = {
    authorizerAction: { approve: 'Approve', sendBack: 'Send Back', reject: 'Reject' },
    approvalCompleted: { yes: 'yes · 已滿足', no: 'no · 未滿足', unknown: '待查' },
    exceptionRaised: { no: 'no · 無例外', yes: 'yes · 有例外', unknown: '待查' },
    menuInitiation: { yes: 'captureForm', no: 'initiate' }
  };
  const prerequisites = {
    authorizerAction: [],
    approvalCompleted: ['authorizerAction'],
    exceptionRaised: ['authorizerAction', 'approvalCompleted'],
    menuInitiation: ['authorizerAction']
  };

  function decisionChoices(key) {
    const all = (config.scenarios || []).filter(s =>
      (prerequisites[key] || []).every(k => s.values[k] === scenario.values[k]));
    return [...new Set(all.map(s => s.values[key]).filter(v => v && v !== 'n/a'))].map(value => {
      const active = scenario.values[key] === value;
      const candidate = active ? scenario : all.find(s => s.values[key] === value);
      return { id: candidate.id, label: decisionLabels[key]?.[value] || value, active, scope: candidate.scope };
    });
  }

  function refreshScenarioSummary() {
    if (!config.scenarios?.length) return;
    $('graph-scope').textContent = scenario.label;
    $('graph-scope').title = scenario.scope;
    $('handoff-key').hidden = scenario.values.authorizerAction !== 'sendBack';
  }

  function selectScenario(id, anchorPath = null) {
    const next = config.scenarios?.find(s => s.id === id);
    if (!next || next.id === scenario.id) return;
    const anchor = anchorPath && visible.get(anchorPath);
    const sameAction = scenario.values.authorizerAction === next.values.authorizerAction;
    const sameCompletion = sameAction && scenario.values.approvalCompleted === next.values.approvalCompleted;
    navigation++;
    pending.clear();
    closeInspector();
    setSearch(false);
    // Preserve preceding work, including the completion subtree when only its result changes.
    for (const path of opened) {
      if (path === 'maker-rework' || path.startsWith('maker-rework/')) {
        if (next.values.authorizerAction !== 'sendBack') opened.delete(path);
        continue;
      }
      if (!path.startsWith('authorize/')) continue;
      if (sameAction && next.values.authorizerAction === 'sendBack' && (path === 'authorize/sendback' || path.startsWith('authorize/sendback/'))) continue;
      if (sameAction && (path === 'authorize/completion' || path.startsWith('authorize/completion/'))) continue;
      if (sameCompletion && path === 'authorize/final') continue;
      opened.delete(path);
    }
    scenario = next;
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

  function draw(focusPath) {
    const graph = GraphLayout.compute(config.root, opened, flows, index, marked, config.review, scenario?.values);
    View.draw(graph, index, $('edges'), nodes, selected, pending, notation, marked, decisionChoices);
    visible.clear();
    for (const item of graph.nodes) visible.set(item.path, item);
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
      const branch = [parent, ...children];
      if (parent.successor && parent.successor.depth >= parent.depth - 1) branch.push(parent.successor);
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

  function setSearch(show) {
    panel.hidden = !show;
    $('search-toggle').setAttribute('aria-expanded', String(show));
    if (show) {
      search.focus();
      search.select();
    }
  }

  async function reveal(path) {
    closeInspector();
    let request = ++navigation;
    try {
      const flowIndex = await Data.load('flow-index');
      if (request !== navigation) return;
      const entry = flowIndex.steps.find(s => s.path.join('/') === path.join('/'));
      if (!entry) throw new Error('找不到該流程位置：' + path.join('/'));
      if (entry.scenarios?.length && !entry.scenarios.includes(scenario.id)) {
        selectScenario(entry.scenarios[0]);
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
      canvas.show(visible.get(occurrence));
    } catch (error) {
      if (request === navigation) message(error.message, true);
    }
  }

  function closeInspector() {
    evidenceRequest++;
    inspector.hidden = true;
  }

  function openInspector(title) {
    const newlyOpened = inspector.hidden;
    inspector.hidden = false;
    $('inspector-title').textContent = title;
    inspection.textContent = '載入研究資料…';
    if (newlyOpened) $('inspector-close').focus({ preventScroll: true });
    return ++evidenceRequest;
  }

  async function showRecord(id, childFlow) {
    const request = openInspector(index[id]?.title || '技術細節與依據');
    try {
      const flow = childFlow ? await loadFlow(childFlow) : null;
      const [node, evidence] = id ? await Promise.all([Data.node(id), Data.evidence(id)]) : [];
      if (request !== evidenceRequest) return;
      if (flow && !id) $('inspector-title').textContent = flow.title;
      inspection.innerHTML = (flow ? View.context(flow, index) : '') + (id ? View.record(id, node, evidence, index, notation) : '');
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
        const labels = meta?.layer ? [notation.layers[meta.layer], ...meta.effects.map(key => notation.effects[key])] : [];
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
    const revisit = event.target.closest('[data-revisit]');
    if (revisit) {
      reveal(revisit.dataset.revisit.split('/')).catch(error => message(error.message, true));
      return;
    }
    const choice = event.target.closest('[data-scenario]');
    if (choice) {
      selectScenario(choice.dataset.scenario, card.dataset.path);
      return;
    }
    const item = visible.get(card.dataset.path);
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
      scenario = config.scenarios?.find(s => s.id === config.defaultScenario) || config.scenarios?.[0] || { id: 'default', values: {} };
      const root = await loadFlow(config.root);
      $('graph-title').textContent = root.title;
      $('graph-scope').textContent = [root.code, root.summary].filter(Boolean).join(' · ');
      refreshScenarioSummary();
      document.title = root.title + ' · ' + config.title;
      canvas.reset();
      draw();
      message('');
      await restoreLink();
    } catch (error) {
      message(error.message, true);
    }
  })();
})();
