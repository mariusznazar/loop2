# Report — foundation entries

**Status:** done with concerns

Concerns: the marks `projected` and `row <n>` hold only if the slices' tests take over the pairs of examples (see "Pairs of examples"); `journey-tiles` reads `test` and no test cites it until slice 1.

## Commits and files

Base b86c3c01cacb63d809c97eec47d8762b6be97f5a. Commit 56599971142205867245a8805225cf12a5b978f0 `docs: :memo: record the foundation entries of the world of a journey`.

| File | Added | Removed |
|---|---|---|
| foundations/decisions.md (new section `Journeys`, at the end) | 141 | 0 |
| foundations/glossary.md | 12 | 0 |
| foundations/invariants.md | 13 | 2 |

The request names the new section `Journeys`.

## Entries

`Foundation entries, row <n>` counts the rows of the plan's table from 1.

| Plan row | Identifier | Mark | Meaning (English) | Znaczenie (po polsku) |
|---|---|---|---|---|
| Foundation entries, row 1 | D-1163 | row 1 | Touching patches are of different lands and the camp is in the middle of a patch of Las. | Stykające się płaty to różne krainy, a obóz leży w środku płatu Lasu. |
| Foundation entries, row 2 | none (data) | row 2 | A patch is about 8 tiles wide. | Płat krainy ma około 8 kafelków szerokości. |
| Foundation entries, row 3 | none (data) | row 3 | The bounds of a land are the spread of its maps of today. | Granice krainy to rozpiętość liczb jej dzisiejszych map. |
| Foundation entries, row 4 | D-1164 | row 4 | A map keeps within the bounds only in what it gives, and on a journey every resource renews. | Mapa mieści się w granicach tylko tym, co podaje, a w podróży każdy zasób się odnawia. |
| Foundation entries, row 5 | D-1165 | row 5 | A tile draws from a half of the bounds that moves with the distance, full hardness from the 40th tile, never outside the bounds. | Kafelek losuje z połowy granic przesuwającej się z odległością, pełna trudność od 40. kafelka, nigdy poza granicami. |
| Foundation entries, row 6 | D-1166 | row 6 | Distance is the fewest steps and a way also leads over unrevealed tiles. | Odległość to najmniejsza liczba kroków, a droga prowadzi też przez kafelki nieodkryte. |
| Foundation entries, row 7 | D-1167 | row 7 | Nothing to gather lies on the camp tile. | Na kafelku obozu nie ma niczego do zebrania. |
| Foundation entries, row 8 | D-1168 | row 8 | The saved world holds the seed, the revealed tiles and the state of those alone that miss something. | Zapis świata trzyma ziarno, odkryte kafelki i stan tylko tych, z których coś ubyło. |
| Foundation entries, row 9 | invariant `journey-tiles` | row 9 | One seed gives one tile at one place in any order of discovery. | To samo ziarno daje w danym miejscu ten sam kafelek niezależnie od kolejności odkrywania. |
| Foundation entries, row 10 | glossary `land` | row 10 | A land is a pattern in the data from which a journey's tiles are made, not a region of maps. | Kraina to wzór w danych, z którego powstają kafelki podróży, a nie region map. |
| Foundation entries, row 11 | D-1160 | projected | A journey's world is hexagonal, unbounded, made as the character goes, by foreseeable rules and changing chances. | Świat podróży jest z sześciokątów, bez granic, powstaje po drodze, według przewidywalnych reguł i zmiennych szans. |
| Foundation entries, row 12 | D-1161 | projected | A land bounds numbers that journey tiles draw and its maps keep within; the lands are Las, Pustkowie and Martwa strefa. | Kraina wyznacza granice liczb dla kafelków i map; krainy to Las, Pustkowie i Martwa strefa. |
| Foundation entries, row 13 | D-1162 | projected | Farther from the camp the numbers are drawn nearer the hard end, the land's rules unchanged. | Dalej od obozu liczby losują się bliżej trudniejszego końca, zasady krainy bez zmian. |
| Foundation entries, row 14 | glossary `journey` | projected | A journey is one going out of a character into a world without bounds, until the player closes it. | Podróż to jedno wyjście postaci w świat bez granic, aż do zamknięcia go przez gracza. |
| Foundation entries, row 15 | `simulation-randomness` (changed) | the cycle's (no settlement row and no projected entry; the task's *Decisions in play* carries it) | The seed of a journey's world joins the allowed sources of random numbers. | Ziarno świata podróży dochodzi do dozwolonych źródeł losowości. |

## Choices (way rejected, cost if wrong)

- Rows 4 and 5 are decisions of their own (D-1164, D-1165), not paragraphs of D-1161 and D-1162: each can change on its own (the renewal; the half and the 40). Rejected: paragraphs in the projected entries, which would give entries that neither a row nor a projected entry carries whole. Cost if wrong: two entries to merge.
- D-1160: the projected *Rationale* is cut to its first sentence and *Rejected* reads `unknown`, because the rest of the rationale and the only rejected way concern the left-out sentence on a new world at every start. Project 7 adds them with that sentence.
- D-1161: the projected binding text without "and of the attacks of its creatures"; *Rationale* and *Rejected* whole.
- *Relations* of the projected entries (`TODO` in the definition) filled: D-1160 `none`, D-1161 derives from D-18 and D-1160, D-1162 derives from D-1161.
- `journey-tiles` derives from D-1168 (the rest is made again from the seed). `simulation-randomness` also derives from D-1168, so D-1168 names both invariants. Rejected: D-22 alone as its source, which says nothing of a journey's seed.
- D-1167 holds only the row: that the camp tile lies in Las and is revealed from the start (task, point 7) is in no row and not written there.
- The renewal rhythm of a journey tile (task, point 8, as D-67) is in no row and got no entry.

## Pairs of examples (word for word, D-1160 to D-1168)

Each entry reads that no invariant and no test checks it (D-1168: that none checks what the saved form holds) and carries a pair until a test of this change holds the sentence. The slices' tests carry the `decision:` lines; the return step removes what they hold. A pair that stays makes its entry `the cycle's` and is quoted under it in the request.

- D-1160 complies: "a tile of a journey's world made when it is first asked for, at any distance from the camp"; violates: "a journey's world with a width and a height, or one laid out whole before the first game minute"
- D-1161 complies: "a resource's stock raised on a map of Las together with the bounds of Las in the lands' data"; violates: "a map of Las given a temperature outside the bounds of Las; a journey with numbers of Martwa strefa of its own beside the land's"
- D-1162 complies: "a tile far from the camp drawing a lower temperature and a smaller stock of its land than one near it"; violates: "a land that suppresses one more skill far from the camp than near it"
- D-1163 complies: "the land of a patch drawn from the lands that none of the patches it touches has"; violates: "the land of each patch drawn from all the lands, so that two patches of Pustkowie touch"
- D-1164 complies: "a map of Las whose sticks do not renew, its other numbers within the bounds of Las"; violates: "a tile of a journey whose sticks never renew"
- D-1165 complies: "a tile 20 tiles from the camp drawing each number from the middle half of the bounds of its land"; violates: "a tile 60 tiles from the camp with a temperature below the bounds of its land"
- D-1166 complies: "the way to the camp taking the fewest steps, straight over tiles never revealed"; violates: "a way to the camp that goes round over revealed tiles alone"
- D-1167 complies: "the camp tile with no resource, on a seed on which the tiles beside it hold sticks"; violates: "the camp tile drawing its resources as any tile of Las"
- D-1168 complies: "a revealed tile from which nothing is missing saved by its place alone"; violates: "every revealed tile saved with its temperature and resources"

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`, exit 0, `0 errors`. It lists: `foundations/invariants.md:176: listed: simulation-randomness reads test and its sentence is changed by this change, while no file citing it changed (tests/sim/simulation-randomness.test.mjs): name it in the request, saying what the sentence now says`. The request names it; the sentence now also allows the seed of a journey's world.
- Not run: the check without the switch (it would report `journey-tiles` until slice 1 cites it); `check_instructions.py` (no instruction file changed); no test, no build (the boundary of this stage).

## Own-work check

Requirement most at risk: every settlement row written whole with no other meaning. Compared each row with its entry: row 4 keeps both halves (only what a map gives; every resource renews on a journey); row 5 keeps the moving half, the 40 tiles and the bound; row 8 keeps seed, revealed tiles and state of those alone that miss something. "Not yet renewed" (task, point 11) is read as part of "something is missing".

## Other places that state what changed

Searched, outside `.the-way` and `foundations/`, for the old wording of `simulation-randomness` (`camp seed the game`, `random number from`), and every file for `journey(s)` and `land(s)`.

- Outside my *Change*, for slice 1: `tests/sim/simulation-randomness.test.mjs:1-3`, the header comment quotes the old sentence of the invariant. Named only.
- The other hits of the seed search state D-22's sentence on the camp (unchanged) or the balance instrument's own rule.
- `journey` elsewhere is "player journey" / "public journey" (the *Not* of the new term); `land` elsewhere is the verb.

## Unread material

- The element examples (`examples.md` of decisions, invariants and glossary, and the entries they name): not read.
- The plan: not read; only the table in the handoff.
- The decision index: written with the section `Maps: their content, time and solving` and the part `simulation`, but not read through; read were the named decisions (D-18, D-22, D-24, D-25, D-26, D-58, D-67, D-104, D-120, D-206, D-325, D-464, D-1029) and lines of the headings found by word.
- The invariants whose *Part* names `simulation` or `every`: only `simulation-randomness` and `map-run-repeatability` read.
- Part map: the entries of `browser-view` and `simulation`. Glossary: whole.
- The search of the whole foundation (WAY-33) was made by words (journey, land, seed, camp), not by reading entry after entry.

## Reaches beyond the dispatch

- Project definition: the whole file read, to take the projected entries from it.

## Working copies

`.runs/foundation/` (decision index, the writing script, the check's output): removed.

## Searches not found or unclear

none
