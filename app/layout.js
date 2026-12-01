'use strict';

const GraphLayout = (() => {
  const width = 320;
  const column = width + 87;
  const gap = 46;

  function project(flow, scenario = {}) {
    return flow.steps.filter(step => Object.entries(step.when || {}).every(([k, v]) => scenario[k] === v))
      .map(step => step.decision ? { ...step, code: scenario[step.decision] === 'unknown' ? step.decision + '：待查 (unknown 示意)' : step.decision + ' = ' + (scenario[step.decision] ?? '待查') } : step);
  }

  function compute(root, opened, flows, index = {}, marked = true, review = null, scenario = {}) {
    const nodes = [];
    const edges = [];
    let y = 0;
    let right = 0;
    const frames = [];

    function push(flowId, parentPath, depth, continuation) {
      const flow = flows.get(flowId);
      const lane = project(flow, scenario).map((step, i) => ({
        step, path: parentPath ? parentPath + '/' + step.id : step.id,
        x: depth * column, depth, number: i + 1, flow, width,
        height: (marked && index[step.node]?.layer ? (index[step.node].effects.length ? 128 : 98) : 76) + ((step.decision && !step.detail) || step.revisit ? 46 : 0)
      }));
      frames.push({ lane, cursor: 0, continuation });
      return lane[0];
    }

    push(root, '', 0, null);
    while (frames.length) {
      const frame = frames.at(-1);
      const item = frame.lane[frame.cursor++];
      if (!item) {
        frames.pop();
        continue;
      }
      item.y = y;
      nodes.push(item);
      right = Math.max(right, item.x + width);
      y += item.height + gap;
      const next = frame.lane[frame.cursor];
      const target = next || frame.continuation;
      item.successor = target;
      item.open = !!item.step.detail && opened.has(item.path) && flows.has(item.step.detail);
      if (next && !(next.step.handoff && item.open)) edges.push({ from: item, to: next, kind: next.step.handoff ? 'handoff' : item.open ? 'summary' : 'next' });
      if (item.open) {
        const first = push(item.step.detail, item.path, item.depth + 1, target);
        edges.push({ from: item, to: first, kind: 'enter' });
      } else if (!next && target) {
        edges.push({ from: item, to: target, kind: target.step.handoff ? 'handoff' : 'return' });
      }
    }

    if (review) {
      // A study entry, not an execution successor. No edge is created.
      const item = { step: { node: review }, path: '@review', x: 0, y: y + 12, depth: 0, width, height: 90, review: true };
      nodes.push(item);
      right = Math.max(right, width);
      y = item.y + item.height + gap;
    }
    return {
      nodes, edges,
      width: right + 4,
      height: y - gap + 4
    };
  }

  return { compute, project, width };
})();
