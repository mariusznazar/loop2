# Fix report: review of slice 3, task pierwsze-narzedzie

**Status:** done.
**Range:** from the reviewed head `a3b4c1a2cb7b2ba5d42134a5922096f75610a57a`.
**Commit:** `8b2c490d` on `task/pierwsze-narzedzie`, subject `fix: :bug: the item of the hatchet is stoneHatchet, so no identifier of the data is an icon's name, and the toolmaking tree grows by its making (D-479)`.

## Files changed

| File | + | - |
|---|---|---|
| `src/browser/sim/data/items.ts` | 1 | 1 |
| `src/browser/sim/data/skills.ts` | 1 | 1 |
| `tests/invariants/test_content_identifiers.py` | 1 | 0 |
| `tests/sim/catalog-loot-weapons.test.mjs` | 1 | 0 |
| `tests/sim/pieces.test.mjs` | 1 | 1 |

## Findings of the review, each as fixed or contested

### Finding 1 (Important): the identifier `hatchet` collides with the icon's name — fixed

How: the item's key in `src/browser/sim/data/items.ts:503` becomes `stoneHatchet`, as the orchestrator's binding answer gives. Name „toporek”, its forms, the row's values and the words of the entries are unchanged. In `src/browser/sim/data/skills.ts:106` the craft pair becomes `{ action: "craft", item: "stoneHatchet" }`. In `tests/sim/pieces.test.mjs:83` the expected list of kinds kept piece by piece names `stoneHatchet`. In `tests/invariants/test_content_identifiers.py` ENTRIES gains `{"kind": "item", "id": "stoneHatchet", "name": "toporek"}` after the shield. No exemption entered the invariant; no foundation file changed.

Left as they are, because they name the icon and not the item: the icon file `assets/icons/hatchet.svg`, its credit key `hatchet` and its page address `https://game-icons.net/1x1/delapouite/hatchet.html` in `src/browser/view/credits.ts`, and the `hatchet` keys of the icon maps in `tests/view/icons.test.mjs` and `tests/invariants/test_icon_credits.py`. The scan no longer finds an item identifier in `credits.ts`, since the item identifier is now `stoneHatchet`.

Check: `npm test -- tests/invariants/test_content_identifiers.py`, exit 0, 5 tests OK. Before the fix the same test exited 1 (the tripwire message of the review, which I had not rerun in this fix). I did not rerun the reviewer's probe `review-3-probe-identifiers.py`.

### Finding 2 (Important): `tests/sim/catalog-loot-weapons.test.mjs` fails — fixed

How: the expected `SKILLS.toolmaking.grownBy` gains `{ action: "craft", item: "stoneHatchet" }` after the spear's repair, in the order of `skills.ts`. Source of the change: D-479 ("the making of a weapon, a tool or clothing „Wytwarzanie prostych narzędzi”"), which the test already quotes. The assertion stays exact; only the expected list grows by the new pair.

Check: `npm test -- tests/sim/catalog-loot-weapons.test.mjs`, exit 0, 10 of 10 pass. Before the fix it exited 1, the failing case named in the finding.

No finding was contested. Neither was held wrong.

## Changed test expectations, named

- `tests/sim/catalog-loot-weapons.test.mjs`: one pair added to an expected list, source D-479 (see Finding 2).
- `tests/sim/pieces.test.mjs`: the expected list of kinds kept piece by piece is renamed from `hatchet` to `stoneHatchet` (this fix), in addition to the `hatchet` added in slice 3 (source D-469, quoted in the test). The assertion stays exact.

## Checks (one at a time, in the worktree)

1. `npm test -- tests/invariants/test_content_identifiers.py`: exit 0, 5 tests OK.
2. `npm test -- tests/sim/catalog-loot-weapons.test.mjs`: exit 0, 10 of 10 pass.
3. `npm test -- tests/view/icons.test.mjs`: exit 0, 47 of 47 pass.
4. `npm test -- tests/invariants/test_icon_credits.py`: exit 0, 3 tests OK.
5. `npm test -- tests/sim/pieces.test.mjs`: exit 0, 19 of 19 pass.
6. `python -B .the-way/elements/common/foundation_check.py`: exit 1, 7 errors, the same seven lines as before the fix: `tests/sim/data.test.mjs:1042` (D-469), `tests/sim/gear-combat-wear.test.mjs:215` and `:399` (D-380), `tests/sim/gear-wear.test.mjs:250` and `:320` (D-380), `tests/sim/pressure.test.mjs:224` (D-380), `tests/sim/skills.test.mjs:899` (D-374), and `foundations/invariants.md:968` (`action-duration-minimum`). None is in a file this fix changed; the handoff names them as belonging to slices 4, 7 and 8.

Not run: `tests/sim/gear-wear.test.mjs`, its case of the targets of „Załóż”, which the handoff says fails until slice 7 and was left as it is; the whole suite (forbidden for this computer, by the handoff).

## Own-work check (section 3 of the change method)

Requirement most likely not met: the item's identifier must be no icon's name, so that the content-identifiers scan passes for the new item, and the toolmaking tree must grow by the hatchet's making with no other pair changed.
Check: `npm test -- tests/invariants/test_content_identifiers.py` (exit 0) and `npm test -- tests/sim/catalog-loot-weapons.test.mjs` (exit 0), with the grep of `hatchet` and `stoneHatchet` over `src`, `tests`, `assets` and `guidelines`.
Shows: the scan passes; the only remaining `hatchet` names in code are the icon's, as the orchestrator's answer requires.

## Walk of the running product

Not applicable: the fix renames an internal identifier and changes one test expectation; it alters no behaviour a user sees. The walk of slice 3 stands as reported in `executor-3-report.md`.

## Other places that state what changed

Search: `hatchet` and `stoneHatchet` across `src`, `tests`, `assets`, `guidelines` (outside `.the-way`, `.runs`, `dist`, `node_modules`):
- changed: the five files listed above.
- named, not changed: `src/browser/view/credits.ts` (lines 1, 15, 20 comments and the credit at 357-361) keeps the icon name `hatchet`; it is correct as an icon name, not an identifier.
- named, not changed: `tests/sim/catalog-wearables.test.mjs:97` and `tests/sim/pieces.test.mjs:65` quote D-469 with the word „hatchet”, as the decision does; not an identifier.
- named, not changed: `tests/view/icons.test.mjs:253` (`{ name: "toporek", icon: "hatchet" }`), an icon name paired with the item's name; not an identifier.
- foundation files (`foundations/environment_facts.md`, `foundations/invariants.md`) hold the fact `game-icons-hatchet-title` and the invariant's list of titles; unchanged, as no foundation file changes in this fix.

## Defects left uncorrected

- The seven foundation-check lines listed under Check 6 are quotation errors in test files of slices 4, 7 and 8 and in `foundations/invariants.md:968`. Not this fix's; carried for the request's list of findings outside the task's scope, as the handoff gives. No file of this fix is among them.
- `tests/sim/catalog-loot-weapons.test.mjs`: the case's name says „the three weapons and repairing the spear” and now also covers the hatchet's making; the name does not mention the tool. Cosmetic; not corrected, to keep the fix as small as the finding asks.

## Unread material

- Read whole: the fix handoff, `reports/fix-3-findings.md`, `.the-way/task-cycle/change/fix.md`, and the report and walk sections of `.the-way/task-cycle/change/SKILL.md` (lines 184-232).
- Not read: none of the files the handoff names. The review probe `reports/review-3-probe-identifiers.py` and its output `reports/review-3-probe-identifiers.out` were not read; I did not rerun the probe.

## Searches not found or unclear

none

## Working copies

- `.runs/executor-3/` held the check logs of the fix. Removed.
- No worktree or clone was made.
