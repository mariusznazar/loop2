# Executor report — slice 3: the last quotations of D-380 follow the entry

**Status:** done

**Commit:** `79c2296f` on `task/wytwarzanie-rzemieslnika`, on top of the slice base `01513a3b`.

## Files changed

| File | Added | Removed |
|---|---|---|
| tests/sim/piece-wear.test.mjs | 1 | 1 |
| tests/sim/pressure.test.mjs | 1 | 1 |
| tests/sim/spells-actions.test.mjs | 1 | 1 |
| tests/view/rule-editor.test.mjs | 1 | 1 |

Only the `// decision:` comment line of each file changed. No assertion, test name or other line changed.

## What changed, line by line

- `tests/sim/piece-wear.test.mjs:270` — D-380 quotation replaced. Old quote: "The {n} of „za małe zużycie…” is the wear of the piece in the main hand." (not in the entry). New quote: "„Napraw” names the hand first, then the wear, then the lack of the rope." (a binding sentence of D-380). The test's break is the refusal reading another club's wear, which the sentence's "the hand first, then the wear" ordering covers.
- `tests/sim/pressure.test.mjs:263` — D-380 quotation replaced. New quote: "„Ucisk” whose thing lies in the backpack, with full pockets, names „kieszenie pełne” and not „brakuje …”." (binding sentence of D-380).
- `tests/sim/spells-actions.test.mjs:243` — citation moved from D-380 to D-310, where the nature-energy ordering now lives (the D-380 Rationale says spells stand "before the lack of nature energy (D-310)"). New quote: the D-310 sentence "A program rule whose condition holds and whose action cannot be carried out names one reason: when there are several, the one of combat comes first, then the world and the backpack, then the nature energy, and a branch the character did not buy after them."
- `tests/view/rule-editor.test.mjs:1441` — citation moved from D-380 to D-310. The "Wyrzuć … brakuje 1 × {rzecz}" wording is held by D-310's example list. New quote is the prefix of the D-310 sentence up to „brakuje 4 × patyk”, which begins a sentence and holds the example reason form.

D-380 is still held by two lines (piece-wear:270, pressure:263), so it keeps its held status.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — before the change: 4 errors (the four lines above, "stands in no binding sentence of `D-380`"). After the change: `0 errors`, exit 0.
- `npm test -- tests/sim/piece-wear.test.mjs` — exit 0, 8 pass, 0 fail.
- `npm test -- tests/sim/pressure.test.mjs` — exit 0, 17 pass, 0 fail.
- `npm test -- tests/sim/spells-actions.test.mjs` — exit 0, 51 pass, 0 fail.
- `npm test -- tests/view/rule-editor.test.mjs` — exit 0, 13 pass, 0 fail.

The four test runs went one at a time, in the background, from the worktree itself. Logs are at `.runs/executor-3/piece-wear.test.mjs.log`, `.runs/executor-3/pressure.test.mjs.log`, `.runs/executor-3/spells-actions.test.mjs.log` and `.runs/executor-3/rule-editor.test.mjs.log`, all in the worktree's ignored `.runs/`. They are output, not a copy of the repository.

The full gate (`npm test` with no argument) was not run, per the binding words.

## Own-work check (section 3)

Requirement: the decision lines must quote sentences the shortened D-380 holds, or go where their condition left the entry, and nothing else of a test changes.

Check: the foundation check (exact quotation matching against binding sentences) and the four focused test runs. Result: the check passes with 0 errors and all four files pass. The only diff is the four decision lines.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-310 (around line 11535) and D-484 (around line 7516), read to find where the spell-ordering and "brakuje" wording now lives. The D-310 sentence was read whole. The D-484 read was a grep hit only; D-484 was not used for any quote.
- `.the-way/elements/common/foundation_check.py`, lines 72–92 and around 920–960, read to learn how a quotation is matched (substring, sentence start, at least three words).

## Working copies

No working copy was made. Tests ran in the worktree. The `.runs/executor-3/` log files are kept as test output, as listed above.

## Other places that state what changed

Search: `D-380` in `tests/` and `src/` (grep for the decision number in `*.mjs`, `*.ts`, `*.tsx`).

- `tests/sim/piece-wear.test.mjs:8` — a header comment says D-380 holds "the number in the refusal of the repair is the wear of the piece in the hand". That is prose, not a `decision:` line, and the handoff confines this slice to decision lines. Left unchanged. It now says more than the shortened entry holds, so the remainder is named here for the orchestrator.
- No other place in `tests/` or `src/` cites D-380.

## Unread material

- `guidelines/testing.md` — the file was printed by the shell, but I did not read it whole in context. The part I relied on is the decision-line rule, which the foundation check enforces, and which I confirmed by its own error output and its check code. The output was saved to a persisted file I did not open.
- `.the-way/task-cycle/change/SKILL.md` and `slice.md` — read whole.
- `guidelines/styleguide-browser-view.md:1505-1531` — read whole, though it is not in this slice's change; it was in the dispatch's read list.
- `foundations/decisions.md:9598-9619` (D-380) — read whole.

## Searches not found or unclear

- None that changed the slice. The `task.md` passage at line 455 was read as copied in the handoff; the full task file was not opened, as the handoff asks.

## Defects

None beyond the stale header comment named above.
