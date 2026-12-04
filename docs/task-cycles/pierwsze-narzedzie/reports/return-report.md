# Report: the return step, task pierwsze-narzedzie

- **Status:** done
- **Range:** `5d87665b28be2cdff29c68d95dab3c401b1e5071` to `a4624e039f87ac08e0f72b92f0320ca9b9cd7b60`, branch `task/pierwsze-narzedzie`.

## Return step

- **Foundation compared with code:** the entries the task changes (D-387, D-374, D-340, D-145, D-121, D-456, D-23, D-380, D-458, D-457), those the foundation step and the plan added (D-469, D-470, D-471, D-451, D-467, D-474), those the task names as unchanged (D-455, D-459, D-144, D-197, D-311, D-379, D-66, D-183, D-18, D-443, D-444, D-27, D-128, D-22, D-193, D-206, D-438, D-448, D-449, D-427), those the search by the words of the code led to (D-64, D-293, D-386, D-428, D-460, D-461, D-472, D-475, D-477, D-478, D-479, D-481), the invariants the task names with `icon-credits`, the glossary and the part map. No binding sentence, invariant, glossary entry or part of the map failed to match the code. What no longer matched was in *Verification*: eleven entries of the task still said that no test holds what tests now hold, and D-379 listed the items of the tree of simple tools whose shorter making no test holds without the toporek. All twelve are corrected (below).
- **Decisions written or changed:** *Verification* only, no binding sentence: D-23, D-121, D-145, D-374, D-379, D-380, D-387, D-456, D-457, D-458, D-469, D-471. D-340 and D-467 stand as slice 10 left them.
- **Invariants written or changed:** none.
- **Environment facts:** none new. The one outside source the change rests on that the foundation did not hold, the title of the icon, is `game-icons-hatchet-title`, written by the foundation step.
- **Glossary terms:** none. „tool”, „hatchet”, „uses” of a tool and „spare” are used in meanings a reader who knows games gives them; no added line uses „equipment” for the gear.
- **Part-map changes:** none; the new files fall under the patterns of `simulation` and `browser-view`, and the responsibilities and dependencies hold.
- **Projected entries written whole or in part:** none by this step. D-469 and D-470 are made true by the code; D-451 is made true with no change of wording or of *Verification*.
- **Rows of *Settlements to record* written:** none was missed by the foundation step. Where each stands: row 1 D-387; row 2 D-374 and the invariant `action-duration-minimum`; row 3 D-145; row 4 D-340; row 5 D-456; row 6 D-23; row 7 D-457; row 8 D-467; row 9 D-121; rows 10 and 11 the row `stoneHatchet` of `src/browser/sim/data/items.ts` with its comments, held by `tests/sim/hatchet.test.mjs`; row 16 D-387, held by `tests/sim/hatchet-gathering.test.mjs`; row 17 D-380; row 18 D-458 and D-380.
- **A choice that binds after the merge and no entry holds:** none found. The choices of the plan other than 7 and 8 (held by D-467) and the choices 4 and 5 of the orchestrator stay rows of the questions table: each is code or data held by a test, an exclusion of this task, or follows from a sentence the log holds (choice 13, the bare cell „Zbierz” of the pick of actions, from D-293).

## Commits and files

- `b635b77f` test: the lines `decision:` at the tests the clauses now name; two test names and two comments that list items or icons say them with the toporek.
- `7af62f8e` docs: the *Verification* of the eleven decisions of the toporek.
- `a4624e03` docs: the *Verification* of D-379.

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 54 | 46 |
| `tests/sim/data.test.mjs` | 4 | 2 |
| `tests/sim/discovery.test.mjs` | 1 | 0 |
| `tests/sim/gear-combat-wear.test.mjs` | 1 | 0 |
| `tests/sim/gear-state.test.mjs` | 1 | 0 |
| `tests/sim/gear-wear.test.mjs` | 3 | 0 |
| `tests/sim/hatchet-gathering.test.mjs` | 9 | 0 |
| `tests/sim/hatchet.test.mjs` | 1 | 0 |
| `tests/sim/pieces.test.mjs` | 1 | 1 |
| `tests/view/hatchet-time.test.mjs` | 2 | 0 |
| `tests/view/icons.test.mjs` | 1 | 1 |

## Foundation entries: marks, meanings and pairs

Binding sentences are unchanged, so the sentences of meaning of `reports/foundation-report.md` stand. What changes for the request is the mark of the entries that now keep a pair of examples for a part no test holds: a pair the row does not give makes the entry `the cycle's`.

| Entry | Mark now | Pairs after this step |
|---|---|---|
| D-121 | row 9 | the pair of the base, the toporek's part removed |
| D-145 | row 3 | the pair of the base, the toporek's part removed |
| D-374 | row 2 | none; a clause `tests:` added |
| D-380 | rows 17 and 18 | the pair of the base |
| D-458 | row 18 | the pair of the base |
| D-340 | row 4 | the pair of the base (slice 10) |
| D-469 | the cycle's | none |
| D-467 | the cycle's | the pair of the base (slice 10) |
| D-23 | the cycle's | an added part, below |
| D-471 | the cycle's | an added part, below |
| D-379 | the cycle's (altered by this step) | an added part, below |
| D-387 | **the cycle's** (was rows 1 and 16) | a new pair, below |
| D-456 | **the cycle's** (was row 5) | a new pair, below |
| D-457 | **the cycle's** (was row 7) | a new pair, below |

Meanings of the entries that become `the cycle's` here:

- D-387. EN: a gathering of sticks with a hatchet in a pocket is shorter by that piece's minutes and nothing else changes, and every hatchet shortens it by at least a minute; no test holds the unchanged chance and pieces. PL: zbieranie patyków z toporkiem w kieszeni trwa krócej o liczbę egzemplarza i nic poza tym się nie zmienia, a każdy toporek skraca je co najmniej o minutę; niezmienionej szansy i liczby sztuk nie trzyma żaden test.
- D-456. EN: the hatchet fits a pocket of the belt, is no weapon and changes nothing of the strike or the shield; no test holds the last. PL: toporek pasuje do kieszeni pasa, nie jest bronią i nie zmienia ciosu ani tarczy; tego ostatniego nie trzyma żaden test.
- D-457. EN: a gathering takes no hatchet from the backpack and goes as with none; no test holds its minutes with a spare in the backpack. PL: zbieranie nie bierze toporka z plecaka i przebiega jak bez toporka; jego minut z zapasem w plecaku nie trzyma żaden test.
- D-379. EN: the binding sentences stand; the *Verification* says that no test yet holds „Sprawne ręce” on the toporek. PL: zdania wiążące bez zmiany; *Verification* mówi, że „Sprawne ręce” przy toporku nie trzyma jeszcze żaden test.

The added pairs, word for word.

D-387:

> - complies: „Zbierz — Patyk” with a hatchet in a pocket succeeding with the chance 0.7 and, with „Pełna garść” bought, bringing the two pieces it brings with no hatchet
> - violates: a hatchet raising the chance of a gathering or its pieces

D-456:

> - complies: a strike with a club in the main hand and a hatchet in a pocket dealing the damage it deals with no hatchet, and the shield of the second hand taking off a blow what it takes with no hatchet
> - violates: a hatchet in a pocket changing the damage of a strike or what the shield takes off a blow

D-457:

> - complies: „Zbierz — Patyk” with no hatchet in a pocket and one in the backpack lasting the minutes of a gathering with no hatchet
> - violates: that gathering shortened by the hatchet of the backpack

D-23, the added parts of the pair:

> - complies: […] „Zbierz — Patyk” with a newer hatchet in the first pocket and an older, partly used one in the second taking the hatchet of the first pocket and leaving the uses the other has borne as they were
> - violates: […] „Zbierz — Patyk” taking the partly used hatchet of a later pocket, or the one that came into the gear first, over that of the first pocket that holds one, or taking a use from a hatchet that waits in a later pocket

D-471, the added parts of the pair:

> - complies: […] a gathering with two hatchets in the pockets adding a use to the one it takes and none to the other
> - violates: […] a count of the uses of hatchets held by the character for their kind

D-379, in the pair and in the list of the parts with no test:

> - complies: […] „Sprawne ręce” making the stone knife, the spear, the fang knife and the hatchet 2 minutes sooner for each rank […]
>
> „Sprawne ręce” on the knives, the spear and the hatchet

**For the request (tests that hold a sentence of a decision, altered):** no expectation, input or check changed. Lines `decision:` were added to cases of `tests/sim/hatchet-gathering.test.mjs` (D-145, D-374, D-387, D-457, D-471), `tests/view/hatchet-time.test.mjs` (D-374, D-387), `tests/sim/hatchet.test.mjs` (D-471), `tests/sim/data.test.mjs` (D-121, D-456), `tests/sim/discovery.test.mjs` (D-121), `tests/sim/gear-state.test.mjs` (D-456), `tests/sim/gear-wear.test.mjs` and `tests/sim/gear-combat-wear.test.mjs` (D-458). Two cases are renamed since the toporek: the list of the items in `data.test.mjs` and the credits of the icons taken from their pages in `tests/view/icons.test.mjs`; the cause lies in the data.

## What the reviews declined to judge

- The *Verification* of the entries: done above.
- D-386, a game state holding toporki made by the game's own functions saving and loading back: it holds in what was played. Probe `reports/return-probe-load.mjs`, output `reports/return-probe-load.out`, exit 0. A manual map run on Las that makes two toporki, puts a toporek on twice, breaks one and wears the pieces in 19 of its minutes loads back alike at each of its 242 minutes before the character dies of cold; an earning loop with a toporek in the first and the third pocket, the first breaking, loads back alike at its 59 minutes and after the merge. Not played: a completion of the manual run, a death, „Restart”, „Zakończ”.
- D-311's sentence on the damage in the line of the gear: left, as choice 3 of the orchestrator gives; it speaks of pieces that have damage, and D-467 says that the toporek stands there with its uses.
- The plural forms „toporki” and „toporków”: no screen shows them, as the whole review says.

## Checks

| Command (from the worktree's root) | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (on the staged edits, after the second commit and after the third) | 0 | 0 errors |
| `node node_modules/prettier/bin/prettier.cjs --check --no-config --no-editorconfig --ignore-path .gitignore` on the ten changed test files | 0 | |
| `node node_modules/eslint/bin/eslint.js` on the ten changed test files | 0 | |
| `npm test -- tests/sim/hatchet-gathering.test.mjs` | 0 | 15/15 |
| `npm test -- tests/view/hatchet-time.test.mjs` | 0 | 4/4 |
| `npm test -- tests/sim/hatchet.test.mjs` | 0 | 7/7 |
| `npm test -- tests/sim/data.test.mjs` | 0 | 63/63 |
| `npm test -- tests/sim/discovery.test.mjs` | 0 | 53/53 |
| `npm test -- tests/sim/gear-state.test.mjs` | 0 | 13/13 |
| `npm test -- tests/sim/gear-wear.test.mjs` | 0 | 17/17 |
| `npm test -- tests/sim/gear-combat-wear.test.mjs` | 0 | 10/10 |
| `npm test -- tests/sim/pieces.test.mjs` | 0 | 20/20 |
| `npm test -- tests/view/icons.test.mjs` | 0 | 47/47 |
| `npm test -- tests/sim/skills.test.mjs` | 0 | 27/27 |
| `npm test -- tests/sim/pressure.test.mjs` | 0 | 16/16 |
| `npm test -- tests/sim/gear-acts.test.mjs` | 0 | 28/28 |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 | 23/23 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 OK |
| `node scripts/build.mjs` | 0 | |
| the probe of D-386, first form, `node --test` | 1 | both cases refused as `shape`: the manual run at the minute of the death, the loop at the completion before its end was taken |
| controls of the same two moments with no toporek | 0 | refused as `shape` as well, so the refusals are of those moments and not of the toporek |
| the probe of D-386, kept form, which loads the saved states around those two moments | 0 | as above |
| a one-off reading of the minutes of making the toporek with „Sprawne ręce” at ranks 0, 1 and 2 | 0 | 15, 13, 11 |

The focused tests ran on the tree of `7af62f8e`; the third commit changes one *Verification* alone. Not run: the whole suite (handoff); the mutation tool; `check_instructions.py` (no instruction file changed); the balance instrument.

## Own-work check

Requirement most likely not met: each clause `tests:` states what a test holds and no more. Check: each clause written read against the assertions of the case that carries its line. It left five parts with no test, which keep or get a pair of examples: the chance and the pieces of a gathering with a hatchet (D-387); a strike and a shield beside a hatchet (D-456); the minutes of a gathering with a spare in the backpack (D-457); which of two hatchets of different wear a gathering takes and wears (D-23, D-471); and „Sprawne ręce” on the toporek (D-379). A comparison of each pair with the base `f56b65ba` showed the pairs of D-121, D-380 and D-458 equal to it.

## Walk

None: the step alters no behaviour a user sees in the running product, since it changes *Verification* fields of the log, comment lines and two names of tests.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The parts with no test keep a narrow pair of examples | new tests or assertions in the return step | five entries carry a pair, three of them become `the cycle's`; a later case removes each pair |
| A line `decision:` is added to each case a new clause rests on | clauses that name cases with no line, against the template | comment lines |
| D-379, which the task keeps without change, gets the toporek in the list of what no test holds | leave the list without it | one more entry before the human; cheap to undo |
| The *Verification* of D-451, D-470, D-472, D-475, D-479, D-193, D-460, D-461 and D-293 is left, though new cases quote some of them | name the toporek in clauses that already state the part generically | those clauses do not name the toporek |
| No sentence is added to D-293 for the time of a gathering with a toporek | a sentence on the bare cell „Zbierz” (choice 13 of the plan) | the choice stays in the record alone |

## Other places that state what changed

Searched the tracked files outside `.the-way` for: „hatchet”, „toporek”, „tool”; „no test holds” beside them; versions of the saved game (15, 16) and `SAVED_GAME_VERSION`; counts of items, targets and reference programs; the groups of numbers of a piece („weapon, clothing, shield”, „blows or minutes”, „ciosów”, „trzymane egzemplarzami”); the items that fit a pocket and the comments on pockets; what the first gathered stone reveals; „taken with no background”, `wood-pile` and the source commit of the icons; the words of a break and of the wear; `balance/` and `.claude/skills/` for the item names and the groups; the headers of the modules and test files the change touched.

- Changed: the *Verification* of the twelve decisions; the name of the case of the items and the comment of the items with no resource row in `tests/sim/data.test.mjs`; the name of the case of the credits' change notes in `tests/view/icons.test.mjs`; the header of `tests/sim/pieces.test.mjs` on the rows it lays on the data.
- Left, true as they stand though they name only some items: the comment of `ITEM_ROWS` in `src/browser/sim/data/items.ts` („The rope, the club and the bandage are items no map holds”), the comment of the row of the first gathered stone in `tests/sim/data.test.mjs` („brings the club”), and the comment of `withCatalogItems` in `tests/sim/saved-game.test.mjs`, older than this task.
- Left: D-311, as choice 3 of the orchestrator gives; the *Rationale* and *Rejected* of decisions.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md`, `elements/decisions/template.md`, `elements/common/way_of_working.md`, `rules.md`, the head of `elements/glossary/template.md` and WAY-95: the method of the entries and of the glossary.
- `.the-way/task-cycle/record_template.md`, the section *Return step*, and the head of `task-cycle/remarks_check.py`: the form of this report.
- `guidelines/coding.md` whole; `guidelines/testing.md`, its rules and recipes, read after the edits of the tests and checked against them (the repository's instructions name both for a change of tests).
- Foundation entries beyond those the handoff points to, found by the search above; the whole glossary and part map.
- Source and test files in ranges and by search: `src/browser/sim/tools.ts`, `gathering.ts`, the diffs of the task in `src/`, `tests/` and `guidelines/`, `tests/sim/hatchet.test.mjs` and `hatchet-gathering.test.mjs` whole.
- a private rule file of the author and another private rule file of the author of the author's private notes, which a hook of this computer gave before a script and a commit.

## Working copies

- `.runs/return/` in the task's worktree (extracts of the foundation, editing scripts, logs, the first forms of the probe), made twice: removed both times. No worktree or clone, no browser, no local start.
- Kept beside this report: `return-probe-load.mjs` and `return-probe-load.out`. The probe imports by paths relative to a directory directly under `.runs/`: copy it to `.runs/<name>/` and run it with `node` after `node scripts/build.mjs`.

## Unread material

- `reports/fix-whole-report.md`: read to line 525; the rest, tables of its informative measurement, not read.
- `.the-way/elements/decisions/examples.md` and the entries it names: not read.
- The foundation: D-387, D-374, D-145, D-121, D-23, D-456, D-457, D-458, D-380, D-469, D-471, D-340, D-467, D-451, D-470, D-472, D-474, D-479, D-193, D-460, D-461, D-475 and D-293 read whole; of D-455, D-459, D-144, D-183, D-128, D-197, D-66, D-64, D-443, D-444, D-27, D-18, D-22, D-206, D-386, D-379, D-478, D-477, D-427, D-428, D-438, D-448, D-449 and D-481 the binding sentences and *Verification*, and of D-311 most of the entry, the end of its *Rejected* not.

## Searches not found or unclear

- D-311's sentence „The line gives the damage of a piece kept piece by piece beside its wear” meets in the toporek a piece with no damage; the step read it as speaking of pieces that have damage and left it, as choice 3 of the orchestrator gives.

## Problems as observed

- A tool of the data serving another verb than „Zbierz” would shorten that action (`src/browser/sim/skills.ts`, `actionMinutes`) and wear at none, since only the end of a gathering wears a tool (`src/browser/sim/gathering.ts`); read from the code, no row of today's data is such a tool, and the task keeps further tools out of scope.
- The load refuses as `shape` the saved document of a manual map run at the minute of a death not yet settled, and of a loop's map run ended and not yet taken, with a toporek or without (the controls above). A guess, not verified: the page never saves either, since the view settles a death as it passes the time (`src/browser/view/clock.ts`).
