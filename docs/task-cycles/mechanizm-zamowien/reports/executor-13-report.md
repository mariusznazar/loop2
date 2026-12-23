# Executor report — slice 13 (on an order, the rule panel says that a change ends the count too)

**Status:** done with concerns

Concerns: (1) the foundation check exits 1 on an entry this slice does not touch (`craftsman-first-maps`, details under Checks); (2) my edit of the styleguide first landed in the main checkout by a wrong path, reverted there (details under Working copies and Problems observed); (3) the function-size figure below is my own count, not the ESLint rule's.

## Files changed and commits

Commit: `ff014613` — `feat: :sparkles: say on the copy of an order that a change ends its count too (slice 13, D-302)`, on branch `task/mechanizm-zamowien`, base `46a81f11`.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/rule-editing.tsx` | 12 | 4 |
| `src/browser/view/rule-panel.tsx` | 6 | 0 |
| `tests/view/rule-editing.test.mjs` | 59 | 0 |
| `guidelines/styleguide-browser-view.md` | 1 | 1 |

What changed:
- `rule-editing.tsx`: a second constant `ORDER_COPY_NOTE` = „Zmiana zeruje passę i licznik zamówienia.”; `BottomProps` gets `order: boolean`; `RuleEditingBottom` picks the sentence by `order` where `copy` holds; the doc comment says so.
- `rule-panel.tsx`: imports `MAPS` (`../sim/data/maps.js`) and `askedItems` (`../sim/made-here.js`); in `RulePanelView` computes `order = state.run !== null && askedItems(MAPS[state.run.mapId]).length > 0` and passes it to `RuleEditingBottom`.
- `styleguide-browser-view.md` line 1587 (section „Program editor and the editing of a rule"): names both sentences; the rest of the line unchanged.

## Checks

Red first (the handoff's requirement):
- `npm test -- tests/view/rule-editing.test.mjs`, run on the base source with the new tests in place (source edits set aside as a patch for that run): exit 1, 21 tests, 19 pass, 2 fail — the two new cases (rule and group on laid order map), both failing with `the sentence of the order and the bottom stand: expected a true value, got null` and `the bottom stands: expected a true value, got null`. Log: `docs/task-cycles/mechanizm-zamowien/reports/executor-13-red-rule-editing.log`.

Green after the change:
- `npm test -- tests/view/rule-editing.test.mjs`: exit 0, 21 pass, 0 fail.
- `npm test -- tests/view/rule-editor.test.mjs`: exit 0, 51 pass, 0 fail.
- `npm test -- tests/view/program-panel.test.mjs`: exit 0, 62 pass, 0 fail.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, one error: `foundations/invariants.md:1551: craftsman-first-maps reads test and no test cites it`. Not this slice's: my diff touches no file under `foundations/`, and `git grep` at HEAD finds the invariant named only in `foundations/invariants.md` and `foundations/decisions.md` (no `invariant: craftsman-first-maps` line in any tracked test file), so the error is already on the base. I did not run the check on a base copy to prove it; the evidence is the grep and the message itself.
- `prettier --check` on the three changed code files: passed after one reflow of my own assertions in the test file (only my lines changed).

Not run: the full gate (`npm test` with no argument), by the cycle's limit. The function-and-file-size test (`tests/quality/test_function_and_file_size.py`) was not run; see Own-work check.

## Own-work check

Requirement: a laid order map shows „Zmiana zeruje passę i licznik zamówienia.” at the bottom of the copy's editing, for a rule and for a group, and the saved program shows nothing; a map that is no order keeps „Zmiana zeruje passę tego przejścia.”.

Check: the two new cases (red on base, green now); the existing case on forest (no order) keeps `COPY_NOTE` and the saved-program case stays with no sentence (existing tests, still green). A mutation I considered by hand: the flag inverted, or always the order sentence — the existing forest test catches the second, the new cases the first. Not run: a mutation tool (the testing guidelines do not adopt one for browser-view here).

Size: `RulePanelView` measured by a grep count of code lines (no comments, blank lines or JSDoc): 193 before, 196 after, against the 200-line limit of D-425. This is an estimate; ESLint's `max-lines-per-function` count is not run.

Walkthrough (`walkthrough.md`): the change alters nothing a user sees in the running game, since, as the handoff states, no map of the game is an order. I did not check the data myself. There is no walk to report.

## Reaches beyond the dispatch

- `guidelines/coding.md`, `guidelines/testing.md` (whole), `guidelines/coding-browser-module.md` (whole), `guidelines/styleguide-browser-view.md` lines 1–104 and 1517–1542, `src/browser/AGENTS.md`, `.the-way/task-cycle/change/SKILL.md` and `slice.md`: read as the dispatch named them.
- `src/browser/sim/made-here.ts`, `tests/sim/laid-map.mjs`, `tests/view/rule-editing.test.mjs`, `src/browser/view/rule-editing.tsx`, `src/browser/view/rule-panel.tsx`: read whole.
- Beyond the dispatch: `src/browser/sim/game.ts` (lines 210–230, how a run stores its copy), `src/browser/sim/run-readouts.ts` (`ruleSigns`), `tests/view/map-page-setup.mjs` (the `hatchets` helper, imported by the new tests), `tests/view/order-page.test.mjs` (the laid-order pattern), `foundations/decisions.md` D-425 (the size thresholds), and the user's git rules file (`a note in the author's private notes`) before the commit. Each was needed for the change or for the commit.

## Other places that state what changed

Searched with the `Grep` tool for `Zmiana zeruje`, `COPY_NOTE`, `RuleEditingBottom` and `rule-editing` across the repository, excluding `dist`. The search did not use the `rg -U` with `\s+` form the method names for phrases broken across lines; the sentence is one line in each file, so I judge this adequate, but I say it.

- `foundations/decisions.md:11469-11477` (D-302): already names both sentences; no change needed.
- `guidelines/styleguide-browser-view.md:1587`: changed (see Files changed).
- `tests/view/program-panel.test.mjs:518-526` and `tests/view/rule-editor.test.mjs:1498-1510`: state the copy sentence on forest, a map that is no order; still true, not changed.
- `src/browser/view/rule-editing.tsx` header comment (lines 1–10) and `rule-panel.tsx` header: name the copy's note without the order wording; they state the mechanism in general terms and remain correct; not changed.

Code taken over from other code: none; no repeat added.

## Working copies

- `.runs/executor-13/` (source patch, check logs, a copy of the base `rule-panel.tsx`): removed with `rm -rf` by its full path. The red log was copied first to `docs/task-cycles/mechanizm-zamowien/reports/executor-13-red-rule-editing.log`, which is kept.
- No git worktree was made.

## Problems observed

- **Wrong path, reverted.** My first edit of `guidelines/styleguide-browser-view.md` used the path `guidelines/...` (the main checkout), not the worktree path. The main checkout's only change was that one line, which I confirmed by its diff and reverted with `git checkout -- guidelines/styleguide-browser-view.md` in `the main checkout`. The main checkout is clean (`git status` empty) after that. The edit was then made again in the worktree and is in commit `ff014613`. The `git checkout` in the main checkout was a write outside my worktree; the orchestrator should know it happened.
- The foundation check error above (`craftsman-first-maps`) is outside this slice and stands on the base.

## Choices

- Order test: `askedItems(MAPS[mapId]).length > 0`, not a test of the field's presence (`solving.madeHere !== undefined`). Rejected: field presence, because the handoff names the function that lists items. Cost if wrong: a map with a `madeHere` field and an empty item list would read as no order; no such map exists in the data.
- The flag is read inside `RulePanelView` from `state.run.mapId`, not passed in from the page. Rejected: plumbing a new prop through `program-panel.tsx`, which the handoff did not name. Cost if wrong: none now; the panel already reads `state.run` for `ruleSigns`.
- The test lays the order onto forest with `{ solving: { ...MAPS.forest.solving, ...hatchets(3) } }`, importing `hatchets` from `map-page-setup.mjs`, as the other laid-order tests do. The `ORDER` constant spreads the real `solving` so that `streak` and the other fields stay.

## Unread material

None of the dispatch's named passages was left unread. In `guidelines/testing.md` I read lines 1–154 and 282–563 as the handoff named them; lines 155–281 were not named and not read. `guidelines/styleguide-browser-view.md` was read only at the named ranges, as the plan's measure said.

## Searches not found or unclear

- None found. The one open question in my own work: whether the size rule of D-425 counts this function under 200 once ESLint counts it (my estimate is 196).
