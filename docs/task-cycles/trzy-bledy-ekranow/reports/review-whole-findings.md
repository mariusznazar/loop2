# Findings of the review of the whole change, for the fix

Cut from `reports/review-whole-report.md` in the reviewer's words. Reviewed head: 93310ec241a7e67643f827c64819254fa07fedf7.

## Blocking

1. **D-416 still gives the old-game-minimum principle as a reason** — `foundations/decisions.md:4931`, D-416
   (*What does the screen Wiedza show?*), *Rejected*: „one list of names with no groups, counters and icons — less
   than loop, whose screens are the minimum this game takes, and a list with no groups reads worse at a dozen
   things”. Within the task. Slice: none (no plan); it comes from a gap in the search for the principle — the
   task's own search (*Context*, „w git grep … cztery decyzje”) and the author's patterns (author's report,
   „Other places that state what changed”) both missed this wording.
   What is wrong: row 4 of *Settlements to record* reads „Zasada „ekrany i rozwiązania starej gry są minimum, od
   którego odchodzi się tylko na lepsze” nie obowiązuje; żadna decyzja nie podaje jej jako powodu”, and the
   human's words in the first question's *Source* asked for every place of the foundation where it stands as
   binding. „whose screens are the minimum this game takes” is that principle, stated as a rule and used as a
   reason; the sentence was at the base too (`git show 37f98ad4:foundations/decisions.md` holds it once), and the
   change leaves it. The author already widened the change to D-325 on the same row; D-416 is the one decision the
   row still reaches.
   Why it matters: after the merge, the foundation holds the principle in D-416 while D-327, D-363, D-311, D-368,
   D-369 and D-325 no longer do, and the next agent that designs a screen and reads D-416 learns a rule the human
   withdrew — the harm row 4 exists to stop, and no review would show it, since nothing says the rule is gone.
   Evidence: `git grep -n -i -E "the minimum this game takes" -- foundations guidelines AGENTS.md .claude` finds
   only `foundations/decisions.md:4931`. Fix: drop „, whose screens are the minimum this game takes”, keeping
   „less than loop” and the reason that follows, which compare and do not rule.
   Contradiction: no

## Minor, within the task

1. **„Kopiuj” is missing from the table of D-207's acts** — `tests/view/account-screen.test.mjs:2431` (`ACTS`),
   used by the test at `tests/view/account-screen.test.mjs:2721` („each act of the player that changes the game
   state is saved at once…”). Within the task.
   What is wrong: the table names „Nowy program”, „Zmień nazwę” and „Usuń” among the acts of the list of programs
   and proves each is saved at once; the change adds a fourth act of that list and gives it no row. D-207's
   *Verification* promises „the game state saved at once after each act of the player that changes it — … the acts
   of the list of programs”.
   Why it matters: today „Kopiuj” goes through `addAndOpen` (`src/browser/view/programs-entry.ts:96`), the same
   `store.act` path as „Nowy program”, so it is saved; but a later change of `onCopy` that leaves that path would not
   be caught, while every other act of the list would. Evidence: the twenty names of the table read by
   `grep -n "name:"` over lines 2500–2720 hold no „Kopiuj”. Fix: one row, `start: twoPrograms`, `hash: "#/programy/2"`,
   `act` pressing „Kopiuj”, `expected: (start) => copyProgram(start, 2).state`.

2. **The test of the two programs apart cannot see a shared record** — `tests/sim/program-list.test.mjs:618`
   („a copy and the program copied are apart…”). Within the task (acceptance criterion „Program powstały przez
   „Kopiuj” jest od oryginału niezależny”).
   What is wrong: the test compares the program found after an act with `original` and `copy`, which are the very
   objects of the state before the act. If an act changed a shared content object in place, `original` would change
   with it and `assert.deepEqual` would still pass, so the comment's claim „Catches a copy that shares its record with
   the program copied” does not hold for this test alone. The copy does share `program` with the original
   (`src/browser/sim/programs.ts:588`, author's choice 9), which is safe only because no operation mutates its input.
   Why it matters little: that guard exists elsewhere — „the operations change nothing passed to them”
   (`tests/sim/program-list.test.mjs:359`, frozen inputs for `editProgram`, `renameProgram`, `deleteProgram`) and the
   invariant `simulation-inputs` (run below, OK) — so the criterion is protected, by those and not by this test.
   Fix: compare with values written out (`{ id: 3, name: "Las", program: WANDERING, contentRevision: … }`) or with a
   `structuredClone` taken before the act, or correct the comment.

3. **„copy” used for the program „Kopiuj” makes, where the glossary gives the word another meaning** —
   `foundations/decisions.md:9136` (D-169 *Verification*: „a copy made by „Kopiuj” taking the name it copies …, so a
   copy of „Las (2)” reads „Las (2) (2)””), `foundations/decisions.md:9141` (D-169 *Rationale*: „Accepted with it: …
   a copy of a copy reads „Las (2) (2)””), and the docstring at `src/browser/sim/programs.ts:568-570` („so a copy of
   „Las” is „Las (2)”…”, „the copy's number”). Within the task.
   What is wrong: `foundations/glossary.md:180` defines *copy* as the program a map run carries out. D-169 is the
   decision on names, where „Zapisz jako nowy program” (the map run's copy) also names programs, so „a copy of a copy
   reads „Las (2) (2)”” can be read as a copy of a map run saved twice, which takes the first free „Program n” and
   never „(2) (2)”. The binding sentences avoid the word (they say „a program „Kopiuj” appends”); these three places
   do not, and the task asks that „kopia” not enter the game as a concept beside the button. Graded Minor by the rule
   on glossary words (the sentence quoted is one a reader may misread, but it stands in a *Verification* and a
   *Rationale*, not a binding sentence). Fix: „a program „Kopiuj” makes from „Las (2)” reads „Las (2) (2)””.

4. **The bar can take the keyboard focus away with it** — `src/browser/view/maps-choose-bar.tsx:67-77`. Within the
   task.
   What is wrong: the bar is unmounted the moment the window's watch reports a part of „Kto idzie” in sight. If the
   focus stands on the bar's button (the player tabbed to it) and the player then scrolls the section into sight by
   the wheel or a touch instead of pressing the button, the focused button is removed and the focus falls to the page,
   which the styleguide rule „Focus does not fall to the page” (`guidelines/styleguide-browser-view.md:894`) forbids:
   „ekran oddaje fokus elementowi, który stoi w jego miejscu albo najbliżej niego, nigdy stronie”.
   Why Minor: the path needs keyboard focus on the button and a scroll by another device; the button's own click
   moves the focus to the heading first (`takeTo`), and a keyboard user who tabs forward reaches the section's
   controls, which bring it into sight, before the dock. Evidence: code reading; no probe run. Fix: when the bar
   leaves while its button holds the focus, give the focus to the heading of „Kto idzie” (`preventScroll`).

5. **A layout rule left for a button that is gone** — `src/browser/maps-screen.css:234-240`, `.maps-card-top`
   (`justify-content: space-between` and the column gap `var(--space-l)`). Within the task; structure, below every
   threshold of D-425, so Minor by WAY-363.
   What is wrong: the rule spread the heading and „Wejdź — wybierz postać” to the two ends of one row; the row now
   holds the heading alone (`src/browser/view/map-card.tsx:130-158`), so both values serve nothing and the comment
   above the rule no longer explains them. No user-visible effect. Fix: drop the two values, or the wrapper.

6. **D-327's *Rejected* still counts „no button at the top” against a rejected card** —
   `foundations/decisions.md:11185`: „a card of one column, the name with „rozwiązana” alone, „Żąda” as the
   sentence of the condition …, and „Teren” as lines of a label and a value run together, with no button at the
   top — on the side-by-side of the two screens the predecessor's card read clearer”. Within the task.
   What is wrong: the change removed from the *Rationale* the sentence that gave the button at the top its value
   („its button at the top says at once where the way into the map is”), and the new binding sentence says „The
   heading holds no button.” The rejected variant still lists „with no button at the top” among its features, so
   the entry now reads as if a card without a button at its top had been weighed and refused, while the card it
   binds has none there. Why Minor: the rejection is of a bundle and its stated reason is the layout's
   legibility, not the button, so the binding sentence stands unambiguous; but the clause is stale and a reader
   comparing the two may take the rejection for a reason against the change. Fix: drop „, with no button at the
   top”.

7. **Rejections that give a departure from loop as their only reason** — `foundations/decisions.md:11681`
   (D-311 *Rejected*: „only the header's buttons, and the end offering only the way to the opened map — „Otwarte:
   …” stands apart from „Restart” and „Zakończ”, a departure from loop”) and `foundations/decisions.md:12159`
   (D-368 *Rejected*, the same option: „… a departure from the old Loop”). Within the task (row 4 of
   *Settlements to record*).
   What is wrong: both entries are among those row 4 sends the change to, and in both this option is rejected by
   its departure from the old game alone, with no consequence for the player named. That is the withdrawn
   principle in a weaker form — a departure counted as a cost in itself — and it is the one reason left once the
   floor is gone. The same words stand beside other reasons in D-416 („the heading „Poznane” in place of
   „Zrozumienie” — a departure from loop, which writes „Zrozumienie”, and if the tutorial names the record
   „Zrozumienie”, the player learns one thing under two names”, `foundations/decisions.md:4931`) and D-337
   (`foundations/decisions.md:12002`), where the second reason carries the rejection.
   Why Minor: the words state no rule of a minimum, the task's list of sentences to remove did not name them, and
   „worse than loop” comparisons were judged acceptable (judgments below); whether „a departure from loop” may
   still count as a reason is a reading of row 4 the human may want to make. Fix, if taken: name what the
   departure costs the player (for D-311 and D-368: „Otwarte: …” stands apart from the other two ways on, so the
   player looks for it in a second place), or drop the clause.
