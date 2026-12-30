# Executor report — slice 10 (a portion given teaches „Jedzenie”; the hand-written tests hold the new parts)

**Status:** done with concerns (one pre-existing foundation error on the base is left unchecked by this slice; see Checks).

**Worktree:** the task's worktree, branch task/pierwsza-mapa-kucharza, base d234973d10c9c5ac19caebd6599bee4138554f90.

## Commits

- 3abe2b1db — feat: grow eating with every portion given and shorten the walk to the wanderers (src + the new test file)
- e1aca602d — test: write the new parts of the wanderers out in the tests that list them
- d8ddfd0dc — style: format the feeding tests and name the feeding in the eating skill's comment

## Files changed (lines added / removed, base d234973d1 → HEAD)

| File | + | − | What |
|---|---|---|---|
| src/browser/sim/data/skills.ts | 13 | 3 | `eating` grows by `feed`; `longStep` shortens `walkToWanderers` |
| src/browser/sim/fed.ts | 34 | 2 | `FedPortionEvent` type, `hungriestIndex` helper (shared with `fedPortion`), `fedPortionEvent` |
| src/browser/sim/run.ts | 14 | 1 | `fedPortion` event in the landing of `feed`; `map` passed into `actionLanded` and `usedHere`; event type added to the union |
| tests/sim/feed-skill.test.mjs | 97 | 0 | new: skill per archetype, shortened walk, event |
| tests/sim/data.test.mjs | 39 | 2 | the item, the condition, the actions, the skill pairs, the revelation rows, the item key lists |
| tests/sim/former-names.test.mjs | 4 | 0 | register: `walkToWanderers`, `feed`, `fedSatietyBelow`, `mushroomsWithBerries` |
| tests/sim/content-identifiers.test.mjs | 1 | 0 | ENTRIES: `mushroomsWithBerries` |
| tests/sim/program-closed-lists.test.mjs | 3 | 0 | closed kind lists: `fedSatietyBelow`, `feed`, `walkToWanderers` |
| tests/sim/rule-pick-data.test.mjs | 4 | 1 | pick group, target and question of the three new parts; title "the thirty actions" → "the thirty-one actions" (count is 31 now) |

## What the change does

- `feed` (Nakarm) grows the skill „Jedzenie” by 1 per portion given, for every archetype (D-479, D-1091).
- `walkToWanderers` (Idź — wędrowcy) is shortened by „Długi krok” the same way as `walkToFurnace`.
- Each portion given yields `{ kind: "fedPortion", minute, person, item }` for the hungriest of those fed. The replaced dish of that person yields no dish event. Chronicle writing is slice 13's.
- Data test lists now include the dish (`mushroomsWithBerries`), `fedSatietyBelow` (group `body`, direction words, suggestion `food`, `fedEntered` row), `walkToWanderers` (group `move`) and `feed` (group `food`, question „Czym nakarmić?”).

## Test first (required)

- Written first: tests/sim/feed-skill.test.mjs, before any src change. `node --test --test-concurrency=2 tests/sim/feed-skill.test.mjs`, exit 1, three failures on assertions:
  - skill per archetype: `{}` vs `{ eating: 1 }` (first archetype elementalMage). After the src change, the cook case hit "archetype cook is not known" because `createCharacter` needs a knowing game; the test now uses `newKnowingGame()` from `understanding-fixture.mjs`. That edit came after the red run, so the red log shows the first failure, not this one.
  - shortened walk: `5 !== 3`.
  - event: `[]` vs `[{kind:"fedPortion", minute:5, person:"oldMan", item:"berry"}]`.
  - Logs: .runs/executor-10/feed-skill-red.log.
- After the src change: `node --test --test-concurrency=2 tests/sim/feed-skill.test.mjs`, exit 0, 3 passing (.runs/executor-10/feed-skill-green2.log).

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Build | `npm run build` (heavy queue) | 0 | passes, also after the last commit |
| Typecheck (extra) | `npm run typecheck` (heavy queue) | 0 | passes |
| Listed sim batch (14 files: feed-skill, feed, fed, furnace-discovery, skills, discovery, loop, data, former-names, content-identifiers, program-closed-lists, rule-pick-data, condition-directions, rule-conditions) | `node --test --test-concurrency=2 …` (heavy queue) | 0 | 399 pass, 0 fail (.runs/executor-10/batch3.log) |
| Base baseline of the listed files (before my changes) | same batch on d234973d1 | 1 | 13 failing tests: the hand-written lists and the three new parts (.runs/executor-10/base-batch.log). The rule-pick-data failure of slice 9 is among them. |
| Size of functions and files | `python -B -m unittest tests.quality.test_function_and_file_size` (heavy queue) | 0 | 2 tests OK |
| ESLint (extra) | `npx eslint` on the five changed src/test files | 0 | clean |
| Prettier (extra) | `npx prettier --check` on the changed files | 0 | clean after `--write` on feed-skill and data.test (the diff stayed in my hunks) |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 1 | 2 errors, both **on the base too**, not this slice's: `tests/sim/data.test.mjs:186` (D-466 quotation) and `tests/view/map-lines.test.mjs:83` (D-466 quotation). Line 186 of data.test.mjs is byte-identical on the base and is above my first hunk (line 1101); map-lines is untouched; D-466 is untouched. Left unchecked by this slice, not fixed here. |
| Full gate `npm test` | not run | — | by the human's rule (CI is the gate). |

Not run: `tests/quality` and the other `tests/sim/*` files outside the list. Only the files the handoff and my changes name were run.

Memory: free memory checked once at the start (17.6 GB free) before the first heavy run; no run ran in more than 2 processes.

## Own-work check (section 3)

- Requirement most likely unmet: the event must carry the person and the food, and be emitted for each given portion only, not for an empty backpack or a missing crowd.
- Check: the event test (only the 5th-minute landing of a real portion, filtered by kind). Showed one event with `person: "oldMan"`, `item: "berry"`, `minute: 5`.
- Not covered by a test: the case where the hungriest has a dish and a `dishReplaced` event must not appear. I did not build a dish value for the test; the code path is `usedHere` with the existing `replaced` logic, unchanged. Left uncovered: report it, not fixed.

## Mutation check (in my head, not a tool run)

- Remove `{ action: "feed" }` from `eating.grownBy`: archetype test fails.
- Remove `walkToWanderers` from `longStep.actions`: shortened-walk test fails.
- Drop the `fedPortionEvent` push in `usedHere`: event test fails.
- Give the portion to the last of equal satiety instead of the first: event test fails (person would be "girl").

## Walk (walkthrough.md)

Judged: this change alters no behaviour a user sees in the running product. No game map holds people to feed (`MAPS` with a `fed` field: none, checked in dist), so `feed`, `walkToWanderers`, `fedSatietyBelow` and the event cannot be reached in play. The walk was therefore not performed; no case rows were drawn.

## Unread material

- `foundations/decisions.md:11197-11223` (D-249), `:9649-9660` (D-998), `:9711-9723` (D-998 range), `foundations/invariants.md:1207-1215` (loop-run-knowledge), `:1437-1445` (former-identifiers): not read.
- `src/browser/sim/understanding.ts:1-90`: not read whole (only through the `skillsGrowing` callers).
- Foundation entries rows 6, 7, 8, 21, 22, 23: not read whole. I checked only that the heading of each exists: D-1023 (7803), D-479 (8753; read whole, the sentence quoted in the test is from it), D-1093 (9739), D-290 (12014), D-1095 (10241), D-988 (12395). No foundation file was edited.
- `docs/task-cycles/pierwsza-mapa-kucharza/task.md` and `plan.md`: not opened, per the handoff.
- `tests/sim/furnace-discovery.test.mjs`: read the header and the first case only.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-simulation-module.md`: read whole.

## Reaches beyond the dispatch

- Read whole: `.the-way/task-cycle/change/SKILL.md`, `.the-way/task-cycle/change/slice.md`, `.the-way/task-cycle/change/walkthrough.md`, all three guidelines above (the method asks for them; the handoff names the first two).
- Read `tests/sim/feed.test.mjs` header and helpers to match its test shape, and `tests/sim/skills.test.mjs` / `deeper-branches.test.mjs` excerpts for skill-state and branch shapes.
- Read `foundations/decisions.md:8753-8783` (D-479) and `:7854` (D-1091) heading only.

## Other places that state what changed

- Search: `{ action: "eat" }` and the phrase „Zjedz” with every food in src/, tests/, foundations/ and guidelines/.
  - Changed: the comment above `eating.grownBy` in src/browser/sim/data/skills.ts (now lists „Nakarm”).
  - Named, not changed: tests/sim/eating-time.test.mjs:59 and :77 quote D-379 ("Długi krok −2 minutes of each step between tiles"). The sentence still holds: the walk to the wanderers is a step between tiles. No change needed.
  - Named, not changed: tests/sim/data.test.mjs:2193 and the grownBy list in the same test — changed by me (added `feed`), not a further place.
- The title of tests/sim/rule-pick-data.test.mjs "the thirty actions …" changed to "thirty-one" (changed by me).
- No place in foundations/ or guidelines/ states the lists I changed.

## Defects left uncorrected

- tests/sim/data.test.mjs:186 — foundation quotation check error for D-466 ("the quotation stands in no binding sentence of `D-466`"), present on the base at the same line, not this slice's.
- tests/view/map-lines.test.mjs:83 — same error, same decision, not in my Change.

## Choices made

- The event name `fedPortion`, with fields `minute`, `person`, `item`. Rejected: no event at all (the chronicle of slice 13 needs one). Cost if wrong: slice 13 renames it; one line in `fed.ts`.
- The event is emitted from `usedHere` in run.ts rather than from landing.ts, because only run.ts has the map (for the person id). Rejected: passing the person through the landing state. Cost: `actionLanded` and `usedHere` gained a `map` parameter.
- The walk shortening is tested through `actionMinutes` with `ranks: { longStep: 1 }` and compared with `walkToFurnace` at the same base, not through a whole map run. Rejected: a full map run (no map holds the wanderers, so there is none to run). Cost: a later real-map run could show a different result if the walk gains another duration source.
- The archetype test uses `newKnowingGame()`, so every archetype is known. Rejected: unlocking the archetypes by hand. Cost: none known.
- `feed` takes no branch bonus; the portion is satiety from the data alone (D-1091), so `skillBonus` is not in the feed landing.

## Problems as observed

- None in the product. The foundation errors above predate the slice.

## Working copies

- None created for checks. The directory .runs/executor-10/ holds only the logs of the runs and the edit scripts used for the edits (both ignored by git); nothing to remove.
