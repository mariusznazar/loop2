FAIL caf00d7bfe6a686ecc3840092ec022eb043cb369

# Review of the whole change: the furnace and the sword (3bbc8265..caf00d7b)

Blocking: 1. Minor within the task: 12. Out of scope: 2 findings and 3 lines of Declined to judge.

The change does what the task asks: the furnace, its actions, conditions, tree, discoveries, the sword, the map,
the saved game, the scene, the texts and the balance instrument agree with the task and with the decisions it
writes. One binding sentence of a decision the change did not touch now says the opposite of the product.

## Critical

None.

## Important (blocking)

### 1. D-306 forbids the note that „Dołóż do pieca” shows

- **Place:** `foundations/decisions.md:11841` (D-306); `src/browser/view/rule-picks.ts:98-107` (`TAKE_FROM_BACKPACK` holds
  `feedFurnace`); `tests/view/furnace-pick.test.mjs:123-138`.
- **What:** D-306 lists by name the actions whose targets are taken from the backpack: „Wyrzuć”, „Zapal”, „Skrzesaj”,
  „Zasil”, „Zjedz”, „Opatrz” and „Załóż”. It then says that "at a target of any other action, a target stands with no
  note". The product shows „{n} w plecaku” and „brak w plecaku — reguła poczeka” at the fuels of „Dołóż do pieca”, and a
  new test holds that. „Przekuj” takes its target from the backpack too, shows no note, and stands in no list of D-306.
- **Why it matters:** the code does what a binding decision forbids, and a later agent that follows D-306 would take the note
  out. The behaviour is right (the task wants the feeding shown as „Zasil” is), so the decision is what has to change.
- **Fix:** through `the-way-record-decision`, add „Dołóż do pieca” to the actions of D-306 that take their targets from
  the backpack, and say where „Przekuj” belongs (today: neither, so no note). The two `decision:` lines of
  `tests/view/rule-picks.test.mjs:252` and `:433` quote that sentence whole and must follow it. `rule-picks.ts:93-97` names the
  actions with no note and should name „Przekuj”.
- **Comes from:** slice 25, which added the note and whose executor reported the gap, and a gap of the plan's *Foundation
  entries*, which have no row for D-306.

## Minor, within the task

1. **No test holds that „Przekuj” leaves other worn things alone.** `src/browser/sim/furnace.ts:131` and `:154-155`. The
   mutations that drop `piece.kind === item` from `turnedBack` and from the search for the most worn piece both survive:
   every case of `tests/sim/reforge.test.mjs` holds swords alone in the backpack. The code is right today, but with that
   condition lost a flint worn by half, which the reference program of this very map carries, would be turned into ore.
   One case with a flint worn past half before the sword, and one with only such a flint beside a sword worn little, close it.
2. **No test holds that „Przekuj” excuses a threshold on ore alone.** `src/browser/sim/rule-faults.ts:206-207`. Replacing
   either comparison with `true` survives, so „Przekuj” in a program could silence the mark at a rule that waits for another
   item (D-305) with no test failing. A second assertion with another item than ore in the last case of
   `tests/sim/reforge.test.mjs` holds it.
3. **Stale *Verification* fields.** Many entries the change writes or alters still say "No invariant and no test checks" what
   tests of this change now hold under `decision:` lines: D-993 to D-1001, D-58, D-71, D-24, D-118, D-121, D-144, D-290, D-316,
   D-318, D-344, D-376, D-380, D-466, D-479, D-487, D-496, D-540, D-560, D-622, D-720 and D-956. No part is left unnamed, so
   nothing is missing (WAY-419); a reader takes held behaviour as unprotected. The return step corrects them. This includes the
   Minor findings of reviews 3 (item 1), 9 (item 1) and 18 (item 1).
4. **Comments that say no map holds a furnace.** False since „Zbocze — stary piec” is in the data: `tests/balance/trace.test.mjs:123`,
   `tests/sim/forge.test.mjs:24`, `tests/sim/furnace-conditions.test.mjs:11`, `tests/sim/furnace-discovery.test.mjs:3`,
   `tests/sim/furnace-embers.test.mjs:17`, `tests/sim/furnace-fire.test.mjs:18`, `tests/sim/reforge.test.mjs:21`,
   `tests/sim/saved-game.test.mjs:105-106`, `tests/sim/carried-fields.test.mjs:309`, `tests/view/furnace-pick.test.mjs:3`,
   `tests/view/furnace-status.test.mjs:2`; look at the heads of `tests/sim/furnace.test.mjs`, `tests/view/furnace-terrain.test.mjs`
   and `tests/view/scene-furnace.test.mjs` too.
5. **The full saved document has no furnace.** `tests/sim/saved-game-fixture.mjs:69-74` says the document holds "every optional
   branch the game state has", and `guidelines/coding-saved-game.md` asks for that, while all its map runs hold `furnace: null`
   and `tests/sim/carried-fields.test.mjs:309-311` lists the field as empty in every save. The load of a real furnace is held by
   `tests/sim/furnace-map.test.mjs`, so nothing is unprotected; the sentence of the fixture is untrue.
6. **The head comment of `src/browser/sim/furnace.ts:3-4`** says „Przekuj” "pays no price", while D-999 and `actionPrice` give it
   the price of one sword.
7. **The instrument's first fire ignores the furnace.** `balance/engine.mjs:300-306`. `firstFire`, `healthAtFirstFire` and
   `noFire` count campfires alone, and the trace column `fire=[…]` lists campfires alone. On „Zbocze — stary piec” a run kept
   warm by the furnace is reported as one with no fire. No comparison of D-959 nor the short check reads these fields.
8. **The far strip of the scene is not in D-622** (review 18, item 2). `tests/view/layout-rules.mjs:211-220`: the test leaves the far
   strip out of what may stand over the place of the furnace, and the decision does not say so. One clause in D-622.
9. **The reach test does not catch a character that covers the furnace** (review 18, item 3). `tests/view/scene-props.test.mjs`,
   the case of the reach asserts only `between <= 0` and that the figure is in the frame. The present place is right by the
   screenshots. A bound on the overlap would hold it.
10. **The exact words „już przy piecu” asserted** (review 11). `tests/sim/furnace-walk.test.mjs:79`. No entry of the foundation
    fixes them; `guidelines/testing.md`, „Behaviour, not implementation”.
11. **Two images of „Uderz” have the same arms** (review 17, item 2). `src/browser/sim/data/movements-fight.ts:107-114`. The wind-up
    differs from the next image by the leap and the knee alone. The sword is held well in both; nothing to fix for the merge.
12. **The credits were not seen in the phone layout** (review 8, item 1). `src/browser/view/credit-lines.ts`. The walk of slice 27 has
    a row of the credits with both names, but names no layout for it. Two lines of the shape of those around them and no
    change of a stylesheet, so I expect no fault.

Slice findings that need nothing more: review 3 item 2 is fixed at the head; review 9 item 2 is about a report and slice 27's
walk saw the credits; review 4 M-1 (the load compares the tile of the furnace with the map's data) agrees with
`guidelines/coding-saved-game.md` and with D-213, whose load follows references to the data.

## Out of scope

1. `scripts/drawing-variants.mjs:18`: `RESERVED` lacks the key `furnace` that the drawings page now uses (review 18, item 4). No
   resource has that key today. Outside the task's files; Minor.
2. `tests/sim/carried-fields.test.mjs` takes about 13 minutes alone and grows with each version of the saved game. It was so before;
   this change adds one document. See the long checks below.

## Declined to judge

- A sword the balance instrument makes has the middle numbers and no bonus of its maker (executor 29): D-477 gives this for every
  crafted thing.
- `main` moved since the base: the handoff excludes it.
- „Teren” says „widać od wejścia” at the furnace (`src/browser/view/map-lines.ts:258`): true, and the words are not among those the
  human approved. For the request, not a fault.

## Parts neither checked nor named:

none. The 41 entries the range writes or changes were compared sentence by sentence with the `decision:` lines of the tests and
their *Verification*.

## Checks the product gives this review:

`guidelines/testing.md` was read whole apart from what Unread material names.

- **Mutation testing of the changed functions of `simulation` with StrykerJS** — run, in two runs, with a configuration of my own
  that names only the test files of the furnace, the sword and the code around them (18 and 38 files) in place of all of `tests/sim`,
  because `saved-game.test.mjs` and `carried-fields.test.mjs` would run with nearly every mutation. A survivor here may be killed by
  a file left out. Data files and `carried-save.ts` were left out; `saved-game.ts` was mutated in the reading of the furnace alone,
  not in the whole map run. Survivors on changed lines:
  - real gaps: Minor 1 and 2;
  - killed outside the set: `run.ts:398-402`, the event of the furnace going out, held by `tests/view/furnace-status.test.mjs`;
    `saved-game.ts:1525`, held by `tests/sim/saved-game.test.mjs`;
  - equivalent: `furnace.ts:80` and `:104`, since the refusal that follows covers a missing furnace;
  - not worth holding: `landing.ts:314`, a guard for a fuel gone from the backpack during the feeding, which nothing causes;
    `combat-pieces.ts`, moved with no change by slice 2.
- **Trust boundaries**: `assets/sprites/` by `sprite-file-content`; `src/browser/sim/saved-game.ts` by `save-version` (refusals of a
  furnace missing, foreign, on another tile, with embers beside a fire or impossible minutes); `carried-save.ts` by
  `saved-game-reader`. The workflow, deployment and server files are untouched.
- **Conditions of return of "Not tested on purpose"**: none applies.

## The structure of the code

- The test of the rule of size passes. No function and no file is over the threshold. Raw lines: `program.ts` 1071 to 1048, `landing.ts`
  402 to 489, `run.ts` 886 to 908, `extraction-stock.mjs` 228 to 363, `saved-game.ts` 2125 to 2140 (an exception of D-425),
  `progression.mjs` 1093 to 1105.
- The move of slice 2 (`combat-pieces.ts`) against WAY-365: what moved changes on its own, no file re-exports, the new file uses
  nothing of `program.ts`, and the imports of code and tests were pointed at it. It holds.
- No code without a user, no repeated code worth merging, no untrue name found.

## Changed tests of invariants

`tests/sim/carried-versions.test.mjs`, `carried-fields.test.mjs`, `saved-game.test.mjs`, `saved-game-pieces.test.mjs`,
`saved-game-spells.test.mjs`, `program-closed-lists.test.mjs`, `content-identifiers.test.mjs`, `kept-out-items.test.mjs`,
`map-run-tiles.test.mjs` and the fixture `tests/invariants/program_fixture.py`. Each follows new data or version 35; none is weakened.
`tests/sim/order-data.test.mjs` lays `keepsOut: []` so that the case can bring the ordered thing in; its control stays.

## The walk of slice 27 and the human's condition

The walk covers the requirements left to it, each with a verdict. I looked at the screenshots of both characters standing,
walking and striking: the sword is held by its hilt in each. On a walk the staff stands behind the sword or covers a part of it in
some images; the sword still sits in the hand. The frames of `furnace.png` equal the two drawings the human chose, pixel for
pixel, and `held-sword.png` is the chosen narrow sword. The other movements rest on `tests/view/weapon-hand.test.mjs`, which passes,
and on the review of slice 17.

## The measurement

`trial/results.md`: every comparison of D-959 holds (the narrowest by 4.9 points); the short check of the new map gives 35 %
against 40 % for its opener, so it is harder and can be solved. I repeated no measurement.

## Checks

| Command or method | Exit | Result |
| --- | --- | --- |
| `git rev-parse HEAD`; `.the-way` against its gitlink | 0 | caf00d7b; the same commit |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py 3bbc8265 caf00d7b` | 0 | 182 files |
| `python -B -m unittest tests.quality.test_function_and_file_size` | 0 | 2 tests, OK |
| `npm test -- <file>` for each of the 82 `*.test.mjs` files the range changes | 0 | all 82 pass |
| StrykerJS, run 1 (furnace, world, landing, faults, revealing) | 0 | 3 min 15 s; survivors above |
| StrykerJS, run 2 (program, run, check, combat pieces, understanding) | 0 | 20 min 53 s; survivors above |
| `diff -r` of the `.claude` and `.agents` copies of the two skills | 0 | identical |
| pixels of `furnace.png` against the chosen drawings | — | equal |

Not run: the full gate, by the handoff; so the Python tests of invariants and the browser tests of this head are unchecked by me.
A first StrykerJS run was stopped by me after 5 minutes to leave out `saved-game.test.mjs`.

## Checks longer than 15 minutes

- StrykerJS, run 2: 20 min 53 s with 6 processes; its number of processes is the field `concurrency`.
- The 82 files one after another: about 49 minutes in all. No single file passed 15 minutes; the longest was
  `tests/sim/carried-fields.test.mjs`, about 13 minutes on one core in one process, with no switch seen.

## Reaches beyond the dispatch

- `.the-way/foundations/decisions.md`, WAY-365, as `whole_change.md` asks.
- The chosen drawings in `.runs/project-refinement/piec`, read only.
- `balance/engine.mjs`, not in the range, for what the instrument tells of a fire.

## Working copies

No worktree or clone was made; every check ran in the reviewed worktree and wrote only ignored files, and `git status` is clean. The
directory `.runs/review-whole/` (index, logs, StrykerJS configurations) and `.stryker-tmp/` are removed.

## Unread material:

22 decisions of the index of my selection read whole (the index lists 231 in full): the nine new ones, and D-136, D-187, D-271, D-302,
D-305, D-306, D-307, D-308, D-363, D-367, D-438, D-959 and D-988 as far as their binding text. Of the other changed entries I read
the changed sentences and *Verification*. The rest of the index was searched by the words of the campfire, the weapons, the pickaxe
and the map before this one, for sentences the change makes untrue; I found only D-306.

- `guidelines/styleguide-browser-view.md`: its diff alone; the file was not read whole.
- `guidelines/coding-browser-module.md`: the rules and a part of the examples.
- `guidelines/testing.md`: some rows of the tables of the account routes, which the change does not touch.
- `tests/sim/carried-document-34.mjs`: not read, a frozen document of 2768 lines.
- `plan.md`: *Foundation entries* and slices 1 to 20, with long lines cut; slices 21 to 36 by their reports and their diffs.

## Searches not found or unclear:

- No decision gives the words „już przy piecu” or „widać od wejścia”.
- Whether the walk of slice 27 saw the credits in the phone layout: its report names no layout there.
