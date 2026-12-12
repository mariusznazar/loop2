FAIL a0fdcdfedc3e078ab4a41ba3bf6b20abe15ed5cc

# Review of the return step, task `siedziba-i-postac`

Range `617c22d9e5745832908453b66a4b7b347d26c00d..a0fdcdfedc3e078ab4a41ba3bf6b20abe15ed5cc` (commits `e18a7d3e`,
`c8825ff4`, `a0fdcdfe`); `git rev-parse HEAD` = `a0fdcdfedc3e078ab4a41ba3bf6b20abe15ed5cc`; `.the-way` at
`c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`, the commit the gitlink records. Reviewed against `return_step.md`,
`foundation_step.md`, the return handoff, the return report (as claims) and the entries the step changed.

Summary: 1 blocking finding (Important), 3 Minor, 0 out of scope.

## Findings

### Important

**I1. D-282 now carries a pair item the cycle wrote, and the report marks D-282 `projected`, so the request will not
put that item before the human.** `foundations/decisions.md:4687` (D-282, *Verification*, line `- violates:`).

The step took the projected violation „the chest of Siedziba set under the team on one page with no tab of its own”
out of the pair, which is right: `tests/view/headquarters-screen.test.mjs:344` holds it (it carries
`decision: D-282`). But it put a new item in its place: „a further section of Siedziba standing under the content of
its tabs”. That item is in no projected entry (the project definition's D-282, *Verification*, holds only „the chest
of Siedziba set under the team …”), and it was not in the log at the base `c5ae2f43` or at the start `617c22d9`:

```
c5ae2f43: (neither text)
617c22d9:4687  layout cannot set apart; the chest of Siedziba set under the team on one page with no tab of its
a0fdcdfe:4687  layout cannot set apart; a further section of Siedziba standing under the content of its tabs;
```

By `foundation_step.md`, a part the writer adds that its row or projected entry does not give, such as a pair of
examples, makes the entry `the cycle's`. The request then puts it before the human, and the report quotes the added
pair word for word (WAY-114). The return report marks D-282 `projected` in its table of meanings ("the pair keeps a
further section as a third tab", which leaves out the new violation). It also leaves D-282 out of "Entries marked
`the cycle's`". So the human never sees a foundation example the cycle wrote. Each of the other ten pair items I
found added in this range is marked and quoted (D-27, D-40, D-44, D-275, D-330, D-445, D-446, D-461, D-467, D-503).
D-282 is the only one missed. The item itself agrees with D-282's binding sentence („beside which a further section
of Siedziba takes a tab of its own”). The fault is the missing mark, not the content.

Fix, either way: (a) mark D-282 `the cycle's` in the return report, quote „a further section of Siedziba standing
under the content of its tabs”, and add a line to the table of meanings; or (b) drop the item. The pair keeps a
`- violates:` line without it, so no part of D-282 is left with neither a test nor a pair.

Contradiction: no

### Minor

**M1. Three failure messages of assertions still state the old shape, one of them now false
(within the task).** They are:
- `tests/view/accounts-screen.test.mjs:363`, „„Wróć” of the confirmation is no secondary action: D-275 gives that
  only to a form”. Since the amendment, D-275 also gives it to the link „Autorzy grafiki”.
- `tests/view/character-gear.test.mjs:718`, „… the stick's blows left under the tiles”. The lines now stand beside
  the tiles.
- `tests/view/character-screen.test.mjs:261`, „no card of the character's state in the left area”. The screen has
  no left area any more.

The report leaves them because they are arguments of assertions. A message changes nothing that is checked, and
WAY-420 asks for every place that states as current what the change altered. They are Minor because a reader sees
them only when a test fails. Found by my repeat of the search for the old wording, listed under "Checks".

**M2. D-44's clause `tests:` says that the tiles of the chest of Siedziba are drawn as the shared item tile, but the
Siedziba case that checks this carries no `decision: D-44` line (within the task).** The case is
`tests/view/headquarters-screen.test.mjs:700`; the check is `button.item-tile` at `:735`, and the case carries lines
for D-475, D-503 and D-287 only. The cases that carry D-44 lines for the item tile are in
`tests/view/shared-controls.test.mjs` (`:3662` and `:3716`). They check the kind of the shared button, not that
Siedziba builds its tiles from it. That was the part of the old pair this step removed: „a tile of the chest made as a
`<button>` of Siedziba with a class of its own”. The part is held, but a reader who follows the clause by searching
for `decision: D-44` does not find the case that holds it. The step added such lines in twelve other places; this one
was missed.

**M3. One line of the comment of the secondary action breaks the wrap of the file (within the task).**
`src/browser/styles.css:510`, as rewritten, is a single line of about 160 characters. The comments around it wrap at
about 100. Prettier does not wrap comments, so no check sees it. This is a matter of style only.

## Declined to judge

- D-282's examples of the screen of a map run, D-474's *Rationale* and D-461's reworded *Verification*: the return
  handoff told the step to leave them, and the report names them as gaps for the request. I checked only that they
  were left.
- The text of D-275's amendment and its *Rationale* and *Rejected*. They come from the fix (`dd31c5bf`), which passed
  its own review. In this range, only its clause `tests:` and its `decision:` line are new. I agree that *Origin*
  stays `none`: the decisions template (`.the-way/elements/decisions/template.md:332-335`) says a task document is
  never named in *Origin*.
- Whether `tests/view/character-gear.test.mjs:842` holds the computer-layout half of D-461's pair. It reads the order
  of the DOM and the gap between the columns, not that the columns stand side by side, so the pair keeping that half
  is defensible.
- `src/browser/view/game-view.ts:186` lists what a reading of the clock rewrites: the open explanation, and Mapy's
  lines. It does not list the plaque's own count, which `headquarters-entry.ts:76` does name. The comment is narrower
  than the code but not false.

## What I verified

- **No assertion changed.** I read the whole diff of `tests/` and `src/`. It holds only comment lines, test names,
  `decision:` lines, and the one re-pointed D-40 quotation (`tests/view/character-screen.test.mjs:1563`). No
  expected value and no code line changed. The five `src/` files change in comments only.
- **The `decision:` lines are word for word.** `foundation_check.py` compares each quotation with the binding
  sentences of its decision (`check_decision_line`), and it exits 0. The D-275 line at
  `tests/view/headquarters-screen.test.mjs:403` quotes the new sentence whole (N2 of the review of the fix is done).
- **D-40's binding sentence** now says „at 2:1 or more against `page`, `panel` and `highlight` (D-42)”. That agrees
  with its *Rationale*, with D-42 and with the invariant `design-token-contrast`. The test's quotation was re-pointed
  (N1 of the review of the fix is done). Nothing else in D-40's binding sentences changed.
- **The clauses `tests:` against the tests.** For each decision changed, I listed the cases that carry its
  `decision:` lines with a script, and read the assertions of the cases the riskiest clauses rest on:
  - D-40: the item tile, the explanation button and the slot tile on `highlight` with the frame `control-border`
    under the pointer (`BASE_FRAME`), and on a device that cannot hover. The pick on `highlight`, the header picture
    on `highlight`, the icon square in `divider`.
  - D-44: the dashed button, variant tall, and the slot tile.
  - D-445: the figure between the two columns of tiles (`character-gear.test.mjs:185-194`).
  - D-447: every state of the header card and its buttons (`character-screen.test.mjs:1258-1355`).
  - D-39: the dot before the line, not beside the name.
  - D-184 and D-499: the bar of the chest, its fill in `accent` and no least width (`headquarters-screen.test.mjs:754`).
  - D-467: the second column (`character-gear.test.mjs:420`, `:842`; `wearable-words.test.mjs:182`).

  Every part I checked is held, except the gap in M2. Every pair item the range removed is now named in its clause
  and held by a case that carries the decision's line, or by the invariant.
- **Pair items added in this range.** I compared every `{+…+}` in the `- complies:` and `- violates:` lines of the
  word diff with the report's list of `the cycle's` entries. The quotations in the report match the log at
  `a0fdcdfe`. The one gap is I1.
- **The glossary entry „secondary action”** agrees with D-275 as amended. The comment at
  `src/browser/styles.css:509` agrees with it.
- **Choices that bind after the merge.** I put each of the report's seven choices through the five questions of the
  decisions template (`template.md:175-193`). None passes all five to the log, so I agree that no entry is due.
- **The part map.** No change; `foundation_check.py` reports no file that no part claims.
- **The other places that state what changed.** I repeated the search: „+ postać”, „under the tiles”,
  „section „(Wyposażenie|Umiejętności|Drużyna|Skrzynka)””, „left area”, „resurrection lines”, „pick under”, „frame of
  the state”, over every tracked file outside `.the-way` and the decisions log. What is left:
  - the styleguide's headings, kept by the plan;
  - the comments of Mapy and Wiedza, which still hold;
  - the three messages of M1.

## Checks

| Command | Exit |
|---|---|
| `git rev-parse HEAD`; `git -C .the-way rev-parse HEAD`; `git ls-files --stage -- .the-way` | 0; HEAD as given, `.the-way` at the pinned commit |
| `python -B .the-way/elements/common/foundation_check.py` | 0, „0 errors” |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, „0 error, 0 warn, 128 info” |
| `npm test -- tests/view/<f>.test.mjs` for `character-gear-pick` (14), `character-gear-pieces` (6), `character-gear` (21), `character-parts` (10), `character-screen` (46), `chest-lines` (5), `condition-window` (22), `headquarters-screen` (65), `item-details` (6), `shared-controls` (139), `wearable-words` (9); 04:55:40 to 04:56:25 | 0 each, every case passing |
| `git status --short` after the runs | clean |
| Script listing the cases that carry `decision:` lines for the changed decisions (`.runs/review-return/cases.py`) | 0 |
| Word diff of `foundations/` over the range, read whole | manual |

Not run: the full gate (`npm test` with no file), which the cycle's start argument holds back. Prettier and ESLint
were not repeated: the range changes only comments and test names, and the return step reports both at exit 0. No
check ran longer than 15 minutes.

## Reaches beyond the handoff

- `.the-way/elements/common/foundation_check.py` (its docstring and `check_decision_line`): to learn whether the
  check compares `decision:` quotations word for word. It does.
- `.the-way/elements/decisions/template.md`, sections "Origin" (`:327-335`), "Decision or invariant" (`:163-204`) and
  `:60-133`: for D-275's *Origin*, for the choices that bind after the merge, and for the *Rejected* of an entry
  marked `the cycle's`.
- `guidelines/coding.md`, searched for a rule on line length (none found), for M3.
- `foundations/decisions.md` at `c5ae2f43` and `617c22d9`, searched for D-282's violation, for I1.
- Test cases outside the handoff's list, read for their assertions: `tests/view/accounts-screen.test.mjs:350-366` and
  `tests/view/character-gear.test.mjs:838-888`.

## Unread material

- `task.md`, `plan.md` and `review-whole-report.md`: not read. I judged the range against the return handoff, which
  quotes what the earlier stages left to this step, and against the entries themselves.
- `review-whole-fix-report.md`: read only "New in the fix diff" (N1 to N3).
- The executors' reports: not read. I judged the seven choices as the return report quotes them, by the template.
- The project definition (`definicja_projektu_4_loop2.md`): read only D-282's projected entry (`:577-600`), for I1.
  The other projected entries were not compared one by one. For them I relied on the base and start logs and on the
  report's marks, and checked only pair items added in this range.
- `foundations/decisions.md`: read the word diff of the range whole, and D-275, D-461 and D-475 whole at the head.
  The other changed decisions were read only in their changed hunks.
- `guidelines/testing.md` and `guidelines/styleguide-browser-view.md`: not read. The range changes no assertion and
  no rule of look.

## Searches not found or unclear

- Not found: a rule on line length in `guidelines/coding.md` (M3 is graded as style for that reason).
- Unclear: whether an assertion's failure message counts as part of the assertion under the handoff's "no assertion
  changes". I read it as no part of the check (M1).

## Working copies

All stood in `.runs\review-return\`: `fdiff.txt`, `cases.py`,
`cases.txt`, `cases-sel.txt`, `cases-sel2.txt`, `oldwords.txt`, `fc.txt`, `ci.txt` and `t-*.txt` (11 test outputs).
The directory was removed, with everything in it, after this report was written.
