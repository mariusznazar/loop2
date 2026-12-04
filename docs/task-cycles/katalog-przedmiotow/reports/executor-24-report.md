# Report — executor of slice 24 of the task katalog-przedmiotow

## Status

done

Base `d06ffcff`, head `efe2c1844927df6b7e65fecadf135b587adf0c3f` on `task/katalog-przedmiotow`. Nothing pushed.

## Commits and files

- `ad0ee536` feat: the words of clothing and of the shield, the lines under the tiles, the tile names and the pick header, with the new test file.
- `73ebb3b9` docs: the styleguide rules „The screen Postać” and „The section „Skrzynka” of Siedziba”.
- `efe2c184` docs: two comments of `gear-lines.ts` (and a local variable renamed), and the line counts of a pick cell at 360 px in the styleguide.

Lines added and removed against the base:

- `src/browser/view/gear-lines.ts` +29 −15
- `src/browser/view/character-gear.tsx` +44 −24
- `tests/view/wearable-words.test.mjs` +322 −0 (new)
- `guidelines/styleguide-browser-view.md` +57 −40

What changed: `pieceWords` words a piece by its kind (weapon as before, clothing by minutes and insulation, shield by blows and reduction), with the limit from `wearLimit` of `src/browser/sim/pieces.ts`; its signature stays. On the screen Postać a line of wear stands for the weapon in the main hand and for each other slot holding a piece, in the order Ręka główna, Druga ręka, Głowa, Tułów, Nogi; the tile name and the pick header of such a slot carry the same words. The comment about slots no item fits now reads "every slot stands, empty or not". The line of the gear of a map run is unchanged.

## Checks

First run of the new test file, before the code:

- `npm test -- tests/view/wearable-words.test.mjs` — exit 1, 8 tests, 1 passed, 7 failed, each on an assertion for the expected reason. Examples: expected „Czapka z włókna — 480 z 500 min, −9 % chłodu”, got „Czapka z włókna — NaN z undefined ciosów, undefined obrażeń”; expected the lines of five slots, got the main hand's alone; expected „Tułów: Kaftan z włókna — …”, got „Tułów: kaftan z włókna”. The one that passed, "the line of the gear of a map run names the main hand and the pockets, and none of what the character wears", guards behaviour the code already had; I did not see it fail.

Formatting and lint:

- `npx prettier --check src/browser/view/gear-lines.ts src/browser/view/character-gear.tsx tests/view/wearable-words.test.mjs` — exit 1 the first time (the new test file), then `npx prettier --write tests/view/wearable-words.test.mjs` and the same check — exit 0; exit 0 again after the last edit.
- `npx eslint` on the same three files — exit 0; on `gear-lines.ts` again after the last edit — exit 0.
- `npx prettier --check` of the styleguide is no check of the product: it fails on the base too (`git show d06ffcff:guidelines/styleguide-browser-view.md | npx prettier --stdin-filepath guidelines/styleguide-browser-view.md --check` — exit 1), and I did not reformat the file.

After the last commit (head `efe2c184`), one file per call, all exit 0:

- `npm test -- tests/view/wearable-words.test.mjs` — 8 of 8
- `npm test -- tests/view/gear-lines.test.mjs` — 12 of 12
- `npm test -- tests/view/character-gear.test.mjs` — 12 of 12
- `npm test -- tests/view/character-gear-pieces.test.mjs` — 4 of 4
- `npm test -- tests/view/character-gear-pick.test.mjs` — 12 of 12
- `npm test -- tests/view/chest-pieces.test.mjs` — 3 of 3
- `npm test -- tests/view/team-lines.test.mjs` — 21 of 21
- `npm test -- tests/view/hand-piece-words.test.mjs` — 6 of 6
- `npm test -- tests/invariants/test_browser_view_token_values.py` — 4 of 4
- `npm test -- tests/invariants/test_content_identifiers.py` — 5 of 5
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors

Run on the tree committed as `ad0ee536`, before the last commit (which changes comments, one local variable name and styleguide text), all exit 0:

- `npm test -- tests/view/character-screen.test.mjs` — 19 of 19
- `npm test -- tests/view/headquarters-screen.test.mjs` — 37 of 37
- `npm test -- tests/quality/test_function_and_file_size.py` — 2 of 2

Not run:

- The full `npm test`: forbidden by the handoff (the cycle's own run).
- `gear-editor`, `gear-rule-panel`, `program-editor`, `repair-pick` (said by the handoff to fail since earlier slices): not run, since a search of the four files for `gear-lines`, `team-lines` and `character-gear` finds nothing. No test I ran failed after the code, so I made no run on the base.
- The other view tests that import the whole game view or the run screen (among them `run-screen`, `world-area`, `scene`): not run; the line of the gear they could reach is unchanged.

## Own-work check

Requirement judged most likely not met: the words follow the kind for every kind the data keep piece by piece (no „NaN” or „undefined” anywhere), and the longer words of clothing and of the shield cross no frame at 360 px.

Check: in the running game, a composed chest holding one drawn piece (`drawPiece(kind, null, seed)`) of each of the ten kinds kept piece by piece, read in the chest list and in the picks; then the phone measurement of the skill `loop2-play` on Siedziba and on the screen Postać with a pick open.

Result: pass. All ten kinds read with their own words, no „NaN” or „undefined”; at 360 × 740 px the page does not scroll to the side, no control is under 48 px, no pick cell or wear line is wider than its box, and the only entries of the measurement's lists are the clipped pictures of the camp and of the figure.

## Walk

Where: Windows 11, Chromium through Playwright CLI 0.1.22, `node scripts/local-start.mjs` (after `npm run build`) at `https://127.0.0.1:57260`, a made-up account at `example.test`; computer layout 1280 × 720 px without touch, phone layout 360 × 740 px with touch. States composed with the functions of the built simulation and sent by the ordinary save request (all items revealed, except those a case wanted unknown).

| Case | By what | Verdict |
|---|---|---|
| The chest list of Siedziba names each piece with the words of its kind, kinds in the order of the data, pieces of a kind in the order they came | Siedziba, composed chest of 12 pieces of 10 kinds beside counted items | pass; e.g. „Czapka z włókna — 443 z 463 min, −6 % chłodu” before the second cap, „Tarcza ze skóry — 13 z 19 ciosów, zdejmuje 3 obrażenia” before the second shield |
| The pick of an empty Ręka główna, Druga ręka, Głowa, Tułów, Nogi gives each chest piece its words; a pocket keeps counted cells | screen Postać, each pick opened | pass |
| Each of the five slots put on from its pick; under the tiles one line per held piece in the order Ręka główna, Druga ręka, Głowa, Tułów, Nogi, in `text`; a pocket gives no line | screen Postać, reading of the page | pass; colour read `rgb(212, 212, 216)`, the value of `--text` |
| Tiles show the icon alone and are read „{miejsce}: {words}”; an empty pocket by its place | accessibility snapshot of the section | pass |
| The header of the pick of a held slot reads „{miejsce}: {words}”, with the other pieces and „Zdejmij” | screen Postać, Tułów and Druga ręka | pass |
| Computer layout: lines wrap between words, nothing scrolls to the side | 1280 × 720, measurement and screenshot | pass |
| Phone layout: nothing scrolls to the side, no text crosses a frame, cells hold the touch target | 360 × 740 with touch, taps, measurement of the skill, full-page screenshot | pass; a cell of clothing or of the shield takes 3 lines (56 px high), a cell of a weapon 2 |
| The gear line of a map run names the main hand and the pockets alone while head, torso, legs and second hand are held | manual map run on Skraj lasu | pass: „Wyposażenie: tłuk w ręku (Tłuk — 17 z 23 ciosów, 13 obrażeń), okład z ziół pod ręką” |
| During that run the screen Postać shows the entry gear, tiles disabled, with the sentence of D-287 | screen Postać at minute 43 | pass |
| After „Zakończ” the clothing reads less its minutes, and the weapon and shield, unstruck, read the same | screen Postać | pass: 517 → 474, 1210 → 1167, 625 → 582 |
| A wolf's blow against a character holding the shield, in the record of the fight | composed run paused a minute before the attack, „Kronika” | pass: „Wilk gryzie: −5” twice (wolf 7, shield 2); afterwards the shield 12 of 20 (was 14), the club 20 of 22, each garment less 150 minutes, none for the 5 minutes of combat |
| The skin and the fang known after a beaten wolf | same run, composed Understanding without them | pass: „Plecak 2/15: skóra wilka 1, kieł wilka 1”, „Odkryto: Skóra wilka, Kieł wilka.”, both listed on Wiedza |
| The fur known after a beaten bear; a bear's blow against the shield | composed run on Las — matecznik with a strong spear | pass: not on Wiedza before; „Odkryto: Futro niedźwiedzia.”, backpack „futro niedźwiedzia 1”, „Niedźwiedź gryzie: −18” (bear 20, shield 2) |
| New items of food, fire and healing in the picks of „Wytwórz”, „Zjedz”, „Zasil”, „Zapal”, „Opatrz” | program editor on Programy | pass: „Wytwórz” 16 targets, new ones among them; „Zjedz” Jagoda, Suszona jagoda, Grzyb; „Zasil” Patyk, Szczapa; „Zapal” Patyk, Pochodnia; „Opatrz” Opatrunek, Okład z ziół |
| New weapons in the picks of „Uderz” and „Napraw” | program editor; „Napraw” on the run screen of a character with the branch „Naprawa” bought | pass: „Uderz” Patyk, Tłuk, Kamienny nóż, Włócznia, Nóż z kła; „Napraw” Tłuk (1 sznur), Włócznia (1 sznur) |
| The new items in the credits | section „Autorzy grafiki” of Siedziba | pass: a line with the icon's title for each |
| Side observation | all screens above, browser console | console 0 errors, 0 warnings; see below |

What I did not check:

- The screen Postać of a character in an earning loop in the browser: the lines read the same fields of the character as the tiles, and no loop was composed.
- The break of a piece seen in the browser: behaviour of slices 22 and 23, not changed here.
- The new foods, fuels, lights and healing items actually used in a run: the handoff asks for the picks and the credits.
- Firefox, Edge and a real Android phone: not tools of this walk.

Requirements left to a later slice: none.

Screenshot: I looked at two (screen Postać at 1280 × 720, and the full page in the phone layout with the pick of Tułów open). Neither is shown: the handoff forbids pushing, and the place D-418 settles is reached by a push. Both were removed.

Noticed, not corrected:

- „z” stands before numbers Polish speaks with „ze”: „Nogawice z włókna — 625 z 625 min” was on screen. A weapon limit of 16 reads „z 16” the same way, as before this slice. The slice's *Goal* writes „z {limit}”, so I followed it; `withPreposition` of `src/browser/view/counted-name.ts` is what the record of the bear uses.
- The temperature explanation during the run with clothing read „temperatura spada tu o 0,024 °C na minutę”; I did not compare it with a computation of my own.
- Read in the code, not seen in the walk: a character wearing clothing or the shield and holding nothing in hand or pockets reads „Wyposażenie: nic” on the run screen. That follows from the line staying with the hand and the pockets.

Errors outside the task's scope: none found beyond the above.

## Choices

- `pieceWords` tells the kind by the property of the item's row (`clothing`, `shield`, else weapon) and takes the limit from `wearLimit`. Rejected: reading `numbers.blows` or `numbers.minutes` in each branch. Cost if wrong: small, one function.
- On the screen Postać a new function `wearOf` gives the main hand its words through `mainHandWords` and every other slot the words of its piece. Rejected: renaming `mainHandWords` into a function for all slots (`tests/view/gear-lines.test.mjs`, outside the *Change*, imports it). Cost if wrong: for a slot other than the main hand that named a piece kind with no piece, the screen would show the item's name instead of throwing; the load refuses such a document.
- Each line of wear is its own `p.character-gear-wear`, taking the existing rule of the stylesheet. Rejected: one block of lines with a new rule (the stylesheet is outside the *Change*). Cheap.
- In the styleguide the sentence of Settlements row 8 says that the wear of worn clothing and of the shield is read on the screen Postać alone, against the gear line of a map run; the chest list still words the pieces that lie in the chest, wear included, as the *Goal* gives.
- Added D-481, D-58 and D-144 to the *Decision* line of the rule „The screen Postać”, since its new text rests on them.
- The styleguide sentence that said a pick cell of a piece takes two lines at 360 px now says two for a weapon and three for clothing and the shield, as measured.
- No invariant test changed; no existing test changed. No adaptation of the plan was needed.

## Reaches beyond the dispatch

- `src/browser/sim/data/items.ts`, `src/browser/sim/pieces.ts`, `src/browser/sim/worn.ts`, `src/browser/sim/data/gear.ts`, `src/browser/sim/gear.ts` (first 150 lines): the numbers and the limit of each kind.
- `src/browser/view/counted-name.ts`, `src/browser/view/team-lines.ts`: the declension and the caller of `pieceWords`.
- `src/browser/character-screen.css` around `.character-gear-wear`: whether several lines need a rule.
- `foundations/decisions.md` D-481 and D-471, each whole: the wear of clothing and of the shield, not among the dispatched entries.
- `tests/view/gear-lines.test.mjs`, `chest-pieces.test.mjs`, `character-gear-pieces.test.mjs`, parts of `character-gear.test.mjs` and `page-document.mjs`: the shape of the new test.
- For the walk: `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs`, parts of `tests/sim/shield.test.mjs`, `program-fixture.mjs`, and of `src/browser/sim/` `understanding.ts`, `saved-game.ts`, `game.ts`, `run.ts`, `data/maps.ts`, `data/skills.ts`, `src/browser/view/combat-line.ts`.

## Working copies

- `.runs/executor-24/` of the worktree (composing and probe scripts, composed states, walk scripts, logs, two screenshots): removed.
- `.playwright-cli/` of the worktree, made by this check: removed.
- The browser session is closed and the local game ended (`npm run local:stop`: 1 start stopped). The database of that start stays under `.runs/local-start/`, a file the product's own tool makes.

## Other places that state what changed

Searched the repository without `.the-way` for „{limit} ciosów, {d} obrażeń”, `pieceWords`, `mainHandWords`, `handWear`, "line of blows", "blows left of the weapon", `character-gear-wear`, „egzemplarzem jest tylko”, "fits yet", and the styleguide's phrases about the line of blows and the numbers of a piece.

Changed, inside the *Change*:

- `guidelines/styleguide-browser-view.md`, rule „The screen Postać”: *Decision*, *Good*, *Bad*, the tiles, the lines of wear, the header and the cells of the pick, the phone layout; rule „The section „Skrzynka” of Siedziba”: *Good*, *Bad*, the words of a piece.
- `src/browser/view/gear-lines.ts`: the file's head comment and the comments of `wearWords`, `pieceWords` and `mainHandWords`.
- `src/browser/view/character-gear.tsx`: the file's head comment (the slot no item fits among it) and the comments of the functions around the lines.

Named only, outside the *Change*:

- `src/browser/character-screen.css`, the comment above `.character-gear-wear` (about lines 127 to 131): "The blows left of the weapon in the main hand (D-467), „Tłuk — 14 z 20 ciosów”: one line right under the tiles". There is now one such line for each held piece, with the words of its kind.
- `tests/view/character-gear.test.mjs`, the case about line 355, "a character whose main hand holds no weapon has no line of blows, whatever its weapons have lost", and the comment above it: true of its fixture, but a character with an empty hand and a held shield now has a line that counts blows. The cases and comments near lines 257 and 389 also speak of one line.

Checked and left as they are, since they still hold: D-454 (the decision and its *Verification*), D-461, D-467 and D-475; the rule „The body row of a map run” of the styleguide.

**Defects left uncorrected:** none (a slice).

**Unread material:** none. The guideline files named were read whole.

**Searches not found or unclear:** none
