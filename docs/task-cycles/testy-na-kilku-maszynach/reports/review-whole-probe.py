import subprocess,sys
from pathlib import Path
W=Path(sys.argv[1]).resolve()
def go(label,file,old,new,test):
    p=W/file; o=p.read_bytes(); s=o.decode('utf-8').replace('\r\n','\n')
    assert s.count(old)==1,(label,s.count(old))
    p.write_bytes(s.replace(old,new).encode('utf-8'))
    try:
        r=subprocess.run([sys.executable,'-B','scripts/test.py',test],cwd=W,capture_output=True,text=True,encoding='utf-8',errors='replace')
        print(label,'exit',r.returncode,[l for l in r.stderr.splitlines() if l.startswith(('FAIL','ERROR'))],flush=True)
    finally: p.write_bytes(o)
CI='tests/quality/test_ci_workflow.py'; GP='tests/quality/test_gate_parts.py'
Y='.github/workflows/tests.yml'; T='scripts/test.py'
m='        part: ["1", "2", "3", "4"]\n'
go('exclude part 1 from matrix',Y,m,m+'        exclude:\n          - part: "1"\n',CI)
go('part dropped from matrix list',Y,m,m.replace(', "4"',''),CI)
go('result compared != failure',Y,'test "$PARTS_RESULT" = success','test "$PARTS_RESULT" != failure',CI)
go('tests job without always',Y,'    if: ${{ always() }}\n','',CI)
go('parts run no build',T,'stages = [build] if node or browser else []','stages = []',GP)
go('checks before the tests',T,'    stages = [build] if node or browser else []','    stages = [build] if node or browser else []\n    stages += [foundation_check] if part.rest else []',GP)
go('node stage failure ignored',T,'stages.append(lambda: command("node", "--test", *node))','stages.append(lambda: command("node", "--test", *node) * 0)',GP)
go('node share dropped',T,'node_shares=(0, 1)','node_shares=(0,)',GP)
go('unknown directory in no part',T,'(part.rest and directory not in named)','(part.rest and directory in ("tests/deploy","tests/agent_workflow","tests/invariants"))',GP)
