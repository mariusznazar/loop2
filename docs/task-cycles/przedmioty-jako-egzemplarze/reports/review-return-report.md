FAIL 9fa4002bdaa4fd9e73ceaa9a20004a6ac1a77d43

# Review of the return step — task `przedmioty-jako-egzemplarze`

Range `2a125608a3ae9196ba6282d5697678b3949c6b55..9fa4002bdaa4fd9e73ceaa9a20004a6ac1a77d43`, two commits:
`7d4046a3` (three comment lines `decision:` in tests) and `9fa4002b` (the *Verification* of 21 decisions, one
sentence of `guidelines/coding-saved-game.md`, one row of `guidelines/coding-simulation-module.md`).
`git rev-parse HEAD` = `9fa4002b…`, subject „the verification of D-22, … names the tests …” — the head the
handoff gives. `.the-way` at `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`.

Counts: blocking 1 (Important), Minor 3 (finding 4 lies outside the return step's commits, within the task),
out of scope 2 (the two lines of *Declined to judge*).

## Findings

### Important

1. **D-467 now says one thing in its binding sentences and another in its *Verification*, and the code and the
   styleguide follow the *Verification*: on the screen Postać the words of the club carry its damage, which the
   binding sentences give only for the line of the gear of a map run.**
   - Place: `foundations/decisions.md:13171` (binding sentences) against `foundations/decisions.md:13176`
     (*Verification*, rewritten by `9fa4002b`).
   - What the binding sentences say: „The player reads how many blows the weapon in the main hand of a character
     has left out of the limit its data give, in the form „{Przedmiot} — {n} z {limit} ciosów”, such as „Tłuk —
     14 z 20 ciosów”. … on the screen Postać it stands in a line right under the tiles of the gear and in the
     header of the pick of the main hand, and the tile of the main hand … carries it in the name a screen reader
     reads for the tile. Where the weapon is kept piece by piece, … the line of the gear of a map run gives that
     piece's damage beside its wear, as one number, and fits a page area 360 px wide.” The damage is an addition
     named for the map run's line alone; for the screen Postać the entry gives the form without it, and its
     example for a club is the bare „Tłuk — 14 z 20 ciosów”.
   - What the *Verification* now says and the tests hold: „the club in the main hand giving „Tłuk — 14 z 20
     ciosów, 12 obrażeń” on the screen Postać in a line right under the tiles, in the header of its pick and in
     the name of its tile” — `tests/view/character-gear.test.mjs:261-308` asserts exactly that text for the line,
     the pick's header and the tile's `aria-label`. The styleguide this change wrote says the same
     (`guidelines/styleguide-browser-view.md:1247-1249` and `:1262-1266`, „Ręka główna: Tłuk — 16 z 22 ciosów,
     14 obrażeń” … (D-467)”). So a clause of `tests:` names a behaviour no binding sentence of the entry holds —
     the template's clause is „the parts of the sentences they hold” (`.the-way/elements/decisions/template.md:284-287`).
   - Why it matters: a later agent that changes the screen Postać reads D-467 and finds the damage there
     unrequired, or a reviewer reads the code as departing from D-467; which of the two is the rule is left to
     whoever meets it. The handoff of the return step named D-467's club wording („a club worn by 6 blows
     reading „Tłuk — 14 z 20 ciosów””) as false for the club; the step corrected it in *Verification* and left
     the same wording as the binding example. Its report saw the gap („Observations”, D-467 and the screen
     Postać) and changed nothing, reasoning that the binding sentence belongs to a decision the human accepts at
     the merge — which is the path of every binding sentence this request writes, not a reason to leave it;
     `return_step.md` asks the step to correct „whatever no longer matches” (WAY-11). Graded by WAY-263: the
     change's files restate the entry it writes differently.
   - What would fix it (the orchestrator's choice): one clause in D-467's third sentence that the words of a
     piece kept piece by piece give its damage beside its wear wherever they stand — on the screen Postać too, in
     the line under the tiles, the pick's header and the tile's name — with an example for a club that carries the
     damage; or, the other way, the screen Postać drops the damage and the test and the styleguide follow. The
     styleguide and D-461's second paragraph („Above the pick of a slot that holds a piece stand the numbers of
     that piece”) already go the first way.
   - Evidence: the lines quoted above; `npm test -- tests/view/character-gear.test.mjs` was not needed to read the
     assertion, which is a literal.
   - Contradiction: yes — D-467 (its binding sentences give the words on the screen Postać without the damage;
     the code, its test and the styleguide give them with it).

### Minor

2. **Several clauses `tests:` name parts held only by tests that carry another decision's line `decision:`, though
   the step's own rule was that „a test holds a sentence only by its line `decision:`”.**
   - The step added lines for D-23, D-451 and D-473 on that ground (report, „Reach beyond the handoff”), and the
     template gives it: „each test that holds a part of the sentences carries a line of its own”
     (`.the-way/elements/decisions/template.md:281-283`). These parts stayed without one (search:
     `reports/review-return-cites.txt`, made by `reports/review-return-cites.py`):
     - D-470 (`decisions.md:13210`) „a piece won, which has no maker, drawn by chance alone” — held by
       `tests/sim/pieces.test.mjs:247`, which carries D-476 alone.
     - D-471 (`decisions.md:13223`) „two clubs of different numbers dealing their own damage and breaking at their
       own blows” — held by `tests/sim/piece-wear.test.mjs:126`, whose lines are D-144, D-145, D-451, D-473.
     - D-474 (`decisions.md:13262`) „the club of the hand put back by „Załóż””, „„Załóż — tłuk” … taking the piece
       that came first” — held by `tests/sim/pieces-run.test.mjs:330` and `:352` (D-458 lines only); „a club taken
       off” standing last — `tests/sim/gear-pieces.test.mjs:143` (D-461 only); „the pick of a slot showing the
       pieces … in that order” — `tests/sim/gear-pieces.test.mjs:64` and
       `tests/view/character-gear-pieces.test.mjs:129` (D-461 only).
     - D-469 (`decisions.md:13195`) „the piece of a kind carrying the kind's numbers and no wear, and a counted kind
       having no piece and no draw” — `tests/sim/pieces.test.mjs:105` (D-471 only) and `tests/sim/data.test.mjs:928`
       (D-472 only).
     - D-145 (`decisions.md:7175`) „a club's wear carried with its piece through the same ends” for the earning
       loop and its catch-up — `tests/sim/pieces-transfer.test.mjs:280` and `:546` carry D-179 (and D-460), not
       D-145.
     - D-458 (`decisions.md:13088`) „putting the club of the hand into the backpack after the others” — the D-458
       test (`tests/sim/pieces-run.test.mjs:352`) puts back a piece of a kind laid for the test, „maczuga”, not a
       club; a club going back behind another club is held by `tests/sim/piece-wear.test.mjs:202` (D-145 line).
   - Why Minor: each part is held by a test that fails when the behaviour breaks, so no part is left unseen
     (WAY-419 does not reach it); what is lost is the link by which an agent changing D-470, D-471, D-474 or D-469
     finds those tests. A line `decision:` at each of these tests, or the clause narrowed to what the linked tests
     hold, closes it.

3. **The row of `src/browser/sim/pieces.ts` in the table of the simulation guidelines goes against the template of
   coding guidelines.**
   - Place: `guidelines/coding-simulation-module.md:26` (`| src/browser/sim/pieces.ts | copy | — |`).
   - The template: „The audit that writes or refreshes the file lists every file of the kind the product then
     holds, with its status; a file added after that audit takes no row until the guidelines are refreshed or
     extended” (`.the-way/product-guidelines/coding/template.md:267-269`). The step quotes this rule in its own
     report („the template says a file added after an audit takes no row until the guidelines are refreshed”) and
     still adds the row, with a status, `copy`, that it calls „a judgment of the audit”; the table now lists
     `pieces.ts` while `gear.ts`, `wear.ts`, `judging.ts` and `judging-record.ts`, added by earlier tasks, stand
     absent, so it gives neither the audit's picture nor a complete one.
   - The orchestrator's handoff asked for the row („add it as the guideline's own rules give”); the guideline's
     own rules give no row, so the mandate is itself the defect.
   - Why Minor: the status `copy` marks `pieces.ts` as a model to copy without an audit having judged it; no
     player and no test is reached. Removing the row, or leaving it for the guidelines' refresh with
     `the-way-maintain-coding-guidelines`, matches the template.

4. **(Beyond the return step's range, within the task.) A test's name and comment say the opposite of what it
   asserts about the stick.**
   - Place: `tests/view/character-gear.test.mjs:311-314` — comment „The stick, counted by the character, still
     follows the character's ranks.” and name „… while the stick's limit follows the character's skills”; the
     assertion at `:345-349` reads „Patyk — 5 z 8 ciosów”, „the stick carries no mark of binding, and its limit is
     the data's”, as D-145 (`decisions.md:7166-7167`), D-467's *Verification* and `tests/sim/weapon-wear.test.mjs:188`
     give.
   - Why Minor: the assertion is right; the name misleads whoever reads the test list. Not made by the return
     step's commits.

## The judgments the handoff asks for

- **(a) The rewritten *Verification* clauses.** Each claim of the 21 clauses was checked against the test cases
  that carry a line `decision:` for that decision (`reports/review-return-cites.txt`) and, where a claim had none,
  against the case that holds the behaviour. All are true of the tests and the code at the head, save finding 1
  (D-467: a clause beyond the binding sentences) and the missing links of finding 2. No pair of examples was
  removed whose part no test holds: the removed parts of the pairs of D-22, D-145, D-179, D-451, D-457, D-461,
  D-470 to D-474 and the cut parts of D-23, D-144, D-311, D-379, D-380, D-458, D-467, D-469, D-475, D-476 are each
  held by a case (some only under another decision's line, finding 2). The three new lines (`7d4046a3`) stand at
  cases that hold their sentences: `piece-wear.test.mjs:126` uses the club the hand holds over a stronger and a
  weaker club of the backpack and adds „Mocniejszy cios” at the striker's blow; `:279` repairs the hand's club and
  not the backpack's; `pieces-run.test.mjs:411` and `pieces-transfer.test.mjs:199` take the first club though
  another differs.
- **(b) D-145, D-467, D-451.** D-145's clause now speaks of the stick's count and the club's piece and is true of
  `weapon-wear.test.mjs:206`, `:268` (the bound club breaking at its own blows included), `piece-wear.test.mjs`,
  `pieces-transfer.test.mjs:349`, `:392`. D-467's two false parts are gone from *Verification*, with finding 1
  left. D-451: only *Verification* changed; its binding sentences, *Rationale* and *Rejected* are as at the base
  (`git diff 2a125608..HEAD -- foundations/decisions.md`, hunk at 12990).
- **(c) No glossary entry for „piece”.** The decision holds. By the template's „Which words take an entry”
  (`.the-way/elements/glossary/template.md:44-74`) both meanings — one unit of any item, and one object of a kind
  tracked one by one — are meanings a reader of the field gives the plain word, so WAY-95 gives no entry and the
  renaming of WAY-99 does not bind; D-64 being true in one meaning and false in the other makes them two
  meanings, which WAY-99 renames only where one is outside the field. Every use in the binding sentences of the
  second meaning that I read is qualified („of a kind kept piece by piece”, „numbers of its own”), and
  `foundations/glossary.md` holds the word nowhere (0 matches). The review's finding 7 is about names in the code
  (`Chest.pieces` beside `Team.chestPieces`), a rename, which is no entry (`return_step.md`). One thing for the
  orchestrator: `elements/glossary/skill/decide_entry.md` says a word that takes none is shown to the human
  „why, with the uses”; the request should carry the step's reasoning with the uses (D-64 and `Chest.pieces`
  against D-469 and `Team.chestPieces`).
- **(d) Part map and `coding-simulation-module.md`.** Part map: no change owed — `src/browser/sim/pieces.ts`,
  `tests/sim/**`, `tests/view/**`, `tests/balance/**` stand under the globs of `simulation`, `browser-view` and
  `balance-tools` (`foundations/part_map.md:10, 15, 38-39, 133`), and the loaded document is read in
  `saved-game.ts`, already a trust boundary. `coding-simulation-module.md`: finding 3. The new sentence of
  `coding-saved-game.md:127` agrees with `src/browser/sim/saved-game.ts:691-715` (the least of each number, damage
  from 0, blows from 1, wear below the blows) and with D-386's first sentence.
- **(e) Choices that bind after the merge.** The five placements agree with the five questions of
  `elements/decisions/template.md:175-193` as `return_step.md` gives them: the place of the chest's pieces and the
  draw's formula as code with tests (question 3), the club's starting width and bonus as data the task excludes
  from an entry, the load's ranges as a rule for writing code in the saved-game guidelines (question 2), the order
  of the chest list in the styleguide's section „Skrzynka” (`styleguide-browser-view.md:1962-1984`) and in D-474.
  None stays a row of the questions table; I found no other choice of the range that binds after the merge.
- **(f) Rows 1–9 and the projected entries.** Each stands written: row 1 in the mark `keeping` of every row of
  `src/browser/sim/data/items.ts` (7 `counted`, 1 `piece-by-piece`); rows 2–5 in D-471, D-472 (with „above the
  first”), D-473, D-474; row 6 in D-461's second paragraph; row 7 in D-475; row 8 in D-311's sentence and in
  D-467's third sentence for the 360 px; row 9 in D-476; the projected entries in D-469 and D-470, word for word
  as the task's *Decisions in play* gives them.

## Declined to judge

- The prettier report on `foundations/decisions.md` and `guidelines/coding-saved-game.md` the step names: the
  rule `### Formatter` of `guidelines/coding.md` covers TS/JS, Python and Bash, not Markdown, and the step says the
  same report stands at the base.
- The whole-change review's finding 6 (two cases of `pieces-run.test.mjs` taking the expected piece from
  `drawPiece`): not the return step's commits.

## Checks run

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors`.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, `0 error, 0 warn, 119 info`.
- `npm test -- tests/sim/piece-wear.test.mjs` — exit 0, 8 pass.
- `npm test -- tests/sim/pieces-run.test.mjs` — exit 0, 11 pass.
- `npm test -- tests/sim/pieces-transfer.test.mjs` — exit 0, 9 pass. (The three ran in one background command
  whose last step, a `tail` over the logs, exited 1; each `npm test` wrote `exit=0` to its own log.)
- Manual: `python -B reports/review-return-cites.py <worktree>` lists every line `decision:` of the 21 decisions
  in `tests`, `balance` and `src` with the name of its case (`reports/review-return-cites.txt`); each claim of each
  rewritten clause read against it and against the cases named above.
- Not run: the full gate (the handoff forbids it); no other focused test, since the step changed only comments in
  tests and text in the foundation and guidelines.

## Reach beyond the handoff

- `foundations/decisions.md` D-386 (first sentence, line 4271): the new sentence of `coding-saved-game.md` cites it.
- `src/browser/sim/saved-game.ts:686-720` (by search for `blows|damage`): to check that sentence.
- `guidelines/styleguide-browser-view.md` (searches for „obrażeń”, „Skrzynka”, „kolejno”; lines 1244-1268 read):
  finding 1 and choice 5.
- `.the-way/product-guidelines/coding/template.md:255-274`: finding 3.
- `.the-way/elements/glossary/template.md` „Which words take an entry” and `.the-way/elements/glossary/skill/decide_entry.md`: (c).
- `src/browser/sim/data/items.ts` (search for `keeping:`): row 1.
- Tests read in part: `tests/sim/piece-wear.test.mjs:1-360`, `tests/view/hand-piece-words.test.mjs` (whole),
  `tests/view/character-gear.test.mjs:255-375`, `tests/sim/weapon-wear.test.mjs:255-320`,
  `tests/sim/weapon-wear-runs.test.mjs:300-420`, `tests/sim/pieces-run.test.mjs:320-410`,
  `tests/sim/pieces-transfer.test.mjs:270-300, 340-400, 540-600`, `tests/sim/gear-pieces.test.mjs:20-100`,
  `tests/view/character-gear-pieces.test.mjs:205-240`, and a search of `tests` and `src` for „tłuk 2” (the pair kept
  in D-475: only the backpack line of `hand-piece-words.test.mjs:113` names two clubs so, so the end-of-run window
  and the trip lists have no such test, as the step says).

## Working copies

- `.runs/review-return/` held the probe script, its output,
  passages of tests cut out for reading and the logs of the three test runs; the script and its output are kept as
  `reports/review-return-cites.py` and `reports/review-return-cites.txt`, and the directory was removed. No
  worktree, clone or screenshot was made. Remainder: none.

## Unread material

- `foundations/decisions.md`: of the 21 decisions, each read whole at the head (D-22 to its *Rationale*'s first
  lines; the rest whole). D-386 only its first two paragraphs.
- `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-whole-addendum.md`: lines 30-43 only (the handoff
  names 36-40).
- `.the-way/elements/glossary/skill/SKILL.md` and `decide_entry.md` read whole; `read.md`, `write.md` and
  `projected.md` beside them not read (no entry is written, so the steps they serve did not arise).
- `.the-way/elements/decisions/template.md`, `task.md`, the return step's handoff and report,
  `foundations/part_map.md`, `foundations/glossary.md`, `guidelines/coding.md`, `guidelines/coding-saved-game.md`,
  `guidelines/coding-simulation-module.md`, `.the-way/task-cycle/review/SKILL.md`,
  `.the-way/task-cycle/skill/return_step.md`, `.the-way/task-cycle/skill/foundation_step.md`: read whole.
- The tests behind the claims: read in the passages listed under „Reach”, not each file whole.

## Searches not found or unclear

- Unclear: whether the form „{Przedmiot} — {n} z {limit} ciosów” of D-467 is meant as the whole text or as its
  start; read as the whole text, which the example „Tłuk — 14 z 20 ciosów” and the third sentence's separate
  mention of the damage support (finding 1).
- Not found: a test with a line `decision: D-474` at the „Załóż” cases, `decision: D-470` at the won piece,
  `decision: D-471` at the two clubs of different numbers (finding 2).
