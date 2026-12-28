# wires the cook into a copy of the game's data: python wire.py <copy> ; needs look/figure.json, prints the hands
import json,re,sys,os
sys.path.insert(0,'tools')
from fig import Fig,turned
R=sys.argv[1]+'/src/browser/sim/data/'
rd=lambda f:open(R+f,encoding='utf8',newline='').read()
def wr(f,s): open(R+f,'w',encoding='utf8',newline='').write(s)
def sub(f,a,b):
    s=rd(f); assert s.count(a)==1,(f,a,s.count(a)); wr(f,s.replace(a,b))
fg=json.load(open('look/figure.json')); 
s=json.dumps(fg).replace(json.dumps(fg['torso']['upright']['picture']),'COOK_PARTS')
sub('figures.ts','/** The characters, by their archetype. */','const COOK_PARTS = ARCHETYPE_LAYERS.cook.body.parts;\n\n/** The characters, by their archetype. */')
sub('figures.ts','  craftsman: {\n    drawnFacing','  cook: '+s+',\n  craftsman: {\n    drawnFacing')
sub('worn-things.ts','    craftsman: layersOf(','    cook: layersOf("cook", SCENE_MAGES.cook),\n    craftsman: layersOf(')
t=rd('scene.ts'); i=t.index('  craftsman: {\n    idle'); t=t[:i]+'  cook: {\n    idle: { first: 0, frames: 4 },\n    run: { first: 4, frames: 6 },\n    death: { first: 10, frames: 8 },\n  },\n'+t[i:]
i=t.index('  craftsman: {\n    standing'); t=t[:i]+'  cook: {\n    standing: { right: 8, left: 6, under: 12, width: 50, height: 58 },\n    lying: { right: -3, left: 0, under: 12, width: 72, height: 42 },\n  },\n'+t[i:]; wr('scene.ts',t)
a=rd('archetypes.ts'); m=re.search(r'\n  craftsman: \{.*?\n  \},',a,re.S); assert m
wr('archetypes.ts',a[:m.start()]+m.group(0).replace('craftsman','cook')+a[m.start():])
h=rd('ready-hands.ts'); rows=open('tools/cook-hands.ts',encoding='utf8').read()
k=Fig('cook'); out=[]; rowsl=json.loads(json.dumps([l for l in rows.strip().split('\n') if l.strip() and not l.startswith('//')])); n=0
for sh in ('idle','run','death'):
    for f in k.frames[sh]:
        T=f['parts']['torso'];tp=k.pts('torso',T['drawing']); o=tp['nearShoulder']; d=turned((o[0]-tp['base'][0],o[1]-tp['base'][1]),T.get('turns',0)); A=f['parts']['nearArm'];sh_=A.get('shift',[0,0]); p=k.pts('nearArm',A['drawing']); e=turned((p['hand'][0]-24,p['hand'][1]-20),A.get('turns',0))
        x,y=f['base'][0]+d[0]+sh_[0]+e[0],f['base'][1]+d[1]+sh_[1]+e[1]
        out.append('{ x: %d, y: %d, depth: %d, %s },'%(x,y,f.get('order',k.order).index('nearArm'),rowsl[n])); n+=1
sub('ready-hands.ts','    craftsman: [\n','    cook: [\n'+'\n'.join(out)+'\n    ],\n    craftsman: [\n')
open('look/cook-hands-out.txt','w').write('\n'.join(out))
