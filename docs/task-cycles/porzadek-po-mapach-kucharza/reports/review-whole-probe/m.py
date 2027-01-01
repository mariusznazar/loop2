import subprocess,io
def sub(p,a,b):
    t=open(p,encoding='utf-8',newline='').read(); assert a in t,(p,a); open(p,'w',encoding='utf-8',newline='').write(t.replace(a,b,1)); return t
def run(name,muts,test):
    saved=[(p,sub(p,a,b)) for p,a,b in muts]
    r=subprocess.run(['node','--test',test],capture_output=True,text=True,encoding='utf-8')
    print(name,'rc',r.returncode,[l for l in r.stdout.splitlines() if l.startswith('✖')][:4])
    for p,t in reversed(saved): open(p,'w',encoding='utf-8',newline='').write(t)
B='dist/browser/sim/body.js';V='dist/browser/view/body-row.js';C='balance/craftwork.mjs'
T='tests/view/broth-and-pemmican.test.mjs'
run('dish part plus',[(B,'healthRegainOf(dish, added) - healthRegainOf(null, added)','healthRegainOf(dish, added) + healthRegainOf(null, added)')],T)
run('rule changed once (x ranks)',[(B,'hastenedReturn(BALANCE.body.healthRegain, dish, "health") + added','hastenedReturn(BALANCE.body.healthRegain + added, dish, "health")')],T)
run('view own number',[(V,'healthRegainOfDish(dish, ranks)','0.2')],T)
run('view drops ranks',[(V,'healthRegainOf(null, ranks)','healthRegainOf(null, 0)')],T)
run('carcass no suppress',[(C,'couldEverDo({ kind: "dress", item: carcass }, archetype, mapId)','ARCHETYPES[archetype].predispositions.some((s)=>skillsGrowing("dress",carcass).includes(s))')],'tests/balance/meat-stock.test.mjs')
