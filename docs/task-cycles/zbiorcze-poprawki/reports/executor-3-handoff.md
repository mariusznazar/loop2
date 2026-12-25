# Handoff — executor of slice 8 (tests and records)

You are the executor of slice 8 (tests and records) of the plan of this cycle. Method: `.the-way/task-cycle/change/SKILL.md`, the
variant "a slice, or the retry of a slice" — read it whole and follow it for each of your slices.
The person who requested the cycle delegated intermediate choices to the orchestrator.

**Several slices, one executor** (decision of the advisor of the day, acting for the human): make your slices
one after another in the order given. Each slice gets its own commit or commits and, right after them, a
short section in your report (commits, checks with commands and exit codes, walk verdicts, concerns) —
write it to the report file before you start the next slice, so that a failed slice can be retried alone.

- Frozen task: `.runs/task-cycles/zbiorcze-poprawki/task.md` (the passages you need are below); plan `.runs/task-cycles/zbiorcze-poprawki/plan.md`. No spec.
- Your report: `.runs/task-cycles/zbiorcze-poprawki/reports/executor-3-report.md`.
- Your directory for working copies: `.runs/executor-3/`.
- Trust boundary: `assets/sprites/**`, `assets/sprite-variants/**`. No irreversible operation.
- The foundation entries are written (commit 86b80c0d), and slices 1 to 7 are made (head 8a0e85fe). The foundation check reports 0 errors.
- Screenshots: where the plan says `reports/screenshots/`, instead follow `.the-way/task-cycle/change/ui_check.md`
  and D-418 and D-419 (`foundations/decisions.md`): push them to `mariusznazar/screenshots`, directory
  `loop2/zbiorcze-poprawki/`, branch `loop2/zbiorcze-poprawki` (never `main`), and give in your report the
  link by commit for each. That push is the one exception to "never push". No screenshot shows an e-mail
  address or other private data. Never put a screenshot into this repository or the record.
- A walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your plan sections, word for word
From `.runs/task-cycles/zbiorcze-poprawki/plan.md`.

### Slice 8 — Tests and records in the repository (To do 15, 17, 18)
- **Goal:** Three small changes; To do 16 and the D-311 part of To do 18 are Foundation entries and no work of this slice.
  15. The tests of the local start in `tests/invariants/test_local_start_access.py` run the start again only when its output says the port is in use (`EADDRINUSE`), at most three attempts in all; any other error ends the test at once. Each attempt gets a new port from the start itself. A start run with `wait=False`, such as the test of the taken port that expects this error, is not retried. `scripts/local-start.mjs` does not change (D-431). Record the rule as a comment in the test, with no decision entry. Show with a failing test or a stand-in that a taken port is retried and another error is not.
  17. The class `drawings-foot`, which has no style, leaves `src/browser/drawings/drawings-foot.tsx`; `tests/view/drawings-page.test.mjs` finds the foot by that class twice and finds it another way after the change, still failing where the foot is gone.
  18. In `tests/view/scene-fight-frame.test.mjs`, in the test of the flight of a thrown weapon to the left, remove the line `// decision: D-832 "Under reduced motion the one still picture shows the weapon in the hand drawn back."`, which that test does not hold; `tests/view/weapon-hand.test.mjs` and `tests/view/branch-fight-movements.test.mjs` hold it. Before every test run, build or browser at least 5 GB of RAM is free (6 GB for a browser); a batch of tests runs in the background as `python .runs/heavy/heavy.py -- <command>`; never `npm test`.
- **Change:** `tests/invariants/test_local_start_access.py` · `src/browser/drawings/drawings-foot.tsx` · `tests/view/drawings-page.test.mjs` · `tests/view/scene-fight-frame.test.mjs`
- **Read:** `.runs/task-cycles/zbiorcze-poprawki/task.md:60-64` To do 15–19 · `.runs/task-cycles/zbiorcze-poprawki/task.md:94-97` Q5 · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md:1-155` When to read, Levels, Rules up to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation · `guidelines/testing.md:455-468` Recipes, unit test · `guidelines/styleguide-browser-view.md:853-903` The drawings page · `foundations/decisions.md:1899-1910` D-431 · `foundations/invariants.md:1227-1235` local-start-access · `foundations/invariants.md:527-535` application-build-drawings · `foundations/invariants.md:627-635` node-test-selection · `foundations/part_map.md:79-130` build-tools · `scripts/local-start.mjs:195-260` freePort
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build` · `python -B -m unittest discover -s tests/invariants -p "test_local_start_access.py"` · `node --test --test-concurrency=2 tests/view/drawings-page.test.mjs tests/view/scene-fight-frame.test.mjs` · `npm run typecheck` · `npx eslint src/browser/drawings tests/view` · `npx prettier --check src/browser/drawings tests/view` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4

## Current ranges of the foundation entries (they hold over the plan)

- D-431: `foundations/decisions.md:1899-1911` (plan: 1899-1910)
- application-build-drawings: `foundations/invariants.md:527-536` (plan: 527-535)
- local-start-access: `foundations/invariants.md:1227-1236` (plan: 1227-1235)
- node-test-selection: `foundations/invariants.md:627-636` (plan: 627-635)

## Passages of the task, word for word, from `.runs/task-cycles/zbiorcze-poprawki/task.md`

### task.md:60-64

15. Testy lokalnego startu (`tests/invariants/test_local_start_access.py`) uruchamiają start ponownie tylko wtedy, gdy jego wyjście mówi o zajętym porcie (`EADDRINUSE`), najwyżej trzy próby razem. Każdy inny błąd od razu kończy test. Każda próba dostaje od startu nowy port, a test zajętego portu, który tego błędu oczekuje (`wait=False`), nie ponawia. Sam start się nie zmienia (D-431).
16. D-379, *Verification*: „the six spell trees” zmienia się na prawdziwą liczbę, osiem; obok sprawdzić „twenty-one character skills”.
17. Klasa `drawings-foot` bez stylu znika z `src/browser/drawings/drawings-foot.tsx`.
18. W `tests/view/scene-fight-frame.test.mjs` linia D-832 „Under reduced motion the one still picture…” schodzi z testu o locie rzuconej broni, który jej nie trzyma. W D-311, *Verification*, z przykładu „violates” schodzi „or drawn as the main button”, bo trzyma to `tests/view/run-header.test.mjs`; cykl potwierdza to przed zmianą.
19. Zmiany decyzji z *Decisions in play* wchodzą razem z kodem; testy, które trzymają zmieniane zdania, idą za nową treścią.

### task.md:94-97

- Q5. Kto radzi sobie z zajętym portem?
  - Answer: Test, najwyżej trzy próby i tylko przy komunikacie o zajętym porcie.
  - Not chosen: sam start bierze inny port — odwraca D-431; zostawić — test pada bez powodu
  - Source: „6 a”

## Working copies (word for word from the cycle skill)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## Limits of this computer (from the human who started the cycle)

- Before every test run and every build check that at least 5 GB of RAM is free
  (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory` is in KB).
- At most 2 test processes at once (`node --test --test-concurrency=2`, no pytest parallelism above 2).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared
  queue: `python .runs/heavy/heavy.py -- <command>`.
- Never run the full gate (`npm test`) locally; CI on the pull request runs it.
- One browser at a time, headless, and only with at least 6 GB of RAM free.
- A full balance measurement (`--full`) is not needed for this task.

## Common to every agent of this cycle

- The person who requested the cycle delegated intermediate choices to the orchestrator. Send questions
  to the orchestrator, never to the human.
- Work only in the worktree `.runs/worktrees/zbiorcze-poprawki`
  (branch `task/zbiorcze-poprawki`, base b4980988). Never change the main checkout.
- Do not read `cycle.md` or other files of `.runs/task-cycles/zbiorcze-poprawki/reports/` unless this
  handoff names them.
- Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write
  it as a file even if a note says subagents should return findings as text.
- Commit by explicit paths only (`git add <file> ...`), messages in English in the repository's style; never push.
