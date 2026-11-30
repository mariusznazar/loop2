# Report - executor of Slice 23

**Status:** done with concerns (the browser walk was not performed; see "Walk of walkthrough.md")

**Commit:** `e54597bc` on `task/kamien-i-tluk` (base `7545a468b6749934b930c5a8871b88747842120d`). One commit, by path; nothing pushed.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/gear.ts` | 12 | 5 |
| `src/browser/view/combat-line.ts` | 31 | 5 |
| `tests/view/combat-line.test.mjs` | 116 | 3 |
| `tests/view/gear-words.test.mjs` | 17 | 8 |

## What changed

- `gear.ts`: the `refill` words of the main hand and the pocket hold `REFILL_ITEM_MARK` (`"{item}"`, exported) where the item's name stands: `bierze {item} z plecaka do ręki` / `bierze {item} z plecaka do kieszeni`.
- `combat-line.ts`: `refillWords(action)` keeps its signature and now writes the name of the item the action names (`combatItem` of `sim/program.ts`, name from `ITEMS`) in place of the mark; the chronicle (`chronicle-entries.ts`, not changed) calls it and so reads „Bierze tłuk z plecaka do ręki” with no change of its own. New exported `breakWords(action)` gives „{Przedmiot} pękł” (item's name with a capital first letter), with no actor, the form of D-340's entry; `actionText` pushes it right after the strike's own element when the turn's `broke` is true, so it stands before the next turn's elements and before the encounter's result. Slice 24 can call `breakWords` for the chronicle's entry.
- Tests (written first, seen failing for the expected reason): `combat-line.test.mjs` - the resolved-encounter case names the strike as `{kind: "strike", item: "stick"}`; the pocket-refill case gives `Ucisk` its item; new cases: refill of the club and of the stick in the empty hand, the break after the strike with the stick and with the club (before the result), the break in one turn before the refill of the next. `gear-words.test.mjs` - the paragraph case and the chronicle case name the strike with its weapon; the chronicle case also holds the club („Bierze tłuk z plecaka do ręki”); the pocket case gives `Ucisk` its item. Each test whose break is code going against a sentence carries a `decision:` line (D-340 sentence on the refill, D-147 sentence on the order of actions).

## The choice asked by Slice 9's executor: does the paragraph of a strike name the weapon?

Decision: **no, the paragraph stays „Mag uderza: {stwór} {n}/{m}”**, with the status of the action only. Grounds: D-340 as rewritten gives the weapon's identity in two elements the paragraph now carries - the refill („Mag bierze tłuk z plecaka do ręki”) and the break („Tłuk pękł”) - and D-147 asks only "each action and its outcome in order", with the action's status as for every other action (kick „Kopie”, dodge, „Ucisk”); no sentence of D-340 or D-147 asks for the weapon in the strike's own element. The smallest change is therefore none: the code already read `ACTIONS[kind].status`. Cost if wrong: one more word in the strike's element (the item is in `character.action.item`), one test expectation per strike case. The old expectation „Mag uderza patykiem” in two tests was updated to „Mag uderza” for that reason (the requirement the tests held, a stick named in the strike, is gone with the old kind; D-443 made the strike one action with a target).

## Checks (command, exit code)

| Check | Result |
|---|---|
| `npm test -- tests/view/combat-line.test.mjs` before the code: 3 new cases failed on the assertions (refill named the stick, no break words, no break in order) | exit 1 (expected) |
| `npm test -- tests/view/gear-words.test.mjs` before the code: 1 case failed on the assertion (club refill read as the stick) | exit 1 (expected) |
| `npm test -- tests/view/combat-line.test.mjs` after: 8 pass, 0 fail | exit 0 |
| `npm test -- tests/view/gear-words.test.mjs` after: 7 pass, 0 fail | exit 0 |
| `npm test -- tests/invariants/test_content_identifiers.py` | exit 0 (5 tests OK) |
| `npm run typecheck` | exit 0 |
| `npx eslint` on the four changed files | exit 0 |
| `npx prettier --check` on the four changed files | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `npm test -- tests/view/chronicle-entries.test.mjs`, `chronicle-game.test.mjs`, `end-window.test.mjs`, `tabs-area.test.mjs`, `world-area.test.mjs` (the consumers of `combatText` and `refillWords`) | exit 0 each |
| `npm test -- tests/view/chronicle.test.mjs` (the chronicle's view test the handoff asked to run) | exit 1: 2 fail, 28 pass |

The full gate (`npm test` without a file) was not run, as the handoff says.

**Failing tests and their result on the base** (measured on the base `7545a468` by stashing my change, running, and restoring it):
- `tests/view/chronicle.test.mjs`, 2 cases fail on the base too, with the same errors, and fail after my change with the same errors: "an encounter whose strike refilled the main hand gives one line of it after its paragraph..." (`ACTIONS[undefined].combat` in `refillWords`, from the fixture's former kind `strikeWithStick`) and "a real encounter in which the strike takes a stick into the empty hand gives the line of it among the entries..." (`combatRefusal`, `ACTIONS[undefined].alsoInCombat` from the program's former kind). Slice 24 owns them; not touched.
- `combat-line.test.mjs` (1 case on the base) and `gear-words.test.mjs` (2 cases on the base) fail on the base and pass now; they are failing checks of this slice and are repaired by it.

## Own-work check (section 3)

Requirement most likely not met: "the words of the refill take the item the action takes, for the main hand and the pocket alike, ... the chronicle's entry „Bierze tłuk z plecaka do ręki"" and "the paragraph tells the break right after the strike that caused it" as the *real simulation* produces them, not only as hand-written results (the hand-written cases could agree with each other and with the code and still miss what `resolveCombat` records). Check: a one-off script (`.runs/executor-23/real-encounter.mjs`, removed) played a real map run of Forest deep from the built `dist/` with `newMapRun` and `stepMinute`: three clubs in the backpack, an empty gear, 19 blows already lost by the club, the program „Zawsze → Uderz — tłuk”; then `combatText(run.lastCombat)` and `eventEntry` on its `combatExchange` events. It showed, for seed 1: `... Wilk gryzie: −7 · Mag bierze tłuk z plecaka do ręki · Mag uderza: wilk 12/24 · Tłuk pękł · Wilk gryzie: −7 · Mag zginął w walce.` and the chronicle entry `{"kind":"action","minute":211,"text":"Bierze tłuk z plecaka do ręki","role":"text"}` for the turn with `refill=true broke=true`. So the simulation's turn that refills and breaks reads in the order refill, strike, break; the break's chronicle entry is not given yet (Slice 24).

Mutations considered: the mark left in the text (caught by the refill cases: the expected strings name the item); the stick written in for any item (caught by the club cases); the break put after the result or after the next turn's refill (caught by the break case and the order case); the break written for a turn with `broke` false (caught by the resolved-encounter case, `broke: false`); the break worded with the wrong item (caught by the stick/club table); `breakWords` called for a non-strike (cannot hold `broke` true; not tested, no behaviour to test).

## Walk of `walkthrough.md`

The change alters what a user sees (the paragraph of an encounter and the chronicle's refill line), so a walk is due.

| Case | By what | Verdict |
|---|---|---|
| The paragraph of an encounter and the chronicle's line name the club taken into the empty hand, and the paragraph tells the break after the strike | the real simulation and the real view functions run from the built `dist/` (Node, this computer, Windows 11) | checked, as above; right |
| The same in the chronicle tab and the end-of-run window of the game in a real browser (`npm run local`) | a screen in Chromium | **not checked**: an encounter that refills with a club and breaks it needs a club in the backpack of a real game, which the game gives only through „Wytwórz” after the skill „Wytwarzanie prostych narzędzi” and a rope and a stone, a long play, and a saved game cannot be written in by hand (the save is read strictly, D-206). The tests of the screens that draw the paragraph (`tabs-area`, `end-window`, `world-area`) pass and compose it with `combatText`. |
| Side observation | - | the chronicle's second line for the break is not there yet (Slice 24's); the paragraph's text is unchanged for turns with no refill and no break |

Not checked: the screen in a real browser (reason above); the phone layout (the change is words only, in an element that already wraps: D-147's paragraph in Geist Mono). No screenshot was made or shown (`ui_check.md`: no screen state, role or layout changed). Concern for the orchestrator: if the cycle's walk is to see the words in a browser, it needs a game state with a club (a later slice's walk, or the human's).

## Reaches beyond the handoff

- `guidelines/coding-browser-module.md` and `guidelines/testing.md` read whole as the *Read* names; `foundations/decisions.md` D-340, D-147, D-457 read by the ranges given. D-145 (the break) and D-443 (the strike as one action) were consulted by their names in commit messages and in `types.ts` comments, not read whole; I relied on `types.ts`' `broke` field comment. No decision was needed beyond those the *Read* names.
- `src/browser/sim/program.ts` (`combatItem`, lines 565-571) read to reuse it from the view; the view already imports `sim/program.js` elsewhere (`item-target-pick.ts`).
- `src/browser/sim/combat.ts` and `src/browser/sim/types.ts` read to learn the shape of a turn (`refill`, `broke`).
- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`, `.claude/skills/loop2-play/SKILL.md` (lines 1-120) read for the walk.
- `src/browser/view/chronicle-entries.ts` (the call of `refillWords`, lines ~410-420) was read, not changed: its text follows from the change of `refillWords`.

## Choices made, with the way rejected

1. The refill words carry a mark (`{item}`) that the view replaces; rejected: one string per item in the data (a row per place and item multiplies with every weapon) and splitting the words into two fields (verb and rest) that the view joins (more structure for one use). Cost if wrong: the mark is replaced in one place, so a change of the form is local.
2. The mark is exported by name from `gear.ts` and used by both the data and the view, so the data and the code that replaces it cannot drift apart; rejected: a literal `"{item}"` in both files.
3. The words of the break stand in `combat-line.ts` (`breakWords`), not in the gear data: unlike the refill they do not depend on a place, only on the item. Rejected: a `broken` field in `GEAR_PLACES` or in an item's row. Cost if wrong: moving one literal into data.
4. The `String.replace` call takes a function as the replacement, so a name holding `$` could never be read as a replacement pattern.
5. The strike's element does not name the weapon (above).

## Working copies

The one-off script `.runs/executor-23/real-encounter.mjs` and its output stood in `.runs/executor-23/`; the directory and the scratch outputs `.runs/executor-23-out.txt` and `.runs/executor-23-base.txt` were removed. The check on the base used `git stash` / `git stash pop` in the worktree (no copy of the base was made); the change was restored and committed afterwards. No process is left running.

## Concerns and problems observed

- The comment of `tests/view/combat-line.test.mjs` for the break case says the resolved-encounter case "has none"; harmless.
- The chronicle's own view test, `tests/view/chronicle.test.mjs`, still fails for the former kind `strikeWithStick` (Slice 24).
- The `decision:` quotes of the new tests were copied from D-340 and D-147 and passed `foundation_check.py`.

## Unread material

- `guidelines/styleguide-browser-view.md`: read whole lines 1-959 and 1915-2133 (the rules of roles, tokens, controls, layouts, buttons, menu bar, the chronicle of a map run, the end-of-run window and the list of accounts), and the headings of the rest; **not read**: lines 960-1914 (the rules of the screens Mapy, Wiedza, Postać, the program editor, the window of a rule, the scene of a map run, the body row, the picture band and the section Drużyna), which concern screens and drawings this slice does not touch. The slice changes words in a text-only function and no style.
- `foundations/part_map.md:3-32` and `:34-65` (the parts browser-view and simulation): not opened separately; the files changed are named in the handoff's *Change*.
- `task-frozen.md` passages: read as carried in the handoff (To do 6 and row 16), not opened in the file.
- D-145, D-443: not read whole (see "Reaches").

## Searches not found or unclear

- none of the files named was missing. Unclear: the handoff says `chronicle.test.mjs` "fails now for the strike's kind" - confirmed on the base (2 cases); nothing else.
