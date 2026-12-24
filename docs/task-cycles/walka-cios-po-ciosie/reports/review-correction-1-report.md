PASS 1b0a66fca23e4cb3041d302b4438aab6a7c4dc54

# Review of correction 1 and of the merge before it

Range `5c397562..1b0a66fc`: the merge 4a807f95 and the correction 1b0a66fc. No blocking finding, 2 Minor, 0 out of scope.

## The remarks

| Point | Made | Evidence |
|---|---|---|
| 1. At a discovery after a fight at a gathering the character faces the beaten creature and stands ready | yes | `characterThing` in `src/browser/view/scene-timeline.ts`; the new test in `scene-fight-end.test.mjs` fails when the readiness is taken out and when it moves at the stop; the author's contact sheet `correction-1-walk/s-disc.png` shows it at the berry, moss, stick and fibre, and the gathering taken up after „Wznów” |
| 5. The power of an enchanted weapon shows on the creature by the sign known from the spell, in the turn it acted, with no new drawing and no flash at a plain blow | yes | 144 real fights (below): the sign of `ember`, `frost` and `flame` comes inside the blow at which the power acted, stays to the end of that turn, and no spell picture or flash stands at the blow |
| 2, 3, 4 | let through | untouched by the diff |

`flame` has no sign of a spell with its meaning. The fire is the author's approximation, said openly in D-833 and in the report; where the creature acts first it goes before the bite it weakens. The remark asks for the turn in which the power acted, and by D-791 that is the turn of the blow, so this is no finding. The human may want to look at it.

## The merge

The two sides hold together.

- D-720, `scene-picture-coverage` and the styleguide keep both sides: the exception of the four „Zaklnij” and the sentences on the actions of a fight. Nothing of either side was lost in the three resolved conflicts; the words main still had on the sign over a creature and on the cloud of the scuffle, which this branch had removed, did not come back.
- The one gap the merge left, the powers of D-791 not shown against D-833, is closed by the correction.
- The coverage tests of both sides pass on the joined data, and so do the balance and browser tests main changed, which the author had left unrun.

## Findings

### Critical, Important

None.

### Minor

1. **A comment says something untrue of „Płomyk”.** `src/browser/sim/data/fight-effects.ts`, the comment of `POWER_SIGNS`: "„Płomyk” leaves none over turns and has no spell". Płomyk is a spell: `src/browser/sim/data/actions.ts:228` ("„Zapal — ognisko” and „Zapal” with a thing as its target are the spell Płomyk"), D-379 counts its tree among the spell trees, and D-791 speaks of "the power of a spell … „płomyk”". What is meant is that it has no spell of a fight, so no sign. A reader of the data may take the wrong fact on. D-833 says it rightly ("whose weakening no sign of a spell means").
2. **No test holds that the readiness is for a discovery alone.** D-316 gives it "at a discovery". With the condition `drawing.moment?.kind === "discovery"` replaced by `true`, so that the character stands ready beside the creature at a completion too, every `tests/view/scene-*.test.mjs` passes. The code is right today; a later change could widen it unseen.

## The return step for what the correction altered

- D-316, D-831 and D-833 say what the code does; the new sentences on the still picture at a discovery, on the loss after the blow and on the sign from the moment the blow lands were each compared with the code and with a mutation. D-316 and D-833 say that the choices are not yet confirmed by the human.
- D-322 (nothing but the effect moves at a stop) and D-317 stay true: the readiness is one still picture. D-364 speaks of the time of the action and is narrowed by D-316 for the stop as before.
- The styleguide sentence and both copies of `loop2-scene-art` (identical) agree with the code.
- I repeated the search for other places that state it (words of readiness, of the next action, of a lying creature, of signs and `EFFECT_SIGNS`) in the foundation, the guidelines, the skills, `README.md` and the source: none left that denies it.
- No invariant test was changed by the correction.

## The author's own-work check and walk

The check, cause before effect with `frost` where the character acts first, fits the weakest place; the mutations below confirm the tests catch it. The walk's cases follow from the remarks, and what was not seen is named: real time, night, other creatures, reduced motion. I looked at three of its contact sheets (`s-disc`, `s-p-frost`, `s-f-flame`); they agree with the report.

## Declined to judge

- The fire of `flame` as a choice of picture: the remark leaves no better sign without a new drawing, and the entry records it for the human.
- The creature's flinch begins with the step and the sign 150 ms later, when the weapon is down: the flinch is as it was before this range.
- The readiness at every discovery beside a beaten creature, not only where a gathering follows: wider than the remark's words, one rule, written in D-316.

## Checks run

| Check | Result |
|---|---|
| `npm run build` in a copy of the head | exit 0 |
| `node --test` on `tests/view/scene-*`, `fight-effects`, `drawings-list`, `doing-movements`, `combat-line-powers`, `tests/sim/weapon-powers` | 800 pass, 0 fail |
| `node --test` on `action-coverage`, `fight-coverage`, `doing-movements`, `gathering-movements`, `scene-props` | 25 pass, 0 fail |
| `tests/balance/craftwork`, `tests/balance/progression-character` through `heavy.py` | 39 pass, 0 fail |
| `npm test -- tests/browser/screen-layout.test.mjs` through `heavy.py --free 6` | 0 fail |
| `npm test -- tests/quality/test_function_and_file_size.py` through `heavy.py` | OK |
| `foundation_check.py`, `check_instructions.py` | 0 errors; 0 errors, 0 warnings |
| prettier `--check` on the range, eslint on the correction | clean |

**Probe, 144 real fights** of `resolveCombat` run through `turnLooks`, `planFight` and `fightFrame`: wolf, bear, fox; either side first; the three powers; a club that lasts and one that breaks at the blow; no spell, „Żar”, „Szron” or „Zawierucha” before the blow; at 1×, 2× and 4×. Each effect in the record has its sign, each sign its cause, none flickers, none comes before or after its blow. Six lines the probe printed are the burning of the turn before, still standing in a last turn in which the character's blow beats the wolf before it acts: correct by D-833.

**Mutations** of the built code, against the four changed test files: ten of twelve were caught — the sign not kept while the effect lasts, the fire of `flame` not ending, no `power` on the step, the loss not waiting for the blow (two ways), the sign from the start of the swing, no readiness, a readiness that moves, `ember` not lasting, `frost` with another sign. Of the two left, dropping `lyingSide !== null` is caught by another scene test, and the other is Minor 2.

Not run: the full gate (forbidden), the whole of `tests/view` and `tests/sim` (the author's run of 6474 on the same head is a claim I did not repeat), `tests/browser` beyond the file main changed, the game played in a browser by me, and the `progression` measurement (the correction changes none of what calls for one).

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/enchanting.ts`, `combat.ts` (by search), `run-readouts.ts`, `scene-readings.ts`: when a power acts, and whether the turns are counted anew for each state.
- D-317, D-322, D-364, D-379, D-830, D-835 and `scene-picture-coverage`: whether the new sentences agree with them.
- `src/browser/sim/data/actions.ts:228`: whether Płomyk is a spell.

## Working copies

`.runs/review-correction-1/` (a copy of the head, a link to `node_modules`, two probes, a log) was removed.

## Unread material

- `task.md`: read to *Decisions in play*; the projected wordings after it only searched for D-316, D-831 and D-833.
- `guidelines/testing.md`: the first 28 KB of 194 KB. `guidelines/coding.md`: whole. `guidelines/styleguide-browser-view.md`: the changed rules and those found by search. `coding-browser-module.md`, `coding-content-data.md`: only what the merge changed.
- D-835 and D-140: in part.
- The merge's own code outside the scene (enchanting, saved game, body row, balance): it was reviewed in PR 259; I read the joined places and the start of the diff of the view.

## Searches not found or unclear

None.
