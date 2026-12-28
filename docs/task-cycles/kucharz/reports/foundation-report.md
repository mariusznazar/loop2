# Foundation report — Kucharz, rows 1-17 of *Foundation entries*

- **Status:** done with concerns
- **Commit:** 8d90dd40, on `task/kucharz`
- **Files:** `foundations/decisions.md` +138 −103 · `foundations/environment_facts.md` +12 · `foundations/invariants.md` +1 −1
- **New numbers:** D-1016 (the lantern) and D-1017 (what the meeting of the cook brings). Where another branch merges first, renumber these two and every reference to them in `foundations/decisions.md`.

## Entries

| Plan row | Entry | Mark | Meaning in English | Po polsku |
|---|---|---|---|---|
| Foundation entries, row 1 | D-560 | row 1 and projected; the paragraph on the lighting on a map is the cycle's | Every archetype with no nature energy lights a campfire with a lantern, in 5 minutes for 2 sticks; the craftsman alone strikes the flint; at the camp the lantern comes from the chest. | Latarenką rozpala ognisko każda postać bez energii natury, a krzesiwem tylko rzemieślnik; w obozie latarenka idzie ze skrzynki. |
| Foundation entries, row 2 | D-479 | row 2 | Making the lantern grows „Rzucanie czaru Płomyk”, so the mage alone makes it. | Zrobienie latarenki rozwija „Rzucanie czaru Płomyk”, więc robi ją tylko mag. |
| Foundation entries, row 3 | D-1017, new; D-121 names it | the cycle's: row 3 did not fit D-121 | Meeting the cook brings the lantern and its lighting; the first such lighting brings „Zasil” and not „Energia natury”. | Spotkanie kucharza odsłania latarenkę i rozpalanie nią, a pierwsze rozpalenie odsłania „Zasil”. |
| Foundation entries, row 4 | D-1016, new | projected, word for word | The mage makes the lantern of 6 sticks, 2 fibres and nature energy; it has 360 minutes, loses one a minute on a map, none in the chest and 60 at a lighting at the camp. | Latarenka ma 360 minut: na mapie traci minutę na minutę, w skrzynce nic, a rozpalenie w obozie zabiera 60. |
| Foundation entries, row 5 | D-1004 | the cycle's | Lighting with a lantern works while the fire is out; a making that lacks nature energy stops the work with „brak energii natury”; what lacks something at its end gives and takes nothing. | W obozie brak energii przy wytwarzaniu zatrzymuje pracę z własnym powodem, a czynność, której na końcu czegoś brakuje, nic nie daje i nic nie zabiera. |
| Foundation entries, row 6 | D-992 | the cycle's | A camp program may hold „Rozpal latarenką — ognisko”, after „Skrzesaj — ognisko”. | Program obozowy może mieć „Rozpal latarenką — ognisko”, po „Skrzesaj — ognisko”. |
| Foundation entries, row 7 | D-290 | the cycle's | The action stands in „Ogień”, right after both „Skrzesaj”. | Czynność stoi w grupie „Ogień”, zaraz po obu „Skrzesaj”. |
| Foundation entries, row 8 | D-451 | the cycle's | The lighting needs a lantern in the backpack. | Rozpalanie wymaga latarenki w plecaku. |
| Foundation entries, row 9 | D-467 | the cycle's | The tile in the chest gives „Latarenka — {n}/360 min”; the backpack gives a count alone. | Kafel w skrzynce podaje minuty, plecak tylko liczbę sztuk. |
| Foundation entries, row 10 | D-469 | the cycle's | The lantern is kept piece by piece with one number, its minutes, is no tool and is never mended. | Latarenka jest osobną sztuką z minutami, nie jest narzędziem i nic jej nie naprawia. |
| Foundation entries, row 11 | D-471 | the cycle's | Its minutes are fixed: neither chance nor the maker moves them. | Minuty nowej latarenki są zawsze takie same, bez losowania. |
| Foundation entries, row 12 | D-120 | the cycle's | The data may keep an action for archetypes with no nature energy; for any other it is outside the repertoire. | Dane mogą zastrzec czynność dla archetypów bez energii natury. |
| Foundation entries, row 13 | D-380 | the cycle's | The lack of a lantern stands where „Skrzesaj” names that of the flint, after the sticks. | Brak latarenki stoi po braku patyków, tam gdzie brak krzesiwa. |
| Foundation entries, row 14 | D-344 | the cycle's | „Latarenka zgasła” stands in the kind „Świat”, in `text`. | „Latarenka zgasła” stoi w kronice w rodzaju „Świat”. |
| Foundation entries, row 15 | D-539 | the cycle's | A third script, run by hand, joins the parts of the cook. | Trzeci skrypt, uruchamiany ręcznie, składa rysunki kucharza. |
| Foundation entries, row 16 | `game-icons-chef-toque-title`, `game-icons-lantern-flame-title` | the cycle's | The pages name the icons "Chef toque icon" (Delapouite) and "Lantern flame icon" (Lorc). | Tytuły obu ikon na ich stronach. |
| Foundation entries, row 17 | `icon-credits`, *Rests on* | links alone, no mark | The invariant rests on the two facts too; its sentence is unchanged. | Niezmiennik opiera się też na tych dwóch faktach. |

Beyond the rows, found by the search and changed in `foundations/decisions.md`, each the cycle's:

- **D-640:** the own cook is composed of parts too. / Kucharz też jest złożony z części.
- **D-455:** the lighting with a lantern takes its sticks from the backpack and none from the gear. / Rozpalanie latarenką bierze patyki z plecaka, nie z wyposażenia.
- **D-318:** the character goes to the campfire at it. The decision otherwise says that it stays where it stands at every action it does not name. / Postać podchodzi wtedy do ogniska.

**For the return step.** Every new sentence of D-318, D-344, D-380, D-451, D-455, D-467, D-469, D-471, D-479, D-120, D-290, D-560, D-992, D-1004, D-1016 and D-1017 is named in *Verification* as unchecked, with a pair of examples, until the tests of the later slices hold it. Remove the part and the pair where a line `decision:` then holds the sentence.

## Quotations in the tests that no longer match

`python -B .the-way/elements/common/foundation_check.py` printed 31 errors, all of this one kind ("the quotation stands in no binding sentence of"). Every file is in the *Change* of Slice 1 or Slice 1b.

Slice 1:

- `tests/sim/camp-landing.test.mjs:135` — D-560
- `tests/sim/camp-pick.test.mjs:77`, `:239` — D-560
- `tests/sim/camp-programs.test.mjs:168`, `:234`, `:273`, `:510` — D-992
- `tests/view/camp-programs.test.mjs:147`, `:356` — D-992
- `tests/sim/flint.test.mjs:289` — D-451
- `tests/sim/hatchet.test.mjs:54` — D-469; `:145` — D-471
- `tests/sim/pieces.test.mjs:364` — D-469; `:123`, `:365`, `:508`, `:532`, `:564`, `:675` — D-471

Slice 1b:

- `tests/craftsman-sprites.test.mjs:118`, `:159` — D-539
- `tests/mage-sprites.test.mjs:484`, `:583`, `:584`, `:916` — D-539
- `tests/sim/saved-game-pieces.test.mjs:785`, `:807`, `:906`, `:927` — D-469; `:221`, `:573` — D-471

`tests/sim/saved-game-camp.test.mjs`, `tests/sim/catalog-wearables.test.mjs` and `tests/sim/data.test.mjs`, also in the *Change* of Slice 1, are not named by the check and stay as they are.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py`, before any change | 0 | 0 errors |
| the same, after the entries | 1 | the 31 quotations above and nothing else |
| the same with `--skip-test-citations` | not recorded (piped through `tail`) | 31 errors by its last line; the switch does not skip quotations |
| `python -B .the-way/instruction-files/check_instructions.py` | not recorded (piped through `tail`) | 0 error, 0 warn, 159 info |

The two icon pages and the two archived copies were opened, and each holds the title as its heading. No test was run: no product code changed.

**Own-work check.** The likeliest miss was the limits of a decision's length. Counted: D-121 has exactly 600 words and D-467 599, of 600 allowed. The check reports no excess.

**Walk:** none. The change alters no behaviour a user sees; it is text of the foundation alone.

## Concerns

1. **D-121 and D-467 are full.** The next sentence in either needs a part moved out first. This matters if `task/rzeczy-z-pieca` adds to them: a merge that joins both changes may pass 600 words.
2. **D-71, the order of a game minute, does not name the lantern.** It lists what each minute does, in a fight too. The task settles only that a lantern made in the run loses from the next minute, so its loss comes before the ending action takes effect. Its place beside the burning of the campfire is not settled, so nothing was written. Slice 11 does not read D-71. Proposed: Slice 11 reads it and reports the order it chose, and the return step writes it.
3. **Two entries stand before their files.** `icon-credits` rests on the facts of two icons that Slices 4 and 9 bring.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Row 3 in a decision of its own, D-1017, with D-121 naming it, as D-998 and D-958 stand | A sentence in D-121, which held 598 words | A number more in the log |
| In D-121 the two sentences that hand on to D-958 and D-998 joined into one with D-1017 | No pointer in D-121 | One sentence |
| Row 11 says that a number the data mark as fixed is not drawn, and names D-472, which already holds that exception and narrows D-470 and D-471 | An exception for the lantern alone | One clause |
| D-120 gains `narrows D-119`, whose sentence computes the repertoire from predispositions and branches alone | No relation | One link |
| The price of „Rozpal latarenką — ognisko” is not written; by the general sentence of D-363 it is „(2 patyki)” | A sentence that names the lantern in the price, as the flint is named | One sentence of D-363 and one word in the view |
| D-1016 keeps the projected words, and the 40 of nature energy stands in its *Rationale* | 40 in a binding sentence, which would change the accepted words | None: the data and their test hold it |

*Rejected* of the sentences the cycle wrote on its own reads "what was weighed is unknown". The descriptions of tests (`tests:`) of D-471 and D-640 were removed because their entries changed. For D-471 the names of its tests were compared with the description; the parts named as unchecked are those the old text named as such, and the lantern.

## Other places that state what changed

Searched: flint, krzesiwo, „Skrzesaj”, craftsman, archetypes, nature energy, piece by piece, recipe, own mage and own craftsman, in the binding sentences of `foundations/decisions.md`; flint, craftsman, krzesiwo and "two archetypes" in the glossary, the invariants and the part map; the script names, `D-560`, `D-992`, „Skrzesaj” and "both archetypes" in the files outside `foundations/`, `tests/` and `src/`.

Changed: D-640, D-455 and D-318, above.

Named only:

- `foundations/decisions.md`, D-71 — concern 2.
- `README.md:41` and `:47` — the own figures and the commands of their two scripts.
- `scripts/mage-sprites.mjs:21`, `scripts/craftsman-sprites.mjs:18`, `scripts/mage-materials.mjs:3` — comments that name two scripts.
- `guidelines/coding-node-script.md:22` and `guidelines/testing.md:606` — lists of files that hold the craftsman's script and test.
- `.claude/skills/loop2-scene-art/SKILL.md:207` and `:370`, with the copy in `.agents/skills/` — the mage and the craftsman as all the figures (Slice 6).
- `foundations/part_map.md:117` — row 18, Slice 3.

Code taken over: none.

## Reach beyond the dispatch

- Decisions read whole, as neighbours of the changed ones: D-22, D-27, D-61, D-119, D-128, D-206, D-308, D-363, D-416, D-470, D-472, D-474, D-541, D-542, D-720, D-957, D-958, D-993, D-998, D-1003, D-1005 to D-1011.
- `foundations/glossary.md:105-145`, for the terms repertoire and Understanding.
- The names of the tests that quote D-471, for its *Verification*.
- game-icons.net and the Internet Archive, for the two titles.

**Working copies:** `.runs/foundation/`, with the scripts that extracted, counted and edited the entries. Removed.

**Unread material:**

- `foundations/part_map.md`: searched, not read whole, though the element's method asks for it.
- The elements' `examples.md` and the entries they name: not read; the entries of this log served as the form.
- `plan.md`: *Foundation entries*, Slices 1, 1b, 7 to 15, 20 to 23, *Coverage* and *Choices*; the other slices not read.

**Searches not found or unclear:** none

## Open questions

None that holds up Slice 1.
