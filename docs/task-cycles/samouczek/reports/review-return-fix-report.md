PASS 4a4a861b7092beccbcbceae95823e90db0ed659f

# Review of the fix of the review of the return step, task samouczek

Range `b6fd0e7de7e44438fe1ef927ed3f097232bb0318..4a4a861b7092beccbcbceae95823e90db0ed659f`, two commits:
`61a25ecc` (react-hint.tsx, maps-screen.tsx, hint-frame.test.mjs, hints-maps-screen.test.mjs) and
`4a4a861b` (styleguide rule „Hints of the tutorial”, one clause). `git rev-parse HEAD` is the head given;
the worktree is clean.

## Findings of the findings file

**I-1 (D-482's sentence on the reach under a frame vs. hint 1 on Mapy): fixed.**

- `lay` (`src/browser/view/controls/react-hint.tsx:178-185`) no longer skips the controls before the
  stack in the document; it skips only the stacks, the window `over` and an element that holds the
  stack (`part.contains(host)`), which the old order test excluded silently. Every control of the
  screen whose box lies under a frame's box, not beside it, is made `inert` — what D-482's sentence and
  its clause `tests:` say, unchanged.
- My probe of the first review, run again on the new head
  (`node --test .runs/task-cycles/samouczek/reports/review-return-probe-hint1-reach.test.mjs`, exit 0),
  prints `PROBE frames=1 stackAfterName=true nameInert=true selectInert=true` (was `nameInert=false`).
- The case named in the finding (`tests/view/hint-frame.test.mjs:156-174`) now expects
  `["before", "under"]` under its D-482 line; title and `Breaks:` follow. New screen cases
  (`tests/view/hints-maps-screen.test.mjs:237-366`) put the name link and „Zatrzymaj” of an earning
  loop before the stack, under the frame by given boxes, and assert both out of reach, the list and
  „Wejdź” in reach and all given back at „✕”; on the old `lay` the first assertion fails, since both
  stand before the stack (the author's runs record that failure; I judged it from the code, not by a
  run of the old code).
- The author's walk in Chromium (fix-return-report.md) measured hint 1's frame over the name (no
  loop) and over „Zatrzymaj” (with a loop), each `inert`, in both layouts, and no control before a
  frame's place taken out of reach on the screen of a map run — which is the risk the change of order
  brings (a frame grazing the header). I did not repeat the walk.

## The fix diff, as reviewed

- `CONTROLS` now leaves out `[tabindex="-1"]` elements that are no control
  (`react-hint.tsx:50-55`). Effect: an element focusable by script alone under a frame is no longer
  made `inert` — the heading „Kto idzie”, which hint 1 grazes by a few px, keeps taking the focus
  from „Wejdź — wybierz postać” (D-327; held by the new case at `hints-maps-screen.test.mjs:342-366`).
  Tab does not reach such an element and the frame paints over it for the mouse, so D-482's sentence
  still holds; buttons with `tabindex=-1` stay matched by `button`. `giveFocus` already filtered `-1`.
- `maps-screen.tsx:503-516`: the owed focus goes through `focusClearOfHints`, a plain `focus()` for a
  control in reach; a „Zatrzymaj” under hint 1 sends it to the frame's „✕” (styleguide „Focus does not
  fall to the page”). `WhoHint`'s layout effect runs before `MapsView`'s, so the reach is set first.
  Held by `hints-maps-screen.test.mjs:302-339`.
- Changed expectations outside the named case: four cases of `hint-frame.test.mjs` add `before` to
  their lists of `inert` probes (lines 210, 223, 286, 353, 431). Their shared probe `before` lies under
  the frame's box, and the requirement the handoff settles (task *To do* 1, last paragraph) gives the
  cause, as the testing rule „Changing an existing test” asks; nothing else in them changed. Accepted.
- The styleguide clause (`guidelines/styleguide-browser-view.md:1630-1634`) adds „Zatrzymaj” on Mapy
  after „Puść w pętlę” to the cases whose focus goes to the „✕”; it agrees with the code. The cycle's
  author writes the styleguide file in the cycle (`.the-way/product-guidelines/styleguide/SKILL.md:37`).
- Places still stating the reach by document order: searched (`git grep` over `src`, `tests`,
  `guidelines`, `foundations`); none left. `FOLLOWING` stays used by `giveFocus`.
- No code made for a test's input found; no reserved choice; no screenshot in the range; no trust
  boundary or irreversible operation.

### Critical

none

### Important

none

### Minor

none new in the fix diff. M-1 of the first review (D-482's clause `tests:` names only the window of a
rule) was not in the findings file and stands as it was.

## Declined to judge

- The frame of hint 1 grazing the lower edge of the heading „Kto idzie” (4.4 px and 6.4 px, as the
  author measured), and a part of the heading's focus ring that may lie under it: the CSS of
  `.maps-who-program > .hint-place` is outside the fix diff and the author names it as left.
- The stale header of `tests/view/hints-maps-screen.test.mjs:5-6` ("These cases fail until … Slice 14"):
  outside what the fix altered; named before.
- The new case at `hints-maps-screen.test.mjs:302-339` waits for the judging by polling `setTimeout`
  up to 2 s: a wait for a condition with a limit, as the testing rules allow; no instability seen in
  one run.

## Checks

| Command / method | Exit | Result |
|---|---|---|
| `npm test -- tests/view/hint-frame.test.mjs` | 0 | 13 pass |
| `npm test -- tests/view/hints-maps-screen.test.mjs` | 0 | 8 pass |
| `npm test -- tests/view/maps-screen.test.mjs` | 0 | 53 pass |
| `npm test -- tests/view/hints-run-screen.test.mjs` | 0 | 8 pass |
| `npm test -- tests/view/hints-program-panel.test.mjs` | 0 | 31 pass |
| `npm test -- tests/view/rule-window.test.mjs` | 0 | 11 pass |
| `npm test -- tests/view/shared-controls.test.mjs` | 0 | 78 pass |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 8, OK |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2, OK |
| `node --test .runs/task-cycles/samouczek/reports/review-return-probe-hint1-reach.test.mjs` | 0 | `nameInert=true selectInert=true` |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| Manual: the fix diff against D-482, the styleguide rules „Hints of the tutorial” and „The window of a rule…”, and `guidelines/testing.md` | — | as above |

Not run: the whole gate and `npm test` with no file (the handoff); the new tests against the old code
(judged from the code and the author's recorded failing runs); a walk in a real browser (the author's
walk is a claim I read, not repeated).

## Reaches beyond the dispatch

- `.the-way/product-guidelines/styleguide/SKILL.md` (lines found by a search): whether the cycle's
  author edits the styleguide file directly.
- `foundations/decisions.md` D-327 (heading line found by search): the source of the heading case's
  expectation.
- `tests/view/page-document.mjs` and `tests/view/memory-limit.mjs` (passages): whether my probe outside
  `tests/` loads jsdom under the memory limit — it does, through `page-document.mjs`, which starts it.

## Working copies

- `.runs\review-return-fix\` (test logs, probe and check outputs):
  removed. No worktree or clone made. The probe kept from the first review was run where it stands in
  `reports/`, unchanged.

## Unread material

- `guidelines/testing.md`: read whole except lines 178-249, the rows of the table of trust boundaries
  after the first two; the fix touches no trust boundary.
- `guidelines/styleguide-browser-view.md`: the two rules the first handoff named, read whole; the rest
  of the file not read.

## Searches not found or unclear

none
