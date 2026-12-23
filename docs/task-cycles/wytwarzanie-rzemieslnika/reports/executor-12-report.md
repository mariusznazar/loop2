# Report — executor-12 (slice 12)

**Status:** done with concerns

Final runs on commit 30a0f98d: carried-fields exit 0 (3 pass), carried-save exit 0 (44 pass).

## Commits and files

- `30a0f98d82b6445ba1f308f01b7941e69ca7bdda` feat: name the lost skill once for each mage that practised it (author (address left out)), base 450866cd.
- `src/browser/sim/carried-outings.ts` · `src/browser/sim/carried-save.ts` · `src/browser/sim/carried-team.ts` · `tests/sim/carried-fields.test.mjs` · `tests/sim/carried-save.test.mjs` · `tests/sim/carried-versions.test.mjs`: 264 added, 30 removed in all. `tests/sim/carried-documents.mjs`, in *Change*, needed no edit.

## What the code does

- `carriedSkills` drops a gone skill and gives its name only where the practice in it is not 0 (an unreadable or absent practice counts as not 0). `CarriedTeam.goneSkills` holds the names by character.
- `CarriedLoop.goneSkills` holds the gone skills whose practice waits at the loop or in its run going on.
- `lostGoneSkills` in `carried-save.ts` joins the two after `closedOutings`, once per character and name. A death settled by the closing that raised the generation leaves only what the loop paid after it.
- `discovered` no longer names a gone tree as a discovery; the seen count is reckoned as before.

## Checks

Base (450866cd, the worktree before any edit):
- `npm test -- tests/sim/carried-save.test.mjs`: exit 1, 2 fail (version 24 shape; list of the Understanding).
- `npm test -- tests/sim/carried-versions.test.mjs`: exit 1, 4 fail (versions 24, 25, 26; identifiers of version 24).
- carried-fields, carried-team, carried-outings, knowledge-seen, page-carried-save: exit 0.

All six base failures are ones this slice's *Goal* repairs.

Tests written first, before the code:
- carried-save: exit 1, 6 fail; carried-versions: exit 1, 4 fail.
- carried-fields, with the new version 26 check: exit 0 before the code, since it checks coverage and not this slice's rule.

After the change:
- carried-save: exit 0 (44 pass)., rerun on the commit: exit 0 (44 pass).
- carried-versions: exit 0 (10). carried-team: exit 0 (28). carried-outings: exit 0 (22). knowledge-seen: exit 0 (10). `tests/view/page-carried-save.test.mjs`: exit 0 (6). carried-fields: exit 0 (3) on the commit.
- Version 26 field check seen failing: with the reader's `pace` replaced by the new game's, `npm test -- tests/sim/carried-fields.test.mjs` exit 1, `game.pace` named by both field tests. Code restored afterwards (the diff holds no trace).
  - A first try with `field("noPace")` failed at the TypeScript build (exit 1), not at an assertion; it was replaced.
- `foundation_check.py --skip-test-citations`: exit 0, 0 errors (final).
- `foundation_check.py` without the flag: exit 1, one error: `foundations/invariants.md:1551: craftsman-first-maps reads test and no test cites it`. Not of this slice (no file of my diff touches it, and `git grep` finds no citation on the base).
- `npx prettier --check` and `npx eslint` on the changed files: clean. `node tests/quality/eslint-size-rules.mjs`: 0 over a threshold.

Not run: the full gate (the handoff forbids it); `progression` measurement (not asked).

## Own-work check

Requirement most likely unmet: "pieces the mage made keep their numbers". A probe carried `DOCUMENT_OF_26` and printed the chest pieces before and after: the three chest pieces stand unchanged, and the pieces the outings give back stand beside them with their numbers. Probe removed.

## Walkthrough

The slice changes what a player sees (the lines of „Przepadło” above a carried game). I did no walk in a browser: the view code is unchanged, `page-carried-save.test.mjs` passes, and the walk of a carried save with practice in the gone skill is left to the slice of the notice or to the return step.

## Concerns

1. The plan and task name "an unsettled first pass of a map" as a source of practice the reader pays first. The reader pays none from it: a completion's practice is paid in its game minute (`completionSettled` in `game.ts`), and the settlement only returns a resurrection use. That practice already stands on the character in the document, so it is counted with the character's own. What an unsettled **death** can do is take all practice (no use left); then the gone skill is not named for the character's own practice, since the death took it and not the carrying (D-96 names no practice a run loses). If the human wants it named there too, drop the generation condition in `lostGoneSkills`.
2. The plan says the identifier test of version 24 "now names the two gone ones". The version 24 document holds one gone identifier, the skill `toolmaking`; it holds no `nimbleHands` (searched `carried-documents.mjs` and `saved-game-version-24.json`: 0 hits). The test excepts `toolmaking` from the walk and asserts both former names answer.
3. The version 26 field check counts a field as carried where taking it out changes the carrying of that document or of a current-version document: one older document leaves many fields equal to a new game's (`nextCharacterId`, `traits`, `run.copy.base` and more), which a check of it alone reports as uncarried. Versions 24 and 25 still have no field check, although `guidelines/coding-saved-game.md` asks one for every version from 24; a probe showed the same kind of list for them as for 26.
4. `guidelines/coding-saved-game.md` and D-548 (`a skill its archetype no longer teaches is lost and named`) read as before. D-548 is about a skill the data still hold, so it stays true; the general rule "a gone skill is named only where practice is lost" is recorded only for this one skill (D-563).

## Choices

- Gone practice travels as names beside the skills, not as entries in `skills`. Rejected: keeping the gone entry through the closing, which would change whether a death spends a use (`hasNoPractice`) and reach `keptTrees` with an unknown skill. Cost if wrong: a small rework of two types.
- An unreadable practice of a gone skill is named. Rejected: silence, which could hide a loss. Cost if wrong: one extra line for a damaged save.
- Two mages of one name show as one line with "× 2", as equal losses always do (`lossesOf`).

## Reach beyond the dispatch

- `src/browser/sim/carried-outings.ts`, outside *Change*: the loop reader drops a gone skill's practice, so the name could not be given without it. This is also an edit outside the files the plan lists.
- `src/browser/sim/closed-outings.ts`, `game.ts` (`settleCompletion`, `completionSettled`), `resurrection.ts` (`teamAfterDeath`): read, to find what the closing pays and takes.
- D-563 and D-546, read for the rule of the loss and of what the closing pays.

## Other places that state what changed

Searched with `rg -U` over tracked files (without `.the-way` and `carried-documents.mjs`): `gone skill`, `skill gone`, `lost and named`, `gone entry`, `gone tree`, `gone discovery`. Changed: the doc comments of `carriedSkills` and `discovered`. Read and left, still true: D-548 and the tests quoting it, D-206, D-546, D-547, the comments of `carriedMaps` and `carriedChest`. No repeat of code was taken over.

## Working copies

None (no worktree or clone). `.runs/executor-12/` holds my test logs and two edit scripts; the probe script was removed.

## Unread material

- `docs/task-cycles/wytwarzanie-rzemieslnika/task.md` ranges: read as copied in the handoff; I also printed lines 115-135 (cut at 1500 characters) and grep hits for "wypłaca".
- `tests/sim/carried-documents.mjs`: read in part (lines 1-420, 560-660 in part, greps and a dump of the fields I needed).
- `tests/sim/carried-save.test.mjs`: read in part (the ranges around the changed tests and its list of tests), although `slice.md` asks for a changed file whole.
- `tests/sim/carried-versions.test.mjs`, `carried-fields.test.mjs`: read whole.

## Searches not found or unclear

- "the two gone ones" (concern 2) and the practice of an "unsettled first pass" (concern 1).
