PASS 92d3215fd3cd0e1af83b19419d00b7da6c4800e6

# Review of the return step's commits — task `drobiazgi-czytelnosci-nowego-gracza`

Range `7dade0a9994432c94ef3229f9844cafb64df4230..92d3215fd3cd0e1af83b19419d00b7da6c4800e6`, one commit
`92d3215f` ("docs: the pair of D-40 keeps only the part no test holds, the hue of the background hint"),
one line of `foundations/decisions.md` changed (D-40's complies example of the hint). `git rev-parse HEAD`
is `92d3215fd3cd0e1af83b19419d00b7da6c4800e6`, the head given. `.the-way` stands at the pinned commit
`1c4e3df4f2b9d2e30ab8a93d5345ad27b0ef5178`. The worktree is clean.

## Findings

### Critical

none

### Important

none

### Minor

1. `foundations/decisions.md:5143` — D-40's violates example still holds parts that the stylesheet test of
   the hint holds, so the pair was trimmed only on its complies side.
   - What is wrong: `.the-way/task-cycle/skill/return_step.md` says, of a decision the change writes:
     "Where a decision the change writes carries a pair of examples and a test holds part of its sentence,
     it removes that part from the pair, names that test by the clause `tests:` of the decision's
     *Verification*, and leaves a pair only for a part no test holds." The commit applied this to the
     complies example (`a hint of the tutorial on `hint`, whose hue no signal colour has.`), and the report
     of the return step says "The pair keeps the part no test holds". The violates line still reads, word
     for word: "a hint of the tutorial on `panel` or on a signal colour, or in the hue of one of them; …; a
     hint of the tutorial framed in `divider`, so that it reads as a part of what lies under it, or in the
     colour of its text." Of these, "on `panel`", "on a signal colour" and "framed in `divider` … or in the
     colour of its text" are held by the test `tests/view/shared-controls.test.mjs:2308` ("a hint is drawn
     on the background hint with its text in text and its frame in window-frame"), which asserts that the
     block's background is `var(--hint)` and that the border of `.hint::before` matches
     `var(--window-frame)` — a hint on `panel`, on a signal colour, or framed in `divider` or in `text`
     fails it. That test is added by this cycle (it is absent at the merge base `f50dd9e3`, where D-40's
     *Verification* names no hint test) and is named in D-40's clause `tests:`. Only "in the hue of one of
     them" is held by no test: `tests/invariants/test_design_token_contrast.py` checks the contrast of
     `--hint`, not its hue.
   - Why it matters: little. The duplicated parts agree with the code and with the test; an agent
     comparing a change by the pair reaches the same verdict as the test. The cost is a pair longer than
     the rule allows, and a claim in the author's report that is true only of the complies side.
   - Grade: Minor — the entry's content agrees with the code and I can cite no sentence a reader would
     read wrongly through it (the grade of a departure in the form of an entry, WAY-364).
   - Evidence: the test's assertions at `tests/view/shared-controls.test.mjs:2320-2333`; `git show
     f50dd9e3:tests/view/shared-controls.test.mjs` holds no `window-frame` assertion for the hint; `git
     show f50dd9e3:foundations/decisions.md` shows D-40's *Verification* with no hint test.
   - A fitting correction, for the author to judge: the violates part of the hint reduced to its hue, e.g.
     "a hint of the tutorial on a background in the hue of `panel` or of a signal colour", with "framed in
     `divider` … or in the colour of its text" taken out.

## The rows of *Settlements to record* at the head

- Row 1 (button removed from the band and the window, with its reason; goes to a sentence of D-122): D-122
  (`foundations/decisions.md:8315-8325`) has the band "with „Wznów”" alone and the end-of-run window
  naming the discovery "with no button"; its *Verification* names the tests of „Wznów” alone and of no
  button in the window; its *Rationale* says why the band holds no button that writes a rule. D-313 is gone
  from the log and stands in the list of withdrawn numbers (`foundations/decisions.md:14199`) with the reason
  and successor `none`. No other reference to D-313, „Dodaj regułę z tym”, `ADD_RULE_REASON`,
  `discovery-rule` or `discoveryRule` stands outside that row and D-122's *Rejected* (`:8371`) in the files
  git tracks (the remaining „Dodaj regułę” matches are a different, older button of the program editor).
  Written as the row says.
- Row 2 (a background of its own for the hint, a hue outside the signal colours, lighter text; goes to a
  sentence of D-40): D-40 `:5136` "A hint of the tutorial (D-482) lies on the background `hint`, a hue that
  no other background and no signal colour has, with its text in `text`"; the frame stays in
  `window-frame`; D-39 `:5101`, D-42 `:5166` and the invariant `design-token-contrast`
  (`foundations/invariants.md:500`) list `hint` among the backgrounds. Written as the row says. The pair's
  remaining overlap with the test is Minor finding 1.
- Row 3 (the link „Wybierz mapę →” in the frame, only in the camp; goes to a sentence of D-447): D-447
  `:5005` "Where the frame reads „W obozie”, its last line is the link „Wybierz mapę →” to `#/mapy`, under
  the line of a stop where one stands, and the card of a character on Siedziba shows no such link."; its
  sentence "holds no button but „Zatrzymaj”" stays true, since the link is no button; its *Rejected*
  distinguishes a button that picks a map from the link. D-280 `:4594-4595` and `:4622` name the link.
  Written as the row says.
- Row 4 („Wytwórz” with the first piece of any ingredient, loot included; goes to a sentence of D-121):
  D-121 `:8224` "„Wytwórz” comes with the first piece of any item that some recipe uses to enter a
  character's backpack, by „Zbierz”, by „Obchód” or as the loot of a beaten creature, and loot lost for
  want of room (D-480) brings nothing."; the moss sentence `:8211-8212` brings only the bandage; the
  *Verification* `:8237-8240` names the tests; D-128 `:8498` names the new kind of revealing event.
  Written as the row says.

## Places the return step might have missed

Searched the files git tracks (outside `.the-way`, `.runs`, `node_modules`, `dist`) for the old hint look
(`panel` or `text-secondary` near "hint"/"podpowied"), the removed button and its names, and "Wytwórz" near
moss. Nothing states as true today what the change altered: the styleguide's hint lines
(`guidelines/styleguide-browser-view.md:179`, `:204`, `:1612`) name `hint`; the remaining moss matches are
D-121's *Rejected* (`:8306`), and test names in `tests/sim/craft-and-tend.test.mjs:809` and
`tests/sim/tending.test.mjs:180`, which set up a state where moss is the first ingredient gathered, so
"the first gathered moss reveals … „Wytwórz”" is true of the case they build, and which quote the new D-121
sentence.

## Declined to judge

- The code and tests of the earlier commits of the cycle (outside the range of the return step; they were
  the subject of the earlier reviews) — read only where a foundation entry the return step touches points
  to them.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors".
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, "0 error, 0 warn, 123 info".
- Manual: `git diff 7dade0a9..92d3215f` and `git log` of the range — one line of D-40 changed.
- Manual: compared D-40's pair with the assertions of `tests/view/shared-controls.test.mjs:2308-2334` and
  with `tests/invariants/test_design_token_contrast.py` (grep for `hint`) — finding 1.
- Not run: the full `npm test` (the handoff says not to; it is the cycle's own run before the request). No
  focused test run: the commit changes the text of a pair of examples, which no test reads; the quotations
  of D-40 the tests hold are of its binding sentences, unchanged, and `foundation_check.py` checks them.
- No check command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-39 (`:5099`) and D-42 (`:5164`), whole — to check that the backgrounds of
  row 2 follow in the entries D-40 is paired with.
- `foundations/decisions.md` D-280, its *Verification* passage `:4588-4599` — row 3 names D-280 beside D-447.
- `foundations/decisions.md` D-128, the line `:8498` found by search for "a recipe uses" — row 4.
- `foundations/invariants.md:500`, the invariant `design-token-contrast` — named in D-40's *Verification*.
- `tests/view/shared-controls.test.mjs:2300-2336`, `tests/invariants/test_design_token_contrast.py`
  (grep), and the merge base `f50dd9e3` of D-40 and that test — to judge which part of the pair a test
  holds.
- `tests/sim/craft-and-tend.test.mjs:800-835`, `tests/sim/tending.test.mjs:170-215`,
  `tests/sim/data.test.mjs:1640-1665` — to judge whether names of tests still say „Wytwórz” comes with moss.

## Working copies

No working copy was made; the directory `.runs/review-return/` was not created. A stray stderr file
`.runs/fc.err` that one check command wrote in the worktree's ignored `.runs/` was removed by its full path;
nothing remains.

## Unread material

none — the handoff, `.the-way/task-cycle/review/SKILL.md`, `task.md`, `return_step.md` and the author's
return report were read whole; D-40, D-313's row, D-447 and D-121 were read whole; of D-122 the
sentence, *Verification*, *Rationale* and the start of *Rejected* (`:8313-8379`), which holds the button as
a way not chosen; the rest of its *Rejected* was not read, as it bears on the band's earlier forms, not on
row 1.

## Searches not found or unclear

none
