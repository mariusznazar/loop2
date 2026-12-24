import subprocess
R='copy/dist/browser/'
M=[
('burn after act: fire skipped in stunned turn (D-140)','sim/combat-spells.js','if (burn !== undefined) {','if (burn !== undefined && stun === undefined) {'),
('slowing not counted in stunned turn (D-140)','sim/combat-spells.js','takesNext: !slow.takesNext','takesNext: stun === undefined ? !slow.takesNext : slow.takesNext'),
('effects for spells alone (D-580)','sim/combat-spells.js','if (leaves === undefined)','if (leaves === undefined || !isCombatSpell(kind))'),
('weaker replaces (D-144)','sim/combat.js','weakening === 0 || weakening < fight.pendingReduction','weakening === 0'),
('recast never refused (D-582, D-309)','sim/program.js','leaves?.recast === "refused"','leaves?.recast === "never"'),
('Podsycenie lights nothing fed (D-581)','sim/combat-spells.js','turns: burn.turns + fed','turns: burn.turns'),
('brittle ice always (D-581)','sim/combat-spells.js','(slow ? skillBonus','(true ? skillBonus'),
('burn sentence left out (D-147)','view/combat-line.js','płonie','pali się'),
('any creature proves nothing (D-548)','sim/completed-understanding.js','attackedByAny','attackedByNone'),
('bear spells by any attack (D-121)','sim/data/actions.js',None,None),
('ember tree tier (D-496)','sim/data/skills.js',None,None),
]
T=['tests/sim/'+x+'.test.mjs' for x in 'combat-effects effect-spells effect-branches weakening combat-discovery completed-understanding carried-combat-set spells-data tiers skills data encounters'.split()]+['tests/view/'+x+'.test.mjs' for x in 'combat-line-spells combat-line spells-pick spell-trees'.split()]
def run():
    p=subprocess.run(['node','--test','--test-concurrency=3','--test-reporter=tap']+T,cwd='copy',capture_output=True,text=True,encoding='utf-8')
    return p.returncode,sorted({l.strip()[:150] for l in p.stdout.splitlines() if l.strip().startswith('not ok') and '.mjs' not in l})
out=open('out.txt','w',encoding='utf-8')
print('BASE',*run(),file=out)
import re
for n,f,a,b in M:
    s=open(R+f,encoding='utf-8',newline='').read()
    if a: c=s.count(a); t=s.replace(a,b)
    elif 'bear' in n: t,c=re.subn(r'\{ kind: "attacked", creature: "bear" \}','{ kind: "attackedByAny" }',s)
    else: t,c=re.subn(r'(emberFeeding: \{.*?tier: )5',r'\g<1>4',s,flags=re.S)
    if not c or t==s: print(n,'NOT APPLIED',file=out); continue
    open(R+f,'w',encoding='utf-8',newline='').write(t)
    r=run(); print('\n##',n,'sites',c,'exit',r[0],*r[1],sep='\n  ',file=out)
    open(R+f,'w',encoding='utf-8',newline='').write(s)
