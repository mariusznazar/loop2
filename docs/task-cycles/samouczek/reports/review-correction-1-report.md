PASS a3993cc866b85d882cc756bf69b1fa1bb2115a87

# Review of correction 1, task samouczek

Range `2ee99d716d374f4b7cdb8511dc546dabc798fe31..a3993cc866b85d882cc756bf69b1fa1bb2115a87`, three commits:
`f854ec0f` (react-hint.tsx, D-482, styleguide rule „Hints of the tutorial”, hint-frame.test.mjs,
hints-program-panel.test.mjs), `2c4e4c7e` (maps-screen.css), `a3993cc8` (headers of three test files and
one comment). `git rev-parse HEAD` is the head given; the worktree is clean.

## Remarks, each as made or not

1. „Części rzeczy nie sprawdzono w prawdziwej przeglądarce … — przepuść”: **not changed, as the remark
   asks.** No file of the range bears on it.
2. a. „bez pętli zarobkowej pierwsza podpowiedź zachodzi kilka pikseli na dolną krawędź nagłówka …
   „Kto idzie””: **made.** `.maps-who-heading` takes `--space-m` (12 px) below it in place of
   `--space-xs` (4 px) (`src/browser/maps-screen.css:405-412`), a token of the spacing scale; the
   frame of hint 1 and its place are unchanged, and nothing else of the card moves but the section
   standing 8 px lower. The author measured the frame clear of the heading's text by 1.7 px at
   360 px and 3.6 px at 1280 px; no test holds it (jsdom lays nothing out). What remains is Minor
   m-1 below (the heading's focus ring).
   b. „okno reguły zakrywające tylko część podpowiedzi wyłącza jej „✕” … najmniejsza zmiana, która
   usuwa sprzeczność”: **made, the first of the two ways** („✕” działa, gdy go widać). `lay`
   (`src/browser/view/controls/react-hint.tsx:164-172`) makes a „✕” `inert` only where the window's box
   covers the box of that „✕” whole (`coveredBy(panel, spanOf(close))`), in place of any overlap of
   the frame; the counting of a hint as shown is unchanged. One condition: the smallest change.
   Held by the new case `tests/view/hint-frame.test.mjs:240-287` (window below the button, over its
   lower part, over it whole, over its upper part, over it whole again), which fails on the old
   condition at its first assertion (the author's recorded run; from the code: the old condition
   took the „✕” out for a window over any part of the frame).
   c. „nagłówki testów mówiące, że ich przypadki nie przechodzą …”: **made at the four places**
   named: `tests/view/hints-program-panel.test.mjs:5-7`, `tests/view/hints-maps-screen.test.mjs:4-6`,
   `tests/view/add-rule-reason.test.mjs:6-7` lose the sentence on failing until a slice;
   `tests/view/shared-controls.test.mjs:2275-2276` now says why the module is loaded per case, with no
   claim that it is missing. Comments only; no assertion changed.
   d. „Minor findings 2 — *Verification* D-482 nazywa w `tests:` tylko okno reguły programu …”:
   **made**, by a test and a name, not by narrowing the sentence. The new case
   `tests/view/hints-program-panel.test.mjs:558-600` opens the window of a rule group over the stack of
   the column of the program on the real panel: the „✕” it covers whole out of reach, nothing of the
   window out of reach, the „✕” back once the window closes; the clause `tests:` of D-482
   (`foundations/decisions.md:14008-14010`) names „a window of a program rule or of a rule group”.
   e. „podpowiedź w ukrytej karcie — przepuść”: **not changed, as the remark asks.**
   f. „scena na telefonie szersza o 12 px i napis obrażeń o 1 px …: porównaj z bazą 3c011282”: **made**
   as the remark gives: the author measured the base `3c011282` and the head with the same numbers
   (world area 318/330 px, the blow text 0.38 px into the bar's box), so nothing is changed, and the
   report gives the sentence for the description. The range changes no rule of the screen of a map
   run, which agrees. I did not repeat the measure. Writing the sentence into the request's
   description is the orchestrator's step.
   The accepted items („Przyjmujesz scaleniem 3–10”, the backlog line) are not touched by the range.

## The correction's diff, reviewed as section 2 gives

- D-482, rewritten by the correction, against the code and the task:
  - The binding sentence (`foundations/decisions.md:13988-13992`): „its „✕” stays in reach, save where
    a window of a program rule or of a rule group covers that „✕” whole, which takes it out of reach;
    such a window over the frame leaves everything in the window in reach” — agrees with `lay`:
    `useStandingWindow` (`src/browser/view/program-panel.tsx:381-391`) passes either window
    (`.rule-panel`), the window's controls are skipped (`over?.contains(part)`), and a „✕” goes out
    only when covered whole. „Covered whole” is read by heights alone; the comment at
    `react-hint.tsx:164-166` states the condition it rests on (the window at least as wide as the
    stack), and the author measured it in both layouts. Task *To do* 1, last paragraph („„✕” ramki
    jest w zasięgu klawiatury, myszy i dotyku”) is met more closely than before.
  - *Verification*: each part named is held: partial and whole cover by `hint-frame.test.mjs:240`,
    the covering window by `:201-238`, the group window by `hints-program-panel.test.mjs:558`. Each
    of the three cases quotes the new sentence word for word (foundation check, 0 errors).
  - *Rationale*: the added sentence gives the reason of the remark; *Accepted with it* still holds
    („its „✕” may be out of reach until the window closes” — where covered whole).
  - *Rejected*: the added way gives no reason it lost — see m-2.
- D-288 and D-395 read: the window's own reach is unchanged; the shared control imports nothing new.
- Styleguide rule „Hints of the tutorial”, bullet on the window
  (`guidelines/styleguide-browser-view.md:1635-1641`): says what the code does. The same file's rule
  „States of shared controls” still says the hint can always be closed — see m-3.
- Tests against `guidelines/testing.md`: the new cases name what breaks, take their expectations from
  D-482, and the case of `:201` keeps its assertions (only title, comment and quotation change, after
  the sentence). No code made for a test's input. No invariant test changed.
- No reserved choice; no trust boundary file and no irreversible operation in the range; no
  screenshot among the commits.

### Critical

none

### Important

none

### Minor

**m-1. At 360 px the heading „Kto idzie” still has its focus ring partly under the frame of hint 1.**
`src/browser/maps-screen.css:411` gives 12 px under the heading; the author measured 1.7 px between the
heading and the frame's block at 360 x 740 (3.6 px at 1280). The focus ring is drawn `--focus-offset`
2 px off the box and `--focus-width` 2 px thick (`src/browser/tokens.css:89-90`), so it spans 2..4 px
below the heading: at 360 px its whole lower side lies under the frame's block (which paints over it,
`styles.css` `.hint { z-index: 1 }`), at 1280 px its last 0.4 px. The heading takes the focus from
„Wejdź — wybierz postać” (D-327), so a keyboard player sees three sides of the ring there. The focus
stays visible, so it blocks nothing; `--space-l` (16 px) would clear it at 360 px by 5.7 px. The
author names it under defects left; the remark asked that the hint stay off the heading, and its text
now does.

**m-2. D-482's new *Rejected* way gives no reason it lost.** `foundations/decisions.md:14070-14072`:
„a „✕” out of reach under a window over any part of its frame and not shown while it is so, in place
of one that works while it is seen — no cost to the product known.” A reader takes the dash as the
way's weakness and finds none, so the log does not say why the way that hides the „✕” was not taken
(the *Rationale*'s reason, a seen button that does nothing, does not reach a „✕” that is not seen).
The author's report has the reason: a „✕” wholly in sight above or below the window's edge would
vanish, since the old reach was read from the frame. The entry's content agrees with the code, so
this is a matter of form (WAY-364).

**m-3. The styleguide rule „States of shared controls” still says a standing hint can always be closed.**
`guidelines/styleguide-browser-view.md:427`: „Disabled nie dotyczy, bo stojącą podpowiedź zawsze da się
zamknąć”. Under D-482, as this range writes it, a „✕” that a window covers whole is out of reach while
the window stands. This place states what the correction altered and the correction left it (WAY-420);
it was already untrue before and is less so now. The conclusion — no disabled look — still holds,
since a „✕” out of reach is not seen; only the reason is wrong. The author names it under defects left.

## Declined to judge

- `tests/view/hint-frame.test.mjs:116-117`, comment of `mountHints` („a case that needs it fails on its
  missing module alone”): it gives the reason for loading the module per case, conditionally, and does
  not say the module is missing; not among the places of remark 2c.
- The author's browser walk (fix of 2b in both layouts, the cut „✕”, the stack of four under the
  window) and the measures of 2a and 2f: claims I read, not repeated.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/hint-frame.test.mjs` | 0 | 14 pass |
| `npm test -- tests/view/hints-program-panel.test.mjs` | 0 | 32 pass |
| `npm test -- tests/view/hints-maps-screen.test.mjs` | 0 | 8 pass |
| `npm test -- tests/view/maps-screen.test.mjs` | 0 | 53 pass |
| `npm test -- tests/view/shared-controls.test.mjs` | 0 | 78 pass |
| `npm test -- tests/view/add-rule-reason.test.mjs` | 0 | 4 pass |
| `npm test -- tests/view/rule-window.test.mjs` | 0 | 11 pass |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | 4, OK |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 | 3, OK |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 8, OK |
| `node --test .runs/task-cycles/samouczek/reports/review-return-probe-hint1-reach.test.mjs` | 0 | reach under hint 1 still holds (`nameInert=true selectInert=true`) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| Manual: D-482 against `lay`, `useStandingWindow`, the named cases and task *To do* 1; m-1 from the tokens and the author's measures | — | as above |

Not run: the whole gate and `npm test` with no file (the handoff); the new cases against the old code
(judged from the code and the author's recorded failing runs); any browser measure (m-1 rests on the
author's boxes and the tokens).

## Reaches beyond the dispatch

- `src/browser/tokens.css` (spacing and focus tokens), `guidelines/styleguide-browser-view.md` rules
  „Visible focus” (lines 153-172), „States of shared controls” (the hint frame's entry, 418-432) and
  the Mapy passage on „Kto idzie” (1117-1125): for m-1 and m-3 and whether a spacing rule binds the
  heading.
- `tests/view/hints-program-panel.test.mjs:200-236, 318-333`: the boxes and helpers the group case
  uses.

## Working copies

- `.runs\review-correction-1\` (test logs, check outputs): removed.
  No worktree or clone made. The probe kept from the first review was run where it stands in
  `reports/`, unchanged.

## Unread material

- `guidelines/styleguide-browser-view.md`: the rules the range changes („Hints of the tutorial”) and the
  passages named above, not the whole file.
- `guidelines/testing.md`: read in the review of the fix (all but lines 178-249, the rows of the table
  of trust boundaries); not read again.

## Searches not found or unclear

none
