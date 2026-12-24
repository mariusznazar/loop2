# Correction 1 after the remarks: report

**Status:** done, with one thing to look at: the sign of `flame` is an approximation

**Start:** `4a807f95`. **Commit:** `1b0a66fc`. Nothing pushed.

## The points

### 1. A fight that ends in a discovery while gathering: made

At the stop of a discovery beside a beaten creature the character faces it and stands ready, on one still picture. At „Wznów” it takes up its next action.

- Code: `src/browser/view/scene-timeline.ts` (`characterThing`), with `figureMovement` in `scene-movement.ts` in place of code that would have stood twice.
- Entry: D-316 (sentence, verification, rationale, rejected way).

### 5. The power of an enchanted weapon: made

The sign stands on the creature from the moment the blow lands. The blow brings no picture of a spell and no flash, and there is no new drawing.

| Power | Sign | How long |
|---|---|---|
| `ember` | fire, as after „Żar” | while the burning lasts |
| `frost` | ice, as after „Szron” | while the effect lasts |
| `flame` | fire, the closest one | to the end of the turn of the blow |

- With `frost` where the character acts first, the power takes the creature's turn of the same turn. The creature stands, is hit, the ice shows, and only when the blow is over does it show the loss.
- **No sign of a spell means what `flame` does** (a weaker next bite). Fire was chosen because the stars and the ice both say that a turn is lost.
- Code: `POWER_SIGNS` in `src/browser/sim/data/fight-effects.ts`; `scene-turn-looks.ts`, `scene-fight-plan.ts`, `scene-fight-frame.ts`.
- Entries: D-833 and D-831, each with a relation to D-791; the sentence on signs in `guidelines/styleguide-browser-view.md`; two lines in both copies of the skill `loop2-scene-art`.

Points 2–4 were let through and are untouched.

## Files changed (added / removed)

| File | Lines |
|---|---|
| `.agents/skills/loop2-scene-art/SKILL.md` | +2 / -0 |
| `.claude/skills/loop2-scene-art/SKILL.md` | +2 / -0 |
| `foundations/decisions.md` | +15 / -13 |
| `guidelines/styleguide-browser-view.md` | +1 / -1 |
| `src/browser/sim/data/fight-effects.ts` | +14 / -0 |
| `src/browser/view/scene-fight-frame.ts` | +28 / -16 |
| `src/browser/view/scene-fight-plan.ts` | +13 / -6 |
| `src/browser/view/scene-movement.ts` | +14 / -10 |
| `src/browser/view/scene-timeline.ts` | +15 / -10 |
| `src/browser/view/scene-turn-looks.ts` | +33 / -2 |
| `tests/view/scene-fight-end.test.mjs` | +37 / -0 |
| `tests/view/scene-fight-frame.test.mjs` | +69 / -0 |
| `tests/view/scene-fight-plan-changes.test.mjs` | +20 / -0 |
| `tests/view/scene-turn-looks.test.mjs` | +70 / -0 |

## Tests written first

On the unchanged code: exit 1, 82 pass, 7 fail, each on an assertion:

- the power of a weapon that acts at a blow leaves the sign its spell leaves, for as long as its effect lasts
- „płomyk” shows the fire from its blow to the end of that turn alone, and takes away no fire that burns already
- a blow at which no power acted leaves no sign, and one at which a power acted looks different
- „szron” in a weapon takes the turn after its blow has landed: the wolf stands, is hit and only then loses the turn
- a blow at which a power of the weapon acts shows its sign and no picture of a spell and no flash
- a creature whose turn a blow takes begins to lose it once the blow is over, after a change of the pace too
- at the stop of a discovery the character by the lying wolf stands ready, whatever it does next

**An eighth test was added after the code and was never seen failing:** „żar” of a weapon that acts in the turn the fire of the spell ends. After the code the same four files gave exit 0, 89 pass.

## The walk

The built game (`npm run local`), one headless browser, renderer `ANGLE (NVIDIA GeForce RTX 3070 Ti, Direct3D11)`, a made-up account, the clock of the page held and stepped by 80–300 ms. Every state was prepared by a script and sent as a saved game; none was reached by playing. Computer: scene 672 px wide. Phone: 360x740.

| State | Computer | 360 px | Seen |
|---|---|---|---|
| Stop after gathering berry, moss, stick, fibre | all four | berry, moss | The mage stands upright facing the lying wolf, the prop wherever it is; after „Wznów” it turns to the prop and gathers |
| `ember`, creature first | yes | yes | No sign before the hit, fire from the hit on, also through the next threat and bite |
| `frost`, creature first | yes | yes | Ice from the hit; the bear loses the next turn; the ice goes after that turn |
| `frost`, character first | yes | yes | The bear stands, is hit, ice, then the loss; no loss before the blow |
| `flame`, creature first | yes | yes | Fire from the hit, gone when the turn ends, before the next bite |
| `flame`, character first | yes | no | Fire from the hit through the weakened bite, gone with the turn |

Later plain blows in the same fights left no sign and no flash. Console: 0 errors, 0 warnings on both sizes.

**What the owner may want to look at:** where the creature acts first, the fire of `flame` goes before the bite it weakens, so it is visible only for about a quarter of a second. It is the rule "to the end of that turn" as written in D-833.

Not seen: the frames in real time (the clock was held), a night scene, creatures other than the bear and the wolf, reduced motion. The contact sheets and the scripts are in `reports/correction-1-walk/`; they were looked at, not published.

## Checks

| Check | Exit | Result |
|---|---|---|
| `npm run typecheck` | 0 | |
| `npm run build` | 0 | built again by `npm run local` for the walk |
| `tests/view/*.test.mjs tests/sim/*.test.mjs` through `heavy.py`, concurrency 2 | 0 | 6474 pass, 0 fail, 0 skipped, 11 minutes |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 | 6 tests OK |
| `foundation_check.py` | 0 | |
| `check_instructions.py` | 0 | |
| prettier, eslint on the changed `.ts` and `.mjs` files | 0, 0 | |

- **An earlier start of the big run was stopped by me** in the middle, while the walk was prepared, and started again from the beginning. The row gives the whole run.
- Not run: the full gate and the balance measurement, as the handoff says. The change touches no rule of the simulation, only data of the view under `sim/data/`.
- Longer than 15 minutes: none.

## Check of my own work

The requirement most likely unmet was the order of cause and effect with `frost`. I looked at the frames 80 ms apart where the character acts first: raised arm with no ice, the hit with the ice, the loss after it, on both sizes. It holds.

## Choices

| Choice | Rejected | Cost |
|---|---|---|
| `flame` shows fire for its turn only | stars or ice (they say a turn is lost); no sign (the remark names it) | may be read as burning that takes health |
| The sign comes when the blow lands | at the start of the step, as for spells | a power and a spell differ by 150 ms |
| Readiness is one still picture | the moving readiness | nothing but the effect moves at a stop |
| Readiness at every discovery beside a beaten creature | only where the next action is a gathering | the rule covers more than the remark asked; a completion is unchanged |

The remarks come from the day's advisor and are not confirmed by the human. D-316 and D-833 say so.

## Other places that state what changed

Found and changed: D-316, D-831, D-833, the styleguide, both copies of `loop2-scene-art`. No other place was found that denies it.

## Reaches beyond the dispatch

Read: `src/browser/sim/enchanting.ts`, `combat.ts`, `program.ts` in part, D-322, D-600, D-710, D-720, D-791, the walk scripts of executor 28. Changed beyond the points: `scene-movement.ts` (the shared function) and the skill `loop2-scene-art`.

## Defects left uncorrected

None known beyond points 2–4 of the remarks.

## Unread material

- `guidelines/testing.md`: in part.
- `guidelines/styleguide-browser-view.md`: the section on the screen of a map run and a part of the roles.
- `coding-browser-module.md`: in part.
- `plan.md`, `spec.md`, the examples of the decision method: not read. `cycle.md`: not read, as told.

## Searches not found or unclear

A state where the discovery stop catches a gathering of herbs was prepared at first, but the map `forestDeep` holds no herb, so it was dropped. The first states of the stop had unrevealed tiles, where nothing can be gathered; they were made again and the first pictures are not counted.

## Working copies

`.runs/correction-1/` and `.playwright-cli/` removed. The console records stay in `.runs/checks/walka-correction-1-console.txt` and `walka-correction-1-console-phone.txt`.
