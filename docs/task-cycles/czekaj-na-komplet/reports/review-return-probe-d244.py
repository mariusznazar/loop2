p='.runs/review-return/dist/browser/sim/camp-minutes.js'
s=open(p,encoding='utf8',newline='').read()
a='leaveAtLeast },'
print(s.count(a))
s=s.replace(a,'leaveAtLeast: { ...leaveAtLeast, ...Object.fromEntries(Object.values(state.loops).filter((l) => l.waiting).flatMap((l) => l.program.tripPlan.take.map((t) => [t.item, t.count]))) } },',1)
open(p,'w',encoding='utf8',newline='').write(s)
