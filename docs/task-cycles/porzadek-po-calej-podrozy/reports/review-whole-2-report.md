PASS 0f7e231663d810da144ddfd754049fe6ec1a89e3

Review of the fix of the findings of the review of the whole change, range e5fa732af..0f7e23166. The findings file holds four Minor findings; all four are fixed, and the fix broke nothing.

## Findings of the findings file

1. **Fixed.** `guidelines/styleguide-browser-view.md:1356` now states the room kept under the drawing. Each clause agrees with the code: the computer layout alone (`data-longest` is absent on the phone, `src/browser/view/map-card.tsx`), the longest line of the map or, on a journey, of all lands (`longestTileLine` in `src/browser/view/tile-list.ts`), the line whole, the empty room under a shorter one (`src/browser/run-screen.css`, `.tile-line[data-longest]`).
2. **Fixed.** `src/browser/view/character-screen.tsx:43` is the one import from `../sim/loop-state.js`.
3. **Fixed.** The expression stands once, as `AWAY_TARGET` in `src/browser/view/rule-sentence.ts:101`; a search of `away.label` in `src/` at the new head finds only it. `scene-picture.ts` imported from `rule-sentence.ts` before, so the fix adds no link between files. The words of the rule and of the badge are the same as before; the tests of both pass.
4. **Fixed.** The paragraph is wrapped again in both copies of the play skill; a comparison by words shows no changed word, and the copies are the same byte for byte.

No finding was contested.

## New findings in the fix

### Critical

none

### Important

none

### Minor

none

## Declined to judge

none

## Checks run

Run in the task worktree, on its `dist/`, which holds the fixed code (`AWAY_TARGET` is in both built files).

| Command or method | Result |
|---|---|
| `node --test --test-concurrency=2 tests/view/{scene-badge-words,journey-signposts,rule-pick-view,scene-picture,character-screen,journey-map}.test.mjs` (through heavy.py) | 181 pass, 0 fail |
| `eslint` and `prettier --check` on the three changed files of `src/` | exit 0, exit 0 |
| `npm test -- tests/quality/test_styleguide_length.py`; `npm test -- tests/quality/test_guideline_tables.py` | exit 0, exit 0 |
| `foundation_check.py`; `check_instructions.py` | 0 errors; 0 errors, 0 warnings |
| `git diff --word-diff` and `cmp` on the play skill | no changed word; same |
| Search for other places that state what the fix altered | the comments in `run-screen.css` and `map-card.tsx` agree with the new line of the styleguide |

Not run: a build of my own (the worktree is read-only to me; the fix report gives exit 0); all tests, whole `tests/sim` and `tests/view` (left to CI by the handoff); StrykerJS (no rule of `simulation` changed in the fix); the browser tests (no style or markup changed in the fix).

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

none

## Working copies

None made.

## Unread material:

none

## Searches not found or unclear:

none
