# Executor report: slice 5, the line of the journey records on the card in Siedziba

**Status:** `done with concerns`

Concerns: (1) the foundation check shows 8 errors that I did not verify on the base; none is in my files (see Checks). (2) The walk screenshots are not pushed to the screenshots repository: that push publishes to a public repository, and the handoff does not authorize it, so the orchestrator or the human decides. (3) Two cases of the walk are checked in jsdom only (see Walk).

## Commits

- `761082258` on branch `slice/rekordy-5`: `feat: :sparkles: show the journey records on the card of a character in Siedziba`. Base `0c5b56a1c`. Not pushed, not merged.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/team-lines.ts` | 12 | 0 |
| `src/browser/view/team-cards.tsx` | 10 | 1 |
| `src/browser/headquarters.css` | 12 | 0 |
| `tests/view/journey-records-card.test.mjs` (new) | 254 | 0 |

What changed: `journeyRecordsLine(character)` in `team-lines.ts` returns `null` while `farthest` is 0, and otherwise „Podróże: najdalej {n}, z powrotem {m}”, with the first count declined by `tilesText` from `journey-words.ts`. `TeamCard` in `team-cards.tsx` draws it as `<p class="team-member-records">` after `CardStatus` and before the report and the foot. `.team-member-records` in `headquarters.css` takes `--font-size-detail` and `--text-secondary`, with `overflow-wrap: anywhere`. The screen Postać is not touched.

## Test first

The stub `journeyRecordsLine` returned `null`, so the file's tests reached their assertions. Command `node --test --test-concurrency=2 tests/view/journey-records-card.test.mjs`, exit 1: 1 pass (the absence at 0), 8 fail on assertions (`expected "Podróże: najdalej 31 kafelków, z powrotem 18", got null`, and the like). Raw log: `reports/executor-5-evidence/red1.log`. Then the implementation.

## Checks run

| Check | Command | Exit | Result |
|---|---|---|---|
| Dependencies | `npm ci` through `heavy.py` | 0 | log in the scratch copy, removed |
| Build | `npm run build` (twice) | 0, 0 | 38 s on the second run |
| Failing test before the change | see above | 1 | 8 fail on assertions, as stated |
| Card and team-lines tests | `node --test --test-concurrency=2 tests/view/journey-records-card.test.mjs tests/view/team-lines.test.mjs` | 0 | 28 of 28 pass; `reports/executor-5-evidence/green1.log` |
| Headquarters screen, alone | `node --test tests/view/headquarters-screen.test.mjs` | 0 | 71 of 71 pass |
| Typecheck | `npm run typecheck` | 0 | |
| Lint | `npx eslint` on the three `.ts`/`.tsx`/`.mjs` files | 0 | |
| Format | `npx prettier --check` on the three files and `headquarters.css` | 0 | `prettier --write` first, on the test file and the two TS files |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 1 | 8 errors, below |

Foundation errors, none in a file of this change:
- `tests/sim/carried-journey.test.mjs:79`, `:103`, `:362`, `tests/sim/carried-versions.test.mjs:1446`, `tests/sim/closed-outings.test.mjs:303`: "the quotation stands in no binding sentence of `D-546`".
- `tests/sim/journey-beside.test.mjs:195`, `tests/sim/journey-run.test.mjs:511`: "… of `D-200`".
- `foundations/invariants.md:1652`: `journey-practice` reads `test` and no test cites it.

I did not run the check on the base, so I cannot say these are "those Slice 1 left". The new test file and the changed files produce no error. Unchecked by me: the full suite, `tests/quality`, `tests/sim` and `tests/view` as directories (forbidden on this computer; GitHub Actions runs them), and the one command of the repository.

Memory before the heavy steps: 14.6 GB, then 12.97 GB and 13.47 GB; the limit was 5 GB.

## Own-work check

- Requirement: the line is absent at `farthest` 0, reads both numbers with the first declined as the journey screen does, stands under the state and „Zatrzymaj” and above the foot, and the screen Postać has none. Check: the nine tests above, plus the browser walk below. Result: all pass.
- Mutation thought: a `< 0` instead of `<= 0` fails the absence test; a line placed after the foot fails the order tests; a wrong noun form fails the forms test; a missing token style fails the style test.
- Each test names its break in its comment. The `decision:` lines quote D-447 verbatim; the foundation check reports no error in the new file.

## Walk (`task-cycle/change/walkthrough.md`)

Judged first: the change alters what a user sees on Siedziba, so the walk was made. The product runs (`npm run local`, line `Local game: https://127.0.0.1:62899`). Browser: `playwright-cli`, headless, one at a time, lock `.runs/browser.lock` taken once and released.

State: composed by `reports/executor-5-evidence/compose-records.mjs` (Ala 31/18, Ola 1/0, Ela 0/0, all at the camp), sent through `PUT /api/saved-game` (answer `200 {"revision":1}`), then reload. Account made on the login card with `agent@example.test`.

| Case | By what | Verdict |
|---|---|---|
| Desktop 1280 × 720, no touch: Ala's card shows „Podróże: najdalej 31 kafelków, z powrotem 18” | DOM text read in the page and screenshot `executor-5-evidence/a screenshot, kept outside the repository` | ok |
| Desktop: Ola's card shows „Podróże: najdalej 1 kafelek, z powrotem 0” (the singular form) | DOM text | ok |
| Desktop: Ela's card (farthest 0) has no line | DOM | ok |
| Desktop: the line comes after the state line and before the foot; the card's children read head, status, records, foot | DOM order | ok |
| Desktop: no side scroll (`scrollWidth` equals `clientWidth`, 1280) | DOM | ok |
| Desktop: the line is drawn in the secondary colour, computed `rgb(184, 169, 150)`, size 13 px | computed style | ok (I read the computed value, I did not compare it with the token's value) |
| Screen Postać of Ala (`#/postac/1`, screenshot `a screenshot, kept outside the repository`): no records line in the visible text | visible text and screenshot | ok |
| Phone 360 × 740, touch, signed in by tap: the same three lines in the same order | DOM | ok |
| Phone: `phone-measure.js` on Siedziba, after a tap on „Pomiń” in the first tutorial step | measure | `scrollsToTheSide` false, `textOverItsFrame` empty, `touchAreasSmallerThan48` empty; `measure-siedziba-phone2.json` |
| Phone: the line in one row under the state line, no overflow | screenshot `a screenshot, kept outside the repository` | ok |
| Card of a character in an earning loop: „Zatrzymaj”, then the line, then no foot | jsdom order test only | not checked in the browser: composing a running earning loop needs `solvedMaps`, `completedMaps` and `startLoop`, not done in this slice |
| Long line wrapping inside the card at 360 px | not exercised: the line fits in one row | not checked in the browser |
| Screen Postać on the phone | not checked | not checked (desktop only) |
| Firefox and Edge | not run | not checked (the styleguide leaves them to a separate manual session) |

What fell wrong: nothing in the card. Observed, not a fault of this change: a navigation to `#/postac/1` redraws with a delay, and the run-code click on the link „Ala” timed out once before the screen drew. The first-visit tutorial window covers the top of Siedziba for a new team; on the phone it made the measure list the menu items, which cleared after the step was dismissed.

Console: one error, `401` on `GET /api/account` before sign-in, expected. Nothing else.

Side observation: none beyond the tutorial window above.

Not checked and why: the rest of the walk belongs to Slices 3–9 as the plan gives it; the card's Zatrzymaj order and the wrap are covered above.

Screenshots: `a screenshot of the walk, kept outside the repository`, `a screenshot, kept outside the repository`, `a screenshot, kept outside the repository`. Not pushed to `github.com/mariusznazar/screenshots`, so there is no embeddable link yet. The push is the orchestrator's or the human's step.

## Reaches beyond the dispatch

- I read the user's own scripting, git and search rules before writing the composing script and before the commit; the hook showed them once each and I repeated the blocked call.
- `.claude/skills/loop2-play/SKILL.md` sections: as named. Not read: "Save the console and the chronicle" and "Where the CLI fails: Playwright MCP" (not needed).
- `guidelines/styleguide-browser-view.md`: read lines 1–787 of 1452 (the rest was not read; the parts about roles, text-secondary, the phone layout and the touch targets were covered by the lines read). Unread material: lines 788–1452.
- `foundations/decisions.md` D-447 at lines 5277–5305: read in full.

## Other places that state what changed

- Searched: „z powrotem”, „team-member-stopped”, „Podróże:” across the tracked files. The hits are the decisions, the guidelines, the sim code and the tests that already exist. No file states the card line as a fact that the change makes false.
- Changed outside the Change: none.
- Repeats of code taken over: none.

## Working copies

- Scratch directory `.runs/executor-5` of this worktree: removed. Its two screenshots, the composing and send scripts, the state document, the measure output and the test logs were moved to `reports/executor-5-evidence/`.
- `.playwright-cli/` of this worktree (console logs and page snapshots of the CLI): removed after the console check.
- `.runs/local-start/` (the local start's account database, made by the product's own start): left in place; it is the product's own and ignored by git.
- The worktree `.runs/wt-slice-5` itself is the assigned worktree and is not removed.

## Choices

- Placed the line in `TeamCard` between `CardStatus` and `CardReport`, as the plan's "above the report and the button" asks, and not inside `CardStatus`, which holds the state lines and „Zatrzymaj”.
- Used `overflow-wrap: anywhere`, the rule the card names and its neighbours use, for the line; the cost is that a long word could break inside the card, which is the intent.
- Did not push the walk screenshots. Rejected: pushing them with `gh` now, which publishes to a public repository without the orchestrator's or the human's say-so.
