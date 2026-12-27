PASS 39a9d0da39f17ce2e0bfb764dc38fba2f429d3c6

# Review of the fix of slice 17's findings (811d82d9..39a9d0da)

0 blocking findings remain, no new finding.

## Findings of the findings file (`reports/review-slice-17-report.md`)

| Finding | State | Evidence |
|---|---|---|
| I1: D-720 and „Naostrz” | fixed | D-720 reads "only at „Opatrz” and „Naostrz” does it differ with the item" (`foundations/decisions.md:14719`); the `decision:` line at `tests/view/doing-movements.test.mjs:91` quotes it. The part is held: that test's list `['tend','sharpen']` of actions with target rows, and the „Naostrz” test of the pickaxe and the hatchet |
| I2: D-711 and the pickaxe's picture | fixed | D-711 names the pickaxe with the weapons on both sides (`foundations/decisions.md:14694`); both `decision:` lines of `tests/view/scene-pictures.test.mjs` quote it, and the test's name and header comment follow. The part is held: with plays of sheets alone the set equals `COMMON`, which holds `held-pickaxe.png`, and the layers' frames |
| M1 (Minor): the stand-in drawing and its blow | remains | not fixed, as dispatched; blocks nothing. The request should show the stand-in and say that it departs from the proposal |
| M2 (Minor): comments of `scene-pictures.ts` | fixed | the comments of `WEAPON_PICTURES` and of `picturesOfScene` name the pickaxe |

## The fix diff

- Only the two decisions, two comments, three `decision:` lines, one test name and a test's header comment change; no behaviour and no assertion changes.
- D-720's *Rejected* gains that what was weighed for this is unknown, which claims no reason the source does not give.
- Invariants: `scene-picture-coverage` derives from D-720 and states nothing the new sentence alters; none derives from D-711 by the same search.
- No other place of the tracked files states either rule in its old form (`git grep` for the distinctive words of both sentences). `WEAPON_PICTURES` and `WEAPON_THINGS` keep their names; their comments say that the pickaxe is among them.
- Both changed binding sentences are for the human to accept at the merge, as the fix report says.

## Declined to judge

- none

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `npx eslint` and `npx prettier --check` on the three changed code files | 0; 0 |
| `heavy.py --free 10 -- npm run build` (15 GB free before) | 0 |
| `heavy.py --free 10 -- node --test --test-concurrency=2 tests/view/scene-pictures.test.mjs tests/view/doing-movements.test.mjs` | 23 pass, 0 fail |
| The wide view run, the full gate, the browser | not run: the fix changes no behaviour |

No check took more than 15 minutes.

## Reaches beyond the dispatch

- `the-way-record-decision`, its skill and the steps of drafting and writing in `.the-way/elements/decisions/skill/SKILL.md` (lines 20-75): whether an accepted entry may be edited in place and what follows from a changed binding sentence.
- `foundations/invariants.md`: the invariant that derives from D-720.
- D-552: the decision D-711's sentence points at.

## Working copies

- none

## Unread material

- none of the findings file and the fix section.

## Searches not found or unclear

- none
