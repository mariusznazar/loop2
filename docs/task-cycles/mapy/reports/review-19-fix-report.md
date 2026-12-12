PASS a571a81b5edb209b1c3d5142f12f4b125bf32833

# Review of the fix of slice 19 (variant: the fix of a review's findings), task `mapy`, range `5310ee2b..a571a81b`

Counts: blocking 0, Minor 1 (new, not blocking), out of scope 0.

## The finding of the findings file

**Finding 1 (Important): the line of the practice and „Oceń na 12 ziarnach” stood one under the other. FIXED.**

The fix diff is two rules in `src/browser/maps-screen.css` (`.send-card-foot > .send-card-practice { flex: 1 1 0; min-width: 0; }` and the rewritten comment of `.send-card-foot`) and one new case in `tests/view/send-card.test.mjs`. `send-card.tsx`, D-329 and the styleguide are untouched, as the orchestrator's ruling (way (a)) has it.

My own measurement, as in the first review: the real `tokens.css`, `styles.css` and `maps-screen.css` of the head, the markup of `FootRow`, Chromium by Playwright, `getBoundingClientRect`, both forms of the line. Probe kept at `.runs/task-cycles/mapy/reports/review-19-fix-row-probe.html` (links `wt/src/browser/…`, my removed working copy; to rerun, repoint them to `src/browser/` and serve over HTTP).

| Viewport | Card (inner row) | Form of the line | Row | Line | Button | Beside? |
|---|---|---|---|---|---|---|
| 1280 × 720 | 380 px (338.7) | „Za pierwsze rozwiązanie tej mapy dostanie wprawę.” | 338.7 × 63 | 158.9 × 63, 3 lines, right edge 195.6 | 171.8 × 40, left edge 203.6 | yes (8 px gap) |
| 1280 × 720 | 380 px | „Tę mapę już rozwiązała: przejście nie da jej wprawy.” | 338.7 × 63 | 158.9 × 63, 3 lines | 171.8 × 40 | yes |
| 360 × 740 | 344 px (314.7) | first form | 314.7 × 84 | 134.9 × 84, 4 lines, right edge 157.6 | 171.8 × 48, left edge 165.6 | yes, centres differ by 0 |
| 360 × 740 | 344 px | second form | 314.7 × 84 | 134.9 × 84, 4 lines | 171.8 × 48 | yes |

In the 1280 case the line's computed `flex-basis` is `0px` and `flex-grow` 1; at 360 the page did not scroll to the side (`scrollWidth` not above `innerWidth`). Both widths: the line's right edge is left of the button's left edge, the button keeps its own width (171.8 px) and stays at the right. The line now stands beside the button, as D-329 and the styleguide give. The numbers agree with the executor's walk (159 / 135 px, 3 / 4 lines).

I measured the card width as given to a static column, not in the running game: at 360 px I took the executor's card width of 344 px and set it; the 360 px media block of `maps-screen.css` applied (viewport 360). Not measured by me in the running game: the result under the row, the tap targets of the whole card; the executor reports them, and nothing in the fix diff touches them.

## The fix's own diff

- The new case „the line of the practice takes the room left of the button of a judging and breaks inside its own area, so the button stands beside it” reads the rules of the real stylesheet through `styledBy` (jsdom lays nothing out), for both forms of the line, and quotes the D-329 sentence that names the place; it asserts `display: flex` on the row, `flex-basis` `0px`, `flex-grow` `1`, `min-width` `0px` on the line and that the button's box has no `flex-grow` 1. I ran the mutation `flex: 1 1 0` to `flex: 1 1 auto` in my working copy: the case fails (send-card: 37 pass, 1 fail), then restored. A case that reads the rules is the most jsdom can do; the real width is the walk's, which the fix report and this review give. The first red run and the one expectation corrected (`"0"` to `"0px"`) are in the fix report; the correction changes a literal to what jsdom returns, not what the case checks.
- Code that passes a test without meeting the requirement: none; the rule is the requirement, not a value made for the case.
- The foundation: D-329 and the styleguide say „obok” / „w jednym wierszu” and are true now; the old comment that said the button stands under the line is rewritten in the same commit (WAY-420). The search of the fix report for other places (`flex-wrap`, `send-card-foot`, „button under the line”) I repeated by reading the diff and the comment: no other statement of the old behaviour stands in the product's files; `executor-19-report.md` is a record of the earlier run.

### Minor (new, not blocking)

**M1. Slice 20's second button will take the same room.** `.send-card-foot > .send-card-practice` has `flex-basis: 0` with `flex-wrap: wrap`: the row wraps only where the buttons alone do not fit (the line counts as 0 wide). With „Puść w pętlę” next to „Oceń na 12 ziarnach” the two buttons take about 172 px plus their own width, and the line gets whatever remains of the 314 to 339 px, possibly a very narrow strip (one short word per line) before the buttons wrap under one another. The fix report names it as not measured (no second button yet). Slice 20 should measure the row with both buttons; a `min-width` of the line (in an allowed unit, see the token test) would make the buttons wrap instead of the line shrinking to nothing. Not a defect today.

## Checks I ran (working copy of the head `.runs/review-19-fix/wt`, `.the-way` populated, `node_modules` junctioned)

| Command | Exit |
|---|---|
| `npm test -- tests/view/send-card.test.mjs` | 0, 38 pass |
| `npm test -- tests/view/maps-screen.test.mjs` | 0, 8 pass |
| `npm test -- tests/view/judging-cache-gear.test.mjs` | 0, 12 pass |
| `npm test -- tests/view/maps-record.test.mjs` | 0, 10 pass |
| `npm run typecheck` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `prettier --check` on `src/browser/maps-screen.css` and `tests/view/send-card.test.mjs` | 0 |
| `eslint` on `tests/view/send-card.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1, 27 errors, all in `tests/view/account-screen.test.mjs` (Slice 22's), none elsewhere |
| Mutation `flex: 1 1 0` to `1 1 auto`, `npm test -- tests/view/send-card.test.mjs` | 1, the new case fails; restored |
| The row in Chromium at 1280 × 720 and 360 × 740, two forms of the line | the table above |

Not run: the full gate (held back). `git rev-parse HEAD` in the reviewed worktree is `a571a81b5edb209b1c3d5142f12f4b125bf32833`.

## Declined to judge

- Slice 20's row with two buttons (M1 is noted, not graded as a defect of this fix).
- The hint frame over the first tile of the card, the card held in the window: other slices'.

## Reaches beyond the dispatch

none beyond the fix.md, the findings file and the fix report: I read `src/browser/maps-screen.css` around the row to see its rules together, and `tests/view/send-card.test.mjs` for `styledBy`.

## Working copies

`.runs/review-19-fix/wt` (a worktree of the head, a junction `node_modules`), `.runs/review-19-fix/` with the probe: removed (`git worktree remove --force`, `git worktree prune`, the directory by its full path; the junction removed first, `node_modules` of the reviewed worktree intact with 268 entries). The python server on port 8766 was stopped, the Playwright browser closed. Kept in `reports/`: `review-19-fix-row-probe.html`. The Playwright server's own console and snapshot files of this session stand under its own directory, which I did not find on disk to remove; they hold a static probe page only. No screenshot was taken.

## Unread material

- `reports/review-19-report.md`: my own report, from memory of this session.
- `.runs/task-cycles/mapy/task.md`, `plan.md`, `guidelines/*`, `src/browser/AGENTS.md`: not read for this review; the checks that carry their rules (size test, ESLint, Prettier, foundation check, token test is the executor's) passed or were not required by this range.
- `foundations/decisions.md`: D-329 read whole in the first review; not re-read.
- `tests/view/send-card.test.mjs`: the fix's diff read whole; the rest not re-read.
- `reports/fix-19-red-run.txt`: not opened; I took the executor's red run as a claim, and ran the mutation myself.

## Searches not found or unclear

- Not run: a repo-wide search for other statements of the old behaviour; I relied on the diff, the comment rewrite and the executor's search, which I read.
- Unclear: the directory of the Playwright server's session files (see Working copies).
