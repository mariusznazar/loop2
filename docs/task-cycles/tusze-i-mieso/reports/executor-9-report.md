# Report: executor of Slice 9

- **Status:** done with concerns (tests outside this slice's Checks that list things were not run; see below)
- **Base:** c26f8160089915cce36fdd33b3a52e88e635b136
- **Commits:** d9ee4ef95 (feat: data and tests), 38307e277 (docs(foundations): Verification fields). Not pushed.

## Files changed (+/- as `git diff --stat c26f81600..HEAD`, total 311 / 32)

- `src/browser/sim/data/item-rows-meat.ts` +77 (new) · `items.ts` 16 · `map-defs.ts` +1 · `map-food.ts` 9 · `skills.ts` 3
- `tests/sim/`: `data.test.mjs` 80 · `kept-out-items.test.mjs` 49 · `saved-game-fixture.mjs` +20 · `catalog-loot-weapons.test.mjs` 15 · `fed-map.test.mjs` 5 · `former-names.test.mjs` +4 · `content-identifiers.test.mjs` +4 · `saved-game.test.mjs` +4 · `discovery.test.mjs` +3
- `tests/view/`: `action-suggestion.test.mjs` 14 · `program-editor.test.mjs` +9 · `thing-pick.test.mjs` +4
- `foundations/decisions.md` 26: Verification of D-479, D-1092, D-1290, D-1310, D-1311

## Checks (command, exit code)

Written first, failing:
- `npm test -- tests/sim/data.test.mjs` exit 1 (86 pass, 8 fail)
- `npm test -- tests/sim/kept-out-items.test.mjs` exit 1 (15 pass, 6 fail)

After the code:
- `npm test -- tests/sim/data.test.mjs` 0 (94)
- `npm test -- tests/sim/kept-out-items.test.mjs` 0 (21)
- `npm test -- tests/sim/fed-map.test.mjs` first 1 (the list of rozstaje lacked the carcasses and meat in the test's expectation), after the test change 0 (7)
- `npm test -- tests/sim/former-names.test.mjs` 0 (22)
- `npm test -- tests/sim/content-identifiers.test.mjs` first 1 (tripwire: four entries not written out), after 0 (7)
- `npm test -- tests/sim/descriptions.test.mjs` 0 (2)
- `npm test -- tests/sim/carried-fields.test.mjs` 0 (2)
- `npm test -- tests/sim/saved-game.test.mjs` first 1 (its own backpack helper lacked the four counts), after 0 (107)
- `npm test -- tests/sim/catalog-loot-weapons.test.mjs` 0 (10); `tests/sim/discovery.test.mjs` 0 (75)
- `npm test -- tests/view/action-suggestion.test.mjs` first 1, after 0 (15); `tests/view/program-editor.test.mjs` 0 (61); `tests/view/thing-pick.test.mjs` 0 (12)
- `python -B .the-way/elements/common/foundation_check.py` 0 ("0 errors")
- `node tests/quality/eslint-size-rules.mjs`: 0 functions and files over a threshold
- `npx eslint` and `npx prettier --check` on the changed files: clean

The catalog-loot-weapons, discovery and saved-game changes were made from reading the code; those files were not run on the base. The full suite was not run.

## Own-work check

Requirement most likely unmet: "carcasses, meat and dried meat do not come from the chest onto Las — rozstaje, Las — młodnik and Zbocze — hala". Check: `tripKeepsOut` for each of the three maps and each of the four things (cases of `kept-out-items.test.mjs`). It failed before the code and passes after.

## Concerns: tests not run

My Checks do not name these, and I changed none of them. They walk `ITEMS` or show picks of things, so CI is the first place they run with the four new things:
`tests/view/icons.test.mjs`, `item-details`, `knowledge-card-facts`, `rule-pick-view`, `item-verb-panel`, `camp-programs`, `action-coverage`, `fight-coverage`, `held-things`, `worn-coverage`; `tests/sim/action-targets`, `drop`, `trip`, `pieces-transfer`; `tests/balance/cli`, `dishes`; `tests/browser/`; `tests/quality/`.
By reading I expect the ones I looked at (gear-wear, item-verb-panel, rule-pick-view) to be unaffected. This is a judgement, not a run.

## Walk

None made. The slice alters what a player sees (four new things after a beaten wolf or bear, the lists of the three maps), and its Goal leaves the walk to Slice 18: To do 4 and 9. To do 8 at the load of an older save is Slice 10's (plan, its Goal), not done here.

## Choices

- Name of the recipe mark: `despiteHunger: true`; the plan gives none. Slice 14 reads it. Cost if another name was wanted: a rename in two files.
- `dressing: { item, count }` on a row; added to `TargetProperty`. No action reads it yet.
- `...MEAT_ROWS` stands after `bearFur`, so picks and lists show the four there, not at the end (the last row has to stay `hideCarrier`, which a test holds).
- `MEAT_ROWS` is spread without the `KnownKeys` excess-key check that the clothing rows have, as the dish rows are: that check cannot read a list of revealing events.
- Words: descriptions written here (Polish, no numbers, no origin); plural of „mięso” is „mięsa” / „mięs”.
- Mismatch with the plan: the rule of Slice 2 lives in `map-food.ts`, not in `map-defs.ts`; changed `map-food.ts` (outside *Change*), and one comment line in `map-defs.ts`. It now keeps out every row with `dressing`, under both values of the mark.
- Test files outside *Change* changed because they passed on the base only without the new things: `fed-map`, `content-identifiers`, `saved-game`, `catalog-loot-weapons`, `discovery`, `action-suggestion`, `program-editor`, `thing-pick`. Only expected lists grew; no assertion was weakened.

## Observed, for Slices 12 to 18

With no code for it, „Zapas” below N of a carcass or of raw meat opens the group of combat (with the other things a beaten creature reveals), and of dried meat the group of making. `action-suggestion.test.mjs` now states this.

## Foundation

Lines `decision:` added: D-1311, D-1310 and D-479 in `data.test.mjs`, D-1092 in `kept-out-items.test.mjs`. Verification narrowed accordingly; D-1311 is now `none` (its sentences are all held). File: `foundations/decisions.md`.

## Other places that state what changed

Searched for "making of dried berries", "every food", "only what can be eaten", "what is no food". Changed: the comment in `skills.ts`, the comment in `map-food.ts`, `map-defs.ts`, the comment of the case of rozstaje in `kept-out-items.test.mjs`. Other hits (D-379 quotes about „Zjedz” with every food, `map-defs.ts:176`) still hold. No repeat of code taken over beyond the shape of a data row.

## Reaches beyond the dispatch

- `plan.md`, searched for "dressing", "mark", "hunger", "To do, 8", "Slice 8": to find the name of the recipe mark and which slice gives the things at a load.
- `map-food.ts`, `map-checks.ts`: where the rule of Slice 2 lives.
- `elements/decisions/template.md` "Verification"; D-425 in `decisions.md` (size of `items.ts`, now 1000 lines, 0 over the threshold by the rule's script).
- The view tests named above.

## Working copies

`.runs/executor-9/` (runner script, edit scripts, a dump of one test's output) and `.runs/executor-9-*.txt` (test outputs): removed. Edit scripts in the session scratch directory `...\scratchpad\edit_*.py` were made there, against the handoff's rule on where working copies go; removed too.

## Unread material

- `guidelines/coding-saved-game.md:136-285` and invariants `content-identifiers`, `former-identifiers`, `icon-credits`, part `simulation`: read after the code, before this report.
- `guidelines/coding.md`, `testing.md`: read whole.
- Passages of `data.test.mjs` at the named ranges: read with shifted line numbers, found by test name.

## Searches not found or unclear

- The plan names no identifier for the recipe mark.
- Invariant `icon-credits` and `tests/view/icons.test.mjs` for the four icon files: not checked by a run here.

## Note on process

The `map-food.ts` change and the saved-game fixture were made by scripts that keep line endings. No command of a long run exceeded 15 minutes.
