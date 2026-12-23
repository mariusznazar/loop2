PASS 2e28d77b11ab5bb983fd57f613d830bc9fc15d1a

Review of the fix of the findings of the whole-change review, range a433af13..2e28d77b (4546f763, 1f25bac0, a9c72915, 2e28d77b). The worktree's HEAD is 634d0a95, a later merge of main outside the range, as the dispatch says; all behaviour checks ran on 2e28d77b itself in a working copy of its own.

# Findings

## Critical

None.

## Important

None.

## Minor

1. **Two *Verification* fields keep pairs whose lead sentence does not name them** (rest of finding 8). `foundations/decisions.md`, D-455: the sentence names only „Wyrzuć — {rzecz}” with its thing in a pocket, while its pairs also hold „Skrzesaj — Patyk” with a stick in the main hand alone. D-467: the sentence names the width of the badges and the lines of the wear in the phone layout, while its pairs also hold the line of „Czapka z włókna” on Postać and the wear of a flint in the badge of the backpack. The pairs themselves are right and no test holds them, so nothing is lost; a reader only cannot tell from the sentence what they stand for. The return step can name them there.
2. **`slopeBandages` and `slopeStoneCarrier` stay one program under two identifiers** (finding 7, `tests/sim/reference-programs.mjs:1245,1296`). It remains by a sound reason, see below.

# The findings of the findings file

| Finding | Result | Evidence |
|---|---|---|
| I1 | **fixed** | The probe `reports/review-whole-probe-base-values.mjs` on 2e28d77b prints „Naostrz oddaje 10 użyć” for the hatchet and „Załataj oddaje 120 min” for all five pieces of clothing, after the wear and before the making, as „Napraw” stands for the club. Labels and numbers come from the data. Taking either part out fails `knowledge-facts.test.mjs`. D-416 names both in its `tests:` clause. |
| I2 | **fixed** | `data/maps.ts:711-713` speaks of the mage and says that the craftsman lights with „Skrzesaj”; true, since `deadZone.suppresses` holds spell trees only. The comment at `reference-programs.mjs:916` says the same of the mage. |
| 1 | fixed | Both comments say "another archetype of the data, met or not", which is what the code reads. |
| 2 | fixed | The header names both actions with no history. |
| 3 | fixed | The union is split; the members and their types are the same. |
| 4 | fixed | `lightable` names both lightings. `genitive` stays optional in the type, and a new case in `data.test.mjs` requires it of every tool of the backpack; it fails when the word is taken out. |
| 5 | fixed | Row `balance/craftwork.mjs`. |
| 6 | fixed | The comment names „Naprawa” of „Wytwarzanie broni”. |
| 7 | **remains**, Minor | The author's reason is kept: a merge changes the set of reference programs while a measurement that uses it runs, and the only cost of leaving it is one repeated run per map. The merge belongs to a later change of the reference programs. |
| 8 | fixed for this change's clauses, but for Minor 1 | Each pair the fix took out was compared with a test: the ones of D-72, D-199, D-289, D-290, D-310, D-318, D-340, D-363, D-380, D-451, D-467, D-469, D-472, D-479, D-560, D-561, D-562 and D-563 have one. No binding part was left with neither a test nor a pair. The pairs kept on purpose are rightly kept. Older clauses of other changes are outside the task. |
| 9 | fixed | The D-96 citations that remain in `carried-save.ts:100,120` and `carried-trees.ts:27` speak of the notice, which D-96 holds. Leaving `carried-notice.test.mjs:133` is right: that sentence is the one of the kept program. |
| 10 | fixed | The comments are true now. The remark that `rowOfKind` needs no exception is **withdrawn**: D-469 now lists in its *Verification* a piece "drawn with no verb and target", and a test holds it, so the exception is a held behaviour and no leftover. |
| 11 | fixed | A tree identifier with no former name is named as a lost discovery; a removed skill's tree stays silent. The lookup reads own keys only, so a crafted identifier such as `constructor` is named too and reaches no state. The old condition put back fails the new case. |
| 12 | fixed | Practice at the character and at its loop is named once (fails without the set); the test's name states the loss; the version 26 case compares the rules of both programs; the comment over `NOW` holds. |
| 13 | fixed | The case of an attack fails both when the attack takes a stick and when it wears the flint; the stick is picked by its identifier. |
| 14 | fixed | Cap and leggings are covered; the place fixed to the torso fails the case. |
| 15 | fixed | Four refusals; the range check taken out fails the test. |
| 16 | fixed | Row order. |

The fix diff brings no new defect. Product behaviour changes in two places alone, `view/knowledge-facts.ts` and `sim/carried-save.ts`. No branch or value was made for a test. No invariant test changed. No other place in `src`, `tests`, `guidelines`, the skills or the foundation still states what the fix altered.

# Declined to judge

- `guidelines/coding-balance-instrument.md` is not formatted as Prettier gives it: true at a433af13 already, before the fix.
- The commits of the merge 634d0a95 (scene pictures of another task): outside the range.

# Checks

On 2e28d77b, in the working copy:

- `npm run build` — exit 0 (a first run failed only because the working copy had no `node_modules` yet).
- `node --test --test-concurrency=3 tests/<file>.test.mjs`, one file at a time, each exit 0: view/knowledge-facts, archetype-picks, carried-notice, scene-picture, rule-picks, all nine `knowledge*`, chest-lines, chest-pieces; sim/flint, mending, data, content-identifiers, carried-save, carried-versions, saved-game-pieces, pieces, tiers, skills, rules.
- Nine mutations by hand in the built files, each caught by the test meant for it: the condition of finding 11, the set of finding 12, the place of the clothing, the range of `flintRandom`, the word `genitive`, each of the two new parts of the card, and an attack that takes the stick or wears the flint.
- The base-values probe — exit 0.
- `npx eslint` on the changed `.ts` and `.mjs` — exit 0. `npx prettier --check` — exit 1, for the one guideline file under Declined to judge alone; every changed code file passes.
- `node tests/quality/eslint-size-rules.mjs` — 0 over a threshold. `git diff --check` — exit 0.

In the task's worktree at 634d0a95: `foundation_check.py` — exit 0, 0 errors; `check_instructions.py` — 0 errors, 0 warnings.

Not run, by the dispatch: a browser, the full test set, a balance run, StrykerJS. The look of the longer line on a card in a real browser is therefore unchecked. No check ran longer than 15 minutes.

# Reaches beyond the dispatch

- `foundations/decisions.md`: D-416, D-469, D-472, D-560, D-561, D-562, D-563, whole, and the *Verification* of the other changed entries, to compare the removed pairs with the tests.
- `sim/former-names-lookup.ts`, for what an unknown identifier answers (finding 11).

# Working copies

`.runs/review-fix-whole/wt`, a detached worktree of 2e28d77b with a junction to `node_modules`; the junction, the worktree and its directory are removed.

# Unread material

`guidelines/coding.md`, `testing.md` and `styleguide-browser-view.md` were not read again whole in this review; they were read for the review of the whole change.

# Searches not found or unclear

None.
