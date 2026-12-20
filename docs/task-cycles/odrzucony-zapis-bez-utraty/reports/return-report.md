Status: done with concerns

# Report — the return step (make-change, return step of a planned change)

Worktree `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch
`task/odrzucony-zapis-bez-utraty`, range compared `04a71844..c064d74a`. `.the-way` at the pinned
`fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f` (`git -C .the-way rev-parse HEAD` equal to
`git ls-files --stage -- .the-way`).

## Files changed and commits

One commit: `22c5089b` docs: :memo: name in D-213, D-386, D-399, D-204 and D-206 the tests that now
hold the cycle's sentences in place of their pairs, and qualify the previous save of a refused load in
the rule of trust boundaries by the accepted first save.

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 42 | 38 |
| `guidelines/testing.md` | 3 | 1 |

No product code and no test was changed. No binding sentence was changed.

## Checks

| Command | Exit | What it showed |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (after the edits, and again on the commit) | 0 | `0 errors` |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | `0 error, 0 warn, 136 info` |
| ESLint `max-lines` with `skipBlankLines` and `skipComments` on `src/browser/sim/saved-game.ts` (a throwaway script under `.runs/return/`, run from the root) | 0 | `File has too many lines (1434)` — 800 or more, so row 8 does not apply (see the rows below) |

The full gate (`npm test`) was not run, as the handoff holds it back. No test was written, so no
failing run stands here.

## Return step

- **Foundation compared with code:**
  - D-213: the binding sentences match `src/browser/sim/saved-game.ts` (the loader refuses keys,
    types, ranges, identifiers, references the simulation follows — the item of a gear slot by
    `fitsSlot`, D-456 —, holes, counts against pieces, the agreement of the document's own fields,
    D-403 alone as a rule of the game; the comments at `characterSkills`, `wrap`, `currentActivity`,
    `combatResult` say what is not compared). No longer matching: *Verification* carried a pair whose
    part "a well-formed document whose chest holds more pieces than the chest's capacity … loading as
    it stands" and "the load refusing a well-formed document for a number above a limit …, or cutting
    that number down" is now held by the tests of `tests/sim/saved-game-admitted.test.mjs` and
    `tests/sim/saved-game-pieces.test.mjs` that quote D-213 "The load refuses a document only where it
    is badly formed" (they assert the loaded game equals the document, so nothing cut). Corrected:
    that part moved to the clause `tests:`; the pair keeps the agreement of fields of one document
    (minutes not summing to the minute of the map run) and a new refusal gained with no change of
    D-213, which no `decision:` line of D-213 holds.
  - D-386: sentences match `game.ts` (`resurrectionAt` clamps at 0), `skills.ts` (points clamped),
    `trip.ts`/`character.ts` (`chestRoom`, `backpackRoom`), `gear.ts`, `gathering.ts`, `loot.ts`. No
    longer matching: the pair for "a game state above a limit of the balance data" (point (b) of the
    handoff) is held by `tests/sim/over-limit.test.mjs` (chest and backpacks take no piece more, uses
    leave none), `tests/sim/saved-game-admitted.test.mjs` (uses spent above the data's number, in the
    team and in a settlement, load as they stand; nature energy above its cap), `tests/sim/team.test.mjs`
    and `tests/view/over-limit-lines.test.mjs`. Corrected: moved to `tests:`; the pair keeps only the
    clock and the game states no test plays.
  - D-399: sentences match `src/server/database.ts:806-818`. No longer matching: the pair of the marked
    move is held by `tests/account-storage.test.mjs` (marked move whatever the versions, also over a
    previous save of a higher version; first marked save, unmarked save, marked save refused as
    blocked, outdated or conflicting move nothing) and `tests/http.test.mjs` (marked move through the
    route, unmarked and `false` move nothing). Corrected: moved to `tests:`. *Rationale* "keeps every
    saved game state the load refused" narrowed to "… that the new game replaces", to agree with D-206's
    qualification (a refusal of a newer saved game state moves nothing, D-210).
  - D-204: sentences match `src/server/account-routes.ts` and `src/browser/account-api.ts` (the mark
    sent only where `true`). No longer matching: the pair of the mark is held by
    `tests/account-api.test.mjs` ("saveGame sends the mark … beside the three fields, and nothing for an
    unmarked save"), `tests/http.test.mjs` ("a save whose mark is no boolean is a 400 invalid-request
    that stores and moves nothing, and the three fields alone are accepted"; the marked move). Corrected:
    moved to `tests:`; the pair keeps the HTTPS endpoint alone.
  - D-206: sentences match `src/browser/view/app.ts`, `game-saver.ts`, `state-store.ts`,
    `page-game-acts.ts` and the server. No longer matching: the pair of the refused saved game state kept
    and of the mark is held by `tests/view/refused-load-mark.test.mjs` (each reason, after a conflict,
    the kept state after a sign-in, none after a load that succeeded), `tests/view/game-saver.test.mjs`
    (first save, retries, after a save with no session, after one too large, before a logout, none after
    a stored save) and `tests/account-storage.test.mjs`/`tests/http.test.mjs`. Corrected: moved to
    `tests:`; the pair keeps "reading nothing of the game", which no test holds. *Rationale* gains one
    sentence on why the retries carry the mark (the planner's Choice 2 reason).
  - D-104 (point (a)): *Verification* already reads "a foreign field added" (fixed by M-3 in
    `c064d74a`); matches `account-routes.ts`. Nothing to correct.
  - D-376 and D-459 (point (c)): `src/browser/sim/program-check.ts` `heldConditions` keys a condition
    by `${kind} ${value}` over the whole program before the edit, and `editorReading` reads such a value
    by `storedReading` (finite number; any place of `GEAR_PLACES`). D-376's "where the program before the
    edit holds that number in a condition of the same kind" and D-459's "where the program before the
    edit names that place in a condition „Puste”" say exactly this. Matches; nothing corrected. The
    breadth against the human's "warunek, którego edycja nie ruszyła" stays M-4, for the human at the
    request. D-459's added sentence is held by no `decision:` line (today's data fit every place), so
    its pair stays.
  - Removed refusals (point (d)), searched over the whole log with sentences joined: D-58, D-64, D-120,
    D-140, D-50, D-369 already dropped them (`872fcaaf`, `8762a7c8`). Still stated and still made by the
    code: D-56 (two characters of one number), D-181 (beyond the safe integers), D-214 (marks against the
    maps completed and solved, `saved-game.ts:1404-1413`), D-221 (a death unsettled), D-241 (an earning
    loop's map run ended, a row above the record), D-403, D-441 (a judging), D-442 (a content revision on
    a copy), D-456 (a piece in a slot it does not fit, `saved-game.ts:664`, `:734`), D-469, D-471 (wear at
    the piece's own number, `saved-game.ts:707`), D-490 (an earning loop on a map not completed), D-491
    (nesting too deep). None contradicts the code; nothing corrected.
  - The move "only" at a higher version or a reset (point (d)): D-210 *Rationale*, D-401, D-435, D-399,
    `previous-save-slot` and the glossary term already name the marked save. D-435 *Verification*
    `tests:` names only the move of a save of a higher version — accurate, since the tests of the marked
    move quote D-399 and not D-435. D-400 *Rationale* ("whose existence changes at the first save after a
    raising of the version") is prose of a *Rationale*, left.
  - Invariants: `over-limit-game-state` matches `tests/sim/over-limit.test.mjs`; `previous-save-slot`
    matches the database; `nature-energy-range` (changed in `8762a7c8`) matches `body.ts`, which the
    change did not touch; `save-version` and `previous-save-programs-reader` match
    (`previous-programs.ts:182` still reads through `checkProgram(…, null)`, the editor's check).
  - Part map (point (d)): `src/browser/sim/document-checks.ts` and `src/browser/sim/program-check.ts`
    stand in the *Trust boundary* of `simulation`, and fall under its `src/browser/sim/**`; the
    foundation check claims every tracked file. The parts' descriptions name no file the change moved.
    Nothing to correct.
- **Decisions written or changed:** D-213, D-386, D-399, D-204, D-206 (*Verification*; D-399 and D-206
  also *Rationale*). No binding sentence changed.
- **Invariants written or changed:** none in this step.
- **Environment facts:** none — the change rests on no source outside the product that the foundation
  does not hold.
- **Glossary terms:** none — "refused load", "marked save" and "badly formed" read as a reader of the
  field reads them, and the entries distinguish a save the server refuses from a saved game state the
  load refuses.
- **Part-map changes:** none in this step.
- **Projected entries written whole or in part:** none — the task carries no projected entry.
- **Rows of *Settlements to record* written:**
  - row 1 — D-213, second paragraph, first sentence (written in `872fcaaf`); its *Verification* now
    names the tests that hold it.
  - row 2 — D-386, third paragraph, second sentence, and fourth paragraph (`872fcaaf`).
  - row 3 — invariant `over-limit-game-state` (`872fcaaf`), held by `tests/sim/over-limit.test.mjs`.
  - row 4 — D-399, first sentence and second paragraph, with the accepted risk in *Rationale*;
    invariant `previous-save-slot`; glossary term "previous save" (`872fcaaf`).
  - row 5 — D-206, third paragraph, second sentence (`872fcaaf`, qualified in `c064d74a`).
  - row 6 — `guidelines/coding.md`, rule "Checking a document from outside" (Slice 2, reworded in
    `aaa847dd` and `c064d74a`); a guidelines discipline, no entry.
  - row 7 — D-213, second paragraph, third sentence (`872fcaaf`).
  - row 8 — not written: D-425 unchanged. `src/browser/sim/saved-game.ts` holds 1434 lines of code,
    800 or more, so the plan's row 11 (Slice 9) changes nothing. See the concern below.
  - row 9 — D-213, second paragraph, second sentence (`872fcaaf`), and `guidelines/coding-saved-game.md`,
    rule "Odmowa zamiast wyjątku" (Slice 5).

## Entries written in this step, each with its meaning and mark

1. **D-213** *Verification* (mark `row 1` · `row 7` · `row 9`, as written; the move adds no meaning).
   - EN: The tests now named in D-213 hold that a well-formed document beyond today's rules and data
     loads as exactly the game it holds, nothing cut down; only the agreement of one document's fields
     and a further refusal gained without a change of D-213 stay as examples.
   - PL: Testy wymienione teraz w D-213 trzymają, że dobrze zbudowany dokument spoza dzisiejszych reguł
     i danych wczytuje się dokładnie w grę, którą niesie, bez przycinania; jako przykłady zostają tylko
     zgodność pól jednego dokumentu i nowa odmowa dodana bez zmiany D-213.
2. **D-386** *Verification* (mark `row 2`).
   - EN: The tests now named in D-386 hold that uses spent above the data's number load as they stand
     and leave none, and that states above the limits are borne through play as full or exhausted;
     the pair keeps only the clock and the game states no test plays.
   - PL: Testy wymienione teraz w D-386 trzymają, że użycia zużyte ponad liczbę z danych wczytują się
     bez zmian i nie zostawiają żadnego, a stany ponad limitami przechodzą przez grę jako pełne albo
     wyczerpane; para przykładów zostaje tylko dla zegara i stanów, których żaden test nie gra.
3. **D-399** *Verification* and one clause of *Rationale* (mark `row 4`).
   - EN: The tests now named in D-399 hold the move at an accepted marked save whatever the versions
     and no move at a first marked, an unmarked, a `false`-marked or a refused marked save; the
     *Rationale* keeps only the refused saved game states the new game replaces.
   - PL: Testy wymienione teraz w D-399 trzymają przeniesienie przy przyjętym oznaczonym zapisie bez
     względu na wersje i brak przeniesienia przy pierwszym oznaczonym, nieoznaczonym, oznaczonym
     `false` i odrzuconym oznaczonym zapisie; uzasadnienie mówi już tylko o odrzuconych zapisach, które
     nowa gra zastępuje.
4. **D-204** *Verification* (mark `the cycle's`, as written).
   - EN: The tests now named in D-204 hold the mark sent in the body only where true, the three fields
     alone taken as unmarked, and a mark that is no boolean refused with nothing stored or moved; the
     pair keeps the HTTPS endpoint alone.
   - PL: Testy wymienione teraz w D-204 trzymają znacznik wysyłany w treści tylko jako `true`, same trzy
     pola przyjmowane jako zapis nieoznaczony i znacznik niebędący wartością logiczną odrzucany bez
     zapisu i przeniesienia; para przykładów zostaje tylko dla adresu HTTPS.
5. **D-206** *Verification* and one sentence of *Rationale* (mark `the cycle's`, as written).
   - EN: The tests now named in D-206 hold the mark on the first save after every kind of refused load,
     after a conflict and of the kept state, carried by its retries until a save is stored and by no
     save after; the pair keeps only that the server reads nothing of the game, and the *Rationale* says
     why the retries carry the mark.
   - PL: Testy wymienione teraz w D-206 trzymają znacznik na pierwszym zapisie po każdym rodzaju odmowy
     wczytania, po konflikcie i ze stanu trzymanego w pamięci strony, niesiony przez jego ponowienia, aż
     jeden zapis zostanie przyjęty, i przez żaden zapis później; para przykładów zostaje tylko dla tego,
     że serwer niczego z gry nie czyta, a uzasadnienie mówi, czemu ponowienia niosą znacznik.
   - Sentence added to *Rationale*, word for word: "The mark stays on every save until one is stored,
     since a first request that fails and goes again unmarked would replace the refused saved game state
     with no copy."
6. **`guidelines/testing.md`, rule "Trust boundaries"** (a guideline sentence, no entry; a place that
   stated what `c064d74a` narrowed in D-206).
   - EN: The rule says the server keeps the refused saved game state as the previous save once it
     accepts the first save after the refusal, and that where it refuses that save as of a lower version
     the refused one stays current.
   - PL: Reguła mówi, że serwer trzyma odrzucony zapis jako poprzedni, gdy przyjmie pierwszy zapis po
     odmowie, a gdy odrzuci ten zapis jako starszej wersji niż przechowywany, odrzucony zapis zostaje
     bieżącym.

### Pairs of examples kept, word for word (no test holds them)

- D-213 — complies: "saved-game guidelines identify the first implementation as exemplar and draw the
  kind's boundary with simulation modules as the content-data guidelines draw theirs; a document whose
  minutes of the actions of a map run do not sum to the minute of that map run refused as of a shape the
  game does not admit"; violates: "the load of a saved game state written in the browser view; a second
  exemplar for the kind; a new refusal of a well-formed game state that the load gains with no change of
  this decision".
- D-386 — the pair as it stood at the base (clock, game states no test plays).
- D-399 — the pair as it stood at the base (load reads `GET` alone; server copies text, parses nothing).
- D-204 — the pair as it stood at the base (HTTPS endpoint).
- D-206 — new, of the cycle: complies "the server telling the first save after a refused load by
  `afterRefusedLoad` alone, the game passing through as the text it stores"; violates "the server telling
  the first save after a refused load by reading the game".
- D-459 — unchanged (`3c1e57ef`): no test holds its added sentence.

## Concerns

- **Row 8 (D-425).** The handoff's point (f) says row 8 is not written, and I followed it. The
  foundation step writes "each row of *Settlements to record* whole … one no code makes true included";
  the row reads as a standing rule ("Wyjątek D-425 dla `src/browser/sim/saved-game.ts` znika, gdy plik ma
  mniej niż 800 linii kodu"), while the plan reads it as an instruction to this cycle (question 5: "cykl
  zdejmuje wyjątek"). If it stays out, the next change that brings the file under 800 lines has nothing
  in D-425 telling it to drop the exception, and the human's accepted row is not in the foundation.
  Writing it costs one sentence in D-425 ("The exception of `src/browser/sim/saved-game.ts` stands only
  while that file holds 800 lines of code or more"), true today, quoted by no test. My recommendation:
  write it; the orchestrator decides.
- The retries that carry the mark (planner's Choice 2) now stand in D-206's *Verification* (`tests:`)
  and *Rationale*, not in a binding sentence: "the first save after every refused load" reads as the
  first save stored. A binding sentence would need a `decision:` line in `tests/view/game-saver.test.mjs`
  to be held, a test edit this step does not make. Named so the orchestrator can choose otherwise.

## Own-work check

- Requirement most likely unmet: that each part I moved from a pair into `tests:` is really held by a
  test with a `decision:` line of that decision. Check: listed every `decision:` line of D-213, D-386,
  D-399, D-206, D-204, D-376 and D-459 with the title of its test (`git grep` and a script printing the
  nearest `test(` line), and read `assertAdmitted` (`tests/sim/saved-game-admitted.test.mjs:109-121`,
  deep equality with the document, so "nothing cut down" holds), `tests/sim/over-limit.test.mjs:440-564`,
  `tests/http.test.mjs:4835-4877` and `tests/account-api.test.mjs:965-990`. It showed every moved part
  held, except D-213's agreement of fields (held only through D-369's and the crafted test's quotes) and
  D-206's "reading nothing of the game" — both left as pairs.
- Second: that no `decision:` quote broke. Check: the foundation check, 0 errors; no binding sentence
  was edited.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md`, `template.md` — to edit
  *Verification* by the template's rules. `.the-way/task-cycle/record_template.md`, section "Return step"
  — for the items of this report. `.the-way/foundations/decisions.md` WAY-95 — whether a new word takes a
  glossary entry.
- Decisions read in the passages a sentence search found (all of `foundations/decisions.md`, sentences
  joined): D-04, D-56, D-58, D-96, D-97, D-104, D-112, D-181, D-200, D-204, D-206, D-209, D-210, D-213,
  D-214, D-221, D-241, D-386, D-399, D-400, D-401, D-402, D-403, D-410, D-435, D-441, D-442, D-456, D-459,
  D-469, D-471, D-490, D-491, D-369, D-376. Reason: point (d) asks for every entry naming the removed
  refusals or the moves.
- `guidelines/coding-saved-game.md`, `guidelines/coding.md:328-348`, `guidelines/testing.md:155-200` —
  places that state the rules of the load and of the shared checks.
- Code: `src/browser/sim/saved-game.ts` (comments and checks by search), `src/browser/sim/program-check.ts:130-215`,
  `src/server/database.ts:806-818`, `src/browser/sim/previous-programs.ts` imports, the diff of
  `src/browser/sim/` over the range.
- Reports: `foundation-report.md`, `executor-whole-fix-report.md`, `executor-5-report.md:250-310`,
  `executor-10-report.md:145-170`, `review-whole-report.md:70-115`, `plan.md` (foundation entries,
  Slice 9, Choices).

## Working copies

`.runs/return/` held the search
scripts (`titles.py`, `sent.py`, `loc.mjs`) and their outputs; a copy of `loc.mjs` stood a moment at the
worktree root as `.loc-tmp.mjs` to resolve `eslint` and was deleted at once. Both removed; `git status`
clean after the commit.

## Other places that state what changed

- Searched (Git Bash, `git ls-files -z -- ':!.the-way' … | xargs -0 rg -n -U -i`): "higher\s+version |
  wyższ\w*\s+wersj | podbici\w*\s+wersj | raising\s+of\s+the\s+version"; "previous\s+save |
  poprzedni\w*\s+zapis | refused\s+save | odrzucon\w*\s+zapis | uszkodzon | wobec\s+danych |
  dzisiejsz\w*\s+(reguł|dan) | today.s\s+(rules|data)"; "refus\w*\s+(save|load|document) |
  afterRefusedLoad | odm\w*\s+wczyt"; and over the decision log, invariants and glossary the joined
  sentences with "load … refus", "load … admit", the limits of the data, "previous save", "higher version",
  "reset" and "program check … load".
- Changed: `guidelines/testing.md:181-183` (the refused saved game state kept "once the first save is
  accepted"; it stated D-206's broader reading); D-399 *Rationale* (same narrowing); the five
  *Verification* fields above.
- Checked and left, still true: `src/server/database.ts:811-813`, `src/browser/view/app.ts:239-240`
  (conditional on the save that replaces), `src/browser/sim/saved-game.ts:1808-1817`,
  `guidelines/coding-saved-game.md` (rules "Odmowa zamiast wyjątku", "Wersja podnoszona razem z
  kształtem"), `guidelines/coding.md:328-348`, `.claude/skills/loop2-play/SKILL.md:458` and its copy in
  `.agents/skills/` ("A document the game refuses to load shows „Zapis był uszkodzony…” and a game that
  starts anew" — still true; it does not say that the injected document now goes to the previous save,
  which an agent playing with injected documents may want to know; outside the foundation, not changed),
  `.claude/skills/loop2-deploy/SKILL.md` (previous saves, privilege — nothing on the moves).
- Repeated code: none — this step took over no code.

## Unread material

- `.the-way/elements/common/way_of_working.md`: not read; the decisions skill names it for its steps,
  and I edited only *Verification* and *Rationale* of existing entries by `template.md`.
- `.the-way/elements/invariants/skill/`, `glossary/skill/`, `part-map/skill/`: not read; no entry of
  those elements was written.
- `foundations/decisions.md`: read whole only D-213, D-204, D-206, D-386, D-399; the others in the
  passages found.
- The executor and review reports other than those named above: not read.
- `src/browser/sim/saved-game.ts`: read by search and in the passages at lines 415-430, 645-740, 790-805,
  850-862, 995-1005, 1448-1467, 1808-1818.

## Searches not found or unclear

- Unclear: whether row 8 of *Settlements to record* is a standing rule for D-425 or an instruction to
  this cycle alone; followed the handoff (not written) and named it under Concerns.
- Unclear: whether a choice already held by tests through another sentence's `decision:` line (the
  retries that carry the mark, D-206) needs a binding sentence of its own; left in *Verification* and
  *Rationale*.
