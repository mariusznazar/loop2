import importlib.util, json, pathlib, sys

def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module

per_file = load("per_file", ".runs/task-cycles/testy-po-przegladzie/reports/executor-16-per_file.py")
sys.path.insert(0, "scripts")
gate = load("gate", "scripts/test.py")
files = gate.node_files(range(gate.NODE_SHARES))
runs = {}
for run in ("52573259825", "52570330065"):
    seconds = {}
    for part in (2, 3):
        _, total, _, unsure, n = per_file.attribute(f".runs/fix/ci/{run}-part{part}.log")
        seconds.update(total)
        print(run, part, "tests", n, "unsure", len(unsure), round(sum(u[1] for u in unsure) / 1000, 1), "s")
    runs[run] = seconds
    print("sum", round(sum(seconds.values())), "files", len(seconds))
merged = {**runs["52570330065"], **runs["52573259825"]}
print("today files", len(files), "without time", [f for f in files if f not in merged])
pathlib.Path(".runs/task-cycles/testy-po-przegladzie/reports/fix-seconds.json").write_text(json.dumps(runs))
for f, v in sorted(merged.items(), key=lambda x: -x[1])[:14]:
    print(f"{v:7.1f} {f}  other={runs['52570330065'].get(f, 0):.1f}")
