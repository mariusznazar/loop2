# Report — executor of slice 3

**Status:** done with concerns

## Commit and files

Commit `b7e4ade3` on `task/skutki-w-walce-i-czary-slice-3` (worktree `skutki-w-walce-i-czary-fundament`).

| File | Added | Removed |
|---|---|---|
| `src/browser/view/combat-line.ts` | 50 | 16 |
| `tests/view/combat-line-spells.test.mjs` | 119 | 2 |
| `tests/view/combat-line.test.mjs` | 80 | 6 |
| `tests/view/gear-words.test.mjs` | 2 | 2 |
| `tests/view/tabs-area.test.mjs` | 1 | 2 |

## Checks

| Command | Exit code |
|---|---|
| `npm test -- tests/view/combat-line.test.mjs`, tests written, code unchanged | 1 (13 tests, 6 failed: blows without a weapon, condition without its item) |
| `npm test -- tests/view/combat-line-spells.test.mjs`, same | 1 (12 tests, 5 failed: blow without a weapon, the four effect cases) |
| `npm test -- tests/view/gear-words.test.mjs`, same | 1 (9 tests, 2 failed) |
| `npm test -- tests/view/tabs-area.test.mjs`, same | 1 (18 tests, 1 failed) |
| the same four after the code | 0, 0, 0, 0 (13, 12, 9, 18 passed) |
| `npm test -- tests/view/combat-line-spells.test.mjs` after the fix of two test quotations | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npx eslint` on `combat-line.ts`, `combat-line.test.mjs`, `combat-line-spells.test.mjs` | 0 |
| `npx prettier --write` on the changed files | run, files formatted |
| `foundation_check.py --skip-test-citations` | 1 (4 errors, not of this slice) |
| `foundation_check.py` (full) | 1 (5 errors, not of this slice) |
| `foundation_check.py` (full) on the base `6f5f50a5`, in a working copy | 1 (the same 5 errors) |

The errors on the base: four quotations in `tests/sim/weakening.test.mjs` (lines 112, 167, 182, 201) stand in no binding sentence of `D-144`, and `foundations/invariants.md:1551` `craftsman-first-maps` has no citing test. The `--skip-test-citations` run shows the four `D-144` ones too. The first run on my change also flagged two quotations of mine that did not begin a sentence of `D-147`; fixed before the commit.

Not run: the full gate (the cycle's run); no CI result.

## Own-work check

Requirement most likely unmet: the order inside one turn (To do 5: fire before the action, ends right after the creature's part and before the character's next action, fire's end first, no frost sentence when a stun takes the turn too). Check: the cases in `combat-line-spells.test.mjs`, the task's three-turn example word for word among them, with both effects ending together in an acting turn, a lost turn and a character-first turn. All pass.

## Walk

Behaviour a user sees: the paragraph of a fight names the weapon of a blow. Where: Windows 11, Chromium by Playwright CLI, `npm run local` over HTTPS on `127.0.0.1`, computer layout 1280 × 720 and phone layout 360 × 740 with touch. State composed with the simulation: a paused map run of Las whose last encounter `resolveCombat` played (stick taken from the backpack, then kicks), loaded through the save request.

| Case | By what | Verdict |
|---|---|---|
| a blow reads „Mag uderza patykiem: wilk …” | chronicle text read from the page, 1280 | passed |
| a kick reads „Mag kopie: wilk …” with no weapon | same | passed |
| the refill sentence still stands before the first blow | same | passed |
| the longer paragraph wraps, in `text` and Geist Mono | page reading, 1280: cell not overflowing, page not scrolling sideways | passed |
| the same in the phone layout | page reading at 360 px with touch, `phone-measure.js` | passed: nothing outside the window, no control under 48 px, no sideways scroll; only the 4 px of the tab bar that the skill names as no fault |
| side observation | console errors, screenshots | no errors |

What I did not check: the other four weapons in the running game (the unit cases hold each of the five); the condition „Mam co najmniej” (no creature has such a rule); a real phone.

Left to later slices: the sentences of effects (slice 7 walks To do 5 from „Rzucenie — jak dziś przy czarach” to the end of effects).

The console and chronicle were not saved to `.runs/checks/`: the console held no message and the whole chronicle is the one paragraph read above.

Screenshot (phone layout, the chronicle with the weapon at each blow), pushed to the public screenshots repository as D-418 and D-419 settle, on branch `loop2/skutki-w-walce-i-czary`:

![The chronicle of a map run in the phone layout, each blow naming the stick](https://github.com/mariusznazar/screenshots/blob/718c3b9ff6112069e4818ec6955c50c8b937a47a/loop2/skutki-w-walce-i-czary/combat-paragraph-weapon-360.png?raw=true)

## Concerns and choices

- **„Patyk” with a capital.** The task and the slice's *Goal* write „Mam co najmniej 3 szt. Patyk”, so the new branch capitalizes the item's name. The branch of „Zapas poniżej” in the same paragraph writes the name as the data hold it, in lower case („… szt. patyk”), though the task says „tym samym szykiem co przy „Zapas poniżej””. I followed the literal and left „Zapas poniżej” as it was (outside the slice). Rejected: lower case for the new one (contradicts the literal), capitalizing both (changes behaviour nobody asked for). Cost if wrong: one line and one expected string.
- **Spell statuses in the effect test.** The two spells do not exist yet, so the case lays made-up actions `testFrost` and `testEmber` with the statuses „Rzuca szron” and „Rzuca żar” on `ACTIONS` and removes them after. Made-up identifiers cannot collide with the real ones a later slice adds. Cost if wrong: the case is rewritten to the real identifiers.
- **Which actions name a weapon.** `combat-line.ts` asks `kind === "strike"`, as its neighbouring branches ask for „Ucisk” and „Załóż”. Rejected: reading `strikes` from the action's data.
- The words of the creature's part are split into `creatureActionWords` (the action) and `creatureTurnWords` (the turn with its effects).

## Other places that state what changed

Searched the tracked files (without `.the-way`) for a blow with no weapon („uderza: …”), „names no weapon”, „no sentence writes”, „Mam co najmniej N szt. …” and „which no test holds yet”.

- Outside my *Change*, named only: `src/browser/sim/data/items.ts:39` and `src/browser/sim/data/resources.ts:11` („no sentence writes it yet”, corrected by slice 4).
- Outside my *Change*, named only: `foundations/decisions.md:7959`, the *Verification* of `D-147`, says of „the turns and ends of effects and the weapon of a blow” that no test holds them yet; this slice's tests hold them. For the return step or the orchestrator.
- Left as they are: the `violates` and *Rejected* texts of `D-147` with „Mag uderza: wilk 18/24”, which quote the old text; the other „Mam co najmniej” hits use the editor's dotted form, a different sentence.
- Changed in my *Change*: the four test files' „Mag uderza: …” strings, and the `D-443` comment in `tabs-area.test.mjs` removed.
- Code taken over: none.

## Reaches beyond the dispatch

- `src/browser/sim/data/items.ts`, `resources.ts`, `conditions.ts`, `creatures.ts`, `program.ts` (`combatItem`), selective reads: the names, instrumentals, the weapon rows and the creature's rules the cases use.
- `tests/view/now-lines.test.mjs:150-172`: how a case lays a value on a creature.
- `.claude/skills/loop2-play/compose-state.mjs`: the way to compose a state for the walk.

## Working copies

All under the worktree `skutki-w-walce-i-czary-fundament`, all removed: `.runs/executor-3/` (scripts, logs, the base worktree `base` removed with `git worktree remove --force` and pruned, the screenshots clone, the screenshots); my files in `.playwright-cli/` (`state.json`, `signup.js`, `signin.js`, `walk.js`, `send-state.js`, `send-state2.js`). Both local starts of the game were stopped and the browser session closed. The databases under `.runs/local-start/` are the product's own.

## Unread material

`guidelines/styleguide-browser-view.md:1-104`: read the opening and the table of roles only up to the output limit, not every row of the range. `.the-way/task-cycle/change/ui_check.md`, the method file and the other named passages were read. `D-140`: read from its question through the start of its *Verification*.

## Searches not found or unclear

- The handoff's header names the worktree `…-fundament`, while the session's primary directory is the task's worktree; I worked in `…-fundament` as the handoff says and wrote the report at the path given in the task's worktree.
- `foundation_check.py --skip-test-citations`, a check of the slice, reports test quotations (`weakening.test.mjs`) all the same.
