# Report — executor of Slice 9: the stew under health, and the warning of the send card

**Status:** done with concerns. The slice is complete. Three sentences of `foundations/decisions.md` (outside my *Change*) now say that no test checks what my tests check, and two view test files that already fail on the slice base stay failing.

## Commit and files

Commit `1c4bc5b71` `feat(view): :sparkles: show the stew under health and warn the send card of a map whose fed the character cannot feed` (base `3f8d4b4b9`). Not pushed.

| File | Added | Removed | In *Change* |
|---|---|---|---|
| `src/browser/view/body-row.ts` | 32 | 11 | yes |
| `src/browser/view/knowledge-facts.ts` | 16 | 3 | yes |
| `src/browser/view/send-lines.ts` | 41 | 6 | yes |
| `tests/view/stew-dish.test.mjs` | 79 | 0 | yes |
| `tests/view/send-lines.test.mjs` | 46 | 0 | yes |
| `src/browser/sim/cooking.ts` | 15 | 2 | no: `dishStrengthening`, the reader of the action and the damage of a dish, read by `dishDamage` too |
| `src/browser/view/gear-lines.ts` | 1 | 1 | no: `damageCount` exported, so the declension of „obrażenie” is not written a third time |
| `src/browser/sim/data/item-rows-dishes.ts` | 1 | 1 | no: the description of the stew |

## Checks

Memory free before the builds and the browser: 12 GB. Test files one at a time, one `npm test -- <file>` each.

Written first, before the code:

- `npm test -- tests/view/stew-dish.test.mjs`: exit 1, 3 of 4 cases fail by assertion (the fourth says a dish that strengthens nothing adds nothing, which held already).
- `npm test -- tests/view/send-lines.test.mjs`: exit 1, 2 new cases fail (the warning of the mage and craftsman; `neverSolves`); the cases „cook is not warned” and „no other map warns” held already.

After the code:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/stew-dish.test.mjs` | 0 | 4 pass |
| `npm test -- tests/view/send-lines.test.mjs` | 0 | 14 pass |
| `npm test -- tests/view/body-row-dish.test.mjs` | 0 | 10 pass |
| `npm test -- tests/view/body-row.test.mjs` | 0 | 26 pass |
| `npm test -- tests/view/knowledge-facts.test.mjs` | 0 | 11 pass |
| `npm test -- tests/view/mushrooms-dish.test.mjs` | 0 | 4 pass |
| `npm test -- tests/view/extraction-words.test.mjs` | 0 | 6 pass |
| `npm test -- tests/sim/dish-effect.test.mjs` | 0 | pass |
| `npm test -- tests/sim/dishes-data.test.mjs` | 0 | pass |
| `npm test -- tests/sim/import-cycles.test.mjs` | 0 | pass |
| `npm test -- tests/view/map-catalog.test.mjs` | 1 | 9 pass, 7 fail; the same 7 on the base |
| `npm test -- tests/view/strip-lines.test.mjs` | 1 | 8 pass, 3 fail; the same 3 on the base |
| `python -B .the-way/elements/common/foundation_check.py` | 1, then 0 | first run: two `decision:` quotations of mine in `stew-dish.test.mjs` were not whole starts of binding sentences; fixed, 0 errors |
| `npx prettier --check` on the 8 changed files | 0 | `body-row.ts` reformatted once before that |
| `npx eslint` on the 8 changed files | 1, then 0 | first run: an unnecessary `as Action` in `send-lines.ts`, removed |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 functions and files over a threshold (a first try with `npx eslint -c` on that file exited 2: it is a script, not a configuration) |

Not run: the full set and the directories (rules of this computer).

**The failures on the base.** `map-catalog` and `strip-lines` expect the maps of „Las” without `forestUprooted`, and 24 maps where there are 25 (seen in the strip cases). Measured on a worktree of `3f8d4b4b9`: the same case names fail. They are not of this slice; by their content an earlier slice that added the map left them. Both files stand outside my *Change* and neither was in any of my *Checks*. My change alters what `neverSolves` answers for a mage and a craftsman on that map, so whoever repairs the two files should run them again.

## Own-work check

Requirement most likely to be missed: the words follow the data, not literals of today's stew and lynxes. A one-off probe on the built modules changed the data in memory:

- `strengthens = {action: "kick", damage: 1, minutes: 90}` gave „działa 90 min · „Kopnij” zadaje 1 obrażenie więcej” on the card and „Gulasz działa jeszcze przez 7 min: „Kopnij” zadaje 1 obrażenie więcej.” under health;
- lynxes that eat dried meat alone still give the mage the warning (made of meat, which comes from a carcass);
- lynxes that eat meat and berries give no warning.

## Walk

Checked on Windows 11, headless Chromium of the pinned `playwright-core`, against `npm run local`'s start script (a `https://127.0.0.1:<port>` of that run), in the computer layout (1280 × 720) and the phone layout (360 × 740, touch). The state was composed with the simulation's functions and sent by the save request: a mage „Ala”, a cook „Kuba”, a craftsman „Rysiek”, and for the run a stew with 140 minutes set directly into the run (no meal was cooked or eaten).

| Case | By what | Verdict |
|---|---|---|
| „gulasz 140 min” under health on a map run, under no other value | screen of the map run, text of the cells | pass, both layouts |
| The explanation of health ends „Gulasz działa jeszcze przez 140 min: „Uderz” zadaje 4 obrażenia więcej.” | click / tap on the health cell | pass, both layouts |
| The card of the stew in Wiedza: description, „działa 180 min · „Uderz” zadaje 4 obrażenia więcej”, no word of blows | screen Wiedza, tile „gulasz” | pass, both layouts |
| Mage on „Las — wykrot”: „Mag nie oprawia zwierząt, więc tej mapy nie rozwiąże.” | card „Wyślij na wyprawę” | pass, both layouts |
| Craftsman there: „Rzemieślnik nie oprawia zwierząt, …” | same | pass, both layouts |
| Cook with no branch bought for „Opraw” set by me: no warning | same | pass, both layouts. The composed game knows every action; the cook bought no branch |
| „Las — rozstaje”: no warning for the three | same | pass, both layouts |
| Sending stays allowed: the mage presses „Wejdź jako Ala →” | click / tap, then the screen of the map run | pass, both layouts |
| Phone measure: nothing to the side, no text over its frame, touch targets | `phone-measure.js` | pass on the run screen and the send card. With the sheet of Wiedza open it lists the controls under the sheet's invisible layer, which closes the sheet by design (styleguide, „A block over the screen closes where the click lands”) |
| Side observation | | see below |

**What I did not check:** eating a cooked stew and the minutes running down (held by the tests of Slice 4); the row and the explanation during a fight; the camp; Firefox, Edge and a real Android phone; the screen Mapy's strips and catalog for a picked mage or craftsman (`neverSolves` is held by its test, the screens were not opened).

**Side observations, not changed:** the card that warns a mage still says under the button „Za pierwsze rozwiązanie tej mapy dostanie wprawę.” (seen in the phone shot); by its words this line does not look at whether the character can solve the map — a guess that the cards of the other D-327 warnings do the same, not checked.

One composed state of mine with `run: null` put over a made map run loaded with „Zapis był uszkodzony…”; a state composed with no map run loaded clean, and the send cases above were repeated on it. This was a fault of my composed input.

### Screenshots (public repository, commit `0747fb1bb8ca1610ef37df2d1e13699e618f6c65`)

![the send card warns a mage, computer](https://github.com/mariusznazar/screenshots/blob/0747fb1bb8ca1610ef37df2d1e13699e618f6c65/loop2/mapa-z-miesem/slice9-send-mage-computer.png?raw=true)
![the send card warns a mage, phone](https://github.com/mariusznazar/screenshots/blob/0747fb1bb8ca1610ef37df2d1e13699e618f6c65/loop2/mapa-z-miesem/slice9-send-mage-phone.png?raw=true)
![gulasz under health and its explanation, phone](https://github.com/mariusznazar/screenshots/blob/0747fb1bb8ca1610ef37df2d1e13699e618f6c65/loop2/mapa-z-miesem/slice9-stew-health-phone.png?raw=true)
![the card of the stew in Wiedza, phone](https://github.com/mariusznazar/screenshots/blob/0747fb1bb8ca1610ef37df2d1e13699e618f6c65/loop2/mapa-z-miesem/slice9-stew-knowledge-phone.png?raw=true)

## Choices

- **The dressing warning is a case of `cannotMakeSentence`**, so the screen Mapy's `neverSolves` reads it too: a mage or craftsman gets no „da wprawę” on that map and no strip opens at it for them (the decision at `foundations/decisions.md:13609-13618` ties both screens to what the card says). Rejected: a separate sentence for the card alone — the two screens would disagree. Cost if wrong: move one `if` into the card. The function's name now covers more than „make”; I did not rename it, since `tests/view/extraction-words.test.mjs` imports it.
- **„Comes from a carcass”** is: dressed from one, or made (recipe or dish) of a thing that is. Rejected: dressed only — dried meat, which the lynxes eat, would not count. Cost if wrong: a thing with both a carcass way and another way would count as from a carcass; none exists today. The recursion assumes no recipe makes a thing of itself.
- **The description of the stew** is now „Treściwy gulasz, po którym „Uderz” zadaje więcej obrażeń.”, in place of „…po którym postać mocniej uderza.”, which speaks of blows in general on the card of Wiedza. It holds no number, and names the action in its own words (a literal of the data row). Rejected: leaving it; a description with no effect at all.
- Words of the card of Wiedza: „„Uderz” zadaje 4 obrażenia więcej”; under health: „{Nazwa} działa jeszcze przez {n} min: „Uderz” zadaje 4 obrażenia więcej.”

## Adaptations

- The three files outside the *Change* listed in the table above.

## Reach beyond the dispatch

- `src/browser/sim/cooking.ts` (whole), `view/gear-lines.ts` (the damage words), `sim/data/map-rows-cook.ts`, `item-rows-meat.ts`, `item-rows-dishes.ts`, `archetypes.ts`, `view/viewer-lines.ts`, `catalog-lines.ts` and `strip-lines.ts` (by search), `view/archetype-words.ts`, `view/body-row-cells.tsx`, `view/camp-lines.ts` (`dishWords`).
- `foundations/decisions.md`: D-1023 (whole), the lines around 13609 that read the card's warning on the screen Mapy, and the *Verification* lines of D-1023, D-1027 and D-1331; `.the-way/elements/decisions/template.md` („Verification”).
- `.claude/skills/loop2-play/SKILL.md`, `.the-way/task-cycle/change/ui_check.md`, `tests/browser/local-game.mjs`, `known-game.mjs`, `tests/sim/understanding-fixture.mjs`.

## Working copies

`.runs/executor-9/` held a worktree of the base (`base`, with `.the-way` initialized and `npm ci` through the shared queue), a clone of the screenshots repository, my walk script and its screenshots. The worktree was removed with `git worktree remove --force` and pruned, then the directory was deleted. My logs and edit scripts `.runs/executor-9-*` were deleted. The browser and the local game ended with the script. The game's own `.runs/local-start/` stays, as a file the product's tool makes.

## Other places that state what changed

Searched: „mocniej uderza”, „zupa {n} min”, „grzyby {n} min”, „więc tej mapy nie rozwiąże” over the tracked files; the *Verification* lines of D-1023, D-1027 and D-1331.

Changed (in my *Change* or in the files listed above): the comments of `dishLine`, `hasteSentence`, `dishParts`, `cannotMakeSentence`.

Named only, outside my *Change*:

- `foundations/decisions.md`, D-1027 *Verification*: „No invariant and no test checks the line of „gulasz” or what the explanation of health says of it.” — `tests/view/stew-dish.test.mjs` now checks both.
- `foundations/decisions.md`, D-1331 *Verification*: „No invariant and no test checks any part of this decision.” — `tests/view/send-lines.test.mjs` now checks the warning.
- `foundations/decisions.md`, D-1023 *Verification*: „No invariant and no test checks … what „gulasz” is cooked of and does.” — the sentence on what it does is now quoted by a test (`stew-dish.test.mjs`, and Slice 4's tests).

Code taken over: none. The declension of „obrażenie” already stands twice (`knowledge-facts.ts` `DAMAGE`, `gear-lines.ts` `damageCount`), from before this slice; I reused both and merged neither.

**Unread material:** none.

**Searches not found or unclear:** none.
