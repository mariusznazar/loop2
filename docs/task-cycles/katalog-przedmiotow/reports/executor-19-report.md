# Report — executor of slice 19 of the task katalog-przedmiotow

**Status:** done with concerns

Concerns: (1) a later row of clothing whose interval of insulation reaches above 100 would make pieces that the load refuses, and no test holds the data against it (see the own-work check); (2) three tests outside the slice's *Checks* fail, on the base too; (3) `guidelines/coding-saved-game.md` and the *Verification* of D-471, both outside the *Change*, still speak of weapons alone or of minutes no test holds.

## Commit and files

Commit `899dad70cf8a90099007024638fc8396114d411b` on `task/katalog-przedmiotow`, on the base `d03e8cff`.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/items.ts` | 25 | 5 |
| `src/browser/sim/pieces.ts` | 83 | 28 |
| `src/browser/sim/wear.ts` | 13 | 7 |
| `src/browser/sim/program.ts` | 3 | 1 |
| `src/browser/sim/saved-game.ts` | 26 | 15 |
| `tests/sim/saved-game-pieces.test.mjs` | 268 | 1 |
| `tests/sim/pieces.test.mjs` | 181 | 1 |
| `guidelines/testing.md` | 1 | 1 |

No file of `src/browser/view/` changed.

What the code does now:

- `items.ts`: `PieceNumberName` names `damage`, `blows`, `insulation`, `minutes`, `reduction`; rows gain `clothing` and `shield`; `drawn` is keyed by the names a row gives. No row holds `clothing` or `shield`.
- `pieces.ts`: one table gives each of `weapon`, `clothing`, `shield` its numbers in the order of the draw and the one its wear breaks at; `pieceOfKind`, `drawPiece` and `samePiece` read it; new exports `pieceNumberNames` and `wearLimit`; the blows of a binding are added only to a kind with `blows`.
- `wear.ts`: new export `wornOnce(piece)`, the piece one blow or minute more worn, or `null` where it breaks; `struckPiece` uses it.
- `program.ts`: `combatDamage` gives `null` for a strike aimed at a kind that is no weapon, also one kept piece by piece.
- `saved-game.ts`: a piece is read with exactly the numbers of its kind, each within its bounds, its wear below `wearLimit`.
- `guidelines/testing.md`: the table of trust boundaries names the new refusal cases (Foundation entries row 21).

## Checks

Written first:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/saved-game-pieces.test.mjs`, tests written, code of the base | 1 | 15 of 18 pass; the three new cases of clothing and shield fail on an assertion (the load refuses the document with them). The case "a club whose numbers are those of clothing or of a shield is refused" PASSES on the base: the base already asks every piece for exactly `damage` and `blows`. |
| the same command, the code of the slice | 0 | 18 of 18 |
| the same command with the invariant's behaviour broken for a moment (in `piece`, the names read from the keys of the document's `numbers` in place of `pieceNumberNames(kind)`) | 1 | 14 of 18; the club case fails at "a club with the numbers of clothing, at the chest" |
| the same command after the restore | 0 | 18 of 18 |
| `npm test -- tests/sim/pieces.test.mjs`, new cases written, `wornOnce` an empty stub returning its argument, code of the base | 1 | 11 of 17; the six new cases fail: four stop on the base's own fault "pieces: cap/targe is not a kind of piece with its draws" (the behaviour that was missing), two on an assertion (`samePiece`, `wornOnce`) |
| the same command, the code of the slice, and again after the last edit (a comment of `pieces.ts` rewrapped) | 0, 0 | 17 of 17 |

The other *Checks* of the slice:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 61 of 61 |
| `npm test -- tests/sim/piece-wear.test.mjs` | 0 | 8 of 8 |
| `npm test -- tests/sim/gear-pieces.test.mjs` | 0 | 14 of 14 |
| `npm test -- tests/sim/pieces-run.test.mjs` | 0 | 11 of 11 |
| `npm test -- tests/balance/pieces.test.mjs` | 0 | 10 of 10 |
| `npm run typecheck` (also after the last edit) | 0 | |
| `npm test -- tests/invariants/test_simulation_randomness.py` | 0 | 6 tests |
| `python -B .the-way/elements/common/foundation_check.py` (also after the commit's last edit) | 0 | 0 errors |
| `node scripts/test-node-file.mjs <worktree>/tests/sim/saved-game-pieces.test.mjs`, on the build of the final code | 0 | 18 of 18 |

Beyond the *Checks* (`npm test -- <file>`, or `node scripts/test-node-file.mjs <file>` on the build just made); these ran before the last comment-only edit:

| File | Exit | Result | On the base |
|---|---|---|---|
| `tests/sim/weapon-wear.test.mjs` | 0 | 12 of 12 | |
| `tests/sim/weapon-wear-runs.test.mjs` | 0 | 9 of 9 | |
| `tests/sim/pieces-transfer.test.mjs` | 0 | 9 of 9 | |
| `tests/sim/data.test.mjs` | 0 | 61 of 61 | |
| `tests/sim/loot.test.mjs` | 0 | 10 of 10 | |
| `tests/sim/sense-renew.test.mjs` | 0 | 13 of 13 | |
| `tests/sim/saved-game-spells.test.mjs` | 0 | 16 of 16 | |
| `tests/view/gear-lines.test.mjs` | 0 | 12 of 12 | |
| `tests/view/character-gear-pick.test.mjs` | 0 | 12 of 12 | |
| `tests/quality/test_function_and_file_size.py` | 0 | 2 tests | |
| `tests/sim/combat.test.mjs` | 1 | 18 of 20; fail: "a weapon laid on the data is a target of the strike and deals the damage its own row gives" and "the program check accepts the strike with a weapon of the data and refuses it with any other target or none" | fails the same, 18 of 20, the same two |
| `tests/sim/actions.test.mjs` | 1 | 34 of 35; fail: "the targets of „Napraw” are the items whose row carries the mark of repair: the club and not the stick, and a second such item laid in the data" | fails the same, 34 of 35, the same one |

The base measure ran in a copy under `.runs/executor-19/base-copy/`: the build of the sources of `d03e8cff` (copied before any source edit) with `tests/sim` and `package.json` of `d03e8cff` from `git archive`. Guess, not verified: the three failures come from the weapons and the spear's repair mark that slice 17 laid in the data (the first two cases expect the strike's targets to be `stick`, `club` and the laid weapon alone). Their files are outside this slice's *Change* and I did not touch them; no *Goal* I was given announces them.

`npx prettier --check` on the seven changed TypeScript and JavaScript files: the first run named `tests/sim/saved-game-pieces.test.mjs`, written with `--write`; then exit 0, and exit 0 for `pieces.ts` after its last edit. `npx eslint` on the same seven files: exit 0 (before the last comment edit).

Not run: the full gate `npm test` (the handoff forbids it); the mutation tool (the reviewer's); the other tests of `tests/view/` and `tests/balance/`, outside the focused checks. The one command, which is the only thing that runs the instruction-file check here, did not run.

## Own-work check

1. Requirement: "Weapons behave as before: the club's pieces, its draw from a seed and its load are unchanged." Check: a one-off script comparing the build of the base with the build of the slice. `pieceOfKind` of the four weapons equal; 156 000 draws (four weapons, 26 makers from none to practice 1000 with 0 to 3 ranks of „Mocne wiązanie”, 1500 seeds) equal as JSON text, key order included; 400 edits of the pieces of a saved document made by the base build gave the same result of the load in both, 43 of them accepted. Exit 0.
2. The requirement I judge most at risk later: the load admits every state the game makes (D-386), now that it bounds insulation at 100 while the draw has no such bound (D-472 gives it the interval around the row's number alone). Probe: a row of clothing with insulation 99 and width 4 gave a highest drawn insulation of 101, and the load refused 46 of 200 such documents. No row holds clothing today, so no game can reach it in this slice. The slice that adds the rows has to keep each interval, the bonus at the highest level of its maker included, within 0 to 100, and a data test should hold it. I added no clamp: it would change the interval D-472 describes. Probe: `.runs/task-cycles/katalog-przedmiotow/reports/executor-19-probe-insulation.mjs`; command from the worktree's root after a build: `node .runs/task-cycles/katalog-przedmiotow/reports/executor-19-probe-insulation.mjs` (exit 0, prints "highest insulation drawn 101, loads refused 46 of 200").

## Walk

The slice alters no behaviour a user sees in the running product: no row of the data holds `clothing` or `shield`, weapons draw and load as before (own-work check 1), and no file of the view changed. `walkthrough.md` and `ui_check.md` were therefore not read.

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| `PieceNumbers` stays a `Record` over all the names, now five; a piece holds only those of its kind, as its comment says. | A union of piece types by kind: the unchanged `pieceWords` of the view would stop compiling once a row of clothing or a shield is added. Optional names: the view does not compile now. | The type checker does not stop a later reader from reading a number a piece lacks. |
| `wornOnce` in `wear.ts` states "one unit more breaks at the limit" for blows and minutes; the strike uses it. | `wearLimit` alone, each later wearer repeating the comparison. | Until a later slice wears clothing or a shield, only the strike and the tests call it. |
| A row of a kept kind that names the numbers of none or of more than one of `weapon`, `clothing`, `shield`, or has no `drawn`, is a fault (a thrown error, not a refusal of the load). | Taking the first property found. | A kind meant to be both, say a weapon that is a shield, needs this changed. |
| The blows of a binding go to any kind whose numbers hold `blows`, a shield marked `binding` included; none to clothing. | Weapons alone. | A shield marked `binding` would gain blows from „Mocne wiązanie” unwanted. |
| `SAVED_GAME_VERSION` stays 16: no document the game can make changes in this slice. | Raising it for the widened type. | The slice that adds the rows changes the keys of `Backpack` and has to judge the version then. |
| The tests of the load lay clothing and the shield on the rows of `wolfHide` and `bearFur` for the case. | New identifiers laid in the data: the load takes the list of item keys once, at its import, so a backpack would not count them. | None for the product; the cases keep working when real rows arrive, as long as those two stay counted items. |

## Other places that state what changed

Searched in `*.md`, `guidelines/`, `foundations/`, `src/`, `tests/`, `balance/` and `.claude/` for: „obrażeń i ciosów”, „obrażenia i ciosy”, „Liczb egzemplarza”, „ciosów/ciosy/ciosach/ciosom tego egzemplarza”, "damage and (its, the) blows", "two numbers", "damage from 0", "blows from 1", `NUMBER_ORDER`, `PIECE_NUMBER_LEAST`, "which no test holds yet", "minutes of a piece of clothing", "wear … blows borne".

Changed, inside the *Change*: the comments of `items.ts`, `pieces.ts` and `saved-game.ts`; the row of `saved-game.ts` in the table of trust boundaries of `guidelines/testing.md`.

Only named, each outside the *Change*:

- `guidelines/coding-saved-game.md:127` — says the wear of a piece is below „ciosów tego egzemplarza”, speaks of „Broń trzymana egzemplarzami” and of the numbers „obrażeń i ciosów” checked from their least value alone. Today the wear of clothing is below its minutes, and insulation has a most of 100 too.
- `foundations/decisions.md:13693`, *Verification* of D-471 — "its wear below its blows", and "For the minutes of a piece of clothing, which no test holds yet". The tests of this slice now hold the load of a piece of clothing's minutes and wear in the chest, a backpack and the torso, and that one unit at its minutes breaks it; the counting of minutes worn is still unheld.
- `tests/sim/data.test.mjs:973-996` — asserts that every kind kept piece by piece draws exactly `damage` and `blows`, around the numbers of `weapon`. It holds today; the rows of clothing and a shield will fail it, and that is the place for a bound on the interval of insulation.
- `guidelines/styleguide-browser-view.md:1280` and `src/browser/view/gear-lines.ts` (`pieceWords`, also reached by the chest list in `team-lines.ts`) — the words of a weapon's piece alone. Once a row of clothing or a shield exists and before the slice that gives their words (slice 24 by this slice's *Goal*), a chest holding one would read numbers it lacks.

## A mismatch of the plan

The *Goal* says to start from the case refusing a club whose numbers are those of clothing, written first. That case cannot fail on the base, which already refuses it; I wrote it first, saw it pass, saw it fail against the broken load, and wrote the cases of clothing and the shield that do fail on the base before the code.

## Reaches beyond the dispatch

- `tests/sim/data.test.mjs`, a search and lines 915-1004 — the task point's own reference, to see what the data test holds of the draws.
- `src/browser/sim/character.ts`, `data/gear.ts`, `skills.ts` (`bindingBlowsOf`), `types.ts` (a search), `gear.ts`, `balance/engine.mjs`, `view/team-lines.ts` (searches) — the readers of a piece's numbers.
- `foundations/decisions.md`: a search for "insulation" and "reduction", the headings of D-58 and D-144 and the sentence of D-58 at line 6447 — to cite what the two numbers mean; D-425 by search, and the invariant function-and-file-size — the rule of size, since tests grew a long file.
- `scripts/test.py` and `scripts/test-node-file.mjs` — how one test file is run.

## Working copies

`.runs/executor-19/` of the worktree held the base build and the base copy of `tests/sim`, the logs, the editing and comparing scripts, a kept copy of `saved-game.ts` for the broken run and the commit message; removed whole. The probe of own-work check 2 stays in `reports/` beside this report.

**Unread material:** none

**Searches not found or unclear:**

- The *Goal* of slice 19 starts the work from a case that cannot fail on the slice's base: the load of the base already refuses a club whose numbers are those of clothing.
- Neither the slice's passages nor D-472 say how the draw of the insulation of clothing keeps within the 0 to 100 that the load admits; a row whose interval reaches above 100 makes pieces the load refuses.
