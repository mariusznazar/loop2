import subprocess,io
D="dist/browser/view/"
M=[("scene-memory.js","from: null, arrives: start }","from: null }"),
("scene-memory.js","stood.walk !== shown.walk","false"),
("scene-memory.js","reading.started ? null : memory.doing","memory.doing"),
("scene-memory.js","movement.repeats","true"),
("scene-memory.js","before.doing.endMinute === doing.endMinute","true"),
("scene-memory.js","start: last.start","start: before.start"),
("scene-memory.js","arrives: start + WALK_MS","arrives: start"),
("scene-memory.js","start + leftMs","start + 1e9"),
("scene-movement.js","arrives > kept.start &&",""),
("scene-movement.js",'choose("way").movement !== movement',"true"),
("scene-movement.js","kept.ends - start","kept.ends - kept.start"),
("scene-movement.js","kept.goesOn?.movement === movement","kept.goesOn"),
("scene-picture.js","- state.realMsCarry;",";"),
("scene-picture.js"," * state.pace",""),
("scene-timeline.js","instant.reducedMotion ? null : sinceStart(start, instant)","sinceStart(start, instant)"),
("scene-timeline.js","shown.arrives, data","0, data"),
]
for f,a,b in M:
    s=io.open(D+f,encoding="utf-8",newline="").read()
    if s.count(a)<1: print("ABSENT",f,a); continue
    io.open(D+f,"w",encoding="utf-8",newline="").write(s.replace(a,b))
    r=subprocess.run(["node","--test","tests/view/scene-described-movement.test.mjs"],capture_output=True)
    io.open(D+f,"w",encoding="utf-8",newline="").write(s)
    print("killed" if r.returncode else "SURVIVED",f,a)
