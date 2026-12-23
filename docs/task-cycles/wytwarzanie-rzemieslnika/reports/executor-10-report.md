# Executor report — slice 10 (tests of discovery and of the repertoire know the three trees)

**Status:** done with concerns

**Commit:** `a11d7c04` — `test: :white_check_mark: let the tests of discovery, repertoire and team know the three trees of making` (on top of the slice base `8d97c421`). Only tests changed; no product code.

**Files changed** (5 files, 87 added, 36 removed):

| File | Added | Removed |
|---|---|---|
| `tests/sim/discovery.test.mjs` | 12 | 8 |
| `tests/sim/tree-entry.test.mjs` | 10 | 6 |
| `tests/sim/action-targets.test.mjs` | 5 | 10 |
| `tests/sim/repertoire.test.mjs` | 44 | 9 |
| `tests/sim/team.test.mjs` | 18 | 1 |

## What changed in the tests

- **Fibre row** (`discovery.test.mjs`, "the first gathered fibre"): actions now `craft` only (`Napraw` no longer comes with the fibre, D-121); trees now `campfireCrafting`, `toolCrafting`, `clothingCrafting` (was `toolmaking`, which no longer exists).
- **Stone row** (`discovery.test.mjs`, "the first gathered stone"): trees now `weaponCrafting`, `toolCrafting` (was `toolmaking`). Actions `craft`, `repair` unchanged: `Napraw` enters with the first stone.
- **Fibre minute** (`tree-entry.test.mjs`): title now „Wytwarzanie narzędzi”; with `craft` held, trees are the three of fibre; without it, actions `craft` only, trees the three of fibre. The case with the fibre cap, tunic and leggings already known still gives `campfireCrafting` alone (unchanged).
- **Team** (`team.test.mjs`): removed `toolmaking` from the mage's zero-practice skills (the mage has none of the making trees). New test: a craftsman created holds `weaponCrafting`, `toolCrafting`, `clothingCrafting` at zero; a new mage holds none of them.
- **Repertoire** (`repertoire.test.mjs`):
  - New test: a rule „Obchód” (`patrol`) on `stone` stays outside the repertoire while `stone` is not discovered, and is inside once it is. „Obchód” is a branch action, so the test gives the character the bought branch (`smallItemGathering`, rank `patrol: 1`); without it the rule is outside for a different reason and proves nothing.
  - The test about `Wytwórz` and `Opatrz` with the bandage: the stale `toolmaking` filter (a no-op for the mage) is removed; comment corrected; expected value unchanged.
  - The test about `Opatrz` without tending: the stale tree name is replaced by `toolCrafting`; added one assertion that `Wytwórz` with the rope stays outside for the mage, which lacks the tree of tools.
- **Action targets** (`action-targets.test.mjs`): the hand-written predisposition list had the stale `toolmaking`. It is now derived from the mage's predispositions less `tending`, so it cannot drift. Expected values unchanged.

## Checks

The `npm test` script accepts exactly one test file per run (`npm test -- a b` exits 2 with "Expected exactly one test file"), so each file ran on its own.

Before the edits (base `8d97c421`):

- `discovery.test.mjs` exit 1 — 2 failures: "the first gathered fibre" (actions and trees differ) and "the first gathered stone" (trees differ). Both are stale expectations; the product already gives the new behaviour.
- `tree-entry.test.mjs` exit 1 — 1 failure: "the tree „Wytwarzanie prostych narzędzi”…" (trees `toolCrafting`, `clothingCrafting` vs `toolmaking`).
- `team.test.mjs` exit 1 — 1 failure: "a character created with no archetype…" (expects `toolmaking` in the mage's skills).
- `action-targets.test.mjs` exit 0, `repertoire.test.mjs` exit 0, `completed-understanding.test.mjs` exit 0, `understanding-order.test.mjs` exit 0 — these passed on the base and still pass.

After the edits:

- New Obchód case, first version (branch not bought): `repertoire.test.mjs` exit 1 — "stone discovered: false !== true". This was a mistake in my test setup, not a product defect; fixed by giving the bought branch. Then exit 0.
- Final, after `prettier --write` on the two files (formatting only):
  - `discovery.test.mjs` exit 0 (67 pass)
  - `tree-entry.test.mjs` exit 0 (5 pass)
  - `action-targets.test.mjs` exit 0 (21 pass)
  - `repertoire.test.mjs` exit 0 (35 pass)
  - `team.test.mjs` exit 0 (28 pass)
  - `completed-understanding.test.mjs` exit 0 (13 pass)
  - `understanding-order.test.mjs` exit 0 (6 pass)
- `npx prettier --check` on the five files: exit 0.
- `npx eslint` on the five files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 0, "0 errors".

Not run: the full gate (`npm test` with no argument), as the human's binding words forbid it. The other test files that name `toolmaking` (see below) were not run; they may now fail or pass vacuously.

**Own-work check (section 3):** the requirement most likely missed is that the new Obchód test really depends on the stone being discovered. I did not mutate the product code (the slice forbids product changes, and mutation was not required by the testing guidelines for this part). By reading the code: if `actionInRepertoire` ignored items, the "stone not discovered" assertion would become `true` and fail. This is a reasoned check, not a run.

**Walkthrough (`walkthrough.md`):** not applicable — the change alters no behaviour a user sees; tests only.

**Invariant test:** none of the changed tests is an invariant test, so no seen-failing run is required beyond the base runs above.

## Choices made

- Expected values for the stone and fibre rows follow D-121 (as changed by the foundation step) and D-479 (`weaponCrafting` gets the stone's club, knife, spear and the repair of the club; `toolCrafting` gets the rope and the hatchet; `clothingCrafting` gets the fibre garments). The order of trees follows the data order of the skills.
- For the action-targets predisposition list I chose to derive it from the data rather than re-type it. Rejected: removing only the `toolmaking` entry from the typed list — it leaves a list that matches no archetype.
- Rejected for the repertoire test on tending: removing the test or its expected value. The expected value is still correct; only the comment and the no-op filter were stale.

## Gaps and concerns for the orchestrator

1. **Settlement rows 5 and 17 cannot be tested yet.** The product data has no flint item (`krzesiwo`) and no `Skrzesaj` action, and no `Krzesanie ognia` skill. Searched `src/browser/sim/data/*.ts` for `flint`, `krzesiw`, `Skrzesaj`: nothing. So D-121's "the first gathered stone brings the hatchet and the flint as well" and "the first finished Skrzesaj brings Zasil" are not in the product, and I did not add tests for them. The stone row expects no flint item (the product gives none), which matches the product now. This is a product gap for an earlier or later slice; I did not change product code.
2. **Stale `toolmaking` / „Wytwarzanie prostych narzędzi” references outside this slice's *Change*** (not changed; named per section 6):
   - `tests/balance/progression-character.test.mjs:34` (comment) and `:144` (`PRACTICE = { toolmaking: 5 }`)
   - `tests/sim/carried-documents.mjs` (many `toolmaking` skill blocks and `"repair"` action lists — fixture data)
   - `tests/sim/carried-versions.test.mjs:133,137`
   - `tests/sim/saved-game-pieces.test.mjs:1285`
   - `tests/sim/archetype-reason.test.mjs:5` (comment)
   - `tests/sim/former-names.test.mjs:130,353,355` (former-name table; likely intended)
   - `tests/view/archetype-picks.test.mjs:5,89,98,100,171` (mage/craftsman repair cell)
   - `tests/view/carried-notice.test.mjs` (several), `tests/view/character-gear.test.mjs:53-54,469-490`, `tests/view/character-skills.test.mjs:369-411`, `tests/view/item-badges.test.mjs:331`, `tests/view/knowledge-lines.test.mjs:197`, `tests/view/program-editor.test.mjs:1597`, `tests/view/repair-pick.test.mjs:56-64`
   - `tests/sim/saved-game-pieces.test.mjs:1285` and `tests/sim/actions.test.mjs` (not checked by me)
   These are the view and fixture tests: the one-command gate will show whether they now fail. They are the next slice's or the cycle's to decide.
3. **Reach beyond the dispatch:** I read `src/browser/sim/data/skills.ts` (lines 30-130) and `src/browser/sim/data/archetypes.ts` (lines 25-75) to get the tree ids and predispositions; `src/browser/sim/skills.ts:216-226` (`branchActionAvailable`) and `src/browser/sim/understanding.ts:80-99` (pair helpers) to understand why `Obchód` needs a bought branch; `foundations/decisions.md:8504-8506` (D-479, found by its heading, read whole, first paragraph). The D-118 and D-120 sentences I quote in the test comments are copied from the existing test comments and from the dispatch's passage of the task; I did not re-read them in `foundations/decisions.md`. The D-118 sentence is the one the discovery test already quotes.
4. **Unread material:** `guidelines/testing.md:1-154` read; `guidelines/testing.md:282-562` not read (the dispatch names it). `foundations/decisions.md:8187-8199` (D-195) read in part only (lines 8187-8199). Foundation entries row 9 (D-121 "what brings the flint…") not read; the D-121 text I used is the one at `decisions.md:8835-8859`.
5. **Searches not found or unclear:** `flint`, `krzesiwo`, `Skrzesaj` in the data — not found (see gap 1).

## Working copies

Made none (no worktree, clone or screenshot). Text logs of the runs (`.runs/executor-10/` in the worktree) were used for this report and removed after it was written; the probe script I used to inspect the repertoire was removed too. Nothing else to remove.
