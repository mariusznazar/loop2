Status: done with concerns

# Report — fix of the review of the whole change (make-change, variant "the fix of a review's findings")

Worktree `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch
`task/odrzucony-zapis-bez-utraty`, fix range from `77afec05`. `.the-way` at the pinned
`fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f`.

## Commit

`c064d74a` fix: :bug: read a rank above its branch's prices as full on the screen Postać, qualify the previous save
of a refused load by the accepted first save, and fix the whole review's Minor findings

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` (D-206, D-104) | 6 | 3 |
| `foundations/part_map.md` | 1 | 0 |
| `guidelines/coding-saved-game.md` | 4 | 10 |
| `guidelines/coding-simulation-module.md` | 1 | 0 |
| `guidelines/coding.md` | 8 | 4 |
| `guidelines/testing.md` | 1 | 0 |
| `src/browser/sim/saved-game.ts` (comments) | 12 | 8 |
| `src/browser/view/app.ts` (comment) | 2 | 1 |
| `src/browser/view/character-skills.ts` | 3 | 1 |
| `src/server/account-routes.ts` (comment) | 2 | 2 |
| `tests/account-api.test.mjs` | 13 | 1 |
| `tests/account-storage.test.mjs` | 19 | 4 |
| `tests/sim/over-limit.test.mjs` | 7 | 5 |
| `tests/sim/saved-game-admitted.test.mjs` | 2 | 4 |
| `tests/sim/saved-game.test.mjs` | 25 | 21 |
| `tests/sim/team.test.mjs` | 8 | 6 |
| `tests/view/game-saver.test.mjs` | 5 | 5 |
| `tests/view/over-limit-lines.test.mjs` | 33 | 1 |
| `tests/view/refused-load-mark.test.mjs` | 1 | 1 |

## Every finding and what I did

| Finding | What I did | Check |
|---|---|---|
| **I-1** (rank above prices throws on Postać) | **Fixed.** `src/browser/view/character-skills.ts` `branchCard` fills `Math.min(rank, maxRank)` dots, so a rank at or above the prices reads as full (`price` was already `null`). The comment gives why (a change of the data that drops a price leaves such a rank, D-386). I searched for other places: `rg '\.repeat\(' src/browser/view` and `rg 'costs\.length' src/browser` found only this one throwing place (`knowledge-lines.ts:191` passes the count to `stepsCounter`, which reads the data, not the rank). The test went into `tests/view/over-limit-lines.test.mjs`, the file of the view lines above the limits: "a rank above the number of its branch's prices reads as full on the branch tile, with no price, and never throws". It covers ranks 3 and `Number.MAX_SAFE_INTEGER` for „Kontra”, through `branchCard` and `branchTiers`. | Written first: `npm test -- tests/view/over-limit-lines.test.mjs` exit 1, `RangeError: Invalid count value: -1`; after the fix exit 0, 7 pass. `tests/view/character-skills.test.mjs` exit 0 (15), `tests/view/spell-trees.test.mjs` exit 0 (7). |
| **I-2** (dead paths in `guidelines/coding.md`) | **Fixed** together with M-5. The rule "Checking a document from outside" now writes `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts` and `src/browser/account-api.ts` with their directories. | `python -B .the-way/instruction-files/check_instructions.py`: exit 0, `0 error, 0 warn, 136 info`. |
| **I-3** (D-206 broader than the server) | **Fixed** through `.the-way/elements/decisions/skill/SKILL.md`, in place in D-206. The third paragraph's first sentence is kept word for word up to "… a saved game state loaded after a conflict (D-209) included", and gains: ", once it accepts the first save after the refusal (D-399); where it refuses that save, as one of a lower version than the stored saved game state (D-210), nothing moves and the refused saved game state stays the current one." *Rationale* gains one sentence on the newer saved game state, which is not overwritten. The quote of that sentence in `tests/account-storage.test.mjs:1644` is a prefix of it and still stands. No `decision:` quote broke. Mark: `the cycle's` (the qualification the review asks; meaning narrowed to what D-399 and D-210 already give). | `python -B .the-way/elements/common/foundation_check.py` exit 0, `0 errors`. |
| **M-1** (over-limit test coverage) | **Partly fixed.** `otulinaAbove` gives Ola's earning loop an Otulina of 50 blows (she bought no „Druga skóra”), and the test name and header now say so. **Contested** for the combat result's nature energy and backpack and for the uses of a settlement. The simulation reads neither in a step of play: the stored `lastCombat.result` is read by `run.ts:811-818` only where it was just made, and otherwise only for its outcome and moment (`combat-spells.ts:121`, `game.ts:300`, `now-next.ts:45`). The settlement is read only for its kind and presence (`game.ts:602`, `:734`); its uses left are reckoned by the view (`end-window-lines.ts:119`), held by `tests/view/over-limit-lines.test.mjs`. | `npm test -- tests/sim/over-limit.test.mjs` exit 0, 8 pass. |
| **M-2** (team test quote asserts less) | **Fixed.** The case "a count lowered from 3 to 1 …" asserts `resurrectionAt(loaded.state.team, …).usesLeft === 0`. The settlement case drops its D-386 "Uses spent above …" quote, whose "leave none to spend" it does not hold, with a comment pointing to the view test that holds it. | `npm test -- tests/sim/team.test.mjs` exit 0, 27 pass. |
| **M-3** (D-104 *Verification*) | **Fixed:** "a save body with a field missing, a foreign field added, naming an account or of another type". | foundation check 0 errors. |
| **M-4** (match by kind and value broader than "untouched") | **Not changed; named for the human at the request.** D-376's third paragraph and D-459's sentence already state the match as built ("where the program before the edit holds that number in a condition of the same kind"). A match by rule and path means rewriting `heldConditions` and `editorReading` in `program-check.ts` to carry the place of each condition through `checkCondition`, a larger change than a Minor fix and one the human did not ask for. It admits no value the loaded state does not already hold. | — |
| **M-5** (wording of the shared-checks rule) | **Fixed** with I-2. The rule says "Każdy kod, który czyta dokument przychodzący spoza programu — dziś zapis gry, poprzednie programy i odpowiedzi serwera kont —", so the list reads as the whole of today. It names `src/browser/account-api.ts`, which "oddaje `null` jako odpowiedź, której nie rozumie" (seen at `account-api.ts:279-293`). It explains "którego wspólne funkcje nie dają w całości — na przykład innego zestawu kluczy niż dokładnie podany". | `check_instructions.py` 0 warn. |
| **M-6** (file table of simulation modules) | **Fixed:** `src/browser/sim/document-checks.ts` added as `copy`. `knowledge-seen.ts`, missing at the base, left as the review says. | `prettier --check` on the file passes; foundation check 0 errors. |
| **M-7** (`program-check.ts` no trust boundary) | **Fixed** through `.the-way/elements/part-map/skill/SKILL.md`. `src/browser/sim/program-check.ts` joins the *Trust boundary* of the part `simulation`, since it reads the programs of the saved game and of the previous save. `guidelines/testing.md`, table of "Trust boundaries", gains its row: `previous-save-programs-reader`, and the load's refusal held by `save-version`. | foundation check 0 errors. |
| **M-8** (account-storage tests) | **Fixed.** (1) A row "a mark that is no boolean" (`afterRefusedLoad: "true"`) in the table of unusable fields. (2) An unmarked save with `afterRefusedLoad: false` of the same version over the stored save, at the database, moving nothing, which also makes the title of the reset test true. (3) The titles and messages say "unmarked": "… and an unmarked first save or unmarked save of the same version moves nothing", and "… and an unmarked save of the same version after it moves nothing". | `npm test -- tests/account-storage.test.mjs` exit 0, 98 pass. Seen catching the mutation: `save.afterRefusedLoad === true` → `!== undefined` in `src/server/database.ts` made the reset test fail (exit 1); restored. |
| **M-9** (`account-routes.ts` comment) | **Fixed:** "The body holds `version`, `basedOn` and `game` …, and besides them at most `afterRefusedLoad` as a boolean (D-204)". | comment only. |
| **M-10** (account-api test) | **Fixed.** The test name reads "… or when it holds an own __proto__ beside its keys, and a refusal whose code is only inherited shows no code and no words of the server". A case is added: a 401 refusal whose `code` is only inherited (`withInheritedKey("code", "invalid-credentials", …)`) gives `code: null` and none of the server's words. | `npm test -- tests/account-api.test.mjs` exit 0, 41 pass. Seen catching the mutation: `refusal` reading `body.code` directly made the new case fail at line 1068 (`'invalid-credentials'` against `null`); restored. |
| **M-11** (D-206 quotes in the saver test) | **Fixed:** the five lines of `tests/view/game-saver.test.mjs` now quote "The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit". | `npm test -- tests/view/game-saver.test.mjs` exit 0, 31 pass; foundation check 0 errors. |
| **M-12** (comment over `marked`) | **Fixed:** "Whether the save submitted at `index` carries the mark of the first save after a refused load." | `npm test -- tests/view/refused-load-mark.test.mjs` exit 0, 7 pass. |
| **M-13** (comment in `app.ts`) | **Fixed:** it now says why. The server tells the first save after a refused load only by this mark (D-206), and a kept state (D-211) built after a refused load carries it, so a save that never reached the server keeps it. Checked against `state-store.ts:30` and `app.ts:304`. | comment only. |
| **M-14** (comments ending in "(D-213)") | **Fixed:** each of the six comments of `saved-game.ts` that says what is not compared now gives why, beside the number: a change of the data would otherwise refuse a save the game itself wrote. For the activity, it says that the map's suppressed skills come from the data (D-120). | `tsc --noEmit`, eslint, prettier clean. |
| **M-15** (header of the admitted test) | **Fixed:** no values of the data, and the broken line is joined. "The numbers above the limits are chosen far above what the data give, so that a later tuning of the data leaves them above it." | `npm test -- tests/sim/saved-game-admitted.test.mjs` exit 0, 13 pass. |
| **M-16** (guideline restates D-213 and lists what is not compared) | **Partly fixed.** The list of what the load does not compare is gone, replaced by "Niczego innego z danymi gry nie porównuje (D-213)" and the sentence on the stored condition (D-376, D-459). **Contested:** the rule "Odmowa zamiast wyjątku" still states what the load refuses and loads. Task *To do* 2 orders "Wytyczne zapisu … mówią to samo", and a rule must say how to write the code, so the binding shape of the check stays there. | foundation check 0 errors. |
| **M-17** (bad-number matrix) | **Fixed.** `BAD_NUMBER_FIELDS` takes a `holderOf(document, kind)`. The trip count (programs[1], and the copy for "beyond the safe integers") and the content revision (programs[1], programs[0] for "not a number" and "infinite"), formerly written field by field, now come from the table, and their eight written cases are gone. The comment over `withCatalogItems` no longer speaks of "the items of its version". | `npm test -- tests/sim/saved-game.test.mjs` exit 0, 77 pass. |

## Checks

| Command | Exit | What it showed |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`) | 0 | `0 errors` |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | `0 error, 0 warn, 136 info` |
| `python -B scripts/test.py tests/quality/test_function_and_file_size.py` | 0 | OK |
| `npm test -- tests/view/over-limit-lines.test.mjs` (test written, no fix) | 1 | `RangeError: Invalid count value: -1` |
| `npm test -- tests/view/over-limit-lines.test.mjs` | 0 | 7 pass |
| `npm test -- tests/view/character-skills.test.mjs` | 0 | 15 pass |
| `npm test -- tests/view/spell-trees.test.mjs` | 0 | 7 pass |
| `npm test -- tests/account-api.test.mjs` | 0 | 41 pass |
| `npm test -- tests/account-storage.test.mjs` | 0 | 98 pass |
| `npm test -- tests/sim/over-limit.test.mjs` | 0 | 8 pass |
| `npm test -- tests/sim/saved-game-admitted.test.mjs` | 0 | 13 pass |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 77 pass |
| `npm test -- tests/sim/team.test.mjs` | 0 | 27 pass |
| `npm test -- tests/view/game-saver.test.mjs` | 0 | 31 pass |
| `npm test -- tests/view/refused-load-mark.test.mjs` | 0 | 7 pass |
| `npm test -- tests/sim/document-checks.test.mjs` | 0 | 15 pass |
| `npm test -- tests/sim/previous-programs.test.mjs` | 0 | 39 pass |
| the two mutation runs (M-8, M-10) | 1 each | the new cases catch them; code restored |
| `eslint`, `prettier --check` on every changed code and test file | 0 | clean |

Each test file ran on its own, one at a time. Not run: the tests of `src/browser/view/app.ts` and
`src/server/account-routes.ts`, whose only change is a comment. The full gate was not run.

## Own-work check

- **Requirement most likely unmet:** I-1's "never throws and reads as full/exhausted", for every place a rank
  above the prices reaches the view. Check: the searches for `.repeat(` and `costs.length` in `src/browser` find
  no other place that subtracts the rank. The test runs both `branchCard` and `branchTiers`, the function
  `character-trees.tsx:142` calls, with a rank of 3 and with the largest safe integer.
- **Second:** that no `decision:` quote broke with D-206. Check: the foundation check reports 0 errors over all
  the quotes.

## Working copies

`.runs/executor-whole/` held the test outputs
and the copies of `account-api.ts` and `database.ts` used to restore the two mutations. Removed; `git status`
clean.

## Other places that state what changed

- D-206's old reach ("whatever the reason of the refusal"): searched over the files git lists. The only other
  place is the quote at `tests/account-storage.test.mjs:1644`, a prefix of the sentence, which still holds.
- The trust boundary of `program-check.ts`: the part map and the testing table both name it now. No invariant
  names the boundary's files.
- The rank tile: `character-trees.tsx:89` reads `card.rank` and `card.maxRank` for its label ("stopnie 3 z
  2"), which no longer throws. That label stays the stored rank, outside my change (see below).

## Defects left uncorrected

- `src/browser/view/character-trees.tsx:89`: for a rank above the prices, the label reads "stopnie {rank} z
  {maxRank}", e.g. "stopnie 3 z 2", while the dots show both filled. It no longer throws. Whether the label
  should read the clamped number too is a wording choice I left alone.
- `tests/sim/pressure.test.mjs:672`, the case „a turn of „Ucisk” dealing 3”: no slice owned it in my earlier
  reports. I did not run it here.
- M-4: the match by kind and value, named for the human at the request.

## Unread material

- `reports/review-whole-report.md`: not read beyond the findings file, which quotes the findings in the
  reviewer's words.
- `.the-way/elements/part-map/template.md` and `.the-way/elements/common/way_of_working.md`: not read. I read
  the part map skill, its `decide_entry.md` and `write.md`, and followed the existing entry's form.
- `src/browser/view/character-trees.tsx`: read only its use of the card (lines 89–113, by search).

## Searches not found or unclear

- Unclear: whether M-16 asks the rule "Odmowa zamiast wyjątku" to stop restating D-213, against task *To do* 2.
  I kept it and removed only the list.
- Not found: any other view that reads a rank against the number of prices.
