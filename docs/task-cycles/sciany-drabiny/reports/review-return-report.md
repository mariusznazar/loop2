PASS 5710141582cd86e1b13dbf8c38a41c98ff0f9889

# Review: the return step (task cycle `sciany-drabiny`)

The range reviewed is `0ed0dc3000e1cb6e549a7b9351c6fb2df07f2add..5710141582cd86e1b13dbf8c38a41c98ff0f9889`, four commits: `2c01351a`, `3bb63b5b`, `172b9dff` and `57101415`. `git rev-parse HEAD` in `the task's worktree` printed `5710141582cd86e1b13dbf8c38a41c98ff0f9889`. `.the-way` stands at `0e88493bb5d2ccc316b49d25033cb8b2d460988d`, which is the commit the gitlink records.

Method: `.the-way/task-cycle/review/SKILL.md`, read whole. The return step is reviewed under section 2, against the task (`.runs/task-cycles/sciany-drabiny/task.md`) and against the foundation entries the step corrects. I did not make any of this change.

## Findings

### Critical

none

### Important

none

### Minor

**m-1: the comment of `recordLine` no longer shows the form „ze”.** Place: `src/browser/view/map-lines.ts:233-234`, from commit `172b9dff`.

The doc comment says „{creature}: {number} z {health}”, the „z” as Polish says it before the health („z 70”, „z 24”)". Before the change the examples were „ze 120” and „z 24”. That pair showed a reader that the preposition changes with the number, which is the reason `withPreposition` (`src/browser/view/counted-name.ts:21-27`) is called here. Now both examples are „z”, so the comment no longer shows that the line can read „ze”. A reader learns it only by following `withPreposition`.

The new text is not false: 70 is the bear's health (`src/browser/sim/data/creatures.ts:57`) and 24 is the wolf's (`:35`). The old „ze 120” never said the bear has 120; it illustrated the „ze” form. The consequence is weaker documentation, not wrong behaviour. Possible fix: give one example of each form, such as „z 70”, „ze 16” or „ze 100”, without tying them to a creature.

Evidence: `git diff 0ed0dc30..57101415 -- src/browser/view/map-lines.ts`, and the doc of `withPreposition` at `counted-name.ts:21-25` ("„ze” where … 0, 6, 16, 60 to 69, 100 to 199 …").

## Each *Verification* claim compared with the tests and the code

For every changed decision I read its binding sentences and its *Verification* whole. I read the *Rationale* where a binding part is in question (D-484, D-318, D-367, D-369). In `foundations/decisions.md` the word diff (`git diff --word-diff`) shows changes only inside *Verification* and in the *Relations* line of D-369. No binding sentence, *Rationale* or *Rejected* changed.

**D-290** (`foundations/decisions.md:10648-10657`). New claim: „Wyrzuć” in Zbieranie right after „Obchód” in the data and in the rule panel.
- Held by `tests/view/rule-editor.test.mjs:1702-1729`. It mounts the panel and asserts the exact group lists, including `["Zbieranie", ["Zbierz", "Obchód", "Wyrzuć"]]`.
- Also held by `tests/view/program-editor.test.mjs:1175` (`actionPick`) and `tests/sim/data.test.mjs:1221` (the data).
- The removed pair said: complies with „Wyrzuć” after „Obchód”; violates with „Wyrzuć” in „Żywność i walka” or in a group of its own. The exact-list assertion catches both violations.

**D-363** (`:11011-11013`). New claim: for „Wyrzuć — Patyk” in the editor, the cell shows no price, the target pick shows „Patyk (1 patyk)”, and the chosen action reads „Wyrzuć — Patyk (1 patyk)” beside 1 minute.
- Held by `tests/view/rule-editor.test.mjs:1855-1900`:
  - `cellNamed(panel, "Patyk (1 patyk)")`;
  - the action field equals `"Wyrzuć — Patyk (1 patyk)"` with `.rule-panel-time` equal to `"1 min"`;
  - `cellNamed(panelOf(page.root), "Wyrzuć")`. `nameOf` (`:1260-1264`) removes only the reason, and the match is exact, so a price at that cell fails the test.
- The parts removed from the pair are held. The pair keeps only the row of a rule, which no test holds. I searched the tests for a `kind: "drop"` rule whose row is checked for a price: `tests/view/rule-editor.test.mjs:1902` checks only the row's reason, and no other view test draws a drop row.
- The new example in the pair (row of a rule with „Wyrzuć — Patyk” showing a price) gives the row of „Wyrzuć” an example. The base introduction named that part but the base pair had no example for it.

**D-380** (`:8968`). New clause: „Wyrzuć — Patyk” with none in the backpack reads „brakuje 1 × patyk” at its rule in the copy of a map run.
- Held by `tests/view/rule-editor.test.mjs:1902-1918`. It sends Ala to Las with a `drop stick` rule and an empty backpack, and asserts `.rule-reason` equals `"brakuje 1 × patyk"`.

**D-484** (`:7105-7107`).
- „Wyrzuć — Patyk” with three sticks takes one in 1 minute, with nothing on a tile and nothing into the chest. Held by `tests/sim/drop.test.mjs:110-136`: stick 3 → 2, minute +1, tile stocks equal, `team` equal.
- The data row of 1 minute with no mark of combat. Held by `tests/sim/data.test.mjs:577-596` and `tests/sim/drop.test.mjs:272-277`.
- „Wyrzuć — Tłuk” passed over with the club only in the main hand. Held by `drop.test.mjs:158-179`: the refusal is „brakuje 1 × tłuk” and `wander` is picked.
- The backpack's club is taken while the hand keeps its own. Held by `drop.test.mjs:183-204`: the gear and `gearPieces` are unchanged.
- The removed violations are now held: "every piece at once" (3 → 2) and "on the tile or into the chest" (the asserts above).
- "Carried out in a turn of combat" is held through the data mark. `combatRefusal` (`src/browser/sim/program.ts:757-759`) refuses with „trwa walka” every action whose row carries neither `combat` nor `alsoInCombat`. That generic refusal is held by `tests/sim/rule-signs.test.mjs:469-489`, `tests/sim/craft-and-tend.test.mjs:610-624` and `tests/sim/actions.test.mjs:834-846`. So the part of the binding sentence „carried out outside combat” is not left without a test (WAY-419).
- The pocket example stays. No test plays „Wyrzuć” with an item in a pocket: the only `drop` with `bandage` in the tests is the scene goal at `tests/view/scene-picture.test.mjs:179`.

**D-318** (`:12995-13011`). New clause: „Wyrzuć — Patyk” and „Wyrzuć — Opatrunek” leave the mage where it stands.
- Held by `tests/view/scene-picture.test.mjs:175-179`, which asserts `goal` `{ kind: "stays" }` for both.
- The removed examples were "leaving it where it stands" and "walking to the right edge or to a prop". The `deepEqual` with `STAYS` catches any walk.
- The base clause that named a test file and a test's name is gone. The other parts of the pair (Szczapa, Pochodnia, Grzyb, Zioło) are untouched.

**D-367** (`:13258`). New words: „Wyrzuć” among the actions that take pieces out.
- Held by `tests/view/scene-picture.test.mjs:828-839`: a gathering and a drop end in one reading, and the effect is `null`.

**D-64** (`:6898-6914`). New clause: the warning of a cut trip plan reads the raised height on the card of a map and beside „Restart”.
- Held by `tests/view/maps-screen.test.mjs:972-1016`: with the item worn the line reads „Wejdzie: patyk 18” and the warning appears; bare, there is no warning.
- Held by `tests/view/run-header.test.mjs:418-452`.
- Also held by `tests/view/end-window.test.mjs:668-700`.
- The pair keeps two parts: gathering with the item worn, and no branch raising capacity. I searched `tests/` for `back: "hideCarrier"`. The worn item appears only in `traits` (the cap function), `loot`, `judging`, `trip` (send), `saved-game`, `progression` and the view tests above. None is a gathering, so the pair still names only parts no test holds.

**D-369** (`:12104-12119`).
- *Verification* now says "above the height of the character's backpack (D-64), the carrying capacity raised by the item worn on „Plecy”". *Relations* gain `derives from D-64`.
- The binding sentence ("add up to more pieces than the character carries") is unchanged and agrees with this.
- The load checks the entries against `backpackCap` (`src/browser/sim/saved-game.ts:1207-1210`, `:1496-1499`).
- Held by `tests/sim/saved-game.test.mjs:3656-3676`. It refuses 16, and 8 + 8, with nothing on „Plecy”, and it refuses 20 sticks plus the rope, and 11 + 10, with the item worn.
- The edges are held by `:5595-5607`, which admits 8 + 7 bare and 11 + 9 worn.

## Code and test changes

- **`pieceList`** (`src/browser/sim/saved-game.ts:766-775`). The parameter is renamed `capacity` → `limit` and the doc is updated. The two callers pass `BALANCE.chestCapacity` (`:649`) and `height`, which is `backpackCap(...)` (`:1210`, `:1499`). Behaviour is unchanged. The type check and `saved-game.test.mjs` pass.
- **Tests** (`tests/sim/judging.test.mjs:269`, `tests/sim/trip.test.mjs:474, 586, 611, 633, 740-767`). Only titles, comments and one assertion message changed; no assertion changed.
  - Each renamed case runs with nothing worn on „Plecy”, so "height" equals the carrying capacity there and the new words are true.
  - The `decision:` lines are untouched.
  - I searched the whole repository, excluding `node_modules`, `dist`, `.the-way` and `.runs`, for each old title. No guideline, invariant or decision quotes them, so no reference broke.
  - `guidelines/testing.md`, "Changing an existing test", is not reached: no expectation was changed or weakened.

## Declined to judge

- D-363 *Verification*. Its `tests:` clause says "the same for „Ucisk” …", which reads as if the row of a rule with „Ucisk” were held, while its pair says that row is not held. This wording is in the base, not written by the return step, so it is outside this review.
- The historic timing „all 30 reference programs took 56 seconds” in `.claude/skills/loop2-balance/SKILL.md`. The return report named it and left it as it was. It is not part of the return step's commits.

## Checks run

All checks ran from the worktree root, with the worktree clean before and after.

| Command | Exit | Result |
|---|---|---|
| `git rev-parse HEAD` | 0 | `5710141582cd86e1b13dbf8c38a41c98ff0f9889` |
| `git -C .the-way rev-parse HEAD`; `git ls-files --stage -- .the-way` | 0 | both `0e88493bb5d2ccc316b49d25033cb8b2d460988d` |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 120 info |
| `npm run typecheck` | 0 | |
| `npm test -- tests/sim/trip.test.mjs` | 0 | |
| `npm test -- tests/sim/judging.test.mjs` | 0 | |
| `npm test -- tests/sim/drop.test.mjs` | 0 | 8/8 pass |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | |
| `npm test -- tests/view/rule-editor.test.mjs` | 0 | |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 | |
| `npm test -- tests/view/map-lines.test.mjs` | 0 | |
| `npm test -- tests/view/maps-screen.test.mjs` | 0 | |
| `npm test -- tests/view/run-header.test.mjs` | 0 | |
| `npx prettier --check` on the four changed code and test files | 0 | |
| `git diff --word-diff=plain 0ed0dc30..57101415 -- foundations/decisions.md` (manual) | 0 | changes only in *Verification* and in the *Relations* of D-369 |

The nine focused test files ran in about 1.5 minutes together (07:17:55–07:19:08 with the type check). No command came near 15 minutes.

Not run:
- The product's full gate and whole directories of tests, because the handoff forbids them.
- StrykerJS on `src/browser/sim/saved-game.ts`. `guidelines/testing.md`, "Mutation testing", asks it of a changed simulation file, but the only change is the name of a parameter and its doc. Every mutant of that function is the same before and after, so the run would tell nothing about this change. It is unverified for that reason.
- No mutation probe of any claim. I judged each *Verification* claim from the assertions read in the test file.

## Reach beyond the dispatch

- `src/browser/sim/program.ts:742-769` (`combatRefusal`): to judge whether the data mark holds "outside combat" for D-484.
- `src/browser/view/counted-name.ts:21-35` (`withPreposition`) and `src/browser/sim/data/creatures.ts` (the health values): for the comment of `recordLine`.
- `src/browser/sim/saved-game.ts:640-650`, `:1195-1215` and `:1485-1500`: the callers of `pieceList`.
- The test bodies named in the section of *Verification* claims above, plus `tests/sim/traits.test.mjs:127-160`, the `trwa walka` cases, and `tests/view/end-window.test.mjs:664-700`: to check each claim.
- `guidelines/testing.md`, which `AGENTS.md` asks a reviewer of tests to read.
- `.runs/task-cycles/sciany-drabiny/reports/foundation-report.md` and `foundation-report-2.md`: searched by the identifiers of the changed decisions to see what the foundation step wrote, and its recommendation for D-369.

## Working copies

None made. The directory `.runs/review-return/` was never created, so nothing remains. The build output that `npm test` writes to `dist/` is the product's own tool output, not a working copy of mine. No file went to the session's scratch directory or the system's temporary directory.

## Unread material

- `.runs/task-cycles/sciany-drabiny/reports/foundation-report.md` and `foundation-report-2.md`: searched by the identifiers D-290, D-363, D-380, D-484, D-318, D-367, D-64 and D-369, and the passages found were read. Not read whole.
- `guidelines/testing.md`: lines 1–176 and 250–509 read. Lines 177–249, the rest of the table of trust boundaries (rows of other boundaries), not read.
- `guidelines/coding.md`: not read. The handoff names no guideline, and the code change is a parameter's name, its doc and one comment.
- The *Rejected* paragraphs of D-290, D-380, D-318, D-367 and D-369: not read, since the step changed none of them. The *Rationale* and *Rejected* of D-484, D-363 and D-64, and the *Rationale* of D-367 and D-369, were read.

## Searches not found or unclear

- No test plays „Wyrzuć” with its item in a pocket, or the row of a rule with „Wyrzuć” and a price. These are the parts the pairs of D-484 and D-363 keep, as expected.
- No test plays a gathering with „nosidło ze skóry” worn. This is the part the pair of D-64 keeps, as expected.
