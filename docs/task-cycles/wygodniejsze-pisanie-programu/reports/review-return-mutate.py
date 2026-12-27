import subprocess, sys
R='tree/dist/browser/'
PC=R+'sim/program-check.js'; AS=R+'view/action-suggestion.js'; RP=R+'view/rule-panel.js'; PG=R+'sim/programs.js'
T=['tests/sim/absent-resource-edit.test.mjs','tests/view/action-suggestion.test.mjs','tests/view/program-copy.test.mjs']
if len(sys.argv)>1:
    import glob,os
    T=['tests/view/probe-return.test.mjs'] if sys.argv[1]=='probe' else [p[5:].replace(chr(92),'/') for p in glob.glob('tree/tests/sim/*.test.mjs')+glob.glob('tree/tests/view/*.test.mjs') if 'probe-return' not in p and 'drawings' not in p]
    T=['--test-concurrency=6']+T
M=[
('no resource kept',PC,'return named === undefined ? allowed : new Set([...allowed, ...named]);','return allowed;'),
('any kind',PC,'const named = resources.get(kind);','const named = new Set([...resources.values()].flatMap((s) => [...s]));'),
('group condition not read',PC,'        visit(group.condition);\n        for (const rule of group.rules) {\n            visit(rule.condition);\n            visit(rule.action);','        for (const rule of group.rules) {\n            visit(rule.condition);\n            visit(rule.action);'),
('bracket parts not read',PC,'            part.parts.forEach(visit);\n        else if ("resource" in part)','            ;\n        else if ("resource" in part)'),
('action not read',PC,'            visit(rule.action);\n','' ),
('all maps',PC,'const maps = run ? [MAPS[run.mapId]] : Object.values(MAPS);','const maps = Object.values(MAPS);'),
('thing lives on for old rules',AS,'if (!justAdded || index === null)','if (index === null)'),
('key ignored',AS,'held?.key === key','held'),
('counts carried',PG,'[rule.id, unchanged ? (counts[rule.id] ?? 0) : 0]','[rule.id, old ? (counts[rule.id] ?? 0) : 7]'),
]
if len(sys.argv)>1: M=[m for m in M if m[0] in ('group condition not read','bracket parts not read')]
for name,f,a,b in M:
    s=open(f,newline='',encoding='utf-8').read()
    if s.count(a)<1: print('NOT APPLIED',name); continue
    open(f,'w',newline='',encoding='utf-8').write(s.replace(a,b,1))
    try:
        r=subprocess.run(['node','--test','--test-reporter=tap']+T,cwd='tree',capture_output=True,text=True,encoding='utf-8')
        bad=[l.strip()[:110] for l in r.stdout.splitlines() if l.strip().startswith('not ok')]
        print('KILLED' if r.returncode else 'SURVIVED',name,[b.encode('ascii','replace').decode() for b in bad])
    finally: open(f,'w',newline='',encoding='utf-8').write(s)
