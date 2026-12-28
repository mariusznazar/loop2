import subprocess,re
F="dist/browser/sim/reset-scope.js"
T=["tests/sim/reset-scope.test.mjs","tests/view/start-anew-window.test.mjs"]
c="if (outingsEnd && !scope.programs && state.run)"
m="scope.characters || scope.programs ? {} : state.mapPrograms"
M=[("Z",c,c),("A",c,"if (scope.maps && !scope.programs && state.run)"),
("B-maps",m,"scope.characters || scope.programs ? {} : keptName !== null ? { 1: nextProgramId - 1 } : state.mapPrograms"),
("B-characters",m,"scope.characters && keptName !== null ? { 1: nextProgramId - 1 } : "+m)]
for n,a,b in M:
    s=open(F,encoding="utf-8",newline="").read(); assert s.count(a)==1,n
    open(F,"w",encoding="utf-8",newline="").write(s.replace(a,b))
    try: r=subprocess.run(["node","--test","--test-reporter=tap"]+T,capture_output=True).stdout.decode("utf-8","replace")
    finally: open(F,"w",encoding="utf-8",newline="").write(s)
    print("##",n,re.findall(r"^# (?:pass|fail) \d+",r,re.M),[l for l in r.splitlines() if re.match(r"\s*not ok",l)])
