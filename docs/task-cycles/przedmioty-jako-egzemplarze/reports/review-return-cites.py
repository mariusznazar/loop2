import re, subprocess, sys, collections
root = sys.argv[1]
ids = "22 23 144 145 179 311 379 380 451 457 458 461 467 469 470 471 472 473 474 475 476".split()
files = subprocess.run(["git","-C",root,"ls-files","tests","balance","src"],capture_output=True,text=True,encoding="utf-8").stdout.split()
out = collections.defaultdict(list)
for f in files:
    if f.endswith(".md"): continue
    try:
        lines = open(root+"/"+f,encoding="utf-8").read().split("\n")
    except Exception: continue
    title = None
    for i,l in enumerate(lines):
        m = re.match(r'^\s*(?:test|it)\(\s*["\'`](.*)', l)
        if m: title = m.group(1)[:200]
        elif re.match(r'^\s*(?:test|it)\(\s*$', l) and i+1 < len(lines): title = lines[i+1].strip()[:200]
        d = re.search(r'decision: D-(\d+) "(.*)"', l)
        if d and d.group(1) in ids:
            out[d.group(1)].append(f"{f}:{i+1} | {title} | {d.group(2)[:90]}")
with open(root+"/.runs/review-return/cites.txt","w",encoding="utf-8") as o:
    for k in ids:
        o.write(f"## D-{k} ({len(out[k])})\n")
        for x in out[k]: o.write(x+"\n")
print("ok")
