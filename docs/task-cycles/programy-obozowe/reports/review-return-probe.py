import subprocess,sys,time
R="wt/"
SIM="dist/browser/sim/"
V="dist/browser/view/"

import glob,re
S="tests/sim/";W="tests/view/"
RS=[S+x+".test.mjs" for x in ("camp-programs","fault-marks-kept","made-here-leaves","reset-scope")]+[W+x+".test.mjs" for x in ("page-reset-scope","standing-still","start-anew-window","page-restore")]
CS=[S+x+".test.mjs" for x in ("camp-programs","carried-decisions","carried-save","carried-versions","carried-outings","saved-game-made-here")]
NS=[W+x+".test.mjs" for x in ("carried-notice","page-carried-save","page-reset-scope")]
files=RS+CS+NS
print(len(files),files)
M=[
("Z baseline",SIM+"reset-scope.js","if (outingsEnd && !scope.programs && state.run)","if (outingsEnd && !scope.programs && state.run )",files),
("A characters reset drops copy",SIM+"reset-scope.js","if (outingsEnd && !scope.programs && state.run)","if (scope.maps && !scope.programs && state.run)",RS),
("B reset assigns kept program",SIM+"reset-scope.js","scope.characters || scope.programs ? {} : state.mapPrograms","scope.characters || scope.programs ? {} : keptName !== null ? { 1: nextProgramId - 1 } : state.mapPrograms",RS),
("C carry assigns kept program",SIM+"carried-save.js","""...assigned("mapPrograms", "map"),""","""...assigned("mapPrograms", "map"), ...(kept.name !== null && { 1: kept.nextProgramId - 1 }),""",CS),
("D carry drops copy after death",SIM+"carried-save.js","withCopyKept(programs, outings.copy)","withCopyKept(programs, outings.fate === 'death' ? null : outings.copy)",CS),
("E notice drops kept name",V+"carried-notice.js","if (report.keptProgram !== null)","if (false)",NS),
("F reset sentence drops kept name",V+"previous-save-lines.js","return keptName === null","return true",NS),
("G ready rule cannot be deleted",SIM+"programs.js","const edited = requireProgram(state, programId, \"editProgram\");","const edited = requireProgram(state, programId, \"editProgram\"); if (edited.kind === 'camp' && program.groups[0].rules.length === 0) program = edited.program;",["tests/sim/camp-programs.test.mjs"]),
]
for n,f,a,b,ts in M:
    s=open(R+f,encoding="utf-8",newline="").read()
    assert s.count(a)==1,(n,s.count(a))
    open(R+f,"w",encoding="utf-8",newline="").write(s.replace(a,b))
    t=time.time()
    try:
        r=subprocess.run(["node","--test","--test-concurrency=6","--test-reporter=tap"]+(ts or files),cwd=R,capture_output=True).stdout.decode("utf-8","replace")
    finally: open(R+f,"w",encoding="utf-8",newline="").write(s)
    bad=[l for l in r.splitlines() if re.match(r"\s*not ok",l)]
    print("##",n,"files ok/pass:",re.findall(r"^# pass (\d+)",r,re.M),"fail:",len(bad),round(time.time()-t),"s"); print("\n".join(bad[:8]),flush=True)
