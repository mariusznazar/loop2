# Report: Foundation entries of praca-w-obozie

**Status:** done with concerns (one entry more than the plan has, D-1009; see "Choices")

**Commits:** 8cf57e75, ee947987 and 739eab8b on `task/praca-w-obozie`, base 0fb06f6e.

## Files changed (added / removed lines)

foundations/decisions.md 212/71 · foundations/glossary.md 1/1 · foundations/invariants.md 3/3 · tests/sim/catch-up.test.mjs 3/3 · tests/sim/encounters.test.mjs 1/1 · tests/sim/gather.test.mjs 2/2 · tests/sim/layout.test.mjs 2/2 · tests/sim/random.test.mjs 6/6 · tests/sim/saved-game-pieces.test.mjs 1/1 · tests/sim/simulation-randomness.test.mjs 5/4 · tests/view/away-report.test.mjs 3/3 · tests/view/camp-programs.test.mjs 1/2 · tests/view/character-screen.test.mjs 2/2 · tests/view/headquarters-screen.test.mjs 4/4 · tests/view/page-headquarters-report.test.mjs 1/1.
In the tests only comment lines changed; a filter of the diff for lines that are no comment printed nothing.

## Entries

Numbers to renumber after the kiln task merges: D-1002 to D-1009. They name each other in *Relations*, in binding sentences and in *Rationale*, also from D-207, D-240, D-242, D-447, D-503 and D-560.

| Plan row | Entry | Mark | Meaning (en) | Znaczenie (pl) |
|---|---|---|---|---|
| Foundation entries, row 1 | D-1002 | projected | A minute at the camp lasts a real minute, also with the game closed, whatever pace the map run has. | Minuta w obozie trwa minutę rzeczywistą, także przy zamkniętej grze i bez względu na tempo wyprawy. |
| Foundation entries, row 2 | D-1003 | projected | Work at the camp pays practice at once. | Praca w obozie od razu daje wprawę. |
| Foundation entries, row 3 | D-1004 | projected, settlement rows 3, 5, 9; the cycle's for two `narrows` | A character works by its camp program, eats from the chest, stops without food or fire except for tending the fire, and never dies there; an action under way is finished, and ingredients leave at its end. | Postać pracuje według programu obozowego i je ze skrzynki; bez jedzenia albo ognia praca staje poza pilnowaniem ognia, czynność w toku się kończy, składniki schodzą na końcu i nikt nie ginie. |
| Foundation entries, row 4 | D-1005 | projected (first sentence) | A character enters every map fed, warm and healthy. | Na mapę postać wchodzi najedzona, ogrzana i zdrowa. |
| Foundation entries, row 5 | D-1006 | projected (second sentence); the cycle's for two `narrows` | Work at the camp discovers nothing. | Praca w obozie niczego nie odkrywa. |
| Foundation entries, row 6 | D-1007 | settlement rows 1, 8; the cycle's for two `narrows` | Fuel fed burns 12 times longer at the camp, and a lighting gives 8 hours; nature energy returns from 60 satiety, and its lack is named. | Dołożony opał pali się w obozie 12 razy dłużej, a rozpalenie daje 8 godzin; energia natury wraca od 60 sytości, a jej brak jest podany jako powód. |
| Foundation entries, row 7 | D-1008 | settlement row 4 | The camp takes from the chest with no reserve until the player sets one, which binds the camp alone. | Obóz bierze ze skrzynki bez rezerwy, dopóki gracz jej nie ustawi; rezerwa wiąże tylko obóz. |
| Foundation entries, row 8 | D-22 | projected; the cycle's for the sentence on a piece made at the camp | Draws of a map run come from its seed, draws of the camp from the character's camp seed. | Losowania wyprawy biorą się z jej ziarna, a losowania obozu z ziarna obozowego postaci. |
| Foundation entries, row 9 | simulation-randomness | projected | The simulation draws only from the seed of a map run or from a camp seed. | Symulacja losuje tylko z ziarna wyprawy albo z ziarna obozowego. |
| Foundation entries, row 10 | D-240, second sentence | projected (without the stores) | A character finds in the chest and at the campfire what the earlier minutes and characters left. | Postać zastaje w skrzynce i przy ognisku to, co zostawiły wcześniejsze minuty i postacie. |
| Foundation entries, row 11 | D-240, new paragraph | settlement row 10 | A catch-up over half a second shows its sentence for at least half a second. | Doliczanie dłuższe niż pół sekundy pokazuje napis przez co najmniej pół sekundy. |
| Foundation entries, row 12 | D-242 | projected | The loop clock runs with no earning loop too. | Zegar idzie także bez pętli. |
| Foundation entries, row 13 | catch-up-state | projected (without the stores) | The campfire of the camp too is the same after a catch-up as after the open game. | Także ognisko obozu jest po doliczaniu takie jak po grze otwartej. |
| Foundation entries, row 14 | D-560 | settlement row 2; the cycle's for six `narrows` | At the camp only one that knows how and has what it takes lights the fire, a flint coming from the chest; everyone may feed it. | Ognisko obozu rozpala ten, kto umie i ma czym (krzesiwo ze skrzynki), a dokładać może każdy. |
| Foundation entries, row 15 | D-503 | the cycle's | The details of an item hold „Zostaw co najmniej”, one number for the kind. | W szczegółach rzeczy stoi „Zostaw co najmniej”, jedna liczba dla rodzaju. |
| Foundation entries, row 16 | loop clock (glossary) | the cycle's | The loop clock counts the minutes of the camp too. | Zegar pętli liczy też minuty obozu. |
| Foundation entries, row 17 | D-447 | settlement row 6 | After „W obozie” stands what the character does or why its work stops. | Po „W obozie” stoi, co postać robi albo dlaczego praca stoi. |
| Foundation entries, row 18 | D-166, D-446 | the cycle's | No sentence stands above the editor of a camp program or under the lists of programs. | Nad edytorem programu obozowego i pod listami programów nie ma zdania. |
| Foundation entries, row 19 | D-246 (the counting sentence) and D-1009 (the rest) | the cycle's, D-1009 split off for length; it carries settlement row 7 | One line of the camp for each character with a camp program; the sentence above the tabs counts loops alone, and has wording of its own with lines of the camp alone. | Jedna linia obozu na postać z programem obozowym; zdanie nad zakładkami liczy tylko pętle, a przy samych liniach obozu ma własne brzmienie. |
| Foundation entries, row 20 | D-207 | the cycle's | The open game saves changed work at the camp every 5 minutes. | Otwarta gra co 5 minut zapisuje zmienioną pracę w obozie. |

Every pair of examples added to these entries (new ones: D-22, D-240, D-447, D-560, D-1002 to D-1009; lengthened ones: D-166, D-207, D-242, D-446, D-503) is there only until a test of this change holds the sentence. The return step takes out what is held by then; a pair that stays makes its entry the cycle's.

## Precedence recorded, with the accepted passages that give it

- D-1004 narrows D-23 ("acts only by its program") and D-60 (health lost to hunger): "Postać bez programu je sama" (To do 3, settlement 3); "W obozie nie ma zimna ani ran", "No character dies at the camp." (To do 5, Decisions in play).
- D-1006 narrows D-118 and D-121: "Work at the camp discovers nothing."
- D-1007 narrows D-387 and D-379 (minutes of burning, „Oszczędne dorzucanie”): "Opał pali się w obozie 12 razy dłużej niż na mapie" (settlement 1); "Tak samo rośnie dodatek z gałęzi „Oszczędne dorzucanie”. Rozpalenie daje 8 godzin." (To do 4).
- D-560 narrows D-451, D-469 and D-561 (the flint of the backpack): "w obozie krzesiwo jest ze skrzynki" (Decisions in play). It narrows D-119 and D-120 (what a character may do comes from its archetype) and D-193 (every action ending in effect adds practice): "dokładać może każda postać" (settlement 2); "Wprawę dostaje ta, która ma umiejętność „Wytwarzanie ogniska”" (To do 4).
- D-1009 narrows D-246: "Gdy raport ma same linie obozu, stoi tam „Obóz pracował bez ciebie.”" (To do 10).

## Checks

- `python -B .the-way/elements/common/foundation_check.py` on the base: 0 errors, exit 0. After the first writing: 1 error, D-246 with 680 words of at most 600. After the split into D-1009, with every file added: 0 errors, exit 0.
- `npm test -- tests/sim/simulation-randomness.test.mjs`: exit 0, 8 passed. 16.9 GB of memory was free.
- The search for `Every\s+random\s+draw\s+of\s+the\s+simulation`: nothing. Two *Rejected* parts of the log (lines 6963 and 10011) quote it in lower case as an old reason and stay.
- The search for `do\s+not\s+work\s+at\s+the\s+camp\s+yet`: only `src/browser/character-screen.css:319`, `src/browser/view/character-programs.tsx:4`, `src/browser/view/program-head.tsx:340`.
- `npx prettier --check` on the changed tests: all match. `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- Not run: the other changed test files, since only comment lines changed in them; the full suite, which CI runs.
- No failing run of an invariant's test: neither test changed in what it checks. The new parts of both sentences (the camp seed, the campfire) have no code yet; slices 2, 6 and 8 bring it with its test.

**Own-work check:** most likely missed: a part of the removed `tests:` descriptions of D-207 and D-560 that no test holds. I compared the titles and the lines `decision:` of the tests of both with the descriptions, and read the bodies in `tests/sim/flint.test.mjs`. Each described part of D-560 has a test. For D-207 I went by titles and lines, and did not read each body; the two parts its old pair named as unheld stay named.

**Walk:** none; the change alters no behaviour a user sees, only the foundation and comments of tests.

## Choices

- D-246 did not fit in 600 words with row 19, so the line of the camp and the sentence of a report with such lines alone went into D-1009, marked the cycle's. Rejected: shortening the other sentences of D-246, which tests quote. Cost if wrong: one merge of two entries. The plan's references to D-246 for the line of the camp (slice 14) mean D-1009.
- D-22 holds "The draw of the numbers of a piece made at the camp is a draw of that work.", because the entry's paragraph on pieces names the seed of the map run alone and would collide with the camp sentence. Rejected: rewriting that paragraph, which the task leaves unchanged.
- D-1007, corrected in 739eab8b after the orchestrator's message: my first wording, "the fuel of a lighting included", read as 720 minutes for a lighting, and the task gives 480 ("Rozpalenie daje 8 godzin", To do 4). It now says that fuel fed burns 12 times longer and that a lighting gives 8 hours. The pair, the sticks a day in *Rationale* and *Rejected* follow. The line `decision:` of `tests/sim/camp-data.test.mjs:10` quoted the old sentence and quotes the new one now, a comment line alone. That test holds the part on fed fuel; *Verification* still names the whole decision as unchecked, for the return step. The foundation check: 1 error before that line was changed, 0 after.
- D-447 gives the two example wordings of "To do" 9 and leaves the full list of reasons and their order to the task.
- D-166 and D-446 state that no sentence stands there, as the plan's note gives, though such a sentence says only what is absent.
- The projected rationales of the definition were cut to what is true now: cooking, dressing a carcass and the stores are left out.

## Reaches beyond the dispatch

- The vault's `definicja_projektu_6_loop2.md`, "Projected foundation changes", the entries of rows 1 to 5, 10, 13 and 14: their *Rationale* and *Rejected*, which the task document does not carry.
- `task.md` outside lines 191-242: To do, Questions to settle and Context, for values and rejected ways.
- Decisions read for collisions, some whole and some by their binding sentences: D-20, D-23, D-50, D-59, D-60, D-61, D-63, D-68, D-69, D-118 to D-121, D-176, D-177, D-179, D-189, D-190, D-193 to D-195, D-206, D-239, D-241, D-243 to D-245, D-247 to D-250, D-374, D-377, D-379 (in part), D-380, D-387, D-409, D-451, D-469, D-470, D-489, D-498, D-502, D-548, D-561, D-772, D-985, D-986, D-990 to D-992.

**Working copies:** `.runs/entries/` with two scripts, two indexes and logs; removed.

**Other places that state what changed** (searched: the two phrases above, "loop clock", "no current action", "counts its lines", "flint of/from/in the backpack", "seeded by the map run"). Changed: the entries and the test lines. Named only, outside my *Change*:
- `src/browser/view/clock.ts:21,72` and `src/browser/sim/loop.ts:482,624`: the loop clock counts whole minutes of earning loops alone (slice 8).
- `src/browser/view/away-report.ts:39,133`: the sentence counts the lines of the report (slice 14).
- `src/browser/view/team-lines.ts:32`, the three comments under `src/` named under Checks, and `tests/view/camp-programs.test.mjs:57`: the old sentence (slice 13).
- `src/browser/sim/types.ts:98,100`, `src/browser/sim/program.ts:162`, `src/browser/sim/data/actions.ts:338`: the flint comes from the backpack (slices 5 and 6).
- D-250 names only the earning loops as going on through a pause; the work at the camp goes on too. True as it stands, incomplete after slice 8.

**Changed outside the table, sent back by the orchestrator** (commit ee947987): the *Relations* of D-560 gain `narrows D-469`, `narrows D-119` and `narrows D-193`. D-469 itself stays as it is: the decision that prevails names the other, and D-469 holds on a map. No binding sentence changed.

I read the binding sentences of every entry of the decision log that names the flint, „Skrzesaj”, „Zasil”, feeding or „Wytwarzanie ogniska”, and searched the invariants for the repertoire, practice and the backpack:
- in collision, recorded: D-119, D-120, D-193, D-451, D-469, D-561 in D-560; D-379 and D-387 in D-1007; D-121 in D-1006;
- no collision: D-455 (the gear gives no flint, true at the camp too), D-306 (the notes „w plecaku” stand only at a map run, and the picks of a camp program are given none), D-467 (the words of a flint's tile), D-474 and D-23 (the first piece of the chest is taken), D-380 (the lack of a flint is named), D-363, D-562, D-69, D-72, D-318, D-340, D-479, D-482, D-992, and the invariant program-rule-pick, whose sentence speaks of a map run.
The foundation check after it: 0 errors, exit 0.

No code was taken over.

**Unread material:** none of what the dispatch names. Of `tests/sim/simulation-randomness.test.mjs` and the other changed tests I read the passages I changed, not the whole files.

**Searches not found or unclear:** the colour of „Praca w obozie stała.” above the tabs: neither the task nor the plan gives it, and D-246 gives `positive` where no loop stopped. Recommended: slice 14 keeps `positive` for „Obóz pracował bez ciebie.” and asks for the other, or names its choice.

**Problems:** none beyond the above.
