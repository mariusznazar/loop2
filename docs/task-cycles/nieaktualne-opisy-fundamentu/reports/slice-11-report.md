# Slice 11 report — the strip of a region and the body row

Worktree: `the task's worktree`
Base: `0ee381bf0c486e024e1ceefa4278834782c24971`, branch `task/nieaktualne-opisy-fundamentu`.

## What changed

- D-331 (`foundations/decisions.md`, binding sentence in the first paragraph): „the icon of the creature that attacks on it” → „the icon of the first attacker the map's data give”. Word for word from the task's Decisions in play; only „and in it” and the comma after it are the executor's joins, as the plan allows. The decision holds 502 binding words.
- D-331 test quotes: `tests/view/page-screens-by-address.test.mjs` lines 429 and 677 now quote the new sentence.
- D-337 (`foundations/decisions.md`): the clause „while the backpack stays a line with no bar” is removed from its binding sentence, so the sentence ends „…and its note under the bar.” The decision holds 574 binding words.
- D-337 Verification: the clause `tests:` is removed, because the binding words changed (*To do* 2). Its parts were checked as follows, before the clause left:
  - Held by a test with a `decision:` line (no change needed): each value in its own cell (`body-row-cells.test.mjs:172`); name, number, bar and note under the bar (`body-row-cells.test.mjs:256`, quote shortened, see below); the notes under temperature and satiety, none under health and nature energy, from game minute zero (`body-row-cells.test.mjs:488`, and the note sentence at `:489`/`:518`); the minutes of Otulina, the clothing and the sentence of „{n} is the whole game minutes” (`body-row-cells.test.mjs:490`, `:519`, `tests/sim/clothing.test.mjs:381`, `tests/view/body-row-warm-clothing.test.mjs:65`); the bars of satiety, health and nature energy (`body-row-cells.test.mjs:296`); the temperature scale (`body-row-cells.test.mjs:359`); the number below the threshold and nature energy never in danger, the pulse and reduced motion (`tests/view/body-row-motion.test.mjs:230`, `:280`, `:331`); the cells as buttons (`body-row-cells.test.mjs:257`, `tests/view/body-row-explanation.test.mjs:238`).
  - No line, in a test file this slice does not change: the name of the open cell and of the cell under the pointer in `text-strong`. It moves to the unchecked parts.
  - The backpack part leaves with the clause; no test quotes it.
- `tests/view/body-row-cells.test.mjs:256`: the `decision:` quote of D-337 drops the backpack clause, so it stays in the binding sentences.
- Verification of D-337 now reads: no invariant and no test checks the look of the notes and the height of the marker, or the name of the open cell and of the cell under the pointer in `text-strong`; an agent compares a change with that part, with the existing complies and violates pair (the pair covers the look only; the name of the open cell has no pair, its boundary is clear).

## Decisions not touched

D-207, D-208, D-239, D-247, D-404 and invariant `new-account-first-pass` were not touched. No new decision was needed; no number was taken from D-1675.

## Checks

| Check | Result |
| --- | --- |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, "0 errors" |
| `npm test -- tests/view/body-row-cells.test.mjs` | 9 pass, 0 fail |
| `npm test -- tests/view/page-screens-by-address.test.mjs` | 23 pass, 0 fail |
| `npm test -- tests/quality/test_quality_invariants.py` (through `.runs/heavy/heavy.py`) | 8 tests, OK |

Disk before the runs: about 158 GB free on `C:`. `LOOP2_INVARIANT_PROCESSES=2` was set; one test file ran at a time.

## Left unchecked

- The full gate and `python -B .the-way/instruction-files/check_instructions.py` were not run: the handoff's checks do not name them, and the cycle's full run is its own.
- D-337 parts without a test line: the look of the notes and the height of the marker (as before), and the name of the open cell and of the cell under the pointer in `text-strong`.

## Working copies

No working copy was made in `.runs/slice-11/`; all checks ran in the worktree itself. Command logs were written as `.runs/slice-11-fc.txt`, `.runs/slice-11-t1.txt`, `.runs/slice-11-t2.txt` and `.runs/slice-11-q.txt` under the worktree's ignored `.runs/`; they are removed after this report.

## Commit

One commit with the three files by path: `foundations/decisions.md`, `tests/view/body-row-cells.test.mjs`, `tests/view/page-screens-by-address.test.mjs`.

## Unread material (given when asked again)

**Unread material:** not attested: the resumed executor read only its handoff, and the work was done by an agent it dispatched.
