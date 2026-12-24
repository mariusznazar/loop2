# Executor report: Slice 14 (the scene shows a campfire taken apart and a summoned thing in flight)

**Status:** done with concerns

- Concern 1: the test `the badge shows the icon of the action, the file of the rule's row, for each action` in `tests/view/scene-picture.test.mjs` fails, and it already failed on the base commit 113c3891 (details below). It is outside the Goal of this slice, so I did not repair it.
- Concern 2: the walk is partial. Cases not walked in the browser are listed in the walk section.

## Commits

- `8ff539ed` feat: :sparkles: take a campfire apart in the scene at the fire, and show a summoned thing flying to the mage (D-318, D-365, D-367). Base 113c3891. Not pushed (the branch is not pushed, per the handoff).

## Files changed (from `git show --stat 8ff539ed`)

| File | Added / removed |
|---|---|
| `src/browser/view/scene-actions.ts` | +1 / -0 |
| `src/browser/view/scene-gathering.ts` | 16 lines changed (`git show --stat` gives 16 lines, mixed add and remove) |
| `src/browser/view/scene-picture.ts` | 4 lines changed (mixed) |
| `tests/view/scene-picture.test.mjs` | +56 / -0 |

Total: 71 insertions, 6 deletions.

## What changed

- `scene-actions.ts`: `dismantleCampfire` joins the group of campfire actions, so „Rozbierz — ognisko” walks the mage to `SCENE_FIRE.mageAt`, as its making does. „Wielka odnowa” and „Przywołaj” still fall through to `STAYS`.
- `scene-picture.ts`: `fireOf` looks up the campfire with `campfireHere(run)` from `src/browser/sim/branch-actions.ts` instead of its own `find` with `sameHex`. The `sameHex` import is removed because nothing else in the file used it.
- `scene-gathering.ts`:
  - `summon` (`„Przywołaj”`) joins the ends that count as a gathering, so one reading with another gathering ends shows nothing.
  - `dismantleCampfire` joins `USES_BACKPACK`, so a reading in which „Rozbierz” ended shows no effect.
  - The miss check changed from `kind === "patrol"` to `kind !== "gather"`. This means no dust for `„Obchód”` (as before) and no dust for `„Przywołaj”`, which has no miss. Choice: I did this instead of adding a second special case; the rejected option was a separate `summon` check. Cost if wrong: none seen; the tests cover both.
  - Doc comments updated for the new cases.

## Tests

Red run (test-first): `node --test --test-concurrency=2 tests/view/scene-picture.test.mjs`, on `dist` built from the base code with my new test lines added and before any source edit. Exit 1. Failing tests:
1. `Rozbierz — ognisko walks the mage to the place of the fire, while Wielka odnowa and Przywołaj leave it where it stands`: got `stays`, expected `at 80,136` for `dismantleCampfire`.
2. `the badge shows the icon ...`: TypeError at `tests/view/scene-picture.test.mjs:506` (`badgeWords`, reading `name` of `RESOURCES[undefined]`). This is the base failure, see below. Its body was not changed by me.
3. `no effect where an action that takes pieces out of the backpack ended in the same reading`: `dismantleCampfire` gave a dust cloud where `null` was expected.
4. `the end of „Przywołaj” flies the thing from its prop to the mage, as a gathering of it does, and shows no miss`: got `null`, expected the berry-bush flight.

Green run: `node --test --test-concurrency=2 tests/view/scene-picture.test.mjs tests/view/scene-timeline.test.mjs tests/view/scene-timeline-effects.test.mjs`, after the source change and after prettier. Exit 1. 153 tests, 152 pass, 1 fails: the badge test above. The two scene-timeline files are included in that run and show no failure.

Base result of the badge test: it fails on base. My red run is the base code with only my added lines in the test file, and the TypeError is raised from the loop over `ordinary` kinds: the kind `summon` gets `{ kind }` with no `resource`, while `badgeWords` needs one. This is a test-input gap, and `summon` was in the data before this slice.

The new tests (both with `decision:` lines quoting D-318, D-365, D-367), as they stand after the change: all pass.

Mutation thinking (in my head, the tool is not required for `browser-view`): a wrong goal for `dismantleCampfire` fails test 1; a `summon` that shows dust or is dropped from the ends fails the „Przywołaj” test; a missing `dismantleCampfire` in `USES_BACKPACK` fails test 3; `summon` as a non-gathering fails test 4.

Values of the new Przywołaj test by hand from the data (not from the code under test): mushroom prop at (233, 132), 16 × 16, middle x 241, top y 124; mage at 191, body x 191 + 32 = 223; ground line 136, body up 18, so y 118. Icon `/icons/mushrooms.svg` (from `RESOURCES.mushroom.icon` = `mushrooms`). The berry numbers are the existing gathering test's numbers.

## Checks

| Check | Command | Result |
|---|---|---|
| Build, before code change | `npm run build` | exit 0 |
| Build, after code change | `npm run build` | exit 0 |
| Red run | `node --test --test-concurrency=2 tests/view/scene-picture.test.mjs` | exit 1, failing as listed above |
| Green run (three files) | `node --test --test-concurrency=2 tests/view/scene-picture.test.mjs tests/view/scene-timeline.test.mjs tests/view/scene-timeline-effects.test.mjs` | exit 1; 152 pass, 1 fail (badge, base failure) |
| Typecheck | `npm run typecheck` | exit 0 |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | exit 0, "0 errors" |
| Format | `npx prettier --check` on the four files | exit 0 (after one `prettier --write` of the test file; the base file was clean) |
| Lint | `npx eslint` on the four files | exit 0 |

Memory was checked before each build and each test run (9.0 to 9.5 GB free, above 5 GB). The browser was opened only once, headless, and closed (`playwright-cli close`, exit 0).

Not run: `npm test` (forbidden by the handoff; CI is the gate); the `tests/quality` checks and the heavy queue (not in this slice's Checks); the mutation tool (`browser-view` is not simulation); `tests/browser/` (not in the Checks).

## Walk (headless browser, one at a time, closed at the end)

Running product: `npm run local` (stopped at the end, "Local starts stopped: 1"). The character was created through the login card, with a made-up address at `example.test`. The state was composed by `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-14-compose-slice14.mjs` (the same probe script, a copy of my composer) and sent by the skill's save request (200). The page's default page area for `playwright-cli open` is not measured by me; the skill says 1280 × 720 px.

Judgement first: the change alters what a user sees (the scene, the flight, the tile list). The walk applies. The layers: browser DOM reads and screenshots (a screenshot is a look, not a measurement).

Plan of cases and verdicts:

| Case | By what | Verdict |
|---|---|---|
| „Rozbierz — ognisko” walks the mage to the campfire | Computer layout, screenshot at minute 4 (`rozbierz-walk-computer.png`) | Pass (visual): the mage stands beside the fire, the badge shows „Rozbierz — ognisko”, the action under way. |
| The campfire is gone at the end of „Rozbierz — ognisko” | Tile table under „Teren” reads `(1,1) 12 3 ognisko — wygasłe` before, and `(1,1) 12 1` after (no fire); map drawing text `(1, 1): patyk 12 · jagoda …` shows no fire; screenshot after the end (`rozbierz-after-computer.png`) shows no fire in the scene | Pass (state read and visual). |
| The chronicle entry of „Rozbierz — ognisko” | Chronicle list in the DOM | Pass: entry at minute 1. |
| The backpack after „Rozbierz” | Plecak reads `6/15`, with 3 × patyk from the take-apart and 3 × jagoda from three summons | Pass. |
| The refusal shown after the fire is gone | Program row reads `tu nie stoi ognisko` | Pass (expected refusal text). |
| „Przywołaj — Jagoda” flies the berry-bush icon from its bush to the mage, computer layout | `.scene-flight-plaque` elements inserted by a MutationObserver from the first tick; child span `--icon` reads `url("/icons/berry-bush.svg")`; 121 position readings in one 40 s window | Pass. |
| „Przywołaj” shows no miss | Same observer, computer layout: no dust element (class `dust`) in the 40 s window | Pass for that window only. |
| „Przywołaj” flies in the phone layout | Phone page area 360 × 740 with touch, same state kind (summon only), same observer: icon `berry-bush.svg` | Pass. |
| Rozbierz's result in the phone layout | Phone: screenshot of the scene at the top (`rozbierz-after-phone-top.png`) shows no fire; tile table under „Plecak” reads `(1,1) 12 1` | Pass. |
| Phone layout measure | `.claude/skills/loop2-play/phone-measure.js`: `scrollsToTheSide` false, `framesThatScrollToTheSide` empty, `textOverItsFrame` empty, `touchAreasSmallerThan48` empty, `linksInsideSentences` empty | Pass (on the Program screen after „Rozbierz”, not on every state). |
| „Przywołaj” does not walk the mage | Not read in the browser (the mage's position while summoning was not compared). Covered by the unit test `Rozbierz ... Wielka odnowa and Przywołaj leave it where it stands`. | Not checked in the browser. |
| „Wielka odnowa” keeps the mage where it stands, and its effect | No state with the renewal branch was composed | Not checked in the browser; covered by the unit test. |
| A fight, „Rzuć” and „Kopnij w łapę” change nothing of the scene | Not walked. The creature effect and the fight code are untouched. Covered by the unit tests (kick and drop goals). | Not checked in the browser. |
| „Rozbierz” beside a gathering in one reading, two gatherings in one reading | Not walked in the browser; the unit test `no effect where an action ... ended in the same reading` covers „Rozbierz” beside a gathering. | Not checked in the browser. |
| Dust after „Przywołaj” in the phone layout | Observer captured icons only, not dust | Not checked in the phone layout. |

What I did not check (also in the side observation): the rows above marked "Not checked". I did not walk a fight. I did not check the flight timing or the plaque colour; that is in D-365 and the screenshot's look.

Side observations (not in this slice):
- At minute 33 of the computer layout, a hint window „Podpowiedź” („Pomarańczowy pasek”, „Ta reguła nie może teraz ruszyć”) stood over the whole screen with a dimming layer, after a refusal, with the button „Rozumiem”. This is the existing hint behaviour, not this change.
- In my first composed run, the character died of cold at minute 84 after the fire was taken apart and it stood with no rule fitting. A game consequence of the composed program, not a fault seen.
- The first page load shows one console error, a 401 for the account request before sign-in, which the skill calls ordinary.

## Reaches beyond the dispatch

- `tests/sim/dismantle.test.mjs:25-60`: how a test buys „Rozbiórka” (the tree's practice and rank). Used to compose the walk state.
- `tests/sim/understanding-fixture.mjs`, `tests/sim/program-fixture.mjs`: fixtures to build the state. Used by the composer.
- `src/browser/sim/data/branches-without-number.ts` (keys `dismantling`, `summoning`) and `src/browser/sim/run.ts` (landing of „Przywołaj”: no events from the landing, cost and `summoned`): to know why a summon with no piece gets no effect.
- `src/browser/view/scene-memory.ts:296-345` (`effectsAfter`, where `sceneEffect` is called and gated): to know which readings make an effect.
- `src/browser/view/scene-view.tsx:48-58` (the flight's markup, `--icon`).
- `src/browser/sim/data/scene.ts`, `src/browser/sim/data/resources.ts`: the mushroom prop's place and icon name, for the hand-derived numbers.
- `.the-way/task-cycle/change/` `slice.md`, `walkthrough.md`, `ui_check.md`: read in full.
- Rule files of the user's own instructions: `scripts.md` and `git.md`, both read when a hook showed them; the git flow in the screenshots repo follows the skill.

## Unread material

- `foundations/decisions.md:9049-9067` (D-775, the summon) and `foundations/decisions.md:9000-9014` (D-770): not read. D-775's rule is in the code comment of `summonSource` and `summonRefusal`, which I did read.
- `.runs/task-cycles/galezie-nie-liczbowe/task.md` passages: taken from the handoff as the handoff gives them; the file itself was not opened (the handoff names it and says other files of that folder are not mine).
- `guidelines/styleguide-browser-view.md` and `guidelines/testing.md`: read in the ranges the handoff names, not whole. The sections not named were not read.

## Other places that state what changed

- Searched for the campfire lookup with `sameHex` in `src/browser/view/` and found the one in `scene-picture.ts` (changed).
- Searched for the list of backpack actions in code: `USES_BACKPACK` in `scene-gathering.ts` (changed). Its doc comment was updated in the same file.
- The decisions D-318, D-365 and D-367 already state the new behaviour (goal for „Rozbierz”, flight of „Przywołaj”, the two readings rule). I did not change them; they are the source.
- No place outside the Change was changed.

## Searches not found or unclear

- `playwright-cli open` default page area: the skill gives 1280 × 720 px; I did not measure it.
- None else.

## Working copies

- `.runs/executor-14/` (state documents, logs, composer copy): removed. The probe script is kept beside the report as `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-14-compose-slice14.mjs`, with the red and green logs as `executor-14-red-run.log` and `executor-14-green-run.log`.
- `.playwright-cli/` (screenshots, scripts, saved state copies, console files): removed.
- `.runs/screenshots/` (clone of `mariusznazar/screenshots`): removed. The screenshots themselves are pushed (below).
- `.runs/local-start/` (the local start's database): stays; the start's own rule says it is no leftover to clean up and is removed by the next start.
- No other working copy was made.

## Screenshots shown to the human

Pushed to the public repository `mariusznazar/screenshots`, branch `loop2/galezie-nie-liczbowe`, commit `5b587bad3e26e6ab719a0017be4ebd7ff8632e00`:

![Rozbierz — ognisko: the mage beside the campfire, minute 4, computer layout](https://github.com/mariusznazar/screenshots/blob/5b587bad3e26e6ab719a0017be4ebd7ff8632e00/loop2/galezie-nie-liczbowe/rozbierz-walk-computer.png?raw=true)

![Rozbierz — ognisko done: the campfire gone from the scene, computer layout](https://github.com/mariusznazar/screenshots/blob/5b587bad3e26e6ab719a0017be4ebd7ff8632e00/loop2/galezie-nie-liczbowe/rozbierz-after-computer.png?raw=true)

![Rozbierz — ognisko done, phone layout: the campfire gone from the scene](https://github.com/mariusznazar/screenshots/blob/5b587bad3e26e6ab719a0017be4ebd7ff8632e00/loop2/galezie-nie-liczbowe/rozbierz-after-phone-top.png?raw=true)

Commit author of the screenshots commit is the private address the repository's git rule gives for this account (the address of the account), as the rule says is accepted in public history.

## Questions for the orchestrator

1. The badge test failure (`tests/view/scene-picture.test.mjs`, the loop „for each action”, `summon` with no resource). My recommendation: a separate small change that gives the verb „Przywołaj” a target in the loop's `TARGETS` (for example `summon` → `berry`, an `action` with `resource`), since it is a test input and not part of this Goal. The alternative is to leave the test red until the summon slice's owner repairs it. Your decision.
