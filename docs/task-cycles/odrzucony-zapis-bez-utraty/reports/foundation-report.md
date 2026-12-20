Status: done with concerns

# Report — the plan's *Foundation entries*, rows 1 to 10 (make-change, foundation step)

Worktree: `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch
`task/odrzucony-zapis-bez-utraty`, base `04a71844881938e9d3d9ec9225d0668b1b4f8c17`; `.the-way` at the
pinned commit `fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f` (`git -C .the-way rev-parse HEAD` equal to
`git ls-files --stage -- .the-way`).

## Files changed and commits

One commit: `872fcaaf` docs: :memo: record that the load refuses only a badly formed save and that a
save after a refused load keeps the refused one as the previous save.

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 120 | 48 |
| `foundations/invariants.md` | 11 | 1 |
| `foundations/glossary.md` | 1 | 1 |

No product code and no test was changed. Rows 11 and 12 were not touched; D-425 is unchanged.

## Checks

| Command | Exit | What it showed |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` on the base, before any edit | 0 | `0 errors` |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` after the entries (also run on the commit) | 1 | 6 errors, all quotes Choice 9 gives to later slices: `tests/account-storage.test.mjs:1569`, `:1686`, `:1774` and `tests/http.test.mjs:4619` (D-399, Slices 14 and 15); `tests/sim/team.test.mjs:784`, `:833` (D-386, the sentence on a lowered number of uses, Slice 7). One listed line, no error: `previous-save-slot` reworded while no file citing it changed (`tests/account-storage.test.mjs`, `tests/http.test.mjs`, `tests/transport.test.mjs`) — the request names it with its new sentence. No error of the limits of binding sentences, of fields or of references. |
| `python -B .the-way/elements/common/foundation_check.py` (without the switch) after the entries | 1 | the same 6 errors and one more: `foundations/invariants.md:1512` `over-limit-game-state` reads `test` and no test cites it — expected until Slice 10 writes `tests/sim/over-limit.test.mjs` with `invariant: over-limit-game-state` (WAY-321). |

The check takes about 3 seconds. The full gate (`npm test`) was not run, as the handoff says. No test
was written by this step, so no failing run of a test written first stands here.

## Own-work check

- Requirement most likely unmet: Choice 9 — every sentence a test quotes that stays true stays word
  for word, and the only quotes broken are those of D-399 and of the D-386 sentence on a lowered
  number of uses. Check: the foundation check above, which compares every `decision:` line with the
  binding sentences. It showed exactly the six quotes Choice 9 lists and no other; the first sentences
  of D-206, D-204, D-213 and D-386 and every D-369 quote still stand.
- Second requirement: rows 1 and 4, through rows 9 and 10, leave no entry stating a refusal of the
  load that row 1 drops, or that only a save of a higher version or a reset moves a saved game state
  into the previous save. Check: the searches named under **Other places that state what changed**,
  over the whole decision log with lines joined, and over the invariants. They found D-58, D-64,
  D-120, D-140, D-50 and D-369 for row 1 and D-210, D-401, D-435, `previous-save-slot` and the
  glossary term for row 4; each was changed. Uncertain cases are listed below, unchanged.

## The entries, each with its meaning and mark

1. **D-213** (rows 1, 7 and 9; mark `row 1` · `row 7` · `row 9`). A new paragraph of three binding
   sentences after the three that stay word for word; *Verification* gets a pair of examples for the
   new paragraph until Slice 5's test holds it; *Rationale* and *Rejected* gain the reasons and the
   ways of questions 1, 4 and 6.
   - EN: The load refuses only a badly formed document — keys, types and ranges of numbers,
     identifiers of the data, references the simulation follows, holes in lists, counts of pieces
     against their places, and fields of one document that disagree where their agreement reads no
     game data — and loads a well-formed state that today's rules and data would not make as it
     stands, unrepaired; its one exception is a state in which the game cannot go on, today only
     D-403, and a further one takes a change of D-213.
   - PL: Wczytanie odmawia tylko dokumentowi źle zbudowanemu — klucze, typy i zakresy liczb,
     identyfikatory z danych, odwołania, za którymi idzie symulacja, luki w listach, liczba
     egzemplarzy wobec miejsc i niezgodne pola jednego dokumentu, których zgodność nie czyta danych
     gry — a stan dobrze zbudowany, choć niemożliwy według dzisiejszych reguł i danych, wczytuje bez
     naprawy; jedynym wyjątkiem jest stan, w którym gra nie może iść dalej, dziś tylko D-403, a
     kolejny wymaga zmiany D-213.
2. **D-386** (row 2; mark `row 2`). The paragraph sentence "Lowering the number of uses … stays
   loadable." is replaced by one saying uses spent above the data's number leave none and make no
   refusal; a new paragraph says the simulation keeps the limits at the move; *Verification* names the
   invariant `over-limit-game-state`, loses the tests' part on the refusal for a lowered number and on
   "none above the number of the data", and gains a pair; "The load repairs no state" of *Rationale*
   stays, the rest of that sentence now says what the load does; *Rejected* gains the ways b) and c)
   of question 1 for this part.
   - EN: The simulation keeps the limits of the balance data at the move that would pass them, not the
     load; a game state above a limit reads as full or exhausted, and uses of the resurrection spent
     above the data's number leave none to spend and make no refusal.
   - PL: Limitów balansu z danych pilnuje symulacja w chwili ruchu, który by je przekroczył, a nie
     wczytanie; stan ponad limitem znaczy pełne albo wyczerpane, a zużyte użycia wskrzeszenia ponad
     liczbę z danych dają zero pozostałych i nie są powodem odmowy.
3. **New invariant `over-limit-game-state`** (row 3; mark `row 3`). *Method* `test` (Slice 10 writes
   `tests/sim/over-limit.test.mjs`), *Rests on* none, *Derives from* D-386, *Part* simulation,
   *Violated* `no` — the product does not meet it at the base (the trip's free room goes negative over
   a full chest), but Slices 10 and 11 of the same change make it true, and the method is held on the
   finished change; the orchestrator may judge otherwise.
   - EN: The simulation, on a game state in which every counter and every number the balance data
     bound stands above its limit, throws no exception and computes no `NaN` and no negative number
     from those numbers through the next steps of play.
   - PL: Symulacja na stanie gry, w którym każdy licznik i każda liczba ograniczona danymi balansu
     stoi ponad limitem, przez kolejne kroki gry nie rzuca wyjątku i nie liczy z tych liczb `NaN` ani
     liczby ujemnej.
   - "from those numbers" narrows the row's "nie liczy `NaN` ani liczby ujemnej" to what is computed
     from the numbers above their limits, since D-386 lets the game state hold moments below zero; the
     orchestrator may hold that a change of meaning.
4. **D-399** (row 4; mark `row 4`). The first sentence names the third move; "No other act writes it"
   reads "an unmarked save of the same version" and "a save the server refuses" (told from a saved
   game state the load refused); a new paragraph gives the marked move whatever the versions;
   *Verification* gains a pair; *Rationale* names three moves and gains the accepted risk of two
   refusals in a row; *Rejected* gains the ways b) and c) of question 2.
   - EN: An accepted save marked as the first after a refused load moves the stored saved game state
     into the previous save whatever its version, replacing what stood there, the server knowing it by
     the mark; two refusals in a row before a hand restore replace the real progress with an almost
     empty new game, an accepted risk.
   - PL: Przyjęty zapis oznaczony jako pierwszy po odmowie wczytania przenosi zapis przechowywany do
     poprzedniego zapisu bez względu na wersję, zastępując to, co tam stało, a serwer rozpoznaje go po
     znaczniku; przyjęte ryzyko: dwie odmowy z rzędu przed ręcznym odtworzeniem zastępują prawdziwy
     postęp prawie pustą nową grą.
5. **Invariant `previous-save-slot`** (row 4; mark `row 4`). The sentence adds "at an accepted save
   marked as the first after a refused load"; *Derives from* unchanged (D-399 holds the move).
   - EN: The account server moves a stored saved game state into the previous save only at an
     accepted save of a higher version, at an accepted save marked as the first after a refused load
     and at the reset.
   - PL: Serwer kont przenosi zapis przechowywany do poprzedniego zapisu tylko przy przyjętym zapisie
     wyższej wersji, przy przyjętym zapisie oznaczonym jako pierwszy po odmowie wczytania i przy
     resecie.
   - Wording on `{fork-point}`: "The account server moves a stored saved game state into the previous
     save only at an accepted save of a higher version and at the reset, refuses the reset to an
     account without the previous-save privilege with nothing moved, and answers the route of the
     previous save with 403 to such an account whatever its previous save holds." The tests citing it
     (`tests/account-storage.test.mjs`, `tests/http.test.mjs`, `tests/transport.test.mjs`) hold the
     two moves and the refusals; none holds the marked move yet — Slices 14 and 15 add it.
6. **Glossary term "previous save"** (row 4; mark `row 4`). Old definition: "… the one an accepted
   save of a higher version or a reset replaced." New: "… the one an accepted save of a higher
   version, an accepted save marked as the first after a refused load or a reset replaced." The uses
   whose meaning moves are those of entries 4, 5 and 10, rewritten here.
   - EN: A previous save is the one saved game state the server keeps beside the current one, replaced
     by a save of a higher version, by a marked save after a refused load or by a reset.
   - PL: Poprzedni zapis to jedyny zapis gry, który serwer trzyma obok bieżącego, zastąpiony zapisem
     wyższej wersji, oznaczonym zapisem po odmowie wczytania albo resetem.
7. **D-206** (row 5; mark `the cycle's`). A new paragraph of two sentences after the four that stay
   word for word; *Scope* gains account-server; *Verification* gains a pair; *Rationale* gains why;
   *Rejected* gains the way of the task's *Context* (a move at every save of the same version). Marked
   `the cycle's` because the paragraph names one case the row does not spell out: the refusal of the
   unsaved game state kept in the page's memory (D-211) also marks the first save. The row's "po
   każdej odmowie wczytania" covers it, since D-213 makes that state an input of the load, and the
   plan's Choice 2 and Slice 1 rest on it; the human should see it at the merge.
   - EN: The server keeps as the previous save also the saved game state the load refused, for every
     reason and after a conflict too, because the browser marks the first save after every refused
     load and the server knows that save by the mark, not by its version and reading nothing of the
     game.
   - PL: Serwer zachowuje jako poprzedni zapis także zapis odrzucony przy wczytaniu, z każdego powodu i
     także po konflikcie, bo przeglądarka oznacza pierwszy zapis po każdej odmowie wczytania (także
     stanu trzymanego w pamięci strony), a serwer rozpoznaje go po znaczniku, nie po wersji i nie
     czytając gry.
8. **D-204** (plan Choice 1, the task's *Questions carried to cycle*; mark `the cycle's`). A third
   sentence after the two that stay word for word; *Verification*'s tests part says "an unmarked
   save"; a pair is added; *Rationale* gains one sentence; *Rejected* gains "for the form of the mark
   of the first save after a refused load, what was weighed is unknown" — the ways of Choice 1 are the
   planner's, not the human's, so the template gives `unknown`.
   - EN: The body of the first save after a refused load also holds `afterRefusedLoad: true`; the
     server takes the three fields alone or with it, refuses a value that is no boolean as an invalid
     request, and reads it missing as `false`.
   - PL: Treść pierwszego zapisu po odmowie wczytania niesie też `afterRefusedLoad: true`; serwer
     przyjmuje same trzy pola albo trzy z tym polem, wartość niebędącą wartością logiczną odrzuca jako
     nieprawidłowe żądanie, a brak pola czyta jako `false`.
9. **Refusals row 1 drops, in other decisions** (row 1; mark `the cycle's`, each a consequence of row 1):
   - D-58 *Verification*: drops "and refusing one of more minutes or blows than the character's skills
     give".
   - D-64 *Verification*: drops "in what the load of a saved game state admits".
   - D-120 *Verification*: drops "the load of a saved game refusing what only a suppressed skill
     gives".
   - D-140 *Verification*: drops "and refusing the mage first without „Rozbłysk” and a lost turn where
     the character has no „Zawierucha”".
   - D-50 *Verification* (found by the search, not in the plan's list): drops "a chest above it
     refused at a load".
   - D-369 binding sentence and *Verification* (found by the search): drop the refusal of items that
     "add up to more pieces than the character carries" (the backpack's height of D-64); no test quotes
     the clause.
   - EN: The decisions whose verification or sentence held a refusal of the load against the skills,
     the backpack's height, the chest's capacity or a suppressed skill no longer hold it.
   - PL: Decyzje, których weryfikacja albo zdanie trzymały odmowę wczytania wobec umiejętności,
     wysokości plecaka, pojemności skrzyni albo umiejętności wyłączonej, już jej nie trzymają.
10. **Entries naming only the two moves** (row 4 and row 5; mark `the cycle's`, each a consequence of
    row 4):
    - D-210 *Rationale*: "Of the saves whose version differs from the stored one, the move happens
      only at the accepted save of a higher version".
    - D-401 *Rationale*: the reset and a marked save put a document of the current version in the
      previous save; a marked save before the pull is among the accepted losses.
    - D-435 binding sentence (found by the search, not in the plan's list): the write moves the stored
      saved game state "when … the stored saved game state is of a lower version (D-210) or the save is
      marked as the first after a refused load (D-399)"; its quotes ("Writing a saved game state reads
      its account's blocked state") stay; *Rejected* gains the ways b) and c) of question 2, as a
      sentence written from a row takes them.
    - EN: Every entry that described the move into the previous save names the marked save beside the
      save of a higher version and the reset.
    - PL: Każdy wpis, który opisywał przeniesienie do poprzedniego zapisu, wymienia oznaczony zapis
      obok zapisu wyższej wersji i resetu.

### Pairs of examples added, word for word

Each is kept only until a test of a later slice holds the sentence; the return step removes the part
the test holds.

- D-213, added to `complies:` — "a well-formed document whose chest holds more pieces than the
  chest's capacity in the balance data loading with that chest as it stands; a document whose minutes
  of the actions of a map run do not sum to the minute of that map run refused as of a shape the game
  does not admit"; added to `violates:` — "the load refusing a well-formed document for a number above
  a limit of the balance data, or cutting that number down to the limit; a new refusal of a
  well-formed game state that the load gains with no change of this decision".
- D-386, added to `complies:` — "a saved game state with more uses of the resurrection spent than the
  number in the balance data, in the team or in the settlement of a death, loading as it stands with no
  use left to spend; a chest holding more pieces than its capacity taking no piece more at a
  completion"; added to `violates:` — "the load refusing a saved game state for uses spent above the
  number of the data, or cutting them down to it; a negative count of free places computed from a
  chest above its capacity".
- D-399, added to `complies:` — "an accepted marked save of the same version as the stored one, also
  where the previous save holds a document of a higher version, moving the stored saved game state
  into the previous save in place of what stood there"; added to `violates:` — "a marked save moving
  nothing where the previous save is filled or holds a document of another version; a marked save that
  the server refuses, as blocked, outdated or conflicting, moving the stored saved game state".
- D-206, new pair — complies: "a saved game state of the current version refused as of a shape the
  game does not admit, also one loaded after a conflict, standing as the previous save once the first
  save of the new game is accepted; that first save and its retries after a failure marked until one is
  stored, and no save after it marked"; violates: "the first save after a refused load of the same
  version sent unmarked, so the refused saved game state is replaced and kept nowhere; the mark sent
  only after a refusal as another version; the server telling the first save after a refused load by
  its version or by reading the game".
- D-204, added to `complies:` — "a marked save sent with `afterRefusedLoad: true` beside the three
  fields, and a body of the three fields alone read as unmarked"; added to `violates:` — "a body whose
  `afterRefusedLoad` is `"true"` or `1` stored as a save; the mark sent in a header and not in the
  body".

## Tests whose quotes this step broke

- `tests/account-storage.test.mjs:1569`, `:1686` (D-399 "The server keeps for every account, … a later
  move replacing the previous save an earlier one left") and `:1774` (D-399 "No other act writes it —
  not a save of the same version as the stored one, a first save, a refused save, …") — Slice 14.
- `tests/http.test.mjs:4619` (D-399 "The server keeps for every account, … an earlier one left") —
  Slice 15.
- `tests/sim/team.test.mjs:784`, `:833` (D-386 "Lowering the number of uses in the balance data makes
  the load refuse …") — Slice 7.

## Choices made

- Row 1 went to D-213 as its column says, though D-386's question ("Which game states does the load
  of a saved game state admit?") is close to it; the way rejected, the sentence moved to D-386 or a
  new decision, would go against the accepted *Goes to*. Cost if wrong: one paragraph moves between
  two decisions.
- Rows 1, 7 and 9 stand as one new paragraph of D-213 (a part of another question, what the load
  refuses), not as sentences of its first paragraph, which already holds three sentences. Rejected:
  a new decision — a split the task did not accept. Cost if wrong: a paragraph moves.
- D-399's marked move stands as a paragraph of its own (a part the entry sets apart) and its first
  sentence names three moves; rejected: keeping the first sentence as quoted and adding the move only
  beside it — the first sentence would then define the previous save by two moves alone and be false.
  Cost if wrong: Slices 14 and 15 quote the sentence they find.
- D-206 names the kept state of D-211 among the refused loads (see entry 7). Rejected: leaving it to
  "every refused load" — Slice 1 and Choice 2 would rest on a reading no sentence states.
- D-435's binding sentence was changed, though the plan's row 10 names only D-210, D-401 and D-402 to
  look at: it gives what the write of a save changes in its transaction, and left alone it would name
  the version alone (Choice 3 changes that write). Cost if wrong: one clause back.
- `over-limit-game-state` reads *Violated* `no` (see entry 3).
- Words "copy" avoided in new prose where the glossary's term "copy" (the program a map run carries
  out) could be read; "it would copy at every save" stays as a verb.

## Reaches beyond the dispatch

All read whole from `foundations/decisions.md`, found by the WAY-33 searches below: D-50 (chest
refused above its cap at a load — changed), D-369 (backpack's height in the record — changed),
D-435 (the write of a save — changed), D-456 (a piece refused in a slot it does not fit — unchanged,
uncertain), D-104 (the save body — unchanged, named below); and as search hits read in the passage
found: D-04, D-56, D-181, D-191, D-248, D-442, D-469, D-471, D-491, D-400, D-402. Reason: rows 9 and
10 ask for every entry the search finds, and the plan's lists say "among them".

## Working copies

`.runs/foundation/` held the
search script `search_refusals.py`, its outputs, the extracts of decisions, the outputs of the
foundation check and the commit message. It was removed before returning.

## Other places that state what changed

Searches made (Git Bash, `git ls-files -z -- ':!.the-way' | xargs -0 rg -U …`, and over the decision
log a script joining wrapped lines):

- Refusals of the load across every decision, binding sentences and fields, lines joined: patterns
  "load … refus…", "refus… by the load", "load … admit…", "saved game state admits", "saved game
  loading/refusing", "(saved game state|document) … refused", and "save|saved|document|load" with
  "refus|discard|reject" in one sentence. Hits read: D-04, D-56, D-58, D-64, D-96, D-97, D-104, D-112,
  D-117, D-120, D-131, D-140, D-164, D-169, D-181, D-191, D-200, D-206, D-207, D-208, D-209, D-210,
  D-213, D-214, D-221, D-241, D-248, D-253, D-286, D-342, D-354, D-369, D-381, D-386, D-399, D-400,
  D-401, D-402, D-403, D-410, D-425, D-435, D-436, D-441, D-442, D-456, D-469, D-471, D-490, D-491,
  D-515, D-531, D-50. Invariants searched for "load", "saved game", "previous save": only
  `previous-save-slot` states a move.
- The move into the previous save: "previous save|poprzedni… zapis|previous slot", "higher version|
  wyższ… wersj|two moves|raising of the version|podbici… wersji|only at an accepted save", and
  "D-399|previous-save-slot" outside `foundations/` and `tests/`.
- The rule of the load in Polish and English outside the foundation: "odrzucane jako uszkodzone",
  "wobec danych", "dzisiejsz… reguł/danych", "lowering the number of uses", "lowered number", "repairs
  no state", "nie naprawia", "crafted document".

Changed (in the files of my change): the entries listed above.

Named only, outside my change:

- `guidelines/coding-saved-game.md:116` ("Wczytanie sprawdza też wobec danych: …") and `:130` ("…
  jej już nie spełniają, są odrzucane jako uszkodzone …") — Slice 5.
- `guidelines/testing.md:174` (the row of `src/browser/sim/saved-game.ts` in "Trust boundaries", "a
  crafted document of the current version is refused whole as shape" and the refusals against the
  data) — Slice 1.
- `src/server/database.ts:807`-`808` (comment "An accepted save of a higher version replaces the
  stored one, which becomes the previous save first, in this same transaction (D-210).") — Slice 14.
- `src/browser/view/app.ts:236` (comment "A refused save is replaced at once, so its sentence does not
  come back (D-96).") — Slice 19.
- The comments of `src/browser/sim/saved-game.ts` that name refusals against the data — Slice 5.
- D-104 *Verification*, `foundations/decisions.md` (D-104 at line 2699 of the base): "a save body with a
  field missing, added, naming an account or of another type … refused" — still true for a foreign
  field, but a body with `afterRefusedLoad` added is accepted; a clarifying edit ("a foreign field
  added") would fall to the orchestrator or Slice 15.
- D-400 *Rationale*: "whose existence changes at the first save after a raising of the version" — no
  longer the only moment (a marked save too); prose of a *Rationale*, left as it is.
- Refusals kept as the build of the document under row 9 or as references the simulation follows,
  unchanged here, which Slice 5 weighs against D-213; where Slice 5 drops one, the decision has to
  follow: D-456 (a piece refused in a slot whose place it does not fit, the carrier of „Plecy”
  refused elsewhere and another item on „Plecy” — the strike and the backpack read the piece of the
  slot, so I took it as a reference the simulation follows); D-369 (items out of the order of the
  data's items — reads the data's order, neither in row 1's list nor an agreement reading no game
  data); D-490 ("also as a saved game state admits it" — an earning loop only on a map its character
  completed, an agreement of fields of one document that reads no game data); D-241 (an earning loop
  whose map run has ended, a number in a row above the loop record, a loop record above the runs
  completed); D-214 (the marks of a map run against the maps completed and solved); D-221 (a death
  unsettled).

Repeated code: none — this step took over no code.

## Unread material

- `.the-way/elements/common/foundation_check.py`: read only its docstring (lines 20–139), for what
  the check reports.
- The examples of the-way named by `.the-way/elements/invariants/examples.md`: read
  `gate-exit-code` and `instruction-file-imports`; not read `script-imports`, `fingerprint-definition`,
  `return-step-record`, `cross-part-imports`. The glossary examples of
  `.the-way/elements/glossary/examples.md` (`invariant`, `foundation` in the-way's glossary): not
  read. The-way's own glossary was not read (step 4 of "Reading the foundation" for a product).
- `python -B .the-way/elements/common/decision_index.py` was not run: every decision the handoff names
  was read whole by identifier, and the searches above went over the whole log.
- `foundations/part_map.md`: read lines 1–91 (browser-view, simulation, account-server), as named.
- Everything else the handoff names was read whole: the task, the plan, the method files, D-213,
  D-386, D-399, D-206, D-204, D-210, D-401, D-402, D-425, D-403, D-96, D-07, D-58, D-64, D-120, D-140,
  D-209, D-211, D-221, D-241, D-214, D-490, the six invariants and the glossary.

## Searches not found or unclear

- Unclear: whether the refusals of D-456 (a piece in a slot it does not fit), D-369 (items out of the
  data's order) and D-490 / D-241 / D-214 / D-221 (agreements of fields with the rules of a decision
  behind them) are "badly formed" by row 1 or "impossible by today's rules"; row 9 keeps an agreement
  that reads no game data, but D-490's agreement is also a rule of the game. Left unchanged for Slice 5
  to weigh.
- Unclear: whether row 3's "nie liczy `NaN` ani liczby ujemnej" means any number the simulation
  computes or those computed from the numbers above their limits; written as the latter, since D-386
  admits moments below zero.
- Unclear: whether `over-limit-game-state` should read *Violated* `yes` until Slices 10 and 11 land;
  written `no`, as the method is held on the finished change.
- Plan row 10 names D-402 among the entries to look at; D-402 states no "only" and needed no change.
