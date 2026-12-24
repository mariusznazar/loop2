import subprocess,sys
from pathlib import Path
W=Path(sys.argv[1]).resolve()
def go(label,file,old,new,test):
    p=W/file; o=p.read_bytes(); s=o.decode('utf-8').replace('\r\n','\n')
    assert s.count(old)==1,(label,s.count(old))
    p.write_bytes(s.replace(old,new).encode('utf-8'))
    try:
        r=subprocess.run([sys.executable,'-B','scripts/test.py',test],cwd=W,capture_output=True,text=True,encoding='utf-8',errors='replace')
        print(label,'exit',r.returncode,[l.split(' (')[0] for l in r.stderr.splitlines() if l.startswith(('FAIL:','ERROR:'))],flush=True)
    finally: p.write_bytes(o)
CI='tests/quality/test_ci_workflow.py'; GP='tests/quality/test_gate_parts.py'
Y='.github/workflows/tests.yml'; T='scripts/test.py'
m='        part: ["1", "2", "3", "4"]\n'
go('exclude part 1 from matrix',Y,m,m+'        exclude:\n          - part: "1"\n',CI)
go('max-parallel',Y,'      fail-fast: false\n','      fail-fast: false\n      max-parallel: 1\n',CI)
go('no build',T,'stages = [build] if node or browser else []','stages = []',GP)
go('node failure ignored',T,'command("node", "--test", *node))','command("node", "--test", *node) * 0)',GP)
go('browser failure ignored',T,'stages.append(browser_tests)','stages.append(lambda: browser_tests() * 0)',GP)
go('directories at the same time',T,'    return run_stages(gate_stages(node, browser, directories, checks=part.rest))','    from concurrent.futures import ThreadPoolExecutor\n\n    def together():\n        with ThreadPoolExecutor() as pool:\n            return max(pool.map(lambda run: run(), directories), default=0)\n\n    return run_stages(gate_stages(node, browser, [together], checks=part.rest))',GP)
