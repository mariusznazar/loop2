# Report — Slice 9, the mage makes a lantern (stage `executor`)

**Status:** done with concerns

The concerns: at the camp the making does not yet ask for nature energy at its start (Slice 13), and two comments outside *Change* still speak of the energy as a spell's alone.

## Commit and files

`817ca86c` feat: :sparkles: let the mage make a lantern for 6 sticks, 2 fibres and 40 nature energy; `c05445ac` test: :white_check_mark: name the decisions the lantern's tests hold (base `e6dfff2b`, branch `task/kucharz`).

| File | Added | Removed |
|---|---|---|
| `assets/icons/lantern-flame.svg` (new) | 1 | 0 |
| `src/browser/sim/data/icon-credits.ts` | 5 | 0 |
| `src/browser/sim/data/items.ts` | 47 | 3 |
| `src/browser/sim/data/skills.ts` | 6 | 1 |
| `src/browser/sim/pieces.ts` | 2 | 1 |
| `src/browser/sim/program.ts` | 22 | 9 |
| `tests/sim/former-names.test.mjs` | 1 | 0 |
| `tests/sim/lantern.test.mjs` (new) | 193 | 0 |
| `tests/view/icon-credits.test.mjs` | 2 | 0 |

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/sim/lantern.test.mjs`, written first, before the code | 1 (7 of 7 failing) |
| the same, after the code | 1 (6 pass, the meeting of the cook fails) |
| the same, after the test's events got the finished exploration | 0 (7 of 7) |
| `npm run typecheck` | 0 |
| `npm test -- tests/sim/former-names.test.mjs` | 0 |
| `npm test -- tests/view/icon-credits.test.mjs` | 0 |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `npx prettier --check src/browser/sim tests/sim tests/view` | 0 (after one `--write` of the new test) |
| `node --test --test-concurrency=2` on `tests/*.test.mjs`, `tests/sim/`, `tests/view/`, `tests/balance/`, through `heavy.py` | 8585 tests, 77 fail |

The two invariants' tests were also seen failing once, each on a break made for a moment and restored with `git checkout`: `npm test -- tests/view/icon-credits.test.mjs` with the lantern's credit renamed away, exit 1 („credit-lines: no credit for the icon lantern-flame”), then 0; `npm test -- tests/invariants/test_icon_file_content.py` with `onload="x"` in the new icon, exit 1 („lantern-flame.svg holds the attribute onload on <path>”), its passing run being the one in the table.

After the second commit: the new test 7 of 7 (exit 0), `foundation_check.py` 0 errors (exit 0).

The one failing run of the new test after the code was a fault of the test: a meeting enters only through a finished exploration or „Wyczuj”, and the test gave the tile event alone.

The large run took about 18 minutes (`duration_ms` 1082155). It ran in 2 test processes, as the handoff sets; `--test-concurrency` is its switch for more. It was made to see what the new item breaks and is no check of the slice.

Not run: the full gate (CI is the gate), the other Python tests of `tests/invariants/` and `tests/quality/`, `tests/browser/`.

### The 77 failures

All 77 stand in files the slice's *Goal* names as left failing. The 15 files that failed were run on the base `e6dfff2b`: 425 tests, 425 pass, so each failure comes from this slice.

| File | Failing | Repaired by |
|---|---|---|
| `tests/sim/content-identifiers.test.mjs` | 1 | Slice 14 |
| `tests/sim/carried-fields.test.mjs` | 1 | Slice 15 |
| `tests/sim/saved-game.test.mjs` | 35 | Slice 16 |
| `tests/sim/saved-game-camp.test.mjs` | 5 | Slice 16 |
| `tests/sim/enchanted-piece.test.mjs` | 2 | Slice 17 |
| `tests/sim/furnace-walk.test.mjs` | 1 | Slice 17 |
| `tests/sim/saved-game-extracted-here.test.mjs` | 1 | Slice 17 |
| `tests/sim/saved-game-made-here.test.mjs` | 3 | Slice 17 |
| `tests/sim/saved-game-meal.test.mjs` | 2 | Slice 17 |
| `tests/sim/data.test.mjs` | 6 | Slice 18 |
| `tests/sim/pieces.test.mjs` | 1 | Slice 19 |
| `tests/sim/repertoire.test.mjs` | 1 | Slice 19 |
| `tests/view/icons.test.mjs` | 14 | Slice 24 |
| `tests/view/action-suggestion.test.mjs` | 1 | Slice 24 |
| `tests/view/program-editor.test.mjs` | 3 | Slice 25 |

I read the failure text of the three of `program-editor.test.mjs` (a new „Latarenka” row in the picks); for the other files I did not read each failure, and rest on the *Goal*.

## Own-work check

Requirement most likely missed: a game that holds a lantern is saved and loaded, since the new kind of number goes through the saved game, whose tests are left failing until Slice 16. Check: a probe that put one lantern with 360 minutes and wear 12 into the chest, then `loadSavedGame(savedGame(withSaveTime(state, …)))`. Result: loads, the piece comes back as it stood; a club beside it as the control does too. No change to `saved-game.ts` was needed for a save of the current form. A save made before this change, with no `lantern` key in its counts, is the carrying of Slices 15–17 and was not probed.

## Walk

The change alters what a user sees: a new item, its icon and credit, and „Wytwórz — Latarenka”.

| Case | By what | Verdict |
|---|---|---|
| „Autorzy grafiki” holds the lantern's line with title, Lorc, its page, CC BY 3.0 and the change | login card of `npm run local`, `playwright-cli` headless, `https://127.0.0.1:55796`, Windows 11; text and links read from the page | holds: „latarenka: „Lantern flame icon”, Lorc, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)”, both links |
| the icon file is served | `fetch('/icons/lantern-flame.svg')` in that page | 200, `image/svg+xml` |
| side observation | the same page | the cook's line stands beside it, in the same form |

What I did not check: how the icon looks in the game (no screen showed it in this walk); the making in a map run and at the camp, the chest tile and details, the reveal at the meeting on screen — To do, item 5, left to Slice 23 by the *Goal*; the words of the piece's minutes come with Slice 20. No screenshot was made. The local start was ended with `npm run local:stop`.

## Choices

- The property of its own is `lamp: { minutes: 360 }` with `drawn: { minutes: "fixed" }`; `pieces.ts` reads it as a fourth group of numbers, limit `minutes`. Rejected: the name `lantern`, which would put an item's identifier into code outside the data; reusing `clothing`, which would let the lantern be worn, patched and enchanted. Cost if wrong: a rename in two files.
- The energy of a making is `recipe.natureEnergy`, read by `natureEnergyCost` and `actionPrice`. So the refusal, the end of the making and the price the views read needed no change in `landing.ts`. Rejected: a branch in each of them.
- Description, written by me since the task gives none: „Latarenka, którą postać bez energii natury rozpala ognisko.” Cost if wrong: one string.
- Forms of the name: „latarenkę”, „latarenką”, „latarenki”, „latarenek”. No `genitive` was given, since no price holds a use of the lantern; Slice 10's words of a lacking tool may want „latarenki”.
- The icon is prepared as the others: the black background path removed, the fill `#f4f4f5`, no newline at the end.

## Concerns

1. At the camp, „Wytwórz — Latarenka” can be written into a program now, and `camp-pick.ts` (`materialsRefusal`) does not ask for nature energy, so a making there starts without it. This is Slice 13's *Goal*. I read the pick only; I did not run the camp.
2. Two comments outside *Change* are now narrower than the code, see below.

## Other places that state what changed

Searched: the lists of the numbered properties of an item (`weapon`, `clothing`, `shield`, `tool`), comments that say the nature energy is a spell's price, and the readers of `grownBy` and `flameSpell`.

- Changed: `src/browser/sim/data/items.ts` (the doc of `PieceNumberName`), `src/browser/sim/pieces.ts` (the doc of `wearLimit`), `src/browser/sim/program.ts` (the docs of `actionPrice`, `actionRefusal`, `energyRefusal`).
- Named only, outside *Change*: `src/browser/sim/data/actions.ts:150` („The name of the nature energy a spell costs…” — the making of a lantern costs it too); `src/browser/sim/landing.ts`, the doc of `finishUse` („with a spell's price in nature energy taken together with its pieces” — the price of a making too).
- D-469, D-479, D-1016 and D-1017 already say what the code now does.

## Reach beyond the dispatch

- `src/browser/sim/data/archetypes.ts`, `revealing-events.ts`, `understanding.ts`, `saved-game.ts`, `run.ts`, `camp-pick.ts`, `rule-faults.ts`, `view/item-target-pick.ts`, `view/knowledge-facts.ts`, `tests/sim/flint.test.mjs`, `archetype-reason.test.mjs`, passages only: to see where the energy, the reason, the meeting and a piece's numbers are read.
- `foundations/environment_facts.md`, the two title facts: the test writes the title out.
- `.claude/skills/loop2-play/SKILL.md:1-115`: the walk.

## Working copies

`.runs/executor-9/` held a worktree of the base `e6dfff2b` (`base/`, its `node_modules` a junction, removed first as a link so that the worktree's own `node_modules` stayed), the run logs and the probes. The worktree was removed with `git worktree remove --force` and pruned; the directory and `.runs/executor-9.log` were removed. No remainder. `.playwright-cli/` holds what the tool wrote itself.

## Unread material

- D-560, D-479, D-1017, D-1016, D-469, D-471: each read from its start through the first 2500 characters of its fields from *Scope* on; the longer *Rejected* of D-560, D-479 and D-469 is cut there.
- The guideline files, D-27, D-474 and the three invariants were read whole, the guidelines and D-27 after the first commit; no change of the code came from that reading.

## Searches not found or unclear

- none
