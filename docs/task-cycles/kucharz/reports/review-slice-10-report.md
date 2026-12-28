PASS 84967d830a9c952417a00b3f0a084639512761ab

# Review of Slice 10 — „Rozpal latarenką — ognisko” on a map

Range c05445ac..84967d83 (one commit). HEAD matched the range head. No blocking finding, 4 Minor.

At the trust boundary (`src/browser/sim/program-check.ts`) the new arm returns a fresh `{ kind }` built from no input field. A crafted action with an extra `item` and an own `__proto__` comes back as `{"kind":"lanternCampfire"}`. A camp program holding the action is still refused (it is not on the camp's list yet). The saved-game reader refuses the extra key through `matches`, as for the other actions.

## Findings

### Critical

None.

### Important

None.

### Minor

**M1. The scene does not count the lantern lighting among the actions that take pieces from the backpack.**
- Place: `src/browser/view/scene-gathering.ts:54` (`USES_BACKPACK`; its comment at lines 45-52 lists the lightings as well).
- What is wrong: `lanternCampfire` is missing, though its end takes 2 sticks. `sceneEffect` reads the net change of the backpack to tell a hit from a miss, and skips the reading when an action of this set also ended.
- Why it matters: in one reading where a gathering of sticks ends (+1) and a lantern lighting ends (-2), the scene draws the dust cloud of a miss for a gathering that hit. It needs both ends in one reading, so it is rare and only visual.
- Evidence: probe `reports/review-slice-10-probe.mjs` (run with `node` from the worktree after a build): `flintCampfire -> no effect`, `lanternCampfire -> dust`.
- The file is outside the slice's *Change*. If Slice 23 takes the scene, it is the natural owner; I did not read that slice.

**M2. A view test fails after the slice and no slice is named for it.**
- Place: `tests/view/rule-pick-view.test.mjs` (the case of the seven groups of the pick).
- What is wrong: its written-out cells of „Ogień” lack the new cell. The slice's *Goal* does not list it among the tests left failing.
- Why it matters: unless a later slice is given it, the gate of the request is red.
- Evidence: `npm test -- tests/view/rule-pick-view.test.mjs` exit 1, 16 pass, 1 fail, that case. The executor reports it too and proposes Slice 24.
- The same holds for `tests/view/action-coverage.test.mjs` (the executor's report; I did not run it; the handoff gives it to Slice 23).

**M3. The campfire hint does not point at the new lighting.**
- Place: `src/browser/sim/data/hints.ts:531-536` (`campfire.secondPlace.actions`).
- What is wrong: the list holds `craftCampfire`, `lightCampfire`, `flintCampfire`, `feedCampfire`, not `lanternCampfire`.
- Why it matters: the hint's second place at the pick of the rule panel is not shown for the cell by which a cook lights a fire.
- Evidence: the lines read; the executor named it and left it.

**M4. A comment still tells a fire started as one of the spell or the flint alone.**
- Place: `src/browser/sim/data/revelations.ts:36-39` (doc of `kindled`).
- What is wrong: it names „Zapal” and „Skrzesaj” and „either way”; `revealing-events.ts` now raises `kindled` for the lantern lighting too.
- Why it matters: a reader of the data type would conclude that the lantern does not reveal „Zasil”.
- Evidence: the diff of `revealing-events.ts` beside the unchanged doc.

## What I checked against the task and the foundation

- Task, item 6 (map): group „Ogień” right after both „Skrzesaj”, 5 minutes, 2 sticks leaving at the end, campfire of the own tile only, lantern asked for at the start only, no tool use, grows „Wytwarzanie ogniska”, no branch changes time or sticks, mage refused with „robi to kucharz”. The code does each.
- Item 8: the meeting of the cook reveals the action; the first finished lighting reveals „Zasil” and not „Energia natury”.
- D-560 (map part), D-290, D-380, D-451, D-120, D-1017: the code agrees with each. No foundation entry is written or changed in the range.
- `program-closed-lists`: its test fails only because its written-out list lacks `lanternCampfire` (announced, Slice 14). No invariant test is changed. `former-names.test.mjs` gained one register line, as `coding-content-data.md` asks.
- `campfireSticks` leaves the sticks of „Zapal” and „Skrzesaj” as they were; `flint` and `campfire` tests pass.
- No reserved choice. No branch or value made for a test's input.
- The new tests in `lantern-fire.test.mjs` write their expected values out and assert behaviour. The attack case checks its precondition (an attack came).
- The executor made no walk and says why (left to Slice 23); the slice does alter what a user sees.

## Declined to judge

All out of scope for this slice.

- *Verification* of D-290, D-380, D-560, D-1017 and D-120 still says no test checks parts that now have a `decision:` line: foundation text, for the return step; `foundation_check.py` passes.
- The camp: `camp-pick.ts:167` keeps its own choice of sticks, and the camp lists lack the action: Slice 12.
- Movement and held lantern in the scene (`scene-actions.ts`, `movements-doings.ts`, `action-coverage.test.mjs`): Slice 23.
- Walk and screenshot of items 6 and 8: Slice 23.
- Older saves of a player who already met the cook, and the save version: Slices 15 and 17.
- The tests the *Goal* lists as left failing: their named slices.
- Mutation testing: the review of the whole change.

## Checks run (at 84967d83, in the task worktree, which was not changed)

| Command | Exit |
| --- | --- |
| `npm test -- tests/sim/lantern-fire.test.mjs` | 0 |
| `npm test -- tests/sim/flint.test.mjs` | 0 |
| `npm test -- tests/sim/campfire.test.mjs` | 0 |
| `npm test -- tests/sim/archetype-condition.test.mjs` | 0 |
| `npm test -- tests/sim/craftsman-first-maps.test.mjs` | 0 |
| `npm test -- tests/view/rule-fault-words.test.mjs` | 0 |
| `npm test -- tests/sim/former-names.test.mjs` | 0 |
| `npm test -- tests/sim/program-closed-lists.test.mjs` | 1 (expected, announced) |
| `npm test -- tests/view/rule-pick-view.test.mjs` | 1 (M2) |
| `npm test -- tests/quality/test_function_and_file_size.py` (through `heavy.py`) | 0 |
| `npm run typecheck` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `node reports/review-slice-10-probe.mjs` (scene effect, crafted programs) | 0 |

Not run: the full gate (`npm test`), by the handoff. Not verified: the walk in a browser.

## Rows of the handoff

Every row the section names came with its words.

## Reaches beyond the dispatch

- `task.md` lines 30-54: items 5-11 and the acceptance criteria, to judge the slice against the task's words.
- `src/browser/view/scene-gathering.ts`, `scene-actions.ts`, `program-editor.ts`, `data/hints.ts`, `data/revelations.ts`, `data/items.ts` (the lantern): the search for other places that list the lightings.
- `camp-programs.ts`, `camp-pick.ts`, `camp-landing.ts`, `saved-game.ts` (the `action` reader), `understanding.ts` (`pairOpen`): callers of the changed contracts and of the trust boundary.
- `guidelines/coding.md`, `testing.md`, `coding-simulation-module.md`, `coding-content-data.md`: read whole, named by the section.

## Working copies

`.runs/review-slice-10/` (probe and check logs): removed. The probe is kept as `docs/task-cycles/kucharz/reports/review-slice-10-probe.mjs`.

## Unread material

None. I read of `plan.md` nothing; the section stands in the handoff. The words of the foundation entries the section names were read whole.

## Searches not found or unclear

- `tests/sim/program-check*.test.mjs` does not exist; the boundary is held by `program-closed-lists` and `saved-game-reader` tests.
- The handoff names no styleguide for the one-line change of `src/browser/view/rule-fault-words.ts` (part `browser-view`); I did not read it.
