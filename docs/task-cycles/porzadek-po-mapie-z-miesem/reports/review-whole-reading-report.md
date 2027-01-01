PASS 61ae411d1857feacffcb10c179ddfa8af4af70a7

Supplement to the review of the whole change: D-144, D-377, D-450 and D-1070, which that review read only in the index, now read whole in `foundations/decisions.md` and compared with the code on the head above. Nothing in them changes a finding, and none is added.

**New findings:** none

**What each entry says, against the code**

- **D-144** — „gulasz” adds 4 damage to „Uderz” alone; „Rzuć”, „Kopnij”, „Kontra” and the spells deal what they deal without it. `src/browser/sim/combat.ts` adds the dish's damage by the kind of the action, and the data name `strike` alone; „Kontra” (`counterDamage`) and the spells do not ask the dish. The entry derives from D-443; the corrected exception of D-443 concerns „Nakarm” alone and does not touch it.
- **D-377** — „Grzyby z jagodami” brings nature energy back by 1 in place of 0.5, from the same 60 satiety. `regainedNatureEnergy` in `src/browser/sim/body.ts` does this, the threshold unchanged by the dish.
- **D-450** — the explanations of satiety and temperature name the dish, its minutes left and by how much it slows; nothing of the brew where the map does not cool or the clothing and the warm meal reach the cap without it; the brew stands before the warm meal. `dishSentence` and `bodyExplanation` in `src/browser/view/body-row.ts` do this after the move to `byDishEffect`.
- **D-1070** — a new kind of action or program condition without its entry does not compile, the list of places stands once, and an answer the data hold is read there. It covers actions and conditions, not kinds of dish effect. The paragraph on `byDishEffect` added to `guidelines/coding-simulation-module.md` names two examples and is no second list of those places.

**Earlier findings on this head**

- Important, D-443 contradicted the code: fixed in `74796e9ef`.
- Minor, no test that other food feeds them: fixed in `296e70fbe`.
- Minor, unwrapped comments, and Minor, the comment over `itemTargets`: fixed in `ee5708479`.

**Commits after the fix review (`296e70fbe..61ae411d1`)** — diff read whole: D-1331 narrowed to what stays unchecked, the guideline paragraph, and test cases for the warning in `tests/sim/fed.test.mjs` and `tests/view/send-lines.test.mjs`. No file under `src/` changed. No finding.

**Checks:** reading only. No test, foundation check, instruction check, formatter or linter was run by me on this head; the last runs of mine were on `296e70fbe`, so the new test cases are read and not seen to pass.

**Unread material:** none

**Searches not found or unclear:** none
