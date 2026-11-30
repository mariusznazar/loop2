done

# Return step — task `przedmioty-jako-egzemplarze`

Worktree `the task's worktree root`, branch `task/przedmioty-jako-egzemplarze`, head at the start `2a125608`.

## Commits

- `7d4046a3` `test: :white_check_mark:` — three comment lines `decision:` added, in `tests/sim/pieces-run.test.mjs`, `tests/sim/pieces-transfer.test.mjs` and `tests/sim/piece-wear.test.mjs` (see "Reach beyond the handoff"). No line of code changed.
- `9fa4002b` `docs: :memo:` — `foundations/decisions.md` (the *Verification* field of 21 decisions), `guidelines/coding-saved-game.md` (one sentence), `guidelines/coding-simulation-module.md` (one table row).

## Checks (command, exit code)

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors` (run after the edits of the decisions, again after the test lines, and on the committed state).
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, `0 error, 0 warn, 119 info`.
- `npm test -- tests/sim/pieces-run.test.mjs` — exit 0 (11 pass). `npm test -- tests/sim/pieces-transfer.test.mjs` — exit 0 (9 pass). `npm test -- tests/sim/piece-wear.test.mjs` — exit 0 (8 pass). These are the three files I changed; only comment lines changed in them. No binding sentence of any decision changed, so no other test quotation went stale (the foundation check, which compares each line `decision:` with the binding sentences, passes).
- `npx prettier --check` on the six changed files: `foundations/decisions.md` and `guidelines/coding-saved-game.md` are reported, and are reported the same on the base without my change (stash run); the other four pass. Not part of this step's checks; named so that the orchestrator is not surprised.
- `npm test -- tests/invariants/test_simulation_isolation.py` — exit 0; `npm test -- tests/invariants/test_simulation_inputs.py` — exit 0 (run for the row of `pieces.ts`).
- No full gate run (the handoff forbids it); the full suite is the cycle's.

## Own-work check

The requirement my work most likely misses: "a pair of examples stays only for a part no test holds", and every sentence a `tests:` clause names is true of the tests as they stand. Check: for each of the 21 decisions I read the lines `decision:` that cite it (script `.runs/return-step/cites.py`, output `cites.txt`, and `titles.py` for the case each line stands in) and the case behind each claim I wrote, then compared each pair's `complies:` and `violates:` bullet with a case. A bullet no case holds stayed in the pair. Result: 11 pairs removed whole (D-22, D-145, D-179, D-451, D-457, D-461 and D-470 to D-474), 10 pairs cut to the parts no test holds (D-23, D-144, D-311, D-379, D-380, D-458, D-467, D-469, D-475, D-476; list below), none of the pair parts left over a test that holds it. The foundation check passing proves the quotations, not the claims; the claims are checked by reading, not by a script, and that is the weak point of this check.

## 1. *Verification* clauses and pairs of examples

### What I found false or stale, and corrected

- **D-145**: "each strike losing one blow of the kind of weapon it strikes with" and "the main hand empty and the count of its kind at 0" were false for the club (it wears at its piece and the count is the stick's alone); "the next strike ... wearing on from that kind's count", "leaving both counts" and "one kind alone worn" likewise. Rewritten to the stick's count and the club's piece. The pair ("which no test holds yet") is removed: `piece-wear` and `pieces-transfer` and `weapon-wear` hold every bullet (two clubs breaking at their own blows, wear kept through hand, backpack and chest, repair giving blows to the piece in the hand alone, a death that takes the clubs carried and leaves the chest's clubs worn).
- **D-467**: "a club worn by 6 blows reading „Tłuk — 14 z 20 ciosów”" is false (the line gives „Tłuk — 14 z 20 ciosów, 12 obrażeń”), and "the count following the limit the character's bought ranks give" is false for the club. Rewritten with the words as they stand and the limit of a club being its piece's own; the stick's words read against the limit its data give. The pair keeps only the width of the line of the gear at 360 px (no test holds it; it is a check in the browser).
- **D-451**: "which binds only once items are kept piece by piece and which no test can hold before they are" was stale. The second sentence is now held: I added `decision: D-451 "An action that uses a piece of a kind kept piece by piece uses the piece the gear holds."` to two cases (the strike with two clubs of different numbers, and the repair of the piece in the hand); *Verification* is `tests:` only. Binding sentences, *Rationale* and *Rejected* untouched.
- **D-144**: "„Uderz — Tłuk” dealing 12" now reads "with a club piece of the kind's numbers"; the damage of the piece in the hand moved from the pair to `tests:`.
- **D-380**: the `complies`/`violates` of `„Napraw — Tłuk”` reading the wear of the club in the hand moved to `tests:` (`piece-wear`: hand club 3, backpack club 12, count 15, reads 3).
- **D-379**: the blows „Mocne wiązanie” adds at the making moved from the pair to `tests:`; the pair keeps the gain of „Wprawne oko”, the other prices and the numbers standing in the data.
- **D-22**: the pair for the draw of a piece's numbers removed; `tests:` names the sixth generator, two draws from one state, the two steps whatever the maker, no other generator moved, and two map runs of one seed.
- **D-23**: the pair for the piece taken first removed; I added `decision: D-23 "Where the simulation picks among pieces of one kind, it takes the one that came first to the backpack or to the chest (D-474)."` to the strike-at-an-empty-hand case and the send case. The pair keeps the other parts (a condition written as an expression, a way of the player to act by hand, the fuel a campfire takes).
- **D-179, D-457, D-461**: pair removed, parts moved to `tests:` (the take and bring of pieces at a send, a restart, a loop's map run, a judging and a completion; the strike taking the first club though the other has more damage; the cells of the pick in order of arrival, the touch on the second cell, the club of the hand going into the chest last, the numbers above the pick).
- **D-458**: the order of the pieces moved to `tests:`; the pair keeps "one action for every slot", which no test holds (its pair was there before this change).
- **D-311**: the damage beside the wear and the backpack line „tłuk 2” moved to `tests:` (`hand-piece-words`); the pair keeps the width of the line of the gear at 360 px.
- **D-469 to D-476**: the eight temporary pairs. Removed whole: D-470, D-471, D-472, D-473, D-474 (the first four by the cases of `pieces`, `pieces-run`, `piece-wear`, `data`, `saved-game-pieces`; D-473 also holds its second sentence through the line `decision: D-473 "A branch of combat acts at the blow, from the character that strikes (D-144)."` I added to the strike case that buys „Mocniejszy cios”). Cut to the part no test holds: D-469 (a second club described as another kind), D-475 (the end-of-run window and the trip lists count by kind: no test builds two clubs there), D-476 (the game has no way of winning a piece, and no mechanism of its own for a won one).
- The `tests:` clauses of D-145, D-379 and D-467 are corrected as above (the stick's count and the club's piece; „Mocne wiązanie” at the making; the words and the limit of the club).

### Pairs still standing in this change's decisions (each for a part no test holds)

D-23 (outside the pieces), D-144 (a creature's dodge and the end of an encounter, which are not this change's), D-311 and D-467 (the line of the gear at 360 px), D-379 (not this change's parts), D-380 (not this change's parts), D-458 (one action for every slot), D-469, D-475, D-476 as above.

## 2. Glossary

Found: the word „piece” has two meanings in the code and the foundation, as finding 7 of `reports/review-whole-addendum.md` says: one unit of any item (D-64 „the pieces of all items together”, `Chest.pieces`), and one piece of a kind kept piece by piece (D-469, `Piece`, `Team.chestPieces`). The two meanings are real: D-64 is true in the first and false in the second.

Decision: **no glossary entry, no change, no question.** `elements/glossary/template.md`, "Which words take an entry": a word takes an entry when it means in the product something other than a reader who knows the product's field takes it to mean, and "a word whose every meaning is one such a reader gives takes none, however many meanings it has". Both meanings are ones a reader of a game would give „piece” ("12 pieces of wood", "a piece of equipment"), and the second is always qualified in the foundation by „of a kind kept piece by piece” or „numbers of its own” (D-469 to D-476, D-451), while `foundations/glossary.md` has no use of the word. The rule that a word with two meanings is renamed binds only where one of the two is a meaning a field reader would not give; none is. The finding is a question of names in the code (`Chest.pieces` beside `Team.chestPieces`), not of the foundation's vocabulary, and a rename is no entry; the review's findings are no foundation entries (return step). I did not rename code.

## 3. `guidelines/coding-simulation-module.md`

`src/browser/sim/pieces.ts` was missing. Added the row `| src/browser/sim/pieces.ts | copy | — |` between `map-card.ts` and `previous-programs.ts`, as earlier changes did for the files they added (commits `6de72dbb`, `760def64`). `copy` because the file breaks no rule of the guidelines (`npm test -- tests/invariants/test_simulation_isolation.py` exit 0, 5 tests, and `npm test -- tests/invariants/test_simulation_inputs.py` exit 0, 2 tests, which I ran for this). Observation, not changed: the table also lacks `gear.ts`, `wear.ts`, `judging.ts` and `judging-record.ts`, which earlier tasks added; the template says a file added after an audit takes no row until the guidelines are refreshed, so adding them is the guidelines' own refresh, not this change's.

## 4. Part map

Compared `foundations/part_map.md` entries `simulation`, `browser-view`, `balance-tools`, `agent-workflow` and `product-foundation` with the files the change added (`src/browser/sim/pieces.ts`; `tests/sim/pieces*.test.mjs`, `piece-wear`, `gear-pieces`, `saved-game-pieces`; `tests/view/hand-piece-words`, `chest-pieces`, `character-gear-pieces`; `tests/balance/pieces.test.mjs`). Each stands under a glob of its part (`src/browser/sim/**`, `tests/sim/**`, `tests/view/**`, `tests/balance/**`), and no part's responsibility sentence needs a word for pieces (they say „game state”, „the game's data”, „screens”, „the balance of the game”). `pieces.ts` is no trust boundary: the document is read in `saved-game.ts`, already listed. **Part-map changes: none.** The foundation check, which tests that every tracked file has a part, passes.

## 5. Where each row and projected entry went

| Row / entry | Went to |
|---|---|
| Row 1 (club kept piece by piece, the rest counted, later kinds by a mark) | data: the `keeping` mark of each row of `src/browser/sim/data/items.ts`; held by D-469's tests (`pieces.test`); no entry |
| Row 2 | D-471 |
| Row 3 (with question 8) | D-472 |
| Row 4 | D-473 (and the sentence of D-379) |
| Row 5 | D-474 (and the sentences of D-23, D-179, D-457, D-458) |
| Row 6 | the second paragraph of D-461 |
| Row 7 | D-475 |
| Row 8 | the sentence of D-311, and the sentence of D-467 for the words and the 360 px line (as the foundation step wrote it) |
| Row 9 | D-476 |
| Projected „Which items are single pieces with numbers of their own?” | D-469 |
| Projected „Where do the numbers of an item's piece come from?” | D-470 |

## 6. A choice that binds after the merge (WAY-36)

By the five questions of the decisions template, "Where it goes", in order:

1. **The chest's pieces stand on the team beside the chest (`Team.chestPieces`)** — a place in the state, no rule of work: question 3, the product's code (`src/browser/sim/types.ts`, where a comment gives its reason) with the saved-game tests that hold it (`saved-game-pieces`). **No entry.**
2. **Club draw starts at damage width 4 / bonus 1, blows width 6 / bonus 2** — data (`src/browser/sim/data/items.ts`), shown in the request, held by `data.test`; the task excludes an entry. **No entry.**
3. **A number is a whole number drawn evenly from `centre + (level − 1) × bonus ± width/2`, binding added after the draw** — question 3: code (`drawPiece` in `src/browser/sim/pieces.ts`, whose comment gives it) with the tests that hold it (`pieces.test`, `data.test`); D-472 and D-473 already hold the parts a decision can (centre, width, bonus, the branch acting at the making). **No entry.**
4. **The load checks a piece by the ranges of the types, not by the draw's interval** — question 2, a rule only for how to write code: written in `guidelines/coding-saved-game.md` (one sentence, with D-472 and D-386), where the other checks of the load stand. **No entry.**
5. **The order of the chest list: the data's order of kinds, and within a kind the order of arrival** — question 2, a rule of the look of the view: it stands in the styleguide's new section „Skrzynka” of Siedziba (written by the change), and the order of arrival in D-474. **No entry.**

None of the five is a row of the questions table of the record.

## Record lines (for the orchestrator to copy)

- *Foundation compared with code*: the 21 decisions D-22, D-23, D-144, D-145, D-179, D-311, D-379, D-380, D-451, D-457, D-458, D-461, D-467 and D-469 to D-476, by the lines `decision:` of the tests and the cases behind them; the part map of the five parts; the glossary for „piece”; the simulation coding guidelines; the saved-game coding guidelines. Searched by the names `piece`, `pieces`, `keeping`, `piece-by-piece`, `chestPieces`, `gearPieces`, `backpackPieces`, `pieceRandom`, `drawPiece`, `pieceOfKind`, `putOn`.
- *Decisions written or changed*: the *Verification* field of D-22, D-23, D-144, D-145, D-179, D-311, D-379, D-380, D-451, D-457, D-458, D-461, D-467, D-469, D-470, D-471, D-472, D-473, D-474, D-475 and D-476; no binding sentence, *Relations*, *Rationale* or *Rejected* changed (so nothing here is for the human to accept beyond the *Verification* text).
- *Invariants written or changed*: none.
- *Environment facts*: none.
- *Glossary terms*: none (reason above).
- *Part-map changes*: none.
- *Projected entries written whole or in part*: none by this step; D-469 and D-470 were written whole by the foundation step.
- *Rows of Settlements to record written*: none by this step; rows 2 to 9 stand in D-471 to D-476, D-461 and D-311 (and D-467), row 1 in the data (table above).
- Added by this step beyond the entries: three comment lines `decision:` in tests; one sentence in `guidelines/coding-saved-game.md`; one row in `guidelines/coding-simulation-module.md`.

## Reach beyond the handoff

- **Edits of tests** (comment lines only, commit `7d4046a3`): `tests/sim/pieces-run.test.mjs` (D-23), `tests/sim/pieces-transfer.test.mjs` (D-23), `tests/sim/piece-wear.test.mjs` (D-451 twice, D-473). Why: the handoff asks to remove from a pair what a test holds and name that test; a test holds a sentence only by its line `decision:` (decision template, "Verification"), and these cases hold D-23's second paragraph, D-451's second sentence and D-473's second sentence by what they assert, with no line. The alternative, leaving the pair, was against "leave a pair only for a part no test holds".
- `guidelines/coding-saved-game.md`: one Polish sentence (choice 4 of section 6).
- Read beyond the named files: `.the-way/elements/glossary/{skill/SKILL,skill/read,skill/decide_entry,skill/write,template}.md`, `.the-way/elements/decisions/{template,skill/SKILL,skill/read,skill/decide_entry,skill/projected}.md`, `.the-way/elements/common/way_of_working.md` (lines 1-120), `.the-way/product-guidelines/coding/{template,kinds}.md` (the table's rules), `guidelines/styleguide-browser-view.md` (only the diff of the range), `foundations/part_map.md` (whole), `src/browser/sim/pieces.ts` (lines 1-150), `src/browser/sim/saved-game.ts` (lines 686-720), `src/browser/sim/types.ts` (the chest's pieces), and the tests behind the claims: `tests/sim/{pieces,pieces-run,piece-wear,pieces-transfer,gear-pieces,weapon-wear,saved-game-pieces,combat,skills,random}.test.mjs` and `tests/view/{hand-piece-words,character-gear}.test.mjs` (the cases the lines cite). The personal rules files `scripts.md`, `knowledge_artifacts.md` and `git.md` were read before the scripts and the commits.

## Observations the orchestrator may want (no change made)

- **D-467 and the screen Postać.** The line under the tiles, the header of the pick and the name of the tile give the club's damage too (`character-gear.test.mjs`, „Tłuk — 14 z 20 ciosów, 12 obrażeń”), because they share `pieceWords` with the line of the gear of a map run. D-467's binding sentences give the damage only for the line of the gear of a map run; D-461 says „the numbers of that piece” stand above the pick, which covers the header and not the line under the tiles in so many words. Nothing in the text is false, so I changed nothing; adding „and on the screen Postać” to D-467's last sentence would change a binding sentence of a decision the cycle marked `the cycle's`, which the human accepts at the merge.
- The review's finding 6 (two cases of `pieces-run.test.mjs` take the expected piece from `drawPiece`) is not this step's; the last fix commit `887fe187` already changes those cases.
- `.runs/return-step/` holds my scripts (`cites.py`, `titles.py`, `blocks.py`, `edit467.py`, `editnew.py`) and the outputs of the checks; no worktree, clone, screenshot or other copy was made, so none to remove. Remainder: none.

## Unread material

- `.the-way/elements/common/rules.md`, `.the-way/elements/decisions/examples.md` and `.the-way/elements/glossary/examples.md`: not read (the changes keep the form of entries that already stand in the log; the foundation check passes on the form).
- `.the-way/elements/common/way_of_working.md`: read lines 1-120 only.
- `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-whole-addendum.md`: read lines 1-80 (the handoff names lines 36-40).
- `foundations/glossary.md`: not read whole; searched for the word „piece” and found no use (count 0).
- Of the tests behind the claims, I read the cases the lines `decision:` cite and the helpers they need, not each file whole.

## Searches not found or unclear

- None not found. Unclear: whether „copy” is the right status for `pieces.ts` in the table of the simulation guidelines (the status is a judgment of the audit; I gave `copy` on the ground that no rule of the guidelines is broken, which the orchestrator's review can overrule).
