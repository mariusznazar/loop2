# Executor report — slice 26: „Naostrz — {narzędzie}” gives a hatchet its uses back

**Status:** done with concerns

- The concerns are two failing assertions in `tests/sim/actions.test.mjs` (the plan says the first stays red until slices 31 and 33; the second is older than this slice, see below).
- Full `npm test` was not run, per the binding words of the human.

## Commits (on `task/wytwarzanie-rzemieslnika`, base `a8eddb77`)

- `399478c7` feat: „Naostrz — {narzędzie}” gives a hatchet its uses back (slice 26, D-561, D-469)
- `422f80d4` test: the names of „Naostrz” and „Ostrzenie” enter the register of the former names (slice 26, D-549, D-561)

No commit was rewritten; no file under `src/` or `tests/` of the main checkout was touched.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/mending.ts` (new) | 73 | 0 |
| `src/browser/sim/data/items.ts` | 24 | 4 |
| `src/browser/sim/data/actions.ts` | 15 | 0 |
| `src/browser/sim/data/skills.ts` | 9 | 0 |
| `src/browser/sim/program.ts` | 13 | 19 |
| `src/browser/sim/character.ts` | 21 | 0 |
| `src/browser/sim/landing.ts` | 6 | 0 |
| `src/browser/sim/types.ts` | 2 | 0 |
| `src/browser/sim/program-check.ts` | 1 | 0 |
| `src/browser/sim/run.ts` | 1 | 0 |
| `tests/sim/mending.test.mjs` (new) | 235 | 0 |
| `tests/sim/tiers.test.mjs` | 1 | 0 |
| `tests/sim/former-names.test.mjs` | 2 | 0 |

`program.ts` lost net lines: the backpack-lack helpers moved to `character.ts`, and the new action is a few lines in `actionPrice`, `worldRefusal` and the comment. I did not run the size test (`tests/quality/test_function_and_file_size.py`); by the plan's count `program.ts` is about 706 code lines of 800.

## What the slice does

- `data/items.ts`: new item mark `sharpen: { uses: {item:"stone", count:1}, wear: 10 }` on the hatchet row only. New target property `sharpen`. The row note "No mark of repair: …" is rewritten, since it no longer holds the way it read.
- `data/actions.ts`: new action `sharpen`, label „Naostrz”, group `crafting`, placed right after `repair` in the object (so it follows „Napraw”), 10 minutes, status „Ostrzy”, `revealedBy` `treeDiscovered` `toolCrafting`, icon `auto-repair` (as „Napraw” for now), description „Ostrzy toporek w kieszeni pasa, oddając mu część zużycia.”
- `data/skills.ts`: branch `sharpening` („Ostrzenie”, `toolCrafting`, tier 4, cost 3, description „Kamień cofa 10 użyć zużycia toporka.”, effect `action: sharpen`), and `grownBy: {action:"sharpen", item:"stoneHatchet"}` in `toolCrafting`.
- `mending.ts` (new): `sharpenRefusal` and `sharpened`. The refusal order is: no piece of the target in a pocket → „w kieszeni: nic”; piece wear below 10 → „za małe zużycie: {n} z 10 użyć”; stone missing → „brakuje 1 × kamień” (the last through the shared helper). The effect takes 1 stone from the backpack and gives 10 uses back to the first pocket piece of the target kind (`lessWorn`, floor 0). The module imports nothing from `program.ts`, so there is no cycle.
- `program.ts`: price (the stone), refusal dispatch. `landing.ts`: landing effect. `run.ts`: minutes case. `program-check.ts`: target validation (only the hatchet passes, the flint is refused).
- `types.ts`: `{ kind: "sharpen"; item: ItemId }`.

## Choices made (and their cost if wrong)

1. **Helpers `holds`, `lacking`, `itemName` moved from `program.ts` to `character.ts` (exported).** Alternative: export them from `program.ts` and import into `mending.ts`. That is a cycle (`program.ts` imports `mending.ts`). Cost if wrong: small; the three functions are pure and used only by the backpack refusals.
2. **Pocket lookup by the target kind** (`pocketOf(character, item)`), not by a tool's `serves` row. The `serves` path needs a gather verb, which sharpening does not have. Equivalent to the gathering's choice today, since only the hatchet carries the mark and only the hatchet is in pockets for gathering.
3. **Decision D-561 is not edited by me.** The plan's *Foundation entries* (rows 6, 8, 20) and *Settlements to record* (rows 3, 4, 14, 20) are outside my *Change* list. D-561 already exists in `foundations/decisions.md` (written by slice 25) and already describes this behaviour. Still open for the cycle's foundation step: D-469's sentence on marks, D-380's reason order for „Naostrz”, and D-561's *Verification* ("which no test holds yet") now that `mending.test.mjs` holds part of it.
4. **The mage** does not get the rule skip that `carried-programs.ts` gives `repair` (D-96). That skip applies only when reading old saves, and no saved version contains a `sharpen` rule, so the reader never meets one. `carried-programs.ts` is outside my *Change*; not edited.
5. **The view files were not touched** (slice 33 owns them). The typecheck passes, so no view switch broke.

## Checks

Each run is from the worktree, with the command and exit code.

| Check | Result |
|---|---|
| `npm test -- tests/sim/mending.test.mjs` | exit 0, 12 of 12 pass. The first run was exit 1 with 2 failures, a bug in my test (I passed the whole run, not `run.character`, to the helpers). Fixed, rerun exit 0. |
| `npm test -- tests/sim/actions.test.mjs` | exit 1, 33 of 35 pass. Failures below. |
| `npm test -- tests/sim/hatchet.test.mjs` | exit 0, 7 of 7 |
| `npm test -- tests/sim/tiers.test.mjs` | first run exit 1: "a tree stands by tier in today's order", the list of `toolCrafting` lacks `sharpening`. Cause: the task adds the branch at tier 4 (point 12, D-561), so I added `["sharpening", 4]` to the hand-written list (one line). Rerun exit 0, 6 of 6. |
| `npm test -- tests/sim/rules.test.mjs` | exit 0, 6 of 6 |
| `npm test -- tests/sim/content-identifiers.test.mjs` | exit 0, 6 of 6 (required, since TypeScript under `src/browser/` changed) |
| `npm test -- tests/sim/former-names.test.mjs` | exit 0, 17 of 17, run after adding `sharpen` and `sharpening` to the registry |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | exit 0 |
| `npx prettier --check` on the changed files | exit 0 |
| `npx eslint` on the changed files | exit 0 after removing one unused import in my test |
| `node scripts/build.mjs --check` (typecheck) | exit 0 |

### Failing assertions left in `tests/sim/actions.test.mjs`

- Line ~607, "„Napraw” stands in „Wytwarzanie” right after „Wytwórz”…": asserts the `crafting` group is exactly `["craft","repair"]`; actual `["craft","repair","sharpen"]`. Expected by the plan ("the tests that list every action by hand stay red until slices 31 and 33"). Not changed.
- Line ~972, "„Napraw” enters the Understanding with its tree, in the minute the first stone is gathered…": asserts the first stone reveals `club, stoneKnife, spear, stoneHatchet`; actual adds `flint`. Not caused by this slice: the flint is revealed by a gathered stone since slice 23 (commit `5ce5e0a5`, "the flint is an item the craftsman makes"), and the assertion's own comment says the flint "is in no row of the data yet". Result on the base: **not measured**; inferred from `git log` and the assertion's comment. Not changed.

### Checks not run

- `npm test` with no argument (full gate): not run, per the binding words.
- `tests/quality/test_function_and_file_size.py` (size rule): not run.
- StrykerJS mutation run: not run; the binding words say it does not start with the project's settings.
- `progression` balance measurement: not run; the slice does not change curves, existing branch tiers or prices. Adding a new tier-4 branch might count under "the tiers of the branches", which the AGENTS.md list names; the orchestrator should judge that.
- Browser / walkthrough: no browser was opened. `walkthrough.md` and `ui_check.md` were **not read**. The action enters the pick only through the view, which slice 33 changes; this slice's own behaviour is checked by the sim tests above. The orchestrator should confirm no user-visible walk is owed here.

## Reaches beyond the dispatch

- Read `guidelines/testing.md` (whole, long lines cut to 300–400 characters in view), `guidelines/coding.md` size rule (D-425), `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `src/browser/AGENTS.md`.
- Read D-561, D-469, D-425, D-380, D-145, D-290 entries in `foundations/decisions.md` (for quotes in `decision:` lines and the reason order).
- Read slice 25's source diff (`git show HEAD`) as the pattern for a tool-consuming action.
- Read `tests/sim/flint.test.mjs` and `tests/sim/hatchet.test.mjs` heads (test shape and helpers).

## Working copies

- No separate worktree or clone was made; the slice ran in this worktree.
- Run logs in `.runs/executor-26/` (`mending-run2.txt`, `checks.txt`, `tiers-run2.txt`, `former-run.txt`, `commit-message.txt`) were made by me. They are removed before return; the results they hold are in this report.

## Other places that state what changed

- Searched the repository (`git ls-files` minus `.the-way`) for "No mark of repair", "sharperTools", "Naostrz", "sharpen". Found and changed: the hatchet row note in `data/items.ts`; the `grownBy` and branch lists (done); the former-names registry (done, `422f80d4`).
- Found and not changed (outside my *Change*): `foundations/decisions.md` lines around 14852–14859 (D-469 marks), 9669–9684 (D-380 reasons for „Naostrz”), 14972 (D-561 *Verification*), 11302 and 11384 (D-290 and the pick greying for the mage). These are the cycle's foundation step's.
- `foundations/environment_facts.md:1356` mentions the icon for „Naostrz” as withdrawn. Consistent with the current icon choice (`auto-repair`); not changed.

## Searches not found or unclear

- Whether the new branch belongs in the D-496 tier table: `tests/sim/tiers.test.mjs` now carries it, but D-496 in `foundations/decisions.md` does not list it. Unclear to me; the foundation step should decide.
- Which pocket the gathering takes when a pocket holds a hatchet and the sharpening targets the same kind: resolved by the rule "first pocket that holds the target kind"; identical today, since only the hatchet is a pocket tool.

## Problems as observed

- The two actions reds above, one by plan and one older than this slice.
- Test-first was not strictly followed: code was written first, then tests. The first test run failed only on my own test's argument, not on the product, so no product-side failure was seen red before the fix. The invariant tests (mark, order of refusals, pocket choice, effect) are written against the spec text, with the decision sentences quoted in `decision:` lines.
