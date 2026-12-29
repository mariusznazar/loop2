import subprocess
T = 'tests/sim/judging-whole-take.test.mjs'
J = 'src/browser/sim/judging.ts'
GOOD = 'count - moved.backpackPieces.length'
def run(label, broken, sticks):
    t, j = open(T, 'rb').read(), open(J, 'rb').read()
    try:
        if broken:
            open(J, 'wb').write(j.replace(GOOD.encode(), GOOD.replace('-', '+').encode()))
        if sticks != 10:
            old = b'entry("stick", 10), entry("moss", 2)'
            assert t.count(old) == 1
            open(T, 'wb').write(t.replace(old, b'entry("stick", %d), entry("moss", 2)' % sticks))
        b = subprocess.run('npm run build', shell=True, capture_output=True).returncode
        r = subprocess.run(['node', '--test', T], capture_output=True, text=True, encoding='utf-8')
        keep = [l for l in r.stdout.splitlines() if 'pass ' in l or 'fail ' in l or 'precondition' in l]
        line = f'{label}: build {b}, test exit {r.returncode}, {keep[:4]}\n'
        open('.runs/task-cycles/zasada-psucia-kodu/reports/fix-author-probe.txt', 'a', encoding='utf-8', newline='').write(line)
    finally:
        open(T, 'wb').write(t)
        open(J, 'wb').write(j)
run('clean code', False, 10)
run('count + moved', True, 10)
run('clean code, 1 stick', False, 1)
run('count + moved, 1 stick', True, 1)
subprocess.run('npm run build', shell=True, capture_output=True, check=True)
