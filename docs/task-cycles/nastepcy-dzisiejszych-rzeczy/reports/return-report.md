# Return step report

**Status:** done

**Commit:** `b22ce487`, 5 files changed, 19 insertions(+), 31 deletions(-). Not pushed.

## What no longer matched, and its correction

- **D-271, D-373, D-720:** the correction touched their binding sentences or *Verification* and left the clause `tests:`, and even lengthened it in two. The template asks for its removal at such a touch. I opened every test with a line `decision:` for the three, compared them with the descriptions, removed the clauses and named the part no test holds. This was a fault of my first pass.
- **D-271:** three phrases on files holding pixels alone left the pairs of examples, since the invariant `sprite-file-content` holds that for every sprite.
- **D-601:** *Verification* now names its unchecked part in words, the three forests among it.
- **D-720:** both pairs were about what tests hold (a prop of another resource, an action that only stands). One pair about the unchecked part takes their place.
- **Three tests** held a sentence of D-720 with no line for it, so the part read as unchecked. Each got its line: `fight-coverage` (the thing held in a fight, none where none is used), `scene-round` („Zbierz” stays), `scene-picture` (the character goes to the prop of its resource). No assertion changed.
- **`src/browser/sim/data/movements-branches.ts`:** its header said the plays give each action a movement of its own. It now says one for each action.

## Return step

- **Foundation compared with code:** D-271, D-364, D-373, D-601, D-720; D-27, D-315, D-316, D-317, D-318, D-349, D-366, D-389, D-415, D-600, D-622, D-640, D-710, D-792, D-832; invariants `scene-picture-coverage`, `sprite-credits`, `sprite-file-content`, `loop2-container-sprites`, `application-build-drawings`; facts `pixel-crawler-terms`, `cc-by-3-adaptation-credit` and the withdrawn `smoke-fire-particle-licence`; the parts `browser-view` and `simulation` and the external context of the part map. D-315, D-317, D-349, D-640, D-710 and D-792 were compared only by the passages the task quotes or a search gave. Corrected: the entries above. D-364 keeps its clause `tests:`, since only its *Rationale* changed.
- **Decisions written or changed:** D-271, D-373, D-601, D-720 in this step; with the correction also D-364
- **Invariants written or changed:** none in this step; with the correction `scene-picture-coverage` (the human, point 8 of the remarks) and `sprite-credits` (its *Rests on* alone; its rule is D-271's)
- **Environment facts:** none written: the new drawings come from no outside source. `smoke-fire-particle-licence` was withdrawn by the correction.
- **Glossary terms:** none
- **Part-map changes:** none in this step; the correction removed the row of Smoke & Fire from the external context
- **Projected entries written whole or in part:** none in this step. The text the task gives for D-373 already stood as its binding sentence.
- **Rows of *Settlements to record* written:** none; the task has no row. The answer to Q3 (a) stands in D-271, in *Rationale* and *Rejected*.

## Entries of this step

| Entry | Mark | English | Polski |
|---|---|---|---|
| D-271 | the cycle's (already so from the correction) | Names what no test holds: where pixels come from, the human's choice, what is drawn without a file, the colours of most effects. | Mówi, czego żaden test nie sprawdza: skąd są piksele, wyboru człowieka, rysowania bez pliku i kolorów większości efektów. |
| D-373 | the cycle's (already so) | Names one unchecked part: that the file and the 20 minutes stand in the data. | Niesprawdzone zostaje jedno: że plik i 20 minut stoją w danych. |
| D-601 | the cycle's (already so) | Names its unchecked part, the stay of the three forests included. | Mówi, czego nie sprawdza żaden test, w tym że trzy lasy zostają. |
| D-720 | the cycle's (already so) | Names the look of movements and things, telling them apart at 1×, and the beat of actions other than gathering as unchecked. | Niesprawdzone: wygląd ruchów i rzeczy, odróżnianie ich przy 1× i tempo czynności innych niż zbieranie. |

Pairs written in this step, word for word.

D-601, one example added to `violates`:

> the variants `a`, `b` and `c` of the forest removed because no map uses them

D-720, in place of the two pairs of the correction:

> - complies: a new resource dug from the ground and gathered in the movement of the moss, at a prop that shows what is dug; a new action at a furnace with the movement and the hammer of „Wytwórz”
> - violates: a new resource whose prop looks like another thing than the one it is gathered from; a new action of a fight whose movement differs from that of „Uderz” only by a beat a player does not notice at 1×

**Parts and their checks:**

| Part of a binding sentence written or altered | Held by |
|---|---|
| D-271: Pixel Crawler is the one pack still used | the table of origins in `icons` with the README (`sprite-credits`); that each origin is true: unchecked |
| D-271: its picture stays until the human chooses | unchecked |
| D-271: no further pack comes in | unchecked; a new file only has to be assigned an origin |
| D-601: the forests a, b and c stay | unchecked |
| D-601: Las keeps its present forest | unchecked |
| D-720: each resource names a movement and a prop of its own | `scene-picture-coverage` |
| D-720: resources may share a movement | a permission; nothing to hold |
| D-720: the character goes to the prop of its resource | `scene-picture`, „Zbierz walks the mage to the prop of its target” |
| D-720: every action outside a fight has a movement, named in the data, that enters with it | `scene-picture-coverage`; `doing-movements` |
| D-720: these actions may share a movement and a thing | a permission; nothing to hold |
| D-720: „Idź” and „Idź — ognisko” in the ordinary step, empty hands | `doing-movements` |
| D-720: a prop is in the hand and does not tell the target, save at „Opatrz” | `doing-movements` |
| D-720: told apart at 1× (the clause left the sentence outside a fight; it stays for a fight and for „Zbierz” and „Obchód”) | unchecked |
| `scene-picture-coverage`: uniqueness outside a fight taken away | no longer a rule (point 8) |
| `sprite-credits`: sentence unchanged | `icons` |

## Checks

| Command | Exit | Result |
|---|---|---|
| `node scripts/build.mjs` | 0 | |
| `node --test --test-concurrency=2` over ten files of `tests/view`: `fight-coverage`, `scene-round`, `scene-picture`, `doing-movements`, `gathering-movements`, `action-coverage`, `scene-props`, `icons`, `scene-marks`, `scene-timeline` | 0 | 232 pass, 0 fail |
| `npx eslint src/browser/sim/data tests/view` | 0 | |
| `npx prettier --check` on the four changed code files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | |

Not run: `npm test` whole, left to CI by the handoff, and the wider sets of the correction again, since this step changed only entries, comments and one file header.

## Searches and reading

Searched outside `.the-way`: the pack's name and author, fire, dust and things of a pack, own or unlike movements, frame counts, the names of the removed code and files, and every file of `assets/sprites/` for a use (none unused). After this step no stale statement was found outside *Rationale*, *Rejected* and earlier records.

**Unread material:** of `guidelines/testing.md` from line 155 and of `guidelines/coding-browser-module.md` I read the examples of good and bad and the headings, not the whole text; `guidelines/styleguide-browser-view.md` only by search and in the sections named in the author report. I did not open the review's report, which the handoff does not name.

**Searches not found or unclear:** none.

**Open for the human, as in the author report:** the picture behind the login card still shows the campfire of Pixel Crawler.

## Working copies

`.runs/return/` held one edit script and one test output. It was removed.
