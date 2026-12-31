# Report — executor of Slice 1

## Status

done with concerns. The concern is one proof left to the orchestrator (the `sweep` of a rebuild of the simulation) and tests whose assertions the new decisions contradict, listed below for later slices.

## Commits (on task/tusze-i-mieso, base 14227a1ff, not pushed)

- bddf0234e `test: :white_check_mark: quote the decisions of places and carcasses as they stand`
- 46358e34e `refactor: :recycle: read what a camp action takes from its price and keep one reckoning of room`

## Files changed (added / removed)

- guidelines/coding-simulation-module.md +0 -1
- src/browser/sim/camp-landing.ts +2 -4
- src/browser/sim/camp-pick.ts +6 -4
- src/browser/sim/waited-things.ts +15 -29
- src/browser/view/backpack-badges.ts +2 -2
- src/browser/view/run-screen.tsx +4 -4
- tests/balance/progression-feed.test.mjs +3 -3
- tests/sim: camp-cooking-pick +2 -2, camp-programs +1 -1, cooking-tree +1 -1, data +3 -3, fed-map +1 -1, flow +1 -1, free-places +2 -2, gather +6 -6, judging +1 -1, kept-out-items +2 -2, loop +1 -1, loot +5 -5, saved-game +3 -3, skills +3 -3, strong-back +1 -1, traits +14 -14, trip +11 -11, waited-things +2 -2 (each `.test.mjs`)
- tests/view: branch-picks +2 -2, camp-programs +1 -1, chest-lines +1 -1, chest-pieces +2 -2, end-window +2 -2, headquarters-screen +3 -3, item-badges +5 -5, rule-picks +2 -2, run-header +2 -2, run-screen-phone +1 -1, send-card +4 -4, trip +1 -1, world-goods +3 -3 (each `.test.mjs`)

No file of tests/browser/ quoted a changed sentence. In the tests only comment lines changed (90 quotes by a replacement script run once, and two header comments, in chest-pieces and world-goods, that named the counter `{pieces}`).

## What was made

- `waited-things.ts`: the switch over kinds is replaced by `thingsUsed`, which reads the pieces and the tool of `actionPrice` and the row's `needsInBackpack` (the lantern, which no price names).
- `camp-pick.ts`, `chestRefusal`: the room is `chestRoom` of the chest after all the pieces leave, lacking ones counted as taken, which keeps the order of reasons.
- `camp-landing.ts`: the room for a cooking's portions at its end is `chestRoom`, its own formula gone.
- The backpack counter names places (identifier and comments); no string on screen changes.
- The line of `takenBy` left the list of places in the guideline. I found no separate note there on `takenBy`: that line is the only mention in the file and in the repository.

## Checks

Run through the shared queue on the final working tree, after `npm ci` (in the background through the queue, exit 0):

- `npm test -- tests/sim/waited-things.test.mjs` 0
- `npm test -- tests/sim/camp-pick.test.mjs` 0
- `npm test -- tests/sim/camp-landing.test.mjs` 0
- `npm test -- tests/sim/camp-cooking-pick.test.mjs` 0
- `npm test -- tests/sim/free-places.test.mjs` 0
- `npm test -- tests/invariants/test_new_mechanic_entries.py` 0
- `npm test -- tests/sim/import-cycles.test.mjs` 0
- `node --test --test-concurrency=2 <the other 29 changed test files>` 0 (753 tests, 753 pass, 0 skipped)
- `npx prettier --check <changed src and tests>` 0; `npx eslint <changed src and tests>` 0
- `python -B .the-way/elements/common/foundation_check.py` 0 ("0 errors"; 90 quote errors before the change)
- `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'takenBy'`: nothing found (exit 123, as xargs gives for no match)

No test was written first and no invariant test was added or changed: the slice keeps behaviour and existing tests hold it. No full gate, no browser. No command ran longer than 15 minutes. No trial break of code.

## Left to the orchestrator

`guidelines/coding-simulation-module.md` and AGENTS.md ask of a rebuild of the simulation an identical `sweep` before and after (`.claude/skills/loop2-balance/SKILL.md`, "A rebuild of the simulation"): every reference program on seeds 1-500 on the base 14227a1ff and on the change, with the same flags, the `--out` files identical by `cmp`. Form of one run: `npm run --silent balance -- sweep --map forestLair --program forestLairClub --seeds 1-500 --ranks secondSkin=1,strongerSpark=3,pressure=1 --gear mainHand=club,pocket1=bandage,pocket2=bandage,pocket3=bandage --chest stone=1 --out .runs/<side>/forestLairClub.json`; the flags of the other programs come from the rules of that section. I did not run it. The slice's Checks do not name it. My reading, not verified in the instrument's code: `sweep` plays map runs, while the simulation code changed here is camp code and the camp's waiting lines, so it may exercise none of it. The probe below is the direct evidence for the two rebuilt readings.

## Own-work check

Requirement most likely to be missed: "the game plays as before" for the two rebuilt readings. Probe `reports/executor-1-probe.mjs` (run as `node .runs/executor-1/probe.mjs` on the built game; its imports are relative to that directory): old and new list of things taken over every camp action, target and four skill sets: 168 compared, 0 differ; old and new `chestRefusal` around and over the capacity, with lacking and left pieces: 3040 compared, 0 differ.

## Tests whose assertion contradicts a new sentence (assertions kept)

- Slice 5 (screens), D-188 now says „najwyżej {n} miejsc”, the assertions say „sztuk”: tests/view/send-card.test.mjs, trip.test.mjs, run-header.test.mjs, end-window.test.mjs, entry-warnings.test.mjs, order-maker-warning.test.mjs, run-header-phone.test.mjs. The product text also still says „sztuk”.
- Slice 14, D-992 now puts „Opraw” last on the camp's action list: tests/sim/camp-programs.test.mjs ("the cooking actions close the camp's action list", `slice(-3)`) and tests/view/camp-programs.test.mjs (the exact cells of the camp pick).
- Slice 12, D-290 now puts „Opraw” before „Nakarm”: tests/view/rule-picks.test.mjs (the exact cells of the group „Żywność”).

These three are by my reading of the assertions beside the replaced quotes, not a search of every assertion of the repository.

## Walk

The slice alters no behaviour a user sees: the lines of a waiting loop, the refusals of the camp and the backpack counter give the same words and numbers, so there is no walk.

## Other places that state what changed

Searched `takenBy` (only the guideline line, removed), `{pieces}/{cap` and `{pieces} / {cap` (the two header comments of tests/view, changed; backpack-badges.ts and run-screen.tsx, changed), `chestCapacity` in src/browser/sim (camp-landing.ts changed; `trip.ts` holds `chestRoom`; `chest-leave.ts:23` bounds a setting, not a room). The exact forms above stand nowhere in src/browser/view after the change.

Repeat named, not merged (outside the Goal): `lightingRefusal` in `src/browser/sim/camp-pick.ts:201-205` reads the needed tool as `backpackToolKind ?? needsInBackpack`, which the price also tells in part.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md` (the method's row), `.the-way/elements/decisions/template.md`.
- New text of each decision a failing quote cites (D-952, D-992, D-479, D-1092, D-64, D-50, D-376, D-65, D-188, D-1290, D-187, D-244, D-306, D-184, D-311, D-290, D-515, D-1004), to write the replacements.
- `src/browser/sim/trip.ts` (parts), `cooking.ts`, parts of `action-targets.ts` and `skills.ts`: the functions the two readings call.
- `src/browser/AGENTS.md`, `guidelines/styleguide-browser-view.md` ("When to read", "The screen of a map run") and `guidelines/coding-browser-module.md` (start of "Rules"), since two view files changed.
- The head of the task document (lines 1-50, opened by a command that printed more than asked), `scripts/test.py`, `scripts/test-node-file.mjs`, `.runs/heavy/heavy.py`, the balance skill section, assertions beside some replaced quotes.

## Working copies

`.runs/executor-1/` (dump, replacement and edit scripts, check logs, probe) under the worktree; removed. The probe is kept as `reports/executor-1-probe.mjs`. `node_modules/` and `dist/` made by `npm ci` and the builds stay, as files of the product's tools.

## Unread material

- `tests/invariants/test_new_mechanic_entries.py`, `action-price.ts`, the three guidelines: read whole.
- `tests/sim/waited-things.test.mjs` and the foundation ranges of the slice's *Read*: read.
- `src/browser/sim/trip.ts`: read lines 1-75 and 190-230 only.

## Searches not found or unclear

- "The note there on `takenBy`": no note apart from the list line was found.

## Choices

- `thingsUsed` adds `needsInBackpack` of the row to the price; rejected: putting the lantern into `actionPrice`, which would change what a price means; cost if wrong: small, one function.
- The room in `chestRefusal` counts lacking pieces as taken (negative entries in a temporary count); rejected: `withoutCounted`, which would turn „missing” into „full” on a full chest; cost if wrong: none seen, the probe compares both.
- camp-cooking-pick.test.mjs: the two equal old quotes got different new sentences (the fire sentence at the fire test, the hunger sentence at the hunger test).
- Quotes of D-188 now hold „miejsc” while the assertions below them hold „sztuk” until Slice 5.
- Styleguide read by two sections rather than whole, for a change of names and comments with nothing on screen.
