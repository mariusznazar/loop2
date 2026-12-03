# Executor report — slice 6 of task mapy-maga

**Status:** done with concerns (the browser walk was not performed; see *Walkthrough*; one handoff expectation did not hold, see *Mismatches*)

**Worktree:** `the task's worktree`, branch `task/mapy-maga`
**Base of the slice:** `970c2d53a750119cd2a0d8d805c5619ba8b0d791`
**Commit:** `72b00af4` — `feat: :sparkles: a rule whose action belongs to a skill the map of the map run suppresses reads „wygaszone na tej mapie”, …` (only the slice's three files, staged by path)

## Files changed

| File | Change |
|---|---|
| `src/browser/sim/understanding.ts` | `suppressedActionOn(kind, mapId)` added; constant `SUPPRESSED_ON_MAP = "wygaszone na tej mapie"` beside `BRANCH_NOT_BOUGHT`; `outsideReason` reordered and given optional `skills` and `mapId`; `undiscoveredPart` now called with `known` (doc comment reworded to match) |
| `src/browser/sim/program.ts` | `RunView` picks `mapId`; `judgeRule` passes `run.character.skills` and `run.mapId` to `outsideReason` |
| `tests/sim/suppression-reasons.test.mjs` | new, 9 tests (191 lines) |
| `tests/sim/rule-signs.test.mjs` | not changed (see *Mismatches*) |

Source lines: `understanding.ts` and `program.ts` together +44 / −10. Prettier was applied to the three files by the formatter only; the diff holds no formatting churn outside the change.

## Test-first run (on the slice base)

The stub `suppressedActionOn` returning `false` was added before the run so the new file reaches its assertions. Command and exit code:

- `npm test -- tests/sim/suppression-reasons.test.mjs` → exit **1**, 9 tests, 3 pass, 6 fail. Log: `.runs\executor-6\executor-6-base-run1.txt`
  - failing: the precondition on Martwa strefa and the by-skill test (both on the stub); „Podmuch” on Martwa strefa read `gałąź niewykupiona` instead of `wygaszone na tej mapie` (the defect the slice targets); „Zawierucha” with its branch bought on Martwa read `gałąź niewykupiona`; the undiscovered condition on Martwa read `gałąź niewykupiona`; outside a suppressing map the undiscovered condition read `gałąź niewykupiona` instead of `jeszcze nieodkryte: Sytość poniżej`
  - passing on base (as they should, the behaviour they pin is unchanged): „Zawierucha” not bought on Martwa reads `gałąź niewykupiona`; an action not yet discovered on Martwa reads `jeszcze nieodkryte`; outside a suppressing map a branch not bought with a known condition reads `gałąź niewykupiona`

## Checks after the change

Each run with command and exit code; logs in `.runs\executor-6\`.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/suppression-reasons.test.mjs` | 0 | 9 pass, 0 fail |
| `npm test -- tests/sim/rule-signs.test.mjs` | 0 | 40 pass |
| `npm test -- tests/sim/suppression.test.mjs` | 0 | 10 pass |
| `npm test -- tests/sim/actions.test.mjs` | 0 | 35 pass |
| `npm test -- tests/sim/pressure.test.mjs` | 0 | 16 pass |
| `npm test -- tests/sim/spells-actions.test.mjs` | 0 | 13 pass |
| `npm test -- tests/sim/gear-wear.test.mjs` | 0 | 16 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | `0 errors` |

Extra, beyond the slice's *Checks*, because they read the same reasons or the signs the panel draws from `ruleSigns`:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/pressure-pick.test.mjs` | 0 | 7 pass |
| `npm test -- tests/view/spells-pick.test.mjs` | 0 | 10 pass |
| `npm test -- tests/view/rule-signs.test.mjs` | 0 | 6 pass |
| `npm test -- tests/view/program-panel.test.mjs` | 0 | 60 pass |

Not run: the full gate (`npm test` with no file, by the session's rule, and the cycle's run is its own); `python -B .the-way/instruction-files/check_instructions.py` (not in this slice's *Checks*). No failing test after the change, so no base comparison was needed beyond the test-first run above.

## Own-work check (SKILL section 3)

- **Requirement:** a discovered action of a suppressed skill never reads `jeszcze nieodkryte`; its reason is the map's own (`wygaszone na tej mapie`) and not the knowledge's; where several reasons hold, the first in the order „jeszcze nieodkryte”, „gałąź niewykupiona”, „wygaszone na tej mapie” stands (D-308, D-310).
- **Check:** the new file's nine tests, with the base run above as the proof the defect was there (`Podmuch` read `gałąź niewykupiona`).
- **Result:** after the change all nine pass. The checks in my head: a `mapId`-less lookup fails the „Podmuch” test; a branch check through the repertoire fails the bought-branch test; putting the suppression before the branch fails the not-bought test; putting the branch before the undiscovered condition fails the two condition tests.

## Walkthrough (`walkthrough.md`)

- **Judgement:** this change alters a reason text that the copy's rule panel shows during a map run on Martwa strefa (`program-panel` draws it from `ruleSigns`), so a walk applies.
- **Walk:** not performed. Reason: the case needs a mage with the forest maps solved, sent to Martwa strefa, with a program carrying „Podmuch” or „Zawierucha”. Reaching that state means playing through or seeding a save, which this slice does not do. The browser route was probed: the Playwright MCP server failed to connect (`CONNECT_TIMEOUT`, 30000 ms); `playwright-cli` 0.1.22 is installed on the computer and was not used for the walk.
- **Cases, all unchecked for that reason:** (1) a rule with „Podmuch” on Martwa strefa reads `wygaszone na tej mapie` in the copy panel; (2) „Zawierucha” not bought on Martwa strefa reads `gałąź niewykupiona`; (3) „Zawierucha” bought on Martwa strefa reads `wygaszone na tej mapie`; (4) a rule with an undiscovered condition and „Zawierucha” reads `jeszcze nieodkryte: …` first.
- **Screenshot (`ui_check.md`):** none taken; the browser walk did not run. The state-level layer is covered by the view tests above.
- **Side observation:** none.

## Choices, with the way rejected

- `outsideReason` takes the character's own `skills` and the `mapId` as optional trailing arguments (defaults `{}` and none), so the three-argument calls in the existing tests keep their meaning. Rejected: deriving “bought” from the repertoire against the knowledge. A suppressed skill's branches leave the repertoire whether bought or not, so that comparison cannot tell suppression from a branch not bought.
- The undiscovered check reads `known`, not the repertoire, so a suppressed discovered action is never named undiscovered. Rejected: keeping the repertoire, which would name it as undiscovered.
- `mapId` is taken from the run through `RunView` in `program.ts`, not passed by `game.ts`, because the handoff's *Change* list does not name `game.ts`. Cost: `RunView` widens by one field; no caller passes a partial run with a map that would change.
- `suppressedActionOn` links an action to a skill through `grownBy` pairs, not through the branch data. Today the two agree (`gale` is in `gustSpell`'s pairs). Cost if wrong: a branch action that is not a grown pair would escape suppression; none exists in the data now.
- Kept the old last line of `outsideReason` (`jeszcze nieodkryte: …` with the label) as the fallback. It should be unreachable: with the condition and action known, a rule outside the repertoire can only be a branch or a suppression case. This is a guess, not verified beyond the tests.

## Mismatches with the handoff

- The handoff expected an existing `rule-signs.test.mjs` expectation to change with row 11. None did: all 40 tests pass unchanged, because no existing expectation has an undiscovered condition or target together with a branch not bought. I did not edit that file. The order change is pinned only by the new file.
- The handoff gives two ranges for D-308 (`10478-10556` and `10501-10587`) and two for D-310 (`10597-10632` and `10628-10676`). I read the entries by their headings: D-308 at `foundations/decisions.md:10501` to 10590, D-310 at `:10628` to 10687, D-289 at `:10272` to 10336.
- The handoff's *Passages* text for `task.md` and the decision list was used as copied; I did not open those files (the handoff says it does not need the whole record).

## Unread material

- `.runs/task-cycles/mapy-maga/task.md`, `spec.md`, `plan.md`: not opened; the copied passages in the handoff were used.
- `.runs/decisions-list/mapy-maga.md`: not opened; the verdicts were used as the handoff copies them.
- `foundations/decisions.md`, D-119, D-120, D-126: not read (the handoff does not name them; D-120 and D-126 appear only in quoted comments).
- `src/sim/focus.ts` of the old game: not opened; it is not in this worktree.
- Read in full: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/testing.md` (in three reads), `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`, D-289, D-308, D-310 (by heading), `rule-state-from-pick`.

## Searches not found or unclear

- An existing `rule-signs` expectation changed by row 11: not found (see *Mismatches*).
- The label of the action `gust` as „Podmuch”: inferred from the test's expected text, and the test passes, so the label is confirmed by the run.

## Working copies

None made. The test-first run was made in this worktree before the change, on the slice base, not in a copy. Run logs are in `.runs\executor-6\`; nothing needs removing.
