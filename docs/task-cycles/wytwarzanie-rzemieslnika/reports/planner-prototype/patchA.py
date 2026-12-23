import io,sys,re
R=sys.argv[1]+'/src/browser/sim/'
def rd(p): return io.open(R+p,encoding='utf-8',newline='').read()
def wr(p,t): io.open(R+p,'w',encoding='utf-8',newline='').write(t)
def sub(t,a,b,n=1):
    assert t.count(a)>=1,(a[:60],t.count(a)); return t.replace(a,b,n)
s=rd('data/skills.ts')
W=['craft", item: "club','repair", item: "club','craft", item: "stoneKnife','craft", item: "spear','craft", item: "fangKnife','repair", item: "spear']
for w in W: s=sub(s,'      { action: "%s" },\n'%w,'')
s=sub(s,'  toolmaking: {\n    name','  weaponmaking: {\n    name: "Wytwarzanie broni",\n    grownBy: [\n'+''.join('      { action: "%s" },\n'%w for w in W)+'    ],\n    thresholds: [3, 8, 15, 25, 40, 60, 85, 115],\n  },\n  toolmaking: {\n    name')
for b in ('strongBinding','repair'):
    i=s.index('  %s: {\n    skill: "toolmaking"'%b); s=s[:i]+s[i:].replace('skill: "toolmaking"','skill: "weaponmaking"',1)
i=s.index('  strongBinding: {'); 
s=s[:i]+'''  nimbleWeapons: {
    skill: "weaponmaking",
    tier: 1,
    name: "Sprawne ręce",
    description: "Krótsze wytwarzanie broni",
    costs: [1, 2],
    effect: { kind: "grownDuration", actions: ["craft"], amount: 2 },
    preview: { base: 0, step: 2, unit: "min krócej" },
  },
  keenEdge: {
    skill: "weaponmaking",
    tier: 6,
    name: "Ostra krawędź",
    description: "Wytwarzana broń",
    costs: [2],
    effect: { kind: "fuel", amount: 0 },
  },
'''+s[i:]
wr('data/skills.ts',s)
a=rd('data/archetypes.ts')
a=sub(a,'      "dodging",\n      "tending",\n    ],','      "dodging",\n      "tending",\n      "weaponmaking",\n    ],'); wr('data/archetypes.ts',a)
c=rd('data/actions.ts'); c=sub(c,'skill: "toolmaking"','skill: "weaponmaking"'); wr('data/actions.ts',c)
