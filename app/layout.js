'use strict';

const GraphLayout = (() => {
  const width = 320, column = width + 87, gap = 46, sharedHeight = 188;
  function project(flow, scenario = {}) {
    return flow.steps.filter(step => Object.entries(step.when || {}).every(([k, v]) => scenario[k] === v))
      .map(step => step.decision && !step.code ? { ...step, code: scenario[step.decision] === 'unknown' ? step.decision + '：待查 (unknown 示意)' : step.decision + ' = ' + (scenario[step.decision] ?? '待查') } : step);
  }
  function routeSelection(flow,parentPath,scenario) {
    const r=flow.routes, chosen={}, reach=new Set([r.entry]), rank={[r.entry]:0};
    for(const [id,g] of Object.entries(r.gates)){
      const value=scenario.branchFocus?.[parentPath+'/'+id]??scenario[g.axis]??g.default;
      chosen[id]=g.values.includes(value)?value:g.default;
    }
    // Fixed point is bounded by the validated acyclic route graph.
    for(let i=0;i<flow.steps.length;i++){
      for(const [a,b,value] of r.edges){
        if(rank[a]!==undefined)rank[b]=Math.max(rank[b]??0,rank[a]+1);
        if(reach.has(a)&&(value===undefined||chosen[a]===value))reach.add(b);
      }
    }
    return {chosen,reach,rank};
  }

  // Orthogonal route for a DAG edge. Candidate corridors lie outside cards.
  // Return and summary edges keep their original meaning, even if rerouted.
  function routeEdge(e,nodes){
    const a=e.from,b=e.to;
    const start={x:a.x+31,y:a.y+a.height+3},end={x:b.x+31,y:b.y-7};
    const obs=nodes.filter(n=>n!==a&&n!==b).map(n=>({l:n.x+1,r:n.x+n.width-1,t:n.y+1,b:n.y+n.height-1}));
    const clear=(p,q)=>!obs.some(o=>p.x===q.x?p.x>o.l&&p.x<o.r&&Math.min(p.y,q.y)<o.b&&Math.max(p.y,q.y)>o.t:p.y>o.t&&p.y<o.b&&Math.min(p.x,q.x)<o.r&&Math.max(p.x,q.x)>o.l);
    const test=ps=>ps.every((p,i)=>!i||clear(ps[i-1],p));
    const pt=(x,y)=>({x,y});
    const xCandidates=[...new Set([start.x,end.x,a.x-18,a.x+a.width+18,b.x-18,b.x+b.width+18,...nodes.map(n=>n.x-18),...nodes.map(n=>n.x+n.width+18)])].filter(x=>x>=0).sort((x,y)=>Math.abs(x-start.x)+Math.abs(x-end.x)-Math.abs(y-start.x)-Math.abs(y-end.x));
    // Preserve adjacent vertical execution arrows, including canonical cards.
    if(a.x===b.x&&end.y>=start.y&&test([start,end]))return [start,end];
    if(e.sharedMerged||e.kind==='shared-collapsed'){
      const side=(n,right)=>pt(right?n.x+n.width+3:n.x-3,n.y+n.height*.5);
      const sp=side(a,b.x>=a.x),tp=side(b,a.x>=b.x);
      const sx=sp.x+(b.x>=a.x?18:-18),tx=tp.x+(a.x>=b.x?18:-18);
      for(const x of [...new Set([sx,tx,...xCandidates])]){
        const ps=[sp,pt(sx,sp.y),pt(x,sp.y),pt(x,tp.y),pt(tx,tp.y),tp];
        if(test(ps))return ps;
      }
    }
    const sY=start.y+12,tY=end.y-12;
    const simple=[start,pt(start.x,sY),pt(end.x,sY),end];
    if(end.y>=sY&&test(simple))return simple;
    for(const x of xCandidates){
      const ps=[start,pt(start.x,sY),pt(x,sY),pt(x,tY),pt(end.x,tY),end];
      if(test(ps))return ps;
    }
    // Side ports handle a row containing cards of unequal height or nested child flows.
    const ports=(n,out)=>[
      {p:pt(n.x-3,n.y+n.height*.5),q:pt(n.x-18,n.y+n.height*.5)},
      {p:pt(n.x+n.width+3,n.y+n.height*.5),q:pt(n.x+n.width+18,n.y+n.height*.5)},
      {p:out?start:end,q:pt(out?start.x:end.x,out?sY:tY)}
    ];
    for(const s of ports(a,true))for(const t of ports(b,false)){
      for(const x of xCandidates){
        const ps=[s.p,s.q,pt(x,s.q.y),pt(x,t.q.y),t.q,t.p];
        if(test(ps))return ps;
      }
      const ys=[sY,tY,...nodes.map(n=>n.y-18),...nodes.map(n=>n.y+n.height+18)];
      for(const y of ys){
        const ps=[s.p,s.q,pt(s.q.x,y),pt(t.q.x,y),t.q,t.p];
        if(test(ps))return ps;
      }
    }
    // Grid search in gutters, only if simple routes cannot avoid obstacles.
    const xs=[...new Set([start.x,end.x,...xCandidates])].sort((a,b)=>a-b);
    const ys=[...new Set([start.y,end.y,sY,tY,...nodes.flatMap(n=>[n.y-12,n.y+n.height+12])])].sort((a,b)=>a-b);
    const sx=xs.indexOf(start.x),sy=ys.indexOf(start.y),tx=xs.indexOf(end.x),ty=ys.indexOf(end.y);
    const k=(x,y)=>y*xs.length+x,begin=k(sx,sy),finish=k(tx,ty),queue=[[sx,sy]],prev=new Map([[begin,null]]);
    for(let i=0;i<queue.length;i++){
      const [x,y]=queue[i],id=k(x,y);if(id===finish)break;
      for(const [nx,ny] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]){
        if(nx<0||ny<0||nx>=xs.length||ny>=ys.length||prev.has(k(nx,ny)))continue;
        if(!clear(pt(xs[x],ys[y]),pt(xs[nx],ys[ny])))continue;
        prev.set(k(nx,ny),id);queue.push([nx,ny]);
      }
    }
    if(prev.has(finish)){
      const ps=[];for(let id=finish;id!==null;id=prev.get(id))ps.push(pt(xs[id%xs.length],ys[Math.floor(id/xs.length)]));
      return ps.reverse();
    }
    return null;
  }

  function compute(root, opened, flows, index = {}, marked = true, review = null, scenario = {}, presentation = null, sharedServices = {}, sharedIndex = []) {
    const nodes = [], edges = [];
    let y = 0, right = 0;
    const requirement = scenario.authorizationRequired || 'yes';
    const initPath='maker-create/bpm-'+scenario.initializeApi;
    const init=flows.get(scenario.initializeApi==='100000'?'maker-create-v2':'maker-create');
    const confPath='maker-submit/bpm-'+scenario.confirmApi+(scenario.confirmApi==='100030'?'/confirm-bpm':'');
    const conf=flows.get(scenario.confirmApi==='100030'?'confirm-op10':'confirm');
    const initOk=!init?.routes||routeSelection(init,initPath,scenario).reach.has('end');
    const confOk=!conf?.routes||routeSelection(conf,confPath,scenario).reach.has('end');
    function inactive(path, inherited) {
      return !!inherited || (!initOk && /^(maker-submit|checker|authorize|maker-rework)(\/|$)/.test(path))
        || (!initOk && /^maker-create\/(form|summary)$/.test(path))
        || ((requirement === 'no'||!confOk) && /^(checker|authorize|maker-rework)(\/|$)/.test(path));
    }
    function edge(from,to,kind,condition,enabled=true) {
      if(!to)return;
      const conditional = to.path === 'checker' || to.path==='maker-submit' || to.path==='maker-create/form';
      const dim = !!(from.inactive || to.inactive || !enabled);
      edges.push({from,to,kind,dim,conditional,condition,route:!!(from.dag||to.dag||kind==='dag')});
    }
    function place(item) {
      item.y=y; nodes.push(item); right=Math.max(right,item.x+width); y+=item.height+gap;
    }
    function makeLane(flow,parentPath,depth,offset,inherited=false){
      return project(flow,scenario).map((step,i)=>{
        const path=parentPath?parentPath+'/'+step.id:step.id;
        const gate=flow.routes?.gates[step.id];
        const item={step,path,x:depth*column+offset,depth,number:i+1,flow,width,inactive:inactive(path,inherited),
          height:(marked&&index[step.node]?.layer?(index[step.node].effects.length?128:98):76)+(["authorizeApi","initializeApi","confirmApi"].includes(step.decision)?84:step.decision||step.revisit||gate?46:0)};
        item.open=!!step.detail&&opened.has(path)&&flows.has(step.detail);
        if(step.shared&&sharedServices[step.shared])item.height=sharedHeight;
        item.presentation=presentation?.(item,{initOk,confOk})||null;
        if(item.presentation?.lines?.length)item.height+=item.presentation.lines.length*19+9;
        return item;
      });
    }
    function runLane(lane,continuation,offset) {
      for(let i=0;i<lane.length;i++){
        const item=lane[i],next=lane[i+1],target=next||continuation;
        item.successor=target;place(item);
        if(next&&!(next.step.handoff&&item.open))edge(item,next,next.step.handoff?'handoff':item.open?'summary':'next');
        if(item.open){
          const first=runFlow(item.step.detail,item.path,item.depth+1,target,offset,item.inactive);
          edge(item,first,'enter');
        }else if(!next&&target){
          edge(item,target,target.step.handoff?'handoff':target.x===item.x?'next':'return');
        }
      }
    }
    function runFlow(flowId,parentPath,depth,continuation,offset=0,inherited=false){
      const flow=flows.get(flowId),lane=makeLane(flow,parentPath,depth,offset,inherited);
      if(!flow.routes){runLane(lane,continuation,offset);return lane[0];}
      const r=flow.routes,{chosen,reach,rank}=routeSelection(flow,parentPath,scenario);
      const by=new Map(lane.map(x=>[x.step.id,x]));
      const bands=new Map();
      for(const item of lane){
        const id=item.step.id,g=r.gates[id];
        item.dag=true;item.inactive=inactive(item.path,inherited||!reach.has(id));
        item.rank=rank[id];
        if(g){item.branchKey=g.key;item.branchAxis=g.axis;item.branchValues=g.values;item.branchSelection=chosen[id];}
        const incoming=r.edges.filter(e=>e[1]===id&&e[2]!==undefined);
        if(incoming.length===1)item.branch=incoming[0][2];
        if(!bands.has(item.rank))bands.set(item.rank,[]);
        bands.get(item.rank).push(item);
      }
      const entry=by.get(r.entry);
      // Rank layers retain independent branch columns and use measured width for expanded descendants.
      for(const rankId of [...bands.keys()].sort((a,b)=>a-b)){
        const items=bands.get(rankId),start=y;let bottom=y;
        // Place sibling branches first, independent of open descendants.
        // Expanded children occupy separate vertical bands below this sibling row.
        for(let i=0;i<items.length;i++){
          const item=items[i];y=start;item.x=depth*column+offset+i*column;
          place(item);bottom=Math.max(bottom,y);
        }
        y=bottom;
        for(let i=0;i<items.length;i++){
          const item=items[i],localOffset=offset+i*column;
          const outgoing=r.edges.filter(e=>e[0]===item.step.id);
          const target=outgoing.length===1?by.get(outgoing[0][1]):r.returns.includes(item.step.id)?continuation:null;
          item.successor=target;
          if(item.open){
            const child=runFlow(item.step.detail,item.path,depth+1,target,localOffset,item.inactive);
            edge(item,child,'enter');
          }else if(!outgoing.length&&target){
            edge(item,target,target.step.handoff?'handoff':target.x===item.x?'next':'return');
          }
        }
      }
      for(const [a,b,value] of r.edges){
        const from=by.get(a),to=by.get(b);
        const kind=value!==undefined?'fork':r.edges.filter(e=>e[1]===b).length>1?'join':from.open?'summary':'dag';
        edge(from,to,kind,value,value===undefined||chosen[a]===value);
      }
      return entry;
    }
    runFlow(root,'',0,null);
    if(review){
      const item={step:{node:review},path:'@review',x:0,y:y+12,depth:0,width,height:90,review:true};
      nodes.push(item);right=Math.max(right,width);y=item.y+item.height+gap;
    }
    // The logical execution graph remains intact. Only the visual projection
    // contracts identical service definitions and identical opened detail subtrees.
    const logicalNodes=nodes.slice(),logicalEdges=edges.slice(),alias=new Map(),visualCopies=new Map();
    const preferred=scenario.sharedFocusPath||'';
    const definitions=[];
    const byOccurrence=new Map(logicalNodes.map(n=>[n.path,n]));
    const stageNames={'maker-create':'Initialize','maker-submit':'Confirm','authorize':'Authorize'};
    const stageLabel=path=>{
      const parts=path.split('/'),api=parts[1]?.match(/^bpm-(\d+)$/)?.[1];
      return (stageNames[parts[0]]||parts[0])+(api?' '+api:'');
    };
    for(const [id,definition] of Object.entries(sharedServices)){
      const callers=logicalNodes.filter(n=>n.step.shared===id);
      if(!callers.length)continue;
      const path='@shared/'+id;
      const collapsed=[];
      for(const entry of sharedIndex.filter(e=>e.shared===id)){
        const occurrence=entry.path.join('/');
        if(byOccurrence.has(occurrence))continue;
        const parts=entry.path.slice();
        let source=null;
        while(parts.length>1){
          parts.pop();
          const candidate=byOccurrence.get(parts.join('/'));
          if(candidate&&!candidate.open&&candidate.step.detail){source=candidate;break;}
        }
        if(source)collapsed.push({source,path:occurrence,label:stageLabel(occurrence)});
      }
      const callLinks=[
        ...callers.map(n=>({path:n.path,label:stageLabel(n.path),collapsed:false,inactive:n.inactive})),
        ...collapsed.map(c=>({path:c.path,label:c.label,collapsed:true}))
      ].sort((a,b)=>['Initialize','Confirm','Authorize'].indexOf(a.label.split(' ')[0])-['Initialize','Confirm','Authorize'].indexOf(b.label.split(' ')[0]));
      const anchor=callers[0];
      const item={step:{node:definition.node},path,x:anchor.x,y:anchor.y,width,height:sharedHeight,
        sharedDefinition:id,sharedCallers:callers.map(n=>n.path),collapsedCallers:collapsed,callLinks,
        sharedContexts:callers.map(n=>({path:n.path,node:n.step.node,detail:n.step.detail,inactive:n.inactive,open:n.open})),
        aliases:callers.map(n=>n.path),inactiveAliases:callers.filter(n=>n.inactive).map(n=>n.path),
        open:opened.has(path)||callers.some(n=>n.open),inactive:callers.every(n=>n.inactive),
        presentation:{lines:[definition.summary||'共用服務定義',callers.length+' / '+callLinks.length+' 呼叫已展開 · 點來源定位']}};
      definitions.push({item,definition});
      callers.forEach(n=>alias.set(n.path,item));
      // Identical detail flow definitions can be drawn once. Preserve all
      // occurrence paths as aliases, and keep different contextual flows separate.
      const groups=new Map();
      for(const caller of callers.filter(n=>n.open&&n.step.detail)){
        const group=groups.get(caller.step.detail)||[];
        group.push(caller);groups.set(caller.step.detail,group);
      }
      for(const group of groups.values()){
        if(group.length<2)continue;
        group.sort((a,b)=>Number(preferred===b.path||preferred.startsWith(b.path+'/'))-Number(preferred===a.path||preferred.startsWith(a.path+'/')));
        const rep=group[0];
        for(const other of group.slice(1)){
          for(const child of logicalNodes.filter(n=>n.path.startsWith(other.path+'/'))){
            const original=logicalNodes.find(n=>n.path===rep.path+child.path.slice(other.path.length));
            if(!original)continue;
            const counterpart=visualCopies.get(original.path)||{...original};
            visualCopies.set(original.path,counterpart);
            counterpart.aliases=[...(counterpart.aliases||[counterpart.path]),child.path];
            counterpart.inactiveAliases=[...(counterpart.inactiveAliases||(counterpart.inactive?[counterpart.path]:[])),...(child.inactive?[child.path]:[])];
            counterpart.inactive=counterpart.inactive&&child.inactive;
            alias.set(child.path,counterpart);
          }
        }
      }
    }
    if(definitions.length){
      const kept=logicalNodes.filter(n=>!alias.has(n.path)).map(n=>visualCopies.get(n.path)||n);
      nodes.length=0;nodes.push(...kept,...definitions.map(x=>x.item));
      for(const {item,definition} of definitions){
        if(!opened.has(item.path))continue;
        const h=definition.details.length*(88+gap);
        const sy=item.y+item.height+gap;
        let sx=item.x+column;
        while(nodes.some(n=>sx<n.x+n.width+18&&n.x-18<sx+width&&sy<n.y+n.height+18&&n.y-18<sy+h))sx+=column;
        let last=item;
        for(const [i,node] of definition.details.entries()){
          const child={step:{node},path:item.path+'/'+node,x:sx,y:sy+i*(88+gap),width,height:88,
            sharedDetail:item.sharedDefinition,number:i+1,inactive:item.inactive};
          nodes.push(child);edges.push({from:last,to:child,kind:'shared-detail',dim:item.inactive,route:true});last=child;
        }
      }
      const detailEdges=edges.slice(logicalEdges.length);
      edges.length=0;
      const seen=new Map();
      for(const e of logicalEdges){
        const from=alias.get(e.from.path)||visualCopies.get(e.from.path)||e.from,to=alias.get(e.to.path)||visualCopies.get(e.to.path)||e.to;
        if(from===to)continue;
        const changed=from!==e.from||to!==e.to;
        const key=[from.path,to.path,e.kind,e.condition||''].join('|');
        const context={from:e.from.path,to:e.to.path,dim:e.dim};
        if(seen.has(key)){const old=seen.get(key);old.contexts.push(context);old.dim=old.dim&&e.dim;continue;}
        const mapped={...e,from,to,contexts:[context],route:true,sharedMerged:changed};
        seen.set(key,mapped);edges.push(mapped);
      }
      edges.push(...detailEdges);
      // Collapsed API dependencies are visual summaries only, not execution edges.
      for(const {item} of definitions){
        const groups=new Map();
        for(const c of item.collapsedCallers){
          const from=alias.get(c.source.path)||visualCopies.get(c.source.path)||c.source;
          if(from===item)continue;
          const group=groups.get(from.path)||{from,to:item,kind:'shared-collapsed',route:true,dim:false,contexts:[],labels:new Set()};
          group.contexts.push({from:c.source.path,to:c.path,collapsed:true});
          group.labels.add(c.label);
          groups.set(from.path,group);
        }
        for(const group of groups.values()){
          group.label=[...group.labels].join('、')+'（收合）';
          delete group.labels;
          edges.push(group);
        }
      }
      for(const n of nodes){right=Math.max(right,n.x+n.width);y=Math.max(y,n.y+n.height+gap);}
    }
    // Edges attached to a multi-route graph use collision-checked paths. Parent-to-child
    // enter is kept as before when it does not intersect any other card.
    const dagPaths=new Set(nodes.filter(n=>n.dag).map(n=>n.path));
    const insideDag=p=>p.split('/').some((_,i,a)=>dagPaths.has(a.slice(0,i+1).join('/')));
    for(const e of edges)if(e.route||(e.kind==='handoff'||e.kind==='return')&&(insideDag(e.from.path)||insideDag(e.to.path))){
      const points=routeEdge(e,nodes);
      if(points){e.points=points;right=Math.max(right,...points.map(p=>p.x+4));}
    }
    return {nodes,edges,logicalNodes,logicalEdges,width:right+4,height:y-gap+4};
  }
  return {compute,project,width,routeSelection};
})();
