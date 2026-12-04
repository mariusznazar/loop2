PASS 8b2c490d0581ee9ba0f0ab170d15018a6f4bbc0b

# Review of the fix of slice 3, task pierwsze-narzedzie

Fix range `a3b4c1a2cb7b2ba5d42134a5922096f75610a57a..8b2c490d0581ee9ba0f0ab170d15018a6f4bbc0b`, one commit
`8b2c490d`. `git rev-parse HEAD` in the worktree is `8b2c490d0581ee9ba0f0ab170d15018a6f4bbc0b`, the head
given; `git status --short` empty before and after. Bounded by `reports/fix-3-findings.md` (two Important
findings), per `.the-way/task-cycle/review/fix.md`.

Counts: 0 blocking, 0 Minor, 0 out of scope.

## Findings of the findings file

### 1. The identifier `hatchet` breaks the invariant content-identifiers — fixed

- The item's key is now `stoneHatchet` (`src/browser/sim/data/items.ts:503`), as the orchestrator's answer
  gives; the row's name, forms, icon `hatchet`, title and every value are unchanged. The craft pair in
  `src/browser/sim/data/skills.ts:106` and the expected list in `tests/sim/pieces.test.mjs:83` follow.
- ENTRIES of `tests/invariants/test_content_identifiers.py:97` gains
  `{"kind": "item", "id": "stoneHatchet", "name": "toporek"}`, so the tripwire holds the item and the scan
  looks for `stoneHatchet` and „toporek” in every TypeScript file under `src/browser/` outside the data.
- Evidence: `npm test -- tests/invariants/test_content_identifiers.py`, exit 0, 5 tests OK — the scan
  case and the tripwire both pass with the item written out, which is the state my probe of the first
  review simulated. A search for `hatchet` (any case, whole word) outside `.the-way`, `.runs`, `dist`,
  `node_modules` finds it in code only as the icon's name (`items.ts:506` `icon: "hatchet"`, the credit
  key and page address in `credits.ts:357-359`, the icon maps of `tests/view/icons.test.mjs` and
  `tests/invariants/test_icon_credits.py`) and as the English word in comments and in the foundation's
  prose; no identifier `hatchet` of the item is left. No foundation file changed and no exemption entered
  the invariant.

### 2. `tests/sim/catalog-loot-weapons.test.mjs` fails — fixed

- The expected `SKILLS.toolmaking.grownBy` gains `{ action: "craft", item: "stoneHatchet" }` after the
  spear's repair (`tests/sim/catalog-loot-weapons.test.mjs:202`), in the order of `skills.ts`; the
  assertion stays an exact `deepEqual`. Source: D-479 ("the making of a weapon, a tool or clothing
  „Wytwarzanie prostych narzędzi”"), which the case quotes — a requirement-side change under "Changing
  an existing test" of `guidelines/testing.md`, no weakening.
- Evidence: `npm test -- tests/sim/catalog-loot-weapons.test.mjs`, exit 0, 10 of 10 pass.

No finding was contested.

## The fix diff itself

Five one-line changes, all the rename or the two expected lists. Nothing in them computes its own
expected value or special-cases a test. The comments that read "the hatchet" (`skills.ts:105`,
`pieces.test.mjs:82`) speak of the thing, not the identifier, and need no change. The plan's *Choices*,
row 5, already reads `stoneHatchet` with the reason (`plan.md:401`), so no place that states the
identifier was left behind. The case name of `catalog-loot-weapons.test.mjs` still names only the three
weapons and the spear's repair; the fix report names this, and it was not among the findings, so I raise
nothing for it.

## Declined to judge

none

## Checks run

In the reviewed worktree, one at a time; builds wrote only the ignored `dist/`.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 | 5 tests OK |
| `npm test -- tests/sim/catalog-loot-weapons.test.mjs` | 0 | 10 of 10 pass |
| `npm test -- tests/sim/pieces.test.mjs` | 0 | 19 of 19 pass |
| `npm test -- tests/view/icons.test.mjs` | 0 | 47 of 47 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 7 errors, the same seven as at the head of the first review (quotations in `data.test.mjs:1042`, `gear-combat-wear.test.mjs:215`, `:399`, `gear-wear.test.mjs:250`, `:320`, `pressure.test.mjs:224`, `skills.test.mjs:899`, and `invariants.md:968` action-duration-minimum); none in a file of the fix |

Not run: the whole suite (forbidden by the handoff, low memory); `tests/sim/gear-wear.test.mjs`, whose
case of the targets of „Załóż” fails until a later slice, as the first review's Minor finding 3 gave and
outside this findings file; the container icon test (Docker, memory).

## Reaches beyond the dispatch

- `docs/task-cycles/pierwsze-narzedzie/plan.md`: a search for `` `hatchet` `` and `"hatchet"` — to see
  whether the plan still states the old identifier (line 401 now reads `stoneHatchet`).
- `docs/task-cycles/pierwsze-narzedzie/reports/fix-3-report.md` read whole, as `fix.md` asks.

## Working copies

- `.runs/review-3/` held the logs of the checks. Removed (by
  its full path; the directory no longer lists). Nothing kept beside this report; no worktree made.

## Unread material

none

## Searches not found or unclear

none
