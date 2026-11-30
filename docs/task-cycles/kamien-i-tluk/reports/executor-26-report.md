# Report - executor of Slice 26 (`make-change`, a slice)

**Status:** done with concerns (the concerns are two stale `Verification` sentences of decisions, below; nothing of the slice is open).

**Slice:** 26 - The editor's pick offers „Uderz” and „Napraw” with their targets. Base `8c14b56f609d4a69e660cd00d2c6104624cc5f0c`.

## Commit

- `0588c760` on `task/kamien-i-tluk` - `test: :white_check_mark: the pick of the rule panel is held for the two verbs of the club ... (D-290, D-363, D-327)`; author address checked (`mariusznn@gmail.com`).

## Files changed (added / removed lines)

| File | + | - |
|---|---|---|
| `tests/view/repair-pick.test.mjs` (new) | 153 | 0 |
| `tests/view/maps-screen.test.mjs` | 76 | 0 |

No module was changed; the view showed everything the Goal names, so nothing is reported as "the view does not show it so".

## What the tests hold

`tests/view/repair-pick.test.mjs`, 5 cases, run on the built game (`dist/`), expected words written out:

1. „Napraw” stands in „Wytwarzanie” right after „Wytwórz” (the group is exactly `Wytwórz`, `Napraw`), „Uderz” stands in „Żywność i walka” right after „Opatrz”, „Napraw” is not among the actions of combat, and each verb is one cell (no `Uderz — …` or `Napraw — …` cell). Held by D-290.
2. „Napraw” has no price at its cell (`actionPriceText(…, "repair")` is null; the cell label is exactly „Napraw”, picked, not greyed, no reason) once the branch „Naprawa” is bought; it is the chosen cell when the held action is „Napraw”. D-363.
3. At its target „Napraw” shows the club as „Tłuk (1 sznur)”, chosen and not greyed, and the stick is no target. D-363 (price at the target).
4. The chosen „Napraw” reads „Napraw — Tłuk (1 sznur)” in the action field. D-363.
5. „Uderz” has no price at its cell or at any target (`actionPriceText` null for the bare verb and for the stick and the club), its cell is exactly „Uderz”, picked, and its targets are „Patyk” (chosen) and „Tłuk”, in that order, with no price in brackets; the field reads „Uderz — Patyk”. D-363 (first sentence) and D-290.

`tests/view/maps-screen.test.mjs`, 1 new case: „the card of Zbocze draws „10 × kamień w plecaku” with the stone's icon and under it the sentence of the minute of the streak, and the card of Las — głębiej draws neither”. It takes the count and the item from `MAPS.slope.solving.backpackItem`, the words from `ITEMS[item].name` and the icon from `ITEMS[item].icon` (the game's data); the sentence is the literal of D-327. It holds, on jsdom: the parts of „Żąda” in order (name, table, the row, the condition sentence), the table holding the streak alone (`passa 8 h`), the row's head text, the icon as a mask with `--icon` of the stone's file and no picture, the sentence in its own line under the head; and for Las — głębiej the part „Żąda” with no row (name, table, condition only) and the sentence of the minute nowhere on the card. Each assertion carries a `decision:` line of D-327.

## Checks (command and exit code)

| Check | Exit |
|---|---|
| `npm test -- tests/view/repair-pick.test.mjs` (5 tests) | 0 |
| `npx eslint tests/view/repair-pick.test.mjs tests/view/maps-screen.test.mjs` | 0 |
| `npx prettier --check tests/view/repair-pick.test.mjs tests/view/maps-screen.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (run after `git add` of the new file; prints `0 errors`) | 0 |
| `npm test -- tests/view/maps-screen.test.mjs` (53 tests) | 0 |

Not run: the full `npm test` (the cycle's run, not mine).

No test failed after the change, so there was nothing to measure on the base.

## The first failing run and the mutations (all restored; `git status` clean after each)

The case of the card of Zbocze was written before any mutation, then:

- Mutation of `src/browser/view/map-card.tsx`: `const hold = holdRow(map);` -> `const hold = holdRow({ ...map, solving: { streak: map.solving.streak } });` (the row dropped from every card). `npm test -- tests/view/maps-screen.test.mjs` exit 1, 52 pass 1 fail, the failing one the new case: `the row stands after the table and before the sentence of the condition: expected [..."maps-card-lines","maps-card-condition"], got [..."maps-card-condition"]`. After `git checkout -- src/browser/view/map-card.tsx` the same command exit 0, 53 pass.
- A first try of that mutation (`{true ? null : (…)}`) stopped the build on `error TS18047` and so proved nothing; it was replaced by the mutation above.
- Further mutations of the same case, each failing only the new case (exit 1, 52 pass 1 fail), restored: the sentence element dropped from the row in `map-card.tsx`; the icon of another item (`ITEMS.stick.icon`) in `holdRow`; the count alone, no item, in `holdRow`'s `text`.
- Mutations of the repair-pick test (each `npm test -- tests/view/repair-pick.test.mjs` exit 1, restored): A `repair` group `crafting` -> `foodAndCombat` (case 1 fails); B repair uses 2 ropes (cases 3 and 4 fail); C `strike` targets by `recipe` instead of `weapon` (case 5 fails); D the cell of `repair` labelled „Napraw (1 sznur)” in `actionPick` (cases 1 and 2 fail); E `case "strike":` added to the pieces of `actionPrice` in `src/browser/sim/program.ts` (case 5 fails). The game was rebuilt on the restored sources (`node scripts/build.mjs`, exit 0).

## Own-work check (WAY-164)

- Requirement most likely unmet: the Goal's addition - the card of Zbocze draws the row **with its icon and the sentence under it** and the card of Las - głębiej draws **neither**, with the item's words from the data. The check: the case above, with the four mutations that drop the row, the sentence, the icon or the item's name; each makes the case fail; the case passes on the restored code. For Las - głębiej the negative half is held by the parts of „Żąda” and the absence of `.maps-card-hold` and of the sentence in the card's text; a mutation that gives that card a row is not run (the first mutation holds the positive half only; the negative half stands on the same assertions in reverse and was read, not mutated).
- The second requirement: „Napraw” price at the target and none at the cell, „Uderz” no price - mutations D, B, E above.

## Walkthrough (`walkthrough.md`)

The change adds two test files' cases and alters no code, no screen and no behaviour a user sees in the running product, so no walk was made.

## Reach beyond the handoff

- `foundations/decisions.md` D-327 (whole entry, lines 10621-10670), for the card's sentence and the quotation of the `decision:` lines; the Goal names the card, not the decision.
- `.the-way/elements/decisions/template.md` ("Verification", the form of a `decision:` line), to write the quotations so that `foundation_check.py` accepts them.
- Code read to write the cases: `src/browser/view/program-editor.ts` (590-920), `src/browser/view/map-card.tsx`, `src/browser/view/map-lines.ts` (`holdRow`), `src/browser/sim/data/actions.ts`, `items.ts`, `skills.ts`, `src/browser/sim/program.ts` (`actionPrice`), `tests/sim/understanding-fixture.mjs`, and `tests/view/program-editor.test.mjs` (the group-order case) and `maps-screen.test.mjs` (helpers, cards of Las and Las - głębiej).
- `git show b6154d93` (named in the handoff).
- The global rule files `rules/scripts.md` and `rules/git.md` (a hook asked for them before the first script and the first commit).

## Concerns

1. **D-327 `Verification` is stale in one clause.** It says that for „the row of the pieces to hold in the backpack, an agent compares a change with the part no test holds”, with the `complies` / `violates` pair about the card of Zbocze. Since `b6154d93` the lines (`holdRow`) are held by `tests/view/map-lines.test.mjs`, and with this slice the drawing on the card is held by a test too. The sentence of the entry is not mine to change (a foundation entry is written only through its skill); the orchestrator may want the clause and the pair removed in the foundation step.
2. **D-290 and D-363 `Verification` say the same of „Uderz” / „Napraw”** (D-290: „For „Uderz” and „Napraw”, an agent compares a change with the part no test holds”; D-363: the price of „Napraw” „no test holds yet”). The new tests hold the placement, the targets and the price of both; those pairs and clauses can be narrowed in the same step. The `decision:` lines of the new tests quote the binding sentences, which stand unchanged.
3. Case 5's order of the targets, „Patyk” then „Tłuk”, is the order of the data (stick before club in `items.ts`), which D-290 lists in that order; a later item whose row carries `weapon` would be inserted by the data's order and make the case fail for that new item, as the case is written to hold the two targets D-290 names. I judged this the wanted behaviour of a test of a decision that names the two targets.

## Choices (with the way rejected)

- The cases of „Napraw” stand in a new file `repair-pick.test.mjs` as the plan's *Change* says, after the shape of `pressure-pick.test.mjs`; the group-order case of `program-editor.test.mjs` is left as it is (it already holds the five groups), and my case 1 repeats the two cells' places on purpose, with the narrower assertions D-290 verification names. Rejected: extending the group case of `program-editor.test.mjs` - the plan's *Change* does not name that file.
- The test of the card takes the count and the item from `MAPS.slope.solving.backpackItem` and reads the name and icon by that item from `ITEMS`; Zbocze is chosen by the id `slope`, as the testing guidelines ask. The sentence is a literal of D-327, not read from `HOLD_SENTENCE`.

## Working copies

None made outside the worktree; the scripts and outputs of the mutation runs stood in `.runs/executor-26/` and were removed (`rm -rf`), with nothing running in the background. The built game under `dist/` was rebuilt on the restored sources.

## Unread material

- `foundations/part_map.md:3-32` (browser-view) - not opened; the files this slice changes are tests of `tests/view/`, which the handoff's guidelines already place with browser-view.
- `.runs/task-cycles/kamien-i-tluk/task-frozen.md:36-36` and `:267-267` - not opened as files; read as the passages the handoff copies word for word.
- `foundations/decisions.md` D-290 (10174-10207) and D-363 (10520-10536) - read whole by those ranges. `guidelines/coding.md`, `guidelines/testing.md` and `guidelines/styleguide-browser-view.md` - read whole (the style guide in 14 reads, to its last line 2149); `src/browser/view/item-target-pick.ts` and `tests/view/pressure-pick.test.mjs` - read whole.

## Searches not found or unclear

none
