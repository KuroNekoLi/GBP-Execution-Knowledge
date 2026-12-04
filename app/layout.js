'use strict';

const GraphLayout = (() => {
  const width = 320, column = width + 87, gap = 46;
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

  function compute(root, opened, flows, index = {}, marked = true, review = null, scenario = {}, presentation = null) {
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
    // Edges attached to a multi-route graph use collision-checked paths. Parent-to-child
    // enter is kept as before when it does not intersect any other card.
    const dagPaths=new Set(nodes.filter(n=>n.dag).map(n=>n.path));
    const insideDag=p=>p.split('/').some((_,i,a)=>dagPaths.has(a.slice(0,i+1).join('/')));
    for(const e of edges)if(e.route||(e.kind==='handoff'||e.kind==='return')&&(insideDag(e.from.path)||insideDag(e.to.path))){
      const points=routeEdge(e,nodes);
      if(points){e.points=points;right=Math.max(right,...points.map(p=>p.x+4));}
    }
    return {nodes,edges,width:right+4,height:y-gap+4};
  }
  return {compute,project,width,routeSelection};
})();
