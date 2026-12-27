# Slice 9 — the player reads the new names

**Status:** done with concerns

Concerns: (1) one test outside the slice's *Change* and outside the announced list failed and was repaired; (2) other places still name conditions without their direction, or by old names (below).

## Files and commit

Commit `f7f3a73d` — feat: :sparkles: name the conditions by what they check and read their direction

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/conditions.ts` | 25 | 27 |
| `src/browser/view/rule-sentence.ts` | 46 | 31 |
| `src/browser/view/combat-line.ts` | 3 | 17 |
| `src/browser/view/status-row.ts` | 7 | 19 |
| `tests/view/condition-lines.test.mjs` | 88 | 10 |
| `tests/view/combat-line.test.mjs` | 11 | 4 |
| `tests/view/item-at-least-editor.test.mjs` (outside *Change*) | 2 | 2 |

The worktree is clean; nothing of the task's branch was pushed.

## Checks

- Test written first: `npm test -- tests/view/condition-lines.test.mjs` on the old code, 5 passed, 6 failed on their assertions (old labels, missing direction, `…` and unit in the band). The exit code of that run was not captured, since the output went through `tail`.
- Through the shared queue, after the change: `npm run typecheck` exit 0; `npm test -- tests/view/condition-lines.test.mjs` exit 0 (11/11); `npm test -- tests/view/combat-line.test.mjs` exit 0 (16/16); `npm test -- tests/sim/descriptions.test.mjs` exit 0 (2/2).
- `npm test -- tests/view/item-at-least-editor.test.mjs` after the repair: exit 0 (9/9).
- Affected tests: `node --test --test-concurrency=6` over 125 files of `tests/sim`, `tests/view` and `tests/balance` that quote an old name or import a changed or neighbouring module, through `heavy.py --free 10`: 2216 tests, 2168 passed, 48 failed, about 2.5 min.
- The 18 files that failed, run on the base `a7240d9f` in a working copy: 438 tests, 436 passed, 2 failed. The two that fail on the base are in `tests/sim/data.test.mjs`: „conditions carry labels and the value range of hereBelow” and „health conditions use the approved thresholds and are revealed by an attack”.
- Failures after the change, by file (all pass on the base but the two above), each announced by the *Goal*:
  - Slice 11: `sim/carried-programs` 1
  - Slice 15: `sim/condition-tree` 2, `sim/joined-program` 1, `sim/rule-signs` 1, `sim/suppression-reasons` 2
  - Slice 16: `view/condition-window` 10, `view/chronicle` 3, `view/discovery-band` 7
  - Slice 17: `view/program-editor` 2, `view/rule-editor` 2, `view/gear-editor` 2 (`view/gear-rule-panel`, also announced, did not fail)
  - Slice 18: `view/rule-pick-view` 4, `view/rule-panel-descriptions` 1, `view/tutorial-bracket` 1, `view/archetype-band` 1, `view/status-row` 4
  - Slice 21: `sim/data` 3 (two of them fail on the base)
- **Not announced:** `tests/view/item-at-least-editor.test.mjs`, „„Mam co najmniej” stands in the pick right after „Zapas poniżej””, 1 failure. It passes on the base (it expects the old label „Zapas poniżej”, which the task renames to „Zapas”). I changed the expected label and the test's name; the cause lies in the requirement. The plan's list of tests left failing lacks this file.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 68 errors, the same set on the base (compared with line numbers removed). They are quotations in tests that no longer stand in the reworded decisions. This slice adds none.
- Not run: the full suite and `tests/quality` (CI's on the request, by the handoff).

## Own-work check

Requirement most likely unmet: every sentence that names a condition reads name, direction, number and target. Check: a table of all the kinds in `condition-lines.test.mjs` with expected strings from the table of the task, plus a search for every writer of a condition's words. Result: the writer of the program lines and the creature's description are now one (`conditionSentence`) and pass. Two writers outside the *Change* do not give the direction: `conditionWords` in `src/browser/sim/carried-programs.ts` (Slice 11's file by its announced test) and `conditionText` in `balance/describe.mjs`.

## The walk

The change alters what the player sees. System Windows 11, `npm run local` at `https://127.0.0.1:55143`, headless Chromium through `playwright-cli` 0.1.22; computer layout 1280 × 720 without touch, phone layout 360 × 740 with touch. A new account played to its first discovery; then a state composed with the game's functions (full Understanding, map „Las — wilczy trop”, a program with conditions of each group, stopped at the first attack).

| Case | By what | Verdict |
|---|---|---|
| Band of a discovery gives the name alone | new game on „Skraj lasu” | pass: „…W regułach można teraz sprawdzić: Temperatura.” |
| The chronicle's entry of the discovery repeats it | page text of the same run | pass: the same text stands twice on the page (band and entry) |
| Program lines read name, direction, number, target, each group, both layouts | screen of the map run | pass: „Zapas co najmniej 3 szt. · Patyk”, „Ognisko tutaj: nie ma”, „Miejsce wyposażenia zajęte — Kieszeń”, „Czas do możliwej napaści poniżej 40 min” and the rest |
| Heading and row of the editing of a rule | editing of rules 1.3 (computer) and 2.2 (phone) | pass |
| Pick: names and descriptions of the four groups | editing, computer (all four), phone („Teren”) | pass; „Mam co najmniej” keeps its label and sentence, „Zawsze” as before |
| Creature's description | chronicle paragraph of the wolf's attack | pass: „Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz.” |
| Phone layout: no side scroll, no text over its frame, no small touch area | `phone-measure.js` on the list and on the open pick | pass: all lists empty |
| Side observation | the same run | the only console error is the 401 of `/api/account` before login |

Not checked: the „!” explanations (point 7 of the task, a later slice), the tutorial's bracket example and the end window's paragraph of an encounter (both use the same writer; not reached in the walk). Left to later slices: the switch of the direction (the pick shows none yet), „Wolne miejsca w plecaku”, the merge of „Mam co najmniej” into „Zapas”.

Screenshots (computer layout looked at, phone layout shown):

![The program with conditions, phone layout](https://github.com/mariusznazar/screenshots/blob/8fe9a83b79c693605af0801288299cb1fe3cf6d7/loop2/brakujace-warunki-regul/slice-9-program-phone.png?raw=true)

![The pick of a condition of the group „Teren”, phone layout](https://github.com/mariusznazar/screenshots/blob/8fe9a83b79c693605af0801288299cb1fe3cf6d7/loop2/brakujace-warunki-regul/slice-9-pick-phone.png?raw=true)

## Other places that state what changed

Searched: the old labels („Temperatura poniżej”, „Zapas poniżej”, „Zostało mniej niż”, „Z dala od”, „Przeciwnik ma poniżej”, „Napaść możliwa za”, „Tu leży mniej”, „Puste”, „Spełniony”), the readers of `CONDITIONS` and of the sentence writers, over the files git lists without `.the-way` and `tests`.

Changed: the comment over `CONDITIONS` in `conditions.ts`.

Named only (outside *Change*):

- `src/browser/sim/carried-programs.ts` `conditionWords`: composes a condition's name with no direction.
- `balance/describe.mjs:26-57` `conditionText`: no direction, so an `opposite` condition is described as the plain one; its comment says „as the chronicle gives it”.
- Comments with old names: `src/browser/sim/element-words.ts:43`, `sim/rule-faults.ts:66,112,301`, `sim/types.ts:52,54`, `sim/rule-conditions.ts:38`, `sim/gear-places.ts:16`, `sim/program-check.ts:113`, `view/rule-picks.ts:345,362-363`, `view/rule-pick.tsx:250`, `view/condition-edits.ts:257`, `view/program-editor.ts:137`.
- `foundations/decisions.md` lines 7844, 8092, 9896, 11445, 11507, 11511, 11555, 11584-11585, 11733, 11750 quote old names; I did not judge which of them are *Rationale* or *Rejected* and which hold as today's statement. `conditionSentence` examples in *Verification* parts (8092, 11445, 11555, 11750) are the likely ones.

Repeats: `conditionText` of `combat-line.ts` was a second writer of a condition's words, drifted from `rule-sentence.ts` (no „·”, item and resource in lower case, a decimal point for „36.5”, no colon). Merged: the creature's description now calls `conditionSentence`. Not merged: `conditionWords` of `carried-programs.ts` (composes from a document's pieces) and `conditionText` of `balance/describe.mjs`, both named above.

## Choices

- The direction and the target are read from the condition's own keys (`opposite`, `resource`, `item`, `place`) in two small helpers of `rule-sentence.ts`, with no kind named. Rejected: a branch per kind. Cost if wrong: a new condition with a key of the same name but another meaning would be read as a target.
- `closed()` of `status-row.ts` is removed: it spared a second full stop after a unit, and the band no longer writes units.
- New tests stand in `condition-lines.test.mjs` for the table of sentences and for the band; their `decision:` line quotes D-306 „The name of a condition holds no direction.”
- The affected tests were chosen by search, not the whole suite; a test that reads these words only through a path the search missed would show in CI.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-306 (found by searching „name of a condition”), for the test's `decision:` line.
- `tests/view/item-at-least-editor.test.mjs` around line 193 (the unannounced failure); `balance/describe.mjs`, `sim/understanding.ts` `lackedByCondition`, `sim/carried-programs.ts` `conditionWords`, `view/rule-fault-words.ts`, `sim/data/creatures.ts` (the search for writers).
- `.claude/skills/loop2-play/SKILL.md` „Show a screenshot to the human” (lines 646-697), `compose-state.mjs`, and `tests/sim/understanding-fixture.mjs` for the walk; D-418 by search.

## Working copies

All under `.runs/executor-9/` (compose and send scripts, state, logs, two worktrees `base` of `a7240d9f`, one of them with a junction `node_modules` removed with `rmdir` before the worktree), `.runs/screenshots/` (clone) and `.playwright-cli/`. All removed; `git worktree list` shows none of them. The local start was stopped with `npm run local:stop`, the browser session closed. A temporary `dist/browser/sim/saved-game-debug.js` was made to find why a composed state was refused, and removed.

The composed state was first refused because its character had died in the fight; the state used in the walk stops at the attack.

## Unread material

none (`.claude/skills/loop2-play/SKILL.md` was read at the ranges of the plan).

## Searches not found or unclear

- The plan's list of tests left failing lacks `tests/view/item-at-least-editor.test.mjs`.
