FAIL 3754a801e69422591c7de8e92878ede743ddf6d4

# Review of correction 1 — warunki-i-laczniki-regul

Range 1c39bdd2..3754a801 (ce49f5fc, 8c48b926, 5e46c0a2, 3754a801), diff and log computed by me;
`git rev-parse HEAD` in the reviewed worktree is 3754a801e69422591c7de8e92878ede743ddf6d4, the head
of the dispatch. `.the-way` stands at c81d2fa3, the commit the gitlink records. Method:
`.the-way/task-cycle/review/SKILL.md` and `fix.md`, read whole. In place of a findings file:
`reports/correction-1-remarks.md` and, for 5e46c0a2, `reports/review-reading-findings.md`, both read
whole; the correction report `reports/correction-1-report.md` read whole, as claims.

Counts: blocking 1, Minor 1, out of scope 0 (beyond the Declined to judge list).

## Findings

### Critical

none

### Important

1. **Remark 4a is not made: the tutorial hint still lies over the header of the first group.**
   - Place: no change in the range; the place the styleguide gives the stack of the program column,
     `guidelines/styleguide-browser-view.md:1788-1793` („w jednym stosie w kolumnie programu, tuż pod
     nagłówkiem kopii … przed „sprawdzane od góry”, na liście reguł”), and the state the correction
     report shows itself at 1280 × 720 (`reports/correction-1-report.md:87-99`): hint 5 over
     „sprawdzane od góry” and the first lines of the header of group 1, the last line of the header,
     „lub Temperatura poniżej 36,5 °C”, showing under the frame's lower edge, cut off from the group's
     name.
   - What is wrong: the remark says „the tutorial hint covering the header of the first group … — fix
     both in this request, not as a task. Both are small and something on screen is broken; show each
     before and after on a screenshot.” The correction changed nothing of it and shows no "after"; it
     goes back to the human in the request. The ground the dispatch gives for that — D-482 binds that a
     hint moves nothing and covers what lies under it, and the remarks carry no change of it — holds
     against the way (a) of the correction's question 1 (the stack taking height pushes the list,
     against D-482's binding sentence), not against the remark: the way (b) of the same question, the
     stack over the head of the column with its lower edge at the start of the list, keeps D-482's
     binding sentence word for word („lies in a frame over the screen, at the element it speaks of, and
     moves nothing; it covers a part of what lies under it”) and changes only the place the styleguide
     rule "Hints of the tutorial" gives, a guideline this very correction changes elsewhere. So the
     remark can be met without a change of D-482; which way, and at what cost (way (b) covers „Zapisz w
     programie”, which hint 8 names), is a choice inside the remark, not a reason to leave it unmade.
     The header the hint cuts is also this task's own work: a group's condition standing on several
     lines is what makes the last line show under the frame.
   - Why it matters: the human asked explicitly for this fix in this request and not later; the
     request would come back with the same screen the remark calls broken, and the decision the human
     already took is put before them a second time.
   - Evidence: `git diff 1c39bdd2..3754a801 --stat` touches no file of the hints
     (`src/browser/styles.css`, `src/browser/view/program-panel.tsx`, the styleguide rule "Hints of the
     tutorial"); the correction report's "Defects left uncorrected", second item, and its question 1.
   - What would meet it: a way chosen among (a) and (b) of the correction's question 1 (or another that
     uncovers the header), made with its before and after screenshots — or the human's own word, in
     place of the orchestrator's, that the remark is withdrawn.
   - Contradiction: no

### Minor

1. **D-40's shortened binding sentence reads with an unclear "each".** `foundations/decisions.md:5107`:
   „Each of the five stands as text on the backgrounds `page`, `panel`, `highlight`, `rule-winning`,
   `rule-running` and `hint`, each written with `text`.” The old wording, „and `text` is the text each
   of these backgrounds is written with”, said plainly that `text` is the text written on each
   background; the new trailing „each written with `text`” can be attached to the five text roles as
   well as to the backgrounds. A reader resolves it to the backgrounds, since the other reading makes no
   sense, so no rule is read wrongly today; the shortening was made only to keep 600 binding words.
   A wording such as „…and `hint`, `text` being the text each of them is written with” would keep the
   old meaning at about the same count.

## Each remark

- **Remark 1** (drag to the end of a group in other browsers and on a phone — let through): nothing to
  make; nothing in the range touches it. Made as asked.
- **Remark 2** (greyed „Mam co najmniej”, amber „jeszcze nieodkryte” — let through): nothing to make.
  Made as asked.
- **Remark 3** („Usuń nawias” of a bracket that holds the whole condition takes off only the
  parentheses): **made.** `holdsWholeCondition` and the new branch of `withoutConditionBracket`
  (`src/browser/view/condition-edits.ts:453-486`) replace the list that holds the bracket alone by the
  bracket, so the rows keep the bracket's connective and one pair of parentheses goes; the top list
  left with one row gives that row through `withPart`'s existing normalization. The field
  (`src/browser/view/condition-field.tsx:436-447`) keeps the open row open on its field at its new
  address (`pathAfterUnwrap`, checked by hand for a top-level and a nested bracket: the parts at
  `bracket + [i, …]` move to `bracket[:-1] + [i, …]`, and to `[]` where the condition is now one row)
  and focuses the first row the bracket held. The shapes it can store — a top list holding one bracket
  of its own connective, e.g. `all(all(S, B))` — pass the program check
  (`src/browser/sim/programs.ts:216-256` refuses only a top list of one row) and the task allows them
  (task point 1: „przyjmuje nawias o tym samym łączniku co lista”). „Usuń nawias” is now never off:
  the unwrap can never give the same data, and the depth only falls. D-288, D-44 and the styleguide's
  window rule say what the code does. The undo of a mis-click: „W nawias” of the one row, and of a
  whole list, followed by „Usuń nawias” gives the condition back (tests below).
- **Remark 4b** (the text of the world area wider than its box at 360 px): **not made as worded,
  and rightly so on the evidence:** its premise does not hold. The correction's probe
  (`reports/correction-1-world-area-rows.json`) has every text of the rows end inside the area
  (21..339 px): „Czeka …” at 217, „żadna reguła nie pasuje — postać stanie” at 307; the widening
  comes from the scene's place and the rows' negative margins, which `src/browser/run-screen.css`
  (phone block, `margin-inline: calc(-1 * var(--space-m))`) gives on purpose. No "after" screenshot
  could show a change that has nothing to change. The one sentence added to both copies of the skill
  `loop2-play` states what the probe showed; the copies are byte-identical (test below). I did not
  repeat the probe in a browser (see Checks).
- **Remark 4a**: **not made** — Important 1 above.
- **Remark 5** (the neighbouring decisions read whole by a fresh reviewer): **made**, by the review
  of the reading (`reports/review-reading-report.md`, whose *Unread material* is „none — the ten
  decisions of the dispatch read whole”); its findings file is answered below.

## The findings of the reading (`reports/review-reading-findings.md`)

- **Important 1 — the lines of a bracket in `text-label`, which no entry gave: fixed.** D-40's
  binding first paragraph now gives `text-label` „the lines of a bracket of a condition”, which covers
  the line at the left of a bracket in the window (`program-panel.css:774-777`), the column line in a
  rule's row and a group's header (`:436-438`) and the top and bottom lines of a list past the fourth
  (`:808-814`), all three in `var(--text-label)`; its *Rationale* says why and holds „Accepted with it:
  a role of the kind text stands at lines, so a change of the value of `text-label` moves them”, as the
  finding asked; a complies/violates pair holds the new part (WAY-419 met). The styleguide's two
  sentences and the stylesheet's two comments cite D-40 instead of D-279, the Roles row and the rule
  "A line at a text takes the colour of that text" (`guidelines/styleguide-browser-view.md:880-884`)
  say the bracket's lines are no such line. A repeat of the search: `git grep D-279` over the
  stylesheet and the styleguide finds no remaining citation of D-279 for a bracket's line (the hits at
  `program-panel.css:235, 253, 535, 715` and the styleguide's are the rule list, the state bar, the drop
  line and the open row's line in `selected`); the comment of `.condition-deep`
  (`program-panel.css:785-787`) says `text-label` and cites nothing. Code and entries agree.
- **Minor 1 — „i”, „lub”, „→” in `text-label` with no test or example: remains**, as the orchestrator
  gave; blocks nothing (the base gave that part nothing).
- **Out of scope 1 — „Mam co najmniej” in the combat paragraph: remains**, as the orchestrator gave.

The fix diff itself (5e46c0a2, 3754a801) changes no value of the stylesheet, only two comments; no new
Critical or Important finding there. D-40's three shortened wordings keep their meaning (Minor 1
above for the one that reads less plainly); no `decision: D-40` line of the tests quotes the first
paragraph (`git grep "decision: D-40 "` over `tests` and `src`: ten hits, none of them in the changed
paragraph), and the old wordings stand nowhere else (`git grep` for „program rule's action runs now”,
„each of these backgrounds is written”, „the condition of this program rule or rule group”: none).

## Review of the correction's diff (section 2)

- Tests (`tests/view/condition-edits.test.mjs:301-352`, `tests/view/condition-window.test.mjs:748-931,
  1161-1212`): the changed expectations of „Usuń nawias” off at a bracket holding the whole condition
  have their cause in the requirement (remark 3, D-288's new sentence), as the guideline "Changing an
  existing test" asks; the old last assertion of the edits test moved into the new test as the case it
  now is. The expected conditions are written out by hand (`STICK`, `all(STICK, BERRY)`…), not computed
  by the product. Each new case carries its `decision: D-288` line with the new sentence. Two mutants I
  ran (Checks) each fail a case of these tests.
- No code passes a test without meeting the requirement: no branch keyed to a test's input; the
  special case of the whole condition is the requirement itself.
- Guidelines: `guidelines/coding.md` (format, lint, size) — Prettier, ESLint and the size rule pass on
  the changed files. `guidelines/testing.md` — the cases follow "Where the expected value comes from",
  "Behaviour, not implementation" (they assert the stored condition, the open row's text and field, and
  the focused row) and "Tests on a document imitation" (the window test goes through
  `page-document.mjs`, unchanged).
- No reserved choice; no trust boundary and no operation that cannot be undone are touched (saved-game
  format unchanged, no server code).
- The author's own-work check names the second sentence of remark 3, the weakest point, and its check
  (the browser walk and the two undo cases) would catch it unmet in the case the remark scopes.
- The walk: the author judged remark 3 visible to the player and walked it in Chromium at 1280 × 720,
  with the cases from the remark; the phone layout of the window is left unchecked with a reason (the
  button stood there before, same size and place). No screenshot file is among the commits of the range.

## Declined to judge

- The undo of „W nawias” pressed on one row among others, or on a list inside a bracket, which still
  goes only by deleting and picking again: remark 3 scopes the fix to „this one case”, and the
  orchestrator's answer 3 keeps it so; the request puts it before the human.
- `text` and `selected` holding one value (`#d4d4d8`) in `src/browser/tokens.css`: no change of the
  range touches the tokens; the task of the colour roles (task 2) is the place.
- D-44's *Rationale* calling every „Usuń nawias” a deletion, where in one case it now deletes nothing:
  prose of an entry the range does not change, and D-288's *Rationale* accepts the destructive look.
- The long line of the header comment of `src/browser/view/condition-field.tsx:26-27`, wider than the
  rest of the comment: Prettier does not rewrap comments and passes; cosmetic.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/condition-edits.test.mjs tests/view/condition-window.test.mjs` (my first try, two files) | 2 — „Expected exactly one test file”; the gate takes one file, as `guidelines/testing.md` says; not a result |
| `npm test -- tests/view/condition-edits.test.mjs` | 0 (22 pass) |
| `npm test -- tests/view/condition-window.test.mjs` | 0 (21 pass) |
| `npm test -- tests/view/condition-lines.test.mjs` | 0 |
| mutant: `holdsWholeCondition` without `list.parts.length === 1` (every bracket loses only its parentheses), in a worktree of 3754a801; `npm test -- tests/view/condition-edits.test.mjs` | 1 — „„Usuń nawias” takes a bracket out with what it holds” fails (21 pass, 1 fail) |
| mutant: `pathAfterUnwrap` returning `path` unchanged for a list (open row left at its old address), same worktree, the first mutant reverted; `npm test -- tests/view/condition-window.test.mjs` | 1 — the new case „„Usuń nawias” of a bracket holding the whole condition takes off its parentheses at once …” fails (20 pass, 1 fail) |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 — 0 error, 0 warn |
| `npm test -- tests/agent_workflow/test_loop2_play_skill.py` | 0 (8 tests; the two copies of the skill agree) |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npx prettier --check` on the four changed TS/JS files | 0 |
| `npx eslint src/browser/view/condition-edits.ts src/browser/view/condition-field.tsx` | 0 |

Not run: the full `npm test` and the full `progression` measurement — the dispatch forbids both, and
the full suite is the cycle's own run before the request (no curve, healing or reference program
changed, so no measurement is due). Not run by me: a walk in the running game — remark 3's behaviour
is held by the window test on jsdom and the author's Chromium walk; the focus in a real browser and
the remark 4b probe stay as the author reported them, unverified by me. Not run:
`tests/invariants/test_browser_view_token_values.py` and `tests/quality/test_quality_invariants.py`
— the stylesheet changed only in two comments, and Prettier/ESLint ran on the changed TS files
directly. No check ran longer than 15 minutes (the longest, the window test, ran 6 s).

## Reaches beyond the dispatch

- `guidelines/testing.md` (1–168, 251–510) and `guidelines/coding.md` whole — `AGENTS.md` asks the
  testing guideline before reviewing tests, and section 2 compares the code with the coding guideline.
- `src/browser/view/condition-edits.ts:100-486` and `src/browser/view/condition-field.tsx:83-87,
  180-520` — the callers and helpers of the changed edits (`withPart`, `replacedAt`, `firstRow`,
  `removedPart`, `pathAfterRemoval`).
- `src/browser/sim/programs.ts:200-256` — whether the shapes the unwrap stores pass the program check.
- `src/browser/program-panel.css:232-255, 770-819` — the remaining citations of D-279 and the deep
  list's lines.
- D-482, its first four paragraphs (`foundations/decisions.md:14302-14322`), and the styleguide rule
  "Hints of the tutorial" (`guidelines/styleguide-browser-view.md:1749-1823`) — for remark 4a.
- The styleguide at 1578-1593 — the remaining D-279 citation of the drop line.
- `task.md`, by search for „Usuń nawias”, hints and boundaries, and its point 1 — for the stored shapes.
- `reports/review-reading-report.md`, its head and *Unread material* — whether remark 5 was made.
- `reports/correction-1-world-area-rows.json` and `src/browser/run-screen.css` (phone block of the
  scene's place) — the evidence of remark 4b.

## Working copies

- `.runs/review-correction-1/` in the reviewed worktree (`.runs/review-correction-1/`): the logs of my checks (`tests.log`, `condition-*.log`, `mutant-*.log`, `foundation.log`, `instr.log`, `skill.log`, `size.log`, `prettier.log`, `eslint.log`) — kept as the logs of the checks above, ignored by git.
- The worktree of 3754a801 at `.runs/review-correction-1/wt`, with a junction `node_modules` to the reviewed worktree's dependencies, where the two mutants ran: the junction removed first (`rmdir`, the target's `node_modules` checked present after), then `git worktree remove --force` and `git worktree prune`; removed. The reviewed worktree's `git status` is clean.
- `dist/` of the reviewed worktree rebuilt by the focused tests — the product's own output, holding the code of 3754a801.

## Unread material

- `guidelines/styleguide-browser-view.md`: not read whole; read the diff hunks of the range with their
  context (27-31, 862-884, 1497-1500, 1686-1720), 1578-1593 and the rule "Hints of the tutorial"
  1749-1823; the rest unread — the other rules of the screens are untouched by the range.
- `guidelines/testing.md`: 169-250, the long body of "Trust boundaries", unread — no trust boundary is
  touched.
- D-40: read the first paragraph, *Verification* and *Rationale* as the diff shows them, not its middle
  paragraphs (5111-5115) or its *Rejected* whole. D-288: read through the diff hunks and their context,
  not whole. D-279: not opened; judged through the reading's findings file and the citations. D-482:
  its first four paragraphs (14302-14322), not its *Verification*, *Rationale* or *Rejected*.
- `task.md`: read by search and its point 1, not whole.
- `reports/review-reading-report.md`: head and *Unread material* only.
- The correction's screenshots (in the screenshots repository) not opened.
- `cycle.md` not read, as the dispatch gives.

## Searches not found or unclear

- Whether the cover of the group header by hint 5 was the same before this task (when a group's
  condition stood on one line): not measured by the correction, and not by me.
- The handoff names no guideline files; I chose the two `AGENTS.md` points to and the styleguide
  rules the range touches.
