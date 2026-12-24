# Report: executor of Slice 9

**Status:** done with concerns

The concerns: a game in play does not yet reveal the new condition (Slice 10's work, see Choices), and two statements outside my *Change* are now out of date (see Other places).

## Commits and files

`5a12b1aa feat: :eyes: add the condition „Napaść możliwa za mniej niż” (D-376, D-772)` on base 10ee2f0e. Not pushed.

| File | + | - |
|---|---|---|
| src/browser/sim/attack-cooldown.ts (new) | 39 | 0 |
| src/browser/sim/combat-spells.ts | 3 | 10 |
| src/browser/sim/data/conditions.ts | 14 | 0 |
| src/browser/sim/program-check.ts | 4 | 3 |
| src/browser/sim/program.ts | 6 | 0 |
| src/browser/sim/types.ts | 3 | 1 |
| src/browser/view/condition-edits.ts | 1 | 0 |
| tests/sim/attack-possible.test.mjs (new) | 177 | 0 |

## Checks

- Failing run first: `npm run build`, `node --test --test-concurrency=2 tests/sim/attack-possible.test.mjs` on the base code: exit 1, 0 pass, 10 fail.
- `npm run build`: exit 0.
- `node --test --test-concurrency=2 tests/sim/attack-possible.test.mjs tests/sim/conditions.test.mjs tests/sim/encounters.test.mjs tests/view/condition-edits.test.mjs`: exit 1, 77 pass, 2 fail. Both fail the same way on the base (a working copy of 10ee2f0e: `encounters.test.mjs`, 28 pass, 2 fail), so they are not this slice's:
  - „an ending exploration and first wolf produce one catalog-ordered discovery”
  - „first chill and attack in one minute keep the automatic exploration rule but never start it during combat”
  - their lists lack `throwWeapon`, `kickPaw`, `summon` of earlier slices.
- One run of the new file failed after the implementation and passed after a correction of the test, not of the code: „the condition draws nothing” had no attack, because the character died of cold in minute 218 (precondition failed). The test now keeps the body whole.
- `npm run typecheck`: exit 0.
- `python -B tests/quality/test_function_and_file_size.py` through the queue: exit 0, 2 tests OK.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npx prettier --check src/browser tests/sim/attack-possible.test.mjs`: first run warned on the test file, formatted, then exit 0. `npx eslint` on `src/browser/sim`, `condition-edits.ts` and the test: exit 0.
- Extra run, base against this change, 18 files of `tests/sim` and `tests/view` that read conditions: base 342 pass, 12 fail; change 338 pass, 16 fail. The four new reds are lists written by hand, which the *Goal* announces:
  - `data.test.mjs`: „each condition names the group of the pick it stands in”, „each condition names what it points at: …”
  - „the conditions of the pick stand in four named groups, in the order of D-290” and „the conditions stand in four named groups, in the order of the data” (`rule-pick-data.test.mjs`, `program-editor.test.mjs`)
  - The comparison was by test name, so a test red on the base could hide a further difference inside it.
- Not run: `npm test` (forbidden by the handoff), mutation testing (the reviewer's).

## Own-work check

Requirement most likely to be missed: the edges, "40 min does not hold with 40 left and holds with 39", "1 means possible now", "half after a flight, odd cooldown too", "never in a fight", "draws nothing". Check: the 10 cases of `attack-possible.test.mjs`, expected minutes written by hand (181 on forestDeep, 15 after a flight on deadZone): 10 pass.

## Walk

The change alters what a player sees: the pick of a condition, its number, and whether a rule with it starts. Checked on Windows 11, headless Chromium of playwright-core, against the local HTTPS game (`npm run local` started by `tests/browser/local-game.mjs`), with the character of `known-game.mjs` who knows everything. This was a one-off `node --test` script and not the Playwright CLI of `loop2-play`.

| Case | By what | Verdict |
|---|---|---|
| forestDeep, minute 100, number 40: the rule does not start | run screen, rule counts | pass („Wykonano 0×”, rule 1.2 runs) |
| forestDeep, minute 142 (39 left): the rule starts | run screen | pass (rule 1.1 „teraz”, „Wykonano 1×”) |
| forestEdge (no attacks): never starts | run screen | pass („Wykonano 0×” at minute 142) |
| Group „Inne” holds the condition last, with its description | program screen, computer and phone | pass |
| A rule switched to it shows 40 and unit „min” | program screen | pass |
| Typed 999 gives 240, typed 0 gives 1, typed 1 stays | program screen | pass |
| Sentence „Gdy napaść możliwa za mniej niż 1 min, postać robi: wędruj.” | program screen | pass |
| No sideways scroll | both layouts, scrollWidth read | pass (0 px) |
| Side observation | | in the full-page phone screenshot the sticky bar „← Program” lies over the middle of the editor; a guess that it is an effect of a full-page capture of a sticky element, not verified, and not from this change |

What I did not check:
- The ✓/✗ mark beside the condition in the editor during a map run (my script read no mark from the run screen's rows; it did not open the editor there).
- The condition inside a fight in the browser (the test covers it).
- The screen Wiedza and the band of a discovery: a game in play does not reveal the condition yet; left to Slice 10, which brings the branch and the reveal.

Screenshots: I looked at one of each layout, showed none to the human and kept none.

## Choices

- `revealedBy: { kind: "treeDiscovered", skill: "dodging" }` on the condition. Rejected: no `revealedBy`, which would put the condition into the Understanding of every new game and leave Slice 10 to take it out. Effect now: `newlyRevealed` reveals by `treeDiscovered` only actions, so a game in play does not reveal it until Slice 10 ("`newlyRevealed` odsłania warunek razem z drzewem"). A save carried over from an older version that holds the tree „Unik przed ciosem” gets it at once (`completed-understanding.ts`). Cost if wrong: one data row.
- "In a fight" is read as `lastCombat` with no result, as the *Goal* lists the last fight and not `activeCombat`. A run completed in the middle of a fight keeps a `null` result, so the sign of the condition stays unmet on that frozen run. Rejected: adding `activeCombat` to the view. Cost if wrong: one line.
- `attackPossibleWithin` and `minutesToPossibleAttack` both live in `attack-cooldown.ts`; `attackCooldownPassed` asks "0 minutes left". `program.ts` gets only the case.
- `description`: „Spełniony, gdy do chwili, od której napaść jest możliwa, zostało mniej minut, niż podano.”

## Other places that state what changed

Searched: „Przeciwnik ma poniżej”, `opponentHealthBelow`, `attackCooldownPassed`, „Puste —”, „Napaść możliwa”, „closed list of conditions”, „lista warunków”, in the whole tree without `.the-way`, `.runs`, `dist` and the carried documents of the tests.

Changed: the comment of the number-only conditions in `program-check.ts`; the comment of `attackCooldownPassed`.

Named only, outside my *Change*:
- `foundations/decisions.md`, D-376 *Verification* (about line 9997): „For „Napaść możliwa za mniej niż”, which no test holds yet” is now out of date; `tests/sim/attack-possible.test.mjs` holds its two "complies" items and "holding in combat".
- `tests/sim/former-names.test.mjs` (the register of identifiers, about line 70-90): `guidelines/coding-content-data.md` asks for `attackPossibleWithin` there in the same change. I left it to the slice that repairs the hand-written lists.
- The hand-written lists of the four tests above.

No code was taken over from existing code; the count of the quiet moved, it was not copied.

## Reach beyond the dispatch

`run.ts`, `combat.ts` (`viewOf`), `data/maps.ts` (cooldowns), `understanding.ts`, `completed-understanding.ts`, `data/revelations.ts`, `carried-programs.ts`, `balance/describe.mjs`, `rule-sentence.ts`, `combat-line.ts`, `rule-pick.tsx`: to see who reads conditions and the quiet. `tests/browser/local-game.mjs`, `known-game.mjs`, `screen-layout.test.mjs` and the head of `.claude/skills/loop2-play/SKILL.md`: for the walk. `walkthrough.md`, `ui_check.md` of the method.

## Working copies

Under `.runs/executor-9/`: the worktree `base` of 10ee2f0e (made twice), the walk script, its log, two screenshots, a comparison script and two result lists. All removed, the directory too, and the worktrees pruned.

## Unread material

`.claude/skills/loop2-play/SKILL.md` was not named by the dispatch; I read only its head. Of what the dispatch names: none.

## Searches not found or unclear

- A working copy under `.runs/` does not find the dependencies by itself for `npm run build`: `scripts/build.mjs` resolves `node_modules/typescript-compiler` from its own root and failed with `MODULE_NOT_FOUND`. I compiled the base with the parent's `tsc -p tsconfig.browser.json`, without a link.

## Problems observed

- Free memory fell to 3.7 GB before the walk; I waited until it was over 6 GB.
- Early in the work I staged with `git add -A src tests`; only this slice's files were in those paths, and the commit was made from explicit paths.

## Correction sent by the orchestrator: the description of the condition

- The description of `attackPossibleWithin` in `src/browser/sim/data/conditions.ts` now holds the task's sentence word for word (task.md, point 5, line 171, as the orchestrator quoted it): „Spełniony, gdy do chwili, od której stworzenie może napaść, zostało mniej minut, niż podano.” It replaces the wording under Choices above. No decision or guideline I followed asked for my wording. Line 171 was not in the *Read* of my handoff.
- Checks: `npm run build` exit 0; `node --test --test-concurrency=2 tests/sim/conditions.test.mjs` 17 pass, 0 fail; `node --test tests/sim/data.test.mjs` 74 pass, 0 fail; `npx prettier --check` on the file exit 0.
- Mismatch with the message: the test that quotes the sentence is in `tests/sim/data.test.mjs` (line 765), not in `conditions.test.mjs`, which held no such sentence on this tree.
- Commit: see `git log`, "fix: :speech_balloon: describe „Napaść możliwa za mniej niż” in the task's words".
- The walk and the screenshots above show the former sentence; the walk was not repeated, only the text changed.
