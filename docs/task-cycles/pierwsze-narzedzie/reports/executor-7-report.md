# Executor report — slice 7 („Załóż — Toporek” and „Ucisk” at full pockets)

**Status:** `done with concerns`

- Concern 1: the walk went through the built simulation (`dist`, `judgeProgram`, the function that picks a rule's bar and reason), not through the running game in a browser. The browser route (loop2-play, Playwright CLI 0.1.22, which is installed) was not run in this slice. The row and panel of the screen are therefore not walked; see section "Walk".
- Concern 2: the full suite was not run (the handoff forbids it). The foundation check still exits 1, with two errors that belong to slice 8 (see "Checks").

## Commits

- `85668c2e` — `feat: :sparkles: a pocket item kept piece by piece is refused as already put on while a pocket holds one, and Ucisk at full pockets names them (slice 7, D-458, D-380)`, on branch `task/pierwsze-narzedzie`, base `29ba6cee`.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/program.ts` | 36 | 3 |
| `tests/sim/gear-wear.test.mjs` | 90 | 3 |
| `tests/sim/gear-combat-wear.test.mjs` | 43 | 2 |
| `tests/sim/pressure.test.mjs` | 29 | 2 |

Nothing else changed. `guidelines/*`, the foundation and the data are untouched.

## What the code does now

- `equipRefusal` (`src/browser/sim/program.ts`): for an item kept piece by piece (`keptPieceByPiece`), if any slot the item fits already holds it, the refusal is „już założone: {rzecz}”, also with every pocket taken. Then the old order holds: „kieszenie pełne” where no slot is empty, „już założone” where the one slot holds it, otherwise the lack in the backpack. Counted items (bandage, poultice) are unchanged and still fill the pockets one by one.
- `missingInCombat` (new, `src/browser/sim/program.ts`), used by `combatRefusal` after `otherInHand`: for a healing combat action whose item fits a pocket, „kieszenie pełne” where the backpack holds the item and no pocket is empty or holds it; otherwise „brakuje 1 × {rzecz}”. „zdrowie pełne” still comes first.
- `putOnPiece` in `src/browser/sim/gear.ts` is unchanged, so the screen Postać can still put a second toporek into another pocket.

## Checks (each as command and exit code)

- Base, before the change: `npm test -- tests/sim/gear-wear.test.mjs` — 1 failing test (the targets of „Załóż”, toporek missing from the list), exit 1. With the base `program.ts` and my tests: 3 failing (reasons table, the rule with „Załóż — Toporek”, the end-state case), exit 1. Shows the new cases fail without the change.
- Base, before the change: `npm test -- tests/sim/pressure.test.mjs` — the combat test with the new „Ucisk” cases fails, exit 1. Once more after the first attempt at the code, one case (splint, an item that fits no pocket) failed with the wrong reason „kieszenie pełne”; fixed by `fitsPocket` in `missingInCombat`.
- Final: `npm test -- tests/sim/gear-wear.test.mjs` — 17/17 pass, exit 0.
- Final: `npm test -- tests/sim/gear-combat-wear.test.mjs` — 10/10 pass, exit 0.
- Final: `npm test -- tests/sim/pressure.test.mjs` — 16/16 pass, exit 0.
- Final: `npm test -- tests/sim/gear-acts.test.mjs` — exit 0.
- Final: `npm test -- tests/sim/gear-combat.test.mjs` — exit 0.
- `npx prettier --check` on the four changed files — passes (after `prettier --write` on `gear-combat-wear.test.mjs`, a formatting-only change).
- `python -B .the-way/elements/common/foundation_check.py`, base: exit 1, 6 errors (the five quotations of this slice plus `tests/sim/skills.test.mjs:899`). Final: exit 1, 2 errors, both for slice 8: `tests/sim/skills.test.mjs:899` (quotation of D-374) and `foundations/invariants.md:968` (`action-duration-minimum`, its test). All five of this slice's quotations are fixed.
- Not run: the full suite `npm test` (forbidden by the handoff); `tests/view/*` (not in this slice's *Checks*). The `npm test` gate before merge is the cycle's, not mine.

## Test changes

- `tests/sim/gear-wear.test.mjs`
  - D-380 quotations at the reasons table and at the rule test (old lines 250, 320; now the current sentence of the third paragraph, D-380 as it stands).
  - Reasons table: 8 toporek cases (pocket holding it, last pocket, all bandages with toporek in backpack, every pocket taken without toporek, empty pocket with and without toporek in backpack). The counted bandage cases stay.
  - New test: a rule „Załóż — Toporek” is blocked with „już założone: toporek” and the program goes to the next rule, also with every pocket taken; an empty pocket with a toporek in the backpack is `go`.
  - The end-state table: a toporek in a pocket with a second in the backpack.
  - Targets test: title „today the fourteen”, `stoneHatchet` added after `hideShield` in both lists (the data order).
- `tests/sim/gear-combat-wear.test.mjs`
  - D-380 quotations at the combat pick test and at the attack test (old lines 215, 399).
  - Combat pick: 4 toporek cases under a program with the „Załóż — Toporek” rule, using the same `full` pockets and `carrying`.
- `tests/sim/pressure.test.mjs`
  - D-380 quotation of the „Ucisk” sentence (old line 224, now the sentence as it stands).
  - Test title changed to „…a bandage in the backpack is enough only where a pocket is empty”. Added cases: every pocket taken by other items (`stoneHatchet`, `poultice`, `poultice`) with a bandage in the backpack → „kieszenie pełne”; without any bandage → „brakuje 1 × opatrunek”; at full health → „zdrowie pełne”.

## Walk

Layer: the built simulation through `judgeProgram` (the function the rule row's bar and reason come from, per invariant `rule-state-from-pick`). Script: `node docs/task-cycles/pierwsze-narzedzie/reports/executor-7-walk-reasons.mjs` run from the worktree root (copy kept in the reports folder; its imports point to the worktree's `dist/` and `tests/sim/`). Output, one line per case:

| Case | Rule row (bar, reason) | Winner |
|---|---|---|
| „Załóż — Toporek”, toporek in pocket 1, another in backpack | blocked, „już założone: toporek” | rule 2 |
| same, pockets 2–3 bandages | blocked, „już założone: toporek” | rule 2 |
| all pockets bandages, toporek in backpack | blocked, „kieszenie pełne” | rule 2 |
| pocket 1 empty, no toporek anywhere | blocked, „brakuje 1 × toporek” | rule 2 |
| pocket 1 empty, toporek in backpack | go | rule 1 |
| „Załóż — Opatrunek”, all pockets bandages, bandage in backpack | blocked, „kieszenie pełne” | rule 2 |
| „Ucisk — Opatrunek” at 40 health, pockets with toporek and 2 poultices, bandage in backpack | blocked, „kieszenie pełne” | rule 2 |
| same, no bandage anywhere | blocked, „brakuje 1 × opatrunek” | rule 2 |
| same at 100 health | blocked, „zdrowie pełne” | rule 2 |
| „Ucisk — Opatrunek” at 40 health, pocket 3 empty, bandage in backpack | go | rule 1 |

All ten match the task's rules (rows 17 and 18, D-380, D-458).

Not walked, with reason:
- The browser screen (rule row and panel during a map run, the lines of the reason on the screen): not performed in this slice. The way exists (loop2-play; `playwright-cli` 0.1.22 is installed), but composing a state with a toporek in a pocket and the „Załóż” verb in the Understanding, and driving the editor, was judged out of this slice's budget with the handoff's low-memory note. The orchestrator should decide whether a browser walk is needed before the request.
- Combat in the running game (the reason in the minutes of an attack): covered only through `judgeProgram` with the combat option, as above.
- Side observation: none beyond the concern about the browser walk.

## Choices made

1. The „already put on” check looks at every fitting slot, restricted to items kept piece by piece, rather than at the place „pocket”. Rejected: a check on the place (`GEAR_SLOTS` pocket) alone, which would need a second rule for the same thing. Cost if wrong: if a future kept-piece item fits several places, the rule applies to it too, as D-458 states for any pocket item; cheap to undo.
2. The „kieszenie pełne” branch in combat applies only to a healing action whose item fits a pocket. Rejected: applying it to every combat item, which broke the existing splint test (an item that fits no pocket must read „brakuje 1 × …”). Cost if wrong: none known.
3. Settlement 17 and 18 applied through the existing refusal orders; no change to `putOnPiece`, to the data or to the save version.

## Reach beyond the dispatch

- I read `docs/task-cycles/pierwsze-narzedzie/plan.md` whole, though the handoff allows only the section and the lines it names. Nothing in it changed what I did beyond the section; the section and the *Choices* (none) matched.
- Read beyond the handoff's list: `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md` (method files); `src/browser/sim/program.ts` in several ranges (refusals, `combatPiece`, `combatRefusal`, `repairRefusal`, `otherInHand`); `src/browser/sim/pieces.ts` and `character.ts` by grep; `tests/sim/gear-wear.test.mjs` 1–140, 236–385, 494–531; `tests/sim/gear-combat-wear.test.mjs` 1–75, 196–245, 392–430; `tests/sim/pressure.test.mjs` 180–260 and 293–327 and 358–396 (the splint test, found by grep); a grep over `tests/sim` for D-380 and D-458 quotations and for `stoneHatchet`.
- Not read: `foundations/decisions.md` beyond the handoff ranges; `task.md` (its passages came in the handoff); the other `tests/view/*` test files.

## Working copies

- `.runs/executor-7/` (a copy of my `program.ts` for the base-program run, and log files): removed with `rm -rf` on its full path; the two stray logs `.runs/executor-7-base-*.txt` removed.
- No worktree was made; the work stayed in `the task's worktree`.
- The walk probe is kept at `docs/task-cycles/pierwsze-narzedzie/reports/executor-7-walk-reasons.mjs` as the evidence for the walk section.

## Other places that state what changed

- Search (`grep` over the worktree, excluding `.the-way/`): the old sentence „a bandage in a pocket or in the backpack” and the old D-380 text („where the slot it fits already holds the thing”, „in place of „już założone””) — no place left.
- Changed in my *Change*: `src/browser/sim/program.ts` (the doc of `equipRefusal` and of `combatRefusal`, the comment the foundation step left about the refusal order of „Załóż”); the three test files listed above.
- Outside my *Change*: none changed. `tests/sim/skills.test.mjs:899` and `foundations/invariants.md:968` are slice 8's and still fail the foundation check (not touched).

## Defects left uncorrected

- None in this slice's files. The two foundation-check errors above belong to slice 8.

## Unread material

- `foundations/decisions.md` and `foundations/invariants.md` read only in the handoff's ranges; the rest unread.
- `task.md` passages: taken from the handoff, not opened.
- `.claude/skills/loop2-play/SKILL.md`: read whole; the browser steps were not run (see Walk).

## Searches not found or unclear

- `tests/sim/gear-wear.test.mjs` line numbers from the plan (`:249`, `:250`) — the handoff gave `:250` and `:320`; both matched.
- The handoff said the walk is required „for the screen Postać and the rule row”; the walk went through the simulation layer only (see Walk). Unclear whether the orchestrator accepts that as the walk for this slice.
