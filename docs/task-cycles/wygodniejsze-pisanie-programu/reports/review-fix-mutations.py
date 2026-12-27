import subprocess,re,glob
C="dist/browser/sim/program-check.js"
def rd(): return open(C,encoding="utf-8",newline="").read()
def wr(s): open(C,"w",encoding="utf-8",newline="").write(s)
s=rd()
M=[("K0 unmutated","",""),
("K1 kinds not told apart","const named = resources.get(kind);","const all = [...resources.values()].flatMap((x) => [...x]); const named = all.length ? new Set(all) : undefined;"),
("K2 held resources replace those of the map","new Set([...allowed, ...named])","named"),
("K3 group conditions not visited",None,None),
("K4 lists of conditions not visited",None,None),
("K5 actions not visited","visit(rule.action);",""),
("K6 second resource of a kind drops the first","(held.get(part.kind) ?? new Set()).add(part.resource)","new Set([part.resource])"),
("K7 any resource of any map",  "return named === undefined ? allowed : new Set([...allowed, ...named]);","return allowedResources(null);"),
]
i=s.index("function heldResources"); j=s.index("function editorReading")
part=s[i:j]
files=sorted(glob.glob("tests/sim/*program*.test.mjs")+glob.glob("tests/sim/absent*.test.mjs")+glob.glob("tests/sim/saved*.test.mjs")+glob.glob("tests/sim/gone*.test.mjs")+["tests/sim/copy.test.mjs","tests/view/program-copy.test.mjs"])
for n,a,b in M:
    if a is None:
        if n.startswith("K3"): q=part.replace("visit(group.condition);","")
        else: q=re.sub(r"part\.parts\.forEach\(visit\)","void 0",part)
        assert q!=part; t=s[:i]+q+s[j:]
    elif a: 
        assert s.count(a)==1,(n,s.count(a)); t=s.replace(a,b)
    else: t=s
    wr(t)
    try: r=subprocess.run(["node","--test","--test-reporter=tap","--test-concurrency=4"]+files,capture_output=True,encoding="utf-8",errors="replace")
    finally: wr(s)
    print(n,r.returncode,re.findall(r"^# (?:pass|fail) \d+",r.stdout,re.M),flush=True)
