PASS dfb87246

# Review of correction 1 and its return step, task mapy-maga

Range `3f71cb2e..dfb87246` on `task/mapy-maga` (the correction `3f71cb2e..bc40ed56`, the return step
`bc40ed56..dfb87246`). `git rev-parse HEAD` in the worktree gave `dfb87246c297d3b89e700861393d4ca3339c25dc`,
the head given. Diff and log computed with `git diff 3f71cb2e..dfb87246` and `git log 3f71cb2e..dfb87246`:
six commits, seven files (`src/browser/styles.css`, `guidelines/styleguide-browser-view.md`,
`tests/view/shared-controls.test.mjs`, `tests/sim/suppression-reasons.test.mjs`,
`tests/view/end-window.test.mjs`, both copies of `loop2-balance/SKILL.md`). Method: `review-change` with
`fix.md`, the review of a correction made for the human's remarks. No file of the range is a trust
boundary; no operation that cannot be undone.

## Findings

### Critical

none

### Important

none

### Minor

**m-1 — the precondition of the case with its own copy checks an object's identity, not the property the
case needs.** `tests/sim/suppression-reasons.test.mjs:136-140` (message at `:138`):

```js
assert.notEqual(own.SKILLS, SKILLS, "precondition: the case changes skill data of its own");
```

What the remark (Minor 1, N-1) asks is that the case changes no skill data other cases read. The
precondition proves only that the top-level table object of the copy is another object; it would still
pass if a nested entry, such as `kicking.grownBy`, came to be shared between the two loadings (for
example, data moved into a module the resolve hook does not tag). The testing guideline, rule *Behaviour,
not implementation*, says a check of preparation "sprawdza cechę przypadku wynikającą z wymagania, nie
techniczną strukturę danych". Today the hook tags every import below a tagged parent, so the nested arrays
are distinct and nothing leaks; I confirmed the case itself fails when the shared logic breaks (check 6
below), which shows the copy's `suppressedActionOn` reads the copy's table. A check that
`SKILLS.kicking.grownBy` still lacks `{ action: "spark" }` after the push would state the property itself.
Effect on the user: none; on the code: a future change of the data's modules could reopen N-1 with this
precondition green. Minor; blocks nothing.

### Out of scope

**o-1 — the new style case reads the cascade by source order, not by specificity.**
`tests/view/shared-controls.test.mjs:695-708` (`lastDeclared`, unchanged by this range) takes the last
matching rule in source order, on the stated assumption that a later rule of the controls has the greater
specificity. The new case at `tests/view/shared-controls.test.mjs:1715-1761` relies on it: a rule written
as `.pick-cell.selected { border-color: var(--selected) }` after `.button.pick-cell.greyed` would pass the
case and lose in a browser (0,2,0 against 0,3,0). The rule the correction wrote, `.button.pick-cell.greyed.selected`
(0,4,0) after the greyed rule, is right in both readings, so nothing is wrong today. The helper predates the
range; out of scope, Minor.

## The remarks, each as made or not

- **1 (Martwa strefa rewards mostly bandages)** — let through, no task: nothing to make in the code. The
  remark says the question stands in the plan's *Open questions* for task 14; the plan lies outside this
  repository and outside my dispatch, not checked.
- **2 (Pustkowie and „Otul”)** — let through, the same; not checked for the same reason.
- **3 (not tried in a browser, mutation tool)** — let through; nothing to make.
- **4 (a chosen greyed cell shows no chosen frame)** — **made.** `src/browser/styles.css:670-673` adds
  `.button.pick-cell.greyed.selected { border-color: var(--selected); }` after the greyed rule
  (`:663-668`), so a chosen greyed cell keeps the dashed line, the name in `text-disabled`, the transparent
  background under the pointer, and draws its frame in `selected`. That is what D-289 asks ("shows it in the
  panel as picked and greyed") with D-40's meaning of `selected` ("that this is the one chosen in its
  group"), and what *A line at a text takes the colour of that text* allows for a line that marks the one
  chosen. The class `selected` comes from `ReactPickCell` (`src/browser/view/controls/react-pick-cell.tsx:42`);
  no other stylesheet sets a frame colour for pick cells (`program-panel.css:558`,
  `character-screen.css:170` set width alone); the gear pick never sets `chosen`, so it is unaffected.
  The new case (`tests/view/shared-controls.test.mjs:1711-1761`, with its `decision:` line quoting D-289
  from a sentence start) holds the chosen greyed cell, the greyed one not chosen and the chosen one under
  the pointer; with the new rule removed it fails ("chosen and greyed": frame `var(--text-disabled)`), check 5.
  The styleguide sentence (`guidelines/styleguide-browser-view.md:378-380`) and the stylesheet comment
  (`src/browser/styles.css:628-635`) say what the code does. The kitchen-sink sample "Komórka wyboru
  wybrana" in its disabled state is this state (`src/browser/kitchen-sink/control-samples.tsx:165-181`, `:413`),
  as *States of shared controls* asks; it needed no change. Coding guideline *Wspólna kontrolka w jednej
  postaci* ("nowy stan kontrolki dostaje w nim przypadek w tej samej zmianie") is met.
- **5 (the card's link 17 px tall on a phone)** — **made: I judge D-396's exemption covers the link.**
  D-396: "A link inside a running sentence keeps the size of its text; a link that stands by itself as a
  control holds the minimum", its rationale "a target 48 px high on a link inside a line of text breaks that
  line", and among its examples of a violation "a link that stands by itself as a control". The link is
  `<a class="maps-who-run-link">` inside the one paragraph `<p class="maps-who-run-note">` right after its
  lead text (`src/browser/view/maps-screen.tsx:373-390`), inline, in the paragraph's role `text-secondary`
  with the underline of a link in a sentence (`src/browser/maps-screen.css:454-459`). D-287 itself treats
  it so: "Wherever the sentence under the buttons of a character stands, „Wróć do niego i je zakończ,
  żeby wysłać postać.” in it is a link", verified with "the rest of the sentence standing before it as
  text"; the styleguide's rule *The screen Mapy* (`guidelines/styleguide-browser-view.md:1102-1106`) calls it
  "jego druga część". The styleguide names what stands by itself — "cały wiersz nawigacji, pozycja menu,
  odnośnik stojący osobno jako cel podobny do przycisku" (`:720-723`) — and the card's link is none of these.
  That on a 360 px page it wraps to a line of its own does not make it stand by itself: it is still a line
  of the same paragraph, and a 48 px target there would break that paragraph, the very reason of the
  exemption. The phone block's comment already classes it so (`src/browser/maps-screen.css:589-590`). The
  sentence for the request's description, which the remark asks for, is in the correction report for the
  orchestrator to place; placing it is outside this range and unchecked. The measured sizes (283 × 17 px)
  I did not re-measure; my judgment does not rest on them.
- **6 (the review read 13 of 131 decisions)** — no change of this range; it is work of the cycle outside
  the code. The return report names a `reports/reading-review-report.md`, which my handoff does not give me
  to read, so I did not judge whether it was made.
- **Minor 1 (N-1)** — **made.** The case no longer pushes into the shared `SKILLS`: `ownSimulation()`
  (`tests/sim/suppression-reasons.test.mjs:103-128`, the function at `:111`) loads the built `data/skills.js` and `understanding.js`
  again under `?own-copy`, a `registerHooks` resolve hook passes the mark to every import below a tagged
  parent (so `understanding.js?own-copy` reads `skills.js?own-copy`, the same module instance the case
  changes), and the hook is deregistered in `finally`. The case still fails when the rule it guards breaks
  (check 6). `registerHooks` is in Node 24, which `engines` pins; no experimental warning in the run. The
  testing recipe's *Data* ("Każdy przypadek ma własne dane, które zmienia") is met. See m-1.
- **Minor 3 (M-1)** — **made**, both copies identical (check 9). The new sentence
  (`.claude/skills/loop2-balance/SKILL.md:269-274`) matches `measureProgression`
  (`balance/progression.mjs:663-731`): `const wanted = mapIds.map(measure)` measures the named maps first,
  each after `prerequisitesOf` through the memoised `measure`; then `comparisonOf` (`:550-592`) measures
  `widenedMapsOf(mapId)` through the same `measure`, so a map measured already is not measured again. The
  author's probe output (`reports/correction-1-order-probe-output.txt`) shows the order the sentence gives
  for `forestRavine`: its chain and Las — jar, then `forestDeep2`, `wasteland`, `slope`, `forestLair`.
- **Outside the scope 3** — **made**: "29 programs" in both copies; `REFERENCE_PROGRAMS` of
  `tests/sim/reference-programs.mjs`, which `balance/cli.mjs` measures, holds 29 (check 10).
- **Outside the scope 5** — **made**: the comment at `tests/view/end-window.test.mjs:567-570` names what the
  case asserts — the column of top, scrolling part and buttons, the scrolling part reached by the keyboard
  (`tabindex` 0), the kinds and order of the buttons, none of „Otwarte: …” after a death, the „Otwarte: …”
  buttons after Las and Las — głębiej, none after Las — matecznik — and drops D-188, which the case neither
  quotes nor lays (the trip-plan warning is the next case).
- **The rest (Minor 2, 4, 5; outside the scope 1)** — let through; nothing to make.

## The return step

`dfb87246` writes no foundation entry and changes both copies of the balance skill alike: the map check of
one map "29 programs, about 5 minutes", and under *Timing* "took 284 seconds in one run on this computer,
with other node processes running beside it". The figure it replaces ("about 55 seconds") was measured with
fewer programs; the correction's own run took 274 s, so the new figure agrees with both runs and states the
condition it was taken under. No foundation entry the range touches says anything else: D-289's
*Verification* already names "a value the rule holds outside the pick shown chosen and greyed", which the
new case now holds in the stylesheet; D-468 and D-477 say nothing of the order of measurement; D-396 and
D-287 stay as they are for remark 5. The return step's claims agree with the code.

## Against the task, the foundation and the guidelines

- Task: point 8 and *Decisions in play* bring D-289's change of reasons; the fix keeps the sentence of
  D-289 on a value held outside the pick, which this change makes frequent (Martwa strefa greys a held
  spell). Nothing added that nobody asked for; no reserved choice settled.
- Foundation: D-40, D-289, D-396, D-287 agree with the code as above; D-468 and D-477 agree with the skill's
  new sentence. No invariant test changed.
- Guidelines: `guidelines/styleguide-browser-view.md` *States of shared controls*, *A line at a text takes
  the colour of that text*, *The kitchen-sink page*, *Everything is done by touch* and *The screen Mapy*;
  `guidelines/coding-browser-module.md` *Wspólna kontrolka w jednej postaci*; `guidelines/coding.md`
  *Linter*, *Formatter*, *Size of a function and a file* (the file rule is off under `tests/`, the new case
  is about 50 lines); `guidelines/testing.md` *Data*, *Behaviour, not implementation* (m-1), *Changing an
  existing test* (the N-1 case keeps its two assertions and its decision line; the change is of data only).
- No screenshot file among the commits of the range; the author's screenshots stand in the screenshots
  repository, outside this one.

## Declined to judge

- Whether the cycle placed the remark-5 sentence in the request's description — outside the range.
- Whether remarks 1 and 2 stand in the plan's *Open questions* — the plan is outside the repository and the
  dispatch.
- Whether remark 6 was made — the record's reading-review report is outside my dispatch.
- The correction author's reading of record files the handoff did not name (its report says so itself) —
  a matter of the process, not of the code.

## Checks run

1. `npm test -- tests/view/shared-controls.test.mjs` in the reviewed worktree — exit 0, 72 of 72.
2. `npm test -- tests/sim/suppression-reasons.test.mjs` — exit 0, 10 of 10; no warning in the output.
3. `npm test -- tests/view/end-window.test.mjs` — exit 0, 14 of 14.
4. `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` — exit 0, 3 tests OK.
   `npm test -- tests/view/character-gear-pick.test.mjs` — exit 0, 12 of 12 (pick cells of the gear, which
   share the stylesheet).
5. In a worktree of `dfb87246`, the rule `.button.pick-cell.greyed.selected { … }` removed from
   `src/browser/styles.css`, then `npm test -- tests/view/shared-controls.test.mjs` — exit 1, 71 of 72; the
   new case fails with "chosen and greyed: … got {"frame":"var(--text-disabled)", …}". File restored.
6. In the same worktree, `growers.every` turned into `growers.some` in `src/browser/sim/understanding.ts:110`,
   then `npm test -- tests/sim/suppression-reasons.test.mjs` — exit 1, 9 of 10; the failing case is
   "an action that a skill the map does not suppress grows too is not suppressed there". File restored.
7. `python -B .the-way/elements/common/foundation_check.py` (worktree of the head) — exit 0, 0 errors.
8. `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 error, 0 warn.
9. `npx prettier --check` on `src/browser/styles.css` and the three changed test files — exit 0;
   `npx eslint` on the three test files — exit 0; `cmp` of the two copies of the balance skill — exit 0.
10. `node --input-type=module -e "…Object.keys(REFERENCE_PROGRAMS).length"` on
    `tests/sim/reference-programs.mjs` — 29.
11. Manual: read of `balance/progression.mjs:540-735` against the skill's sentence of the order (remark Minor 3).

Not run: the full gate (`npm test` with no file), by the session's rule; the map check of the balance
instrument (a long measurement, by the session's rule), so the 284-second figure is the author's; no browser
walk (the remark-5 judgment rests on the foundation and the code, not on the measured sizes; the remark-4
look is held by the stylesheet case and the author's screenshots, which I did not open). Stryker: no
simulation file changed in the range, so the testing guideline asks for no run.

## Reaches beyond the dispatch

- `src/browser/view/controls/react-pick-cell.tsx`, `src/browser/view/character-gear.tsx:160-199`, the grep of
  `chosen`/`greyed` in `src/browser/view/`, `src/browser/program-panel.css:550-560`,
  `src/browser/character-screen.css:160-175`, `src/browser/styles.css:330-700` — remark 4, who draws pick
  cells and with which rules.
- `src/browser/kitchen-sink/control-samples.tsx:160-181, :412-413` — the state on the kitchen-sink page.
- `src/browser/view/maps-screen.tsx:358-390`, `src/browser/maps-screen.css:454-459, :584-592` — remark 5.
- `tests/view/shared-controls.test.mjs:682-708` — the helpers of the new case.
- `tests/quality/eslint-size-rules.mjs` — whether the size rule reaches the changed test files.
- `balance/progression.mjs:540-735`, `balance/check-map.mjs` (imports), `balance/cli.mjs` (grep of
  `REFERENCE_PROGRAMS`) — remarks Minor 3 and Outside the scope 3.
- `src/browser/sim/data/maps.ts` (grep of map names) — the names in the end-window comment.

## Working copies

`.runs/review-correction/` held the logs of the focused tests and a
detached worktree of `dfb87246` at `.runs/review-correction/wt` (with `.the-way` initialized at the pinned
`45802dc2` and `npm ci`) for checks 5-10. The worktree was removed with `git worktree remove --force`, then
`git worktree prune`, and the directory removed by its full path; both seen gone. Nothing is kept in
`reports/`: no finding rests on a probe. No background process left.

## Unread material

none

## Searches not found or unclear

- The remarks say the questions of remarks 1 and 2 stand in the plan's *Open questions*; the plan is not in
  this repository nor in my dispatch, so not looked for.
- `reports/reading-review-report.md`, which the return report names for remark 6, is outside my dispatch;
  not read.
