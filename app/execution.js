(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.GbpExecution = api;
})(typeof globalThis === 'undefined' ? this : globalThis, function () {
  'use strict';

  const copy = value => JSON.parse(JSON.stringify(value));
  const unknown = value => value == null || value === '' || value === 'unknown' || value === 'n/a';
  function provenance(key) {
    if (key === 'approvalCompleted') return { producer: 'AuthorizationCompletedCheckTransformer',
      input: 'BAR authCompleted 正常回應', producerStatus: 'DERIVED', evidenceReference: 'approveCheckResult' };
    return { producer: 'UNKNOWN', input: 'UNKNOWN', producerStatus: 'UNKNOWN', evidenceReference: null };
  }

  function create(options) {
    const loadFlow = options.loadFlow;
    if (typeof loadFlow !== 'function') throw new TypeError('loadFlow is required');
    let rootFlow = options.root || 'maker-checker';
    let scenario = copy(options.scenario || { values: {} });
    let frames = [];
    let history = [];
    let snapshots = [];
    let pointer = 0;
    let choices = {};
    let variables = {};
    let status = 'idle';
    let waiting = null;
    let serial = 0;

    function frameSnapshot(frame) {
      return { flowId: frame.flowId, path: frame.path, currentId: frame.currentId,
        index: frame.index, completed: frame.completed };
    }
    function stateSnapshot() {
      return { frames: frames.map(frameSnapshot), choices: copy(choices), variables: copy(variables),
        status, waiting: copy(waiting), serial };
    }
    function restore(snapshot) {
      frames = snapshot.frames.map(frame => ({ ...frame }));
      choices = copy(snapshot.choices);
      variables = copy(snapshot.variables);
      status = snapshot.status;
      waiting = copy(snapshot.waiting);
      serial = snapshot.serial;
    }
    function changed() { options.onChange?.(getState()); }
    function occurrence(frame, step) { return frame.path ? frame.path + '/' + step.id : step.id; }
    function makeFrame(flowId, path) {
      return { flowId, path, currentId: null, index: 0, completed: false };
    }
    async function ensureTree(flowId, seen = new Set()) {
      if (seen.has(flowId)) return;
      seen.add(flowId);
      const flow = await loadFlow(flowId);
      for (const step of flow.steps || []) if (step.detail) await ensureTree(step.detail, seen);
    }
    function visibleSteps(flow) {
      return (flow.steps || []).filter(step => Object.entries(step.when || {})
        .every(([key, value]) => scenario.values?.[key] === value));
    }
    function current(frame = frames.at(-1)) {
      if (!frame || frame.completed) return null;
      const flow = options.getFlow(frame.flowId);
      if (!flow) return null;
      if (flow.routes) {
        if (frame.currentId == null) frame.currentId = flow.routes.entry;
        return (flow.steps || []).find(step => step.id === frame.currentId) || null;
      }
      const steps = visibleSteps(flow);
      while (frame.index < steps.length && steps[frame.index].when &&
        !Object.entries(steps[frame.index].when).every(([key, value]) => scenario.values?.[key] === value)) frame.index++;
      return steps[frame.index] || null;
    }
    function routeChoice(frame, step, gate) {
      const path = occurrence(frame, step);
      if (Object.hasOwn(choices, path)) return { value: choices[path], status: 'SIMULATED', source: '使用者選擇' };
      const axis = gate.axis || gate.key;
      const value = scenario.values?.[axis];
      if (!unknown(value) && gate.values.includes(value)) return { value, status: 'DERIVED', source: '所選教學情境' };
      if (value === 'unknown') return { value, status: 'UNKNOWN', source: '情境標示待查' };
      if (gate.default && gate.values.includes(gate.default)) return { value: gate.default, status: 'DERIVED', source: '流程資料的教學預設值' };
      return { value: null, status: 'UNKNOWN', source: '沒有可驗證的選擇' };
    }
    function nextId(frame, step) {
      const flow = options.getFlow(frame.flowId);
      if (!flow.routes) return null;
      const routes = flow.routes;
      const outgoing = routes.edges.filter(edge => edge[0] === step.id);
      if (!outgoing.length) return null;
      const gate = routes.gates?.[step.id];
      if (gate) {
        const selected = routeChoice(frame, step, gate);
        if (selected.value == null || selected.status === 'UNKNOWN' || selected.value === 'unknown') {
          waiting = { kind: 'gateway', path: occurrence(frame, step), key: gate.key, axis: gate.axis || gate.key,
            values: [...gate.values], status: 'UNKNOWN', source: selected.source };
          return { blocked: true };
        }
        const edge = outgoing.find(item => item.length > 2 && item[2] === selected.value);
        if (!edge) {
          waiting = { kind: 'unmodeled-route', path: occurrence(frame, step), key: gate.key,
            value: selected.value, status: 'UNKNOWN', source: '此 Gateway 值沒有對應的 outgoing edge' };
          return { blocked: true };
        }
        const origin = provenance(gate.key);
        variables[occurrence(frame, step)] = { name: gate.key, scope: frame.path || frame.flowId,
          value: selected.value, status: selected.status, source: selected.source, ...origin,
          possibleValues: [...gate.values], consumer: occurrence(frame, step) };
        return edge[1];
      }
      if (outgoing.length === 1 && outgoing[0].length === 2) return outgoing[0][1];
      if (outgoing.length === 1 && outgoing[0].length > 2) {
        waiting = { kind: 'unmodeled-gateway', path: occurrence(frame, step), status: 'UNKNOWN',
          source: '條件邊缺少對應的 flow.routes.gates 定義' };
        return { blocked: true };
      }
      if (outgoing.length > 1) {
        waiting = { kind: 'parallel-or-ambiguous', path: occurrence(frame, step), status: 'UNKNOWN',
          source: '多條 outgoing edge 沒有明確的單一路徑語意' };
        return { blocked: true };
      }
      return null;
    }
    function record(step, frame, kind, label, before = stateSnapshot()) {
      const variable = variables[occurrence(frame, step)];
      const entry = { index: history.length + 1, occurrencePath: occurrence(frame, step), flowId: frame.flowId,
        nodeId: step.node || null, stepId: step.id, title: step.title || step.code || step.node || step.id,
        kind: kind || 'step', status: 'SIMULATED', control: label || 'Next', framePath: frame.path,
        branchChoice: variable?.value || null, gateKey: variable?.name || null, decisionKey: step.decision || null,
        evidenceStatus: 'UNKNOWN', evidenceReference: step.node || null,
        variableBefore: copy(before.variables), callStackBefore: copy(before.frames),
        recordedAt: new Date().toISOString() };
      history = history.slice(0, pointer);
      snapshots = snapshots.slice(0, pointer + 1);
      history.push(entry);
      pointer++;
      snapshots.push(null);
      return { entry };
    }
    function saveAfter() {
      snapshots[pointer] = stateSnapshot();
      const entry = history[pointer - 1];
      if (entry) { entry.variableAfter = copy(variables); entry.callStackAfter = frames.map(frameSnapshot); }
    }
    function finishFrame(frame, lastStep) {
      frame.completed = true;
      if (frames.length > 1) {
        frames.pop();
        status = 'running';
      } else status = 'ended';
    }
    function moveCursor(frame, step, target) {
      const flow = options.getFlow(frame.flowId);
      if (flow.routes) frame.currentId = target;
      else frame.index++;
      if ((flow.routes && target == null) || (!flow.routes && !current(frame))) finishFrame(frame, step);
    }
    function getState() {
      const top = frames.at(-1);
      const step = current(top);
      const completed = history.slice(0, pointer);
      const executed = [...new Set(completed.filter(x => x.kind !== 'frame-return').map(x => x.occurrencePath))];
      return { status, waiting: copy(waiting), currentPath: step && top ? occurrence(top, step) : completed.at(-1)?.occurrencePath || null,
        currentNodeId: step?.node || null, currentTitle: step?.title || step?.code || step?.node || step?.id || null,
        currentStep: step ? copy(step) : null, stack: frames.map(frame => ({ flowId: frame.flowId, path: frame.path,
          depth: frames.indexOf(frame), currentId: frame.currentId, title: options.getFlow(frame.flowId)?.title || frame.flowId })),
        progress: { current: pointer, total: history.length }, history: completed.map(copy),
        executedPaths: executed, variables: copy(variables), scenario: copy(scenario) };
    }
    function ensureStarted() {
      if (!frames.length) throw new Error('請先開始一個教學執行 Session。');
      if (status === 'stopped' || status === 'ended') return false;
      if (status === 'awaiting-evidence') return false;
      return true;
    }
    function previous() {
      if (pointer <= 0) return getState();
      pointer--;
      restore(snapshots[pointer]);
      status = 'paused'; waiting = null;
      changed(); return getState();
    }
    function replayNext() {
      if (pointer >= history.length) return false;
      pointer++;
      restore(snapshots[pointer]);
      changed(); return true;
    }
    async function start(id = rootFlow) {
      await ensureTree(id);
      rootFlow = id;
      history = []; pointer = 0; choices = {}; variables = {}; waiting = null;
      frames = [makeFrame(id, '')]; status = 'running'; serial = 0;
      snapshots = [stateSnapshot()]; changed(); return getState();
    }
    async function executeOne(control = 'Next', summary = false) {
      if (!ensureStarted()) return getState();
      const frame = frames.at(-1), step = current(frame);
      if (!step) {
        finishFrame(frame, null); changed(); return getState();
      }
      if (step.handoff) {
        const before = stateSnapshot();
        status = 'awaiting-evidence';
        waiting = { kind: 'human-handoff', path: occurrence(frame, step), status: 'UNKNOWN',
          source: '人工接續必須由使用者操作，教學執行器不會自動跨越。' };
        history = history.slice(0, pointer); snapshots = snapshots.slice(0, pointer + 1);
        history.push({ index: history.length + 1, occurrencePath: occurrence(frame, step), flowId: frame.flowId,
          nodeId: step.node || null, stepId: step.id, title: step.title || step.id, kind: 'handoff-wait',
          status: 'UNKNOWN', control, evidenceStatus: 'UNKNOWN', waiting: copy(waiting), recordedAt: new Date().toISOString() });
        pointer++; snapshots.push(null); saveAfter(); changed(); return getState();
      }
      const call = step.detail && options.getFlow(step.detail);
      const before = stateSnapshot();
      const routeTarget = nextId(frame, step);
      if (routeTarget?.blocked) {
        status = 'awaiting-evidence';
        const before = stateSnapshot();
        history = history.slice(0, pointer); snapshots = snapshots.slice(0, pointer + 1);
        const entry = { index: history.length + 1, occurrencePath: occurrence(frame, step), flowId: frame.flowId,
          nodeId: step.node || null, stepId: step.id, title: step.title || step.node || step.id, kind: 'gateway-wait',
          status: 'UNKNOWN', control, evidenceStatus: 'UNKNOWN', waiting: copy(waiting), recordedAt: new Date().toISOString() };
        history.push(entry); pointer++; snapshots.push(null); saveAfter(); changed(); return getState();
      }
      const route = options.getFlow(frame.flowId).routes ? routeTarget : null;
      const { entry } = record(step, frame, call ? (summary ? 'call-summary' : 'call') : 'step', control, before);
      serial++;
      if (call && !summary) {
        moveCursor(frame, step, route);
        const path = occurrence(frame, step);
        frames.push(makeFrame(step.detail, path));
      } else if (call && summary) {
        moveCursor(frame, step, route);
        frames.push(makeFrame(step.detail, occurrence(frame, step)));
        entry.kind = 'call-summary';
      } else moveCursor(frame, step, route);
      if (summary) entry.status = 'SIMULATED · Step Over 摘要';
      waiting = null;
      saveAfter(); changed(); return getState();
    }
    async function next() {
      if (replayNext()) return getState();
      return executeOne('Next', false);
    }
    async function stepInto() {
      const frame = frames.at(-1), step = current(frame);
      if (!step?.detail || !options.getFlow(step.detail)) return getState();
      if (replayNext()) return getState();
      return executeOne('Step Into', false);
    }
    async function stepOver() {
      const frame = frames.at(-1), step = current(frame);
      if (!step?.detail || !options.getFlow(step.detail)) return next();
      if (replayNext()) return getState();
      const parentDepth = frames.length;
      let state = await executeOne('Step Over', true);
      // A step-over executes the modeled child path in summary mode. It still stops at
      // unknown gates and external/manual work; callers can never skip a blocked boundary.
      for (let guard = 0; frames.length >= parentDepth + 1 && guard < 1000; guard++) {
        if (status === 'awaiting-evidence' || status === 'ended' || status === 'stopped') break;
        const child = frames.at(-1), childStep = current(child);
        if (!childStep) { finishFrame(child, null); saveAfter(); continue; }
        if (childStep.handoff) { status = 'awaiting-evidence'; waiting = { kind: 'human-handoff', path: occurrence(child, childStep), status: 'UNKNOWN' }; break; }
        state = await executeOne('Step Over summary', true);
      }
      changed(); return state;
    }
    async function stepOut() {
      if (frames.length <= 1) return getState();
      if (replayNext()) return getState();
      const depth = frames.length;
      let state = getState();
      for (let guard = 0; frames.length >= depth && guard < 1000; guard++) {
        const frame = frames.at(-1), step = current(frame);
        if (!step) { finishFrame(frame, null); saveAfter(); continue; }
        if (step.handoff) { status = 'awaiting-evidence'; waiting = { kind: 'human-handoff', path: occurrence(frame, step), status: 'UNKNOWN' }; break; }
        state = await executeOne('Step Out summary', true);
        if (status === 'awaiting-evidence' || status === 'ended' || status === 'stopped') break;
      }
      changed(); return state;
    }
    function chooseGate(path, value) {
      const cut = history.findIndex(entry => entry.occurrencePath === path &&
        (entry.kind === 'gateway-wait' || entry.gateKey));
      if (cut >= 0 && cut < pointer) {
        pointer = cut;
        restore(snapshots[pointer]);
        history = history.slice(0, pointer); snapshots = snapshots.slice(0, pointer + 1);
      }
      choices[path] = value;
      waiting = null;
      if (frames.length) status = 'running';
      changed(); return getState();
    }
    function setScenario(next) {
      const oldValues = scenario.values || {}, newValues = next.values || next;
      const changedKeys = Object.keys({ ...oldValues, ...newValues }).filter(key => oldValues[key] !== newValues[key]);
      if (!changedKeys.length) return getState();
      scenario = { ...scenario, values: copy(newValues), id: next.id || scenario.id, label: next.label || scenario.label,
        scope: next.scope || scenario.scope };
      if (frames.length) {
        const waitingKey = waiting?.axis || waiting?.key;
        const cut = history.findIndex(entry => changedKeys.includes(entry.gateKey) || changedKeys.includes(entry.decisionKey) ||
          (entry.kind === 'gateway-wait' && changedKeys.includes(waitingKey)));
        if (cut >= 0 && cut < pointer) {
          pointer = cut;
          restore(snapshots[pointer]);
          history = history.slice(0, pointer); snapshots = snapshots.slice(0, pointer + 1);
          for (const path of Object.keys(choices)) if (path === history[cut]?.occurrencePath || path.startsWith((history[cut]?.occurrencePath || '') + '/')) delete choices[path];
          waiting = null; status = 'paused';
        } else if (changedKeys.some(key => ['initializeApi','confirmApi','authorizeApi'].includes(key))) {
          history = []; pointer = 0; choices = {}; variables = {}; waiting = null;
          frames = [makeFrame(rootFlow, '')]; status = 'running'; snapshots = [stateSnapshot()];
        }
      }
      changed(); return { ...getState(), invalidated: Boolean(history.length === 0 && frames.length), changedKeys };
    }
    function stop() { status = 'stopped'; waiting = null; changed(); return getState(); }
    function reset() { frames = []; history = []; snapshots = []; pointer = 0; choices = {}; variables = {}; status = 'idle'; waiting = null; changed(); return getState(); }

    return { start, next, previous, stepInto, stepOver, stepOut, chooseGate, setScenario, stop, reset, getState };
  }

  return { create };
});
