# Handoff: executor of slice 12

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root, never from another checkout): `.runs/wt-merge`
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slice 12 of the plan alone. Commit your work on the branch your worktree stands on; do not push, do not merge, do not start another slice.
- Base of the slice: `71e99b97a`
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md` (the passages you need are copied below). Plan: `.runs/task-cycles/rekordy-i-wprawa/plan.md` (your section is copied below). No spec.
- Two questions at start: trust boundary — yes (the saved game readers of `src/browser/sim/`); irreversible operation — no.
- Directory for working copies: `.runs/executor-12/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/executor-12-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.
- The repository is public: no path and no title of a private note in any committed file or commit message. Do not write such a path into your report either.
- Commit messages in English, in the style of `git log`; `git add` by path, never `git add -A`.

## Limits of the user on this computer

- No run of the full set of tests, no run of the whole directories `tests/sim` or `tests/view`, no full gate. GitHub Actions runs them.
- Before any test or build, check that at least 5 GB of memory is free. Tests run in 2 processes (`--test-concurrency=2`).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script> -- <command>`. Wait for a result with a loop that checks it, never with a fixed sleep.
- Code broken on purpose to try a test runs only with the test that has to catch it.

## Your worktree

It is a side worktree of the task on the branch `merge/rekordy-main`; the dependencies are installed. Commit on that branch and do not push. Do not touch the task worktree: another agent walks the game there.

## What changed since the plan was written

Both main branch merges the plan waits for are done: `3b3b8d345` is merged at `71e99b97a`. The main branch holds the version of the save 56 (the signposts of a journey), 55 before it. This change takes 57. The line ranges the plan gives have moved; find the places by their names. Check whether a kept carried document of version 56 exists on the main branch; where none does, the plan's words about the documents of the merged versions decide who makes it.

## Your section of the plan

### Slice 12 — the version 57 after the merge of the main branch

- **Goal:** The two other tasks take 55 and 56, so no version 54 may exist; where the main branch leaves a number with no document, the test of the versions is set as the main branch has it. Before this slice the orchestrator merges the main branch, with the versions 55 and 56 of two other tasks, into the task branch; the slice starts from that merge and does not start before both stand there. The version of the save goes up to 57 once, after the main branch with the versions 55 and 56 is merged into the task branch, in the last two slices; until then the branch keeps the number 53 with the new shape. In
  this slice `SAVED_GAME_VERSION` becomes 57. The document of version 56, kept whole as the main branch holds it, stands in the new
  `tests/sim/carried-document-56.mjs`, with its test of the fields in `tests/sim/carried-fields-56.test.mjs` and its place among the documents of
  `tests/sim/carried-versions.test.mjs` and `tests/sim/carried-journey.test.mjs`: its characters get 0 and 0, and its going journey pays all its practice and raises both records. `tests/sim/carried-fields-versions.test.mjs` demands the file of every
  version from 26 to 56; a list of versions with no document that the main branch may bring is left empty or removed where the documents stand, and a version whose document is still missing is named in the
  report. No version is compared in the reader, so the groups of versions stay. The fixture's documents say 57, the new fields of the main branch in them included. The slice also reads the merge: in
  `passMinutes` of `src/browser/sim/game.ts` the farthest tile is counted every minute as the main branch brought it, the practice nearer than the threshold is left out after that, „Najdalej” of the character still rises with the `farthest` of
  the journey, and a blow of a fight on a journey, which the main branch makes real, counts by the tile it was struck on. The slice leaves `tests/sim/saved-game.test.mjs`,
  `tests/sim/saved-game-dish.test.mjs`, `tests/sim/saved-game-fight.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs` and `tests/sim/carried-save.test.mjs`, which name the number, to Slice 13. It may be made beside no other slice.
- **Change:** `src/browser/sim/saved-game.ts` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-document-56.mjs` · `tests/sim/carried-fields-56.test.mjs` · `tests/sim/carried-fields-versions.test.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-journey.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:61-61` To do, item 11 · `.runs/task-cycles/rekordy-i-wprawa/task.md:130-130` Context, the version ·
  `guidelines/coding.md` · `guidelines/testing.md` ·
  `src/browser/sim/saved-game.ts:140-165` SAVED_GAME_VERSION · `src/browser/sim/game.ts:783-905` passMinutes · `tests/sim/carried-document-52.mjs:1-40` the head of a kept document · `tests/sim/carried-fields-52.test.mjs` ·
  `foundations/decisions.md:4130-4180` D-206 ·
  Foundation entries, rows 6 and 7 ·
  `foundations/invariants.md:1088-1096` save-version · `foundations/invariants.md:1438-1446` saved-game-reader
- **Model:** cheaper
- **Risk:** trust boundary — the saved game document that `src/browser/sim/saved-game.ts` reads
- **Checks:** the failing test comes first: `tests/sim/carried-fields-versions.test.mjs` names version 56 once the number is 57. Then `npm run build` and
  `node --test --test-concurrency=2 tests/sim/carried-fields-versions.test.mjs tests/sim/carried-fields-56.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-journey.test.mjs tests/sim/saved-game-records.test.mjs`, then through the shared queue
  `node --test --test-concurrency=2 tests/sim/carried-fields.test.mjs tests/sim/carried-version-groups.test.mjs tests/sim/saved-game-journey.test.mjs tests/sim/journey-practice.test.mjs tests/sim/journey-pace.test.mjs`
  with the test files of the fights and of the signposts on a journey the merge brought, `tests/sim/journey-attacks.test.mjs` and `tests/sim/journey-signposts.test.mjs`; `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, with no error. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 8 · Slice 11 · the merge of the main branch with versions 55 and 56

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — D-206 — both records are carried — D-206 — D-206 (unchanged: the new sentence stands in D-1531)
- Foundation entries, row 7 — D-546 — a carried journey pays its practice and raises both records; the exception of an older save — D-546

## Entries the foundation step wrote for the rows of the plan

- row 6: D-206 (unchanged: the new sentence stands in D-1531)

## Current ranges of the foundation entries it names

Where these differ from the ranges in the plan, these hold.

- `foundations/decisions.md:4130-4181` D-206
- `foundations/decisions.md:18120-18138` D-1531
- `foundations/invariants.md:1088-1097` save-version
- `foundations/invariants.md:1438-1447` saved-game-reader
- `foundations/invariants.md:1648-1657` journey-practice

## Passages of the task it names

#### task.md:61-61

11. **Numer wersji zapisu** rośnie do następnego. Postacie ze starszego zapisu zaczynają od 0 i 0, a podróż, która w nim trwa, kończy się jak powrót: liczy oba rekordy i wypłaca całą zebraną w niej wprawę, także tę z kafelka obozu, bo starszy zapis nie mówi, gdzie ją zebrano. Podróż już zakończona, ale niezamknięta, nie daje ani rekordu, ani wprawy.
#### task.md:130-130

- Zadanie podnosi numer wersji zapisu, więc nie idzie naraz z żadnym innym, które go podnosi, w tym z zadaniem 8. Przepis: `guidelines/coding-saved-game.md`, „Wersja podnoszona razem z kształtem”.

## Working copies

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
