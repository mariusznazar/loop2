# Report — executor of slice 14

## Status

done with concerns: 19 tests of four view test files fail, the same 19 on the slice's base (see "Failing tests").

## Commit and files

Commit `dc954132` "feat: :sparkles: sharpen the pickaxe and let a whetstone stand in for a stone" (not pushed).

| File | + | - |
|---|---|---|
| src/browser/sim/data/actions.ts | 4 | 3 |
| src/browser/sim/data/branches-of-making.ts | 2 | 1 |
| src/browser/sim/data/items.ts | 15 | 1 |
| src/browser/sim/data/skills.ts (outside Change) | 1 | 0 |
| src/browser/sim/landing.ts | 22 | 19 |
| src/browser/sim/mending.ts | 102 | 34 |
| stryker.config.json | 1 | 0 |
| tests/sim/catalog-loot-weapons.test.mjs (outside Change) | 1 | 0 |
| tests/sim/data.test.mjs | 16 | 0 |
| tests/sim/mending.test.mjs | 87 | 11 |
| tests/sim/whetstone.test.mjs (new, in tap.testFiles) | 134 | 0 |
| tests/view/character-skills.test.mjs (outside Change) | 1 | 1 |
| tests/view/rule-picks.test.mjs (outside Change) | 7 | 6 |

## Checks

- First failing run, before the code: `npm test -- tests/sim/whetstone.test.mjs`, exit 1, 6 of 6 failing with `Cannot destructure property 'uses' of 'ITEMS[item].sharpen'`, since the pickaxe carried no mark yet. So that run stopped on missing data and not on the order stone/whetstone.
- The order was therefore broken on purpose after the code (whetstone taken first): same command, exit 1, 2 of 6 failing ("with a stone and a whetstone in the backpack the stone goes..." and "a sharpening that leaves uses on the whetstone, or takes a stone, breaks nothing"). Code restored; passes.
- `npm test -- tests/sim/mending.test.mjs`: exit 0 (28 pass). `tests/sim/data.test.mjs`: exit 0 (81 pass). `tests/sim/catalog-loot-weapons.test.mjs`: exit 0. `tests/sim/whetstone.test.mjs`: exit 0 (6 pass).
- After Prettier and the last test edits: `node --test --test-concurrency=2` on rule-picks, character-skills, whetstone, mending and data (through heavy.py): exit 1, 151 of 152 pass; the one failure is `rule-picks.test.mjs:102`, which fails on the base.
- Batch of 68 files of tests/sim, tests/view and tests/balance picked by the words of the change (heavy.py): exit 1, 1346 of 1366 pass, 20 fail: the 19 below and one of this slice (`rule-picks.test.mjs:381`), since repaired.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors (on the final commit).
- `npx eslint` and `npx prettier --check` on the changed files: exit 0. `node tests/quality/eslint-size-rules.mjs`: exit 0, nothing over a threshold.
- Not run: the full suite (the cycle's), tests/quality, the invariants, mutation testing (the reviewer's).

## Failing tests (result on the base 0d5a8adf)

All fail on the base too, so none is a failing check of this slice; not repaired:

- tests/view/icons.test.mjs:366, 379, 408, 435, 445, 460, 475, 499, 523, 543, 655, 676, 995 (the section of credits)
- tests/view/program-editor.test.mjs:842, 1143, 1386
- tests/view/rule-pick-view.test.mjs:411, 481
- tests/view/rule-picks.test.mjs:102

I did not look for the cause, and I do not know which slice of the plan is meant to repair them; the orchestrator should check that one does.

## Changed tests

- `rule-picks.test.mjs`: the flag `hatchetKnown` became `sharpenedKnown` and hides the hatchet and the pickaxe. Cause in the requirement: the pickaxe is now a target of „Naostrz”, so hiding the hatchet alone no longer leaves the action with no known target.
- `character-skills.test.mjs`, `mending.test.mjs`: the new sentences of the branch and of the action, and the pickaxe among the marked items (task, To do, item 3).
- `catalog-loot-weapons.test.mjs`, `data.test.mjs`: the pair sharpen/pickaxe that grows the tree (D-561).

## Own-work check

Requirement most likely missed: the break of a whetstone at its last use writes the event of a broken piece, which the old `brokenTool` could not see (it asked only for the tool that serves the action). Check: two cases of `whetstone.test.mjs` that run the minute in which the sharpening ends; the event names the whetstone, and none is written when a stone is used or uses remain. Both pass.

## Walk

Alters behaviour a user sees. Checked on Windows 11, headless Chromium through Playwright CLI 0.1.22, local start `https://127.0.0.1:64696`, account at example.test, map Zbocze, states composed with the simulation's functions (rule „Naostrz — Kilof”). Computer layout 1280x720 and phone 360x740 with touch.

| Case | By what | Computer | Phone |
|---|---|---|---|
| no stone: „brakuje 1 × kamień”, no whetstone named | rule row | pass | pass |
| empty hand: „w ręku: nic” | rule row | pass | pass |
| club in hand: „w ręku: tłuk” | rule row | pass | pass |
| pickaxe worn by 10: „za małe zużycie: 10 z 20 użyć” | rule row | pass | pass |
| pickaxe worn by 25, one stone: sharpened after 10 minutes | map run | pass: 5/30 to 25/30, stone gone, practice of „Wytwarzanie narzędzi” +1 | pass: the rule then reads „za małe zużycie: 5 z 20 użyć” |
| pick of the action: description, target „Kilof (1 kamień)” | rule editor | pass | pass |
| the action's page in Wiedza: description | Wiedza | pass | not checked |
| the branch „Ostrzenie”: description | Postać, Umiejętności | pass | pass |
| phone measure (no side scroll, no text over frame, touch areas) | phone-measure.js | — | pass on the rule list, the open pick and the branch |
| side observation | — | one console error at the first load of the login page, before sign-in; not read (guess: the refused account request) | — |

Not checked: the sharpening with a whetstone (task, To do, item 5) — left to slice 20; the toporek in the browser („w kieszeni: nic”, unchanged, held by tests); the item facts of the pickaxe in Wiedza („Naostrz oddaje 20 użyć”).

Screenshots (pushed to the screenshots repository, commit 229301ef):

![The pick of actions with the description of „Naostrz”, computer layout](https://github.com/mariusznazar/screenshots/blob/229301ef7b60b8523f5f4fd36221b533d6b33fb1/loop2/wydobycie-rzemieslnika/naostrz-pick-1280.png?raw=true)

![The branch „Ostrzenie” on the screen Postać, phone layout](https://github.com/mariusznazar/screenshots/blob/229301ef7b60b8523f5f4fd36221b533d6b33fb1/loop2/wydobycie-rzemieslnika/ostrzenie-branch-360.png?raw=true)

## Choices

- Mark of the whetstone: `standsInFor: "stone"` on the item's row. Rejected: a bare `true`, which would let the whetstone stand in for whatever a later sharpening uses up. Cost if wrong: one field of data and its two readers.
- Place of the target: read from the item's `fits` (pocket or main hand), no new field of `sharpen`.
- Sentences: action „Ostrzy toporek w kieszeni pasa albo kilof w ręce, kamieniem lub osełką, oddając część zużycia.”; branch „Kamień lub użycie osełki cofa 10 użyć zużycia toporka i 20 kilofa.” The wording is mine; the task asks only that both name both tools and the whetstone. A new test of data.test.mjs holds the two numbers and the names.
- `backpackPieceUsed` (one use from a piece of the backpack) stands in `mending.ts`, and `landing.ts` takes it from there. Its natural home is `wear.ts`, which is outside Change. Rejected: a second copy.

## Adaptation of the plan

- `data/skills.ts` added: `grownBy` of „Wytwarzanie narzędzi” lists the pairs one by one, so without `sharpen`/`pickaxe` the sharpening of the pickaxe would give no practice (D-561 says it grows the tree).

## Other places that state what changed

Searched: `sharpen|Naostrz|Ostrzenie|whetstone|osełk` over src, tests, balance, scripts, README, foundations; „first pocket”, „Kamień cofa”, „toporek w kieszeni”.

Changed, in Change: the comment of the action in actions.ts, the comments of mending.ts and landing.ts. Changed outside Change: character-skills.test.mjs (the branch's sentence).

Named only:
- src/browser/sim/types.ts:115 — „sharpens the tool of the first pocket that holds it”; it may be the pickaxe of the main hand now.
- src/browser/sim/run.ts:108 — the comment of the event of a broken piece does not list the whetstone.
- foundations/decisions.md:15732 (D-561), 15815 (D-955), 10097 (D-380), 15253 (D-451) — *Verification* says no test checks the sharpening of the pickaxe, the whetstone in place of a stone, or the order of reasons of „Naostrz”; tests of this slice now check parts of these, with `decision:` lines.

Repeat of code: the reason „w ręku: nic / {rzecz}”. Merged `repairRefusal` and `sharpenRefusal` into `handRefusal` of mending.ts; the same lines stand in `extractionRefusal`, src/browser/sim/extraction.ts (outside Change), named only.

## Beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md` (the method sends there), the testing and coding guidelines whole.
- extraction.ts, pieces.ts, landing.ts, character.ts, data/skills.ts, tests/browser/known-game.mjs, loop2-play section "Show a screenshot to the human" — to find the break event, the hand refusal, the tree's pairs and how to compose states.

## Working copies

- `.runs/executor-14/`: a worktree of the base (`base/`, no node_modules of its own, built with the parent's tsc), the script and documents of the walk, the clone of the screenshots repository. Removed, worktree pruned.
- Logs and two edit scripts directly under `.runs/` and my screenshots and send script in `.playwright-cli/`: removed. The console and page files that Playwright CLI writes itself and the database of the local start stay where the tools put them. The local game is stopped.

## Unread material

The foundation entries D-457, D-469 (rows 18 and 19 of the plan): read in part — D-469 first lines, D-457 first lines. The ranges `tests/sim/data.test.mjs:765-810` and `1957-1991` moved; read the tests found at those places and searched by name. `foundations/decisions.md` D-562, D-380, D-451, D-561 read whole.

## Searches not found or unclear

- `scripts/build.mjs` looks for `tsc` under its own root's `node_modules`, so a base copy without its own install cannot be built with it; `tsc -p` of the parent worked.

## Addendum — places handed over by the orchestrator

Commit `333fe571`. No later slice holds these, so the orchestrator gave them to this slice; they are changed outside Change.

- src/browser/sim/types.ts, the comment of the action „sharpen”: names the place the item fits, not the first pocket.
- src/browser/sim/run.ts, the comment of the event of a broken piece: lists the whetstone (D-955).
- src/browser/sim/extraction.ts: `extractionRefusal` takes `handRefusal` from mending.ts, now exported; mending.ts does not import extraction.ts, so no cycle. This merges the repeat named above.

Checks: `npm test -- tests/sim/extraction.test.mjs` exit 0 (21 pass), mending exit 0 (28), whetstone exit 0 (6); `npx prettier --check` and `npx eslint` on the four files exit 0; `node tests/quality/eslint-size-rules.mjs` exit 0, nothing over a threshold; foundation check 0 errors.

The *Verification* lines of D-561, D-955, D-380 and D-451 stay as named above. Working copy `.runs/executor-14/` (an edit script and test logs) made again for this and removed.
