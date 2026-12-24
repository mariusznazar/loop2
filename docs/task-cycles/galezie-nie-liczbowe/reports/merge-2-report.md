# Second merge of origin/main (PR 256, PR 260) — report

Status: DONE
Head: `d463e7f5` on `task/galezie-nie-liczbowe`, not pushed. origin/main merged: `522b22f6`.
Commits: `965b8f56` (the merge, parents `4811edff` and `522b22f6`), `b9533062` (place of the sign of the kick), `d463e7f5` (its colour).

## Conflicts: 12 files, all settled by joining both sides

- Both `loop2-scene-art/SKILL.md`, `guidelines/styleguide-browser-view.md`, `README.md`, `movements.ts`, `tests/view/drawings-list.test.mjs`: both sides stand. In the data the movements of a fight stand before those of the branches, so the drawings page lists them so.
- `foundations/decisions.md` (D-141, D-147, D-306 twice): main's text with this task's additions. From D-147 the rejected "sign on the scene beside the creature" went, since main removed it (PR 260 made such signs).
- Tests of the saved game: see the fourth seam.

## The four seams

1. **Can an action add an item to the backpack.** `BackpackSource` in `src/browser/sim/data/actions.ts` has two new values: `returns` („Rozbierz — ognisko”, the item of its field `returns`) and `brings` („Przywołaj”, its resource). „Rzuć”, „Kopnij w łapę”, „Wielka odnowa” are `none`, as the four „Zaklnij” were. `putsIn` in `src/browser/sim/rule-faults.ts` reads them, and the threshold mark stays silent beside such a rule. D-305 names both. Tests: silent beside each; marked where the rule cannot start, its branch is not bought, „Przywołaj” brings another item, or the rule is „Wielka odnowa”.
2. **Fight actions and covering.** The code reads `combat` of the action, so „Rzuć” and „Kopnij w łapę” passed by themselves; both are now in the test. Found beside it by the compiler: the condition „Napaść możliwa za mniej niż” was missing from the table of the "below" conditions in `rule-conditions.ts`; added with 0 as its lowest value, with a test of covering.
3. **D-306.** The sentences of both changes stand apart.
4. **Saved version.** `SAVED_GAME_VERSION` is 32. Main's document of version 30 is taken whole; `tests/sim/carried-document-31.mjs` is main's `DOCUMENT` of version 31 with the branches, practice and discoveries this task had put into its document of version 30. The tests of those moved to version 31; version 30 is now expected to open what the older ones open. Version 31 is refused by the strict load and carried by the reader.

Also: `DOING_NOUN` of `rule-fault-words.ts` got the five new actions with no noun, since none of them asks for pieces.

## Movements, pictures, the mark of a power

- „Rzuć”: every weapon kept piece by piece lies in the hand (`withTargetInHand("weapon", "piece-by-piece")`), with a new image of the fling; then the whole weapon flies 14 px ahead in 100 ms and the hand stays empty. The code is in `src/browser/view/scene-fight-frame.ts` (`letsGo`, `flying`).
- „Kopnij w łapę”: a movement of its own already; it now also has a sign, since D-833 gives every lasting effect one and the type of the data demands it: short yellow strokes at the fore paw, two new cells in `assets/sprites/fight-signs.png`, from the kick to the end of the fight.
- A throw of an enchanted weapon shows the same sign as a blow with it, from the moment the weapon lands. Tests: the same look as a blow for all three powers, and the moment.
- D-832 and D-833 say all this; each has its Verification extended.

## Measurement: not run, and what differs from `f50e8bf1`

`git diff --stat f50e8bf1 HEAD -- src/browser/sim balance tests/sim/reference-programs.mjs`: 24 files, all in `src/browser/sim/`. `balance/` and the reference programs do not differ. **None can change what a map measures.** Read as a diff, not measured:

| File (`src/browser/sim/`) | Can it change a measurement, and why |
| --- | --- |
| `combat.ts` | No. One new function, `attackContext`, that no turn calls; the turns are untouched. |
| `game.ts` | No. The state gains `ruleFaults`, and the counts of rules are summed after each minute instead of after the span, with the same sum. No rule of play reads either. |
| `gathering.ts` | No. The same expression for the amount, moved into `gatheringAmount`. |
| `skills.ts`, `programs.ts`, `first-rule.ts`, `reset-scope.ts` | No. The same states with the faults judged or cleared besides. |
| `fault-marks.ts`, `rule-faults.ts`, `rule-conditions.ts` | No. New, they judge and draw no random number; what they give goes only into `ruleFaults`. |
| `run-readouts.ts`, `shared-condition.ts` | No. Read-outs for the screen; `balance/` imports neither. |
| `saved-game.ts`, `types.ts` | No. The version, the check and the type of the new field. |
| `data/actions.ts` | No. Only the field `addsToBackpack`, read by `rule-faults.ts` alone; no time, price, damage or number changed. |
| `data/hints.ts` | No. Texts and moments of the hints. |
| `data/figures.ts`, `held-things.ts`, `scene.ts`, `creature-movements.ts`, `fight-effects.ts`, `movements.ts`, `movements-fight.ts`, `movements-branches.ts` | No. Pictures and movements, read by the view and the drawings page. |

## Checks

The batches ran through the shared queue, one at a time, at most 2 test processes; free memory before each build and batch was 16.9–18 GB.

| Check | On commit | Result |
| --- | --- | --- |
| `tests/sim` | `965b8f56` | 2894 pass, 0 fail, exit 0 |
| `tests/view` | `b9533062` | 4020 pass, 0 fail, exit 0 |
| `tests/balance` | `d463e7f5` | 243 pass, 0 fail, exit 0 |
| `tests/invariants` | `d463e7f5` | 207 run, OK, 2 expected failures, exit 0 |
| `tests/quality`: quality invariants, size, source scope, selections, invariant support | `d463e7f5` | 31 run, OK, exit 0 |
| 15 view test files that read pictures or the effects, run directly | `d463e7f5` | 309 pass, 0 fail |
| build with types, ESLint and Prettier on the files that differ from main | `d463e7f5` | pass |
| foundation check, instruction check | `d463e7f5` | 0 errors; 0 errors, 0 warnings |

**`tests/sim` and `tests/view` did not run whole on the last commit.** After `tests/sim` one number of the view's data (`along` of the kick's sign) and the colours of two cells of a picture changed; after `tests/view` only those colours. The 15 files above are the ones that can see them. Not run: `npm test`, the rest of `tests/quality`, the tests of the server and of the start; CI is their gate.

## Walk

One headless Chromium at a time, 16.9 GB free, on a local start, saved games of version 32 loaded through the server: a fight with a wolf in „Las — głębiej”, once with a throw of a club enchanted with „szron”, once with „Kopnij w łapę” and then „Kopnij”; at 1280 px and at 360 px. Seen at both widths: the club over the shoulder, in the flung hand, in flight, then the empty hand and the ice at the wolf's feet; the low kick's sign at the fore paw to the last turn. No sideways scroll (1280/1280, 360/360), no error in the console. Pictures: `a screenshot of the walk, kept with the original record`, `a screenshot of the walk, kept with the original record`.

The colour of the sign was changed after the walk (cream was lost on the wolf's fur). The final colour was looked at only laid on the wolf's drawing (`a screenshot of the walk, kept with the original record`), not in the game. Not walked: the bear and the fox, reduced motion, the character on the right, the mark of D-305 on the screen.

## My choices

- **The flight of the weapon.** Rejected: the weapon gone from the hand with no flight. If wrong: about 30 lines and one paragraph of D-832 to take out.
- **A sign for the kick.** Rejected: no sign and an exception in D-833 — the player would not see what a kick without damage did. If wrong: two cells, one row and one sentence.
- **Silence beside „Rozbierz — ognisko” whatever the campfires on the map.** Rejected: counting the sticks it could give. If wrong: a mark is missing, never a false one.
- D-832 and D-833 name the first two as the choice of the change's maker; the human has not confirmed them.

## Other places that state what changed

Searched `foundations`, `guidelines`, both skill copies, `README.md`, `src`, `tests` for `addsToBackpack`, the silences of D-305, "blow lands", `fight-signs`, `FIGHT_PLAYS`, version 30/31. Updated: D-305, D-832, D-833, both skill copies, the styleguide, the tests that quote them. `README.md` needed nothing new for the sign.

Defects seen and left: none.
Reaches beyond the dispatch: none; the kick's sign and the flight are named above.
Searches not found or unclear: none.
Unread material: of main's changes only what conflicts, the seams, the fight view and `src/browser/sim` were read; the hints' view (D-810, D-811) came in by git's merge and is held by its tests alone.

D-121: the foundation check, which holds the limit of 600 words, reports 0 errors.
Working copies: `.runs/merge/` made in the worktree and removed at the end; the files of `.playwright-cli/` of this session removed; the local start stopped, the browser closed.
