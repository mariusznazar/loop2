# Report — the plan's Foundation entries, rows 1-6

- **Status:** done
- **Commit:** d9e94e4f410c073a34f21102b3926f4dc0e51180 on ec7115de
- **Files:** `foundations/decisions.md` +77 −24; `tests/craftsman-sprites.test.mjs` +1 −1 (the line `decision:` alone)
- Rows 7 and 8 of the plan are not written; they belong to Slice 10.

## Entries

| Entry | Mark | Plan row | Meaning | Znaczenie |
|---|---|---|---|---|
| D-710, new, section *Scene* | `the cycle's`; it holds row 1 of *Settlements to record* whole | Foundation entries, row 1 | A movement is described in the data apart from the drawing, so one description moves every character; the entry also says what the description gives and how the movement fits the time it gets. | Ruch jest opisany w danych osobno od rysunku, więc jeden opis porusza każdą postacią; wpis mówi też, co opis podaje i jak ruch mieści się w danym mu czasie. |
| D-711, new, section *Scene* | `the cycle's` | Foundation entries, row 2 | The scene puts the figure together from its part drawings by whole pixels and quarter turns, treats it as one figure, and loads those drawings only when the data play a described movement. | Scena składa postać z rysunków części, przesuwając je o całe piksele i obracając o ćwierć obrotu, traktuje ją jak jedną figurę i wczytuje te rysunki dopiero, gdy dane grają ruch z opisu. |
| D-18, one sentence added | `row 2` | Foundation entries, row 3 | A new movement comes by a change of data alone, with no exception for one action in the scene's code. | Nowy ruch postaci dochodzi samą zmianą danych, bez wyjątku dla jednej czynności w kodzie sceny. |
| D-317, one sentence added | `row 3` | Foundation entries, row 4 | Each description names the image its movement stands on under reduced motion. | Opis każdego ruchu wskazuje obraz, na którym ruch stoi, gdy system ogranicza ruch. |
| D-271, changed | `the cycle's`; it holds row 4 whole, and the fixed wording of the task word for word | Foundation entries, row 5 | Only a missing movement is drawn from a kept pack figure, the craftsman's outfit being the one exception until the human chooses its own drawing. The cycle's part: arms and armless bodies are drawn from the character's own frames in its own colours. | Do postaci z paczki dorysowuje się tylko brakujący ruch, a jedynym wyjątkiem jest strój rzemieślnika, dopóki człowiek nie wybierze jego własnego rysunku. Część cyklu: ręce i tułowie bez rąk powstają z klatek tej samej postaci, w jej kolorach. |
| D-550, one word added to a sentence, two lines of examples | `the cycle's` | Foundation entries, row 6 | Siedziba, Postać and the scene show a *standing* figure from the same files; a described movement may be put together in code. | Siedziba, Postać i scena pokazują *stojącą* postać z tych samych plików; ruch z opisu wolno składać w kodzie. |

D-271: `task/wlasny-mag-i-wilk` had not written the fixed wording (its D-271 was read at the branch's tip, 5d1e5fa2), so it is written here.

## Precedence recorded: D-710 narrows D-316 and D-319

D-316 gives the scene's movements a beat that does not follow the pace, and D-319 changes the frames of a walk every 160 ms at every pace. What the human's side accepted gives the outcome (task, *To do* 1):

- „Rytm ruchu i to, czy się powtarza, stoją w jego danych. Ten, kto gra ruch, może dać mu mniej czasu, na przykład w krótkiej turze walki: wtedy cały ruch idzie szybciej, a nie urywa się w połowie. Gdy czasu jest więcej, ruch nie zwalnia.”
- „W drodze grają na przykład „Eksploruj”, „Wędruj” i „Idź”, bo dla nich droga jest czynnością.”

The walk of 640 ms itself stays as D-319 gives it.

## Checks

| Command | Exit code |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`, on the base | 0, 0 errors |
| the same, before the commit and after it | 0, 0 errors |
| `node --test tests/craftsman-sprites.test.mjs` | 0, 18 pass |
| `npx prettier --check tests/craftsman-sprites.test.mjs` | 0 |

Not run: the foundation check without the switch, since two invariants of task 2 have no test here yet; the full suite, which is the cycle's.

**Own-work check.** The likeliest miss was the fixed wording of D-271 or a limit of the template. The foundation check compares the test's quotation of that sentence with the entry and counts sentences and words; it showed no error.

The change alters no behaviour a user sees: it changes decisions and one comment.

## For the orchestrator

- **The plan's line ranges into `foundations/decisions.md` have moved.** New ranges: D-18 299-328 · D-532 443-459 · D-550 460-476 · D-271 5540-5682 · D-600 6070-6088 · D-349 12764-12843 · D-316 13580-13714 · D-317 13715-13811 · D-319 13863-13898 · D-322 13962-14037 · D-415 14137-14153 · D-552 14186-14202 · D-710 14231-14249 · D-711 14250-14268. Handoffs of the slices need these.
- **The pairs of examples stand in for tests of later slices.** The slices that write tests for D-18, D-317, D-271, D-710 and D-711 add their lines `decision:`; the return step then names them under `tests:` and takes out the part of each pair a test holds.
- When task 5 brings the craftsman's own drawing, it removes the sentence „Until the human chooses …” and the test's quotation of it.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| *Rejected* reads `unknown` in D-710 and D-711 and for each added sentence | the rejected ways of the spec — the decisions' template lets in only ways a row's source or a statement of the human keeps | the weighed ways are found only in the spec, which goes with the cycle |
| D-710 says that the movements the sheets hold stay on those sheets, beside the general sentence | leaving it out — the first sentence would then read as if standing and running had to be described too | a later task that describes one of them changes this sentence |
| No glossary entry for „described movement” | an entry — D-710 says what it is, and each other use cites D-710 or D-711 | one entry more later |
| D-316, D-319, D-349 and D-552 are not edited | a pointer in each — a relation stands only in the entry that depends on the other | none seen |

## Other places that state what changed

Searched over the files git lists, without `.the-way`: „same (picture) files”, „tych samych plików”, „outfit drawn by hand”, „layer of clothing”, „put together in code”, „change of data alone”, „samą zmianą danych”, „base character”, „reduced motion” and „ograniczeniem ruchu” with first / pierwsza, „outfit”, „same drawing/figure/sheet”, „new movement”, „nowy ruch”; and every reference to the changed decisions.

- Changed: the quotation of D-271 in `tests/craftsman-sprites.test.mjs:135`, as the plan says. The second quotation of that paragraph, line 162, still holds.
- Named only: `guidelines/styleguide-browser-view.md:1738` says that the gathering mage stands under reduced motion on the first frame of its sheet. It stays true, since the bend stays on its sheet; Slice 14 edits that file and may set the new rule beside it.
- `README.md:32` says that the picture band draws its characters from the same files as the scene, and that the craftsman's outfit is drawn by hand. Both stay true; Slices 3 and 4 add the new files there.
- Repeated code taken over: none.

## Reaches beyond the dispatch

- D-316, D-319, D-349, D-532, D-539, D-552, D-600, D-415, D-540, D-555 in whole or by their binding sentences — to look for collisions and for what derives from the changed decisions. D-532 allows the scene to keep how far a movement has gone, so nothing there changes.
- The index of the section *Scene*, by `decision_index.py`; the pinned `WAY-03`, which the element's examples name.
- D-271 at the tip of `task/wlasny-mag-i-wilk`, for row 5.

**Working copies:** `.runs/foundation/` of this worktree held the edit script, the index and a check output; removed.

**Unread material:** `spec.md`, decision 11 (the checked list of actions) and *Left to the maker*, and decision 12; the slices of `plan.md`, searched only for their mentions of the entries.

**Searches not found or unclear:** none.

## Examples added, word for word

D-18: complies „a movement given to an action by rows of the data of movements (D-710), the code of the scene unchanged”; violates „a condition in the code of the scene that picks a movement for one action by its name”.

D-317: complies „a blow whose description names the image of the raised arm as the one it stands on”; violates „a movement described with no image for reduced motion, the scene taking its first one”.

D-271: complies „the sleeve of the mage redrawn from its own frames as an arm that a described movement moves”; violates „the craftsman drawn by the game, in a movement of its sheets, as a body with a layer of clothing over it” (made exact), „the running of the mage drawn anew by the maker while the pack's sheet of it stays in the game”, „an arm of the craftsman in a colour its sheets do not hold”.

D-550: complies „the figure of a described movement, which Siedziba and Postać never show, put together in code from its part drawings (D-711)”; violates „a standing figure of the scene put together in code while Siedziba shows it from a file” (made exact).

D-710:

- complies: one description of a blow that moves the mage and the craftsman, and with them an archetype added later that brings its drawings alone; the same blow played with a stick and with a spear, the data of each giving the thing; a movement of eating that passes whole at 16×, faster than at 1×, and at 1× stands on its last image until the eating ends; a movement that repeats keeping its rhythm at every pace
- violates: a movement written once for the mage and once for the craftsman; a blow cut off half way because the time given to it is over; a movement slowed down to fill a longer action; a movement that says nothing of when it plays playing on the way

D-711:

- complies: the shadow of a raised arm falling from the line the figure stands on; the glow of Otulina under the far arm as under the body; the badge standing still while the character jumps; a stick turned with the hand by a quarter turn, all its pixels equal, also where the figure faces left; a wolf whose frames hold no pose of a dodge looking as it does with no movement; the scene asking for no picture of an arm while no row of the data plays a described movement
- violates: an arm or a held thing turned by 30 degrees; an arm casting a shadow of its own from farther away than the body; a character drawn with no arm because its figure has no drawing of the arm the movement names; a weapon painted into the drawing of an arm; the badge rising with a raised hand; the part drawings loaded by a game whose data play no described movement

