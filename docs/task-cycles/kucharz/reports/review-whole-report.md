FAIL 8e2ba6ed4355a6f0bf325fe54d7cd4a33b75efbb

# Review of the whole change: the cook and the mage's lantern

Judged: `git diff 7c87b2e14...8e2ba6ed4`, and whether it holds together with the incoming main (scene props, maps per character). One finding blocks: three test files fail the formatter check of the gate. The product code meets the task, and no defect of the game's behaviour was found.

## Critical

None.

## Important

### I1. Three new test files fail the gate's Prettier check

- **Place:** `tests/view/lantern-words.test.mjs`, `tests/view/lantern-pick.test.mjs`, `tests/view/archetype-note.test.mjs`.
- **What is wrong:** the files are not as Prettier 3.9.10 leaves them with its default options (long imports and object literals on one line). D-32 and the invariant `prettier-source-format` require it for every script under `tests/`.
- **Why it matters:** `tests/quality/test_quality_invariants.py`, `test_prettier_source_format`, fails, so `npm test` and CI on the pull request fail. The invariant is broken by the change's own files.
- **Evidence:** in a clean checkout of the head, `python -B -m unittest test_quality_invariants.QualityInvariants.test_prettier_source_format` (from `tests/quality`) exits 1 and names exactly these three files. Each file was already unformatted in the commit that added it.
- **Slices:** slice 20 (`31f003a81`, `lantern-words`), slice 21 (`452a54b68`, `lantern-pick`), slice 22 (`cab169aea`, `archetype-note`). The reports of these three slices record no Prettier run.
- **Fix:** `node node_modules/prettier/bin/prettier.cjs --no-config --no-editorconfig --write` on the three files; then check that each `decision:` comment still stands whole on its line.

## Minor

Within the task unless said otherwise.

1. **Untested: other camp work leaves the lantern alone.** `src/browser/sim/camp-landing.ts:146-150`. The code is right, but if the condition `action.kind === "lanternCampfire"` were always true, every finished camp action (feeding the fire, a making) would take 60 minutes from the first lantern of the chest, and no simulation test would notice. Evidence: that break put by hand into the built file, then the 1848 tests of the `tests/sim` files that mention the camp or the lantern: exit 0. `camp-lantern.test.mjs:169` only lets time pass with no work done. One case with a finished „Zasil” or „Wytwórz” and a lantern in the chest closes it.
2. **Untested: the recipe's 10 minutes.** `src/browser/sim/data/items.ts`, the lantern's `minutes: 10`. `lantern.test.mjs` passes 10 in by itself, and `data.test.mjs` only asks for an integer of at least 1, so another number would pass.
3. **The layer tests leave the cook out.** `tests/mage-sprites.test.mjs:857`, `CHARACTERS` holds the mage and the craftsman only. The joined ready frames, the part cells and "no pixel outside the parts and depths of its place" do not run for him; `README.md` step 7 says so openly. I ran them for the cook in a copy, with 18 frames and the standing columns 16 to 47: all pass, so nothing is wrong today and adding him is cheap.
4. **The scene-art skill is stale.** `.claude/skills/loop2-scene-art/SKILL.md:106` and its copy in `.agents/`: "the cook once his figure is in the data". His figure is in the data.
5. **Comments that still count two characters or two lightings.** `src/browser/sim/data/revelations.ts:36-39` (`kindled` names only „Zapal” and „Skrzesaj”); "both archetypes" or "both characters" in `src/browser/sim/data/skills.ts:107`, `tests/view/scene-clothes.test.mjs:2`, `tests/mage-sprites.test.mjs:847`, `tests/view/scene-figure.test.mjs:712`, `tests/sim/skills.test.mjs:863`, `guidelines/styleguide-browser-view.md:456`, `guidelines/testing.md:489`.
6. **Scene comments that do not fit the cook.** `src/browser/view/scene-archetype.ts:5` says the figure of every archetype lies within the envelope; the cook reaches past it. In `src/browser/view/scene.ts` the comment of `SCENE_FIGHT` says both that the envelope holds each standing character and that the cook reaches past it.
7. **Small cuts at the edge of a frame.** `src/browser/view/scene-archetype.ts`, `beside()`, may cut the cook by up to 4 columns. The fibre strip's `across.mageAt` moved from -12 to -14 cuts the mage by 4 px and the craftsman by 10 px in one frame of dying, and the cook with a carrier by 3 px in a run, while its comment says they keep clear of the edge.
8. **Comments that say more than is true.** `src/browser/sim/data/maps.ts`, `forestDeep`: "before the walls that ask for his work", though no wall asks for it yet. `src/browser/sim/landing.ts:208` and the doc of `lanternCampfire` in `types.ts`: the lantern "is asked for as it starts alone"; at the camp it is asked for at the end too.
9. **Badly reflowed comments,** short broken lines in the middle of a sentence: `actions.ts`, `landing.ts` (doc of `finishUse`), `program.ts`, the doc of `SCENE_MAGES` in `scene.ts`, `tests/cook-sprites.test.mjs` near line 217. That last file also has no `decision:` line at its tests.
10. **The words „Latarenka zgasła” rest on there being one lamp.** `src/browser/view/chronicle-entries.ts`, `burningPieceName()` takes the first item with a lamp mark, the feminine „zgasła” is fixed, a missing item gives an empty name silently, and the event does not say which item went out. In `src/browser/sim/burning-pieces.ts`, `burnedFirstLantern` wears the first `lamp` piece while the check of a lack asks for `lantern`. Both are right while there is one lamp; a second one would break them quietly.
11. **Repeated code.** `scripts/cook-sprites.mjs` repeats the frame of `scripts/craftsman-sprites.mjs`, and the rule `.team-add-note` repeats `.team-add-archetype` in `src/browser/headquarters.css`.
12. **D-71 does not name the lantern (for the return step).** The order of a game minute in D-71 does not say when a lantern burns against the end of an action and against death; the code settles it.
13. **Verification fields are behind the tests (for the return step).** Several decisions, among them D-120, D-992, D-1004 and D-1016, still say no test checks the lantern, though this change adds such tests. The text errs on the safe side.
14. **The slanted lantern touches the ground in the craftsman's hand.** The grip (2,4) departs from the drawing's plan. Cosmetic.
15. **Outside the task: `balance/craftwork.mjs`.** `givenTo` would give a cook a flint stone and `existsOnMap` throws for a lantern in a program's list. The task leaves this to its task 5; the comments say so.
16. **Outside the task: two console lines `saved-game-rescue version=38 kind=shape`** recorded in `after-merge-report.md`. The cause is not known. A state composed by hand for the walk is a likely cause, but nobody has shown it.

## The two sides of the merge

They hold together. The incoming lists of maps, scene props and region strips hold no list of actions that lacks `lanternCampfire`, and the tests adapted for the cook on „Las — głębiej” (`maps-who`, `region-strips`, `strip-lines`, `maps-screen`) pass with the reason stated.

## Declined to judge

- The drawn look of the cook, the hand over his face, his wider shield and carrier, the smaller lantern: accepted by the human.
- The sibling task's breastplate and iron pickaxe: not part of this change.
- Whether 360, 60 and 40 are good numbers for play: no measurement is made before this merge.

**Parts neither checked nor named:** none. Every decision the change edits either has a test or an invariant for the edited part, or names that part as unchecked in *Verification*.

**Checks the product gives this review:**

- StrykerJS, the mutation run: run, in two batches over the changed statements of `src/browser/sim`, with tests chosen by me and not the whole set.
  - Batch 1: 377 mutants, 345 killed, 26 survived, 6 with no coverage.
  - Batch 2: 723 mutants, 457 detected (456 killed, 1 timeout), 139 survived, 127 with no coverage. Most survivors stand in unchanged statements of `program.ts`, whose tests were not in my choice.
  - On changed lines, one survivor is a real gap: Minor 1. The rest I read as equal in behaviour, as moved older code, or as covered by a test file I had not chosen. I checked only Minor 1 against the wider set of tests.

## Checks

All runs were in a detached working copy of 8e2ba6ed4 with its own `npm ci`, except the two scripts of the-way, which ran in the task worktree.

| Check | Result |
|---|---|
| `git status`, HEAD; `.the-way` against its gitlink | clean, 8e2ba6ed4; equal |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0; 0 errors, 0 warnings |
| `python -B .the-way/task-cycle/change_file_sizes.py 7c87b2e14 8e2ba6ed4` | ok |
| `npm ci`, `npm run build`, `npm run typecheck` | 0, 0, 0 |
| `node --test --test-concurrency=2 tests/sim/*.test.mjs` | 0; 3413 pass |
| `node --test --test-concurrency=2 tests/view/*.test.mjs` | 0; 4428 pass |
| `node --test` on `cook-sprites`, `craftsman-sprites`, `mage-sprites`, `ready-hands` and the three changed balance tests | 0; 130 pass |
| `python -B -m unittest test_function_and_file_size test_guideline_tables` | 0 |
| `python -B -m unittest test_styleguide_length` | pass |
| `test_quality_invariants.QualityInvariants.test_prettier_source_format` | **1; finding I1** |
| `eslint` on the changed `.ts`, `.tsx` and `.mjs` files | 0 |
| StrykerJS batch 1, batch 2 | 0, 0 |
| Probe: the three layer tests run for the cook | pass with his own frame count and columns |
| Probe: the camp lantern worn by every action | tests stayed green; Minor 1 |

Not run:

- `npm test` as a whole: the handoff forbids it here. No pull request of the branch was found with `gh pr list`, so there is no CI result to read.
- The other tests of `tests/quality`, `tests/invariants` and the server, and the balance tests that did not change: outside what the change touches, left to CI.
- A real browser: I walked nothing myself. By the reports nobody has walked these: the camp pick with „Rozpal latarenką”, the craftsman lighting at the camp, „Zabierz”, „Wynieś” and „Wyrzuć” with a lantern, and the lantern at night on a phone.

**Long commands:** `node --test --test-concurrency=2 tests/sim/*.test.mjs` took 15 minutes 28 seconds. It runs in parallel by its own switch `--test-concurrency`; two processes were the limit set by the handoff. A first start of Stryker batch 2 used the whole simulation test set by my mistake and was stopped after about 12 minutes, still before any mutant; the run counted above is its replacement.

**Reaches beyond the dispatch:** none that changed anything. I read the user's rules for scripts, searching and git, which the session requires.

**Working copies:** one git worktree, `.runs/review-whole/head`, with my logs beside it in `.runs/review-whole/`. Both removed, and `git worktree prune` run.

**Unread material:** 12 decisions of the 142 of my index were read whole: D-52, D-71, D-120, D-474, D-539, D-542, D-560, D-640, D-992, D-1004, D-1016, D-1017. Of the other 130 I read the binding sentences. Of those, these bear on the change and stayed unread as wholes, though I read their *Verification*: D-121, D-290, D-318, D-331, D-344, D-380, D-445, D-446, D-451, D-455, D-467, D-469, D-471, D-479, D-541. The 394 decisions outside the index I know by heading only. Guidelines not read whole: `guidelines/styleguide-browser-view.md` (its headings, its diff and the sections on the screens Siedziba and Postać were read) and `guidelines/coding-browser-module.md`, whose lines longer than 3000 characters I saw cut.

**Searches not found or unclear:** why `saved-game-rescue version=38 kind=shape` was printed in the after-merge walk (Minor 16). Otherwise none.
