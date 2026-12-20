FAIL d958bc3165bb626e418c8afe17cda614bd6f91d7

# Review of Slice 4 (review-4): bringing the hints back takes the tutorial's mark off the map run

- Range: `382f7c99..d958bc31`, one commit `d958bc31`; `git rev-parse HEAD` = `d958bc3165bb626e418c8afe17cda614bd6f91d7`, matches the head given.
- Files: `src/browser/sim/hints.ts` (+7 −1), `tests/sim/hints.test.mjs` (+36 −1).
- Counts: blocking 1 (Important), Minor 1, out of scope 2 (the lines of Declined to judge).

## Findings

### Important

1. **D-519 says the mark lasts until „Wznów” or a game minute; the code now also takes it off when the hints are brought back, and D-519 is left unchanged.**
   - Place: `src/browser/sim/hints.ts:25-34` (`restoreHints`) against `foundations/decisions.md:14629` (D-519, second paragraph) and `foundations/decisions.md:14634` (D-519, *Verification*).
   - What is wrong: D-519, second paragraph, binding: „A map run that the player's start began in the pause of the first paragraph carries a mark of it, which the saved game keeps, until „Wznów” or a game minute passed takes it out of that pause.” Its *Verification* lists all the ways the mark comes off: „taken off by „Wznów”, by a game minute passed and by „Restart” and not put back by „Pauza””. After `d958bc31`, `restoreHints` takes the mark off a map run that stays in that pause (`restored.paused === true`, `restored.run.pausedForTutorial === false`). So the code does something the binding sentence rules out, and the new behaviour stands in no sentence and no *Verification* of the foundation.
   - Why it matters: D-519 is the foundation entry for the mark. A later change or review of `simulation` or `browser-view` that reads D-519 will take `restoreHints` clearing the mark as a departure, and could "fix" it back. That brings back the defect of the task's *To do* 14 (a). The new test `tests/sim/hints.test.mjs` „restoring the hints takes the tutorial's mark off …” quotes D-519's first paragraph, not a sentence that says what it holds. The behaviour does follow from D-482, third paragraph („Brought back, … those of the first map run at the next map run the player starts”) and D-519, first paragraph. But the one entry that states how long the mark lasts now says less than the code does.
   - The plan and the executor both saw this and left it open. The plan's *Choices*, row of `restoreHints`, gives as „Cost if wrong”: „the sentence of D-519 on how long the mark lasts reads narrower than the code (report)”. The executor's report gives it as concern 1. No slice of the plan amends D-519 (the plan names D-519 only at lines 64, 66, 68 and 312), and task item 12 does not list it. So nothing in the cycle as planned closes the gap. This is mandated by the plan and still a defect.
   - Proposed resolution: amend D-519 through `the-way-record-decision` in this change. Its second paragraph should also name bringing the hints back (D-280, D-482) among what takes the mark off, with the pause staying. Its *Verification* should name the case of `tests/sim/hints.test.mjs`, and the `decision:` line of that case should be re-pointed to the amended sentence. The task carries the fix (item 14 (a)) and names D-519, second paragraph, as where the defect lies, so I read the amendment as within what the task carries. Whether the cycle's foundation step may write it without the human is the orchestrator's call (`.the-way/product-guidelines/reading.md`, "Hand the findings back", WAY-30).
   - Evidence: `foundations/decisions.md:14629`, `:14634`; the new case passes (`npm test -- tests/sim/hints.test.mjs`, exit 0). My probe showed `restoreHints(waiting)` gives `paused=true`, `mark=false`, and the saved document of that state loads back with `paused=true mark=false` (see Checks).
   - Contradiction: yes — D-519, second paragraph, and its *Verification* (the list of what takes the mark off).

### Minor

1. **The header comment of `tests/sim/tutorial.test.mjs` now gives too short a life for the mark.**
   - Place: `tests/sim/tutorial.test.mjs:1-3`: „… which begins in the pause when the window of the first map run is not yet shown, marked so until it leaves that pause …”. After this change, a map run can lose the mark while it stays in that pause, when the hints are brought back.
   - Why it matters: the comment misleads a reader of that file about when the mark is gone. The quotes of D-519, second paragraph, at `tests/sim/tutorial.test.mjs:121` and `:141` stay true until D-519 is amended; they need re-pointing only if the amendment of Important 1 rewords that sentence. Not blocking alone. It belongs with the fix of Important 1.

## What I checked and found sound

- **The behaviour against the task.** *To do* 14 (a): after the hints are brought back while the first map run waits, a reload must not bring the window back on that same map run. The function now clears `pausedForTutorial` on `state.run` where it is set. `leftByReload` (`src/browser/view/tutorial-tracker.ts:255-262`) needs that mark, so after a reload it is false for that map run, and the tracker sets `firstRun` from it (line 424). The next map run the player starts is paused and marked again by `sendPlayer` (`src/browser/sim/tutorial.ts:19-24`), because `hints.shown` was emptied. `src/browser/view/tutorial-tracker.ts` is unchanged, as the Goal requires.
- **The pause stays, and nothing else changes.** The spread replaces only `run`, and only where the mark is true; `paused` is untouched. A map run with no mark keeps its very object (probe: `same run obj=true`), and so does a state with no map run (`run=null`, same keys).
- **Inputs unchanged (`simulation-inputs`, D-04).** A new `run` object is built and the given state is not written (probe: `run copied: true`). The new test checks the given state with a `structuredClone` snapshot. `tests/invariants/test_simulation_inputs.py` passes.
- **The trust boundary, `src/browser/sim/saved-game.ts`.** The slice does not change the load. The load's rule on the mark (`saved-game.ts:1933-1935`) refuses a mark on a map run that is not paused, is past minute 0 or has ended. It does not refuse a paused map run at minute 0 with no mark, which D-519 already allows („a map run that comes back paused … without it”). So the state the game now makes is admitted, as D-386 requires: the probe saved `restoreHints(waiting)` with `savedGame(withSaveTime(...))` and loaded it with `loadSavedGame`, `ok: true`. The loaded state is paused, with no mark, `hints.shown = []`, `restored = true`, and the `leftByReload` predicate on it is false. The fix adds no new shape to the saved document. Hostile inputs at the boundary (wrong types, negative, fractional, huge, missing or extra keys, `__proto__`, a document of the previous version) reach code this slice leaves untouched, so the existing cases of `tests/sim/saved-game.test.mjs` still guard them; I found no state the change newly makes that the load ought to refuse. On the version raise: it is in this branch (Slice 1, version 24). Version 23 documents, with or without the mark, are refused as `version` whatever they hold, so this change is merged under the same single refusal.
- **The tests.** Red-first: the executor reports the new case failing before the change at `restored.run.pausedForTutorial` (`true !== false`). StrykerJS on `src/browser/sim/hints.ts:25-34`: 12 mutants, 12 killed, 0 survived, 0 without coverage, 0 errors. Both the removed spread and a changed condition are caught. The two whole-run `deepEqual` checks have a reason: the requirement is that nothing of the map run but the mark changes. The preconditions are marked as such. Data are chosen by identifier (`mapId: "forest"`, `characterId: 1`).
- **Guidelines.** The doc comment of `restoreHints` says why („so after a reload the window of the first map run does not stand on it; the pause itself stays”), with the decision numbers beside the reason (rule Comments, `guidelines/coding.md`). The function stays far under the size threshold. The new tests' imports come from built modules, as the other files do. No reserved choice is taken.
- **The executor's walk.** Its cases follow the Goal: 1280 × 720, then skip, bring the hints back, reload, no window on that map run, the pause kept, the next map run brings the window; and the same at 360 px with touch. Its judgment that the change alters what a user sees agrees with the change. I did not repeat the walk; I take it as the executor's claim.
- **The executor's concern 3** (the version raise is in Slice 1, not in this commit): both are on branch `task/wiedza` and go into one request, so saved games are refused once. Not a finding.

## Declined to judge

- `mage-idle.png` and `mage-run.png` extending past the 360 px window on the map run screen (executor's side observation): outside this slice and the task's item 14 (a), and not compared with the base.
- „Zwiń grupę” at 40 × 40 px under the 48 px touch target of D-396 (executor's side observation): outside this slice; not compared with the base.

## Checks run

- `npm test -- tests/sim/hints.test.mjs`: exit 0, 18 of 18 pass, the two new cases among them.
- `npm test -- tests/sim/tutorial.test.mjs`: exit 0, 23 of 23 pass.
- `npm test -- tests/view/tutorial-tracker.test.mjs`: exit 0, 16 of 16 pass.
- `npm test -- tests/invariants/test_simulation_inputs.py`: exit 0, 2 tests OK.
- `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/hints.ts:25-34"`: exit 0, 12 killed of 12, run from 21:43 to 21:47 (3 min 8 s). It was run in the reviewed worktree; it writes only to the ignored `.stryker-tmp/` and `.runs/stryker/`.
- Probe script `.runs/review-4/probe.mjs`: exit 0, against the `dist/` built by the focused runs above.
  - It checked the save and load round trip of `restoreHints(waiting)`: loads, `paused=true mark=false shown=[] restored=true`, `leftByReload` predicate false.
  - It also checked: restore twice, restore with no map run, restore of a running map run with no mark (same object), and no sharing of `run` with the given state.
  - Control: the base, the waiting state, and each half of the change alone all load once a save time is set. My first run, without `withSaveTime`, gave `shape` for every state, the controls included. That was the probe's fault, not the product's.
- Not run: the full gate (`npm test` with no file), held back by the human's instruction as the handoff gives. So the foundation check (`python -B .the-way/elements/common/foundation_check.py`) and `check_instructions.py` did not run in this review, and the gate's run of them is left to the cycle. The walk in a real browser was not repeated (see above).
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md:14625-14638` (D-519 whole): the slice's *Read* names it; I read the whole entry for its *Verification* and *Rationale*.
- `foundations/decisions.md:14587-14606` (D-482 whole): `restoreHints` cites it, and its third paragraph says where the brought-back steps of the first map run return.
- `foundations/decisions.md:4526-4538` (the opening of D-280): to see whether D-280 says anything about bringing the hints back that the change bears on. It does not; read in part only.
- `src/browser/sim/tutorial.ts` (whole), `src/browser/sim/saved-game.ts:129-135`, `:1920-1944`, `:2044-2055`, `src/browser/view/tutorial-tracker.ts:236-267`, `:420-446` (by grep), `:575-609`: the callers and the contract of the mark at the trust boundary.
- `guidelines/coding-browser-module.md:306-315`: it names `restoreHints`; I checked that it stays true. It does.
- `tests/sim/tutorial.test.mjs:1-60` and grep hits at `:121`, `:141`; `tests/sim/saved-game.test.mjs` grep for `loadSavedGame(` and `DOCUMENT`: to build the probe and to search the other places that state the mark's lifetime.
- Search for the other places that state what changed, repeated by the distinctive words of the rule („mark … until / Wznów / leaves that pause”) over `src`, `tests`, `guidelines`, `foundations`. Found: D-519 `:14629` (Important 1), `tests/sim/tutorial.test.mjs:2` (Minor 1), `:121`, `:141` (quotes, true until the amendment). `src/browser/view/tutorial-tracker.ts` (`leftByReload` doc) stays true.
- `.the-way/product-guidelines/reading.md`: to select the guidelines by the parts touched (`simulation` and tests): `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/testing.md`, the same set the slice's *Read* gives.

## Working copies

- `.runs\review-4\` (the probe and its output): removed.
- `.runs\stryker\` (Stryker's JSON report): removed. No `.stryker-tmp/` or `stryker.log` remained.
- `dist/` was rebuilt by the focused test runs. It is the product's ignored build output, not a copy of mine, and was left in place.
- `git status --short` is empty after removal, and the branch and index are untouched.

## Unread material

- `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-simulation-module.md`: read whole.
- The task (`.runs/task-cycles/wiedza/task.md`): read whole.
- The plan: read its *Foundation entries* (lines 1-29), its *Choices* (lines 305-326) and the slice's section through the handoff. The other slices' sections were not read, except a search for D-519 over the whole plan.
- The foundation entries the foundation step wrote (D-416, D-531, D-532, D-533, D-534, D-535, invariant `understanding-order`): not read. This range does not touch the Wiedza screen, the counts of Wiedza or the order of the Understanding, so none of them bears on `restoreHints`. D-531 is named in `guidelines/testing.md`, which I read.
- `.claude/skills/loop2-play/SKILL.md` (named in the slice's *Read*): not read, since I did not repeat the walk.
- `.the-way/task-cycle/change/ui_check.md` (the executor's concern 2, the missing screenshot): not read. The slice changes no look of any element, only whether the existing window stands after a reload, so I did not grade the missing screenshot.

## Searches not found or unclear

- I found no slice of the plan and no item of the task that amends D-519. It is unclear whether the cycle's foundation step may write that amendment without the human (Important 1).
- My first probe run gave `shape` for every state, the controls included, because `savedGame` was called on states with no save time. With `withSaveTime` every state loads. No product defect; recorded so the first output is not misread.
