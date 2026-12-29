# Author's report: latarenka-na-uzycia

**Status:** done with concerns

The concerns: the tests were written after the code, and their failures were seen by breaking the built code; `npm test` was not run (the handoff leaves it to CI); the Wiedza screen was not walked to the lantern's card.

## Commits (base f3b324a5b)

- `84515fc1f` feat: give the lantern a number of uses and let a met figure leave its first tool
- `178dc9314` test: hold that a carried game that knows the craftsman gets the strikings
- `136db5b10` test: hold that a lantern of a loop's backpack is carried as a new one

## Files changed (added / removed)

- `foundations/decisions.md` 82/47
- `guidelines/coding-simulation-module.md` 1/1
- `src/browser/sim/`: `burning-pieces.ts` 0/69 (deleted), `first-tools.ts` 43/0 (new), `camp-landing.ts` 1/12, `carried-save.ts` 20/1, `carried-team.ts` 25/4, `data/actions.ts` 3/3, `data/archetypes.ts` 5/0, `data/camp.ts` 0/5, `data/hints.ts` 14/3, `data/items.ts` 33/21, `game.ts` 11/0, `hints.ts` 16/0, `landing.ts` 4/7, `pieces.ts` 1/2, `reset-scope.ts` 2/0, `run.ts` 4/19, `saved-game.ts` 3/1, `types.ts` 7/2, `understanding.ts` 2/1
- `src/browser/view/`: `chronicle-entries.ts` 0/22, `gear-lines.ts` 0/2, `knowledge-facts.ts` 1/4, `tutorial-layer.tsx` 9/2
- `tests/sim/`: new `carried-document-41.mjs` 2037, `carried-fields-41.test.mjs` 8, `first-tools.test.mjs` 196; deleted `lantern-burning.test.mjs` 160; changed `camp-lantern` 18/19, `carried-save` 10/2, `carried-versions` 124/9, `catalog-wearables` 1/1, `completed-understanding` 0/2, `data` 4/6, `extraction-tools` 2/2, `flint` 7/3, `hatchet` 3/3, `hints` 29/4, `lantern-fire` 38/19, `lantern` 7/7, `pieces` 8/8, `saved-game-camp` 1/1, `saved-game-dish` 2/2, `saved-game-fixture` 8/5, `saved-game-pieces` 11/10, `saved-game-spells` 3/3, `saved-game` 7/3
- `tests/view/`: `lantern-words` 34/33, `program-editor` 2/1, `rule-pick-view` 1/1

## What was built

- The lantern is a tool with 20 uses served from the backpack, on the flint's machinery. The burning of minutes, `lamp`, `lanternMinutes` and „Latarenka zgasła" are removed.
- Saved game version 41 -> 42. A lantern `{minutes}` of an older save is renewed by the item row's `renewedFrom` in `carried-team.ts`. New field `toolsLeftBy`, read by `saved-game.ts` and `carried-save.ts`.
- The meeting on a map leaves the first tool (`first-tools.ts`); the welcome window shows its sentence only for an archetype in `toolsLeftBy`; the reset of the discoveries clears the field.
- The meeting of the craftsman discovers the flint, both „Skrzesaj" and their tree.

Trust boundary for the review: `heldBefore` in `carried-team.ts`, `carriedToolsLeftBy` in `carried-save.ts`, `toolsLeftBy` in `saved-game.ts`.

## Foundation entries

- **row 1** (D-1016). EN: A lantern has 20 uses, each finished lighting of a campfire with it takes one on a map and at the camp, and time takes none. PL: Latarenka ma 20 użyć, każde skończone rozpalenie ogniska nią zabiera jedno, na mapie i w obozie, a upływ czasu nie zabiera nic.
- **row 2** (D-1016). EN: The uses are fixed; neither chance, the mage's level nor a branch changes them. PL: Użycia latarenki są ustalone: nie zmienia ich ani los, ani poziom maga, ani gałąź.
- **row 3** (D-560). EN: The use leaves with the sticks as the lighting finishes, and an interrupted lighting takes neither. PL: Użycie latarenki schodzi razem z patykami na końcu rozpalania, a przerwane rozpalanie nie zabiera nic.
- **row 4** (D-340). EN: The last use of a lantern is told in the chronicle as „Latarenka pękła". PL: Zużyta latarenka daje w kronice „Latarenka pękła", jak każde inne narzędzie.
- **row 5** (code, `src/browser/sim/carried-team.ts`; no entry). EN: A lantern of a save that still has minutes comes new with 20 uses, and one with uses keeps its wear. PL: Latarenka z zapisu z minutami wchodzi do gry jako nowa, z 20 użyciami; latarenka z użyciami zachowuje zużycie.
- **row 6** (D-541). EN: A figure met leaves its first tool in the chest once, at the meeting, and a game that already knows it gets nothing. PL: Spotkana postać raz, w chwili poznania, zostawia w skrzynce pierwsze narzędzie, a gra, która już ją zna, nic nie dostaje.
- **row 7** (D-541). EN: With no room in the chest the tool neither arrives nor comes later. PL: Gdy w skrzynce nie ma miejsca, narzędzie nie dochodzi i nie czeka na później.
- **row 8** (new decision D-1110, not a sentence of D-121 as the column names: D-121 stands at its 600-word limit; D-121 gets only „and D-1110" in its list of what the meetings give). EN: The meeting of the craftsman discovers the flint, both „Skrzesaj" and their tree, also when the flint found no room. PL: Spotkanie rzemieślnika odkrywa krzesiwo i oba „Skrzesaj" razem z ich drzewkiem, także gdy krzesiwo nie zmieściło się w skrzynce.
- **row 9** (D-1019). EN: The welcome window names the left tool only when it arrived, and always says where the next one comes from. PL: Okno powitalne mówi o zostawionym narzędziu tylko wtedy, gdy ono doszło, a skąd wziąć następne, mówi zawsze.
- **the cycle's** (new D-1111). EN: The price of „Rozpal latarenką — ognisko" names one use of the lantern after the sticks. PL: Cena „Rozpal latarenką — ognisko" nazywa po patykach użycie latarenki. Its example, word for word: „as „Rozpal latarenką — ognisko (2 patyki, 1 użycie latarenki)”". A separate decision because D-363 would pass 600 words.
- **the cycle's** (D-541, third sentence). EN: The piece left has no maker. PL: Zostawione narzędzie nie ma twórcy. Added words: „The piece has no maker, as a thing found (D-470)."
- Follow-on edits that bring other entries into line, carried by the rows: D-71, D-121, D-206 (carried list names the archetypes that left a tool), D-344 (drops „Latarenka zgasła"), D-451, D-467, D-469, D-471, D-1006 (example is now the bandage), D-1017, D-1020.

## Checks

- `npm ci` (heavy queue): exit 0.
- `npm run build`: exit 0. `npm run typecheck` (queue): exit 0.
- `node --test --test-concurrency=2 tests/sim tests/view tests/balance` (queue), before the tests were updated: 8633 tests, 26 failed, all on behaviour this task changes. It ran about 25 minutes (over 15); it parallels through `--test-concurrency`, run at 2. Not rerun whole after the updates.
- `node --test --test-concurrency=2 <every added or changed *.test.mjs>` (queue), before the last test was added: 640/640, exit 0. The test added after it passes alone.
- `python -B -m unittest discover -s tests/quality -p 'test_*.py'` (queue): 128 tests, OK. Run before the commits; tests added later were checked with eslint and prettier only.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors (last run after the last edit). It first gave 18 errors on stale quotes, fixed.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn.
- `eslint` on the changed files: exit 0 (first run failed on `carried-save.ts`, fixed). `prettier --check`: code and tests clean; `foundations/decisions.md` is reported, as it is on the base.
- Not run: `npm test` (the handoff forbids the full gate); no balance measurement (no map changes).

### Failing runs of the new tests (built file broken, one test file run, restored)

- Renewal of minutes switched off (`carried-team.js`): `carried-versions` 2 selected, 2 fail (v41 carried new; unreadable minutes named).
- `toolsLeftBy` dropped by the carrying (`carried-save.js`): the 2 `toolsLeftBy` tests of `carried-versions` fail; `carried-fields.test.mjs` 1 of 2 fails.
- `carried-fields-41.test.mjs` (invariant saved-game-reader): carried hints replaced by the base's, 1 fail; restored and rebuilt, 1 pass.
- No tool left (`first-tools.js`): `first-tools` 5 of 8 fail. The 3 that pass expect no tool or cover the discovery: known game, discovery reset and the D-1110 meeting were not seen failing by a probe of their own.
- Craftsman revelation of the strikings removed (`data/actions.js`): the v41 craftsman test fails on `flintCampfire`.
- Loop backpack test with renewal off: fails; restored, passes.
- Other new or changed assertions failed only as part of the first full run (old expectation against new code) or not at all.

## Own-work check

Requirement most likely unmet: a lantern of an older save comes new also from a loop's backpack, since the tests held only the chest and the manual run. Check: a test with a `{minutes}` lantern in loop 2's backpack of the version-41 document. It passed (3 new lanterns in the chest, nothing lost) and failed with the renewal switched off.

## Walk

The change alters what a user sees. Where: Windows 11, Chromium via playwright-cli, headless, local game `https://127.0.0.1:64255` and a second local start for the phone width; made-up accounts at example.test. States composed with the simulation's functions and put through `PUT /api/saved-game`.

What I did not check: the lantern's card on the Wiedza screen (my click there timed out and I did not retry; „wytrzymuje 20 użyć" was read on the chest card, which shows the same facts); a full chest at a meeting and the reset of „Odkrycia" in the browser (tests cover them); a lighting at the camp in the browser; an interrupted lighting in the browser; the phone width of the chest card.

| Case | By what | Verdict |
|---|---|---|
| craftsman window carries the task's text with „Pierwsze zostawia w skrzynce." after the meeting | map run, browser | passed |
| cook window carries the task's text with „Pierwszą zostawia w skrzynce." | map run, browser | passed |
| cook window of a game with no tool left has no such sentence | composed save, browser | passed |
| chest holds flint and lantern after both meetings; no chronicle entry about them | Siedziba, browser | passed (lantern „20/20 użyć") |
| chest card: „20/20 użyć", „wytrzymuje 20 użyć" | browser | passed |
| lantern with 1 use breaks after a lighting; chronicle „Latarenka pękła", no „zgasła" | map run, browser | passed |
| version-41 save: lanterns with minutes come as 20/20 | PUT of the old document, browser | passed (2 lanterns) |
| welcome window at 360x640 | browser | passed: no sideways scroll, window inside the screen, scrolls inside |
| side observation | — | the old-document save also shows the notice on programs with elements that do not work; the fixture holds such programs and the tests expect them |

Nothing fell wrong. Console errors were a 401 before login and one 409 of my own probe (old document over a newer save).

## Screenshots (pushed, commit a304619f, the author's address)

- https://github.com/mariusznazar/screenshots/blob/a304619f5449b587cd248dc24f7fe67a50b290e2/loop2/latarenka-na-uzycia/window-craftsman.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/a304619f5449b587cd248dc24f7fe67a50b290e2/loop2/latarenka-na-uzycia/window-cook.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/a304619f5449b587cd248dc24f7fe67a50b290e2/loop2/latarenka-na-uzycia/chest-lantern.png?raw=true

## Reaches beyond dispatch

None beyond the task and method. `guidelines/coding-simulation-module.md` changed because it lists the module files (one removed, one added).

## Working copies

`.runs/author/` (scripts, logs, saved documents, screenshot clone, backups of built files) and `.playwright-cli/` removed. Browser closed, both local starts stopped. `.runs/local-start/`, the start script's own directory, is left. A probe of `.runs/author/` for the loop test was created and removed again.

## Other places that state what changed

Searched tracked files outside `.the-way` for lantern/latarenka near minute or burn words, „zgasła", „first flint", `lanternMinutes`, `lanternWentOut`, `burning-pieces`, „360 min/minut". Changed: the decisions listed above and `guidelines/coding-simulation-module.md`. Only named, still true: `README.md:32` (graphics), the balance craftwork script's comment on the mage making lanterns, `decisions.md` rejected ways that mention the former minutes, „first flint of the backpack" about which flint serves (`flint.test.mjs`, `rule-picks.test.mjs`), „360 minut" of a map goal (`data/maps.ts:553`). No skill under `.claude/` states it. No code was copied; the lantern lighting's own branch in `camp-landing.ts` was merged into the campfire case.

**Unread material:** none.

**Searches not found or unclear:** `python -B -m unittest discover` with `-t .` failed on `tests/quality` with „Start directory is not importable"; without `-t` it runs.

## Choices

- Row 8 as a new D-1110, not a sentence of D-121. Rejected: moving another part out of D-121. Cost if wrong: one entry to fold back.
- D-1111 for the price. Rejected: a sentence in D-363 (over the limit). Cost: the same.
- The renewal is a property of the item row (`renewedFrom: "minutes"`), read in `carried-team.ts`. Rejected: a rule keyed on the lantern's name. Cost: a small change in one reader.
- `toolsLeftBy` is a state field of archetype ids. Rejected: deriving it from the chest, which cannot tell a left tool once it is taken. Cost: a later save version.
- A lantern with `{minutes, uses}` together, or unreadable minutes, is lost and named. Rejected: renewing anything with a `minutes` key. Cost: a crafted save only.

## Changed expectations and invariant tests, for the review

- `carried-save.test.mjs`, held „Wytwórz": with the club or the fibre cap the carried game now also gets the tree `toolCrafting`. Cause: the carried craftsman is met, which now discovers the flint, a tool, and the tree of tools follows a held „Wytwórz" and a known tool. In live play the same follows at the meeting for a player who holds „Wytwórz", as a first gathered stone did before. D-1110 names only „Krzesanie ognia" as the tree; the review should judge whether this is wanted.
- `saved-game-reader` tests changed or added: `carried-fields-41` (new), `carried-versions` (old lanterns expected new; new tests), `saved-game*` and fixture to version 42.
- `lantern-burning.test.mjs` deleted with the behaviour it held; `lantern-words.test.mjs` rewritten from minutes to uses.
- `data.test.mjs`: the met-craftsman row replaces the crafted-flint one and `lamp` leaves the list of numbers.

## Problems observed

- `eslint --fix` mangled a function and a docstring in `carried-save.ts`; restored by hand, the diff checked, build and eslint clean.
