done with concerns

# Executor report: slice 7 — the player puts a chosen piece of the chest on

Branch `task/przedmioty-jako-egzemplarze`, base `73b3a41b`, pin `.the-way` at `45802dc2`.

## Commits

- `4890491a` feat: :sparkles: the pick of a slot lists each piece of the chest that fits, a put-on takes the piece the player chose, and a take-off or an exchange puts the piece into the chest as its last (D-461, D-474, D-460, D-463)

## Files changed

- `src/browser/sim/gear.ts`: about 154 lines changed (the file's diff does not split added and removed lines per function).
- `tests/sim/gear-pieces.test.mjs`: new, 199 lines, 9 cases.
- `stryker.config.json`: +1 (the new test file in `tap.testFiles`, the rule every slice keeps).
- `tests/sim/weapon-wear.test.mjs`: +2 (one import, one `gearPieces` line in a fixture). Outside the slice's Change list; see Reach.
- `tests/sim/weapon-wear-runs.test.mjs`: +5 −1 (one fixture gets its club piece). Outside the slice's Change list; see Reach.
- `pieces.ts` is unchanged.

## Checks (command, exit code)

- Written first, on the branch head before any code: `npm test -- tests/sim/gear-pieces.test.mjs`, exit 1. 7 of 9 failed on assertions (no module-missing failures). The 2 that passed: the stick and bandage counts, and the exchange count, which the base already counted. Log: `.runs/executor-7/gear-pieces-before.log`.
- `npm test -- tests/sim/gear-pieces.test.mjs` after the change: exit 0, 9 of 9 pass.
- `npm test -- tests/sim/gear-acts.test.mjs`: base exit 0; after the change exit 0.
- `npm test -- tests/sim/gear-state.test.mjs`: base exit 0; after the change exit 0.
- `npm run typecheck`: exit 0 (after the change and after formatting).
- `npm test -- tests/quality/test_mutation_test_selection.py`: exit 0.
- `npm test -- tests/quality/test_node_test_selection.py`: exit 0.
- `npx prettier --check` on the changed files: exit 0. `npx eslint` on the changed `.ts`/`.mjs` files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: first run exit 1 with 6 quotation errors in my test (quotes that did not start a sentence of the decision); rewritten; final run exit 0, "0 errors".
- Focused tests that call the acts, after the change: `tests/sim/gear-transfer.test.mjs` exit 0; `tests/sim/weapon-wear.test.mjs` exit 1 on the first run, exit 0 after the fixture change (base exit 0); `tests/sim/weapon-wear-runs.test.mjs` exit 1 on the first run, exit 0 after the fixture change (base exit 0); `tests/view/character-gear.test.mjs` exit 0; `tests/view/character-gear-pick.test.mjs` exit 0; `tests/view/judging-cache-gear.test.mjs` exit 0; `tests/balance/campaign.test.mjs` exit 0; `tests/balance/cli.test.mjs` exit 0.
- Mutations (the code restored after each, checked with `cmp`): the held club put at the front of the chest instead of the last place, exit 1 (caught); the gear-change count not raised, exit 1 (caught); the chosen place ignored, exit 1 (caught).

Not run: the full `npm test` (the orchestrator's), the Stryker mutation run on `gear.ts` (not in the Checks), the browser screen check and the walkthrough (see Own-work check).

## Choices I made, with the way rejected and its cost

- `putOnPiece(state, characterId, slot, item, place?)`: `place` is the index in `team.chestPieces`. Rejected: passing a piece value and matching it with `samePiece`. Cost of the index: it is valid only for the state it was read from; the view passes it straight from `gearPick`.
- `GearOption` is a union. A counted kind keeps the exact shape `{ item, count }`, so the existing `deepEqual` cases still hold. A piece option is `{ item, count: 1, piece, place }`. Cost: on screen each club reads "1 × Tłuk" until slice 11.
- Option order: walking the data's kinds in order, a counted kind contributes one option, and a piece kind contributes one option per chest piece of that kind in chest order. Rejected: all piece options after all counted ones. Cost of my order: it differs from that only where a counted kind sorts after a piece kind in the data; the data has one piece kind today.
- A put-on with a `place` that holds no piece of the kind is refused as `notInChest`. A kind named alone with a count of 1 or more and no piece in the chest throws. Rejected: refusing that case too. Cost: a fault in the state crashes the act rather than showing a refusal; the same fault throws in the existing take-off and strike paths.
- A put-on and a take-off now also update `gearPieces` and `chestPieces`. Before, `acted()` moved counts only, which is the gap the slice 6 report named.
- `acted()` takes `next: Pick<Character, "gear" | "gearPieces">` and `chest: Pick<Team, "chest" | "chestPieces">` instead of the pieces alone. Private function.
- New private helpers in `gear.ts`: `placeOfKind`, `chestOptions`.

## Own-work check

- Requirement: the pick lists each chest piece that fits as its own option in arrival order; a put-on takes the piece chosen, or the first of the kind; the piece the slot held goes to the chest last; a take-off puts its piece last; each put-on, exchange and take-off counts one gear change; a loop's held piece goes to no chest.
- Check: the 9 cases of `gear-pieces.test.mjs`, the three mutations above, and the existing gear tests.
- Result: all pass. The loop case covers a put-on only; a take-off in a loop is covered by the existing `gear-acts` cases on counted kinds, not by a piece case.

## Concerns

1. Walkthrough and screen check not performed. The change alters what the pick screen shows: two clubs in the chest now appear as two cells, each "1 × Tłuk", where one cell showed "2 × Tłuk". `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` both apply and need a browser run of the product, which I did not do. Choice for the orchestrator: (a) run the walk and the screen check now, or (b) run them after slice 11, which makes the screen use the chosen piece, and record that the screen is unchecked until then.
2. Duplicate React keys. `src/browser/view/character-gear.tsx:160` renders `key={item}`. Two club cells share the key `club`, which React warns about and which can misplace cells on re-render. The compile is unaffected. Slice 11 must key by piece.
3. Balance instrument regression (read, not run). `balance/campaign.mjs:199-212` builds the chest from counts alone and calls `putOnPiece` for each gear item. A `--gear mainHand=club` run now throws `pieces: the chest holds no piece of club`, where before it moved the count only. Slice 9 owns the balance instrument. I did not change `balance/`, since it is outside the slice's Change list. The campaign and cli tests pass.

## Reach beyond the handoff

- `.the-way/task-cycle/change/walkthrough.md` (read in full): concern 1.
- `.the-way/task-cycle/change/ui_check.md` (read in full): concern 1.
- `src/browser/view/character-gear.tsx` (read the pick usage at lines 150–175 and 225–250): to check that the union compiles for `({ item, count })` and to find the `key={item}` at line 160 (concern 2).
- `balance/campaign.mjs` (read lines 196–216): found by grepping `putOnPiece`; concern 3.
- `tests/sim/weapon-wear.test.mjs` (fixture at lines 140–160 and test at 363–375) and `tests/sim/weapon-wear-runs.test.mjs` (`game` at 74–86, test at 278–300): both failed after the change, since their fixtures held a club by count alone. I gave the club its piece, per the handoff's note on count-only holders (slice 4). I left the assertions as they are. The base passes both on the base file (checked by putting `git show 73b3a41b:src/browser/sim/gear.ts` in place for one run, then restoring my version with `cmp`).
- `src/browser/sim/character.ts` (`copyPiece`, `fitsSlot`, `newGearPieces`) and `src/browser/sim/types.ts` (`Team`, `Character`, `GearPieces`, `Chest`, read by grep): to check shapes.
- `tests/sim/understanding-fixture.mjs` (helpers `newKnowingGame`, `withEdgeSolved`): the fixture of the loop case.
- `tests/quality/eslint-size-rules.mjs` (read by grep for `FUNCTION_LIMIT`, `FILE_LIMIT`): `gear.ts` is 310 lines before my change and stays under 800.
- `foundations/decisions.md` D-474 at lines 13279–13292: row 5 of the plan's table, not in the Read list but named by the handoff's table.
- `guidelines/coding.md` and `guidelines/coding-simulation-module.md`: read in full (named by the handoff for coding).

## Unread material

- `guidelines/testing.md`: read lines 1–355 only; lines 356–510 unread. These cover the test-file gate and the mutation tooling, which I checked through the two selection tests and Stryker's config.
- `tests/sim/gear-acts.test.mjs`: read in part (lines 1–58, 100–120, 190–200, 325–386, plus grep hits); the rest passes as run.
- `tests/sim/gear-state.test.mjs`: not read; run only.
- `foundations/part_map.md` lines 34–65 read; the `simulation` part as the handoff named.
- `.runs/task-cycles/przedmioty-jako-egzemplarze/plan.md` and `task.md`: not read (the handoff gave the slice's section and the rows I needed).
- `guidelines/styleguide-browser-view.md`: not read; no browser-view file changed.

## Searches not found or unclear

- The `decision:` quotes must start a sentence of the decision, which the foundation check enforces; the handoff did not say so. Fixed in the test (see Checks).
- Nothing else was not found.

## Working copies

- No worktree or clone was made. Logs and command output are in `.runs/executor-7/` (ignored by `.gitignore`). These are logs, not working copies.
- A copy of my finished `gear.ts` (`.runs/executor-7/gear.ts.kept`) was removed after the mutation runs.
