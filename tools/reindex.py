"""Validate source files and regenerate small browser indexes."""
from pathlib import Path
import json
import re

DATA = Path(__file__).resolve().parents[1] / "data"
ID = re.compile(r"[A-Za-z0-9][A-Za-z0-9_-]*")
STEP_FIELDS = {"id", "node", "detail", "title", "code"}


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
        nodes[node_id] = node
        catalog[node_id] = {
            "group": group, "title": node["title"], "tech": evidence[node_id]["tech"],
            **execution_summary(evidence[node_id], node_id)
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
        key = step["id"]
        valid_id(key)
        if key in keys:
            raise ValueError(f"Duplicate step: {flow_id}/{key}")
        keys.add(key)
        if "node" in step:
            check_node(step["node"])
        elif not step.get("title"):
            raise ValueError(f"Missing title: {flow_id}/{key}")
        if "detail" in step and step["detail"] not in flows:
            raise ValueError(f"Missing child flow: {step['detail']}")
    for node_id in flow.get("context", []):
        check_node(node_id)

# One canonical link per reusable flow and evidence record, in visual order.
flow_paths = {}
records_on_graph = {}
step_index = []
root = config["root"]
if root not in flows:
    raise ValueError(f"Missing root flow: {root}")


stack = [(root, [], frozenset())]
while stack:
    flow_id, parent, ancestors = stack.pop()
    if flow_id in ancestors:
        raise ValueError(f"Circular graph detail: {flow_id} at {'/'.join(parent)}")
    if flow_id in flow_paths:
        continue
    flow_paths[flow_id] = parent
    next_ancestors = ancestors | {flow_id}
    children = []
    for step in flows[flow_id]["steps"]:
        path = [*parent, step["id"]]
        node_id = step.get("node")
        meta = catalog.get(node_id, {})
        step_index.append({
            "title": step.get("title") or meta["title"],
            "tech": step.get("code") or meta.get("tech", ""),
            "path": path,
            "node": node_id
        })
        if node_id:
            records_on_graph.setdefault(node_id, path)
        if step.get("detail"):
            children.append((step["detail"], path, next_ancestors))
    stack.extend(reversed(children))

unattached = flows.keys() - flow_paths.keys()
if unattached:
    raise ValueError("Flows missing from root: " + ", ".join(sorted(unattached)))
for node_id, path in records_on_graph.items():
    catalog[node_id]["path"] = path

write("catalog", catalog)
write("flow-index", {"flows": flow_paths, "steps": step_index})
print(f"{len(flows)} 個流程、{len(step_index)} 個流程步驟、{len(catalog)} 個研究節點，引用完整。")
