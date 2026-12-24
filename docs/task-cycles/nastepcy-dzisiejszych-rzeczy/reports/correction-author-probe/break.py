"""Breaks the built game one way at a time, runs the tests of the invariants, puts the file back. Run in the worktree's root."""
import subprocess,sys,re
T=["action-coverage","doing-movements","gathering-movements","scene-props","fight-coverage","icons","icon-credits"]
CASES=[
 ("an action without a movement of its own row stands","dist/browser/sim/data/movements-doings.js",r'explore: \{ movements: "explore" \}','explore: { movements: "stand" }'),
 ("Idz walks in place of the ordinary step in another movement","dist/browser/sim/data/movements-doings.js",r'walkTo: \{ movements: \{ way: "run", place: "run" \} \}','walkTo: { movements: "wander" }'),
 ("two resources with one prop","dist/browser/sim/data/scene.js",r'file: "moss\.png"','file: "sticks.png"'),
]
for name,p,a,b in CASES:
    s=open(p,encoding="utf-8",newline="").read(); n=len(re.findall(a,s))
    if n!=1: print("NOT APPLIED",name,n); continue
    try:
        open(p,"w",encoding="utf-8",newline="").write(re.sub(a,b,s))
        r=subprocess.run(["node","--test","--test-concurrency=2",*[f"tests/view/{t}.test.mjs" for t in T]],capture_output=True,text=True,encoding="utf-8")
    finally: open(p,"w",encoding="utf-8",newline="").write(s)
    fails=sorted(set(l for l in r.stdout.splitlines() if l.startswith("✖") and "failing" not in l))
    print(name,"| exit",r.returncode); [print("   ",l.encode("ascii","replace").decode()) for l in fails]
