# Report — executor of Slice 8 (task cycle `sciany-drabiny`)

**Status:** done

**Note:** the five test files expect version 19 and hold the ninth slot `back` in their hand-built gears; the reader of previous programs reads versions 1 to 19 and a program holding „Wyrzuć — {rzecz}”. Tests only; no product code changed.

## Commits and files

On `task/sciany-drabiny`, base `6d63a013`, head `9875ab65`, no push, worktree clean.

- `9875ab65` test: the tests that pin the saved game's version expect 19 and refuse version 18, the hand-built gears hold the ninth slot back, the quotation of D-439 follows its sentence, and the reader of previous programs reads each version up to 19 and a drop action

| File | Added | Removed |
|---|---|---|
| `tests/sim/saved-game-pieces.test.mjs` | 7 | 5 |
| `tests/sim/saved-game-spells.test.mjs` | 8 | 3 |
| `tests/sim/pieces-run.test.mjs` | 2 | 1 |
| `tests/sim/pieces-transfer.test.mjs` | 2 | 1 |
| `tests/sim/previous-programs.test.mjs` | 54 | 4 |

Total 73 added, 14 removed.

## What changed

- `saved-game-pieces.test.mjs`: `NO_GEAR_PIECES` holds `back: null` and its comment says nine slots; the case of version 13 loops over versions 13 to 18 and asserts `SAVED_GAME_VERSION === 19`; the comment above it counts the versions up to 19.
- `saved-game-spells.test.mjs`: asserts `SAVED_GAME_VERSION === 19` in the two places that pinned 18; a new refusal case, „the game of the current version held under version 18”, is added beside those for 14, 15 and 17; the comment names versions 17 and 18 as earlier ones.
- `pieces-run.test.mjs`: `NO_GEAR` holds `back: null`, its comment says nine slots. The file had no version literal.
- `pieces-transfer.test.mjs`: `NO_GEAR` holds `back: null`. The quotation of D-439 (about line 467) now reads the decision's sentence with „by the height of the character's backpack (D-64)” in place of „by the character's carrying capacity”. The file had no version literal.
- `previous-programs.test.mjs`: a version-19 entry in `DOCUMENT_OF_VERSION` (same programs and `hints` as the version-18 entry, version 19); the precondition asserts 19; the loop over versions reads 6 to 19; the comment counts versions 9 to 18 and 19 as the current one; the version-16 comment names the raises to 17, 18 and 19. A new case, „a program of the current version holding „Wyrzuć — {rzecz}” is read and appended with exactly that content”, carries two drop rules (`berry`, `hideCarrier`) through the reader and `appendPrograms`, with the expected program written out by hand as a clone of the input.

No assertion was weakened or removed. Every changed expectation is the version or slot count the requirement moves (D-206, D-456, D-484, D-64).

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/saved-game-pieces.test.mjs`, base `6d63a013` with the new test file not yet edited | 1 | 6 failing of 23: the current-version document (`back: null` extra), the edges (`shape`), version 13 (`19 !== 18`), and three „hold no piece”/„sent map run”/„fight” cases with `back: null` extra. Log: `.runs/executor-8/executor-8-pieces-base.log` |
| `npm test -- tests/sim/saved-game-pieces.test.mjs`, final | 0 | 23 pass, 0 fail |
| `npm test -- tests/sim/saved-game-spells.test.mjs`, final | 0 | 16 pass, 0 fail |
| `npm test -- tests/sim/pieces-run.test.mjs`, final | 0 | 11 pass, 0 fail |
| `npm test -- tests/sim/pieces-transfer.test.mjs`, final | 0 | 9 pass, 0 fail |
| `npm test -- tests/sim/previous-programs.test.mjs`, final | 0 | 38 pass, 0 fail |
| `npm test -- tests/sim/saved-game.test.mjs`, final | 0 | 67 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py`, before the edits | 1 | the D-439 quotation at `tests/sim/pieces-transfer.test.mjs:466` reported among its errors. Log: `.runs/executor-8/foundation-before.log` |
| same, final | 1 | 8 errors, none is mine and none is D-439: `tests/balance/progression.test.mjs:577`, `:604` (D-468, Slice 11); `tests/sim/data.test.mjs:460` (D-438, Slice 13); `tests/view/end-window.test.mjs:634`, `maps-screen.test.mjs:976`, `run-header.test.mjs:383`, `trip.test.mjs:157`, `:158` (D-188, Slices 5, 21b, 21c, 28). `trip-transfer` is not listed. Log: `.runs/executor-8/foundation-final.log` |
| Mutation: `case "drop":` removed from `src/browser/sim/programs.ts:204`, then `npm test -- tests/sim/previous-programs.test.mjs` | 1 | the new „Wyrzuć” case failed; the source was restored with `git checkout -- src/browser/sim/programs.ts` and the tree is clean. Log: `.runs/executor-8/run-previous-programs-mutant.log` |

Not run: the full gate `npm test` with no file, as the handoff says. No check ran longer than a few seconds per file.

The base counts of the other four files (spells 14/2, pieces-run 5/6, pieces-transfer 4/5, previous-programs 36/1 pass/fail) are Slice 7's measurements on the same code, from its report. I did not rerun them on the base; my own base run was for `saved-game-pieces` only.

## Own-work check

**Requirement judged most likely unmet:** the new case for „Wyrzuć” could pass without the reader really carrying a drop action through, for instance if the expected value were compared with the input after a copy. And the version-18 refusals could pass for the wrong reason (a `shape` refusal instead of `version`).

**Check:** the mutation above removes the `drop` case from the check that the reader calls; the case fails with exit 1 and the source is restored. The version refusals use `assertRefused` with the reason `"version"`, so a `shape` refusal would fail them; the pieces and spells runs above show the version-18 document refused as `version` in each file.

**Showed:** the case fails when the drop action is refused, and every version case passes only on the `version` reason.

## Walk through the running product

The slice alters no behaviour a user sees: it changes tests and their expectations only. So no walk and no screenshot.

## Other places that state what changed

Searched with `git grep` outside `.the-way`: `SAVED_GAME_VERSION, 18`, `version: 18`, `version 18`, `od 1 do 18`, `eight slots`, `eight tiles`, `osiem miejsc`, `ośmiu miejsc`, `the eight slots`.

Changed, all in my *Change*: the version literals, the version tables and comments, the gear constants and the D-439 quotation in the five files named above.

Named only, outside my *Change*, not changed:
- `guidelines/testing.md:177`, the row of `src/browser/sim/previous-programs.ts`: it lists the cases of `tests/sim/previous-programs.test.mjs`; the new „Wyrzuć” case is not listed there. The row names no version number.
- Eight-slot comments stating today's gear, outside my *Change*: `tests/sim/actions.test.mjs:506`; `tests/sim/gear-combat-wear.test.mjs:36`; `tests/sim/gear-combat.test.mjs:24`; `tests/sim/gear-transfer.test.mjs:48`; `tests/sim/gear-wear.test.mjs:56`; `tests/sim/piece-wear.test.mjs:31`; `tests/sim/pressure.test.mjs:51`; `tests/sim/weapon-wear-runs.test.mjs:60` and `:72`; `tests/sim/weapon-wear.test.mjs:47`; `src/browser/view/character-gear.tsx:4`; `tests/view/character-gear.test.mjs:1` and `:166`. Each says eight slots of the data; the data now have nine. These are Slice 7's names, which I confirmed by the search.
- The version-18 history wording in `tests/sim/saved-game.test.mjs` (lines 177, 1049, 1523, 1931–1955, 2060–2072, 2690–2714, 2742) is Slice 7's file and describes the old versions correctly; not changed.
- `tests/sim/team.test.mjs`: one case that Slice 7 measured failing on its base and head alike, because its hand-written gear lacks `back`. Not in my *Change*; not run by me.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The D-439 quotation takes the sentence of D-439 that names the height (D-64), not the row 29 wording of the plan. Row 29 is a summary („the cut of the take list of a judging go by the height … in place of the carrying capacity”), and the foundation check matches a sentence of the decision | quoting the row's words, which the check would not find | none seen; if the orchestrator meant the row's words as the quotation, the check would fail on that line |
| The version-19 document in the table is the version-18 programs and `hints` under version 19 | writing a new shape | none seen; the reader reads only version, programs and items, and Slice 8 changed none of those |
| The new „Wyrzuć” case carries two drop rules (`berry`, `hideCarrier`) in a separate test, not in the version-9 „every kind of action” case | adding drop to that case | none seen; that case reads a version-9 document and the new one reads the current version |
| `pieces-run` and `pieces-transfer` change only their gear constants: they have no version literal to move | inventing a version assertion there | none; the Goal's „expect 19 and refuse version 18 among the earlier versions they list” has no list in those two files |

No adaptation of section 4 (the plan and the code did not disagree). No invariant test was changed.

## Changed tests

Cause: the requirement raises the version to 19 and adds the ninth slot `back` and the drop action (D-206, D-456, D-484, D-64). Changed: version literals and tables in `saved-game-pieces`, `saved-game-spells` and `previous-programs`; the gear constants in four files; the D-439 quotation. New: the version-18 refusal in spells, the version-19 entry in previous-programs, and the „Wyrzuć” case.

## Problems observed

- None in the product. In `tests/sim/team.test.mjs` the case Slice 7 named still fails on the base; that is outside this slice, and the handoff does not say which slice repairs it (Slice 7 asked the same).

## Reaches beyond the dispatch

- `guidelines/testing.md` read whole, in three reads (the handoff names it).
- `foundations/decisions.md` D-484: its heading and first sentence, found by a search for the heading and „Wyrzuć” (not named by the handoff; needed for the new case's quotation).
- `foundations/decisions.md` lines 13450–13485, D-439, read whole to see its binding sentence (named as the quotation's source by the handoff only through row 29).
- `.runs/task-cycles/sciany-drabiny/plan.md`: I searched it for „D-439” and read the three matching lines (39, 111, 149), not the whole plan. The handoff copies my section from it.
- `src/browser/sim/programs.ts` lines 200–215, for the mutation only.
- `the author's rule files, git.md`, the user's commit rules, read before the commit (a hook asked for it).
- The Slice 7 report (named).

## Working copies

None made. The logs and the commit message file are in `.runs/executor-8/` in the worktree (ignored); they are check outputs, not copies. The mutation was made in place in the worktree and reverted with `git checkout`; no copy of the file remains.

## Unread material

- `foundations/part_map.md:34-66` and the other named ranges: read as named. `foundations/invariants.md:1048-1057` and `:1378-1387`: read as named.
- `guidelines/testing.md` whole: read as named, in three reads (lines 1–173, 174–293, 294–510).
- `guidelines/coding-saved-game.md` and `guidelines/coding.md`: read whole.
- `.the-way/task-cycle/change/SKILL.md` and `slice.md`: read whole.
- `.runs/task-cycles/sciany-drabiny/plan.md`: not read beyond the three lines named above; the handoff carries my section.
- `tests/sim/saved-game.test.mjs`: not read; searched only, as a file of Slice 7.

## Searches not found or unclear

- The handoff says the D-439 quotation is brought „to the words of row 29 of Foundation entries”. The row is a summary, not a sentence of the decision; I used the decision's sentence (see Choices).
- The Goal says `pieces-run` and `pieces-transfer` expect 19 and refuse version 18 among the versions they list. Neither file has a version literal or a version list; I changed only their gear constants.
- Which slice repairs the failing case in `tests/sim/team.test.mjs` is not in the handoff.
