# Fix of the Minor findings of the review of the whole change

**Status:** done

## Commits (on `task/skutki-w-walce-i-czary`, from 00fb6063; nothing pushed)

- 56b38116 `fix: :bug: the strict load refuses two turns of effects that disagree with themselves (D-213, D-386)`
- d2d1184b `test: :white_check_mark: the Minor findings of the review of the whole change in tests and prose (D-120, D-145, D-147)`

| File | + | - |
|---|---|---|
| `foundations/decisions.md` | 63 | 49 |
| `src/browser/sim/combat-spells.ts` | 2 | 3 |
| `src/browser/sim/saved-game.ts` | 8 | 6 |
| `tests/sim/carried-versions.test.mjs` | 6 | 0 |
| `tests/sim/combat-effects.test.mjs` | 3 | 3 |
| `tests/sim/saved-game-spells-cast.test.mjs` | 16 | 3 |
| `tests/sim/saved-game-spells.test.mjs` | 3 | 3 |
| `tests/sim/saved-game.test.mjs` | 1 | 1 |
| `tests/sim/suppression-effects.test.mjs` | 79 | 3 |
| `tests/view/combat-line-spells.test.mjs` | 13 | 23 |
| `tests/view/scene-picture.test.mjs` | 10 | 1 |

## Findings

1. **Fixed.** Rationale of D-145: „from the first wolf attack (D-143)” is now „from the first attack of a creature (D-143)”. No binding sentence changed. Entry mark for the request: `the cycle's` (a Rationale sentence of D-145). Check: foundation check, 0 errors.
2. **Fixed.** The case „no effect” now lays an empty record of effects on the first turn, in which the wolf strikes. With `if (acted.length === 0) refuse();` switched off the file fails (exit 1, „no effect”); restored, it passes.
3. **Fixed.** `exchange` refuses a turn in which the fire left 0 health and the creature has an action. `exchanges` lets the character's ending of the fight explain a missing part of the creature only where the turn holds no record of effects; a turn with effects there must be the fire's death. Two crafted cases, written first: failing run exit 1, passing after the code (exit 0). The game writes neither record: `creatureTurn` gives no action at 0 health, and a turn the character's action ends holds no `creatureEffects`. The fight the game makes still loads (the existing D-386 case).
4. **Fixed.** `&& creatureHealth > 0` is removed from `startedTurn` (`unended` in `combat.ts` states and does that); its sentence about `ends` went with it. `first ||` in `burnedDown` is kept: with the fix of finding 3 it now decides (the fire death of a character acting first, with effects). With `first ||` removed, `saved-game-spells-cast.test.mjs` fails (exit 1).
5. **Fixed.** `combat-line-spells.test.mjs` casts `frost` and `ember` of the data, with no action laid on the data and the same expected paragraph. The comments of `saved-game-spells.test.mjs` speak of three of the spells of combat.
6. **Fixed.** `trees: 16`.
7. **Fixed.** Six cases on Martwa strefa and Las — jar in `suppression-effects.test.mjs`, one for each passive branch of „Żar” and „Szron”; the header names the eight spell trees. They passed at the first run (coverage of behaviour the code already had); no break of the code was run for them.
8. **Fixed.** `COMBAT_KINDS` holds `spark`, `gust`, `gale`, `ember`, `frost`; 85 of 85 pass.
9. **Fixed.** The version-27 case asserts `programsWithGone`: „Las nocą”, „Trzy czasowniki”, „Program 2 (z wyprawy)”, the same as for version 26.
10. **Nothing to change.** No threshold of D-425 is passed (`tests/quality/test_function_and_file_size.py`, exit 0); a split ahead of the threshold needs an estimate of an addition that this fix does not make.
11. **Fixed in part, the rest contested.** Reflowed the unevenly broken passages of D-140, D-143, D-147 and D-309 (the same words in the same order, checked by the reflow script) and the header of `combat-effects.test.mjs`. The one-line long paragraphs of those entries that hold no break were left. The capital after „Mam co najmniej” in `combat-line.ts` is not changed: as the finding says, it follows the text of the task.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/sim/saved-game-spells-cast.test.mjs` with the new cases, before the code | 1 |
| the same, after the code | 0 |
| the same, empty-record refusal switched off / `first \|\|` removed | 1 / 1 |
| `npm test -- <file>`, one at a time: `tests/sim/combat*.test.mjs`, `effect*.test.mjs`, `spells-{actions,data,discovery}`, `saved-game*.test.mjs`, `tests/view/combat-line*.test.mjs` | 0 each, on the final code and tests |
| `npm test -- tests/sim/suppression-effects.test.mjs` / `tests/sim/carried-versions.test.mjs` / `tests/view/scene-picture.test.mjs` | 0 / 0 / 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm run typecheck` | 0 |
| `npx prettier --check` and `npx eslint` on the changed TypeScript and JavaScript files | 0 each |
| `python -B .the-way/elements/common/foundation_check.py` (again after the commits) | 0, 0 errors |
| `git diff --check` | no output |

Not run: the full gate and the full `progression` (the handoff forbids them); `check_instructions.py` (no instruction file changed); StrykerJS (the reviewer's tool). No command ran over 15 minutes.

**Own-work check.** Requirement most at risk: the stricter load still admits every record the game writes (D-386). Check: the case that saves a real fight with both effects and loads it, and the files `saved-game*.test.mjs`; all pass. The claim that the game writes neither refused record rests on reading `startedTurn`, `creatureTurn` and the branch of the character's ending in `combat.ts`; no sweep over many fights was run.

## Other places that state what changed

Searched tracked files (without `.the-way`) for „six spell trees”, „wolf attack (D-143)”, „do not exist yet”, „three spells of combat”, „effect `ends`” and „turn slowing took is”. Found and only named:

- `foundations/decisions.md:7851`, the *Verification* of D-144, „the three spells of combat”: a line of the return step, as the review's report and the handoff give.
- `foundations/decisions.md:8653`, „the six spell trees, that of „Płomyk” first”: speaks of the order of the trees, not of what this fix altered.

The D-143 *Verification* was reflowed only; its out-of-date sentences stay for the return step.

## Defects left uncorrected

none

## Reaches beyond the dispatch

- `guidelines/coding.md`, `guidelines/coding-saved-game.md`, `guidelines/testing.md` (lines 1–505): required by `AGENTS.md` and the handoff's trust boundary.
- D-213, D-582, D-140 by search, to place the fixes of findings 2 to 4.

## Unread material

- `.the-way/elements/common/way_of_working.md`, `rules.md`: not read. `elements/decisions/template.md`: only the lines on *Rationale* and on changing a decision. The product and the-way `record-decision` skills, `read.md` and `decide_entry.md` were read; `decide_entry.md` after the edit of D-145 was already made.
- `guidelines/coding-simulation-module.md` (for `combat-spells.ts`, a two-line removal) and `guidelines/styleguide-browser-view.md` (no file of `browser-view` code changed): not read.

## Working copies

`.runs/worktrees/skutki-w-walce-i-czary/.runs/fix/` held the edit scripts, logs and a backup of `saved-game.ts` for the two mutations. Removed. No worktree made. The test runs rebuilt the ignored `dist/`.

## Searches not found or unclear

none
