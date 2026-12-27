import subprocess,re,glob
A="dist/browser/view/action-suggestion.js"; C="dist/browser/view/condition-edits.js"
def rd(p): return open(p,encoding="utf-8",newline="").read()
def wr(p,s): open(p,"w",encoding="utf-8",newline="").write(s)
M=[
("baseline",A,"",""),
("control: suggestions never end",A,"suggesting: false, group: null","group: null"),
("M1 edit of a rule reaches every rule with equal content",C,"group.rules.map((each, at) => (at === index ? rule : each))","group.rules.map((each, at) => (at === index ? rule : JSON.stringify([each.condition, each.action]) === JSON.stringify([group.rules[index].condition, group.rules[index].action]) ? { ...rule, id: each.id } : each))"),
("M2 click on the held action never starts from the condition's thing",A,"const started = actionOn(value, before.thing);","const started = program.groups.find((g) => g.id === groupId).rules[index].action.kind === value ? null : actionOn(value, before.thing);"),
("M3 a pick of another thing forgets the condition's thing",A,"suggesting: false, group: null });","suggesting: false, group: null, ...(field === \"action\" ? {} : { thing: null }) });"),
]
files=sorted(glob.glob("tests/view/*.test.mjs"))
for n,p,a,b in M:
    s=rd(p)
    if a:
        assert s.count(a)==1,n
        wr(p,s.replace(a,b))
    try:
        r=subprocess.run(["node","--test","--test-reporter=tap","--test-concurrency=4"]+files,capture_output=True,encoding="utf-8",errors="replace")
    finally: wr(p,s)
    print(n.encode("ascii","replace").decode(), r.returncode, re.findall(r"^# (?:tests|pass|fail) \d+",r.stdout,re.M),flush=True)
    for x in re.findall(r"^not ok .*",r.stdout,re.M)[:6]: print("   ",ascii(x),flush=True)
