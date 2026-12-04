PASS 9e4b3e1d1f36014f1a5e4d4090c599086e674259

# Review of the fix of the findings of the review of the whole change — task katalog-przedmiotow

- **Range:** `8cce3534ac6b11223b59f8855f813df598dd4ced..9e4b3e1d1f36014f1a5e4d4090c599086e674259`. It holds 4 commits (`62dbc0ce`, `674b4a4d`, `34b81964`, `9e4b3e1d`) and changes 23 files. `git rev-parse HEAD` of the reviewed worktree is `9e4b3e1d`.
- **Method:** `.the-way/task-cycle/review/SKILL.md` and `.the-way/task-cycle/review/fix.md`.
- **Read:**
  - the findings file `reports/fix-whole-findings.md`: I1 and M1–M21;
  - the fix report `reports/fix-whole-report.md`;
  - the whole fix diff: product code, tests, decisions, guidelines and `.git-blame-ignore-revs`.

The blocking finding I1 is fixed. The fix diff brings no new Critical or Important finding, so the review passes.

## Each finding of the findings file

| Finding | Verdict | Evidence |
|---|---|---|
| I1 | **fixed** | D-23 *Verification* now reads „a program rule that lights a campfire and names a stick beside it taken in without the stick”. That holds: `checkAction` returns `{ kind: "lightCampfire" }` alone (`src/browser/sim/programs.ts:221-222`). The second half of the case in `tests/sim/campfire.test.mjs:568-576` now gives `{ ...LIGHT_CAMPFIRE, item: stick }` and expects `LIGHT_CAMPFIRE`. My own probe made `checkAction` keep the extra field for `lightCampfire`. The case then fails (exit 1, „fail 1”), and passes once the source is restored. |
| M1 | **fixed** | `guidelines/testing.md:177` reads „od 1 do 16, a 16 jest bieżącą”. The loop of the case in `tests/sim/previous-programs.test.mjs:319` now reads version 16 too, so the cell states what the case holds. |
| M2 | **fixed** | The stale claims of the six entries named are now statements of what the tests hold: D-401, D-443, D-290, D-128, D-480 and D-363. The pairs of the held parts are gone. „a later slice” and „slice 7 of katalog-przedmiotow” are gone from D-128 and D-363. D-128's sentence now names its subject, and its unheld part (a bear beaten in a run) keeps a pair. `foundation_check.py` exit 0. |
| M3 | **fixed** | `.git-blame-ignore-revs` holds `8cce3534ac6b11223b59f8855f813df598dd4ced`, in a commit of its own (`9e4b3e1d`, that file alone). |
| M4 | **fixed** | The preview of „Szybki posiłek” counts from 0 in „min skrócenia” (`src/browser/sim/data/skills.ts:333`), so it no longer names the berry's 5. A note on the third rank stands under *Minor (new)*. |
| M5 | **fixed** | The new case of `tests/view/item-verb-panel.test.mjs:294-322` draws the cell „Zjedz” with no time, and the berry, the dried berry and the mushroom each with the minutes of its own row. D-293 *Verification* names it. |
| M6 | **fixed** | `VERBS` of `tests/sim/saved-game.test.mjs` holds `eat`, `feedCampfire` and `lightItem`, with targets of another property as refusals. A positive case shows each place loading them with their target. |
| M7 | **fixed** | The sweep of hostile values at `tests/sim/saved-game-pieces.test.mjs:732` runs over `documentWithWorn()`, which holds clothing and shields beside the clubs. |
| M8 | **fixed** | `PieceNumbers` is `Partial<Record<…>>` (`src/browser/sim/pieces.ts:24`). Each reader states with `!` that its piece's kind names the number it reads. `npm run typecheck` exit 0. |
| M9 | **fixed** | `rowOfKind` requires the draws to name exactly the numbers of the kind (`drawsExactly`, `src/browser/sim/pieces.ts:59-68` and `:87-93`). A missing, extra or other draw is the named fault, as the new case of `tests/sim/pieces.test.mjs:513-530` shows. |
| M10 | **fixed** | `tests/sim/pieces.test.mjs:535` carries `decision: D-144`, and D-144 *Verification* names the case. |
| M11 | **fixed** | `bindingBlowsOf` gives the blows to a marked weapon alone (`src/browser/sim/skills.ts:133-138`). The case of the laid twig adds a marked item that is no weapon, which gets 0, and D-379 *Verification* follows. |
| M12 | **remains; the contest is accepted** | The fix report is right. D-467, a decision this task does not change, binds the weapon's form „{Przedmiot} — {n} z {limit} ciosów” word for word. Using „ze” would change that binding sentence. Using it for clothing and shields alone would put two forms of the preposition in one list of lines. The finding stands for the human, as a change of D-467 together with `withPreposition`, not as a defect this fix could remove. It blocks nothing. |
| M13 | **fixed** | `actionPrice` prices an item that is no target of the verb as the bare verb (`src/browser/sim/program.ts:137-138`, `itemTargets`). This also covers „Opatrz” and „Ucisk”, which share the branch. The new case of `tests/sim/action-targets.test.mjs:715-725` holds it, and D-443 *Verification* names it. `action-targets.ts` imports nothing from `program.ts`, so the new import makes no cycle. |
| M14 | **fixed** | The case of `tests/sim/loot.test.mjs:124-146` lays three skins on the wolf, with room for one. It expects 1 taken and 2 lost, which kills the mutant `count + kept`, as the fix report shows by its run. |
| M15 | **fixed** | `tests/view/program-editor.test.mjs:1778-1781` picks the cell by `value === "splint"`. |
| M16 | **withdrawn** | The fix report is right. The 154-character comment line was at `a499b4e5:tests/sim/saved-game.test.mjs:1768`. At the review's base `8cce3534`, the comment over `DOCUMENT` (lines 1840-1846) runs 89 to 103 characters, like its neighbours. Its other long lines come from before the task's base. My finding named a state that slice 21 had already removed. |
| M17 | **remains; the contest is accepted** | The message of a commit already made is not rewritten in this cycle, and the head is unaffected. If the request is squashed, the point disappears. |
| M18 | **fixed** | D-121 *Rationale*, D-290 *Rationale* and *Rejected*, and D-318 *Rationale* name „Zasil”, „Zjedz” and „Zapal” as the game writes them. |
| M19 | **fixed** | D-128 no longer gives the reason that no five-minute fight beats a bear. The bear's discovery in a run stays named as unheld. |
| M20 | **fixed** | The free numbers of the mushroom, the firewood, the torch, the poultice, the bandage and the club are no longer written out. The run cases read them from the rows, and the recipes keep their materials. The comparisons of D-478 stay, and so do the grounded 75 and 3 berries of the dried berry. |
| M21 | **fixed** | `guidelines/coding-saved-game.md:127` states the rule of the piece for every slot of the gear, clothing and the shield included, which is what `agreeGearWithPieces` holds. |

## The fix diff

- **Read:** the product code (`pieces.ts`, `program.ts`, `skills.ts`, `worn.ts`, `gear-lines.ts`, `data/skills.ts`), the tests and the decisions and guidelines. Nothing in it passes a test without meeting its requirement. No new Critical or Important finding.
- **The new `!` reads** stand only where the kind of the piece is known by the line before it: the clothing and shield branches in `gear-lines.ts` and `worn.ts`, the limit of `rowOfKind`, and the damage after the check of `weapon` in `combatDamage`.
- **The new expected values of tests** come from the data (the minutes of a food's row) or from decisions (D-23, D-443, D-480). None is computed by the code under test.

## Minor (new; notes, blocking nothing)

- **N1. D-318's *Verification* says the stick is the only fuel and the berry the only food.** Outside the fix diff, which touched D-318's *Rationale* alone. It is named in the fix report's *Defects left uncorrected*.
  - Place: `foundations/decisions.md`, D-318 *Verification*: „For the one fuel and the one food of today's data — the stick, the only fuel, and the berry, the only food — …”.
  - The data hold the firewood as a second fuel, and the dried berry and the mushroom as further foods. The sentence was true when slice 9 wrote it, and slice 14 made it false; my review of the whole change missed it.
  - It belongs to the return step, which corrects the entries the change writes.
- **N2. D-144 and D-145 *Verification* still name steps of the cycle.** Outside the fix diff; also named in the fix report. „The tests of the slice that adds the three weapons…”, „…the slice that adds the shield…” and „the slice that adds the spear and the knives”, about `foundations/decisions.md:7212`, `:7216` and `:7285`. These are of the same kind as M2, for the return step.
- **N3. At its third rank the new preview of „Szybki posiłek” overstates the shortening for the mushroom.** In the fix diff (`src/browser/sim/data/skills.ts:333`).
  - The preview reads „3 min skrócenia”. The floor of one minute (D-374) makes the mushroom's 3 minutes lose only 2.
  - It is the same nominal step „Sprawne ręce” shows at its floor, and the fix report names it. The berry and the dried berry, at 5 minutes, take the full 3. A reader learns the step of the branch, which is right.

## Declined to judge

- M12 as a matter of Polish: the change of D-467 it needs is for the human, outside this task.

## Checks

| Command or method | Where | Result |
|---|---|---|
| `git rev-parse HEAD`; `git log 8cce3534..9e4b3e1d` | reviewed worktree | `9e4b3e1d`; 4 commits |
| `npm ci --prefer-offline`, `npm run build`, `npm run typecheck` | worktree of `9e4b3e1d` | exit 0 each |
| `node scripts/test-node-file.mjs` once each (what `npm test -- <file>` runs after its build): `tests/sim/` campfire, action-targets, pieces, skills, loot, saved-game, saved-game-pieces, previous-programs, catalog-food-fire, catalog-loot-weapons, craft-and-tend, pressure, clothing, shield; `tests/view/` item-verb-panel, character-skills, program-editor, wearable-words, rule-editor, spell-trees, knowledge-lines | worktree of `9e4b3e1d` | exit 0 each |
| Probe of I1: `checkAction` of `src/browser/sim/programs.ts` made to keep the fields of `lightCampfire`, rebuild, run `tests/sim/campfire.test.mjs`; then restore and rebuild | worktree of `9e4b3e1d` | exit 1, „fail 1”, under the mutant; restored and rebuilt, exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | worktree of `9e4b3e1d` | exit 0, „0 errors” |
| `python -B .the-way/instruction-files/check_instructions.py` | worktree of `9e4b3e1d` | „0 error, 0 warn, 138 info” |
| `npx prettier --check` and `npx eslint` on the TS/MJS files the fix changes | worktree of `9e4b3e1d` | exit 0 each |
| `node tests/quality/eslint-size-rules.mjs` | worktree of `9e4b3e1d` | „0 functions and files over a threshold in 445 files” |
| `git show a499b4e5:tests/sim/saved-game.test.mjs` and `8cce3534`, line lengths of the comment over `DOCUMENT` | reviewed worktree | 154 characters at `a499b4e5:1768`; 89–103 at `8cce3534:1840-1846` (M16) |

Not run: the full gate (`npm test` with no file), as the limits of the cycle give; StrykerJS on the changed ranges, since the fix report and the cases named above show each new case failing on the defect it holds; a walk in the running game. The fix report made the screen check of M4 at both widths.

## Reaches beyond the dispatch

- `src/browser/sim/action-targets.ts`, its imports: whether the new import of `program.ts` makes a cycle.
- `tests/sim/saved-game.test.mjs` at `a499b4e5` and at `8cce3534`: the evidence of M16.

## Working copies

- `.runs/review-whole/head` was a worktree of `9e4b3e1d`, with `.the-way` initialized, `npm ci` and a build. The probe was made in it and undone with `git checkout`. It was removed with `git worktree remove --force`, then `git worktree prune`, and `.runs/review-whole/` was removed.
- Remainder: `a file in the system's temporary directory`. It is a word diff of the fix's changes to the decision log and the guidelines, 51 kB, written by mistake to the system's temporary directory, which the rule of working copies forbids. A guard of this computer blocks my removal of files outside the repository, so it stays for a person to delete. It holds only text of the repository.

## Unread material

none. The findings file, the fix report and the whole fix diff were read. The selection of my first review stands.

## Searches not found or unclear

none
