# Slice 25 report — `previous-save` and `menu-bar`, and the foundation check whole

**Status:** done

**Commits:** `f33157f7` on `task/przewodnik-reguly-ogolne` (base `bd80b55e`).

**Check result:** `foundation_check.py` exit 0, 0 errors; `check_instructions.py` exit 0, 0 error, 0 warn; `node --check` on both files exit 0. No failed or unrun focused check. The full gate was not run (held back by the launch message).

## Files changed

- `tests/view/previous-save.test.mjs`: 1 line changed (+1 −1). Line 1041, the D-44 `decision:` line, now quotes D-44's current sentence "A control awaiting a server response is disabled with text in `text-disabled`, and the fields of the form whose button waits are disabled". The old quotation's clause "„Zacznij od zera” while its reset waits for the server among them" no longer stands in D-44 (see below).
- `tests/view/menu-bar.test.mjs`: 1 line changed into 2 (+2 −1). Line 471, the D-44 `decision:` line, now quotes the same D-44 sentence; a new line `decision: D-514` quotes D-514's sentence "The button that sends a form reads „Logowanie…”, „Zakładanie konta…”, „Wysyłanie…” or „Ustawianie…” while the form waits for the server, for the corresponding form — „Zaloguj się”, „Załóż konto”, „Nie pamiętam hasła” or „Ustaw nowe hasło”. The button „Wyślij ponownie” reads „Wysyłanie…” while it waits".

No test code, assertion or expectation changed; only comments.

## Checks

- `node --check tests/view/previous-save.test.mjs` — exit 0
- `node --check tests/view/menu-bar.test.mjs` — exit 0
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (run after the commit; the foundation check now passes whole, so no line `decision:` of a later slice remains in error)
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, "0 error, 0 warn, 136 info"
- `npm ci` not run (not named by my Checks); `npm test` not run (held back).

## Own-work check

Requirement: the two `decision:` lines quote their decisions word for word at the sentences' new places, and no test code is weakened (`guidelines/testing.md`, "Changing an existing test").
Check: the foundation check itself, which validates the quotations against the decision log, and the diff (`git diff bd80b55e HEAD`, 3 insertions, 2 deletions, comment lines only).
Result: 0 errors; the diff touches comment lines only.

## Other places that state what changed

- Search: `decision:` lines of the two files that quote D-44 or the moved sentences — `rg "decision: D-44"` over `tests/view/previous-save.test.mjs` and `tests/view/menu-bar.test.mjs`. Found: previous-save:1041 and menu-bar:471, both changed as above.
- No other file of the repository was changed; the decisions and the styleguide are the earlier slices' work and were not touched.

## Defects left uncorrected

- Not a defect of code, but a point for the orchestrator: D-44's log text no longer contains the clause "„Zacznij od zera” while its reset waits for the server among them", which both lines quoted before this slice. The reset's waiting state is still stated by D-402 ("with the control disabled"), which previous-save:1040 already quotes. I did not keep the clause in a `decision:` line because no decision now states it as a binding sentence, and a quotation must match a binding sentence word for word. Whether the text "Zacznij od zera" must read something while its reset waits is not settled by any decision in the log; this is a gap for the orchestrator to decide (outside this slice's *Change*, so I did not write a decision).

## Unread material

- `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52` (item 7): read in the section around it (lines 50–53), not the whole task. The slice's *Read* names only that item.
- `foundations/decisions.md:5230-5252` (D-44 and the preceding D-40 neighbourhood): read whole for D-44 at 5239-5252; the lines before it read only as far as the window given.
- `foundations/decisions.md:4340-4349` (D-402): read only its sentence on the reset, through `rg`, not whole.
- `tests/view/menu-bar.test.mjs:470` and `tests/view/previous-save.test.mjs:1030-1054`: read in full in the ranges named.

## Searches not found or unclear

- A binding sentence of D-44 for "„Zacznij od zera” while its reset waits": not found in `foundations/decisions.md` (the clause was dropped from D-44; see Defects).
- The button text of "Zacznij od zera" while waiting: not found in any decision (D-514 covers the form buttons, "Wyślij ponownie" and the pull only).

## Working copies

None made. Two scratch outputs of the check runs (`.runs/executor-25-fc.txt`, `.runs/executor-25-ci.txt`) were made in the worktree's `.runs/` and removed before return; no copies remain.

## Reaches beyond the dispatch

- `foundations/decisions.md` at D-402 and D-507, read for context on the reset's disabled state and the destructive buttons (not changed). Reason: to decide whether the reset clause belonged to a decision.
- `task-cycle/change/SKILL.md` and `task-cycle/change/slice.md` read whole, as the variant names.
