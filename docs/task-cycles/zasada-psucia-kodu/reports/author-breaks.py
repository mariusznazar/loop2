import subprocess
cases = [
    ('src/browser/sim/game.ts', '(listed) => listed.id === run.character.id,', '(listed) => !!listed,', 'whole-take'),
    ('src/browser/sim/waited-things.ts', '(action) => action.kind === "craft" && action.item === item,', '(action) => "item" in action && action.item === item,', 'waited-things'),
    ('src/browser/sim/waited-things.ts', '(action) => action.kind === "craft" && action.item === item,', '(action) => action.kind === "craft" || ("item" in action && action.item === item),', 'waited-things'),
    ('src/browser/sim/waited-things.ts', 'case "eat":\n', 'case "" as "eat":\n', 'waited-things'),
    ('src/browser/sim/judging.ts', 'count - moved.backpackPieces.length', 'count + moved.backpackPieces.length', 'judging-whole-take'),
]
for path, old, new, name in cases:
    raw = open(path, 'rb').read()
    assert raw.count(old.encode()) == 1, old
    open(path, 'wb').write(raw.replace(old.encode(), new.encode()))
    try:
        b = subprocess.run('npm run build', shell=True, capture_output=True).returncode
        r = subprocess.run(['node', '--test', f'tests/sim/{name}.test.mjs'], capture_output=True, text=True, encoding='utf-8')
        failed = [l for l in r.stdout.splitlines() if l.startswith('✖ ')]
        out = f'{name} | {new!r} | build {b} | test exit {r.returncode} | {sorted(set(failed))}\n'
        open('.runs/task-cycles/zasada-psucia-kodu/reports/author-breaks.txt', 'a', encoding='utf-8', newline='').write(out)
    finally:
        open(path, 'wb').write(raw)
