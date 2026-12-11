"""Validate source files and regenerate small browser indexes."""
from pathlib import Path
import json
import re

DATA = Path(__file__).resolve().parents[1] / "data"
ID = re.compile(r"[A-Za-z0-9][A-Za-z0-9_-]*")
STEP_FIELDS = {"id", "node", "detail", "title", "code", "when", "decision", "handoff", "revisit", "branch", "shared"}


def read(name):
    path = DATA / f"{name}.js"
    script = re.fullmatch(r'registerData\("([^"]+)", (.*)\);\s*', path.read_text(), re.S)
    if not script or script[1] != name:
        raise ValueError(f"Expected registerData({name!r}, …) in {path}")
    return json.loads(script[2])


def write(name, value):
    encoded = json.dumps(value, ensure_ascii=False, indent=2)
    (DATA / f"{name}.js").write_text(f'registerData("{name}", {encoded});\n')


def valid_id(value):
    if not isinstance(value, str) or not ID.fullmatch(value):
        raise ValueError(f"Invalid ID: {value!r}")


notation = read("notation")


def execution_summary(record, node_id):
    if "execution" not in record:
        return {}
    info = record["execution"]
    required = {"layer", "effects", "basis"}
    if not isinstance(info, dict) or not required <= info.keys() <= required | {"conditional"}:
        raise ValueError(f"{node_id}: execution requires layer, effects, basis")
    effects = info["effects"]
    if info["layer"] not in notation["layers"]:
        raise ValueError(f"{node_id}: unknown execution layer")
    if not isinstance(effects, list) or any(not isinstance(k, str) or k not in notation["effects"] for k in effects):
        raise ValueError(f"{node_id}: unknown execution effect")
    if len(effects) != len(set(effects)):
        raise ValueError(f"{node_id}: duplicate execution effect")
    if any(not isinstance(text, str) or not text.strip() for text in
           (info["basis"], record.get("source"), record.get("kind"))):
        raise ValueError(f"{node_id}: execution needs basis, evidence kind and source")
    conditional = info.get("conditional", [])
    if (not isinstance(conditional, list) or any(k not in effects for k in conditional)
            or len(conditional) != len(set(conditional))):
        raise ValueError(f"{node_id}: conditional must list unique effects from this record")
    summary = {"layer": info["layer"], "effects": effects}
    if conditional:
        summary["conditional"] = conditional
    return summary


config = read("graph-root")
scenarios = config.get("scenarios") or [{"id": "default", "values": {}}]
scenario_ids = set()
value_domains = {}
for scenario in scenarios:
    valid_id(scenario["id"])
    if scenario["id"] in scenario_ids:
        raise ValueError(f"Duplicate scenario: {scenario['id']}")
    scenario_ids.add(scenario["id"])
    values = scenario["values"]
    if not isinstance(values, dict) or any(not isinstance(v, str) or not v for v in values.values()):
        raise ValueError(f"Invalid scenario values: {scenario['id']}")
    for key, value in values.items():
        valid_id(key)
        value_domains.setdefault(key, set()).add(value)
    if config.get("scenarios") and not all(isinstance(scenario.get(k), str) and scenario[k].strip() for k in ("label", "scope")):
        raise ValueError(f"Missing scenario label/scope: {scenario['id']}")
if config.get("defaultScenario", scenarios[0]["id"]) not in scenario_ids:
    raise ValueError("Unknown defaultScenario")
if len({tuple(sorted(s["values"].items())) for s in scenarios}) != len(scenarios):
    raise ValueError("Duplicate scenario values")
if any(set(s["values"]) != set(value_domains) for s in scenarios):
    raise ValueError("Scenario value keys must agree")

def included(step, scenario):
    return all(scenario["values"].get(k) == v for k, v in step.get("when", {}).items())

nodes = {}
catalog = {}
node_groups = {path.stem for path in (DATA / "nodes").glob("*.js")}
evidence_groups = {path.stem for path in (DATA / "evidence").glob("*.js")}
if node_groups != evidence_groups:
    raise ValueError("Missing node or evidence files for groups: " + ", ".join(sorted(node_groups ^ evidence_groups)))
for group in sorted(node_groups):
    records = read(f"nodes/{group}")
    evidence = read(f"evidence/{group}")
    if records.keys() != evidence.keys():
        raise ValueError(f"Node and evidence IDs differ in {group}")
    for node_id, node in records.items():
        valid_id(node_id)
        if node_id in nodes:
            raise ValueError(f"Duplicate research node: {node_id}")
        record = evidence[node_id]
        for key in ("title", "desc"):
            if not isinstance(node.get(key), str) or not node[key].strip():
                raise ValueError(f"{node_id}: missing {key}")
        for key in ("tech", "source", "kind"):
            if not isinstance(record.get(key), str) or not record[key].strip():
                raise ValueError(f"{node_id}: missing evidence {key}")
        for example in record.get("examples", []):
            columns = example.get("columns", [])
            if not columns or any(len(row) != len(columns) for row in example.get("rows", [])):
                raise ValueError(f"{node_id}: invalid example table: {example.get('title')}")
        if "system" in record and record["system"] not in notation["systems"]:
            raise ValueError(f"{node_id}: unknown system ownership")
        nodes[node_id] = node
        catalog[node_id] = {
            "group": group, "title": node["title"], "tech": evidence[node_id]["tech"],
            **execution_summary(evidence[node_id], node_id),
            **({"system": record["system"]} if "system" in record else {})
        }


def check_node(node_id):
    if node_id not in nodes:
        raise ValueError(f"Unknown research node: {node_id}")


for node in nodes.values():
    for ref in node["children"] + node["related"]:
        check_node(ref)
for lineage in read("lineage").values():
    for node_id, _ in lineage["steps"]:
        check_node(node_id)
for node_id in config.get("references", []):
    check_node(node_id)
if config.get("review"):
    check_node(config["review"])

shared_services = config.get("sharedServices", {})
for service_id, service in shared_services.items():
    valid_id(service_id)
    if not {"node", "details", "callerNodes"} <= set(service) <= {"node", "details", "callerNodes", "summary"} or not service["details"] or not service["callerNodes"]:
        raise ValueError(f"Invalid shared service: {service_id}")
    for node_id in [service["node"], *service["details"], *service["callerNodes"]]:
        check_node(node_id)
    if len(set([service["node"], *service["details"]])) != 1 + len(service["details"]):
        raise ValueError(f"Duplicate shared service definition card: {service_id}")
flows = {path.stem: read(f"flows/{path.stem}") for path in sorted((DATA / "flows").glob("*.js"))}
for flow_id, flow in flows.items():
    valid_id(flow_id)
    if not flow.get("steps"):
        raise ValueError(f"Empty flow: {flow_id}; omit detail until verified steps exist")
    keys = set()
    for step in flow["steps"]:
        unknown = step.keys() - STEP_FIELDS
        if unknown:
            raise ValueError(f"Unsupported step fields in {flow_id}: {', '.join(sorted(unknown))}")
        when = step.get("when", {})
        if not isinstance(when, dict) or any(k not in value_domains or not isinstance(v, str) or v not in value_domains[k] for k, v in when.items()):
            raise ValueError(f"Invalid condition: {flow_id}/{step.get('id')}")
        if "decision" in step and step["decision"] not in value_domains:
            raise ValueError(f"Unknown decision key: {flow_id}/{step['id']}")
        if "handoff" in step and (step["handoff"] is not True or flow_id != config["root"]):
            raise ValueError(f"Only root human handoff is supported: {flow_id}/{step['id']}")
        if "revisit" in step:
            valid_id(step["revisit"])
            if step.get("detail") or step.get("decision") or step is not flow["steps"][-1]:
                raise ValueError(f"Revisit must be a terminal leaf: {flow_id}/{step['id']}")
        key = step["id"]
        valid_id(key)
        if key in keys:
            raise ValueError(f"Duplicate step: {flow_id}/{key}")
        keys.add(key)
        if "node" in step:
            check_node(step["node"])
        elif not step.get("title"):
            raise ValueError(f"Missing title: {flow_id}/{key}")
        if "shared" in step:
            service = shared_services.get(step["shared"])
            if not service or step.get("node") not in service["callerNodes"] or step.get("decision"):
                raise ValueError(f"Invalid shared service call site: {flow_id}/{key}")
        if "detail" in step and step["detail"] not in flows:
            raise ValueError(f"Missing child flow: {step['detail']}")
    routes = flow.get("routes")
    if routes:
        if set(routes) != {"entry","edges","gates","returns"} or routes["entry"] not in keys:
            raise ValueError(f"Invalid routes: {flow_id}")
        edges, gates = routes["edges"], routes["gates"]
        if any(k not in keys or not isinstance(g.get("values"),list) or g["default"] not in g["values"] for k,g in gates.items()):
            raise ValueError(f"Invalid gate: {flow_id}")
        if any(len(edge) not in (2,3) or edge[0] not in keys or edge[1] not in keys or edge[0]==edge[1] for edge in edges):
            raise ValueError(f"Invalid route edge: {flow_id}")
        for a,b,*value in edges:
            if a in gates and (len(value)!=1 or value[0] not in gates[a]["values"]) or a not in gates and value:
                raise ValueError(f"Invalid condition: {flow_id}/{a}")
        if any(step.get("when") or step.get("branch") for step in flow["steps"]):
            raise ValueError(f"Routes cannot filter branches: {flow_id}")
        if any(k not in keys or any(e[0]==k for e in edges) for k in routes["returns"]):
            raise ValueError(f"Return must be terminal: {flow_id}")
        reached, active = set(), set()
        def walk_route(k):
            if k in active: raise ValueError(f"Route cycle: {flow_id}/{k}")
            if k in reached: return
            active.add(k)
            for e in edges:
                if e[0]==k: walk_route(e[1])
            active.remove(k)
            reached.add(k)
        walk_route(routes["entry"])
        if reached != keys: raise ValueError(f"Unreachable route: {flow_id} {keys-reached}")
    fork = flow.get("fork")
    if fork:
        ids = [step["id"] for step in flow["steps"]]
        if set(fork) != {"gateway", "join", "key", "values"} or fork["gateway"] not in ids or fork["join"] not in ids or fork["values"] != ["yes", "no"]:
            raise ValueError(f"Invalid fork: {flow_id}")
        g, j = ids.index(fork["gateway"]), ids.index(fork["join"])
        if g >= j or any(step.get("branch") not in fork["values"] for step in flow["steps"][g+1:j]) or any("branch" in step for step in flow["steps"][:g+1]+flow["steps"][j:]):
            raise ValueError(f"Invalid fork range: {flow_id}")
        for scenario in scenarios:
            for value in fork["values"]:
                if not any(step.get("branch") == value and included(step, scenario) for step in flow["steps"][g+1:j]):
                    raise ValueError(f"Empty branch: {flow_id}/{value}")
    elif any("branch" in step for step in flow["steps"]):
        raise ValueError(f"Branch outside fork: {flow_id}")
    for node_id in flow.get("context", []):
        check_node(node_id)

# Build a union index, but validate each selected execution route separately.
# A condition only filters steps; it never inserts an artificial execution edge.
flow_paths = {}
records_on_graph = {}
by_path = {}
flow_scenarios = {}
root = config["root"]
if root not in flows:
    raise ValueError(f"Missing root flow: {root}")
seen_source_steps = set()

def visit(flow_id, parent, ancestors, scenario):
    sid = scenario["id"]
    if flow_id in ancestors:
        raise ValueError(f"Circular graph detail: {flow_id} at {'/'.join(parent)} in {sid}")
    flow_paths.setdefault(flow_id, parent)
    flow_scenarios.setdefault(flow_id, [])
    if sid not in flow_scenarios[flow_id]:
        flow_scenarios[flow_id].append(sid)
    steps = [step for step in flows[flow_id]["steps"] if included(step, scenario)]
    if not steps:
        raise ValueError(f"Empty selected flow {flow_id} in {sid}")
    for step in steps:
        seen_source_steps.add((flow_id, step["id"]))
        path = [*parent, step["id"]]
        node_id = step.get("node")
        meta = catalog.get(node_id, {})
        key = tuple(path)
        item = by_path.setdefault(key, {
            "title": step.get("title") or meta["title"],
            "tech": step.get("code") or meta.get("tech", ""),
            "path": path, "node": node_id, "scenarios": [],
            **({"shared": step["shared"]} if "shared" in step else {})
        })
        if "revisit" in step:
            target = by_path.get((step["revisit"],))
            if not target or sid not in target["scenarios"] or path[0] == step["revisit"]:
                raise ValueError(f"Revisit target must be an earlier reachable root step: {'/'.join(path)}")
        if sid not in item["scenarios"]:
            item["scenarios"].append(sid)
        if node_id:
            records_on_graph.setdefault(node_id, path)
        if step.get("detail"):
            visit(step["detail"], path, ancestors | {flow_id}, scenario)

default = config.get("defaultScenario", scenarios[0]["id"])
for scenario in sorted(scenarios, key=lambda s: s["id"] != default):
    visit(root, [], set(), scenario)
unattached = flows.keys() - flow_paths.keys()
if unattached:
    raise ValueError("Flows missing from all routes: " + ", ".join(sorted(unattached)))
dead_steps = {(fid, s["id"]) for fid, flow in flows.items() for s in flow["steps"]} - seen_source_steps
if dead_steps:
    raise ValueError("Steps unreachable in all routes: " + str(sorted(dead_steps)))
for node_id, path in records_on_graph.items():
    catalog[node_id]["path"] = path

# Research records must remain reachable through site navigation.
reachable = set()
todo = list(config.get("references", [])) + list(records_on_graph)
if config.get("review"):
    todo.append(config["review"])
todo += [node_id for item in read("lineage").values() for node_id, _ in item["steps"]]
todo += [node_id for flow in flows.values() for node_id in flow.get("context", [])]
while todo:
    node_id = todo.pop()
    if node_id in reachable:
        continue
    reachable.add(node_id)
    todo.extend(nodes[node_id]["children"] + nodes[node_id]["related"])
if nodes.keys() - reachable:
    raise ValueError("Research records unreachable: " + ", ".join(sorted(nodes.keys() - reachable)))

step_index = list(by_path.values())
write("catalog", catalog)
write("flow-index", {"flows": flow_paths, "steps": step_index, "flowScenarios": flow_scenarios})
print(f"{len(flows)} 個流程、{len(step_index)} 個流程步驟、{len(catalog)} 個研究節點、{len(scenarios)} 個情境，引用完整。")
