PASS 41e60ecb3c8cf2035fb96c1bd24efb530dece6f6

Review of the fix, range `54486d4f..41e60ecb`, one commit. Fixed: 7 of 7. Remaining: 0. New blocking findings: 0. New Minor: 0. The author contests none.

# Findings of the findings file

1. **Two warnings of the instruction check — fixed.** Both copies of the skill give the whole path and are the same. `check_instructions.py` on the new head: 0 errors, 0 warnings.
2. **D-367 — fixed.** The statement now gives „Obchód” the place the character has reached and says the icon goes on with a character whose „Obchód” goes on. This agrees with `mageDrawn` and `effectsAfter` in `src/browser/view/scene-memory.ts` and with `flightOf` in `src/browser/view/scene-timeline.ts`. *Relations*, *Verification* and *Rationale* follow, and the test in `tests/view/scene-round.test.mjs` holds both halves: the icon that stays where the next action is another one, and the icon that goes on. The one quotation of the old sentence, in `tests/view/gear-words.test.mjs`, was changed; my search found no other.
3. **The test of `scene-picture-coverage` — fixed.** It reads every row of `PLAYS`, its targets and both phases, but for „Zbierz” and „Obchód”. I ran my probe again in three parts, and each now fails and names the movement: moss by a target of `craft`, herb by `drop` on its way, stone by the state `rest`. On the data as they are it passes.
4. **The orphaned comment — fixed**, removed.
5. **`checkPicturesOfData` — fixed.** An address that does not begin with `/sprites/` is refused, before the name is cut from it.
6. **The name that differs only in the case of its letters — fixed.** A test case under `/sprites/` holds it, and the same test holds the address of finding 5.
7. **The doubled blank line — fixed.**

# What the fix itself may have broken

Nothing found. It changes no file under `src/`, so nothing the player sees changes. No code was written for a test. The test of finding 3 became stronger and lost no case: the kinds without a play, which it no longer lists, can show only the usual run and stand.

Changed invariant test: `scene-picture-coverage` in `tests/view/gathering-movements.test.mjs`. `tests/invariants/test_application_build_drawings.py` got a case that is of D-600 and of no invariant.

# Checks

| Check | Result |
| --- | --- |
| `check_instructions.py` | 0 errors, 0 warnings |
| `foundation_check.py` | 0 errors |
| `node --test --test-concurrency=2` on `gathering-movements`, `scene-round`, `gear-words` and `drawings-page` | exit 0, 46 pass, 0 fail |
| The three probes of finding 3, each a row added to `PLAYS` in `dist/browser/sim/data/movements.js` | each 3 pass, 1 fail, as it should |
| `test_application_build_drawings.py` | 14 tests, OK |

My own build of the head did not run: it waited in the shared queue for about 26 minutes and I stopped it. The tests ran in a worktree of the head on a copy of the author's `dist/`, built at 03:42 to 03:45, before the commit of 03:47. The fix changes nothing under `src/`. That this `dist/` was made from the committed sources is taken from the author's report and not proven by me.

Not run: the full suite (the CI's), the linter, the type check and the size check, which I take from the author's report.

# Reaches beyond the dispatch

None but the code and the entries D-364 to D-367 that finding 2 names.

# Working copies

`.runs/review-whole/fix`, a worktree of the head with a junction to `node_modules`. The junction, the worktree and the directory above it were removed, and `git worktree prune` was run; nothing is left.

# Unread material

None of what the dispatch names.

# Searches not found or unclear

None.
