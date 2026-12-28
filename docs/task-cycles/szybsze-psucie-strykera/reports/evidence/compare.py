"""usage: compare.py old.json new.json — compares the status of every mutant by place and replacement."""
import json, sys, collections
def load(p):
    out = {}
    for f, d in json.load(open(p, encoding="utf-8"))["files"].items():
        for m in d["mutants"]:
            l = m["location"]
            k = (f, l["start"]["line"], l["start"]["column"], l["end"]["line"], l["end"]["column"], m["mutatorName"], m.get("replacement"))
            assert k not in out, k
            out[k] = (m["status"], m.get("statusReason", ""))
    return out
a, b = load(sys.argv[1]), load(sys.argv[2])
print("mutants", len(a), len(b), "same set", a.keys() == b.keys())
print("old", dict(collections.Counter(v[0] for v in a.values())))
print("new", dict(collections.Counter(v[0] for v in b.values())))
bad = [(k, a.get(k), b.get(k)) for k in a.keys() | b.keys() if a.get(k, [0])[0] != b.get(k, [1])[0]]
print("different status", len(bad)); [print(x) for x in bad]
