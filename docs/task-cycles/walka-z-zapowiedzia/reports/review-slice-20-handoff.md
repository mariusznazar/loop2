# Handoff: reviewer of Slice 20 (role `review-slice-20`)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`
- Method of the stage: `.the-way/task-cycle/review/SKILL.md`
- What you review: Slice 20 of the plan, the range `2fabade20..f7d93ddf0`; you made none of it. Read-only: you change no file of the branch
- Answers of the cycle's two questions: the change touches a trust boundary (here `src/browser/sim/carried-save.ts`, which take in data from saved documents) — check crafted input there; the task holds an irreversible operation (the carrying of saved games) that the change must only prepare, never perform
- The author's report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-20-report.md`
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what the section's Read names). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/review-slice-20-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/review-slice-20/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The full gate is not run; run only tests named by their file, under the limits below.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- D-206: `foundations/decisions.md:4124-4175`
- D-545: `foundations/decisions.md:4623-4635`
- D-546: `foundations/decisions.md:4636-4658`
- D-548: `foundations/decisions.md:4659-4680`
- D-547: `foundations/decisions.md:10299-10322`
- save-version: `foundations/invariants.md:1088-1097`
- former-identifiers: `foundations/invariants.md:1448-1457`

## Given by the requester

- New decisions of the reactions take numbers from D-1260 to D-1279 (the earlier ones are D-1240 to D-1245).
- Saved-game version: this task takes 47 (another task takes 46 and enters main first; merge it before raising the version; where the plan or a description says otherwise, 47 holds). They also touch `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts`, and a session adds a map: keep changes in shared files narrow.
- The maps are tuned once, at the end, by a measurement on GitHub.
- Before any test or build at least 5 GB of memory must be free; tests in 2 processes; wait for a result by a loop, not a fixed sleep. `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A deliberate breaking of code is run only with the test that should detect it. Never run the full gate locally (CI on the request is it). One browser at a time, with at least 6 GB free, headless.

## Working copies (word for word from the cycle's rules)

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

## Your section of the plan, word for word

### Slice 20 — every older game is carried to 46

- **Goal:** Every older game comes through. Where version 45 is on `main`, its full document is taken as `main` holds it at that version, out of its history, into a file of its own as `tests/sim/carried-document-44.mjs` is, and has its file of the fields; where `main` made a document of 44 of its own, that one stays, and what this task expects of a game with „Kopnij w łapę” stays checked. Where 45 is not on `main`, the version before the current one is 44, whose document stands since Slice 6, and nothing of 45 is made. A game of 44 may hold ranks of „Mocne plecy” and practice above the older thresholds, since pull request 311 raised no version, and keeps both. Carried are: „Kopnij w łapę” as „Kopnij” in programs, functions, the copy and the programs of loops; a tree with a removed branch or with the second rank of „Podcięcie”, which comes back empty with its points; a map run in a fight, which ends as every map run at a carrying does; and a player who knows a creature, who knows „Przeciwnik szykuje” and „Wytrzymałość” after it. The report of the carrying gains one field that says the fight changed: true where the document is older than version 46 and its player knows a creature, false otherwise; Slice 21 makes the sentence. A character of version 44 or later whose practice reached the two removed levels of „Walka bronią jednoręczną” or „Kopanie” keeps its practice, never shows negative points, and where its bought ranks no longer fit its points gets that tree back empty with all its points, named in the notice by the rule that stands (D-545); a test in `tests/sim/carried-trees.test.mjs` holds this. Each older version has its file of the fields, `tests/sim/carried-fields-44.test.mjs`, and that of 45 where it is on `main`, on the pattern of 43. `tests/sim/carried-fields-versions.test.mjs` asks for a file for every version from 26 to the one before the current: version 45, kept for another task, is named there as an exception while it is not on `main`, and the test fails once a file of that version stands beside the exception, so that the exception cannot outlive its reason. With 45 on `main` no exception is written, and nothing in the code says „45”. `main` with PR 317 is merged: read the line of this slice in the sections „What of PR 317 Slices 18 to 21 must cover” and „Other unmade slices made out of date” of `.runs/task-cycles/walka-z-zapowiedzia/reports/merge-5-report.md`; where this section states version 46 for the new record, 47 holds, and 46 is an older version. To make: the document and the fields test of version 46 and its case in `carried-versions`.
- **Change:** `src/browser/sim/carried-save.ts` · `tests/sim/carried-document-45.mjs` · `tests/sim/carried-fields-44.test.mjs` · `tests/sim/carried-fields-45.test.mjs` · `tests/sim/carried-fields-versions.test.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-save.test.mjs` · `tests/sim/carried-trees.test.mjs` · `tests/sim/carried-document-46.mjs` · `tests/sim/carried-fields-46.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/coding-saved-game.md` · `src/browser/sim/carried-programs.ts:225-310` the words of a gone part · `tests/sim/carried-fields-43.test.mjs` · `tests/sim/carried-fields-fixture.mjs` · `.runs/task-cycles/walka-z-zapowiedzia/task.md:77-77` To do, item 19 · `foundations/decisions.md:4124-4174` D-206 · `foundations/decisions.md:4623-4634` D-545 · `foundations/decisions.md:4636-4657` D-546 · `foundations/decisions.md:10231-10251` D-547 · `foundations/decisions.md:4659-4679` D-548 · `foundations/invariants.md:1088-1096` save-version · `foundations/invariants.md:1448-1456` former-identifiers · Foundation entries, rows 14 and 36
- **Model:** strongest — every older game of the player passes here once, and a loss is not seen until it is saved over
- **Risk:** trust boundary — `src/browser/sim/carried-save.ts` of the part map
- **Checks:** written first, failing: `tests/sim/carried-fields-44.test.mjs`, the one of 45 where it is on `main` and the cases of these versions in `tests/sim/carried-versions.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/carried-fields-44.test.mjs tests/sim/carried-fields-45.test.mjs tests/sim/carried-fields-versions.test.mjs tests/sim/carried-fields.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-save.test.mjs tests/sim/carried-trees.test.mjs tests/sim/carried-programs.test.mjs tests/sim/carried-functions.test.mjs tests/sim/carried-outings.test.mjs tests/sim/carried-team.test.mjs`, without the file of 45 where it is not on `main`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/carried-sweep-1.test.mjs tests/sim/carried-sweep-2.test.mjs tests/sim/carried-sweep-3.test.mjs tests/sim/carried-sweep-4.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 18 · Slice 19 · Slice 37 · Foundation entries, rows 14 and 36

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 14 — D-143, the first attack of any creature brings „Wytrzymałość” too, to every character — D-143
- Foundation entries, row 36 — D-1244, the sentence above a carried game says that actions of a fight use up strength, that part of the animals defends against a weapon and that „Przeciwnik szykuje” answers it — D-1244

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:77-77`

19. Zdanie po przeniesieniu starszej gry mówi, że czynności w walce zużywają siły, że część zwierząt broni się przed bronią i że odpowiada na to warunek „Przeciwnik szykuje”. Zapis gry z nową walką ma wersję 47.
