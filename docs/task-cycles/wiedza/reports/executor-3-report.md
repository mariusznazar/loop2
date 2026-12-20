# Report of executor 3 (slice 3, the test of the order of the five lists of the Understanding)

**Status:** done with concerns (one concern: the foundation check shows 6 errors in files outside this slice, see Checks).

## Commits and files
- `382f7c99` test: show that each of the five lists of the Understanding changes only by a discovery, which adds things after the last thing of its kind
- `tests/sim/understanding-order.test.mjs` (new, about 370 lines, 0 removed). No other file changed.

## What the test holds (6 cases, each marked `invariant: understanding-order` and `decision: D-531`, the quoted sentence being the one of row 2)
1. `discover` directly, all five kinds in one call, hand-ordered held lists (reverse of the data order): held lists stay as prefix, every kind grows, added things equal `revealed`, no thing twice, the wolf lands after fox and bear, input unchanged.
2. A game minute through `found` (stick gathered in the cold: trees, actions, conditions, items).
3. A game minute through `together` (attack plus chill on forestDeep: creatures, trees, actions, conditions).
4. A manual map run on Las in spans of 200 minutes through all its discoveries: each call only appends.
5. Every other function returning a game state (setProgram, setPace, withSaveTime, enterKnowledge, send, setPaused, advanceMinutes, passRealTime, settleDeath, settleCompletion, restart, end, loadSavedGame of savedGame) on the full Understanding with every list reversed by hand: no list changes.
6. An earning loop (startLoop, advanceLoopRun through the first chill and past, endLoopRun, passLoops, catchUp, stopLoop) on held lists where a manual run of the same minutes does discover (precondition asserted): the lists stay as found. Also marked `invariant: loop-run-knowledge`.

## Checks (command, exit code)
- `npm test -- tests/sim/understanding-order.test.mjs` — failing runs seen (mutations in the worktree, each reverted with `git checkout -- src`, exit 1 each): sort of the items in `discover` (4 cases fail); prepend of creatures in `discover` (2 fail); drop of the first tree in `discover` (4 fail); `enterKnowledge` sorting items (case 5 fails); `withCharacter` of `loop.ts` reversing items (case 6 fails). Passing run on the clean source: exit 0, 6 pass.
- `npm test -- tests/sim/discovery.test.mjs` — exit 0, 67 pass.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 6 errors, all "the quotation stands in no binding sentence of `D-416`" in `tests/view/knowledge-lines.test.mjs:56,98` and `tests/view/knowledge-screen.test.mjs:166,189,190,281`. None names my file (`grep -c understanding-order` gives 0). These files are not in my slice; I did not run the check on the slice base, so that they fail there too is inferred (my commit touches only a new file), not measured.
- `npx eslint` and `npx prettier --check` on the new file — exit 0.
- Not run: the full gate (held back by the instruction).

## Own-work check
Requirement most likely unmet: that the test catches a change that sorts a list, puts a thing before the last of its kind or drops one, in both discovery paths and for the loop. Checks: the five mutations above; each failed the test it should. A mutation I did not make: a wrong change in `together` only (the `beforeUnderstanding` path); cases 2 and 3 run through it, and a prepend or sort in `discover` shows there, but a mutation of `game.ts` alone was not tried.

## Walkthrough
Alters nothing a user sees: it adds one test file.

## Choices
- Held lists are written by hand in reverse of the data order (not computed), the full Understanding is reversed by `reverse()` of the data lists (independent of the code under test).
- Added things are not listed literally for every kind, because the added set depends on the data; the test asserts the structural requirement (prefix kept, new things after, only the revealed ones added) and literally the wolf and, for the gathered stick, `["firewood", "campfire"]` (from rows of D-121 in `tests/sim/discovery.test.mjs`). Rejected: copying today's whole output; cost if wrong: none for the invariant.
- Case 5 uses the full Understanding so no discovery can happen; discovery-capable functions are covered by 1 to 4 and 6.

## Reaches beyond the dispatch
none beyond reading `src/browser/sim/loop.ts` signatures and the existing tests `discovery.test.mjs`, `encounters.test.mjs`, `loop.test.mjs`, `knowledge-seen.test.mjs` for setups (read for fixtures, not as foundation).

## Other places that state what changed
none (the change adds a test; it alters nothing a file states). Searched: `understanding-order` over the tracked files, found the invariant entry and the test only. Code taken over: the helper `gatherHit` repeats `gatherRandomOf` of `tests/sim/discovery.test.mjs:106` (a test-local helper in each file, the same in that file's other tests; not merged because the files hold it locally and a shared helper lies outside my *Change*); the attack setup repeats `prepared` of `tests/sim/encounters.test.mjs`, named, not merged for the same reason.

## Unread material
- `guidelines/testing.md` and `guidelines/coding.md` read whole. `task.md` ranges 188-193 and 254 of the task: not read (the handoff's section carried the row; I took the sentence of D-531 from `foundations/decisions.md`). Slice *Read* ranges `understanding.ts:640-670`, `game.ts:880-940`, D-195 and `loop-run-knowledge` read. `walkthrough.md`, `ui_check.md`: not read (no change a user sees).

## Searches not found or unclear
- The slice's "Foundation entries, row 2" sentence lies in D-531 only as the fragment up to "there"; I quoted that fragment, and the foundation check shows no complaint about it.
- Working copies: none made; `.runs/executor-3/` not created.
