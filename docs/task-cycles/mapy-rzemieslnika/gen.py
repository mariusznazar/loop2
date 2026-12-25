"""Build a stage handoff of the cycle. Usage: python gen.py <slice number | foundation> [extra.md]."""
import re
import sys

R = '.runs/task-cycles/mapy-rzemieslnika/'
who = sys.argv[1]


def read(path):
    with open(path, encoding='utf-8', newline='') as handle:
        return handle.read().replace('\r\n', '\n')


plan = read(R + 'plan.md')
task = read(R + 'task.md').split('\n')
decisions = read('foundations/decisions.md').split('\n')
base = read(R + 'reports/reconcile-handoff.md')
copies = base[base.index('An agent of the cycle that makes a working copy'):base.index('Do not read `cycle.md`')]


def decision_range(number):
    start = next(i for i, line in enumerate(decisions) if re.match(rf'##+ {number}\b', line))
    level = decisions[start].split()[0]
    end = next((i for i in range(start + 1, len(decisions)) if decisions[i].startswith(level + ' ')), len(decisions))
    while not decisions[end - 1].strip():
        end -= 1
    return f'foundations/decisions.md:{start + 1}-{end} {number}'


def current(text):
    return re.sub(r'foundations/decisions\.md:\d+-\d+`? (D-\d+)', lambda m: decision_range(m.group(1)) + '`', text)


name = 'foundation' if who == 'foundation' else f'executor-{who}'
if who == 'foundation':
    section = plan[plan.index('## Foundation entries'):plan.index('## Slices')]
    method = ('Your stage is the plan\'s *Foundation entries* (the foundation step). Read `.the-way/task-cycle/skill/foundation_step.md` whole and follow it; '
              'the change method beside it is `.the-way/task-cycle/change/SKILL.md`, of whose table of variants you take no row.')
else:
    start = plan.index(f'### Slice {who} ')
    end = plan.find('\n### Slice ', start + 10)
    section = plan[start:end if end > 0 else plan.index('## Coverage')]
    method = 'Your method is `.the-way/task-cycle/change/SKILL.md`; your variant in its table: "a slice, or the retry of a slice". Read it whole.'

passages = []
for first, last in sorted({(int(a), int(b)) for a, b in re.findall(r'task\.md:(\d+)-(\d+)', section)}):
    passages.append(f'### task.md:{first}-{last}\n\n' + '\n'.join(task[first - 1:last]))
rows = re.findall(r'Foundation entries, rows? ([\d, and to]+)', section)
if who != 'foundation' and rows:
    numbers = set()
    for group in rows:
        for a, b in re.findall(r'(\d+) to (\d+)', group):
            numbers.update(range(int(a), int(b) + 1))
        numbers.update(int(n) for n in re.findall(r'\d+', group))
    table = plan[plan.index('| Entry | Kind'):plan.index('The agent of this step')].strip().split('\n')
    passages.append('### plan.md, Foundation entries\n\n' + '\n'.join(table[:2] + [r for r in table[2:] if int(re.match(r'\| (\d+)\.', r).group(1)) in numbers]))

extra = read(sys.argv[2]) if len(sys.argv) > 2 else ''
out = f'''# Handoff: {name}

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- {method}
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/{name}-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/{name}/`.
- Do not read `cycle.md` or other files of the record directory beyond those named here. The reconciliation report named in a *Read* is `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md`.
- The ranges of decisions below are those of the worktree now; where a range of code or tests has moved, find it by name.

## Settled by the day's advisor (not yet confirmed by the project's author)

Before the merge the quick `progression` measurement is the one that counts, and the task's limits count quick measurements of every map; `--full` is never run in this cycle. New maps get layouts from pictures the game already has, no new drawing. Each reference program counts only for the archetype it names, and the results of the mage's maps stay the same to the digit: a moved one is a fault of the instrument, never a reason to tune a number.

## Limits of this computer

- Before every run of tests or of a build, check that at least 5 GB of memory are free. Tests run in at most 2 processes at a time.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A balance measurement of every map goes the same way.
- The full gate (`npm test` with no file) is not run on this computer.
- Never run a test or a build while a measurement runs in the same worktree, or the other way round: their builds remove each other's `dist`.
- One browser at a time, headless, only with at least 6 GB of memory free. This holds for the walk of your change too.
- The full measurement of the base `c33cc25a` is `.runs/pomiary/full/progression-c33cc25a.txt`.

## Working copies

{copies}{extra}
## Your section of the plan, word for word

{current(section).rstrip()}

## Passages your section names, word for word

{chr(10).join(chr(10) + p for p in passages)}

Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
'''
with open(R + f'reports/{name}-handoff.md', 'w', encoding='utf-8', newline='') as handle:
    handle.write(out)
print(name, len(out))
