PASS 0ce8230e229cef729cb94ed50d9ab32ac2691317

# Review of the fix — task trzy-bledy-ekranow

Fix range `93310ec241a7e67643f827c64819254fa07fedf7..0ce8230e229cef729cb94ed50d9ab32ac2691317`, two commits
(`8017fefe`, `0ce8230e`); `git rev-parse HEAD` is the head given. Bounded by `reports/review-whole-findings.md`
(1 blocking, 7 Minor within the task). No plan, so no slice is named.

Counts: blocking 0, Minor 0, out of scope 0. Every finding of the file is fixed; the fix diff brings nothing new.

## Each finding of the findings file

- **Blocking 1 — D-416 gives the old-game-minimum principle as a reason: fixed.**
  `foundations/decisions.md:4931` no longer holds „, whose screens are the minimum this game takes”. „less than
  loop” and „a list with no groups reads worse at a dozen things” stay, as the finding proposed. D-416, read whole
  at the head, states no rule of a minimum anywhere else. The fix also corrected D-338
  (`foundations/decisions.md:12353-12354`), whose *Rationale* read „the views of loop are the starting point and the
  least that this game takes, departed from only for the better”. That sentence is the same principle that row 4
  withdraws, so it was within the task. It now reads „and this chronicle takes it as its model”. D-338, read whole,
  is consistent; its binding sentences did not change. A search at the head finds the principle nowhere
  (checks below).
- **Minor 1 — „Kopiuj” missing from D-207's table of acts: fixed.** `tests/view/account-screen.test.mjs:2509-2515`
  adds the row: start `twoPrograms`, address `#/programy/2`, a press on „Kopiuj”, and the expected state
  `copyProgram(start, 2).state`. The test passes. The author reports seeing it fail with `onCopy` emptied
  (`expected ["saveGame"], got []`).
- **Minor 2 — the separation test could not see a shared record: fixed.** `tests/sim/program-list.test.mjs:617-661`.
  Each act now starts from `copied()`, a list built of fresh records. The expected `original` and `made` are other
  fresh records built from `programFromRules`. A content object changed in place would therefore differ from the
  written-out expectation, and the test would fail. It checks edit, rename and delete from both sides, six
  assertions. The comment now says what the test catches. The author reports seeing it fail under an in-place
  `withProgramContent`.
- **Minor 3 — „copy” for the program „Kopiuj” makes: fixed.** D-169 *Verification*, *Rationale* and *Rejected*,
  D-167 *Rationale* and *Rejected*, the docstring of `copyProgram` (`src/browser/sim/programs.ts:565-572`), the
  comment of `onCopy` and the test titles and comments now say „the program „Kopiuj” makes”. At the head,
  `git grep -E "copy of a copy|a copy made by „Kopiuj|copy of „Las"` finds nothing. In D-167 and D-169, „copy”
  is left only for the map run's copy, as the glossary defines it.
- **Minor 4 — the bar could take the focus away: fixed.** `src/browser/view/maps-choose-bar.tsx:24-58`. When the
  watch reports the section back in the window while the focus stands inside the bar, the heading of „Kto idzie”
  takes the focus with `preventScroll` before the bar is unmounted. A click on the button still goes through
  `takeTo`, which moves the focus to the heading first, so the watch's later report finds no focus in the bar and
  does nothing twice. The effect's dependency list names all three refs (rule "Efekty" of
  `guidelines/coding-browser-module.md`). The new test at `tests/view/maps-screen.test.mjs:805-837` checks the
  focus on the heading and that nothing scrolled. The author reports seeing it fail with the focus line taken out.
  The fix's behaviour in a real browser is unchecked; see below.
- **Minor 5 — the layout rule of a gone button: fixed.** The wrapper `.maps-card-top` is gone from
  `src/browser/view/map-card.tsx` and its rule from `src/browser/maps-screen.css`; `git grep maps-card-top` finds
  nothing. `.maps-card-heading` (`src/browser/maps-screen.css:234-240`) keeps its own flex layout with wrapping.
  Standing directly in the card, it lays the name, the icons and the tags out as before. That is read from the
  CSS, not seen in a browser.
- **Minor 6 — D-327's *Rejected* counting „no button at the top”: fixed.** `foundations/decisions.md:11185` now
  ends that variant at „run together — on the side-by-side …”.
- **Minor 7 — rejections by a departure from loop alone: fixed.** D-311 (`foundations/decisions.md:11681`) and D-368
  (`foundations/decisions.md:12159`) now give the cost to the player: „so the player looks for the ways on in two
  places”. The two remaining „a departure from loop” clauses stand beside their own reasons, which the finding
  accepted. They are D-416 at line 4931 („the player learns one thing under two names”) and D-40 at line 5142
  („a busier program”).

## The fix diff itself

Nothing broken found. The fix changes no binding sentence of any decision, so no `decision:` quotation needed to
follow. No test assertion was weakened: the separation test asserts more than before, and the table of acts gains a
row. No product code is shaped to a test's input. No reserved choice is taken, and no file of a trust boundary
changed (the diff touches `foundations/decisions.md`, two view modules, one stylesheet, `programs.ts` comments,
`programs-entry.ts` comment and three test files).

## Declined to judge

none

## Checks run

| Command or method | Exit / result |
|---|---|
| `git rev-parse HEAD` | `0ce8230e…`, the head given |
| `npm run build`, then `node --test` on `tests/view/maps-screen`, `hints-maps-screen`, `tests/sim/program-list`, `tests/view/account-screen`, `program-list` (view), `map-lines`, `map-catalog`, `previous-save` (`.test.mjs`) | build 0; tests 0, 341 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | 0; 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0; 0 error, 0 warn, 119 info |
| `npx eslint` on the 7 changed `.ts`/`.tsx`/`.mjs` files | 0 |
| `npx prettier --check` on those files and `src/browser/maps-screen.css` | clean |
| `npm test -- tests/quality/test_function_and_file_size.py` | OK |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | OK |
| `git grep -n -i -o -E ".{40}(minimum this game\|the minimum (of\|that)\|least that this game\|starting point\|for the better\|only where the result\|never worse\|floor and not\|is the floor\|at least as legible\|a departure from (the old )?loop).{40}" -- foundations guidelines AGENTS.md .claude .agents src/browser/AGENTS.md` | only D-416:4931 and D-40:5142, both „a departure from loop” beside a reason of their own |
| `git grep -n -i -E "copy of a copy\|a copy made by „Kopiuj\|copy of „Las" -- foundations src tests` | nothing |
| `git grep maps-card-top` | nothing |
| Manual: the fix diff read whole; D-416 and D-338 read whole, as the handoff adds | as above |

Not run: the full gate `npm test`, which the handoff forbids; CI on the request is the gate. I did not check
Minor 4's focus case or Minor 5's heading in a real browser, and neither did the author; the jsdom test proves only
the logic (D-88). I did not repeat the author's deliberate mutations; their reported failures fit the tests as
read. No check ran longer than 15 minutes; the longest, the build and the Node tests, took 38 s.

## Reaches beyond the dispatch

none beyond the handoff's additions (D-338 and D-416, read whole).

## Working copies

`.runs/worktrees/trzy-bledy-ekranow\.runs\review-whole\` held the outputs of the checks.
It is removed. No worktree was made. `dist/`, the build output, stays as the product's own tool made it. The
reviewed worktree's `git status` is clean.

## Unread material

Decisions read whole of my selection: the 17 of the first review, plus D-416 and D-338, which this handoff adds;
both were read whole at the new head. No decision that the fix bears on stayed unread. Guideline files not read
whole: none.

## Searches not found or unclear

none
