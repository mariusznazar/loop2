# Fix report — findings of the review of the whole change

**Status:** done

**Commit:** `30c7237c` — `docs: :memo: correct what the removal of the bend sheets left untrue` (range of the fix `79980c94..30c7237c`, not pushed).

## Findings

1. **Fixed.** `tests/view/drawings-list.test.mjs`: the comment over `movementRows` says "after the three of its sheets". Check: the test file passes.
2. **Fixed.** `src/browser/sim/data/scene.ts`: the comment over `SCENE_MAGES` is wrapped. Check: read in the diff; typecheck passes.
3. **Fixed.** Check 3 of `loop2-scene-art`, both copies: a sentence says that `.runs/<name>/mage.png` is the file that `node scripts/mage-sprites.mjs --standing .runs/<name>/mage.png` writes, as in check 1. Check: the copies compare equal (`cmp`); `test_loop2_scene_art_skill.py` passes.
4. **Fixed.** Line `decision: D-710` added at "after the end, a movement that does not repeat stands on its last image" (`tests/view/scene-movement.test.mjs`) and at "under reduced motion the character stands at its place at once, on the still image" (`tests/view/scene-described-movement.test.mjs`, beside its D-317 line). D-710 *Verification* names as unchecked only the gathering with no sheet and what each hand holds. Check: `foundation_check.py` exit 0; both test files pass. The still image is cited at the scene test, not at "with no time passed to count ...", since it shows the behaviour under the setting itself.
5. **Fixed.** `src/browser/drawings/drawings-list.ts`: `CharacterMotions` is now `FigureMotions`, with a comment that covers the creatures' sheets and the characters' columns. Check: typecheck; no other use of the old name in `src/` or `tests/`.

## Files (added / removed lines)

| File | + | - |
|---|---|---|
| `.agents/skills/loop2-scene-art/SKILL.md` | 2 | 1 |
| `.claude/skills/loop2-scene-art/SKILL.md` | 2 | 1 |
| `foundations/decisions.md` | 2 | 3 |
| `src/browser/drawings/drawings-list.ts` | 7 | 6 |
| `src/browser/sim/data/scene.ts` | 2 | 2 |
| `tests/view/drawings-list.test.mjs` | 1 | 1 |
| `tests/view/scene-described-movement.test.mjs` | 1 | 0 |
| `tests/view/scene-movement.test.mjs` | 1 | 0 |

## Changed tests that hold a decision (name them in the request)

- `tests/view/scene-movement.test.mjs`, "after the end, a movement that does not repeat stands on its last image": new line `decision: D-710`.
- `tests/view/scene-described-movement.test.mjs`, "under reduced motion the character stands at its place at once, on the still image": new line `decision: D-710`.

No assertion changed. D-710 keeps its mark `the cycle's`; its sentences in the report of the author stand.

## Checks

| Command | Exit |
|---|---|
| `npm run typecheck` | 0 |
| `npm test -- tests/view/scene-movement.test.mjs` | 0 |
| `npm test -- tests/view/scene-described-movement.test.mjs` | 0 |
| `npm test -- tests/view/drawings-list.test.mjs` | 0 (again after Prettier: 0) |
| `npm test -- tests/view/drawings-page.test.mjs` | 0 |
| `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` | 0 |
| `python -B scripts/test.py tests/quality/test_quality_invariants.py` (through `heavy.py`) | first 1, then 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 errors, 0 warnings) |

The first run of the quality test failed on the format of `drawings-list.ts`, which `npx prettier --check` also reported; `npx prettier --write` on that file, then the same command passed. Not run: the rest of the gate (CI on the request).

## Reaches beyond the dispatch

none

## Working copies

`.runs\author\` (an edit script and logs) — removed.

## Other places that state what changed

Searched `src/` and `tests/` for `CharacterMotions`: no use left after the rename. The sentence added to the skill stands in both copies. The unchecked list of D-710 stands only in its entry. No other place states what the fix altered.

## Defects left uncorrected

none

## Unread material

none

## Searches not found or unclear

none

## Choices

- Finding 4 fixed by adding the two lines, not by leaving the entry as the template allows. Way rejected: contesting. Cost if wrong: two comment lines and one sentence to take back.

## Problems observed

none
