import re, sys
root = sys.argv[1]
task = open(root + "/.runs/task-cycles/mapy/task.md", encoding="utf-8").read()
log = open(root + "/foundations/decisions.md", encoding="utf-8").read()
gl = open(root + "/foundations/glossary.md", encoding="utf-8").read()
inv = open(root + "/foundations/invariants.md", encoding="utf-8").read()
norm = lambda s: re.sub(r"\s+", " ", s).strip()
lognorm = norm(log + gl + inv)
start = task.index("### Wpisy rzutowane, kt")
end = task.index("### Obecne decyzje bez zmiany")
part = task[start:end]
items = re.split(r"\n- „", part)[1:]
out = []
for it in items:
    title = it.split("”")[0]
    quote = "\n".join(l.strip()[1:].strip() if l.strip().startswith(">") else "" for l in it.splitlines())
    quote = norm(quote)
    sents = re.split(r"(?<=[.”])\s+(?=[A-Z„`])", quote)
    missing = [s for s in sents if s and norm(s) not in lognorm]
    out.append(f"## {title}\n sentences {len(sents)}, missing {len(missing)}\n" + "\n".join("  - " + m[:300] for m in missing))
open(root + "/.runs/planner/diff_entries.txt", "w", encoding="utf-8").write("\n".join(out))
print(len(items))
