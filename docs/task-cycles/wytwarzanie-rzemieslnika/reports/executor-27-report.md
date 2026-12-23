# Executor report — slice 27 „Załataj — {ubranie}” gives worn clothing its minutes back

**Status:** done with concerns

**Commit:** `bee8b376` on `task/wytwarzanie-rzemieslnika` (base `cac5e6a9`). One commit, `feat`, with the tests in it. No rebase, no amend.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/actions.ts` | 15 | 0 |
| `src/browser/sim/data/items.ts` | 24 | 1 (reflow of the `TargetProperty` doc comment) |
| `src/browser/sim/data/skills.ts` | 13 | 0 |
| `src/browser/sim/landing.ts` | 6 | 1 (import line) |
| `src/browser/sim/mending.ts` | 59 | 1 (import line) |
| `src/browser/sim/program-check.ts` | 1 | 0 |
| `src/browser/sim/program.ts` | 11 | 1 (doc comment and import) |
| `src/browser/sim/run.ts` | 1 | 0 |
| `src/browser/sim/types.ts` | 2 | 0 |
| `tests/sim/mending.test.mjs` | 218 | 0 |
| `tests/sim/tiers.test.mjs` | 1 | 0 |
| `tests/sim/former-names.test.mjs` | 2 | 0 |

Shape of the change:
- `items.ts`: new mark `patch: { uses: { item, count }, minutes }` on `ItemDef`, the `ItemRow` type, and the `"patch"` entry of `TargetProperty`. The five clothing rows (`fiberCap`, `fiberTunic`, `fiberLeggings`, `leatherTunic`, `furTunic`) carry `patch: { uses: { item: "fiber", count: 2 }, minutes: 120 }`. The shield has none.
- `actions.ts`: action `patch` (label „Załataj”, question „Co załatać?”, status „Łata”, group `crafting`, 10 minutes, `itemTargets` by `patch`, `treeDiscovered` on `clothingCrafting`, icon of „Napraw”, description „Łata noszone ubranie, oddając mu część zużycia.”), placed right after `sharpen`.
- `skills.ts`: five `{ action: "patch", item }` pairs in `clothingCrafting.grownBy`; branch `patching` (name „Łatanie”, tier 5, costs `[3]`, description „Włókno cofa 120 minut zużycia noszonego ubrania.”, effect `action: patch`), placed between `durableSeams` and `strongShield`.
- `mending.ts`: `patchRefusal` and `patched`, beside the sharpening functions. The clothing's place is found from the item's row (`fitsSlot` over `gearSlots()`), so the module names no item. Refusal order: `na sobie: nic`, `na sobie: {rzecz}` (via `itemName`), `za małe zużycie: {n} z 120 min`, then `holds`/`lacking` for the fibre. The effect takes the fibre from the backpack and `lessWorn(piece, 120)` on the piece in the place.
- `program.ts`: price (`actionPrice` case `patch`: the 2 fibre) and world refusal (`patchRefusal`).
- `landing.ts`: case `patch` calls `patched`; a piece that broke in the minutes is no longer in its place, so `patched` returns null and the state comes back as it was (fibre stays, no practice, since `finishUse` returns the same object).
- `run.ts`, `program-check.ts`, `types.ts`: the `patch` kind added beside `sharpen`.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/mending.test.mjs` | 0 | 24 pass, 0 fail (new tests included) |
| `npm test -- tests/sim/clothing.test.mjs` | 0 | 17 pass, 0 fail |
| `npm test -- tests/sim/tiers.test.mjs` | 1 before the list update, 0 after | before: 1 fail, "the order of the tree clothingCrafting" (the new branch was not in the expected list); after adding `["patching", 5]`: 6 pass |
| `npm test -- tests/sim/rules.test.mjs` | 0 | 6 pass |
| `npm test -- tests/sim/content-identifiers.test.mjs` | 0 | 6 pass (run because `src/browser/` TypeScript changed) |
| `npm test -- tests/sim/former-names.test.mjs` | 0 | 17 pass (run because I edited its register) |
| `npx prettier --check` on every changed file | 0 | after one `prettier --write` on `mending.ts` (import line wrapped to one line); all files pass |
| `npx eslint` on the changed source and test files | 0 | no output |
| `node tests/quality/eslint-size-rules.mjs` (the size rules of D-425) | 0 | "0 functions and files over a threshold in 770 files" |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 1 | 1 error: `tests/sim/mending.test.mjs:164: the quotation does not begin a sentence of D-561`. That line is slice 26's decision quote (`// decision: D-561 "it is not carried out until ..."`, line 159 at base). I did not run the check on the base; the line is the same text at base, so the error is inherited, not from slice 27. No new error. |

Not run: `npm test -- tests/sim/actions.test.mjs`, `tests/sim/repertoire.test.mjs`, `tests/view/program-editor.test.mjs` (the red tests of earlier slices; I did not run them, and my change adds an action, so their counts may move). Not run: the full `npm test` (the handoff forbids it). No browser run.

Test order: I wrote the code first and the tests after, so the new mending tests were not seen failing before the code. The tiers test was seen failing (the one red run above) and then made to pass by the list entry. Mutation check was not run; the reviewer runs it per testing guidelines.

## Own-work check (slice.md section 3)

- Requirement most likely missed: the clothing wears in the 10 minutes of patching before the effect, so a piece with less than 10 minutes left breaks mid-action and the fibre must stay.
- Check: test "a patching whose tunic breaks in its last minute has no effect" (tunic at 599 minutes, one minute of the action ends it): result, gear and gearPieces of the torso null, fibre 2 left, `practice` equal to before. Passed.
- Second requirement: the refusal order (nothing worn, another piece, minutes, fibre). Tested in "„Załataj” refuses for the clothing in its place first, then the minutes, then the fibre". Passed.

## Reaches beyond the dispatch

- `tests/sim/tiers.test.mjs` and `tests/sim/former-names.test.mjs` are outside the slice's *Change* list. Both are needed: tiers lists each tree's branches in order and went red on the new branch; the former-names register must hold every identifier of the data (D-549, guideline `coding-content-data.md`: "in the same change"). Slice 26 did the same register update in its own commit `422f80d4`; I put it in this commit instead.
- Read: `task-cycle/change/SKILL.md`, `task-cycle/change/slice.md`, `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/testing.md` (both ranges, plus the rules table, read whole), `src/browser/AGENTS.md`, `src/browser/sim/mending.ts`, `wear.ts`, `worn.ts`, `landing.ts`, `program.ts` (action price, refusal and repair functions), `run.ts` (activity start, minute step), `program-check.ts`, the slice 26 commit `399478c7` as the pattern. Not read: `walkthrough.md`, `ui_check.md` (see below), the plan and task (passages copied in the handoff were used), the foundation entries D-145, D-481, D-451, D-471 (their substance is in the code and the handoff quotes), `foundations/invariants.md` `function-and-file-size` (read at 1447-1455 only to confirm the rule; the size script result is above).
- Did not change `src/browser/sim/combat.ts`, `combat-spells.ts`, `combat-line.ts`.

## Other places that state what changed

Search: `rg -U` over `src`, `tests`, `scripts`, `balance` (outside `src/browser/sim`) for `sharpen`, and over `src/browser/sim` for `patch`, `Załataj`, `Łatanie`.
- Found: `tests/sim/former-names.test.mjs` (register, changed), `tests/sim/tiers.test.mjs` (changed). Nothing in `src/browser/view`, `balance`, `scripts` names the sharpening action or branch, so none needed changing there; the view is slice 33.
- Not changed, outside my *Change*: foundations (decisions D-561, D-469, D-380 and the foundation entries of the plan's rows 6, 8, 20) and the `carried-programs.ts` rule list (the mage passes over `repair` only; `patch` is not a repair and the mage does not hold `clothingCrafting`, so the action stays greyed by the Understanding, as the plan says).
- `actions.test.mjs`, `repertoire.test.mjs` and `program-editor.test.mjs` list every action by hand; they may name the new action and branch. They were red before and are left for slices 31 and 33.

## Defects left uncorrected

- `tests/sim/mending.test.mjs:164` (slice 26's decision quote) breaks the foundation check. Not mine; the cycle decides.

## Unread material

- `walkthrough.md`: not read. The change alters what the player sees (a new action and branch in the Understanding and the panel), so a walkthrough is due. The plan leaves the view to slice 33, and I did not open a browser (memory and the handoff). Left unchecked.
- `ui_check.md`: not read, same reason; the change alters no screen code.

## Searches not found or unclear

- None.

## Working copies

- `.runs/executor-27/` held scratch files: the test logs, a copy of `mending.ts` before prettier, and a copy of `program.ts` at the base (made to run the size rule; the size rule was then run on the repository instead). Removed after this report was written, with the full path in the command.
