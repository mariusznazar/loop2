FAIL 42d44b3968d0e8e45e1f36eab0e020811e1de133

# Review of the fix of the findings of the review of the whole change — task kamien-i-tluk

- **Range:** `cdf9ec55..42d44b39` on `task/kamien-i-tluk`, 13 commits. `git rev-parse HEAD` in the reviewed worktree is `42d44b3968d0e8e45e1f36eab0e020811e1de133`, the head given; the worktree was left clean.
- **Method:** `.the-way/task-cycle/review/SKILL.md` and `fix.md`.
- **Read:** the findings file `reports/review-whole-findings.md` (my report with the orchestrator's instruction on I-2), the fix report `reports/fix-whole-report.md` whole, and the whole diff of the range.
- **Why FAIL:** one blocking finding remains, I-2. The orchestrator held it, unchanged, for the human's decision. Everything else the fix was given is fixed, or answered by evidence that I accept. The fix diff holds no new Critical or Important finding. If the cycle takes I-2 to the human in a blocked request, as the findings file says, nothing else in this range stands in the way.

## Blocking findings

### I-1 — fixed (`8c5ea57a`)

`tests/balance/progression.test.mjs:600` now quotes the first sentence of D-468 whole, from "In the comparison of a wall by the balance instrument, …" to "… while the check itself stays with the chain." `python -B .the-way/elements/common/foundation_check.py` exits 0 with `0 errors` on the head (it exited 1 with 2 errors at `cdf9ec55`).

### I-2 — remains, held for the human

Nothing in the range touches `stockOnMap`, the comparison's stock or a number of a map; I checked the diff of `balance/` and `src/browser/sim/data/maps.ts`.

In my words:
- The jar's table „z tłukiem i bez niego” still compares two programs that both fight without a club.
- The row of the club program cannot get a stone, because each candidate map's manual runs start from an empty chest, and Zbocze's best program solves no seed from an empty chest.
- The cycle cannot change this alone. The joint question forbids tuning a map to the comparison, and changing how the instrument gathers a candidate's stock goes beyond D-468 and the task's Q6.

So the finding stands until the human chooses one of the ways my review of the whole change gives, for example (a) a widened candidate's manual runs starting from the stock its own measurement brought out. The fix agent was right to change nothing for it, as instructed.

Contradiction: no

### I-3 — fixed (`5bb1e841`)

The new case in `tests/sim/weapon-wear-runs.test.mjs` ("a completion of a manual map run in which one kind of weapon alone wore …") ends a map run twice with the gear unchanged: once with the stick alone worn, once with the club alone. Each time it holds both counts of the character, with the expected values written out.

StrykerJS on `src/browser/sim/wear.ts:50-52` kills all 6 mutants there, the `.every` → `.some` mutant of `sameWear` included. It survived at `cdf9ec55`.

My report anchored the shortcut at `src/browser/sim/gear.ts:313`, but it stands at `:257`, as the fix agent found; the anchor was mine to get right.

## Minor findings (they block nothing)

| # | Verdict | Evidence |
|---|---|---|
| 1 | **answered, accepted; stays open as a note for the human** | The fix agent contests it. Naming the weapon after „uderza” needs the instrumental form of each item's name, which the items' data do not hold, and a decision on the paragraph's words, which no entry gives (D-147, D-340). Both are beyond the fix. The paragraph still reads „Mag uderza: wilk 18/24”. The request should show this to the human. |
| 2 | **answered, accepted; stays open as a note for the human** | The fix agent contests it. D-467 fixes the words „{Przedmiot} — {n} z {limit} ciosów” at the piece of the main hand, and D-311 and D-455 fix „{przedmiot} w ręku”. The style guide's *Good* quotes the line as it stands. Naming the club once would change one of those, a decision for the human, who reads the line in the request. |
| 3 | **fixed** (`bba0b4d4`) | `solvingOf` (`src/browser/sim/data/maps.ts:174-178`) refuses a rung's row whose `backpackItem` names another item than its opener's, and a new case in `tests/sim/held-items.test.mjs` holds it. Stryker kills 10 of the 11 mutants of `maps.ts:164-180`. The survivor, `opener.backpackItem?.item` → `opener.backpackItem.item` at `:175`, is equivalent: the check of the kinds just above refuses a row that gives `backpackItem` to an opener without one, so the guard is reached only where the opener has one. The other 5 mutants do not compile. |
| 4 | **fixed** (`f6bbdf25`) | One `capitalized` in `src/browser/view/capitalized.ts`, imported by `catalog-lines.ts`, `chronicle-entries.ts`, `combat-line.ts`, `gear-lines.ts` and `status-row.ts`; the two inline repeats in `status-row.ts` use it too. The view tests of those modules pass. |
| 5 | **fixed** (`1d07dd8c`) | The four `decision: D-145` lines that cited the wear sentence are gone from `tests/sim/gear-combat.test.mjs` and `tests/sim/encounters.test.mjs`. `tests/sim/weapon-wear.test.mjs` still cites that sentence, and the foundation check exits 0. |
| 6 | **fixed** (`6ca7bbd7`) | The previews read „teraz 0 dodatkowych ciosów → po kupnie 5 dodatkowych ciosów” and „teraz 0 min skrócenia → po kupnie 2 min skrócenia”, in D-199's form. The words are the fix agent's, so the request shows them to the human. |
| 7 | **fixed** (`dfac6f1a`) | A case in `tests/sim/data.test.mjs` holds that the numbers in the sentence of „Naprawa” are exactly `[ITEMS.club.repair.blows]`, so a change of the blows that leaves the sentence stale fails. The sentence stays written by hand, for its Polish grammar. |
| 8 | **left, as the orchestrator instructs** | A point for the text of the request. |
| 9 | **fixed** (`e15c2c31`) | `otherInHand` finds the piece with a type guard, and the dead `held === null` half is gone (`src/browser/sim/program.ts:670-674`). The three Stryker survivors there are the mutants I classed as equivalent in the review of the whole change: a pocket holds bandages alone, and an empty hand gives `null` either way. |
| 10 | **fixed** (`d25fbb26`) | `guidelines/coding-saved-game.md:119-127` now lists the limit of blows of each weapon among what the load checks against the data, and says that lowering a weapon's blows refuses a save at the new limit or above it. This agrees with `wear()` in `saved-game.ts`. |
| 11 | **fixed** (`feca58ca`); my wording corrected | An own `__proto__` beside the weapons already stood in `NOT_COUNTS`, so my finding was wrong to say no crafted case held `__proto__`. The fix adds `constructor` beside the weapons and `__proto__` and `constructor` in place of the club. The fix agent saw the `constructor` entry fail on a crafted reader that drops that key. |
| 12 | **left, already fixed by Slice 13** | `blowLimit` takes a `WeaponId`. |
| 13 | **fixed** (`feca58ca`) | The two edge cases that pinned combat records the game cannot make are removed. The four edges the case names stay, and a stick break the game makes is still held by the case of the current document. |
| 14 | **fixed** (`feca58ca`) | The crafted rank is now a third rank of „Sprawne ręce” at practice 35. Its prices sum to 3, which the tree's 3 points allow, so only the check of the prices refuses it. The fix agent saw it fail with that check skipped. |
| 15 | **fixed** (`ec4143c8`) | The comment of `SCENE_FIGHT` (`src/browser/sim/data/scene.ts:134-140`) now says that the fox's figure starts seven or eight columns into its frame and that the fox stands about ten pixels from the mage. |
| 16 | **fixed** (`ec4143c8`) | `scene.ts:96` and `guidelines/styleguide-browser-view.md:1605` name the rows of `SCENE_FIGHT.sink` in place of „kilka rzędów” / "a few rows" for the fox; the bear's 4 rows keep „kilka”. |
| 17 | **left, already fixed by Slice 19** | — |
| 18 | **fixed** (`7ce26d48`) | The badge case in `tests/view/scene-picture.test.mjs` holds, as a precondition, that each kind of `COMBAT_KINDS` is an action of the data. The fix agent saw it fail with `strikeWithStick` put back in the list. |

The out-of-scope note (the third rank of „Mocne wiązanie” cannot be bought) was not the fix's to change, and the fix did not change it.

## The extra repair `42d44b39`

- **What it repairs:** my review of the whole change missed this failure. `tests/invariants/test_cross_part_imports.py` failed at `cdf9ec55`, because `tests/sim/fox.test.mjs` imported `dist/browser/view/now-lines.js` and the part simulation does not depend on browser-view. My review did not run that test.
- **What it does:** it moves the case „Teraz … Walczy z lisem” to `tests/view/now-lines.test.mjs`, beside the cases of the wolf and the bear, with both of its `decision:` lines. Through the file's `nowOf` helper it checks the same row of „Teraz”, `{ icon: null, text: "Walczy z lisem", role: "text", right: null }`. The program the old case gave played no part in that row.
- **Result:** `tests/sim/fox.test.mjs` keeps its four other cases, and none of them imports the view. `npm test -- tests/invariants/test_cross_part_imports.py` exits 0 on the head. The fix agent saw the moved case fail with the fox's `nameWith` changed.
- **Verdict:** a sound repair that keeps what the case checks. No finding.

## New findings in the fix diff

- None Critical or Important.
- One Minor note, which blocks nothing: the new preview words of Minor 6 („dodatkowych ciosów”, „min skrócenia”) are the cycle's words, not the task's. They belong among what the request shows the human.

## Declined to judge

- Whether the fix agent should have edited `guidelines/coding-saved-game.md` and `guidelines/styleguide-browser-view.md` through the project skills that maintain them (the fix report's concern 2). The orchestrator answered it from `.the-way/product-guidelines/reading.md`, which I did not read for this review.

## Checks run

| Check | Where | Command | Result |
|---|---|---|---|
| Foundation check | reviewed worktree | `python -B .the-way/elements/common/foundation_check.py` | exit 0, `0 errors` |
| Instruction files | reviewed worktree | `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn, 120 info |
| Build | worktree of `42d44b39` | `node scripts/build.mjs` | exit 0 |
| Every test file the fix changed (11), with the view and simulation test files of the modules it refactored (catalog-lines, chronicle, combat-line, gear-lines, status-row, run-header, map-catalog, gear-words, knowledge-lines, actions, combat) | same | `node --test --test-reporter=dot <files>` | exit 0 |
| Cross-part imports, content identifiers, size rule | same | `npm test -- tests/invariants/test_cross_part_imports.py`, `tests/invariants/test_content_identifiers.py`, `tests/quality/test_function_and_file_size.py` | exit 0 each |
| Type check | same | `npm run typecheck` | exit 0 |
| ESLint, Prettier on the changed `.ts`/`.mjs` | same | `npx eslint …`, `npx prettier --check …` | exit 0, exit 0 |
| StrykerJS on the lines the fix changed in the simulation, and on `wear.ts:51` | same | `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/wear.ts:50-52,src/browser/sim/data/maps.ts:164-180,src/browser/sim/program.ts:664-675" --incrementalFile ""` | exit 0, 1 min 55 s. 47 mutants: 33 killed, 4 survived, 5 did not compile. `wear.ts` 100 % (6 of 6). The four survivors are the equivalent ones named under Minors 3 and 9. |

Not run, as the handoff says: the product's whole gate (`npm test`). The balance measurements were not run either; nothing in the fix touches them.

## Reaches beyond the dispatch

- `.the-way/task-cycle/review/fix.md`, the method this review follows.
- The diffs of `tests/sim/saved-game.test.mjs`, `tests/sim/fox.test.mjs` and `tests/view/now-lines.test.mjs`, read to judge Minors 11, 13 and 14 and the repair.

## Working copies

- `.runs/review-whole-fix/head`: a worktree of `42d44b39`, with junctions to the reviewed worktree's `node_modules` and `.the-way` (at `6ed3cb36`). It also held the outputs of the build, the tests and Stryker in `.runs/review-whole-fix/`.
- The junctions were removed without touching their targets, then the worktree with `git worktree remove --force` and `git worktree prune`, then the directory. Nothing is kept. No process is left running.

## Unread material

- Decisions: none read whole for this review. Its bound is the findings file and the fix diff, and the entries the fix cites (D-145, D-147, D-199, D-213, D-271, D-320, D-334, D-379, D-386, D-443, D-464, D-468) were read only by the sentences the diff quotes. D-468's first sentence is read whole, at `foundations/decisions.md:12808`.
- Guidelines:
  - `guidelines/coding-saved-game.md`: only the passage the fix changed (lines 115-130).
  - `guidelines/styleguide-browser-view.md`: only the changed line with its paragraph (1600-1608).
  - `guidelines/testing.md`: no further rule beyond those read in the review of the whole change.
- `reports/review-whole-findings.md`: read at its head and its list of findings. The rest is my own report's text, which I did not read again whole.

## Searches not found or unclear

- `src/browser/sim/gear.ts:313`, the anchor my report gave for the shortcut of I-3: wrong; the line stands at `:257`, as the fix report says.
