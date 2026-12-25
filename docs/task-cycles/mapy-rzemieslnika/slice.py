"""python slice.py start <n> <model> | python slice.py done <n> <head> <note>"""
import re
import subprocess
import sys
import time

R = '.runs/task-cycles/mapy-rzemieslnika/'
RECORD = R + 'cycle.md'
IDS = {'8': 'D-448', '9': 'D-982, D-468', '19': 'D-448, D-982', '20': 'D-982, D-468', '21': 'D-448'}


def read(path):
    with open(path, encoding='utf-8', newline='') as handle:
        return handle.read()


def write(path, text):
    with open(path, 'w', encoding='utf-8', newline='') as handle:
        handle.write(text)


def event(text, row):
    return text.replace('\n\n## Questions and autonomous choices', '\n' + row + '\n\n## Questions and autonomous choices', 1)


action, n = sys.argv[1], sys.argv[2]
now = time.strftime('%Y-%m-%d %H:%M')
if action == 'start':
    model = sys.argv[3]
    handoff = R + f'reports/executor-{n}-handoff.md'
    print(subprocess.run([sys.executable, '-B', R + 'gen.py', n] + sys.argv[4:], capture_output=True, text=True).stdout.strip())
    check = subprocess.run([sys.executable, '-B', '.the-way/task-cycle/handoff_rows_check.py', handoff, R + 'task.md', R + 'plan.md', '--fix'], capture_output=True, text=True)
    print('rows check exit', check.returncode)
    lines = read(handoff).split('\n')
    for i, line in enumerate(lines):
        match = re.match(r'- Settlements to record, row (\d+) ', line)
        if match and not re.search(r'— (D-\d|no entry)[^—]*$', line):
            lines[i] = line.rstrip('\r') + ' — ' + IDS.get(match.group(1), 'no entry')
    write(handoff, '\n'.join(lines))
    base = subprocess.run(['git', 'rev-parse', '--short=8', 'HEAD'], capture_output=True, text=True).stdout.strip()
    text = read(RECORD)
    if not re.search(rf'^\| {n} \|', text, re.M):
        text = text.replace('\n\n## Events', f'\n| {n} | {base} | {model} (asked) | none | | | |\n\n## Events', 1)
    text = event(text, f'| {now} | slice {n} executor | the-way-stage, asked {model} | `reports/executor-{n}-handoff.md` | `reports/executor-{n}-report.md` | dispatched |')
    write(RECORD, text)
    print('base', base)
else:
    head, note = sys.argv[3], sys.argv[4]
    text = read(RECORD)
    text = re.sub(rf'^(\| {n} \| [^|]*\| [^|]*\| [^|]*\|)[^\n]*$', lambda m: f'{m.group(1)} {head} | {note} | judged by the whole-change review |', text, count=1, flags=re.M)
    text = event(text, f'| {now} | slice {n} returned | — | — | `reports/executor-{n}-report.md` | {head}: {note} |')
    write(RECORD, text)
