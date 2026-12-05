# Report: foundation entries of the plan, task samouczek

## Status

questions

Rows 1 to 8 of *Foundation entries* are written and committed. Two collisions with entries the plan's table does not name (D-04 and D-207) need the orchestrator's answer; I did not edit them, since my boundary is rows 1 to 8.

## Questions

### Q1. D-04 does not allow the page memory the plan gives the hint tracker. Does the foundation step add it to D-04?

- Where: `foundations/decisions.md:59`, D-04, second paragraph: the browser view draws the game "only from the game state, [...] and from the memories of the page, none of them in the game state or the save: [a closed list] and, for what one screen alone shows, the state of that screen's own component (D-407)".
- Against it: Choice C21 and Slice 8 ("The tracker keeps in the page's memory alone which hints stood and which moments began"). That memory is shared by several screens and is not on D-04's list.
- Passages of what was accepted that need it: task *To do* 3, "Podpowiedź liczy się jako pokazana, gdy kończy się jej chwila albo gracz ją zamknie, i tylko wtedy, gdy choć raz stała na ekranie; do tego czasu gracz, który zszedł z ekranu jej miejsca i wrócił, widzi ją znowu."; *To do* 4, "w oknie reguły, od chwili, gdy gracz wybierze w nim czynność wytwarzania, zapalania albo zasilania ogniska — jakkolwiek nazywa się jej cel — aż okno zamknie"; Choice C21, "A reload empties the page memory".
- a) (recommended) Add to D-04, as the second sentence of its third paragraph (the one on the blow marker; D-04 then has about 522 words): "For the hints of the tutorial (D-482) the browser view also draws from a memory of the page, in neither the game state nor the save, of which hints have stood on the screen without yet counting as shown and of which moments of hints, once begun, still last, and it passes a hint that comes to count as shown to a function of the simulation." To its *Verification*, complies: "a hint that stood remembered by the page until its moment ends, and standing again after the player leaves the screen of its place and returns"; violates: "the start of a hint's moment, or that a hint stood without yet counting as shown, written into the game state or the save". Cost: one sentence and one pair; cheap to undo. The sentence a test quotes in that paragraph stays word for word. Weak point: D-04, the entry on what the game is built with, grows by one more memory of one feature.
- b) Keep those facts in the game state. D-04 stays, but Choices C5 and C21 and Slices 2, 7 and 8 change, and the saved game holds more fields; undoing it costs another version of the save.
- c) Leave D-04 as it is. No work now; the code of Slice 8 goes against a current decision and the review of the change finds it.

### Q2. D-207 lists the moments at which the game saves, and a hint marked shown by the end of its moment is none of them. Does the foundation step add it?

- Where: `foundations/decisions.md:3971`, D-207: the game saves "right after each change of it the player makes [...], right after a manual map run ends [...], right after a reading of the clock or a catch-up whose result ended map runs of earning loops [...], every 30 real seconds while a manual map run passes, and once more when the page becomes hidden"; its *Verification* holds "a reading that changes the state without ending one sending nothing".
- Against it: Slice 8, "a mark goes through `act`, so it is a moment of saving". A moment that ends at a reading (hint 6 when the chill ends) then sends a save at an occasion D-207 does not list; the mark is no change the player makes.
- a) (recommended) Add to D-207 a paragraph of its own (its first paragraph already has three sentences): "The game also saves the game state right after a hint of the tutorial (D-482) comes to count as shown.", with *Relations* `derives from D-482` and a temporary pair, complies: "the end of the chill at a reading marking the hint at the cold shown and sending one save"; violates: "a hint marked shown that no save carries until the player's next act". Cost: one sentence; a few more save requests in a first game; cheap to undo. Weak point: a save that no act of the player caused.
- b) The mark is no moment of saving and travels with the next save. D-207 changes nothing for it, but a closing by "✕" is a change the player makes and still saves at once under D-207, Slices 7 and 8 need two ways of marking, and a hint whose moment ended while game time stands can come back after a closed tab whose last save was lost, against D-482 ("does not come back").

## Files and commits

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 183 | 41 |

Commit `f698edb4fba5faea8be8b115a88d500d69a63757` on `task/samouczek`.

The new decision is **D-482**, in a new section of the log, `## Tutorial` ("How the game teaches a new player."), opened after the last section and before the withdrawn numbers; no existing section covers its topic. The request that adds the entry names that section.

## Entries

No precedence between decisions is recorded.

| Entry | Mark | Meaning (EN) | Znaczenie (PL) |
|---|---|---|---|
| D-482 (new, plan row 1) | the cycle's: the projected sentence and *Rationale*, plus Settlements rows 1, 2, 7, 8, 9, 11; *Scope* `browser-view · simulation` differs from the projected one (C1); *Relations*, *Verification*, *Rejected* by the writer from the rows' sources | The game teaches with short hints at their places, from the game's data, with no path and no advice; a hint stands through its moment or until closed, once per game as the save holds it, counts only once seen, returns after the player brings hints back, lies over the screen moving nothing, and is corrected by the change that makes it untrue. | Gra uczy krótkimi podpowiedziami w ich miejscach, z danych gry, bez ścieżki i bez rad; podpowiedź stoi przez swoją chwilę albo do zamknięcia, raz na grę (pamięta to zapis), liczy się dopiero, gdy stała na ekranie, wraca po przywróceniu, leży nad ekranem i niczego nie przesuwa, a zmiana, która czyni ją nieprawdą, ją poprawia. |
| D-313 (row 2) | the cycle's: Settlements row 4, plus "its words in the game's data (D-18)" (*To do* 5, plan row 2) | Whenever "Dodaj regułę z tym" is disabled, a reason from the game's data stands at it. | Przy wyłączonym „Dodaj regułę z tym” zawsze stoi powód z danych gry. |
| D-450 (row 3) | the cycle's: Settlements row 5, plus the rate of the return being the map run's character's (*To do* 6, plan row 3) | A click on the health cell opens, as for the other cells, what lowers health, how fast, and how fast it comes back for this character. | Kliknięcie komórki zdrowia otwiera, jak przy innych komórkach, co obniża zdrowie, jak szybko i jak szybko wraca u tej postaci. |
| D-337 (row 4) | the cycle's (accepted by the orchestrator as following from row 5) | The health cell is a button like the other three and still shows the blow. | Komórka zdrowia jest przyciskiem jak trzy pozostałe i nadal pokazuje cios. |
| D-44 (row 5) | the cycle's | The health cell is of the kind of the cell button, and every hint is drawn from one shared control, the hint frame. | Komórka zdrowia jest rodzajem przycisku komórki, a każdą podpowiedź buduje wspólna kontrolka, ramka podpowiedzi. |
| D-280 (row 6) | the cycle's: Settlements row 3, plus "of every account" and the place after „Wyślij ponownie”, right above „Wyloguj” (*To do* 4, plan row 6) | The menu "Konto" has "Pokaż podpowiedzi od nowa", which brings back every hint. | Menu „Konto” ma „Pokaż podpowiedzi od nowa”, które przywraca wszystkie podpowiedzi. |
| D-285 (row 7) | the cycle's: Settlements row 10, plus `text-secondary` and "never disabled" (*To do* 4, answer to question 10) | After that click the menu stays open with a sentence saying the hints will come back. | Po tym kliknięciu menu zostaje otwarte ze zdaniem, że podpowiedzi wrócą. |
| D-40 (row 8) | the cycle's | `window-frame` also frames a hint. | `window-frame` to także ramka podpowiedzi. |

Plan row 9 is no entry.

### Added binding text, word for word

- D-313, new paragraph: "Wherever the button is disabled, in the band or in the end-of-run window, a reason for it stands at the button for as long as it is disabled, its words in the game's data (D-18)."
- D-450, first paragraph, now: "A click on the cell of temperature, satiety or nature energy (D-337) opens, right under the four cells and above the backpack, the explanation of its value — its threshold, what happens to the character below it and how fast the value changes, with the numbers of the game's data — and moves down what stands under it, and a click on the health cell opens the explanation of health in the same way; a second click on a cell closes its explanation, and a click on another of the four cells switches to that cell's explanation, so that at most one explanation stands open. The explanation of health says what lowers health and how fast, and how fast health comes back, with the numbers of the game's data, the rate at which it comes back being that of the map run's character (D-387)."
- D-337, changed sentence: "The cells of temperature, satiety and nature energy are buttons that open the explanation of their value, and so is the health cell, which also shows a creature's blow, as D-450 gives; the cell whose explanation stands open and the cell under the pointer show the name of their value in `text-strong`, their background unchanged."
- D-44: "The health cell is of that kind too (D-337)." and, as a new paragraph, "The screens build every hint of the tutorial (D-482) from a shared control, the hint frame." *Relations* gains `derives from D-482`.
- D-280, new paragraph: "The menu „Konto” of every account holds the button „Pokaż podpowiedzi od nowa” too, after „Wyślij ponownie” where that button stands and right above „Wyloguj”, which stays last, and the button brings back every hint of the tutorial (D-482)." *Relations* gains `derives from D-482`.
- D-285, new paragraph: "After a click on „Pokaż podpowiedzi od nowa” (D-280) the menu stays open too, and „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” stands under that button in `text-secondary` until the player closes the menu; the button is never disabled."
- D-40, the sentence on `window-frame`, now: "`window-frame` means that this block is a window lying over the screen beneath it, the frame of a hint (D-482) or a rule's or rule group's window (D-288), at a contrast ratio of at least 3:1 against the colours it touches (D-42)."

### Added pairs, word for word

Each is written until a later test of this change holds its part (13a/16 for D-313; 13b/15 for D-280 and D-285; 17 to 19 for D-450 and D-337; 5 and 6 for D-40 and D-44; 2, 4 and 7 to 14 for D-482). The return step removes what a test holds and writes the clause `tests:` (plan row 2 says D-313's *Verification* "gains its test"; the clause cannot stand before the test does). In D-482 the parts on a hint's advice and on a change correcting an untrue hint will have no test, so that part of its pair stays.

- D-482, complies: "a hint on the cold read from the game's data and standing in a frame over the screen at the cell of temperature while the character is chilled, nothing under it moving; a hint the player closed, or one whose moment ended after it stood, held in the game state as shown and standing neither at another character's map run nor on another device; a hint whose moment passed while the end-of-run window covered its place standing at its next moment; after the hints are brought back, the hint on the campfire standing in the window of a rule at a pick of „Zapal — ognisko”; a change that adds a source of warmth correcting in the same change the hint that says what warms". violates: "a hint that reads „Dodaj pierwszą regułę: Zawsze → Eksploruj”; the words of a hint written in the code of a screen; a next hint standing only once the player did what the one before told; the hints shown kept in the browser's storage, so that they return on another device; a hint counted as shown for each character apart; a hint counted as shown though it never stood; a brought-back hint on the campfire that waits for a band of discovery that does not come again; a hint set in the flow of the page, pushing down the body row; a change that makes a hint's sentence untrue and leaves it".
- D-313, complies: "in a copy with no rule group, the button of the band disabled with „Program nie ma grupy reguł — dodaj ją przyciskiem „+ dodaj grupę”.” at it, and the button of the end-of-run window disabled with a reason at it too, both read from the game's data". violates: "the button disabled with nothing at it that says why; a reason that goes while the button stays disabled; the words of the reason written in the code of a screen".
- D-450, complies: "a click on the health cell closing the explanation of satiety that stood open and opening under the four cells what lowers health and how fast, with the numbers of the game's data, and, for a character with a bought rank of „Szybkie gojenie”, that character's own rate at which health comes back". violates: "a health cell that opens nothing; the rate of the data alone given to a character with a bought rank of „Szybkie gojenie”; the explanation of health standing open beside that of satiety". „and the health cell opening none” left the clause `tests:`.
- D-337, appended, complies: "the health cell a button, framed as the cell of satiety is, that opens the explanation of health". violates: "the health cell drawn as no button, a clear frame holding its place among the three others". The words on the health cell left the clause `tests:`.
- D-280, appended, complies: "the menu „Konto” of an account with the owner role holding „Panel właściciela” after the address and, among its buttons, „Pokaż podpowiedzi od nowa” right above „Wyloguj”, and a click on it bringing back the hints already shown and those the player closed". violates: "„Pokaż podpowiedzi od nowa” standing under „Wyloguj” or missing from the menu of an account with a confirmed address; a click on it that leaves a hint the player closed gone for good".
- D-285, appended, complies: "a click on „Pokaż podpowiedzi od nowa” leaving the menu open with „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” under the button in `text-secondary`, and a second click on that button taken as the first". violates: "the menu closing at a click on „Pokaż podpowiedzi od nowa”; that button disabled once the hints are brought back".
- D-40, appended, complies: "a hint of the tutorial lying over the screen with its frame in `window-frame`". violates: "a hint of the tutorial framed in `divider`, so that it reads as a part of what lies under it, or in the colour of its text".
- D-44, appended, complies: "the health cell made with the shared button of a cell of the body row; every hint of the tutorial drawn with the shared control of the hint". violates: "the health cell made as a frame or a button of the screen's own; a screen that draws a hint of the tutorial in a frame of its own".

*Rationale* sentences were added to D-40, D-44, D-280, D-285, D-313, D-337 and D-450, and ways of the rows' sources to *Rejected* of D-280 (question 5), D-285 (question 10), D-313 (question 3) and D-450 (question 2).

## Checks

| Command | Exit | Result |
|---|---|---|
| `grep -rnoE 'decision: D-(313\|450\|337\|44\|280\|285\|40\|42) "[^"]{0,70}' tests` | 0 | the quotes at risk listed |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` (first writing) | 1 | 4 errors: the 2 quotes below; D-40 at 650 words and D-44 at 611 (at most 600) |
| same, after shortening D-44 and a first rewording of D-40 | 1 | 3 errors: the 2 quotes; D-40 at 601 words |
| same, after the second rewording of D-40 | 1 | 2 errors: the 2 quotes |
| `python -B .the-way/elements/common/foundation_check.py` (without the switch, before and after the commit) | 1 | the same 2 errors only |

Quotes the check reports, both on the changed sentence of D-337:

- `tests/view/body-row.test.mjs:553` (Slice 17)
- `tests/view/shared-controls.test.mjs:899` (Slice 18)

No quote of D-450 breaks, so Slices 17 and 18 find fewer to bring along than the handoff expected. `tests/view/body-row-cells.test.mjs:275` and `tests/view/body-row-explanation.test.mjs:183` quote only the unchanged start of the D-337 sentence and still stand, though their cases say the old thing.

Not run: `npm test` and any whole suite (handoff); no focused test file, since no check beyond the foundation check bears on an entry; `check_instructions.py`, no instruction file being changed.

## Own-work check

Requirement most likely unmet: every sentence a test quotes stays word for word while the new text fits the log's limits. Check: the foundation check. It failed twice on the word limit (exit 1, above) and the final runs (exit 1) show only the two expected quotes. D-40 now stands at exactly 600 words and D-44 at 599: any further sentence in either, a fix from review included, needs words taken out.

No walk: the change alters no behaviour of the running product; it writes foundation entries only.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| D-450's first sentence is extended after its quoted part ("and a click on the health cell opens the explanation of health in the same way"; "a cell", "the four cells") | rewriting its opening to name four cells: eight quotes break, two of them in `tests/view/body-row-clothing.test.mjs:104` and `:113`, which no slice owns | a longer sentence; rewording it later means bringing those quotes along |
| D-337 keeps the quoted start and adds "and so is the health cell" | "The cells of temperature, satiety, health and nature energy are buttons": two more quotes break | wording only |
| D-40 names the hint inside the `window-frame` sentence, shortened to "a hint (D-482) or a rule's or rule group's window", after the part a test quotes | a sentence of its own: D-40 stood at 600 words, its limit | a terse phrase; a hint is called a window by that sentence |
| D-40 says nothing of D-279 (a frame at a text takes the text's colour): the hint's frame is read as the frame of a window, as the rule window's is | a clause "no frame at a text in the sense of D-279": no room under the limit | a reviewer may ask which of D-279 and D-40 holds for the hint frame |
| D-44 names the control only as "the hint frame", without its text and „✕” | the longer sentence: over the limit | the parts of the frame stand in the styleguide alone |
| D-482 derives from D-18 only | also D-119 and D-206: it serves neither | one link |
| No glossary entry for „hint” (C17): I hold that right; D-348's "hint of a move" is another, internal use, and other entries say "hint of the tutorial (D-482)" or cite D-482 | a glossary entry | none |
| The reach of keyboard and mouse under a frame (*To do* 1, last paragraph) is not in D-482, which carries the rows the handoff lists; it goes to the styleguide (Slice 1) | a fifth paragraph of D-482 | the rule stands in the guideline alone |

## Reaches beyond the dispatch

- `.the-way/elements/decisions/skill/{read,decide_entry}.md`, `template.md`, `examples.md`, `elements/common/{way_of_working,rules}.md`, and WAY-03 of `.the-way/foundations/decisions.md`: the reading the element's skill asks for. Of the-way's glossary only the headings.
- `foundations/decisions.md`: a search of the foundation (step 2) for the tutorial, hints, the menu, `window-frame`, the health cell, page memory and moments of saving; D-04, D-43, D-47, D-207, D-279, D-387 and D-407 read whole; D-42 (its binding sentences, *Scope* and *Based on*) and D-212 (its binding sentences) in part; D-97, D-157 and the others the search showed by the matching line alone; the lines of D-334's *Rationale* on one height, and the section headings of the log.
- `foundations/invariants.md`: design-token-contrast, the line naming `window-frame`.
- Plan: *Coverage* and the sections of Slices 1, 3 to 10 and 17 to 19, to see what later slices expect of the entries' wording and which test files they own.
- `tests/`: the full lines of the quotes of D-40, D-44, D-337 and D-450.
- A search of the repository outside `foundations/` for the places stating what changed.

## Working copies

`.runs\foundation\` (scripts that made and counted the edits, outputs of reads and checks): removed.

## Other places that state what changed

Searched for: "health cell", „komórka zdrowia”, `window-frame`, "which is no button", „Wyloguj” lists of the menu, "three are buttons". Named only; none changed, all outside my files save the first two:

- `foundations/decisions.md:5143`, D-42: "`window-frame`, the frame of the window of a rule or of a rule group" no longer names every frame in the role. C2 leaves it.
- `foundations/invariants.md:500`, design-token-contrast: the same gloss. C2 leaves it; the docstring `tests/invariants/test_design_token_contrast.py:4` repeats it.
- `foundations/decisions.md:59` (D-04) and `:3971` (D-207): see Questions.
- `guidelines/styleguide-browser-view.md:25`, `:202` (`window-frame`), `:942` to `:961` (the menu „Konto”), `:1820` to `:1824` and `:1911` (the health cell no button); Slice 1.
- `src/browser/view/body-row-cells.tsx:163` and `:202`, `src/browser/view/body-row.ts:279`: the health cell no button; Slice 19.
- `tests/view/body-row-cells.test.mjs:271` to `:273`, `tests/view/body-row-explanation.test.mjs:5` and `:182`, `tests/view/body-row.test.mjs:553`, `tests/view/shared-controls.test.mjs:896` to `:899`: the same; Slices 17 and 18.

## Unread material

none

## Searches not found or unclear

- The plan's *Foundation entries* names neither D-04 nor D-207, which its Choice C21 and Slice 8 collide with (Questions).
- Plan row 2 says D-313's *Verification* "gains its test", while the decisions' skill gives a temporary pair until the test stands; I wrote the pair.
- The handoff expects the quotes of D-450's first sentence to break and to be brought along by Slices 17 and 18, but those slices do not own `tests/view/body-row-clothing.test.mjs`, which quotes it twice; the wording chosen keeps those quotes.
