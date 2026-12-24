import subprocess,shutil,re
def run(file,edits,tests,label):
    shutil.copy(file,'.runs/author/keep.js')
    t=open(file,encoding='utf-8').read()
    for a,b in edits:
        assert a in t,(label,a); t=t.replace(a,b,1)
    open(file,'w',encoding='utf-8',newline='').write(t)
    r=subprocess.run(['node','--test','--test-concurrency=2',*tests],capture_output=True,text=True,encoding='utf-8')
    shutil.copy('.runs/author/keep.js',file)
    out=r.stdout
    print('##',label,'exit',r.returncode)
    for l in sorted(set(x.strip() for x in out.splitlines() if x.startswith('✖') and 'failing' not in x or 'AssertionError' in x)): print('  ',l[:330])
D='dist/browser/sim/data/'; V='dist/browser/view/'
T=['tests/view/doing-movements.test.mjs']; S=['tests/view/scene-timeline.test.mjs']
import sys
M=open(D+'movements-doings.js',encoding='utf-8').read()
run(D+'movements-doings.js',[('    sense: { movements: "sense" },\n','')],T,'an action with no play')
run(D+'movements-doings.js',[('sense: { movements: "sense" }','sense: { movements: "wrap" }')],T,'an action with the movement of another')
run(D+'movements-doings.js',[('holds: { near: "dowsingRod" }','holds: { near: "hammer" }')],T,'an action with the thing of another')
run(D+'movements-doings.js',[('holds: { near: "dowsingRod" }','holds: { near: "dowsingRod", far: "hammer" }')],T,'a still image without a thing it holds')
a=M.index('const EMPTIES_SACK'); b=M[a:M.index('};',a)]
run(D+'movements-doings.js',[(b,b.replace('beatMs: 160','beatMs: 170'))],T,'Wyrzuć over a second')
run(D+'movements-doings.js',[(b,b.replace('images: [','images: [').replace('{ beats: 2 }','{ beats: 2, shift: { forward: 0.5, up: 0 } }'))],['tests/view/gathering-movements.test.mjs'],'a shift of half a pixel')
run(D+'scene.js',[('mageFaces: "right",\n    low','low')],S,'no side at the campfire') if 'mageFaces: "right",\n    low' in open(D+'scene.js',encoding='utf-8').read() else print('no pattern')
run(V+'scene-memory.js',[('?? place ?? null','?? null')],S,'the place turns nobody')
run(D+'scene.js',[('rightEdgeFaces: "right"','rightEdgeFaces: "left"')],S,'the wrong side at the edge')
