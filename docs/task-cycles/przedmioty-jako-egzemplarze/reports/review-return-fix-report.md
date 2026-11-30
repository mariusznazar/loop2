PASS a132f1bfc9b9ef56d4e1a165fe32ebb9922ac878

# Review of the fix of the return step's review — task `przedmioty-jako-egzemplarze`

Range `9fa4002bdaa4fd9e73ceaa9a20004a6ac1a77d43..a132f1bfc9b9ef56d4e1a165fe32ebb9922ac878`, one commit, `a132f1bf`
(`foundations/decisions.md`, one line: D-467's binding paragraph). `git rev-parse HEAD` = `a132f1bf…`, as the
dispatch gives. Read: `.the-way/task-cycle/review/fix.md`, `reports/fix-return-findings.md`,
`reports/fix-return-handoff.md`, `reports/fix-return-report.md`.

Counts: blocking 0; Minor 2 (both new in the fix diff, neither blocks); out of scope 0.

## The finding of the findings file

1. **D-467's binding sentences gave the club's words on the screen Postać without the damage — fixed.**
   - The third sentence now reads (`foundations/decisions.md:13171`): „Where the weapon is kept piece by piece,
     the blows left and the limit read are those of the piece in the main hand, its own wear and its own limit
     (D-471), and the words of that piece give its damage beside its wear, as one number, „{Przedmiot} — {n} z
     {limit} ciosów, {d} obrażeń”, such as „Tłuk — 16 z 22 ciosów, 14 obrażeń”, wherever they stand: in the line
     of the gear of a map run, which fits a page area 360 px wide, and on the screen Postać, in the line right
     under the tiles, in the header of the pick and in the name of the tile.”
   - It says what the code and its tests show at each place it names: the line under the tiles, the pick's header
     and the tile's `aria-label` (`tests/view/character-gear.test.mjs:261-308`, „Tłuk — 14 z 20 ciosów, 12
     obrażeń”), the pick's header with the held piece's numbers (`tests/view/character-gear-pieces.test.mjs:180-208`),
     the line of the gear of a map run and the example's numbers (`tests/view/hand-piece-words.test.mjs:50-78`,
     „Tłuk — 16 z 22 ciosów, 14 obrażeń”), and what the styleguide gives
     (`guidelines/styleguide-browser-view.md:1247-1249`, `:1262-1266`).
   - *Verification* and the pair agree with it: the clause `tests:` (`decisions.md:13176`) names the Postać words
     with the damage at the same three places and the map run's line with it; the pair keeps only the width at
     360 px, which the new sentence keeps as „which fits a page area 360 px wide”.
   - The other sentences stand word for word: `git diff --word-diff 9fa4002b..HEAD` changes only words after
     „(D-471), and the” in the third sentence; sentences 1 and 2, the fields, *Rationale* and *Rejected* are
     unchanged.
   - The word limit holds: the paragraph has 221 words (`wc -w` of line 13171), under the 300 of one paragraph
     and the 600 of the entry; the foundation check, which counts both, reports 0 errors. Every line
     `decision: D-467` of the tests quotes sentence 1, sentence 2 or the unchanged start of sentence 3 („Where the
     weapon is kept piece by piece, the blows left and the limit read are those of the piece in the main hand”),
     and the check finds each in the binding sentences.
   - Beyond what the task carries, and the mark `the cycle's`: the meaning added for the screen Postać lies within
     what the accepted task carries, so WAY-30's question to the human does not arise and the mark `the cycle's`
     with acceptance at the merge (WAY-114) covers it. The task gives, for the screen Postać, „nad wyborem
     zajętego miejsca stoją liczby egzemplarza, który miejsce trzyma” (*To do* 7, Pytanie 7, row 6 of
     *Settlements to record*, written into D-461's second paragraph), and a piece's numbers are its damage and
     its blows (Pytanie 2, D-471). The pick's header is that place; the line under the tiles stands right above
     the pick („tuż pod kafelkami, nad wyborem”, styleguide `:1257-1258`); and the tile's name carries the words
     of that line by D-467's second sentence, unchanged since task 9. What is the cycle's own is that the line
     keeps the numbers while the pick is closed and that the tile's name repeats them; the request should name
     that under D-467's mark so the human sees it at the merge. The line of the gear of a map run is row 8.

## New findings in the fix diff

### Minor

2. **The new form writes the noun of the damage as fixed, „{d} obrażeń”, while the words decline it by the
   number.**
   - Place: `foundations/decisions.md:13171`, „„{Przedmiot} — {n} z {limit} ciosów, {d} obrażeń””.
   - The code gives „1 obrażenie”, „3 obrażenia”, „22 obrażenia” (`tests/view/hand-piece-words.test.mjs:80-88`,
     „the damage takes the noun its count asks for”), and the styleguide says so („z rzeczownikiem odmienionym
     przez tę liczbę”, `:1265`).
   - Why Minor: for the club's damage the game's data can draw today (around 12, ± 2, up to 3 bonuses above it)
     every number takes „obrażeń”, so no sentence is false for the game as it stands; a later kind kept piece by
     piece with a damage of 2 to 4 would read differently from the form taken literally. A word „{d}
     {obrażenie/obrażenia/obrażeń}” or a clause that the noun follows the number closes it.

3. **The first sentence keeps a club as the example of the form without damage, which no club reads any more.**
   - Place: `foundations/decisions.md:13171`, „in the form „{Przedmiot} — {n} z {limit} ciosów”, such as „Tłuk —
     14 z 20 ciosów””.
   - The third sentence now overrides it for every piece, so the entry as a whole is true; a reader who stops at
     the first sentence takes „Tłuk — 14 z 20 ciosów” as words the game shows. The handoff of the fix asked to
     keep sentences that still hold word for word, and this one holds read with the third. An example of the
     stick, „Patyk — 5 z 8 ciosów” (`tests/view/character-gear.test.mjs:345-349`), would leave no doubt.

## Declined to judge

none

## Checks run

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors`.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, `0 error, 0 warn, 119 info`.
- `sed -n 13171p foundations/decisions.md | wc -w` — 221 words.
- `git diff 9fa4002b..HEAD --word-diff=plain -- foundations/decisions.md` — the changed words lie in the third
  sentence alone.
- `grep -rn 'decision: D-467' tests` — five distinct quotations, none of the rewritten words.
- Manual: the new sentence read against the assertions named under finding 1.
- Not run: the full gate (the dispatch forbids it) and the view tests: the fix changes no file a test reads, and
  the only bond of the tests to the changed line, their quotations, the foundation check checks; the fixer reports
  the six view files that cite D-467 passing on this head.

## Reach beyond the dispatch

- `.the-way/foundations/decisions.md` WAY-30 (lines 1287-1304) and `.the-way/elements/common/way_of_working.md:191-197`:
  to judge whether the change needs the human's question before the merge.
- `tests/view/character-gear-pieces.test.mjs:176-208` and `tests/view/hand-piece-words.test.mjs:80-88`: the pick's
  header and the declension of the noun.
- The task document's *To do* 7, Pytanie 2 and Pytanie 7 and row 6, read in this review's first part.

## Working copies

`.runs/review-return-fix/` held the outputs of the checks and
a passage of a test cut out for reading; removed. No worktree, clone or screenshot. Remainder: none.

## Unread material

- `.the-way/elements/decisions/skill/SKILL.md`: not read for this review (the fix's form is judged against the
  template, read whole in the first part).
- `tests/view/gear-lines.test.mjs` and `tests/view/world-area.test.mjs`: not reopened; their D-467 quotations are
  listed by the search above.

## Searches not found or unclear

- Unclear: whether „liczby egzemplarza” standing „nad wyborem” on the screen Postać (the task) reaches the line
  under the tiles while the pick is closed; judged to reach it, the line standing right above the pick, with the
  remainder left for the human at the merge under the mark `the cycle's` (finding 1).
