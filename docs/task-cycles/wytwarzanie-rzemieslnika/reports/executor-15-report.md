# Executor report — slice 15: the editing of a rule counts the craftsman's branches

**Status:** done

## Commits

- `faf211a1` — test: the tests of the repair pick and the making's time follow the craftsman's trees (2 files, +41 / −14).

## Files changed

- `tests/view/repair-pick.test.mjs` — +8 / −4 lines.
- `tests/view/program-editor.test.mjs` — +33 / −10 lines; the timing test rewritten, new helper `craftingRun`.

No product code changed.

## What changed and why

Base state (`da904cb1`): the data holds four trees of making (`weaponCrafting`, `toolCrafting`, `clothingCrafting`, and the old `toolmaking` is gone from `src/browser/sim/data/skills.ts`). The two test files still named the removed tree `toolmaking` and the branch `nimbleHands`, and created their character as the default mage, who lacks the craftsman's predispositions.

1. `repair-pick.test.mjs`
   - `runningGame()` creates the character as `craftsman` (D-120: a branch-opened action is open only when its tree is among the archetype's predispositions; the mage's cell read "robi to rzemieślnik" and was greyed).
   - `withRepairBought()` puts the branch `repair` under `weaponCrafting`, practice 35 (kept as before).
   - Assertions unchanged.
2. `program-editor.test.mjs`, test "during a map run the time of a making follows „Sprawne ręce” ...":
   - Character is a craftsman, built by the new helper `craftingRun`, which takes ranks per tree.
   - With `weaponNimbleHands` 2 and `toolNimbleHands` 2: rope 6 min, club 11 min, bandage 10 min (unchanged expectations).
   - Added a second assertion with the weapons' branch alone: rope stays 10 min, club 11 min. This is the tree-scoping check: a simulation that applied any tree's „Sprawne ręce” to every item would make the rope 6 min here and fail.

## Checks

Base run (before edits), `npm test -- tests/view/repair-pick.test.mjs`: 3 pass, 2 fail (the two tests at repair-pick.test.mjs:97 and :109; cause: the mage's greyed cell and the removed tree). The base run of `program-editor.test.mjs` was not made; its timing test used the removed `toolmaking` tree and was expected to fail, but that is inferred, not measured.

After edits:
- `npm test -- tests/view/repair-pick.test.mjs` — exit 0, 5 of 5 pass.
- `npm test -- tests/view/program-editor.test.mjs` — exit 0, 61 of 61 pass.
- `npx prettier --check tests/view/repair-pick.test.mjs tests/view/program-editor.test.mjs` — exit 0.
- `npx eslint tests/view/repair-pick.test.mjs tests/view/program-editor.test.mjs` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit 0, 0 errors.

Not run:
- The content-identifiers and rules tests (`npm test -- tests/sim/content-identifiers.test.mjs`, `tests/sim/rules.test.mjs`): required only when TypeScript under `src/browser/` changes; this slice changes none.
- The full gate (`npm test` without arguments): not run, per the human's instruction; CI is the final gate.
- No browser was started, no view walk was made, and no `progression` measurement was made (none is asked by this slice).

## Walkthrough

Not applicable: the change alters no behaviour a user sees; it changes tests only.

## Reaches beyond the dispatch

- `guidelines/testing.md` lines 1–154 and 282–563, `guidelines/coding.md`, `guidelines/coding-browser-module.md` (whole), `src/browser/AGENTS.md`, `src/browser/sim/data/skills.ts` (ranges 85–146, 530–639 and 90–130, 520–600), `tests/sim/understanding-fixture.mjs`, `src/browser/sim/data/archetypes.ts` (craftsman entry), and the `createCharacter` signature in `src/browser/sim/game.ts`. The last two are needed to see that the craftsman archetype is created by the third argument.
- `foundations/decisions.md` D-562 was read by grep and its passage (line 8723 onward), not whole. D-387 (line 7275) and D-363 (line 11671) were not read beyond what the test files quote.

## Unread material

- `foundations/decisions.md` D-387 (7275–7303) and D-363 (11671–11690): not read; the cited decisions are quoted as the test files already had them.
- `guidelines/styleguide-browser-view.md` lines 1–104 and 1517–1543: not read; the change is a test, and the styleguide governs no test.
- The plan (`plan.md`) was not opened, per the handoff.

## Other places that state what changed

Searched the two changed files for `toolmaking`, `prostych`, `nimbleHands`: no hits after the edit (grep exit 1). No product text or foundation text states the old tree in a way this change alters, so nothing else was changed.

Found outside the slice (not changed, named for the orchestrator):
- `tests/sim/actions.test.mjs` lines 491–524 (comment and the `REPAIRING` constant) still name „Wytwarzanie prostych narzędzi” and the key `toolmaking`. Not run; outside this slice's Change, so not touched.

## Defects left uncorrected

- `tests/sim/actions.test.mjs` as above; a later slice or a fix should move it to `weaponCrafting`.

## Searches not found or unclear

- The `Read` tool, on `src/browser/sim/data/skills.ts`, first returned the pre-slice tree (`toolmaking`) while `git show da904cb1:` and `grep`/`sed` in the worktree returned the four-tree data. I trusted the Bash output, which matches the commit. Possible stale read in the tool; not investigated further.
- Commit author: the git hook printed a rule that this repository's commits take the private address from the conditional gitconfig; the commit carries that address (the address left out of this record), as the rule says for this remote. Noted, not changed.

## Working copies

- `.runs/executor-15/` held only text logs of the test runs (base run, after runs, prettier/eslint/foundation output). No worktree or clone was made. The directory is removed after this report is written; its contents are described above.
