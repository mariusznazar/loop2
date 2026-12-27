"""Write the handoff of one slice: make_handoff.py N [extra-note-file]. Run from the worktree root."""
import re, sys, subprocess
R = '.runs/task-cycles/wydobycie-rzemieslnika'
def rd(p): return open(p, encoding='utf-8', newline='').read().replace('\r\n', '\n')
n = int(sys.argv[1])
plan = rd(R + '/plan.md')
sec = next(b for b in re.split(r'(?=^### Slice )', plan, flags=re.M) if b.startswith('### Slice %d ' % n))
sec = sec.split('\n## ')[0].rstrip()

def span(path, head_re, level):
    lines = rd(path).split('\n')
    i = next((k for k, l in enumerate(lines) if re.match(head_re, l)), None)
    if i is None: return 'GONE'
    j = next((k for k in range(i + 1, len(lines)) if re.match(r'#{1,%d} ' % level, lines[k])), len(lines))
    while not lines[j - 1].strip(): j -= 1
    return '%d-%d' % (i + 1, j)

ranges = []
for d in dict.fromkeys(re.findall(r'D-\d+', sec)):
    r = span('foundations/decisions.md', r'### %s — ' % d, 3)
    if r != 'GONE': ranges.append('%s: foundations/decisions.md:%s' % (d, r))
for name in dict.fromkeys(re.findall(r'invariants\.md:[\d-]+` ([a-z0-9-]+)', sec)):
    ranges.append('%s: foundations/invariants.md:%s' % (name, span('foundations/invariants.md', r'## %s$' % name, 2)))
extra = rd(sys.argv[2]) if len(sys.argv) > 2 else ''
planner = rd(R + '/reports/planner-handoff.md')
wc = planner[planner.index('## Working copies'):].replace('.runs/planner', '.runs/executor-%d' % n)
wc = wc[:wc.index('## Rules of the human')] if '## Rules of the human' in wc else wc
foundation = rd(R + '/reports/foundation-handoff.md')
rules = foundation[foundation.index('## Rules of the human'):]
out = f'''# Handoff — executor of slice {n}

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice {n} of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `{R}/task.md`, `{R}/spec.md`; the plan is `{R}/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-{n}/`.
- **Report path:** `{R}/reports/executor-{n}-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **Where you edit:** only files under ``. An absolute path that begins `src` or `.../tests` is the main checkout and is never written.
- **Where the report goes:** into the record of this worktree, `.runs/task-cycles/wydobycie-rzemieslnika/reports/`, never under the main checkout's `.runs/`.
- **Test processes (changes the limit of 2 given at the start):** with at least 10 GB of memory free, a run of many test files goes in 6 processes, `python .runs/heavy/heavy.py --free 10 -- node --test --test-concurrency=6 …`, one such run at a time; with less free it stays at 2. At the first such run watch the memory: if free falls below 4 GB, or a test fails for time or memory, go back to 3 and say so in the report. Wait for a result with a loop that ends as soon as the test does, not with a fixed `sleep 200`, and meanwhile do what does not depend on the result. The set of tests does not change.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.
{extra}
## Your section of the plan, word for word

{sec}

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

''' + '\n'.join('- ' + r for r in ranges) + '''

Ranges of code and test files are as of the base commit; earlier slices may have moved them, so find a passage by the name the section gives.

''' + wc + rules
path = R + '/reports/executor-%d-handoff.md' % n
open(path, 'w', encoding='utf-8', newline='').write(out)
r = subprocess.run([sys.executable, '-B', '.the-way/task-cycle/handoff_rows_check.py', '--fix', path, R + '/task.md', R + '/plan.md'], capture_output=True, text=True, encoding='utf-8', errors='replace')
print(r.returncode); print(r.stdout[-1500:]); print(r.stderr[-800:])
# Give each row of *Foundation entries* the identifier of the entry written for it.
rows = {}
for line in rd(R + '/reports/foundation-report.md').split('\n'):
    m = re.match(r'\| (\d+) \| ([^|]+)\|', line)
    if m: rows[int(m.group(1))] = ', '.join(dict.fromkeys(re.findall(r'D-\d+|`[a-z-]+`', m.group(2))))
text = open(path, encoding='utf-8', newline='').read()
def ident(m):
    line, k = m.group(1), int(m.group(2))
    if re.search(r'— (D-\d+|`?trip-plan-progress`?)\s*$', line): return line
    return line + ' — ' + rows.get(k, 'no entry')
text = re.sub(r'(?m)^(- Foundation entries, row (\d+) [^\r\n]*)', ident, text)
open(path, 'w', encoding='utf-8', newline='').write(text)
