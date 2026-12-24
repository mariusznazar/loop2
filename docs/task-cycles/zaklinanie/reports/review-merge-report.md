FAIL 12991df4d69163d0343143b08c2d5d8b29872043

# Review of the merge of `main` into `task/zaklinanie`

Reviewed: merge `bd0f32aa` (parents `4193e145`, `7f8cd661`; base `6f6a61a5`) and `bd0f32aa..12991df4`.

The two sides hold together in behaviour. One blocking finding: a comment that still states the rule this change made an exception to. It is a repair of one sentence.

## Findings

### Critical

None.

### Important (blocking)

**1. The header of the file the change edits still says that every action has a movement and a thing of its own.**

- Place: `src/browser/sim/data/movements-doings.ts:2-4`: "the plays that give each action its own (D-720). Each action differs from every other by the thing in the hand and by the whole body".
- What is wrong: `2f684886` added four rows to this file (`:851-855`) that give the four „Zaklnij” the movement and the thing of „Otul”, and added to D-720 that neither tells them apart. The header cites D-720 and restates it without that exception, so the file contradicts itself and the entry.
- Why it matters: this is the file where the next action gets its movement. The header is the rule its author reads first, and it is untrue for 5 of the actions below it („Otul” and the four). Every other place that states the rule was corrected (styleguide, both skill copies, the invariant, the test).
- Evidence: `git grep -n 'D-720'` over the tracked files, each hit read. The author's own-work check searched for phrases that say so and did not name this place.
- Grade: Important by the paragraph on WAY-263 in section 3 of the method (a file of the change restates an entry the change writes, without its qualification). No behaviour is wrong.
- Repair: name the exception in the header, such as "…its own (D-720), but for the four „Zaklnij”, which repeat those of „Otul”. Each other action differs from every other by…".
- Contradiction: yes — D-720

### Minor

**2. The *Origin* of D-720 gives the comment as the source of an exception the comment does not name.** `foundations/decisions.md`, D-720: "point 8, for the exception of the four „Zaklnij”". Point 8 removes the requirement that every resource and every action has a movement and a thing of its own, and says that every action keeps some movement; it does not mention „Zaklnij” or „Otul”. A reader who follows the link finds the ground of the exception, not the exception. A wording such as "point 8, which lets movements repeat, on which the exception of the four „Zaklnij” rests" would be exact. The decision itself is not reopened.

### Out of scope

None graded. See the note on pull request 253 below.

## What was checked and holds

- **The merge adds nothing by hand beyond its two conflicts.** The automatic merge of the two parents (`git merge-tree --write-tree`) differs from `bd0f32aa` in `foundations/decisions.md` and `src/browser/sim/body.ts` alone, the two conflicted files.
- **D-147, *Rejected*:** both ways `main` added and the clause of the branch are kept.
- **`body.ts`, imports:** `MapDef` from `map-defs.js` and `clothingWarmthLeft` are both kept.
- **Scene movements:** the four rows give the movement and, through it, the thing of „Otul”. No code of the scene reads the movement's name `wrap` as the state of Otulina: the glow comes from the run's `wrap` (`wrapLeft`), so enchanting shows no glow. D-318 keeps the character in place at an action it does not name, and `goalOf` does so.
- **Changed invariant and its test:** `scene-picture-coverage` and `tests/view/doing-movements.test.mjs`. The four are left out of the two checks of "its own" but must still have a described movement and at least one held thing, and a new test compares both with „Otul”. The other actions, „Otul” among them, are still checked against one another, so the exception does not weaken the check of any other action. The text of the invariant agrees with D-720 and with the test, though the author edited it without its skill.
- **Row „Teraz” after a fight:** `main` changed when the words of the fight end (`now-next.ts`, D-334, D-335); the branch changed only how a long text is cut on a phone. They do not meet in one rule, and D-334's one height is kept.
- **Effects at the end of a gathering (D-367):** the four stand in `USES_BACKPACK`, each taking a fang, and the test holds them.
- **Landscapes:** the split of `maps.ts` keeps `enchanting` in the skills the dead zone suppresses; `MapDef` moved with no change to the body's step.
- **D-71 against the code:** `minuteBeforePick` cools through `wornInsulation` and then calls `wornMinute` before the ending action lands; `finishMinute` calls `lootBeaten` before `meetsSolving`. The new sentences say this, and the three tests that cite them exercise it.
- **Numbers and limits:** no decision number and no environment fact stands twice; binding words by a rough count: D-71 413, D-720 287, D-147 519, under the limit of 600.

Note for the orchestrator: pull request 253, by point 8 of the same comment, is to remove the requirement of a movement "only for itself" from D-720 and its tests. It will meet the sentence, the invariant and the test changed here; whichever merges second reconciles them.

## Declined to judge

- That the picture does not tell the four „Zaklnij” from one another or from „Otul”: settled by the decisions the handoff names.
- Whether D-71 should carry the sentences on clothing and loot in this task: settled by the order of merges the handoff names.

## Checks

| Command | Result |
|---|---|
| `npm run typecheck` | exit 0 |
| `heavy.py -- node --test --test-concurrency=2` on 26 paths: the view tests of movements, drawings list, scene picture, round and timeline, „Teraz”, map lines and landscape, icons, looks, gear words, combat line, body row; the sim tests of clothing, loot, data, landscapes, enchanting, warm clothing, encounters; `tests/scene-stills.test.mjs`; `tests/browser/credits-window.test.mjs` | exit 0; 575 pass, 0 fail |
| `heavy.py -- python -B -m unittest discover -s tests/invariants -p <file>` for `test_application_build_drawings`, `test_application_build_output`, `test_sprite_file_content` | 14, 9 and 6 tests, OK |
| `foundation_check.py` | 0 errors |
| `check_instructions.py` | 0 errors, 0 warnings |
| `cmp` of the two copies of `loop2-scene-art/SKILL.md` | the same |

The Node tests ran on the `dist/` found in the worktree, built after the head commit (11:43 against 11:36).

Not run: `npm test` whole, `tests/quality`, `tests/balance`, `tests/agent_workflow`, the other files of `tests/invariants` and `tests/browser`, the full `progression` measurement. They belong to the cycle's own run or were barred by the handoff. I did not repeat the walk; the three cases of the author's report rest on that report. I broke no code to see the new test fail; that it would is read from its text.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `gh api` for the comment 8026743059, to compare it with D-720's *Origin*.
- `src/browser/sim/run.ts`, `body.ts`, `now-next.ts`, `src/browser/view/scene-gathering.ts`, `scene-actions.ts`: to compare D-71, D-334, D-367 and D-318 with the code.
- D-58, D-792, D-327, D-464 (their opening parts): the body's step, the price of enchanting, the lines of „Odbiera”, the rungs.

## Working copies

`.runs/review-merge/` held only the logs of the tests; removed. No worktree or clone was made. The build tests make and remove their own temporary copies.

**Unread material:**
- `task.md` and `merge-report.md`: read whole.
- The foundation diff of `main`: the lists of changed entries whole; of the changed decisions, read whole in their present text D-317, D-318, D-322, D-334, D-335, D-364, D-367 and D-720; D-480 and D-481 only in part; D-147 in its conflict and its changed lines. The other changed decisions (the light, weather, landscapes, frost, still pictures, CI) only as changed lines, many cut short.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` and the skill `loop2-scene-art`: only the lines the two sides changed, not whole.

**Searches not found or unclear:**
- The comment 8026743059 names neither „Zaklnij” nor „Otul” (finding 2).
- Nothing else.
