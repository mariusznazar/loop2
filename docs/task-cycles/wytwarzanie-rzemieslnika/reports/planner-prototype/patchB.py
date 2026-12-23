import io,sys,re
R=sys.argv[1]+'/src/browser/sim/'
def rd(p): return io.open(R+p,encoding='utf-8',newline='').read()
def wr(p,t): io.open(R+p,'w',encoding='utf-8',newline='').write(t)
s=rd('data/skills.ts')
i=s.index('  toolmaking: {\n    name'); j=s.index('  // The five spell trees',i)
P=lambda xs:''.join('      { action: "craft", item: "%s" },\n'%x for x in xs)
fl=s.index('  flameSpell: {\n    name'); fe=s.index('  oneHandedCombat: {\n    name')
flame=s[fl:fe]
s=s[:i]+'''  toolcrafting: {
    name: "Wytwarzanie narzędzi",
    grownBy: [
%s    ],
    thresholds: [5, 12, 22, 35, 55, 80, 110, 145, 185],
  },
  clothmaking: {
    name: "Wytwarzanie ubrań",
    grownBy: [
%s    ],
    thresholds: [3, 8, 15, 25, 40, 60, 85, 115, 150, 190],
  },
'''%(P(['rope','stoneHatchet','hideCarrier']),P(['fiberCap','fiberTunic','fiberLeggings','leatherTunic','furTunic','hideShield']))+flame+s[j:]
s=s[:fl]+s[fe:]
k=s.index('  nimbleHands: {'); e=s.index('  },\n',s.index('preview',k))+5
b=s[k:e]
s=s[:k]+b.replace('nimbleHands','nimbleTools').replace('"toolmaking"','"toolcrafting"')+b.replace('nimbleHands','nimbleClothes').replace('"toolmaking"','"clothmaking"')+s[e:]
assert 'toolmaking' not in s
wr('data/skills.ts',s)
a=rd('data/archetypes.ts')
a=a.replace('      "flameSpell",\n','',1).replace('      "toolmaking",\n','      "flameSpell",\n',1).replace('      "weaponmaking",\n','      "weaponmaking",\n      "toolcrafting",\n      "clothmaking",\n',1); wr('data/archetypes.ts',a)
f=rd('data/former-names.ts')
print(f[-900:])
