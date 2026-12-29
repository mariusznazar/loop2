# Report — executor-16 (Slice 16: the camp cooks, and a dish works there)

**Status:** done

## Commit and files

`66364c4a9` feat: :sparkles: cook at the camp, with the embers of its fire and the dish that works there

| File | + | - |
|---|---|---|
| src/browser/sim/camp-landing.ts | 65 | 18 |
| src/browser/sim/camp-minutes.ts | 83 | 26 |
| src/browser/sim/camp-pick.ts | 39 | 12 |
| src/browser/sim/camp-state.ts | 3 | 1 |
| src/browser/sim/cooking.ts | 14 | 8 |
| src/browser/sim/world.ts (outside Change) | 3 | 1 |
| tests/sim/camp-cooking.test.mjs (new) | 314 | 0 |
| tests/sim/camp-fixture.mjs (outside Change) | 2 | 0 |
| tests/sim/camp-return.test.mjs (outside Change) | 1 | 0 |

## Checks

- Written first: `node --test --test-concurrency=2 tests/sim/camp-cooking.test.mjs` before the code: 0 pass, 16 fail, exit 1. The failures read were assertions on the missing behaviour, one of them a TypeError on a null `current`, and one on `loaded.kind`, a mistake of the test (the result has `ok`), corrected. After the code, further failures were mistakes of the test itself and were corrected: the branch id `embers` for `embersCooking`, a chest capacity taken as 1000 where it is 60, and a saved document made without `withSaveTime`. Then 16 pass, exit 0.
- `npm run build`: exit 0.
- The slice's whole `node --test --test-concurrency=2` list (13 files) through heavy.py: first run exit 1, 189 pass, 2 fail; second run exit 0, 191 pass, 0 fail. The two failures passed on the second run because two stale test shapes were changed between them, not by chance:
  - `camp-landing.test.mjs` "a meal at the camp gives no warm meal": `campStore` of the fixture lacked `emberMinutesLeft` and `embersUsed`, so the store's keys differed. Fixed in `camp-fixture.mjs`.
  - `camp-return.test.mjs` "a character sent to a map or into an earning loop leaves ...": its entry had no `dish` key, and leaving now sets `dish: null` (the requirement "loses its dish for good"). Fixed by `dish: null` in its entry; the assertion is unchanged.
  - Neither was measured on the base; both causes lie in this slice's change.
- After that run `camp-cooking.test.mjs` changed (an unused constant removed, three `decision:` lines added). `node --test` of camp-cooking, camp-cooking-pick, cooking-run, cooking-start, campfire-embers: 59 pass, 0 fail. The 13-file list was not run again.
- `npx eslint` on the changed files: first exit 1 (unused `EAT_BERRY` in the new test), after removal exit 0. `npx prettier --check`: exit 0.
- `node tests/quality/eslint-size-rules.mjs`: exit 0, "0 functions and files over a threshold".
- `python -B .the-way/elements/common/foundation_check.py` after the commit: exit 0, 0 errors.
- Not run: `npm test` (forbidden here), Stryker.

## Own-work check

Requirement most likely unmet: "A long absence passes as fast as before for a camp without cooking". A script (removed with the working directory) passed 200 000 camp minutes of 3 craftsmen (program: eat a berry below 40 satiety, make rope) through `campMinuteStarts` / `campCharacterMinute`, minimum of 5 passes, on the build of the slice's base and of the change, three times each in turn: base 199, 205, 216 ms; change 216, 212, 219 ms. No difference beyond the spread of the runs that I can tell; the camp there stands most of the time, so it does not measure a busy camp.

## Walk

The change alters behaviour a player sees. Windows 11, headless Chromium of playwright-cli, `npm run local` at https://127.0.0.1:65277. States were composed with the simulation's functions, sent by the ordinary save request, stamped back in time and reloaded. Verdicts rest on the page's text and on `GET /api/saved-game`.

| Case | By what | Verdict |
|---|---|---|
| A camp program with „Ugotuj garnek” and „Ugotuj” under „Działanie potrawy” loads and cooks at the camp (left by slice 15) | 60-minute absence, 12 berries, fire 100 | pass: chest `{"berrySoup":3}` (4 made, 1 eaten) |
| Report counts portions; „Gotowanie” +1 a cooking | card on Siedziba, saved game | pass: „zrobione zupy jagodowe ×4 … Gotowanie +2; praca stała 15 min: brakuje: jagoda” |
| Soup eaten at the camp works, slows the fall of satiety, its minutes pass | saved entry | pass: satiety 91 and dish 150 min left after 61 minutes |
| One cooking on the embers with „Gotowanie na żarze” | 20-minute absence, fire out, embers 40, 9 berries | pass: 1 soup, 6 berries left, `embersUsed: true`, card „praca stoi: ognisko zgasło” |
| Leaving for a map loses the dish; the run has none | „Wejdź jako Kuba” on Skraj lasu, saved game | pass: entry `dish: null`, run `dish: null` |
| A cooking under way shows on the card | 10-minute absence | pass: „W obozie · robi: Ugotuj garnek — Zupa jagodowa” |
| Side observation | console at the end (`.runs/checks/executor-16-console.txt`) | 0 errors, 0 warnings for the last load |

**What I did not check in the game** (each held by a unit test only): the brew at the camp; the order in which a character with no camp program eats; a lighting renewing the try and a feeding not renewing it; two cooks sharing the one try; hunger or a fire going out during a cooking; the open game passing minute by minute (one game minute per real minute, not waited for). The console was saved only at the end, after several reloads, and the chronicle was not saved (no error was seen).
**Left to a later slice:** the dish named on the character's card (Slice 23).
**Errors outside the task's scope:** none seen.

## Adaptations (small, outside *Change*)

- `world.ts`: `campfireMinute` exported and made generic over the three fields it reads, so the camp's embers follow the map's rule and no second copy exists. Rejected: the same lines written again in `camp-minutes.ts`. Cost if wrong: one export to undo.
- `camp-fixture.mjs`, `camp-return.test.mjs`: the two shape corrections above.

## Choices

- `CampLanded` got `pieces` beside `made` (portions that entered the chest). Rejected: turning `made` into an object, which would rewrite existing assertions.
- The camp lands a cooking through `cookingLanded` with a room function (the chest's room), not through `finishUse`, whose cooking counts a backpack's room. `cookingLanded` takes the room as an optional argument with the backpack's as default.
- A portion with no room in the chest is lost, as on a map. In play the chest is never above its capacity and a cooking takes 3 or 9 pieces for 1 or 3 portions, so the extra portion always fits; only a loaded chest above capacity (D-386) loses it.
- At the end of a cooking the camp asks again for a cook, the pieces and the room, as for a making; where one lacks, nothing is made or taken and the report names the reason.
- A character with no camp program: among dishes too, the one the chest holds the most.
- `satiety` of a character that eats at the camp now sets the entry's `dish` by the map's `dishEaten` rule.
- The pick of a standing character also looks again when the embers stop serving it.

## Other places that state what changed

Searched with `rg -U` over tracked files (without `.the-way`): `keeps the values`, `eats by itself`, `holds the most`, `campfire that burns down`, `chest and one campfire`, `what is left of the chest`, `common campfire`; read `foundations/decisions.md` Verification lines of D-1004, D-1005, D-1009, D-1023, D-1024.

- Changed (in *Change*): the doc comments of `eatingByItself`, `leftCamp`, `cookingLanded`, `campMinuteStarts`, `livedMinute`, `pickedNext`, `SeenByPick`, `CampLanded`, `campfireAfter`.
- Named only, outside *Change*:
  - `src/browser/sim/types.ts:957-958`, the doc of `CampCharacter`: "While the character is on a map its entry keeps the values it left the camp with" — the dish is now lost on leaving.
  - `foundations/decisions.md:7327` (D-1005), `:11269` (D-1004), `:11316` (D-1009): the *Verification* sentences "No invariant and no test checks …" no longer hold, since `tests/sim/camp-cooking.test.mjs` now checks a dish of the camp not going into a run, a dish eaten last with no program, hunger not stopping a cooking's end, and the count of portions. `:7715` (D-1024) "No invariant and no test checks any part of this decision": the one shared try and what renews it are now tested. `:7698` (D-1023): the dish's minutes at the camp are now tested. The foundation check passes with these as they are.
- Repeat, named only: the test builder `game()` (a team with camp programs and a camp) stands in `tests/sim/camp-minutes.test.mjs`, `tests/sim/camp-together.test.mjs`, `tests/sim/camp-energy.test.mjs` and, in a shorter form of its own, now `tests/sim/camp-cooking.test.mjs`. The place to merge it is `tests/sim/camp-fixture.mjs`, outside *Change*.

## Working copies

`.runs/executor-16/base` (a worktree of the base `e736682f1`, for the timing): removed with `git worktree remove --force` and `git worktree prune`. `.runs/executor-16/` (scripts, saved documents, logs) and `.playwright-cli/`: removed. `.runs/checks/executor-16-console.txt` kept as the skill gives. A first probe script was written as `.runs/executor-16/probe.mjs` and removed. The local game was stopped and the browser closed.

## Reaches beyond the dispatch

`src/browser/sim/world.ts` (the embers' minute), `landing.ts` (how eating and a cooking land), `types.ts` (`Camp`, `CampCharacter`), `character.ts` (`backpackRoom`), `saved-game.ts` (the load of embers), `tests/sim/camp-cooking-pick.test.mjs`, `camp-return.test.mjs`, `camp-minutes.test.mjs`, `data/branches-of-cooking.ts` (the branch id), `data/campfire.ts`, `data/camp.ts`: each to see how the code the slice joins works.

**Unread material:** `.claude/skills/loop2-play/SKILL.md` and the other ranges named were read as given; of `tests/sim/camp-fixture.mjs` the whole. `tests/sim/camp-cooking-pick.test.mjs` whole. `camp-landing.test.mjs`, `camp-minutes.test.mjs`, `camp-return.test.mjs` in part. `landing.ts`, `types.ts`, `world.ts`, `saved-game.ts` in part.

**Searches not found or unclear:** none.
