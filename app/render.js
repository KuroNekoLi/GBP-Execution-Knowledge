'use strict';

const View = (() => {
  const esc = text => String(text ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
  const relations = {
    call: 'HTTP 呼叫', dispatch: 'REST 配置分派', binding: '服務配置與實作分派',
    sequence: '內部執行順序', branch: '擇一條件分支', data: '概念拆解與資料關係'
  };

  function edgePath({ from, to, kind, points }) {
    if(points?.length)return points.map((p,i)=>(i?"L":"M")+p.x+","+p.y).join(" ");
    if(kind==='fork'){
      const x=from.x+31, tx=to.x+31, y=from.y+from.height+3, ty=to.y-7, mid=y+14;
      return `M${x},${y} V${mid} H${tx} V${ty}`;
    }
    if(kind==='join'){
      const x=from.x+31, tx=to.x+(from.branch==='no'?100:31), y=from.y+from.height+3, ty=to.y-7, mid=ty-12;
      return `M${x},${y} V${mid} H${tx} V${ty}`;
    }
    if (kind === 'enter') {
      const x1 = from.x + from.width + 3;
      const y1 = from.y + from.height * .52;
      const x2 = to.x - 7;
      const y2 = to.y + to.height * .45;
      return `M${x1},${y1} C${x1 + 44},${y1} ${x2 - 44},${y2} ${x2},${y2}`;
    }
    if (kind === 'return' || (kind === 'handoff' && from.x > to.x)) {
      const x1 = from.x - 3;
      const y1 = from.y + from.height * .62;
      const x2 = to.x + to.width + 7;
      const y2 = to.y + to.height * .4;
      const bend = Math.min(85, (x1 - x2) * .46);
      return `M${x1},${y1} C${x1 - bend},${y1} ${x2 + bend},${y2} ${x2},${y2}`;
    }
    const x = from.x + 31;
    return `M${x},${from.y + from.height + 3} V${to.y - 7}`;
  }

  function layerTag(layer, notation) {
    return `<span class="layer-tag" data-layer="${esc(layer)}">${esc(notation.layers[layer])}</span>`;
  }

  function effectLabel(key, notation, conditional = []) {
    return notation.effects[key] + (conditional.includes(key) ? '（依條件）' : '');
  }

  function effectTags(keys, notation, conditional, limit = keys.length) {
    const tags = keys.slice(0, limit).map(key =>
      `<span class="effect-tag" data-effect="${esc(key)}">${esc(effectLabel(key, notation, conditional))}</span>`);
    if (keys.length > limit) tags.push(`<span class="more-effects">+${keys.length - limit}</span>`);
    return tags.join('');
  }

  function draw(graph, index, svg, nodeList, selected, pending, notation, marked, decisionChoices) {
    svg.setAttribute('width', graph.width);
    svg.setAttribute('height', graph.height);
    const marker = (id, color) => `<marker id="${id}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L7 3.5 L0 7 Z" fill="${color}"/></marker>`;
    svg.innerHTML = `<defs>${marker('arrow', '#315e53')}${marker('arrow-summary', '#758b95')}${marker('arrow-handoff', '#9a682c')}${marker('arrow-muted', '#a5aeb9')}${marker('arrow-shared', '#64748b')}${marker('arrow-collapsed', '#2563eb')}</defs>` +
      graph.edges.map(edge => `<path class="edge ${edge.kind}${edge.sharedMerged?' shared-merged-edge':''}${edge.dim?' branch-muted':''}${edge.conditional?' conditional-edge':''}" data-contexts="${esc(JSON.stringify(edge.contexts||[]))}" data-condition="${esc(edge.condition||'')}" data-from="${esc(edge.from.path)}" data-to="${esc(edge.to.path)}" d="${edgePath(edge)}" marker-end="url(#${edge.dim ? 'arrow-muted' : edge.kind==='shared-collapsed' ? 'arrow-collapsed' : edge.kind.startsWith('shared-') ? 'arrow-shared' : edge.kind === 'summary' ? 'arrow-summary' : edge.kind === 'handoff' ? 'arrow-handoff' : 'arrow'})"><title>${esc((edge.label?edge.label+' · 收合依賴，非執行箭頭\n':'')+(edge.contexts||[]).map(c=>c.from+' → '+c.to).join('\n'))}</title></path>`).join('');

    const fragment = document.createDocumentFragment();
    for (const item of graph.nodes) {
      const { step, path } = item;
      const meta = index[step.node];
      const title = step.title || meta?.title;
      const code = item.sharedDefinition && meta?.tech===title ? '共用服務 · 展開實作' : step.code || meta?.tech || '';
      const choices = step.decision && !item.branchKey ? decisionChoices(step.decision) : [];
      const element = document.createElement('article');
      element.className = 'graph-node' + (selected === path || item.aliases?.includes(selected) ? ' selected' : '') + (item.open ? ' expanded' : '') + (item.review ? ' review-node' : '') + (choices.length || step.revisit ? ' decision-node' : '') + (step.handoff ? ' handoff-node' : '');
      element.dataset.path = path;
      if(item.aliases)element.dataset.occurrences=item.aliases.join(" ");
      if(item.inactiveAliases)element.dataset.inactiveOccurrences=item.inactiveAliases.join(" ");
      if(selected===path||item.aliases?.includes(selected))element.dataset.selectedOccurrence=selected;
      if(item.sharedDefinition){element.classList.add('shared-definition');element.dataset.sharedDefinition=item.sharedDefinition;element.dataset.collapsedCallers=(item.collapsedCallers||[]).map(c=>c.path).join(" ");}
      if(item.sharedDetail){element.classList.add('shared-detail-node');element.dataset.sharedDetail=item.sharedDetail;}
      if(item.branch)element.dataset.branch=item.branch;
      if(item.inactive)element.classList.add('branch-muted');
      if(item.branchKey)element.classList.add('decision-node','fork-node');
      if (step.code?.includes("→") || step.code?.includes("Stack 3")) element.classList.add("binding-node");
      if (["authorizeApi","initializeApi","confirmApi"].includes(step.decision)) element.classList.add("api-choice-node");
      element.dataset.system = ViewSystem.primary(meta);
      element.dataset.systems = ViewSystem.matches(meta).join(" ");
      element.style.setProperty('--left', item.x + 'px');
      element.style.setProperty('--top', item.y + 'px');
      element.style.setProperty('--width', item.width + 'px');
      element.style.setProperty('--height', item.height + 'px');
      const layer = marked && meta?.layer;
      const owner = meta?.system && notation.systems?.[meta.system];
      if (owner) element.setAttribute("aria-label", owner + " · " + title);
      const effects = layer ? meta.effects : [];
      const sequence = item.sharedDefinition ? '共用服務定義' : item.sharedDetail ? '實作參照' : item.review ? '研究檢視 · 非執行步驟' : String(item.number).padStart(2, '0');
      const label = [title, layer && notation.layers[layer], ...effects.map(key => effectLabel(key, notation, meta.conditional))].filter(Boolean).join('，');
      const loading = pending.has(path);
      const action = (step.detail || item.sharedDefinition)
        ? `aria-expanded="${item.open}" aria-label="${item.open ? '收合' : '展開'} ${esc(label)}"`
        : `aria-label="查看 ${esc(label)}"`;
      element.innerHTML = `<button class="node-action" type="button" ${action} ${loading ? 'aria-busy="true"' : ''}>
        <span class="card-content">
          <span class="card-heading"><span class="node-number" aria-hidden="true">${sequence}${item.branch?' · '+item.branch.toUpperCase():''}</span>${layer ? (owner ? `<span class="layer-tag explicit-owner" title="${esc(notation.layers[layer])}">${esc(owner)}</span>` : layerTag(layer, notation)) : ''}</span>
          <span class="node-text"><strong title="${esc(title)}">${esc(title)}</strong>${code ? `<code title="${esc(code)}">${esc(code)}</code>` : ''}</span>
          ${item.presentation?.lines?.length ? '<span class="canvas-preview">'+item.presentation.lines.map(x=>'<span title="'+esc(x)+'">'+esc(x)+'</span>').join('')+'</span>':''}
          ${effects.length ? `<span class="card-effects">${effectTags(effects, notation, meta.conditional, 2)}</span>` : ''}
        </span>
        ${step.detail || item.sharedDefinition ? `<span class="expand-sign" aria-hidden="true">${loading ? '…' : item.open ? '−' : '+'}</span>` : ''}
      </button>${(step.detail || item.sharedDefinition) && (step.node || code) ? '<button class="node-evidence" type="button" aria-label="技術細節與依據" title="技術細節與依據">i</button>' : ''}`;
      if(item.sharedDefinition&&item.callLinks?.length){
        const links=document.createElement('div');links.className='shared-call-links';
        links.setAttribute('role','group');links.setAttribute('aria-label','共用服務呼叫來源：實線已展開，虛線收合');
        for(const call of item.callLinks){
          const b=document.createElement('button');b.type='button';b.dataset.sharedCaller=call.path;
          b.className='shared-caller-link'+(call.collapsed?' is-collapsed':'')+(call.inactive?' is-inactive':'');
          b.textContent=call.label;b.title=(call.collapsed?'展開並定位：':'定位：')+call.path;
          b.setAttribute('aria-label',b.title);
          b.setAttribute('aria-current',String(selected===call.path));
          links.append(b);
        }
        element.append(links);
      }
      if (choices.length) {
        const controls = document.createElement('div');
        controls.className = 'decision-options';
        controls.setAttribute('role', 'group');
        controls.setAttribute('aria-label', title + '：選擇教學情境');
        for (const choice of choices) {
          const button = document.createElement('button');
          button.type = 'button';
          button.dataset.scenario = choice.id;
          button.setAttribute('aria-pressed', String(choice.active));
          button.textContent = choice.label;
          button.title = choice.scope;
          controls.append(button);
        }
        element.append(controls);
      }
      if(item.branchKey){
        const controls=document.createElement('div');controls.className='decision-options fork-options';
        controls.setAttribute('role','group');controls.setAttribute('aria-label',item.branchKey+'：所有路徑均保留');
        const labels={yes:'YES',no:'NO',unknown:'待查',approve:'Approve',reject:'Reject',sendBack:'Send Back',put:'yes · OP6',create:'no · OP1',existingException:'no · 有例外'};
        const candidates=item.branchAxis?decisionChoices(item.branchAxis):[];
        for(const value of item.branchValues){
          const button=document.createElement('button');button.type='button';button.dataset.branchChoice=value;
          button.setAttribute('aria-pressed',String(item.branchSelection===value));
          button.textContent=item.branchKey==='authorizationRequired'?(value==='yes'?'YES · 需要核決':'NO · 不需核決'):labels[value]||value;
          if(item.branchKey==='menuInitiation'&&item.branchAxis==='menuInitiation')button.textContent=value==='yes'?'YES · captureForm':'NO · initiate';
          const candidate=candidates.find(c=>c.value===value);
          if(candidate)button.dataset.scenario=candidate.id;
          button.title=item.branchKey+' = '+value+'；只改變選定路徑高亮';
          controls.append(button);
        }
        element.append(controls);
      }
      if (step.revisit) {
        const controls = document.createElement('div');
        controls.className = 'decision-options revisit-options';
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.revisit = step.revisit;
        button.textContent = '↶ 定位既有 Maker 送審流程';
        button.title = '僅移動畫布，不執行交易或建立新流程';
        controls.append(button);
        element.append(controls);
      }
      item.element = element;
      fragment.append(element);
    }
    nodeList.replaceChildren(fragment);
  }

  function targetButton(id, title) {
    return `<button type="button" data-record="${esc(id)}">${esc(title)}</button>`;
  }

  function record(id, node, evidence, index, notation) {
    const examples = (evidence.examples || []).map(example => `<div class="example">
      <h3>${esc(example.title)}</h3><table><thead><tr>${example.columns.map(field => `<th scope="col">${esc(field)}</th>`).join('')}</tr></thead>
      <tbody>${example.rows.map(row => `<tr>${row.map(value => `<td>${esc(value)}</td>`).join('')}</tr>`).join('')}</tbody></table>
      ${example.note ? `<p>${esc(example.note)}</p>` : ''}</div>`).join('');
    const info = evidence.execution;
    const execution = info ? `<section class="execution-facts"><h3>執行位置與效果</h3>
      <div class="execution-tags">${layerTag(info.layer, notation)}${effectTags(info.effects, notation, info.conditional)}</div>
      <p>${esc(info.basis)}</p></section>` : '';
    return `<p>${esc(node.desc)}</p>${evidence.system ? `<p class="system-label" data-system="${esc(evidence.system)}">${esc(notation.systems[evidence.system])}</p>` : ""}${execution}
      <dl class="facts">
        <dt>程式／資料表</dt><dd><code>${esc(evidence.tech)}</code></dd>
        <dt>證據</dt><dd>${esc(evidence.kind)} · ${esc(evidence.source)}</dd>
        ${evidence.note ? `<dt>研究界線</dt><dd>${esc(evidence.note)}</dd>` : ''}
      </dl>
      ${evidence.inp || evidence.out ? `<details><summary>輸入／輸出</summary><dl class="facts">
        ${evidence.inp ? `<dt>輸入</dt><dd>${esc(evidence.inp)}</dd>` : ''}
        ${evidence.out ? `<dt>輸出</dt><dd>${esc(evidence.out)}</dd>` : ''}</dl></details>` : ''}
      ${evidence.extra || examples ? `<details><summary>程式片段或教學資料</summary><div class="extra">${evidence.extra}${examples}</div></details>` : ''}
      ${node.children.length ? `<details><summary>${esc(relations[node.relation])}</summary><ul>${node.children.map(ref =>
        `<li>${targetButton(ref, index[ref].title)}</li>`).join('')}</ul></details>` : ''}
      ${node.related.length ? `<details><summary>相關參照</summary><ul>${node.related.map(ref =>
        `<li>${targetButton(ref, index[ref].title)}</li>`).join('')}</ul></details>` : ''}`;
  }

  function context(flow, index) {
    return (flow.summary ? `<p>${esc(flow.summary)}</p>` : '') +
      (flow.context?.length ? `<details><summary>實作與條件</summary><ul>${flow.context.map(id =>
        `<li>${targetButton(id, index[id].title)}</li>`).join('')}</ul></details>` : '');
  }

  function references(config, lineages, index) {
    return `<details open><summary>既有研究</summary><ul>${config.references.map(id =>
      `<li>${targetButton(id, index[id].title)}</li>`).join('')}</ul></details>
      <details><summary>欄位資料血緣</summary>${Object.entries(lineages).map(([field, item]) =>
        `<details><summary><code>${esc(field)}</code></summary><p>${esc(item.desc)}</p><ol>${item.steps.map(([id, label]) =>
          `<li>${targetButton(id, label)}</li>`).join('')}</ol></details>`).join('')}</details>`;
  }

  return { draw, esc, record, context, references };
})();
