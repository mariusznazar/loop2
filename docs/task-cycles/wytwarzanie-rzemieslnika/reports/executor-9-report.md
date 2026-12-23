# Executor report — slice 9

**Status:** done

**Slice:** 9 — the tests of making and repair have a craftsman for their maker.
**Base:** 8ab377ca. **Commit:** 8d97c421 `test: :white_check_mark: give the tests of making and repair a craftsman for their maker` (one commit, no product code).
**Worktree:** .runs/worktrees/wytwarzanie-rzemieslnika
**Pin check:** `.the-way` is at 49639a42, the commit the gitlink records.

## Files changed

| File | Added | Removed |
|---|---|---|
| tests/sim/actions.test.mjs | 31 | 29 |
| tests/sim/catalog-loot-weapons.test.mjs | 8 | 4 |
| tests/sim/catalog-wearables.test.mjs | 6 | 3 |
| tests/sim/hatchet.test.mjs | 17 | 19 |
| tests/sim/piece-wear.test.mjs | 14 | 10 |
| tests/sim/pieces-run.test.mjs | 9 | 10 |
| tests/sim/pieces.test.mjs | 50 | 41 |
| tests/sim/skills.test.mjs | 77 | 30 |
| tests/sim/spells-data.test.mjs | 5 | 2 |
| tests/sim/weapon-wear.test.mjs | 21 | 7 |

Total: 10 files, 238 insertions and 155 deletions (`git show --stat 8d97c421`).

## Baseline on the slice's base (8ab377ca)

Each of the ten files exited 1 before my change. Failing titles per file: actions 11, skills 7, hatchet 4, piece-wear 3, pieces 17, pieces-run 4, weapon-wear 3, catalog-loot-weapons 1, catalog-wearables 2, spells-data 2. The cause was the tree removed in slice 8 (`toolmaking`, and its branches under the old names) that the tests still named.

## Checks (after the commit's final state)

Each run is `npm test -- <file>`, one at a time, in the foreground:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/actions.test.mjs` | 0 | pass 35, fail 0 |
| `npm test -- tests/sim/skills.test.mjs` | 0 | pass 27, fail 0 |
| `npm test -- tests/sim/hatchet.test.mjs` | 0 | pass 7, fail 0 |
| `npm test -- tests/sim/piece-wear.test.mjs` | 0 | pass 8, fail 0 |
| `npm test -- tests/sim/pieces.test.mjs` | 0 | pass 22, fail 0 |
| `npm test -- tests/sim/pieces-run.test.mjs` | 0 | pass 11, fail 0 |
| `npm test -- tests/sim/weapon-wear.test.mjs` | 0 | pass 12, fail 0 |
| `npm test -- tests/sim/catalog-loot-weapons.test.mjs` | 0 | pass 10, fail 0 |
| `npm test -- tests/sim/catalog-wearables.test.mjs` | 0 | pass 10, fail 0 |
| `npm test -- tests/sim/spells-data.test.mjs` | 0 | pass 15, fail 0 |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 0 | 0 errors |
| `npx prettier --check` on the ten files | 0 | clean |
| `npx eslint` on the ten files | 0 | clean |

Not run: the full gate (`npm test` with no argument), as the handoff asks. The repository's full suite therefore stays unchecked by me.

## What changed, and the choices behind it

1. **The maker.** The old helpers gave one tree at practice 35 (level 4 of the old tree). Each helper now gives the three craftsman trees at level 4 (weapon and clothing practice 15, tool practice 22), so the rope, the club, the hatchet and the clothing are all made by a craftsman. Where a test drew at the old top level it now draws at level 4, as the handoff asks. `skills.test.mjs` and `weapon-wear.test.mjs` also set the trees per branch: a saved game refuses a rank whose branch belongs to another tree (`src/browser/sim/saved-game.ts`, `characterSkills`).
2. **Branch ids.** The nimble-hands branch is `weaponNimbleHands`, `toolNimbleHands` or `clothingNimbleHands` now. The old id `nimbleHands` silently matched no branch, so several tests showed no shortening at all.
3. **Naprawa.** Its tree is the weapon tree at practice 15 (level 4, tier 4). Its price is still 3 points.
4. **New case (task point 16, *To do*).** In `skills.test.mjs`: at 8 points (practice 1000) all three ranks of „Mocne wiązanie” are bought (8 → 7 → 6 → 4), and at 1 point the second rank is refused.
5. **Reveal test in `actions.test.mjs`.** „Napraw enters with its tree in the minute the first fibre is gathered” could not hold: the repair grows the club, and the club is brought by the stone (D-121). The fibre now brings the rope's tree and the clothing trees. I moved the trigger to the stone: the test still proves that the repair enters with its tree in the minute the tree is first revealed, and not in one that reveals no tree. The items list in that minute is the club, the stone knife, the spear and the stone hatchet. **D-121 also names the flint as revealed by the stone. There is no flint in `src/` at all (I grepped it), so the flint is not in the data yet and the test does not expect it.** This may be a later slice's item, not a fault of slice 8; the orchestrator should decide.
6. **Laid shield in `pieces.test.mjs`.** The shield now draws its blows from a laid branch on the clothing tree (`laidShield`). The club's laid branch stays on the weapon tree.
7. **Fourth-level test in `pieces.test.mjs`.** It no longer pushes thresholds onto the tree: the weapon tree now has eight levels, so levels 5 to 7 exist.
8. **Counts.** `spells-data.test.mjs` now expects 17 character skills (18 of D-495 less the fourth craft tree, „Krzesanie ognia”, which no slice has added yet) and 13 branches with a count unit (the old 10 plus „Ostra krawędź”, „Wytrzymałe narzędzia” and „Mocna tarcza”).
9. **Comments.** `piece-wear.test.mjs` header now says D-380 states the order of the refusals (hand, wear, lack of rope), not the number, and cites D-562 for the binding. `hatchet.test.mjs` comments name D-562 for „Mocne wiązanie”.

Choices rejected: (a) keeping the fibre trigger and asserting that the repair does not enter with it (that would change what the test proves); (b) making each helper give only the one tree the item grows (more cases to write per file, and the items then differ by the item's tree).

## Other places that state the old tree (outside my Change, not changed)

Found by `git ls-files -z -- ':!.the-way' | xargs -0 grep -l "toolmaking\|prostych narzędzi"`:
- `foundations/decisions.md` (decision texts; records, left as they are).
- `src/browser/sim/data/former-names.ts` (former-name table; correct to keep).
- `tests/balance/progression-character.test.mjs`, `tests/sim/action-targets.test.mjs`, `tests/sim/archetype-reason.test.mjs`, `tests/sim/carried-documents.mjs`, `tests/sim/carried-versions.test.mjs`, `tests/sim/discovery.test.mjs`, `tests/sim/former-names.test.mjs`, `tests/sim/repertoire.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-version-24.json`, `tests/sim/team.test.mjs`, `tests/sim/tree-entry.test.mjs`.
- `tests/view/archetype-picks.test.mjs`, `tests/view/carried-notice.test.mjs`, `tests/view/character-gear.test.mjs`, `tests/view/character-skills.test.mjs`, `tests/view/item-badges.test.mjs`, `tests/view/knowledge-lines.test.mjs`, `tests/view/program-editor.test.mjs`, `tests/view/repair-pick.test.mjs`.

I did not run these. Some may fail in the full suite; that is for the full gate or a later slice.

## Unread material

- `guidelines/testing.md:282-562` — not read (the handoff's range). I read `guidelines/testing.md:1-154`.
- `foundations/decisions.md` D-472 and D-473, whole — not read. I read the text of D-145, D-121 (the fibre and stone sentences), D-195 and D-562's header only through grep.
- Foundation entries, rows 5 and 14 of the plan — not read (the handoff's list; the plan's entries are for the foundation step, not for code).
- `src/browser/sim/skills.ts` lines 25-28 and 44-48 — read through `skills.ts` in the excerpt the first `sed` printed (`newSkills`, `copySkills`, `skillProgress`).

## Searches not found or unclear

- The flint (D-121 says the stone brings it): no hit for `flint` or `krzesiw` in `src/browser/sim` (grep).
- Whether D-121's sentence „Napraw enters ... together with its tree” means the club's minute or the fibre minute: read as the club's minute (the repair grows the club), so the trigger moved to the stone.

## Working copies

None made beyond my test logs in `.runs/executor-9/`, which I removed (full path `.runs/executor-9`). No worktree or clone was made.

## Commit hygiene

Staged by explicit path (ten files), not `git add -A`. No product code changed. I did not fetch, merge or push.
