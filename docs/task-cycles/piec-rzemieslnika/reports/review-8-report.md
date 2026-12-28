PASS cf0dc399126df87817f1b1a0215de92ec8cb01c4

# Review of slice 8 — the icons of the furnace and of the sword

Range `02f82179..cf0dc399`, one commit. `git rev-parse HEAD` is the head of the range, and `.the-way` stands on the pinned commit.

## Findings

Critical: none. Important: none.

### Minor

1. **The longer credits list was not checked in the phone layout.**
   - Place: the executor's report, "What I did not check"; the changed list is drawn from `src/browser/view/credit-lines.ts:63`.
   - What: the change adds two lines to „Autorzy grafiki” on the login card and in the window of Siedziba. The guideline "A change is checked in both layouts" asks for both layouts, and the walk did only the computer one, with "no browser run of it" as its only reason.
   - Why it matters: little. Both lines have the shape and the length of the lines already in the list, and the change touches no stylesheet, so I expect no visible fault. It stays unverified; I did not run a browser either.

## What was verified

- **Trust boundary, the two new files.** Each asset is exactly its source in the main checkout less the background path `M0 0h512v512H0z`, with `fill="#fff"` changed to `#f4f4f5`. Each holds one `svg` and one `path`: no script, `foreignObject`, `on*` attribute, reference, doctype or processing instruction. The sources were read only.
- **Provenance.** Both sources are byte-identical with `delapouite/furnace.svg` and `lorc/broadsword.svg` of game-icons/icons at `82d948812bfe3f269ef8f731dcdb07b08160edc4`, so the comment on `ICON_SOURCE_COMMIT` stays true.
- **Titles, authors, licence, change.** The pages `game-icons.net/1x1/delapouite/furnace.html` and `.../lorc/broadsword.html`, read in this review, head „Furnace icon” by Delapouite and „Broadsword icon” by Lorc, both CC BY 3.0. These match `data/furnace.ts`, the sword's row, the two credits and both test tables. The change sentence „bez tła, jasny kolor” is true of both files.
- **Order.** The furnace's line stands right after the extinguished campfire's (`credit-lines.ts:62-63`). The new test in `tests/view/icons.test.mjs` asserts the line by its index with a written-out text, so it fails if the line moves or is missing.
- **`credit-lines.ts` outside *Change*.** It is needed: `WITH_ICONS` there decides which icons get a line, and the furnace is no item. Nothing was added that the slice did not ask for. `view/credits.ts` needs no change, as the rows stand in `sim/data/icon-credits.ts`, as for `ore` and `pickaxe`.
- **The 98 page tests.** `tests/view` at the head: 4248 tests, 4242 pass, 6 fail, no "no credit for" message. The six are in `fight-coverage.test.mjs` (2), `held-things.test.mjs` (1) and `weapon-hand.test.mjs` (3), all about the sword's drawing in the hand. I did not rerun them on the base; the executor reports the same six there.
- **Changed tests.** `ACTIONS_AT` moves by one and two test titles and comments follow, for the line the task adds. No check is weakened.

## Declined to judge (outside the slice)

- The environment facts `game-icons-furnace-title` and `game-icons-broadsword-title` and their entries in *Rests on* of the invariant `icon-credits` are missing, while the comments of `icons.test.mjs:168` and `icon-credits.test.mjs` point at such facts: the handoff leaves them to the cycle's return step. Both facts can cite the two pages above, heading.
- The six failing sword-drawing tests: they are left to a later slice. The plan's slice 7 does not name `fight-coverage.test.mjs` among the tests left failing, but the checks at `plan.md:216` include it.
- The slice's check `python -B -m unittest tests.invariants.test_icon_file_content` cannot import `loop2_invariant_support` in that form (1 error here too): a fault of the plan's command, not of the change. The same file passes through `npm test --`.

## Checks

| Check | Exit | Result |
| --- | --- | --- |
| `npm test -- tests/view/icons.test.mjs` | 0 | passed |
| `npm test -- tests/view/icon-credits.test.mjs` | 0 | passed |
| `npm test -- tests/view/login-card.test.mjs` | 0 | passed |
| `npm test -- tests/view/page-screens-by-address.test.mjs` | 0 | passed |
| `npm test -- tests/view/headquarters-screen.test.mjs` | 0 | passed |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 | 2 tests, OK |
| `npm test -- tests/sim/content-identifiers.test.mjs` | 0 | passed |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | passed (run directly, not through the shared queue) |
| `python -B -m unittest tests.invariants.test_icon_file_content` | non-zero | import error, the test did not run in this form |
| `npx prettier --check` and `npx eslint` on the four changed TS and test files | 0, 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `node --test --test-concurrency=2 "tests/view/*.test.mjs"` through the shared queue | 1 | 4242 pass, 6 fail (above); 03:39:44 to 03:47:00, test time 436 s |
| Manual: the two assets against their sources and against upstream (`diff`, `cmp`) | — | as under "What was verified" |

Not run: the full gate (the cycle's own run), a browser walk.

No check ran longer than 15 minutes or was stopped.

## Reaches beyond the dispatch

- `src/browser/view/credit-lines.ts`, `view/credits.ts`, `sim/data/furnace.ts`, and searches of `src`, `tests`, `guidelines` and `foundations` for the other places that state the order and the counts: nothing else states what changed.
- `tests/invariants/test_icon_file_content.py`, parts of `tests/view/icon-credits.test.mjs` and `icons.test.mjs`: what the tests hold.
- `foundations/environment_facts.md`, by search: the form of a title fact and the absence of the two.
- `plan.md`, by search: the later slices that own the failing tests.
- The two pages on game-icons.net and the two raw files of game-icons/icons at the pinned commit: titles and provenance.

## Working copies

`.runs/review-8/` (logs and the four downloaded files under `dl/`) stood under the task's worktree and was removed. No worktree or clone was made; the tests built the ignored `dist/` of the reviewed worktree, whose `git status` is clean.

## Unread material

None. The guideline files of the slice, D-27, `icon-file-content`, the part-map entry, the task and the named lines of `icons.test.mjs` were read.

## Searches not found or unclear

- No environment fact for the titles of the furnace and the sword (expected, see above).
- The plan's invariant check command does not import (see above).
