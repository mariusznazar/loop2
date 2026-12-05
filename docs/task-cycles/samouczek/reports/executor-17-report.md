# Executor report — slice 17 (tests of the explanation of health)

**Status:** done with concerns

**Commit:** `62b3a3db` on `task/samouczek` (base `0ad21310`). Committed by path: `tests/view/body-row.test.mjs`, `tests/view/body-row-explanation.test.mjs`. No product code changed.

## Files changed

| File | Change |
|---|---|
| `tests/view/body-row-explanation.test.mjs` | 47 lines changed (insertions and deletions): header comment, new `HEALTH_EXPLANATION` constant, the switch test extended to the health cell, the old „health is no button” case replaced by a health open/close case |
| `tests/view/body-row.test.mjs` | 52 lines changed: the old „health has no explanation” case replaced by two cases: the losses and regain words, and the regain per rank of „Szybkie gojenie” |

Diff stat of the commit: 2 files, 86 insertions, 13 deletions.

## What the tests hold

- `body-row-explanation.test.mjs`
  - the health cell is a `BUTTON` with `aria-expanded` false at first; a click opens `HEALTH_EXPLANATION` (the C8 sentence with 0,35 / 0,05 for Ala, who has no rank) right under `.body-cells` and above `.backpack-text`; a second click closes it and removes `aria-controls`;
  - a click on health switches from energy to health with one explanation open at a time.
- `body-row.test.mjs`
  - `bodyExplanation("health", LAS, character)` returns the C8 sentence exactly for a character without ranks; with `withData` changing `healthLossChilled` to 0,5 and `healthLossStarving` to 0,2, the words follow the data;
  - the regain word is `0,05` with no rank, `0,1` with one rank and `0,15` with two ranks.
- The old cases are gone: „health has no explanation: its cell is no button” and „the health cell is no button and opens no explanation”.
- Every `decision:` line in the touched cases quotes the current wording of D-450, D-337 or D-387 (the quotes that the foundation check flagged were rewritten to begin at a sentence start).

## Choice made (adaptation, to be read by Slice 19)

- **Argument position of the character.** The plan says `bodyExplanation` takes "the map run's character as its new argument (C7)". The function already takes a third argument, `worn: Worn = nothingWorn()`, and `src/browser/view/body-row-cells.tsx:270` already passes `run.character` there. Its type `Worn` is `Pick<RunCharacter, "gear" | "gearPieces">`, so it does not expose `skills`. I did not add a fourth argument: the tests pass the character as the third argument, `bodyExplanation("health", LAS, character)`. Slice 19 must widen that parameter's type to include `skills` (or the character) and read `skillBonus(skills, "healthRegain")` from it. Cost if wrong: one parameter type plus one call site, both in the same file.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Body-row unit tests | `npm test -- tests/view/body-row.test.mjs` | 1 | 26 pass, 2 fail: „the explanation of health gives the losses of chill and of hunger, the regain and the combat, from the data” (AssertionError: explanation is `null`) and the per-rank regain case (`TypeError: Cannot read properties of null (reading 'split')`, because the explanation is `null`). Both fail for the expected reason until Slice 19. Output: `.runs/executor-17/body-row-run.txt` |
| Body-row explanation tests | `npm test -- tests/view/body-row-explanation.test.mjs` | 1 | 3 pass, 2 fail: the switch case (at the health step the click opens nothing: `expected "Poza walką…", got "Czary kosztują…"`) and the health open case (`expected "BUTTON", got "DIV"`). Both fail for the expected reason until Slice 19. Output: `.runs/executor-17/body-row-explanation-run.txt` |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 1 | 1 error: `tests/view/shared-controls.test.mjs:899: the quotation stands in no binding sentence of D-337`. This error is also on the base (base had 2 errors: `body-row.test.mjs:553`, which this slice fixed, and this one). Not in this slice's files; not changed. Output: `.runs/executor-17-fc.txt` |
| Formatting | `npx prettier --check` on the two files | 0 | All matched files use Prettier code style (after one `--write` on `body-row.test.mjs`, a formatting-only change) |

Not run: the whole gate (`npm test` with no file), as the handoff forbids. No invariant test was written or changed in this slice, so no seen-failing run applies.

## Own-work check (section 3)

- Requirement: the health cell is a button, its click opens the C8 sentence exactly, and `bodyExplanation` takes the character's ranks into the regain.
- Check: the exact-string assertions in both files, and the 0 / 1 / 2 rank regain assertions.
- Showed: the assertions are present and fail now, as Slice 19 is expected to make them pass. No passing run was needed. A mutation check in the head: a constant regain of 0,05 would fail the one-rank and two-rank cases; a missing health button would fail the tagName check; an explanation placed under the backpack would fail the sibling check.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-450 (12146-12225), D-337 (11797-11925) and D-387 (6810-6839): read only in part, by `sed` ranges and `grep` for health wording. Their lines were cut at 600–700 characters, so their full text is not read. The quotes I wrote were checked against the foundation check, which passes them except the one error above.
- `task.md`: not read; the To do 6 passage was taken from the handoff.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`: read whole.
- `guidelines/coding.md`, `src/browser/AGENTS.md`: read whole.
- `guidelines/testing.md`: read lines 1–177 of 510; the rest not read (see Unread material).
- `guidelines/styleguide-browser-view.md`: read lines 1–509 of 2417, the rest not read.
- `foundations/part_map.md`: not read.
- `.the-way/task-cycle/change/walkthrough.md`: not read. My judgment: the change alters no screen and no user-visible behaviour (tests only), and the health-cell behaviour waits for Slice 19 by the plan, not by a walk named in this slice's section. If the orchestrator reads the walk as owed by a slice that leaves behaviour to a later slice, this report needs a walk, and this is the one point to check.
- `the author's rule file on git`: read before the commit, as the global rules require.

## Other places that state what changed

Searched `tests/`, `src/` and `guidelines/` for „no button”, „holds the place of their frame”, „opens nothing”, „opens no explanation”.

- Changed: `tests/view/body-row-explanation.test.mjs` lines 2–5 (header comment), the health case and its D-337 quote (formerly lines 182–194), and the switch case; `tests/view/body-row.test.mjs` the former health case at line 552 and its D-337 quote at line 553.
- Named, not changed (outside my *Change*): `tests/view/body-row-cells.test.mjs:271-273` — the header comment says „a health cell that is one [a button]” is caught here, and the test at about line 274 is titled „… three are buttons and health is none”. Both still state the old thing. Not sent back to me; not changed.
- Named, not changed: `tests/view/shared-controls.test.mjs:899` — the D-337 quote the foundation check reports as not binding (see Checks).

## Unread material

- `guidelines/testing.md` lines 178–510 (of 510).
- `guidelines/styleguide-browser-view.md` lines 510–2417 (of 2417). The rules I relied on (the value-cell role row, the health-cell button rule in „States of shared controls”, and the „Every background with its text” rule) were read in the first page.
- `foundations/part_map.md` (lines 3–33, browser-view) — not read.
- `foundations/decisions.md` D-450, D-337, D-387 — read in part only (see Reaches).
- `task.md` — only the passages the handoff copied.

## Searches not found or unclear

- Where `bodyExplanation` should take the character: the plan says "new argument", but the function already takes the run's character as its third argument typed `Worn`, which lacks `skills` (see Choice made). Unclear to me which the orchestrator wants; I kept the third argument.
- The foundation check requires each `decision:` quotation to begin a sentence of the decision, not only to appear in it. The handoff did not say so; I found it by running the check.

## Working copies

- `.runs/executor-17/` — kept: the two test run outputs (`body-row-run.txt`, `body-row-explanation-run.txt`). Not a worktree.
- `.runs/executor-17-fc.txt` — kept: the foundation check output.
- No git worktree or clone was made. A temporary copy of the old test file made for the Prettier comparison was removed.

## Process remarks for the cycle

- The commit is authored with the address of the `mariusznazar` account rule (`the author's address`), as the git rules give; not changed.
- The cycle should decide whether the shared-controls D-337 quote error is this slice's or a foundation step's (it is on the base).
