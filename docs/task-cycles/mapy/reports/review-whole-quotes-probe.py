import re, subprocess, sys
pat = re.compile(r'decision: (D-\d+) "(.*)"')
def quotes(rev):
    out = subprocess.run(["git","grep","-h","decision: D-",rev,"--","tests/"],capture_output=True,text=True,encoding="utf-8").stdout
    s=set()
    for line in out.splitlines():
        m=pat.search(line)
        if m: s.add((m.group(1),m.group(2)))
    return s
base=quotes("d88545cf"); head=quotes("aa9188df")
dec=open("foundations/decisions.md",encoding="utf-8").read()
lost=[q for q in base-head if q[1] in dec]
with open(".runs/review-whole/lost-quotes.txt","w",encoding="utf-8") as f:
    for d,q in sorted(lost): f.write(f"{d} | {q}\n")
print(len(base),len(head),len(base-head),len(lost))
