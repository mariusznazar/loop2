import importlib.util, sys
from collections import Counter
sys.path.insert(0, "scripts")
spec = importlib.util.spec_from_file_location("gate", "scripts/test.py")
t = importlib.util.module_from_spec(spec); sys.modules["gate"] = t; spec.loader.exec_module(t)
c = Counter(s for p in t.PARTS.values() for s in p.node_shares)
print("every share once:", sorted(c) == list(range(t.NODE_SHARES)) and max(c.values()) == 1)
print("files", len(t.node_files(range(40))))
for n, p in t.PARTS.items():
    f = t.node_files(p.node_shares)
    print(n, len(f), [x[10:-9] for x in f if "carried" in x or "saved-game.test" in x])
