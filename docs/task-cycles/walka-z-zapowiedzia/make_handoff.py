import re, sys
D = '.runs/task-cycles/walka-z-zapowiedzia/'
plan = open(D + 'plan.md', encoding='utf-8').read()

def slice_section(n):
    m = re.search(r'(?ms)^### Slice %d .*?(?=^### Slice |^## Coverage)' % n, plan)
    return m.group(0).rstrip() + '\n'

WC_SRC = open(D + 'reports/planner-handoff.md', encoding='utf-8').read()
WORKING = WC_SRC.split("## Working copies (word for word from the cycle's rules)\n")[1].split('\n## What to read')[0].strip()
RESOURCES = """- New decisions of the reactions take numbers from D-1260 to D-1279 (the earlier ones are D-1240 to D-1245).
- Saved-game version: this task takes 47 (another task takes 46 and enters main first; merge it before raising the version; where the plan or a description says otherwise, 47 holds). They also touch `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts`, and a session adds a map: keep changes in shared files narrow.
- The maps are tuned once, at the end, by a measurement on GitHub.
- Before any test or build at least 5 GB of memory must be free; tests in 2 processes; wait for a result by a loop, not a fixed sleep. `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A deliberate breaking of code is run only with the test that should detect it. Never run the full gate locally (CI on the request is it). One browser at a time, with at least 6 GB free, headless."""

def handoff(role, stage, n, extra, variant_line):
    return f"""# Handoff: {role}

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`
- {stage}
- {variant_line}
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages your Read names; do not read it whole unless a line of your section sends you there). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/{role}-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/{role}/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.

{extra}
## Given by the requester

{RESOURCES}

## Working copies (word for word from the cycle's rules)

{WORKING}

## Your section of the plan, word for word

{slice_section(n)}"""

if __name__ == '__main__':
    pass
