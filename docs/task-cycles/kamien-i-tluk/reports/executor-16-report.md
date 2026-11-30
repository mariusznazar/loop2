# Executor 16 report — Slice 16, the saved game's version 13

**Status:** done with concerns

## Commits and files

Commit `a1af2366` on `task/kamien-i-tluk` (base `8ee67cb0`), by path, not pushed.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/saved-game.ts` | 5 | 2 |
| `tests/sim/saved-game.test.mjs` | 722 | 64 |
| `tests/sim/previous-programs.test.mjs` | 44 | 5 |

## What the slice did

- `SAVED_GAME_VERSION` is 13 now. Its doc comment names what version 13 holds: the stone, the rope and the club, the strike as „Uderz — {rzecz}”, the counts of blows, the mark of a broken weapon and „Napraw” among the kinds of `minutesByAction`. No other code had to change. Earlier slices (4 and 12–15) had already written the reading of `wear` and `broke`, and `COMBAT_VERBS` already holds `strike`.
- `tests/sim/saved-game.test.mjs`:
  - The former current document is now `DOCUMENT_V12`, kept as it was. It gets its own test "the document of version 12 is refused as version, whatever its game holds": refused as `version`, the current game under version 12 refused as `version`, and the version 12 game under version 13 refused as `shape`.
  - A new `DOCUMENT` of version 13 is built from it, filling every new optional branch:
    - Counts above 0 for Ala of the team (`{stick: 7, club: 12}`), Ola, the manual map run's character, the earning loop's character and the combat result. Ewa holds none.
    - The first strike of the combat is marked `broke: true`. It took the stick into the empty hand and its eighth blow broke it. The second strike refilled.
    - Ala holds the tree `toolmaking` with a rank of „Mocne wiązanie”, so the club's limit is 25 for her. Every character holds the skill, and the Understanding holds the tree and `repair`.
    - Stone, rope and club are in every backpack. The chest holds 3 stones, 2 ropes and 1 club, and the Understanding holds all three items.
    - `repair: 0` is among the keys of `minutesByAction`. The rope is among what the character entered with.
    - The copy and its base strike with the stick.
  - `HEADQUARTERS` is rewritten at version 13: skills with the tenth skill, counts, and the loop run's stick at 7 (one below 8).
- New crafted cases, each refused whole as `shape`:
  - Counts of blows, at five places (Ala, Ola, the map run's character, the earning loop's character, the combat result): a key that is no weapon (rope, bandage, an item the data lack); the stick or the club missing; the rope in the club's place; an own `__proto__`; a count below 0, fractional, beyond the safe integers, NaN, infinite, text or null; the stick at 8 and at 9; the club at 25 where the rank stands and at 20 where it does not.
  - Counts missing, null, a list or a number. Ala's club at 24 without her rank, and the combat result's club at 24 without the run character's rank.
  - The mark of a broken weapon missing, as text, a number, null or a list; true on „Załóż”, „Ucisk”, a kick or a dodge; the key on an exchange with no action.
  - A strike turn with no item, the rope, the bandage, the former kind `strikeWithStick`, or an extra field.
  - Strike programs (the plan-review addition): at every rule place, the strike is refused with no target, with the rope, stone, bandage, moss, fiber or berry, with malformed identifiers, and with the former kind. The former kind is also refused as the activity going on, and so is „Uderz” with the stick or the club as the activity of a map run or of an earning loop; only `COMBAT_VERBS` refuses that last case.
  - „Napraw”: refused with each item that has no mark of repair, at every place.
  - Backpacks missing a new item, the backpack of version 12, the rope and the club on a tile, the rope entered before the sticks, and the kind of „Napraw” missing, below 0, fractional, text, null or making the sum too large.
  - Ranks of „Mocne wiązanie” and „Naprawa” bought beyond the points, the prices or the tree.
  - Gear: the club in a pocket or in the second hand, the rope in the main hand, the stone in a pocket.
  - `NOT_TARGETS` of the existing verbs gain the new items that are not their targets.
- New tests that load:
  - „Uderz” with the stick or the club in each rule place, and „Napraw” with the club at each place and as an activity.
  - The counts of blows at their edges: 7 of the stick everywhere, 24 of the club with the rank, 19 at Ola without it, no blow lost, a broken club strike, and every strike broken.
  - A test reading back the counts, the broken strike, the new items, the tree and the rank, with written-out expected values.
  - A club in the main hand.
  - A combat backpack of 15 pieces with the new items, every item entered with, and every minute counted to „Napraw”.
- Existing cases changed, each because the data changed:
  - "another combat action among the kinds" uses `strike`. A case for `strikeWithStick` stands beside it.
  - The case of 16 pieces in a combat result and the edge of a full backpack carry the new items. Without them they are refused for the missing keys, not for the capacity.
  - The record tests use `RUN_RECORD_13`.
  - The assertion that the tree of „Opatrywanie” is last now checks the last two trees, `["tending", "toolmaking"]`.
  - The version numbers in the other-version and server-save cases move up by one.
  - The version 11 test no longer asserts that it is the one before the current version; the new version 12 test asserts it.
- `tests/sim/previous-programs.test.mjs`:
  - The table of readable versions gains version 13, and its precondition is 13.
  - The precondition of the up-to-12 translation test now reads "version 12, the last that wrote the former strike, is the one before the current".
  - New case: in a document of version 13, a program with `strikeWithStick` is skipped and named, while programs with the strike with the stick or the club are read.

## Checks

The slice's failing tests measured on the base `8ee67cb0`: `npm test -- tests/sim/saved-game.test.mjs` exit 1, 25 cases failing, as the Goal announced (failing since Slice 3). These are this slice's own checks.

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/sim/previous-programs.test.mjs`, tests written, version still 12 | 1 | 3 fail at their assertion; the new version 13 case got `{ok:false}` |
| `npm test -- tests/sim/saved-game.test.mjs`, tests written, version still 12 | 1 | 37 of 57 fail (the documents of version 13 refused as `version`) |
| `npm test -- tests/sim/saved-game.test.mjs`, after the raise and after prettier | 0 | 57/57 |
| `npm test -- tests/sim/previous-programs.test.mjs`, after the raise and after prettier | 0 | 31/31 |
| `npm test -- tests/sim/rules.test.mjs` | 0 | 6/6 |
| `npm run typecheck` | 0 | |
| `npx eslint` on the 3 changed files | 0 | |
| `npx prettier --check` on the 3 changed files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors; the new `decision:` lines quote D-145, D-379 and D-443 as the check reads them |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 | |
| `npm test -- tests/invariants/test_simulation_inputs.py` | 0 | |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 | |
| `npm test --` `tests/view/previous-save.test.mjs`, `tests/view/account-screen.test.mjs`, `tests/view/judging-cache-page.test.mjs`, `tests/view/game-saver.test.mjs`, `tests/sim/weapon-wear.test.mjs` | 0 each | These read the version constant or make the save's round trip: 46, 133, 6, 25 and 12 pass |

**Invariant tests seen failing.**

- `save-version`: the new and rewritten cases failed before the raise (run above) and pass after it.
- `previous-save-programs-reader`: the version 13 case failed before the raise (`{ok:false}`). With the raise in place I set `lastVersion` to 13 in `previous-programs.ts` for a moment: `npm test -- tests/sim/previous-programs.test.mjs` exit 1, only that case failing. It was restored to 12; the run after it is exit 0.

**Mutations of `saved-game.ts`.** Each was run with `npm test -- tests/sim/saved-game.test.mjs` and restored before the commit.

| Mutation | Exit | First case that failed |
|---|---|---|
| `strikeWithStick` in `COMBAT_VERBS` in place of `strike` (cast past the type check, which otherwise stops the build) | 1 | 25 loads fail: the combat turns of the strike are no turn actions |
| The activity check skipping `strike` | 1 | „Uderz” with the stick as the activity going on |
| `blows > limit` in place of `>=` | 1 | Ala's counts with the stick at its limit of 8 blows |
| The limit read with no skills | 1 | Edge test: the club one blow below the 25 of Ala's rank |
| The mark of a broken weapon refused only on a dodge | 1 | A broken weapon marked on a turn of „Załóż” |

**Not run:** the full gate `npm test`, which is the cycle's run, as the handoff says.

## Own-work check

The requirement my work most likely missed: "the document of version 13 … filling each optional branch", in particular a count above 0 and a broken strike that actually reach the loaded state, rather than a document that only loads. The check is the new test "the document of the current version holds counts of blows, a strike that broke its stick, the three new items and the tree…". It asserts the loaded counts at every place, the refill and broke marks of each turn, the new items in the backpacks and the chest, the Understanding, and the rank. Result: exit 0, and it fails on the base (version refused).

Second risk: a crafted case refused for a reason other than its own. Two cases written for the five items (16 pieces, full backpack) would have been refused for the missing keys alone, so I rewrote them with the new items. The mutation runs above show that the new case catches each named break.

## Walk through the running product

The change alters what a player sees. A save of version 12 is now discarded with the sentence about another version, and saves are written and read at version 13. I followed `.claude/skills/loop2-play/SKILL.md`. Where I checked: Windows 11, `npm run local` at `https://127.0.0.1:58865`, Playwright CLI 0.1.22 (headless Chromium), two made-up accounts at `example.test`.

| Case | By what | Verdict |
|---|---|---|
| A composed state of version 13, sent by `PUT /api/saved-game`, loads after a reload | Browser: page text holds „Agent”, no „uszkodzony” and no „innej wersji” | pass |
| A map run entered on Skraj lasu, saved by the page and reloaded, comes back paused | Browser: „Minuta 7” before the reload, „Minuta 8 (pauza)” after it, no refusal sentence | pass |
| The save the server holds after it is version 13, with the counts, `repair` among the minute kinds and the three items in the backpack | `GET /api/saved-game` read in the page: version 13, revision 3, run and team wear `{stick:0, club:0}`, `repair` present, backpack with stone, rope and club | pass |
| A save of version 12 on a fresh account: the game starts anew with the sentence of another version, and saves a new game at version 13 | Browser: „Zapis pochodził z innej wersji gry i nie dał się wczytać. Zaczynasz od nowa.” and an empty team; `GET /api/saved-game` gives version 13, revision 2, no characters | pass |
| Side observation | `playwright-cli console error`: no line beginning `uncaught` or `saved-game-load` | nothing found |

**What I did not check:**

- Whether the version 12 save landed in the previous-save slot. The `previous-save` view tests cover that, and the accounts had no previous-save privilege.
- A state with counts above 0 or a broken weapon in the browser. Composing one needs a combat; the simulation tests cover it.
- The phone layout, which this change does not touch.

Nothing fell wrong, so nothing was corrected.

## Choices and adaptations

- **No claim about the new tree in the comments.** The plan's Goal says the new tree is one "which a saved game with its actions already discovered would never get (D-195)". By my reading of `newlyRevealed` in `src/browser/sim/understanding.ts:421-438`, that does not hold for „Wytwarzanie prostych narzędzi”. The tree enters with the pair „Wytwórz — sznur” when the rope is newly revealed, and the rope is an item no version 12 game holds, so a loaded version 12 game would still get the tree when it gathers fiber. I have not run this; it is a reading of the code. So the version comment and the test comments give the shape's changes as the reason for the raise, and make no claim about the tree. Way rejected: copying the Goal's sentence into the comment. Cost if I am wrong: none to behaviour, only a missing reason in a comment.
- **The record holds `repair: 0`, not minutes of repair.** Ala holds one point of the tree, spent on „Mocne wiązanie”, and „Naprawa” costs 3. With the three thresholds of the tree she cannot hold both, so minutes of repair would have described a game she could not play. Way rejected: buying „Naprawa” instead of the binding, which would have lost the rank-raised limit of the club, the reading that depends on skills.
- **The version 12 document is built by spreading the shared constants, as the earlier documents are.** `DOCUMENT_V12` is the former `DOCUMENT` unchanged, and `RUN_RECORD`, `LAST_COMBAT` and `COPY_BASE` stay untouched. The version 13 parts are new constants (`RUN_RECORD_13`, `LAST_COMBAT_13`, `struckWithStick`, `runWorn`, `withNewItems`).
- **Small mismatch:** `saved-game.ts` needed no change in reading, only the version and its comment. The plan's *Change* names the file, and the version is all it took.

No invariant test was changed other than by adding cases and updating its version preconditions.

## Reach beyond the handoff

| What | Where | Why |
|---|---|---|
| D-145 | `foundations/decisions.md:7149-7177` | Its sentences for the counts and the limit, as `decision:` lines |
| D-379 | `foundations/decisions.md:7689`, the paragraph of the tenth skill's branches | The limit of the club raised by „Mocne wiązanie”, and the thresholds and prices |
| D-443 | Quoted only as the existing test lines quote it | |
| `src/browser/sim/wear.ts`, `run-record.ts`, `data/items.ts`, `data/skills.ts`, `data/actions.ts`, `data/archetypes.ts`, `understanding.ts` (lines 320-470), `previous-programs.ts`, `types.ts` (by the branch diff) | | To build a document the load admits |
| `.claude/skills/loop2-play/SKILL.md`, `walkthrough.md`, `tests/quality/eslint-size-rules.mjs` | | The walk; and the rule of size, where `saved-game.ts` is the one file exception and no function grew |
| `.the-way/elements/common/foundation_check.py:951-990` | | How `decision:` lines are matched |

## Working copies

- `.runs/executor-16/` held the outputs of the test runs, the local start's log and the commit message; removed.
- `.playwright-cli/` held the composed states, the senders and the snapshots; removed.
- The local start was stopped with `npm run local:stop` ("Local starts stopped: 1"), and the browser closed. Its database under `.runs/local-start/` is the product's own file, which the next start removes.
- No process is left running.

## Problems observed

- Tests outside this slice still hold `{ kind: "strikeWithStick" }` as an action of today. I did not run them; they are not reached by the version.
  - `tests/view/chronicle.test.mjs:314,346`
  - `tests/view/combat-line.test.mjs:38`
  - `tests/view/gear-words.test.mjs:128,157`
  - `tests/sim/combat.test.mjs:542`

  Whether they fail, and which slice repairs them, I did not check.

## Unread material

- `foundations/decisions.md` D-145 and D-379 were read only in the parts named above.

Everything the handoff names was read whole: the guidelines (`testing.md` in three reads), the part map range, D-206, D-213, D-401, D-195, both invariants, the task passage, `saved-game.ts`, both test files, `previous-programs.ts`, and the method files `SKILL.md`, `slice.md` and `walkthrough.md`.

## Searches not found or unclear

- I found no hard-coded saved-game version in other files: a grep of `src tests scripts balance` for `version: 1x` and `SAVED_GAME_VERSION` shows only uses relative to the constant.
- The Goal's claim about the new tree is unclear against the code, as "Choices" gives.
