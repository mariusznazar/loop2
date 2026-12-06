# Handoff — executor of Slice 21b (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base 88291bef44b84e29d8ddb168d7232c7cf46582fa. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-21b/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-21b-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- Put no file into the session's scratch directory or the system's temporary directory, logs of checks included.
- Do not run every test file of a directory one by one either: that is a stage of the gate, which the orchestrator holds back; run the tests your *Checks* name and those your change plausibly reaches.
- A guideline file your *Read* names is read whole, in parts where it is over a read's cap.
- Your report holds these sections by these names: **Own-work check** (a section of its own, made as section 3 of `change/SKILL.md` gives, before you return; a report without it comes back to you), **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (each `none` where nothing), and each check with its command and exit code.
- `foundation_check.py` quotations left to slices: D-456 to Slices 5 and 7; D-64 and D-187 to Slice 5; D-188 to Slices 5, 21b, 21c and 28; D-439 to Slices 5 and 8; D-468 to Slice 11; D-438 to Slice 13. The listed line of `trip-transfer` is no error.
- Slice 21 (report `.runs/task-cycles/sciany-drabiny/reports/executor-21-report.md`, which you may read) changed `tests/view/end-window.test.mjs` and added cases there; your slice only brings the quotations of D-188 in the files of your *Change* to the words the foundation step wrote (foundation entries row 29), leaving every assertion as it is.

## Working copies (copied word for word)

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

## Your section of the plan (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

### Slice 21b — The quotations of D-188 in the tests of the trip plan and of the end-of-run window

- **Goal:** The lines `decision:` that quote D-188 in `tests/view/trip.test.mjs` (about lines 157-158) and in `tests/view/end-window.test.mjs` (by search; about line 634) quote the words the foundation step gave D-188 for row 29 of Foundation entries — the warning of a cut trip plan goes by the height of the character's backpack (D-64) in place of the carrying capacity — so that `python -B .the-way/elements/common/foundation_check.py` reports none of them; no expectation, input or case name changes. Where the quoted words are a prefix that still begins a binding sentence of D-188 word for word, the line stays as it is, and the report says so.
- **Change:** `tests/view/trip.test.mjs` · `tests/view/end-window.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · Foundation entries, row 29 · `foundations/decisions.md:9501-9524` D-188 · `foundations/part_map.md:3-33` browser-view · `tests/view/end-window.test.mjs:620-645`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/trip.test.mjs` · `npm test -- tests/view/end-window.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`, reporting no quotation of D-188 in these two files
- **Depends on:** Slice 21


## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 29. D-188 and D-439 — the warning of a cut trip plan and the cut of the take list of a judging go by the height of the character's backpack (D-64) in place of the carrying capacity | decision (change) — the cycle's | To do 1 (the height acts wherever capacity acts) | Slices 5, 6, 8, 21, 21b, 21c, 28 |

Where each row's entry stands:

- Foundation entries row 29 — D-188, D-439

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:9507-9530 D-188`
- `foundations/part_map.md:3-33 browser-view`
- `foundations/decisions.md:13443-13481 D-439`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
