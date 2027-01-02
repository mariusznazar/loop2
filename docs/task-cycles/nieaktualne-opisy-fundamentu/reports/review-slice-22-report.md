PASS 7a95e22f04735f6e08879ae042ddaa4c623ab7eb

Review of slice 22, range `f74856a26..7a95e22f0` (one commit, six files). HEAD confirmed as the head given.

## Findings

Critical: none. Important: none.

### Minor

**M1. The refusal of the label can be lost without any sign.** `scripts/drawing-variants.mjs:178`, `scripts/drawings.mjs:166-171`.
`readVariant` compares `label === presentLabel`. Where `known.presentLabel` is missing, the comparison is never true and a variant named `obecny` is accepted. The script takes the constant from a dynamically loaded module, so a renamed export gives `undefined` with no error, and no type check reads the `.mjs`. Before the change the refusal could not be lost this way.
No test covers the handing over: `tests/drawing-variants.test.mjs:13` supplies its own `presentLabel`, and `tests/invariants/test_application_build_drawings.py` has no case with this label. The executor's own-work check names this risk, but its check (the unit test) cannot catch it in `drawings.mjs`.
Evidence, a probe in a worktree of the head, with a valid PNG of one pixel at `assets/sprite-variants/things/dust/obecny/picture.png` and `node scripts/drawings.mjs --build-only`:
- unchanged head: refused, "the label obecny is the present drawing's own"; no `dist/drawings/` left;
- line `presentLabel: PRESENT_LABEL,` deleted from `scripts/drawings.mjs`: exit 0, and `variants.json` lists the variant `obecny`;
- `PRESENT_LABEL` renamed in `src/browser/drawings/*.ts` alone: compiles, exit 0, and `variants.json` lists it.
Minor, because the code at the head refuses correctly, and the consequence of a later break is two cells of one label on a developer's page, with no file outside the directory reached and no unsafe picture let in (`checkPng` still runs).
Ways out: `readDrawingVariants` throws where `known.presentLabel` is not a string, or one case of the build test puts a variant `obecny` on disk.

## Against the task

- The label stands in one place in product code: `src/browser/drawings/clip-rows.ts:79`. My own search for `obecny` in `scripts`, `src`, `assets`, `guidelines`, `tests`, `.claude` and `foundations` finds otherwise only expected values of tests and the prose of `assets/sprite-variants/README.md:17`, which is right.
- The home avoids a cycle of imports: `clip-rows.ts` imports neither of the other two.
- The refusal and its message are the same; its test is unchanged save for the input.
- The tempo comment no longer cites D-600. I read each remaining citation of D-600 in `src` and `scripts`. The two the executor kept are right: `scene-movement.ts:269` ("what is loaded is on the page") rests on "The page shows everything the game's data give the scene to draw"; `drawings-list.ts:657` (the light of the furnace "as in the game") on "a variant of a drawing looks on it as it looks in the game". So no change of `scene-movement.ts` is due.
- The page shows what it showed: the value is the same, and no logic of the rows changed. The executor judged that no behaviour a user sees changes; I agree. No screenshot is due, and none is committed.
- Crafted input at the boundary: the check of letters, digits and hyphens still stands before the comparison, so no new text from a folder's name reaches an address or the message. The label in the message comes from the code, not from the file.
- No reserved choice, no binding sentence and no invariant test changed; no irreversible operation; no code made for a test.

## Declined to judge

- The comment in `tests/view/drawings-motion.test.mjs` that the same row of the task names: out of scope, the plan gives it to slice 15. My search of the file for `cycle`, `cykl` and a decision number found nothing.
- A label that differs from `obecny` only in the case of its letters is accepted: out of scope, the behaviour is older than this change.

## Checks

| Check | Exit |
|---|---|
| `npm run typecheck` | 0 |
| `npm test -- tests/drawing-variants.test.mjs` | 0 |
| `npm test -- tests/view/drawings-unit.test.mjs` | 0 |
| `heavy.py -- npm test -- tests/quality/test_quality_invariants.py` | 0 (8 tests, 82 s) |
| `heavy.py -- npm test -- tests/invariants/test_application_build_drawings.py` | 0 (16 tests, 182 s) |
| Probe of M1, three runs of `node scripts/drawings.mjs --build-only` | refused / 0 / 0, as M1 gives |

Not run: the whole gate (the cycle's own run). No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `tests/invariants/test_application_build_drawings.py`, lines 1-330: whether the handing over of the label has a test.
- `plan.md`, search for `drawings-motion`: which slice holds that part of the task's row.

## Working copies

`.runs/review-slice-22/wt`, a worktree of the head with a junction to this worktree's `node_modules`: the junction was removed first, then the worktree; `git worktree prune` ran. The directory `.runs/review-slice-22/` with my logs is removed too. No remainder.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 470-535 (the drawings page and its neighbours) and a search for `drawings`, `comment`, `constant`, `D-60`; the rest not read, since the change alters nothing that is seen.
- `guidelines/testing.md`: read from the start into the table of who may do what under "Trust boundaries", and the headings and "Bad" lines of the rest; the rest not read whole.
- Of the code: `clip-rows.ts`, `movement-rows.ts`, `drawings-list.ts` and `scene-movement.ts` read by the diff, the imports and the ranges named, not whole. Both scripts read whole.

## Searches not found or unclear

none
