# Handoff: executor of slice 8

The user delegated this cycle. Worktree (your root, its own branch): .runs/wt-8
Method: .runs/wt-8/.the-way/task-cycle/change/SKILL.md — your variant: "a slice, or the retry of a slice". Read it whole.
Stage boundary: make this slice only, commit on the branch of this worktree, return. Never push, never merge. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md · Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md (read the passages your *Read* names).
cycle.md and other files of the record are not yours to read.
Your directory for working copies: .runs/executor-8/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/executor-8.md — write the file even where a note says subagents return text: it is the input of task-cycle/remarks_check.py.

## Working copies (copied from the cycle's rules)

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

## Constraints of the person who requested the cycle

- Never run the whole tests/sim or tests/view directory or the whole suite locally; only the test files of this change. No full gate.
- Before any test or build: at least 5 GB of memory and of disk free (wait in a loop, not a fixed sleep), tests in 2 processes. Wait for results with a loop, not a fixed sleep.
- tests/quality and larger batches of tests: in the background through the shared queue `python .runs/heavy/heavy.py -- <command>`.
- Your worktree has no packages: before the first build or test run `python .runs/heavy/heavy.py -- npm ci` in it, in the background, and wait for it.
- Break code on purpose only with the test meant to catch it. One headless browser at a time, at least 6 GB free. A short map measurement goes to GitHub, not to this machine.
- New decisions take numbers from D-1350 to D-1369 only. Commit messages in English.
From slice 5: until your words land, the knowledge card would say the broth hastens nature energy (the function now asks which of health and natureEnergy it reads). The words of D-1027 are the ones a test quotes, not D-450.

## Your slice (copied from the plan)

### Slice 8 — the working „pemikan” and „polewka ziołowa” on the screens

- **Goal:** While a dish works, „pemikan {n} min” stands under satiety and „polewka {n} min” under health. The explanation of satiety names „pemikan” as it names the soup, with its 75 %. The explanation of health keeps today's number of the return and adds „Polewka ziołowa działa jeszcze przez {n} min i dodaje do tego powrotu 0,2 na minutę.”; the 0,2 is counted from the data, the base times the share of the dish, and „Szybkie gojenie” does not change it. The sentence of „Grzyby z jagodami” stays as it is. The card of the broth in Wiedza says „przyspiesza powrót zdrowia o 400 %” in the form the card gives the return of nature energy, never that it hastens nature energy, and that of „pemikan” what the card of the soup says, with its numbers. Slice 5 gave the two dishes to the data: `hastens` names `health` or `natureEnergy`, and the texts tell the two apart so that a third one is an error of types. The agent walks both layouts on a state it composes: the two rows and the two explanations on a map run, with and without the branch, a dish eaten after either, the two cards, the two icons, and both dishes cooked at the camp: To do, 8, 9, 10 and 11.
- **Change:** `src/browser/view/body-row.ts` · `src/browser/view/knowledge-facts.ts` · `tests/view/broth-and-pemmican.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `tests/view/stew-dish.test.mjs` · `docs/task-cycles/kolejne-mapy-kucharza/task.md:52-59` To do, 8 to 11 · `foundations/decisions.md:14596-14611` D-1027 · `foundations/part_map.md:3-35` browser-view · Foundation entries, rows 10 and 12 · `foundations/decisions.md` D-1027 (what the explanations say of both dishes; a test quotes it, not D-450)
- **Model:** cheaper
- **Risk:** none
- **Checks:** written first, failing: `tests/view/broth-and-pemmican.test.mjs` for the rows, the two explanations and the two cards; before each build or test at least 5 GB of memory and of disk free, waited for in a loop, the tests in 2 processes, never a whole directory of tests; `npm test -- tests/view/broth-and-pemmican.test.mjs`; `npm test -- tests/view/body-row.test.mjs`; `npm test -- tests/view/body-row-dish.test.mjs`; `npm test -- tests/view/body-row-explanation.test.mjs`; `npm test -- tests/view/stew-dish.test.mjs`; `npm test -- tests/view/mushrooms-dish.test.mjs`; `npm test -- tests/view/knowledge-facts.test.mjs`; `npm test -- tests/quality/test_dish_effect_types.py`; `python -B .the-way/elements/common/foundation_check.py`; one headless browser at a time with at least 6 GB of memory free, closed at the end
- **Depends on:** Slices 4 and 5 · Foundation entries, rows 10 and 12

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 10 — 10. D-1027: „pemikan {n} min” under satiety, „polewka {n} min” under health, and the sentence of the explanation — D-1027
- Foundation entries, row 12 — 12. D-450: what the explanations say of a dish names the dish under health too — D-450

## Foundation entries of your Read, ranges as they stand now

- D-450: foundations/decisions.md:14487-14548
- D-1027: foundations/decisions.md:14636-14658
