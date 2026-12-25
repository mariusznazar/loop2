# Foundation step — ubrania-na-postaci

- **Status:** done with concerns
- **Commits:** 47e564eb `docs: :memo: write the foundation entries of the clothes on the figures`
- **Files (added/removed):** foundations/decisions.md 47/80 · foundations/invariants.md 1/1 · tests/craftsman-sprites.test.mjs 1/1 · tests/mage-sprites.test.mjs 1/1 · tests/view/character-parts.test.mjs 2/2 · tests/view/character-screen.test.mjs 2/2 · tests/view/fight-coverage.test.mjs 1/1. In the tests only the quotations of lines `decision:` changed.

## Entries

Each decision that had a clause `tests:` in *Verification* (D-389, D-445, D-446, D-322, D-539, D-540, D-550) lost it and names the unchecked parts instead. Sentences earlier tasks wrote stay.

| Entry | Row of the plan | Mark |
|---|---|---|
| D-540 | Foundation entries, row 1 | the cycle's (row 2 and projected in part; the fight's turn comes from the spec) |
| D-539 | Foundation entries, row 2 | the cycle's (row 1 and projected in part; the whole bend sheet comes from the spec) |
| D-389 | Foundation entries, row 3 | projected |
| D-445 | Foundation entries, row 4 | projected |
| D-446 | Foundation entries, row 5 | the cycle's |
| D-322 | Foundation entries, row 6 | the cycle's |
| D-271 | Foundation entries, row 7 | projected |
| D-550 | Foundation entries, row 8 | the cycle's (the sentence is projected; the violating example is rewritten from the spec) |
| D-720 | Foundation entries, row 9 | projected |
| scene-picture-coverage | Foundation entries, row 10 | the cycle's ("for each archetype" comes from the spec) |

Meaning, one sentence each:

- **D-540.** EN: The figure wears the gear of the five places wherever it stands save the tutorial's window; outside the scene what its tiles show, in the scene what it has in the run, in a fight what the turn shown leaves. PL: Postać ma na sobie rzeczy z pięciu miejsc wszędzie, gdzie stoi, poza oknem samouczka; poza sceną to, co pokazują kafelki, w scenie to, co ma w wyprawie, a w walce to, co zostawia pokazana tura.
- **D-539.** EN: The scripts write the body, each place's starting clothes and each item as files of their own, the game lays them over one another, and the bend sheet stays whole. PL: Skrypty zapisują ciało, ubranie startowe każdego miejsca i każdą rzecz jako osobne pliki, gra kładzie je jedną na drugą, a arkusz schylania zostaje cały.
- **D-389.** EN: Each character of the picture band wears what it wears in the scene. PL: Każda postać na pasku obrazków ma na sobie to, co w scenie.
- **D-445.** EN: The figure on Postać wears the gear of the five places and changes at once. PL: Postać na ekranie Postać ma na sobie rzeczy z pięciu miejsc i zmienia się od razu.
- **D-446.** EN: The still picture is the first standing frame in what the tiles show, laid from layers. PL: Nieruchomy obraz to pierwsza klatka stania w tym, co pokazują kafelki, złożona z warstw.
- **D-322.** EN: The character falls and lies grey in what it wears, and a met archetype stands in its starting clothes. PL: Postać pada i leży szara w tym, co ma na sobie, a spotkany archetyp stoi w ubraniu startowym.
- **D-271.** EN: What the characters wear is among the game's own drawings. PL: To, co postacie noszą, należy do własnych rysunków gry.
- **D-550.** EN: All three places show a figure and what it wears from the same files. PL: Wszystkie trzy miejsca pokazują postać i to, co ma na sobie, z tych samych plików.
- **D-720.** EN: The data name a picture of each item worn at the five places, which enters the game with it. PL: Dane nazywają obraz każdej rzeczy noszonej w pięciu miejscach i wchodzi on razem z nią.
- **scene-picture-coverage.** EN: Each worn item names for each archetype a picture no other item names. PL: Każda noszona rzecz ma dla każdego archetypu obraz, którego nie ma inna.

## Added pairs, word for word (appended to the existing items of each pair)

The later slices' tests are to hold these parts; the return step removes what they hold. The D-550 rewrite and what no test comes to hold stay.

- D-540 complies: "a character that in its map run has lost a coat worn out, shown without it in the scene and with it on the screen Postać, whose tile still holds it; a „Załóż” of a fight seen on the character from the end of its movement". violates: "the figure on the screen Postać in other clothes than the tiles beside it show; a character dressed from the first turn of a fight in what it puts on in a later one; starting clothes that give warmth". Also "standing in the frames of its own idle sheet" became "standing in its own frames of standing".
- D-539 complies: "the materials of the mage and of the craftsman, those of the worn things among them, in their directories of `assets/sprite-sources/`, the finished files of their layers in `assets/sprites/`; ... a fur kaftan laid by the game over the body of the craftsman from a layer file of its own". violates: "a material that no script has joined in `assets/sprites/`, ...; a finished file that holds the mage already dressed in a worn item, drawn by the game in place of its layers".
- D-389 complies: "a character at the camp with a cap and a shield on its gear standing in the band with both, laid from the same layers of standing frames as in the scene". violates: "a character of the band in its starting clothes while its tiles hold a coat".
- D-445 complies: "the figure laid from the same layers of standing frames as that character in the picture band, with the pack just put on already on its back". violates: "the figure keeping a coat the player has taken off until the screen is entered again".
- D-446 complies: "the first frame of a strip of the standing frames laid from the layers, the strip drawn 336 by 84 px on Siedziba and 576 by 144 px in the header card, with the coat the character wears". violates: "the picture of a character whose tiles hold a coat standing in its starting clothes".
- D-322 complies: "the dead mage lying grey in the coat it wore, also where the death takes its gear; a met craftsman standing in its starting clothes in its frames of standing". violates: "the mage falling in its starting clothes after a death that takes its gear; a met archetype dressed in the coat of the character".
- D-550 complies: "a new archetype whose layer files of standing are the same files for the scene, the picture band and the screen Postać". violates: "a standing figure of the scene made of other files than Siedziba's".

*Rejected* gained: D-539 the two ways of the source of row 1, and `unknown` for the whole bend sheet; D-540, D-446 and D-322 `unknown` for their new sentences. *Rationale* sentences added in D-540, D-446, D-322; rewritten in D-539 as the task names.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` before the edit: exit 0; after the edit: exit 0, 0 errors; after the commit: exit 0, 0 errors. Run without `--skip-test-citations`.
- Words of binding sentences counted per paragraph and entry: all within 300 and 600 (D-322 is highest, 583).
- Not run: `npm test` and the five changed test files (only comment lines changed; the gate is CI's).
- Own-work check: that no binding sentence of an earlier task was lost or changed beyond the task. Read the word diff of foundations/: the only replaced binding words are those of D-539, D-446, D-322, D-550 and D-720 named above; the rest is added.

## Concerns and choices

- D-322 has 583 of 600 words: a later addition there needs a split.
- D-445 keeps the approved words "as in the scene (D-540)". Read alone, they could suggest the gear of a manual run; D-540 now says that outside the scene the tiles rule. Kept, since the sentence is projected.
- D-389 and D-445 keep "idle sheet" in their binding sentences: the spec keeps the sheets as a notion (D-710), while the file `*-idle.png` goes.
- D-539 "kaftans" became "worn things", and the sentence on the one parts file in the starting clothes became one per body, clothes and item. The alternative, leaving them, would be false after slice code.
- No new relation links were added to *Relations*.
- D-389's new sentence stands in its own paragraph (the first has 283 words).

## Other places that state what changed

Search: `git ls-files` without `.the-way` and `assets`, multiline `rg`, for the old phrases ("standing figure from", "parts in the starting clothes", "frames of its death sheet", "a frame of its idle sheet", "and a picture of each weapon", "starting clothes and the kaftans"); then files naming `kaftan`, `idle sheet`, `death sheet`, `-idle.png`, `-death.png`, `-parts.png`, without tests and foundations.

- Changed: the quotations in the five test files; the foundation entries above.
- Named only, outside my Change: the test title in tests/view/scene-timeline-moments.test.mjs:139 ("falls in the frames of its death sheet"); README.md; scripts/mage-sprites.mjs, scripts/craftsman-sprites.mjs, scripts/mage-materials.mjs; .claude/skills/loop2-scene-art/SKILL.md and .agents/skills/loop2-scene-art/SKILL.md; src/browser/ character-screen.css, character-portrait.css, styles.css, tokens.css, view/camp.tsx, view/character-portrait.tsx, view/character-figure.tsx, view/scene-timeline.ts, sim/data/figures.ts, scene.ts, items.ts, maps.ts. These are file-name matches; I did not read each hit, and some may be unrelated to what changed (items.ts, maps.ts).

## Reaches beyond the dispatch

`elements/common/way_of_working.md`, `rules.md`, the decisions element's `read.md` and `decide_entry.md` (named by the element's skill). No other reach.

## Working copies

.runs/foundation/ held two edit scripts, a word count script, a check output and a diff; all removed after this report.

## Unread material

- The tests of the changed decisions were not opened one by one to compare with the removed `tests:` descriptions; the unchecked parts were set from which binding sentences a line `decision:` quotes, and from the old entry's own unchecked list. The reviewer can check this.
- The invariants element's `template.md`, `decide_entry.md` and `write.md` were not read: one sentence was added to an existing invariant.

## Searches not found or unclear

- *Rationale* and *Rejected* of the definition's projected entries are not among my sources (only the binding sentences in task.md), so they were not carried over.
