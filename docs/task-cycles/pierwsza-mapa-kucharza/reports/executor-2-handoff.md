# Handoff — executor of slice 2

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 13b882ead9677355b9a3f051fa664f1b77b2de93
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-2-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- browser-view: `foundations/part_map.md:3-36`
- rule-state-from-pick: `foundations/invariants.md:1267-1276`
- Foundation entries, row 10 -> D-308: `foundations/decisions.md:12146-12214`
- Foundation entries, row 11 -> D-527: `foundations/decisions.md:16461-16475`
- Foundation entries, row 29 -> D-1096: `foundations/decisions.md:13931-13945`

## The walk of the running product

Your slice changes what a user sees, so your walk through it runs the product as `.the-way/task-cycle/change/walkthrough.md` gives (read it, and `.claude/skills/loop2-play/SKILL.md` for starting the game). One headless browser at a time, only with at least 6 GB of memory free.

## Your section of the plan

### Slice 2 — two small repairs of the run screen: the reason at a running rule and the fractions of temperature

- **Goal:** In the list of rules on the run screen the rule that is running, the one with the plaque „teraz”, shows no reason why it could not start, whatever its action: today a campfire that goes out during a cooking leaves „teraz” and „nie pali się tu ognisko” in one row. When the action has ended and the rule still cannot start, the reason is back. Only the drawing of the row changes; the judging of rules in the simulation stays, and the invariant rule-state-from-pick with it. Test written first, failing, in the new file `tests/view/rule-running-reason.test.mjs`: a cook cooks at a campfire that goes out, the row has „teraz” and no `.rule-reason`; after the action ends, the reason stands again; a rule that does not run keeps its reason meanwhile. Then this change is walked in the running product on a composed state, in the computer and the phone layout, one headless browser with at least 6 GB of memory free. The second repair: the explanation of temperature on the run screen shows at most two significant digits of a fraction, „0,026 °C na minutę” in place of „0,02604”, and „0,02” for 0,01992. It covers every number of degrees a minute in that explanation: the fall, the campfire and the warm clothing; a whole number and a number with one or two significant digits stay as they are. The function that writes numbers in `src/browser/view/body-row.ts` serves other explanations too, so this gets a function of its own, and the like function of `knowledge-facts.ts` is not touched. The numbers of the simulation stay exact. The comment above `insulationCap` in `src/browser/sim/data/balance.ts` names the brew beside the clothing and the meal, since one cap covers it. The tests that quote longer fractions take the new ones: 0,02184 becomes 0,022, 0,01992 becomes 0,02 and 0,0132 becomes 0,013. The explanation is opened once in the same browser session. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`.
- **Change:** `src/browser/view/rule-row.tsx` · `tests/view/rule-running-reason.test.mjs` · `src/browser/view/body-row.ts` · `src/browser/sim/data/balance.ts` · `tests/view/body-row-clothing.test.mjs` · `tests/view/body-row-dish.test.mjs` · `tests/view/body-row-explanation.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:71-73` To do, item 16 · `tests/view/rule-signs.test.mjs:95-175` reasonOf and the first case · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `foundations/invariants.md:1267-1275` rule-state-from-pick · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:74-74` To do, item 17 · `src/browser/sim/data/balance.ts:25-45` insulationCap · Foundation entries, rows 10, 11 and 29
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build` · written first, failing: `node --test --test-concurrency=2 tests/view/rule-running-reason.test.mjs tests/view/body-row-clothing.test.mjs tests/view/body-row-dish.test.mjs` · `node --test --test-concurrency=2 tests/view/rule-signs.test.mjs tests/view/rule-fault.test.mjs tests/view/rule-plaques.test.mjs tests/view/body-row-explanation.test.mjs tests/view/body-row-warm-clothing.test.mjs tests/view/body-row.test.mjs` · the walk in both layouts · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, rows 10, 11 and 29

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 10 — Trwająca reguła nie pokazuje powodu, dla którego nie mogłaby ruszyć. — D-308

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 10 — D-308 — a running rule shows no reason why it could not start — D-308
- Foundation entries, row 11 — D-527 — the sentence of its rationale that a running rule may carry a reason goes — D-527
- Foundation entries, row 29 — D-450 — the explanation of temperature shows at most two significant digits of a fraction — D-1096

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:71-73 (To do, item 16)

16. **Powód przy trwającej regule.** Reguła z plakietką „teraz” nie pokazuje powodu, dla którego nie mogłaby ruszyć. Dziś, gdy ognisko zgaśnie w trakcie gotowania, wiersz pokazuje naraz „teraz” i „nie pali się tu ognisko”.
    - Dotyczy każdej trwającej reguły, nie tylko gotowania. Powód wraca, gdy czynność się skończy, a reguła dalej nie może ruszyć.
    - Zmienia się tylko wiersz reguły w `src/browser/view/rule-row.tsx`; ocena reguł w zasadach gry zostaje.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:74-74 (To do, item 17)

17. **Krótkie ułamki w objaśnieniu temperatury.** Objaśnienie na ekranie wyprawy pokazuje najwyżej dwie cyfry znaczące ułamka, na przykład „0,026 °C na minutę” zamiast „0,02604”; liczby w zasadach gry zostają dokładne. Przy okazji komentarz nad `insulationCap` w `src/browser/sim/data/balance.ts` wymienia też wywar, bo ten sam limit go obejmuje. Źródło: uwagi z PR 298, doradca dnia, niepotwierdzone przez Mariusza.

## Working copies

Your directory for working copies is `.runs/executor-2/`.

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

## Rules of this computer and this task (from the human)

- Before every run of tests or of a build, check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result in a loop that looks at it, never with a fixed sleep.
- `tests/quality`, `npm ci` and every larger batch of tests run in the background through the shared queue: `python <the shared queue's script> -- <command>`. This holds for your own subagents too.
- Break code on trial (to see a test fail) only while running the test that is to catch it, not a whole batch.
- Never run the full gate (`npm test`) on this computer; CI on the request is the gate.
- One browser at a time, headless, and only with at least 6 GB of memory free.
- New decisions of this task are numbered from D-1090.
- Do not use bare `git stash`. Commit by explicit paths, never `git add -A` or `git add .`. Commit messages are in English, in the form of the existing ones.
- Scripts that rewrite a file keep its line endings.
- Every file you read or edit lies under the worktree . Never edit anything under <main checkout>/src, /tests or /foundations: that is the main checkout.
- A Python test of tests/invariants run by itself needs `PYTHONPATH=tests/invariants` before the command.
