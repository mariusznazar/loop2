# Report - executor of slice 1

**Status:** done with concerns. The quotations are repaired and the foundation check passes. `npm run build` and the three test files of *Checks* did not run: the build waited in the shared queue until the 30 minute limit.

## Files and commit

Commit `8c810904` `test: :white_check_mark: quote the changed sentences of the scene decisions`, 5 files, 11 lines added, 16 removed. All changed lines are `// decision:` comment lines.

| File | Added | Removed | What |
|---|---|---|---|
| `tests/view/scene-host.test.mjs` | 1 | 1 | one quotation of D-316 |
| `tests/view/scene-picture.test.mjs` | 3 | 5 | three quotations of D-316 replaced, two scuffle lines removed |
| `tests/view/scene-timeline-effects.test.mjs` | 6 | 8 | six quotations of D-316 replaced, two scuffle lines removed |
| `tests/view/scene-marks.test.mjs` | 0 | 1 | one scuffle line removed |
| `tests/view/scene-figure.test.mjs` | 1 | 1 | the D-711 quotation about an animal |

Totals match the *Goal*: ten replaced D-316 lines, one D-711 line, five scuffle lines removed. No further quotation was named by the foundation check beyond these.

New quotations, taken from the entries:

- D-316: "What attacks the character runs in from the right edge of the frame and stands on the right of the character"
- D-711: "An animal moves by a description of its own, made of its own frames (D-834)."

## Checks

| Command | Exit | Note |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (before the change) | 1 | 16 errors, the 16 quotations of the *Goal* |
| the same, after the change | 0 | 0 errors |
| the same, after the commit | 0 | 0 errors |
| `python the shared queue script of the main checkout -- npm run typecheck` | 0 | |
| `node --check` on each of the five changed files | 0 | syntax only |
| `node node_modules/prettier/bin/prettier.cjs --check` on the five files | 0 | |
| `git diff -U0`, changed lines other than `// decision:` comments | none printed | before the commit |

Did not run:

- `python the shared queue script of the main checkout -- npm run build`: unfinished. Started in the background right after the typecheck, which began at 03:46:51. It only printed `heavy: waiting for another session` until 04:17:13, then I stopped the task. The build itself never began, so there is nothing to say about its run time or whether it can run in parallel.
- `node --test --test-concurrency=2 tests/view/scene-picture.test.mjs tests/view/scene-timeline-effects.test.mjs tests/view/scene-marks.test.mjs`, and the same for `scene-host.test.mjs` and `scene-figure.test.mjs`: not run, since they import `dist/`, which this worktree does not have without the build.

No test failed for me, so nothing was measured on the base.

## Own-work check

Requirement most at risk: "no test checks anything else than before". Check: the diff, filtered to changed lines that are not `// decision:` comments, printed nothing, so no assertion, test name or input changed. This shows the text of the tests, not that they pass; the passing run is the one missing above.

## Walk in the running product

The slice alters no behaviour a user sees: it changes only comment lines in tests.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`: the method file sends an executor of a slice there.
- The section *Verification* of `.the-way/elements/decisions/template.md`: the form of a `decision:` quotation.
- `the task's note in the author's backlog`: the user's rule to read it before a commit.

## Choices

- One D-316 quotation for all ten lines, ending at "on the right of the character", as the *Goal* asks for the sentence of where the attacker runs in from and stands. Way rejected: a different sentence for the lines about a death or a completion (the creature standing still, later in the same paragraph). Cost if wrong: the lines at `scene-timeline-effects.test.mjs`, test "a death or a completion in the 300 ms of the run in", quote a sentence less exact than it could be.
- I ran no tests against another worktree's `dist/`, and built nothing outside the shared queue.

## Problems observed

- Plain comments and test names still speak of the scuffle and cite D-316, which no longer states it: `tests/view/scene-picture.test.mjs`, the comment above "through the minutes of a combat the scene draws the wolf scuffling" and the comment `// D-316. Catches a cloud of the scuffle ...` above "the cloud of the scuffle stands over the middle of the gap". The latter test now carries no `decision:` line. The plan removes the scuffle in Slice 25 and Slice 26; I left them.

## Working copies

None made. `.runs/executor-1/` was not used.

**Other places that state what changed:** searched the files git tracks, `.the-way` left out, with `rg -U` for `stands\s+beside\s+the\s+mage\s+through`, `The\s+two\s+scuffle` and `takes\s+from\s+a\s+description\s+what`: no match. A search for a phrase of the new D-316 sentence did find `foundations/decisions.md` and three of the changed tests. Nothing else changed.

**Unread material:** none. D-316 and D-711 were read whole, and the five changed test files whole. `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md` and `src/browser/AGENTS.md` were read whole.

**Searches not found or unclear:** none
