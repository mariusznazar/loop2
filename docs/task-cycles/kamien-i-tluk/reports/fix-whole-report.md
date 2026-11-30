# Report - the fix of the findings of the review of the whole change (stage `make-change`, variant "the fix of a review's findings")

**Status:** done

Base: the reviewed head `cdf9ec55`. Branch `task/kamien-i-tluk`, thirteen commits (the thirteenth, `42d44b39`, is the repair of the cross-part import the orchestrator asked for after concern 1; see its own section), each by path, none pushed, no earlier commit amended or rebased. Worktree `the task's worktree`; `.the-way` at `6ed3cb364adedacea214d2a0df690cea32f2e72f`, the commit the gitlink records.

## Commits

| Commit | Findings | Message (start) |
|---|---|---|
| `8c5ea57a` | I-1 | test: the case of the two rows of a wall's comparison quotes the first sentence of D-468 whole |
| `5bb1e841` | I-3 | test: a completion of a manual map run in which the stick alone or the club alone wore |
| `bba0b4d4` | Minor 3 | fix: a rung's row that asks for pieces of another item in the backpack than its opener's is refused |
| `1d07dd8c` | Minor 5 | test: three cases of the strike from the main hand and the case of the edit during the wait no longer cite D-145's sentence of the wear |
| `6ca7bbd7` | Minor 6 | fix: the previews of „Mocne wiązanie” and „Sprawne ręce” name a quantity that reads at rank 0 too |
| `dfac6f1a` | Minor 7 | test: the sentence of the branch „Naprawa” states the blows the repair of the club gives back |
| `e15c2c31` | Minor 9 | refactor: otherInHand finds the piece of the hand by a guard that leaves out an empty slot |
| `d25fbb26` | Minor 10 | docs: the guideline of the saved game names the limit of blows of each weapon |
| `feca58ca` | Minors 11, 13, 14 | test: the crafted counts of blows hold the key constructor and an own __proto__ …; the crafted rank above its prices is a third rank of „Sprawne ręce” …; the edges of the counts no longer pin the load's leniency |
| `f6bbdf25` | Minor 4 | refactor: one helper of the view writes a name with a capital first letter |
| `ec4143c8` | Minors 15, 16 | docs: the scene's data say that … the fox stands about ten pixels from the mage …, and with the style guide's rule of the scene … the rows of SCENE_FIGHT.sink in place of „a few rows” |
| `7ce26d48` | Minor 18 | test: the case of the badge of each action holds that each kind its list of combat leaves out is an action of the data |
| `42d44b39` | the cross-part import (orchestrator's answer 1) | test: the case of „Walczy z lisem” moves from tests/sim/fox.test.mjs to tests/view/now-lines.test.mjs |

## Files changed (`git diff --numstat cdf9ec55 HEAD`, added / removed)

| File | + | − |
|---|---|---|
| `guidelines/coding-saved-game.md` | 6 | 2 |
| `guidelines/styleguide-browser-view.md` | 1 | 1 |
| `src/browser/sim/data/maps.ts` | 9 | 1 |
| `src/browser/sim/data/scene.ts` | 6 | 3 |
| `src/browser/sim/data/skills.ts` | 2 | 2 |
| `src/browser/sim/program.ts` | 2 | 4 |
| `src/browser/view/capitalized.ts` (new) | 7 | 0 |
| `src/browser/view/catalog-lines.ts` | 1 | 5 |
| `src/browser/view/chronicle-entries.ts` | 1 | 4 |
| `src/browser/view/combat-line.ts` | 1 | 4 |
| `src/browser/view/gear-lines.ts` | 1 | 5 |
| `src/browser/view/status-row.ts` | 4 | 8 |
| `tests/balance/progression.test.mjs` | 1 | 2 |
| `tests/sim/data.test.mjs` | 8 | 1 |
| `tests/sim/encounters.test.mjs` | 0 | 1 |
| `tests/sim/gear-combat.test.mjs` | 0 | 3 |
| `tests/sim/held-items.test.mjs` | 17 | 0 |
| `tests/sim/saved-game.test.mjs` | 13 | 11 |
| `tests/sim/weapon-wear-runs.test.mjs` | 17 | 0 |
| `tests/view/character-skills.test.mjs` | 7 | 7 |
| `tests/view/scene-picture.test.mjs` | 7 | 0 |

21 files, 111 insertions, 64 deletions, to `7ce26d48`. The repair `42d44b39` adds `tests/sim/fox.test.mjs` (+3 −23) and `tests/view/now-lines.test.mjs` (+13 −0).

## Each finding

### I-1 — fixed (`8c5ea57a`)

The two `decision: D-468` lines at `tests/balance/progression.test.mjs:600-601` became one line quoting the whole first sentence of D-468 from "In the comparison of a wall by the balance instrument, …" to "… while the check itself stays with the chain." (`foundations/decisions.md:12808`), as the reviewer proposed. Check: `python -B .the-way/elements/common/foundation_check.py` exit 0, `0 errors` (it was exit 1, 2 errors at `cdf9ec55`, as the review reports); `node --test --test-reporter=dot tests/balance/progression.test.mjs` exit 0.

### I-2 — no change, as the orchestrator instructs

I made no change of `stockOnMap`, of the comparison's stock or of any map number. The reviewer and the orchestrator both say why: starting a widened candidate's manual runs from the stock its own measurement brought out goes beyond D-468 and the task's Q6, and the joint question forbids tuning Zbocze or the jar to the comparison. The question goes to the human in the request.

### I-3 — fixed (`5bb1e841`)

New case in `tests/sim/weapon-wear-runs.test.mjs`, „a completion of a manual map run in which one kind of weapon alone wore gives the character that kind's new count and the other's as it stood”: Ala holds `{ stick: 5, club: 9 }`, and a manual map run of Las with no gear completes with `{ stick: 6, club: 9 }` (the stick alone wore) and with `{ stick: 5, club: 12 }` (the club alone wore). Each holds the character's counts after the completion. The expected values are written out. The case carries D-145's sentence of the counts lasting between map runs.

Seen failing on the mutant the reviewer named, then restored:

- with the code as it stands: `npm test -- tests/sim/weapon-wear-runs.test.mjs` exit 0 (9 pass);
- `src/browser/sim/wear.ts:51` `.every` changed to `.some`: the same command exit 1, the new case failing with `AssertionError: the stick alone wore`, actual `{ club: 9, stick: 5 }`, expected `{ club: 9, stick: 6 }`;
- code restored (`git diff --stat src/` empty): the same command exit 0 (9 pass).

### Minor 1 — contested, no change

The paragraph of an encounter would name the weapon only with the instrumental form of each item's name („patykiem”, „tłukiem”). The items' data have no such form. `ITEMS` takes `name`, `plural`, `icon` and `iconTitle` from `RESOURCES` (`wordsOf` in `src/browser/sim/data/items.ts:84-87`), and the rope, the club and the bandage carry the same words of their own. Before the change the form stood in the data as the action's own words (`status: "Uderza patykiem"` of `strikeWithStick` at `71cb1f1c`), and it went away when the strike became a verb with a target (D-443). D-147 asks for "each action and its outcome in order" and gives no words. D-340 settles the chronicle's entries and names no form of an item after a verb. The creature's form after „z” stands in its data because D-147 settles it. A form of an item after a verb would be a new field of the items' data and a new decision on how the paragraph reads. The handoff says I must not write those. Leaving it as it is costs nothing today: the paragraph reads „Mag uderza: wilk 18/24”, and the weapon can be told apart by the damage and by the refill and „Załóż” lines.

### Minor 2 — contested, no change

The line of the gear reads „Wyposażenie: tłuk w ręku (Tłuk — 14 z 20 ciosów)” (`src/browser/view/gear-lines.ts:46-50`). D-467 fixes the words of the count as „{Przedmiot} — {n} z {limit} ciosów” and puts them in this line at the piece of the main hand. D-311 and D-455 give the line's form „{przedmiot} w ręku”. The style guide's rule "The body row of a map run" (`guidelines/styleguide-browser-view.md:1689` and `:1696-1700`) quotes this very line as its *Good*. Naming the item once would change the form one of those settles. That is a decision beyond the task, and the reviewer already gives it to the human, who reads the line in the request. If nothing changes, the line names the club twice, and it reads clearly. Any change re-opens D-467 or the line's form, and with it the style guide's *Good*.

### Minor 3 — fixed (`bba0b4d4`)

`solvingOf` in `src/browser/sim/data/maps.ts` now refuses a rung's row whose `backpackItem` names an item other than its opener's, with `{rung} asks for pieces of {item} in the backpack, not of its opener's item`. The rows that change only the count still compose. Test first: the new case in `tests/sim/held-items.test.mjs`, „a rung's row that asks for pieces of another item than its opener's is refused” (an opener asking for 10 stones, a row asking for 10 ropes), carries D-464's sentence that a rung changes its opener's kinds "in their numbers alone".

- without the guard (`git stash push -- src/browser/sim/data/maps.ts`): `npm test -- tests/sim/held-items.test.mjs` exit 1, `AssertionError: Missing expected exception.` on the new case;
- with the guard: the same command exit 0 (10 pass); `npm test -- tests/sim/data.test.mjs` exit 0 (59 pass at that point).

### Minor 4 — fixed (`f6bbdf25`)

New module `src/browser/view/capitalized.ts` with one pure function, `capitalized(name)`. `catalog-lines.ts`, `chronicle-entries.ts`, `combat-line.ts`, `gear-lines.ts` and `status-row.ts` import it in place of their own copies (`capitalizedName` in `status-row.ts` included). The two inline repeats of the same expression in `status-row.ts` (`discoveredItemName`, `discoveredCreatureName`) use it too. No words the player reads change. I read the style guide whole and `guidelines/coding-browser-module.md` whole before this change. Neither has a rule against a new module of pure functions. A file added after the last audit of the table *Files of this kind* has no row there and is no exemplar, so I added no row. Checks: prettier and eslint on the six files exit 0; `npm run typecheck` exit 0; `node scripts/build.mjs` exit 0, then `node --test --test-reporter=dot` on the 18 view test files of these modules and their screens (`catalog-lines`, `character-gear-pick`, `character-gear`, `character-screen`, `chronicle-entries`, `chronicle-game`, `chronicle`, `combat-line`, `end-window-game`, `end-window-lines`, `end-window`, `gear-lines`, `map-catalog`, `maps-screen`, `run-header`, `run-screen-state`, `run-screen`, `status-row`) exit 0.

### Minor 5 — fixed (`1d07dd8c`)

I dropped the four `decision: D-145 "The stick and the club lose one blow of wear …"` lines at `tests/sim/gear-combat.test.mjs:63`, `:80`, `:220` and `tests/sim/encounters.test.mjs:373`, which the reviewer says would be truer. `tests/sim/weapon-wear.test.mjs` cites that sentence three times. Checks: `npm test -- tests/sim/gear-combat.test.mjs` exit 0 (8 pass), `npm test -- tests/sim/encounters.test.mjs` exit 0 (29 pass), `foundation_check.py` exit 0.

### Minor 6 — fixed (`6ca7bbd7`); the words are mine, for the human to read in the request

The units of the previews in `src/browser/sim/data/skills.ts` changed from comparatives to quantities, so that rank 0 reads naturally. „Mocne wiązanie” now reads „teraz 0 dodatkowych ciosów → po kupnie 5 dodatkowych ciosów”, and „Sprawne ręce” reads „teraz 0 min skrócenia → po kupnie 2 min skrócenia”. The form „teraz {wartość} → po kupnie {wartość} · cena {cena}” of D-199 is kept. The screen Wiedza writes its line of steps from the same unit, as „0 dodatkowych ciosów”, „5 dodatkowych ciosów”. I rejected an absolute value: for „Sprawne ręce” the minutes differ by item, and for „Mocne wiązanie” it would mean writing the club's 20 into the data of a branch. The task's Q3 row 4 has the branches take their targets from the data, not from items named in code. If the human rejects the words, the cost is two strings in the data and seven expected lines in one test. The expected strings in `tests/view/character-skills.test.mjs` changed for that cause, the finding on the words. Checks: `npm test -- tests/view/character-skills.test.mjs` exit 0 (9 pass), `tests/view/knowledge-lines.test.mjs` exit 0 (5), `tests/view/knowledge-screen.test.mjs` exit 0 (7), `tests/sim/skills.test.mjs` exit 0 (26).

### Minor 7 — fixed (`dfac6f1a`)

I kept the sentence „Sznur cofa 10 ciosów zużycia tłuka.” written by hand, so that its Polish grammar follows the number. A new case in `tests/sim/data.test.mjs`, „the sentence of the branch „Naprawa” states the blows of wear the repair of the club gives back”, holds that the numbers in the sentence are exactly `[ITEMS.club.repair.blows]`. That is a relation between two data, so a later change of the blows that leaves the sentence stale fails. I rejected composing the number into the sentence: „cofa {n} ciosów” is wrong Polish for 2 to 4. Seen failing: with the club's `repair.blows` set to 12 for a moment, `npm test -- tests/sim/data.test.mjs` exit 1, the new case failing (with the items case, which holds the 10); the data were restored with `git checkout`, and the same command gave exit 0 (60 pass). „Obchód” does the same today; it stays outside this finding.

### Minor 8 — no change, as the orchestrator instructs (a point for the text of the request)

### Minor 9 — fixed (`e15c2c31`)

`otherInHand` in `src/browser/sim/program.ts` finds the piece with a type guard, `(piece): piece is ItemId => piece !== null && piece !== item`, and answers `held === undefined ? null : …`. The dead `held === null` half is gone. Behaviour is unchanged. Checks: prettier and eslint exit 0; `npm run typecheck` exit 0; `npm test -- tests/sim/actions.test.mjs` exit 0 (35), `tests/sim/combat.test.mjs` exit 0 (20), `tests/sim/program.test.mjs` exit 0 (19).

### Minor 10 — fixed (`d25fbb26`)

`guidelines/coding-saved-game.md`, the list of what the load checks against the data, now names the limit of blows of each weapon. The count of the character and of the map run's character is below the limit that the weapon's blows in the data and the bought ranks of „Mocne wiązanie” give (D-145, D-379). So lowering a weapon's blows in the data refuses a save whose count stands at the new limit or above it. The sentence after the list already says such a document is refused as `shape` and raises no version. The wording follows `wear()` in `src/browser/sim/saved-game.ts:676-686`. Checks: `foundation_check.py` exit 0; `python -B .the-way/instruction-files/check_instructions.py` exit 0 (0 error, 0 warn, 120 info).

### Minor 11 — fixed (`feca58ca`)

The finding says no crafted case puts `__proto__` or `constructor` among the counts. In fact an own `__proto__` beside the weapons already stood in `NOT_COUNTS` (added by `a1af2366`). The key `constructor` and the shapes of the probe of Slice 12's review that replace a weapon were missing. I added three entries to `NOT_COUNTS` in `tests/sim/saved-game.test.mjs`: an own `__proto__` in place of the club, the key `constructor` beside the weapons, and the key `constructor` in place of the club. The loop at `:3782` crafts each of them at every place of the counts (the team's characters, the map run's character, an earning loop's character, the combat's result). The case „a crafted document of the current version is refused whole as shape” (`save-version`) refuses them. Seen failing: with `wear()` changed for a moment to drop a `constructor` key before `fields`, `npm test -- tests/sim/saved-game.test.mjs` exit 1, `AssertionError: Ala's counts with the key constructor beside the weapons`. The code was restored (`git diff --stat src/` empty), and the same command gave exit 0 (57 pass). I did not see the two „in place of the club” entries fail on their own. A reader that ignored extra keys still refuses a missing club, so they catch only a reader that maps values by position, and the earlier entry „the rope in place of the club” already catches that.

### Minor 12 — no change: already fixed by Slice 13

### Minor 13 — fixed (`feca58ca`)

I removed the two cases „a turn whose strike with the club broke it” and „a combat whose every strike broke its stick” from „the counts of blows load at their edges: …”. They pinned that the load accepts combat records the game cannot make. The cause lies in the requirement: D-386 has the load admit every state the game's own functions make, and `guidelines/coding-saved-game.md`, *Odmowa zamiast wyjątku*, says „Wolno odmówić więcej, niewolno mniej”, so a stricter load must not fail a test. The four edges the test's name gives stay. A stick break the game makes stays held by „the document of the current version holds counts of blows, a strike that broke its stick, …”.

### Minor 14 — fixed (`feca58ca`)

The crafted case „a fourth rank of „Mocne wiązanie”, above its prices” became „a third rank of „Sprawne ręce”, above its prices”, at practice 35. „Sprawne ręce” has the prices 1 and 2, so its rank 3 counts 3 points spent (`skillProgress` sums the prices up to their number), and the three points of practice 35 suffice. Only the check of the prices refuses it, and a comment says so, like the comment of „Ucisk” above it. Seen isolating the reason: with the price check in `characterSkills` skipped for `nimbleHands` for a moment, `npm test -- tests/sim/saved-game.test.mjs` exit 1, `AssertionError: a third rank of „Sprawne ręce”, above its prices`. The code was restored, and the same command gave exit 0 (57 pass).

### Minor 15 — fixed (`ec4143c8`)

The comment of `SCENE_FIGHT` in `src/browser/sim/data/scene.ts` no longer says that a creature's sheets fill its frame from nose to tail. It now says that the wolf's and the bear's sheets fill their frames from the nose, within three columns of the frame's edge, while the fox's figure starts seven or eight columns into its frame, so the fox stands about ten pixels from the mage. I measured the opaque columns of each frame with a script over the PNG files: fox idle 8-62, run 8-62 / 7-61 / 7-60 / 8-62, bite and death from 7 or 8; bear idle 2-60, bite 2-60 / 3-62 / 0-63; wolf idle 0-62, bite from 0 to 3. Only the comment changed. Moving the fox closer would mean a change of the picture or of the scene's numbers, which the finding does not ask for.

### Minor 16 — fixed (`ec4143c8`)

`src/browser/sim/data/scene.ts:96` now says that the bear's and the fox's feet stand above the frame's edge "by the rows `SCENE_FIGHT.sink` gives for each", and `guidelines/styleguide-browser-view.md:1605` now says „łapami nad dołem klatki, o tyle rzędów, ile daje mu `SCENE_FIGHT.sink`”, in place of „kilka rzędów” / "a few rows". Both name the field rather than repeat the 16, which the data and the sentence at `:1603` hold. The bear's „kilka rzędów wyżej” at `:1602` stays, since its 4 rows are a few. Checks: prettier and eslint on `scene.ts` exit 0; `foundation_check.py` exit 0.

### Minor 17 — no change: already fixed by Slice 19

### Minor 18 — fixed (`7ce26d48`)

The case „the badge shows the icon of the action, the file of the rule's row, for each action” in `tests/view/scene-picture.test.mjs` now holds, as a precondition, that each kind of `COMBAT_KINDS` is an action of the data. A list naming the former `strikeWithStick` would leave the strike among the ordinary actions the case reads. Seen failing: with `COMBAT_KINDS` set to `["strikeWithStick", "kick", "dodge"]` for a moment, `node --test --test-reporter=dot tests/view/scene-picture.test.mjs` exit 1, `AssertionError: precondition: strikeWithStick is an action of the data`. The list was restored, and the same command gave exit 0.

## Checks run at the end (head `7ce26d48`)

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0, `0 errors` |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 error, 0 warn, 120 info |
| `node tests/quality/eslint-size-rules.mjs` | 0, "0 functions and files over a threshold in 395 files" |
| `python -B .the-way/task-cycle/change_file_sizes.py cdf9ec55 HEAD` | 0 |
| `npx eslint` on the 19 changed `.ts`/`.mjs` files | 0 |
| `npx prettier --check` on the same files | 0 |
| `npm run typecheck` | 0 |
| `node scripts/build.mjs` | 0 |
| `node --test --test-reporter=dot tests/balance/progression.test.mjs` | 0 |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 |
| `npm test -- tests/invariants/test_simulation_inputs.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_framework.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/invariants/test_program_closed_lists.py` | 0 |
| `npm test -- tests/invariants/test_cross_part_imports.py` | **1** at `7ce26d48`, a failure that stood at the reviewed head; 0 after `42d44b39` (see "Repair of the cross-part import") |

The focused test files of each fix are listed under its finding above, each run with exit 0 after the fix. `npx prettier --check` on `guidelines/styleguide-browser-view.md` and `guidelines/coding-saved-game.md` reports both files unformatted, and it did the same before my edits, so Markdown is not in the formatter's scope (D-32 names TS/JS). Not run: the product's whole gate (`npm test`), as the handoff and the method say; StrykerJS (the reviewer's tool); the balance measurements.

## Own-work check

- **Requirement most likely unmet:** that the I-3 case catches the shortcut in `teamAtRunEnd` in its most frequent case, a stick alone wearing with no gear. **Check:** the reviewer's mutant `.every` → `.some` at `wear.ts:51`. **Result:** the new case fails on it and passes on the code (runs above).
- **Second:** that the shared helper of Minor 4 changes no words. **Check:** the 18 view test files that read the words of the five modules. **Result:** exit 0.
- **Third:** that Minor 13's removal leaves the edges the test's name gives. **Check:** I read the case after the edit. **Result:** the four edges (stick at 7, club at 24 with the rank, club at 19 without it, none lost) stand.

No check failed and then passed on a rerun. Each failing run above is a deliberate mutant, named with its restore.

## Walkthrough

None: the fix reports no walk (WAY-406). The only change a player sees is the words of two previews on the screen Postać and the screen Wiedza (Minor 6).

## Choices, with the way rejected

- Minor 6: quantities („dodatkowych ciosów”, „min skrócenia”) rejected in favour of neither absolute values nor a sign flag in the data; reasons and cost under the finding.
- Minor 7: a test of the relation between the sentence and the data, rather than a number composed into the sentence (grammar of 2 to 4). Cost if wrong: one test to drop.
- Minor 4: a new module `capitalized.ts` rather than adding the helper to `counted-name.ts`, whose header names it the module of declining by a count. Cost if wrong: one file to merge.
- Minor 14: the rank of „Sprawne ręce” replaces the rank of „Mocne wiązanie”, because no rank above „Mocne wiązanie”'s prices can stay within the tree's 3 points (its three prices sum to 4).
- Minor 15: the comment corrected, the gap left as it is.
- Minor 13: the two cases removed rather than rewritten as records the game makes, to keep the fix as small as the finding.

No invariant test was weakened. The case of `save-version` (crafted documents) gained entries and one entry was replaced (Minor 14).

## Concerns

1. **Resolved by `42d44b39` on the orchestrator's answer; kept here as first raised.** **`tests/invariants/test_cross_part_imports.py` fails, and so will the one command of the tests.** `tests/sim/fox.test.mjs:11 imports '../../dist/browser/view/now-lines.js' (src/browser/view/now-lines.ts): the part simulation does not list the part browser-view in Depends on`. The import came with `ac5a4000` ("the fox enters the game and the scene", a slice of this change). The file did not exist at `71cb1f1c`, and neither it nor `foundations/part_map.md` differs between `cdf9ec55` and my head, so the failure stood at the reviewed head. It is no finding of my file, so I left it (fix.md: a finding the file does not hold is not mine). The review's checks did not run this test. Ways open: move the case that reads `now-lines` into `tests/view/`, or have the part map's simulation depend on browser-view for tests. The first looks like the usual way, but that is my guess. The cycle must decide before the merge.
2. **Answered by the orchestrator: a direct edit is right here (`.the-way/product-guidelines/reading.md`, and Slices 18, 21, 22, 25 did the same); kept as first raised.** I edited two guideline files directly, `guidelines/coding-saved-game.md` (Minor 10, as the handoff instructs) and `guidelines/styleguide-browser-view.md` (Minor 16). I did not follow the methods of the project skills `the-way-maintain-coding-guidelines` and `the-way-maintain-styleguide`, which AGENTS.md names for maintaining them. `task-cycle/skill/foundation_step.md` says a row naming a guidelines discipline is written "in its place by the rule of that place, in the same change as the code". I am unsure whether that rule is those skills. `foundation_check.py` and `check_instructions.py` both pass.
3. Order of reading: I changed `tests/view/character-skills.test.mjs` (Minor 6, a file of browser-view by `foundations/part_map.md`, `tests/view/**`) before I had read the style guide whole. I read it whole afterwards, before every later browser-view change. No rule of it bears on that change. The words keep D-199's form, and the guide names no preview words.
4. Commit messages cite D-199, D-213, D-271, D-320, D-379, D-386 and D-443. I took their sentences from the tests and from the guideline that quote them, and did not read those entries whole.

## Repair of the cross-part import

On the orchestrator's answer 1, commit `42d44b39`.

- **What changed:** I moved the case „„Teraz” in the minutes of an attack by the fox says „Walczy z lisem”” from `tests/sim/fox.test.mjs` to `tests/view/now-lines.test.mjs`. That file already holds the cases of `nowRows` for the wolf („Walczy z wilkiem”) and the bear („Walczy z niedźwiedziem”). The moved case stands right after the bear's, with its comment of what it catches and both of its lines `decision: D-147 "…"` and `decision: D-334 "…"`, unchanged. It checks what the old case checked: the row „Teraz” of an attack by the fox is `{ icon: null, text: "Walczy z lisem", role: "text", right: null }`. It uses the file's `nowOf` helper (the `nowRows` of the file's program with „Potem” `{ kind: "none" }`, the same „Potem” the old case gave). The old case used a program of one rule „Zawsze → Kopnij”, and the row of an attack names no rule, so the program changes nothing of what is checked. `tests/sim/fox.test.mjs` lost the case and its import of `dist/browser/view/now-lines.js`. Its head comment now says where the words of „Teraz” for the fox stand. Its four cases stay: the fox's data, the revelation by its first attack, and its two fights. None of them imports the view.
- **Seen failing at its new place:** with the fox's `nameWith` set to „lisa” in `src/browser/sim/data/creatures.ts` for a moment, `npm test -- tests/view/now-lines.test.mjs` gave exit 1, with only the moved case failing (`✖ „Teraz” in the minutes of an attack by the fox says „Walczy z lisem”`). With the data restored (`git diff --stat src/` empty), the same command gave exit 0 (13 pass).
- **Checks:**
  - `npx eslint tests/sim/fox.test.mjs tests/view/now-lines.test.mjs`: exit 0.
  - `npx prettier --check` on the same two files: exit 1 at first on `tests/sim/fox.test.mjs` (the layout left by the case's removal), then exit 0 after `npx prettier --write tests/sim/fox.test.mjs`.
  - `npm test -- tests/sim/fox.test.mjs`: exit 0 (4 pass).
  - `npm test -- tests/view/now-lines.test.mjs`: exit 0 (13 pass).
  - `python -B .the-way/elements/common/foundation_check.py`: exit 0, `0 errors`.
  - `python -B .the-way/instruction-files/check_instructions.py`: exit 0.
  - `node tests/quality/eslint-size-rules.mjs`: exit 0.
- **The Python invariants:** every file of `tests/invariants/test_*.py`, all 57, one by one with `npm test -- tests/invariants/<file>`. Each gave exit 0, `test_cross_part_imports` included (it was exit 1 before the move), and no output reported a skipped test. The longest were `test_local_start_access` (190 s), `test_loop2_container_icons` (119 s), `test_application_build_output` (109 s) and `test_walk_feasibility` (66 s).
- **Other imports from the view:** I searched all 54 files of `tests/sim/` and `src/browser/sim/` that the change adds or modifies (`git diff --name-only --diff-filter=AM 71cb1f1c HEAD -- tests/sim src/browser/sim`) for an `import`/`from` of a path holding `/view/` or `browser/view`. The search found none (grep exit 1). As a positive control, the same pattern over the whole of `tests/sim` and `src/browser/sim` finds two lines, `tests/sim/rules.test.mjs:272` and `:274`. Both are string literals that the test of the simulation's isolation feeds to its own check as forbidden forms, not imports, and the change does not touch that file. So after `42d44b39` no file of `tests/sim/` or `src/browser/sim/` of this change imports from `src/browser/view/`.

## Reaches beyond the dispatch

- `.runs/task-cycles/kamien-i-tluk/reports/review-12-report.md`, lines 32-33 and 129 (by a search for `__proto__`/`constructor`): to see which shapes the probe of Slice 12's review used, for Minor 11.
- `.the-way/task-cycle/skill/foundation_step.md`, whole: to see how a change writes guideline files (concern 2).
- `.the-way/task-cycle/remarks_check.py`, its docstring: the form of this report's last section.
- `foundations/part_map.md`, by a search of headings and globs: whether `tests/view/**` is browser-view (it is) and whether a new view file is claimed (`src/browser/view/**`).
- `src/browser/sim/data/items.ts`, `actions.ts`, `skills.ts` (whole for the branches), `saved-game.ts:150-161`, `:420-450`, `:671-686`, `skills.ts` (`skillProgress`), `gear.ts:232-278`: the code the findings name, read to fix them.
- `.runs/task-cycles/kamien-i-tluk/task-frozen.md`, by a search for the branches' words: whether the task gives the preview words (it gives none) and Q3's row 4.
- `guidelines/coding-content-data.md`, whole: before changing `maps.ts`, `skills.ts` and `scene.ts`.
- `a note of the author's vault` and `git.md`: the user's rules for scripts and commits.

## Working copies

- `.runs/fix-whole/` under the worktree (`.runs/fix-whole/`): the outputs of test runs and the script `columns.py` that measured the sprite columns for Minor 15. I made it again for the repair of the cross-part import, to hold the outputs of the 57 invariant runs. I removed it each time before returning (`rm -rf`, then `ls .runs/` shows no `fix-whole`). I first wrote one output to `.runs/fix-whole-fc1.txt`, directly under `.runs/`, and removed it at once. No worktree or clone was made. The product's build wrote `dist/` by itself, which falls outside the rule.
- The mutants of I-3, Minors 7, 11, 14 and 18, the mutant of the fox's `nameWith` in the repair, and the stash of Minor 3 were made in the worktree and restored before each commit (`git diff --stat` empty for the mutated file each time; `git status --short` clean at the end).

## Unread material

- `reports/review-whole-report.md`: read the parts my findings cite and the section *Checks run* (lines 130-174). The sections *Against the whole task*, *The foundation entries the cycle wrote*, *Slices with no review of their own* and *Declined to judge* were not read.
- `foundations/decisions.md` entries: D-145, D-147, D-340 (its first two paragraphs and fields to *Relations*), D-464, D-467 and D-468 were read whole, apart from that part of D-340. The invariants `instrument-game-agreement` and `save-version` were not opened. I-2, which `instrument-game-agreement` concerns, needed no change, and `save-version` was read through the testing guidelines' row for `src/browser/sim/saved-game.ts` and the cases themselves.
- `guidelines/testing.md`: read whole in three parts. `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-content-data.md` and `guidelines/styleguide-browser-view.md`: read whole.
- `.runs/orchestrator/decision-index.md`: not used.

## Searches not found or unclear

- `src/browser/sim/gear.ts:313`, which I-3 names for the shortcut `let changed = …`, was not found at that line; the line stands at `src/browser/sim/gear.ts:257`.
- Minor 11's "no crafted case puts `__proto__` … among the counts of blows" was unclear: an own `__proto__` beside the weapons already stood in `NOT_COUNTS` at `tests/sim/saved-game.test.mjs:3769`; only `constructor` and the shapes in place of a weapon were missing.
- Whether a guideline edit inside a task cycle goes through the project skills `the-way-maintain-coding-guidelines` and `the-way-maintain-styleguide` was unclear from the files I read (concern 2). The orchestrator answered it from `.the-way/product-guidelines/reading.md`, which I did not read myself.
