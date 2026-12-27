import re, pathlib
root = pathlib.Path('.')
dl = root / '.runs/review-slice-22/dl'
rec = root / '.runs/task-cycles/wydobycie-rzemieslnika/icons'
for name, path in [('chisel', root/'assets/icons/chisel.svg'), ('hammer-break', root/'assets/icons/hammer-break.svg'),
                   ('edge-crack', rec/'a screenshot or drawing kept out of the record, in the task's ignored working directory'), ('hammer-drop', rec/'a screenshot or drawing kept out of the record, in the task's ignored working directory')]:
    src = (dl/f'{name}.svg').read_text(encoding='utf-8')
    want = src.replace('<path d="M0 0h512v512H0z"/>', '').replace('fill="#fff"', 'fill="#f4f4f5"').strip()
    got = path.read_text(encoding='utf-8').strip()
    print(name, got == want, sorted(set(re.findall(r'<([a-zA-Z]+)', got))), sorted(set(re.findall(r'\s([a-zA-Z:-]+)=', got))))
    if got != want:
        print('  SRC', src[:200]); print('  GOT', got[:200])
