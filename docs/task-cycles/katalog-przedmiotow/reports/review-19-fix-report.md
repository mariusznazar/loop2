PASS 16f5961fa6b16e78686e1c4dde69864f225025d8

# Review of the fix of slice 19, task katalog-przedmiotow

Range `6c2f645a757bbe2ff3c386cc4d421c10b33839c6..16f5961fa6b16e78686e1c4dde69864f225025d8` (two commits: `64710bb5`, the fix; `16f5961f`, a comment of the data of the skills). `git rev-parse HEAD` in the worktree is the head given; `git status --short` is empty.

Counts: blocking 0; Minor 1 (new, outside the fix diff); out of scope 0.

## The findings file

**1. (Important) The draw gives the blows of „Mocne wiązanie” to a shield, which D-379 grants to a weapon alone, and a test pins it as a requirement — fixed.**

- `src/browser/sim/pieces.ts:157` now reads `if (maker !== null && ITEMS[kind].weapon !== undefined)`: the blows of the binding go to a kind whose row holds `weapon`, as D-379 words the branch („+5 blows that a weapon the game's data mark for binding withstands”). Clothing, which has no `weapon`, still gets none; the club and the other weapons keep theirs.
- `tests/sim/pieces.test.mjs:437-462`, renamed „a maker's level moves each number of clothing and of a shield by its own bonus, and „Mocne wiązanie” adds no blows to a bound shield or to bound clothing”, now expects `blows: targe.blows + 2 * 4` (the level's bonus alone) for a shield marked `binding: true`, and carries a decision line of D-379 quoting that sentence. The changed expectation has its cause in the requirement (D-379), as *Changing an existing test* of `guidelines/testing.md` asks.
- Evidence: in a copy of the build at the new head, the condition of line 95 of `dist/browser/sim/pieces.js` put back to the reviewed head's `names.includes("blows")` makes the changed case fail (16 of 17, exit 1); so the test now holds D-379 for a shield. A second mutant, the binding dropped for every kind (`if (false)`), fails the club's cases „the ranks of „Mocne wiązanie” of the maker add 5 blows for each rank to the blows at the making and nothing else” and „a kind laid in the data with the mark and its numbers is drawn by its row …” (15 of 17), so weapons keep the binding under test.
- The *Verification* of D-379 (`foundations/decisions.md:7903-7904`) now names the held part, „a shield and a piece of clothing marked for binding, laid in the data, getting no blows from it at their making”; the binding sentences of D-379 are unchanged. The comment of the mark `binding` (`src/browser/sim/data/items.ts:108-111`), the comment of the effect in `src/browser/sim/data/skills.ts:366` and the doc comment of `drawPiece` say the same.
- I accept the fix report's remark on my evidence: `tests/sim/catalog-loot-weapons.test.mjs:158-169` already holds that a row carrying the mark of binding holds `weapon`, so the game's data could not mark a shield without failing it. The finding stood on the test of slice 19 pinning the extension; that test is what the fix changed.

## Findings in the fix

### Minor

**2. `bindingBlowsOf` and its case in `tests/sim/skills.test.mjs` still say that any marked item gets the blows, beside the new clause of D-379's *Verification*.** `src/browser/sim/skills.ts:128-135` gives the blows to „an item whose row carries the mark of binding and for none other”, and the case „an item laid in the data gets „Mocne wiązanie” by its mark and „Sprawne ręce” by its pair of the tree …” (`tests/sim/skills.test.mjs:891-909`) asserts `bindingBlowsOf(both(2), "twig")` = 10 for a counted twig, no weapon; D-379's *Verification* keeps „an item laid in the data getting „Mocne wiązanie” by its mark” right beside the new „a shield and a piece of clothing marked for binding … getting no blows from it at their making”. Read together, the clause and the function say a marked non-weapon gets the branch, while the making now gives it nothing. No effect in the product: the one caller, `drawPiece`, asks for a weapon, and the data test forbids a marked non-weapon. Both places lie outside the fix diff and the fix report names them under *Defects left uncorrected*. Graded Minor: a later caller of `bindingBlowsOf` (say, a repair or a view preview of the branch) would read the wider rule; narrowing the function to weapons, with the twig case changed on D-379's cause, would close it.

## Declined to judge

- `tests/sim/combat.test.mjs` (2 cases) and `tests/sim/actions.test.mjs` (1 case) failing on the data of slice 17 — a later slice owns them, as the first handoff says; not run again.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/pieces.test.mjs` | 0 | 17 of 17 |
| Probe: copy of the build and of `tests/sim/pieces.test.mjs` under `.runs/review-19/mut/`, line 95 of `dist/browser/sim/pieces.js` set back to `if (maker !== null && names.includes("blows"))`, `node --test` | 1 | 16 of 17; the changed case fails |
| Probe: the same line set to `if (false)` | 1 | 15 of 17; the two cases of the club's binding fail |
| `npm test -- tests/sim/skills.test.mjs` | 0 | 26 of 26 |
| `npm test -- tests/sim/catalog-loot-weapons.test.mjs` | 0 | 10 of 10 |
| `npm test -- tests/sim/weapon-wear.test.mjs` | 0 | 12 of 12 |
| `npm run typecheck` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors (the decision line of D-379 included) |
| `npx prettier --check` on `src/browser/sim/pieces.ts`, `src/browser/sim/data/items.ts`, `src/browser/sim/data/skills.ts`, `tests/sim/pieces.test.mjs` | 0 | |

Not run: the full gate `npm test` (forbidden by the handoff; the instruction-file check, which only it runs, did not run either); StrykerJS (its dry run needs `tests/sim/combat.test.mjs` and `tests/sim/actions.test.mjs` to pass, and they fail at this head; the two hand mutants stand in for the changed line); ESLint (the fix report gives exit 0).

## Reaches beyond the dispatch

- `tests/sim/skills.test.mjs:878-912` and `tests/sim/catalog-loot-weapons.test.mjs:155-169` — the cases that read the mark of binding, to judge the fix report's remark and finding 2.
- `foundations/decisions.md:7895-7908`, the *Verification* of D-379 around the changed clause.

## Working copies

`.runs/review-19/` held `mut/` (a copy of `dist/` and of four files of `tests/sim/`) for the two mutants; removed whole by its full path, and `.runs/` no longer lists it. No probe shows a blocking finding, so none is kept in `reports/`. The focused checks rebuilt the ignored `dist/` of the worktree.

**Unread material:** none

**Searches not found or unclear:**

- D-379's *Verification* holds both „an item laid in the data getting „Mocne wiązanie” by its mark” and „a shield and a piece of clothing marked for binding, laid in the data, getting no blows from it at their making”; which of the two the function `bindingBlowsOf` is meant to follow for a marked item that is no weapon is not said.
