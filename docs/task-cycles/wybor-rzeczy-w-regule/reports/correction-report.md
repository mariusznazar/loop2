# Report of correction 1 — wybor-rzeczy-w-regule

**Status:** done

## The remark and how it was made

The remark: fix in this request, in a commit of its own, the crash of the screen at a condition „Zapas” on a thing that is on no map followed by the action „Idź”; first a test that reproduces it; the rule is to behave like any other whose target is not on the map, with no stop of the game; check the other actions with a target at the same place in the code; stop if it is a change of the game's rules.

- **Cause, verified:** `actionOn` in `src/browser/view/action-suggestion.ts` passed the condition's thing to `targetableResources`, which narrows nothing for a kind whose data name no resource targets. So „Idź” and „Wyczuj” were written with `spear` as their resource, and the program check refused it: `program: resource spear is not a resource of the map`, seen as the page's error in both kinds of the test.
- **Fix:** `actionOn` gives no action on the map for a thing that lies on no map. The click then does what it does where the thing may not be taken: the action starts from the first of its targets.
- **The other actions at the same place:** of the actions that take a resource, „Idź” and „Wyczuj” narrow nothing and had the fault. „Zbierz”, „Obchód”, „Odłup”, „Rozłup” and „Przywołaj” narrow their targets by the data and were never given such a thing. The actions with an item target ask `itemTargets`.
- **Not a change of the game's rules:** D-289 already says that a thing that lies on no map is no target of „Idź”, „Zbierz”, „Obchód”, „Tu leży” or „Wyczuj”; D-306 gives the start from the condition's thing only „where it may take it”; D-988 is untouched, since no condition of the data writes „Idź” or „Wyczuj” on a thing of the backpack.

## Commit

- `06a77e818` fix: start no action on the map from a thing that lies on no map
  - `src/browser/view/action-suggestion.ts` +4 -2, `tests/view/action-suggestion.test.mjs` +22 -0

## Checks

| Command | Exit | Result |
|---|---|---|
| `node --test ... tests/view/action-suggestion.test.mjs` before the fix | 1 | the new case fails on both screens: expected `walkTo stick`, got `gather stick` (the refused program changed nothing) |
| the same with „Wyczuj” first in the case, before the fix | 1 | expected `sense stick`, got `gather stick`; the page's error is the one above |
| `npm run typecheck`, `npm run build` | 0, 0 | |
| `node --test --test-concurrency=2` of action-suggestion, program-editor, branch-picks, archetype-picks, thing-pick, rule-pick-view | 0 | 123 of 123 |
| `npx eslint`, `npx prettier --check` | 0, 0 | |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 over |
| `foundation_check.py` | 0 | 0 errors |

Failing runs on the way: a first red run of the „Wyczuj” case failed for a fault of the test, not of the product (the cell reads its name with its price, so it was not found); the name was corrected and the run repeated.

Not run: `npm test`, `tests/quality`, `tests/browser/`, the invariant tests.

## Own-work check

The requirement most likely unmet: „like any other rule whose target is not on the map” also for a resource that lies on another map. In the walk, „Zapas” of „Kamień” on Las, whose map holds no stone, then „Idź”, gives „idź — Patyk”, the same as the spear; outside a map run it gives „idź — Kamień”, as before.

## Walk

The change alters what a user sees. Where: Windows 11, `npm run local` at https://127.0.0.1:54138, Playwright CLI with its headless Chromium, a composed state with everything known, one character (mage). Computer layout at the default window, phone layout at 360 x 740.

| Case | Screen | Verdict |
|---|---|---|
| „Zapas” of „Włócznia”, then „Idź” | Programy | „idź — Patyk”, no stop of the game |
| „Zapas” of „Włócznia”, then „Wyczuj” | Programy | „wyczuj — Patyk” |
| „Zapas” of „Włócznia”, „Sznur” (on no map), then „Idź” | map run on Las | „idź — Patyk” |
| „Zapas” of „Włócznia”, then „Wyczuj” | map run on Las | „wyczuj — Patyk” |
| „Zapas” of „Kamień” (on a map, not on Las), then „Idź” | map run | „idź — Patyk” |
| „Zapas” of „Jagoda”, then „Idź” (regression) | both | „idź — Jagoda” |
| The run goes on after these rules | map run | „Minuta 0 (pauza)” became „Minuta 3” after „Wznów” |
| „Zapas” of „Włócznia”, then „Idź” | map run, phone | „idź — Patyk” |
| Side observation | | nothing |

Page errors and console errors over the whole walk: none.

**What I did not check:** a real phone, Firefox, Safari; „Wyczuj” in the phone layout; a camp program, which holds neither „Idź” nor „Wyczuj”. The failing attempts of the walk script on the way were its own (the tutorial's windows covered buttons).

Errors outside the task's scope: none found.

## Reaches beyond the dispatch

`src/browser/sim/program-check.ts` (`allowedResources`, used by the fix), `tests/view/wired-program-panel.mjs` (the helper of the test), `condition-edits.ts` `withConditionKind` (read to see that a change of the condition's kind carries no thing over to a resource).

## Working copies

`.runs/author/` (scripts, logs) and `.playwright-cli/` (browser files): removed. A probe test `tests/view/zz-probe.test.mjs` was made and removed several times. Three more stood directly in `.runs/` (`c.py`, `c-red.log`) and `.runs/author/`; all removed. Kept until the end of the cycle, as `loop2-play` gives: `.runs/checks/wybor-correction-console.txt`. The local start is stopped and the browser closed.

## Other places that state what changed

Searched for the comment and the calls of `targetableResources` and for „no resource of a map”: the comment in `action-suggestion.ts` was the one place, changed. D-289, D-306, D-988 and D-989 stay true.

No code taken over.

## Defects left uncorrected

none

## Unread material

none. `walkthrough.md` and the remarks were read whole; `SKILL.md` of the method was read whole at the fix step.

## Searches not found or unclear

none
