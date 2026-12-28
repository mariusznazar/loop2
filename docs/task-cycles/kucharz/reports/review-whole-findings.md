# Findings of the review of the whole change (cut from reports/review-whole-report.md, in the reviewer's words)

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
