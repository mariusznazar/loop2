# Executor report: Slice 15 (the paragraph of a fight, the temperature sentence of the meal)

**Status:** done with concerns

**Concern for the orchestrator (decision needed):** at the cap of clothing, the meal adds nothing (the
cap of 70 % holds the sum), yet the sentence "Po ciepłym posiłku ciało jeszcze przez {n} min stygnie
o 50 % wolniej." still stands, as D-450 and the task require "while a meal lasts". At the cap the
sentence's claim of 50 % slower cooling is not true. I implemented the requirement as written. Options
for the question: (a) keep the sentence at the cap, as now; (b) stand the sentence only where the
meal lowers the cooling (not at the cap), which changes D-450. Recommendation: (a), since the task and
D-450 settle the wording and the player reads the fall in degrees, which is right; the sentence is a
rule of the meal, not a per-minute figure. Please confirm.

Working directory: `the worktree of the task`, branch
`task/galezie-nie-liczbowe`, base `8ff539ed`, commit `952e6d17`. Not pushed.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/body-row.ts` | 13 | 4 |
| `src/browser/view/body-row-cells.tsx` | 11 | 5 |
| `tests/view/body-row-explanation.test.mjs` | 88 | 0 |
| `tests/view/combat-line.test.mjs` | 71 | 0 |

`src/browser/view/combat-line.ts` is not changed: the kick's and the throw's paragraph was already
right on the base (see "Checks"); the work was the temperature sentence and tests.

What changed:
- `bodyExplanation` takes a fourth parameter, the warm meal (`WarmMeal | null`, default null). Its
  cooling uses `coolingTakenAway(character, meal)`, the clothing and the meal together under the cap,
  instead of the clothing alone. While a meal lasts and the map cools the body, the sentence
  "Po ciepłym posiłku ciało jeszcze przez {n} min stygnie o {percent} % wolniej." ends the words,
  where `percent` is read from `BRANCHES.warmMeal.effect.percent` (50), not typed in.
- The map that does not cool the body keeps "ciało tu nie stygnie." and no sentence.
- `body-row-cells.tsx` passes `run.warmMeal` to `bodyExplanation`.
- The frame of the temperature cell is untouched (it stays the cooling frame, as the task asks).

## Commits

- `952e6d17` feat: :sparkles: end the explanation of temperature with the warm meal's minutes, and
  count the meal in its degrees (D-58, D-450)

## Checks

Failing run of the new meal tests first (before the implementation), command
`node --test --test-concurrency=2 tests/view/combat-line.test.mjs tests/view/body-row-explanation.test.mjs`:
exit 1, 25 tests, 23 pass, 2 fail. The two failures are "a warm meal with 37 minutes left ..." and
"a warm meal with clothing that takes the cap ...", each an assertion of the expected text. The log is
`a directory on the author's computer`.

Kick and throw tests: "a kick in the paw reads „Mag kopie w łapę” ..." and "a throw of a weapon taken
from the backpack names it twice ..." were written first and PASSED on the base and after the change.
The slice's "failing tests to start from" for the kick and the throw were already satisfied by the
code from the fix of Slice 8 (`characterTurnWords` in `src/browser/view/combat-line.ts`, which names
the weapon for `strike` and `throwWeapon` and reads `ACTIONS[kind].status` for the kick, so
`kickPaw` gives "Kopie w łapę"). The tests are regression guards, not red-first tests; this is
reported, not hidden.

| Check | Command | Exit | Result |
|---|---|---|---|
| Build | `npm run build` | 0 | ok (before and after the change) |
| Focused tests, after the change | `node --test --test-concurrency=2 tests/view/combat-line.test.mjs tests/view/combat-line-spells.test.mjs tests/view/body-row-explanation.test.mjs tests/view/body-row-clothing.test.mjs tests/view/body-row.test.mjs` | 0 | 68 pass, 0 fail |
| Focused tests, after the last comment edit | `node --test --test-concurrency=2 tests/view/combat-line.test.mjs tests/view/body-row-explanation.test.mjs` | 0 | 25 pass, 0 fail |
| Typecheck | `npm run typecheck` | 0 | ok |
| Format | `npx prettier --check` on the 4 changed files | 0 | ok |
| Lint | `npx eslint` on the 4 changed files | 0 | ok |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors" (first run showed one error, fixed: the D-340 quotation in `tests/view/combat-line.test.mjs` now holds the full sentence) |
| Whitespace | `git diff --check` | 0 | ok |

Not run: `npm test` and the whole gate (the handoff forbids them; CI runs the gate on the request).
`tests/quality` and stryker were not run. The `progression` measurement was not run (the human starts it).

Mutation reasoning (no mutation tool run): dropping the sentence fails the 37-minute test; using the
clothing alone instead of `coolingTakenAway` fails the 37-minute test (0,024 instead of 0,012);
removing the cap fails the cap test (the cooling goes negative and the text says the body does not
cool); putting the sentence on the non-cooling map fails the third test.

Decision cited in the tests: D-450 (sentence and the fall counting the meal), D-58 (50 % and the cap),
D-340 and D-147 (the paragraph), D-771 (the kick in the paw).

## The walk (`task-cycle/change/walkthrough.md`)

The change alters what a user sees, so the walk was performed. Way: `npm run local` (game at
`https://127.0.0.1:51332` at that start), one headless `playwright-cli` browser at a time (desktop,
then phone), memory checked (7.5 GB and up before each browser), closed at the end, `npm run local:stop`
run. Account: a made-up one, `walk.agent@example.test`.

State: the skill's own composed state (`.claude/skills/loop2-play/compose-state.mjs`), then a map run
sent on „Skraj lasu” at minute 0, then, through `loadSavedGame`-verified edits, a last encounter
with the bear: turn 1 `kickPaw`, turn 2 `throwWeapon` with `stoneKnife` taken from the backpack
(refill), outcome creature departed; and `warmMeal` with 37 minutes left, set directly in the run. The
document was sent through the page's own session: `200 {"revision":1}`. Input and command are kept in
`.runs/task-cycles/galezie-nie-liczbowe/reports/executor-15-walk/`
(`compose-walk.mjs`, `skill-state.json`, `state.json`, `make-send.mjs`).

| Case | By what | Desktop | Phone (360 × 740, touch) |
|---|---|---|---|
| Kick and throw paragraph, chronicle: "Mag kopie w łapę: niedźwiedź 70/70", "Mag bierze kamienny nóż z plecaka do ręki · Mag rzuca kamiennym nożem: niedźwiedź 46/70", no "pękł" | page text read by `eval` of `.chronicle-list` entries | correct | correct |
| "Teraz" in the fight: "Walczy z niedźwiedziem" | snapshot | correct | not read (phone snapshot showed it on the run screen) |
| Temperature explanation with the meal: "... temperatura spada tu o 0,012 °C na minutę, a ognisko podnosi ją o 0,5 °C na minutę, najwyżej do 37 °C. Po ciepłym posiłku ciało jeszcze przez 37 min stygnie o 50 % wolniej." | `eval` of `.body-explanation` after the click on the cell | correct | correct (same text) |
| Cell frame of temperature stays the cooling frame | `eval` of the class `frame-cooling` | correct | not read |
| Layout measure: no sideways scroll, no text over its frame, no touch area under 48 px, with the explanation open | `phone-measure.js` | not run | all lists empty, `scrollsToTheSide` false |
| Look of the open explanation | screenshots, read by me | ok, the sentence wraps under the cells | ok, wraps under the cells, the chronicle paragraph readable |
| Side observation: between the turns the paragraph reads "Niedźwiedź gryzie: −7" (the composed state gave each turn a strike, so this is an artifact of the composed data, not of the change) | chronicle text | n/a | n/a |

Screenshots (shown to the human; pushed to the screenshots repo, branch `loop2/galezie-nie-liczbowe`,
commit `77d363e39e37ae9d537d30277fba174936abf5c5`):
- desktop: `![Temperature explanation with the warm meal sentence, desktop](https://github.com/mariusznazar/screenshots/blob/77d363e39e37ae9d537d30277fba174936abf5c5/loop2/galezie-nie-liczbowe/meal-explanation-desktop.png?raw=true)`
- phone: `![Temperature explanation with the warm meal sentence, phone layout](https://github.com/mariusznazar/screenshots/blob/77d363e39e37ae9d537d30277fba174936abf5c5/loop2/galezie-nie-liczbowe/meal-explanation-phone.png?raw=true)`

Console: `.runs/checks/executor-15-console.txt` and `.../executor-15-console-files.txt`
(in `.runs/checks/`, kept until the end of the cycle). Only the expected 401 before sign-in; no game
error line (`uncaught`, `scene-not-drawn`, `saved-game-load`).

Not checked, with the reason:
- A map that does not cool the body, in the browser: covered by a component test in
  `tests/view/body-row-explanation.test.mjs` (the third new test), not walked, since no such map was
  composed.
- Clothing at the cap with the meal, in the browser: covered by the component test (second new test),
  not walked.
- The meal reached by a fire: the state sets `warmMeal` directly; it was not reached by playing a
  campfire meal. The sentence and the explanation read it as the game would, so the verdict rests on
  that state, not on a played meal.
- The throw's weapon of the tree „Rzut bronią” reached by play: not composed; the paragraph is checked
  from the composed state.
- Requirements left to a later slice: none in this slice's walk.
- Errors outside the task's scope: none seen.

## Reaches beyond the dispatch

- `src/browser/sim/saved-game.ts` (around `exchanges`, `characterAction`, `combatResult`): read to
  learn why the composed document was refused (a non-last turn with no creature action is refused).
- `src/browser/sim/worn.ts` (`coolingTakenAway`, `mealMinute`) and `src/browser/sim/body.ts` (`needNotes`,
  `minutesUntilChilled`), to use the same cap and meal as the body's step. The change imports
  `coolingTakenAway` from `worn.ts`, which `body-row.ts` already imported from.
- `src/browser/sim/data/skills.ts` (`BRANCHES`), imported by `body-row.ts` for the 50 %, as
  `worn.ts` does.
- `foundations/decisions.md` D-58 (by grep, one line), D-771 and D-772 (read), D-147 and D-450
  (read in part, see "Unread material").
- `a note in the author's private notes` and `scripts.md` (the user's rules, read when
  the hook asked): commit by path, English message, no push of the task's branch.

## Other places that state what changed

Search: `bodyExplanation` over the repository, outside tests: `src/browser/view/body-row.ts:283` (the
function), `src/browser/view/body-row-cells.tsx:267` (the one caller). Styleguide
`guidelines/styleguide-browser-view.md:1876` names `bodyExplanation` as the source of the words; still
true, nothing to change.

Search: phrase "which no test holds yet" in the foundation, for the warm meal. Found
`foundations/decisions.md:13392-13393` in D-450's *Verification* (the sentence "For the sentence of the
warm meal, which no test holds yet, an agent compares ..."). It now states what no longer holds: the
tests of this slice hold it. Not changed: foundation entries are written only through the-way skills
(`the-way-record-decision` or the foundation step of the cycle). Named for the orchestrator; a
foundation step should change that sentence. Also `foundations/decisions.md:7028` (D-58, "For the
warm meal, which no test holds yet") is a sentence of the same kind for D-58; left as it is, and named.

Repeats of code: none taken over; the explanation's words are not repeated anywhere.

## Working copies

- `.runs/screenshots` (the clone of the screenshots repo): removed, with
  `rm -rf` by its full path, after the push.
- `.runs/executor-15/` (the scripts and the
  state of the walk): removed; its input and command were first copied to the reports folder (above).
- `.playwright-cli/` (the browser session's
  files and screenshot originals): removed; the pushed copies are in the screenshots repo.
- The local game's database under `.runs/local-start/` was left by `npm run local:stop` as the skill
  describes (it stays until the next start); nothing to remove.
- No `git worktree` was made by me; nothing to prune.

## Unread material

- `guidelines/testing.md:1-154` (When to read: Changing an existing test) and `:284-592` (AI in tests,
  Where in code): not read in full before the tests were written; I followed the existing test file's
  pattern (decision lines, the page-document helpers, copies of helpers) instead. The test file's own
  style was read.
- `guidelines/styleguide-browser-view.md:1-104` and `:1846-1889` (the screen of a map run): not read
  in full; I read `:951-1026` and `:1113-1145` (two layouts and the layout check).
- `foundations/decisions.md` D-147 (read from 8003 onwards; the first part of its entry at 7979-8002 was
  read in part), D-450 (read at 13348-13400; the rest of its entry not read), D-58 (one line by grep,
  not read whole), D-771 (read), D-772 (read).
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md` (read whole).
- `src/browser/view/combat-line.ts` (read whole), `body-row.ts` (whole), `body-row-cells.tsx` (whole),
  `combat-line.test.mjs` (whole), `body-row-explanation.test.mjs` (whole), `body-row-clothing.test.mjs`
  (whole), `body-row.test.mjs` (only the explanation tests, by search).
- `.claude/skills/loop2-play/SKILL.md` (read whole); `phone-measure.js` and `compose-state.mjs` (the
  latter read whole, the former run only).
- `guidelines/coding.md` (read whole), `guidelines/coding-browser-module.md` (read whole),
  `guidelines/styleguide-browser-view.md` ranges read in full as listed above, `src/browser/AGENTS.md`
  (read whole).

## Searches not found or unclear

- None of the items sought was missing. One thing unclear: whether the sentence at the cap is wanted
  (see the concern above).
- The handoff names the test file `tests/view/combat-line.test.mjs` as changed; the slice's change in
  `combat-line.ts` turned out not to be needed.

## Choices made

- The meal's share is read through `coolingTakenAway`, the one function the body's step uses, so the
  explanation and the step agree (rejected: adding 50 to the clothing's percent in the explanation,
  which would break the cap in the explanation alone).
- The percent of the sentence is read from `BRANCHES.warmMeal.effect.percent`, not typed (D-18).
- The fourth parameter of `bodyExplanation` is the meal, not a field of the character, since the meal
  belongs to the run (rejected: putting the meal in the character argument, whose type is worn gear
  and skills).
- The cap concern is left to the orchestrator (see the top).

## Problems as observed

- None beyond the concern at the top and the stale sentence in D-450's *Verification* (named above).
