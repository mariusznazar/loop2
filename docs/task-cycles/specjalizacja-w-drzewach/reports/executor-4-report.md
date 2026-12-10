# Executor report: slice 4 — „Parowanie” and „Podcięcie”, the weakening after a hit

**Status:** done with concerns. The slice's change is committed and its focused checks pass. The walk in the running game reached the two branches on Postać and Wiedza, but did not reach a fight with the wolf, so the fight case is unchecked (see the walk section). One possible gap for the orchestrator: rows 14 and 16 of the settlements also name „Kontra”, which this slice's Goal does not cover (see *Searches not found or unclear*).

**Worktree:** `the task's worktree`, branch `task/specjalizacja-w-drzewach`, base `4addb7e3`.

**Commits:** `85e488d9` — "feat: :sparkles: add Parowanie and Podcięcie, the weakening of the creature's next blow after a hit" (7 files, +285 / −8).

| File | Change |
|---|---|
| `src/browser/sim/data/skills.ts` | new effect kind `weakening`; branches `parry` (Parowanie, tier 5, „Walka bronią jednoręczną”, costs 2, 3) and `legSweep` (Podcięcie, tier 4, „Kopanie”, costs 2, 2); unit „obrażenie/obrażenia/obrażeń mniej” |
| `src/browser/sim/combat-spells.ts` | `Fight` gains `pendingDodge: boolean` (whether a dodge set the waiting reduction) |
| `src/browser/sim/combat.ts` | a strike or kick with a bought rank sets the waiting reduction by the rank's amount (`weakenedAfter`); only a reduction of „Odskocz” gives dodge practice; `pendingDodge` reset at the creature's blow |
| `tests/sim/weakening.test.mjs` | new, written first: 11 tests |
| `tests/sim/tiers.test.mjs` | table gains `parry` at 5 and `legSweep` at 4 |
| `tests/view/knowledge-lines.test.mjs` | Kopanie count „1 gałąź” → „2 gałęzie” |
| `tests/view/knowledge-screen.test.mjs` | Kopanie count → „2 gałęzie”; steps list gains the Podcięcie row „bez gałęzi 0 obrażeń mniej”, „I 2 obrażenia mniej · 2 pkt”, „II 4 obrażenia mniej · 2 pkt” (derived from the data: base 0, step 2, prices 2 and 2) |

Nothing of the change enters the saved state; `Fight` is per encounter.

## Checks

Each command ran from the worktree root. Exit codes are from the final runs.

- Red run, before any product code: `npm test -- tests/sim/weakening.test.mjs`, exit 1. Seven tests failed on their assertions (the six strike, kick and dodge sequences with a rank of Parowanie or Podcięcie, and the data test, which failed on `BRANCHES.parry` being undefined). Four passed by design: the no-rank cases and the „no dodge practice” guard, which the base already satisfies.
- `npm test -- tests/sim/weakening.test.mjs`: exit 0, 11 of 11 pass.
- `npm test -- tests/sim/combat.test.mjs`: exit 0, 20 pass.
- `npm test -- tests/sim/combat-spells.test.mjs`: exit 0, 9 pass.
- `npm test -- tests/sim/shield.test.mjs`: exit 0, 11 pass.
- `npm test -- tests/sim/skills.test.mjs`: exit 0, 27 pass.
- `npm test -- tests/sim/tiers.test.mjs` (in my Change, not in the handoff's list): exit 0, 6 pass.
- `npm test -- tests/view/knowledge-lines.test.mjs`: exit 0, 6 pass.
- `npm test -- tests/view/knowledge-screen.test.mjs`: exit 0, 9 pass. Before the steps row was added to its expectation it failed with exactly the new row; that was the expected change, not a regression.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0. `characterTurn` grew by one line and the size rule still passes.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 13 errors, none in files of this slice. The errors are in `tests/sim/gear-acts.test.mjs:61,163`, `tests/sim/gear-pieces.test.mjs:134`, `tests/sim/gear-state.test.mjs:137`, `tests/view/character-screen.test.mjs:415`, `tests/view/judging-cache-gear.test.mjs:127,153,172,195,215,357`, `tests/view/knowledge-screen.test.mjs:410` (a D-416 quotation line I did not touch; the same text is in the base file), and `tests/view/maps-screen.test.mjs:1446`. These are the quotation rule of the check (a quotation must begin a sentence of the decision). I did not run the check on the base to confirm each one, so "pre-existing" is by file, not measured. My own eight errors in `tests/sim/weakening.test.mjs` were fixed by quoting whole sentences of D-144, D-193 and D-498.
- `npx prettier --check` on the seven changed files: exit 0.
- `npx eslint` on the changed `.ts` and the new test: exit 0.
- Not run: the full `npm test` (held back by the orchestrator), `python -B .the-way/instruction-files/check_instructions.py`, and the balance measurement. The slice changes a combat branch's effect and a branch's price, but no curve of practice and no healing item, so the full `progression` measurement of AGENTS.md does not apply by its text; the orchestrator should confirm that.

## Own-work check

Requirement: a rank of Parowanie or Podcięcie takes 2 off the creature's next blow, the waiting reduction is replaced by its source, a weakening gives no dodge practice, and a strike or kick with no rank changes nothing. Check: the eleven tests of `tests/sim/weakening.test.mjs`, run on the resolved fight of the wolf (strike 7, 24 health). Result: all 11 pass. Mutations I reasoned through but did not run (no mutation tool is adopted for this part): a weakening that adds to a waiting dodge reduction (the replace test should fail); a weakening that counts as a dodge (the practice count should fail); a kick or strike that sets with no rank (the no-rank tests should fail); a rank that gives 1 instead of 2 (the two-rank test should fail).

## Walk in the running game

Per `task-cycle/change/walkthrough.md` and `.claude/skills/loop2-play/SKILL.md`. The state was composed with `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-4-walk-compose.mjs` (saved as `executor-4-walk-state.json` beside this report): character „Agent” with „Walka bronią jednoręczną” at 550 practice, „Kopanie” at 60, Parowanie and Podcięcie bought at one rank each, and a program of „Kopnij” then „Eksploruj”. The game ran with `npm run local` at `https://127.0.0.1:50267` in Playwright CLI 0.1.22; the account was made through the login card; the state was sent with the ordinary save request (revision 14).

Cases:

1. Postać, the tree „Walka bronią jednoręczną” (poziom 6, 550 / 870, 3 pkt left) — verdict: correct. Line read: `Parowanie 1/2 — Cios bronią osłabia następny cios stworzenia · teraz 2 obrażenia mniej → po kupnie 4 obrażenia mniej · cena 3`. The price is the second rank's (3), the points left are 3 of 5.
2. Postać, tree „Kopanie” (poziom 4, 60 / 105, 1 pkt left) — verdict: correct. Line read: `Podcięcie 1/2 — Kopnięcie osłabia następny cios stworzenia · teraz 2 obrażenia mniej → po kupnie 4 obrażenia mniej · cena 2`.
3. Wiedza, counts of the trees — verdict: correct. „Walka bronią jednoręczną 2 gałęzie”, „Kopanie 2 gałęzie”, „8 drzew”.
4. Wiedza, steps of Walka and Kopanie — verdict: correct. Parowanie: `bez gałęzi 0 obrażeń mniej`, `I 2 obrażenia mniej · 2 pkt`, `II 4 obrażenia mniej · 3 pkt`. Podcięcie: `bez gałęzi 0 obrażeń mniej`, `I 2 obrażenia mniej · 2 pkt`, `II 4 obrażenia mniej · 2 pkt`. The prices and the „obrażenia/obrażeń mniej” forms agree with the data.
5. Fight: the wolf's blow after a kick with a bought Podcięcie is 5, not 7 — **not checked**. Two runs of Skraj lasu were started with the composed program. In the first, the character froze at minute 243 with no wolf attack; its kick rule never fitted outside a fight. In the second, after the page loaded the result of the first run (Koniec przejścia, Mag zamarzł, same numbers), so I do not know whether the second run started. Polls for the combat-line words („gryzie”, „odskakuje”, „Mag kop”, „pokonany”) found none. The wolf attacks at random (0.014 per minute on this map, per `src/browser/sim/data/maps.ts`), and the character froze before one came. The fight's behaviour is covered by the simulation tests, not by the running game.
6. Side observation: the map's pace control offers 1×, 2×, 4×, 8× and 16×; the run stops at each discovery and needs „Wznów”. The character freezes in the composed state because nothing keeps it warm; that is a property of the composed program, not of this change.

The browser was closed and `npm run local:stop` ended the start. The console had one error on load, the expected 401 from `/api/account` before sign-in.

**What I did not check:** the fight case (5), and the run of „Parowanie” with a rank on the screen in a real fight. Cases 1–4 are read from the DOM text, not from a screenshot; I took no screenshot, since none is shown to the human.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg` for „gałąź”, `Parowanie`, `Podcięcie`, `legSweep`, `parry`. The only places that state the Kopanie branch count are the two view tests I changed. The D-498 and D-144 entries already name Parowanie and Podcięcie and are the foundation of this slice; I changed no foundation entry. Nothing outside the Change states what changed: `none` beyond the two view tests named above.

## Choices and adaptations

- The waiting reduction keeps its number and gains a flag `pendingDodge` (rejected: a separate pending object or an enum of sources; the flag is one field and the existing code reads the number in one place). Cost if wrong: small, one field.
- The weakening is applied by a helper `weakenedAfter` in `combat.ts` rather than inline in `characterTurn`, to keep the function under the size rule. Cost if wrong: none measured; the size test passes.
- The test of „Odskocz” followed by „Uderz” with Parowanie expects 38 dodge practices, not 1: the program keeps dodging through the 40 combat turns. I derived 38 by hand (turns 3 to 40) and wrote it in the test comment.
- Changed a test outside the Change: none. Changed invariant tests: none.

## Misplaced edit, corrected

The first edits to `src/browser/sim/combat.ts` and `src/browser/sim/combat-spells.ts` went to the main checkout `src/...` rather than the worktree. `git status` in the main checkout showed exactly those two diffs, identical to my edits. I saved them as a patch, restored those two files in the main checkout with `git checkout --`, and applied the patch in the worktree. The main checkout's status is now empty, as before I touched it. No other file of the main checkout was touched by me.

## Defects left uncorrected

None observed in the slice's code. The foundation check's 13 errors above are outside this slice and are not corrected here.

## Unread material

- `guidelines/testing.md`: read in full except lines 169–253, the trust-boundary table (about 72 KB), of which I read its opening. The table concerns boundaries this slice does not touch.
- `.claude/skills/loop2-play/SKILL.md`: read lines 1–100, 395–466 and 590–616. The phone layout, the console and chronicle sections, the screenshot and the MCP sections were not read.
- `foundations/decisions.md` D-379 (lines 7992–8054): read with its lines cut at 900 characters; its Verification was not read whole. D-379 is not changed by this slice.
- `foundations/invariants.md` (lines 214–235) and `foundations/part_map.md` (lines 35–66): read as the handoff gives them.
- `task.md`: not opened; the passages the handoff quotes were used.
- `guidelines/coding.md`, `coding-simulation-module.md`, `coding-content-data.md`, `src/browser/AGENTS.md`: read in full.

## Searches not found or unclear

- „Kontra” (rows 14 and 16 of the settlements, which this slice's section names): no branch „Kontra” is in `skills.ts`, and the Goal of this slice covers only Parowanie and Podcięcie. I did not implement the „Odskocz” damage of „Kontra”. The orchestrator should confirm which slice holds it.
- The fight walk in the running game (case 5): not reached; see the walk section.
- The `progression` measurement in AGENTS.md: I read its trigger as not applying (no curve of practice, no healing item, no reference program changed, but a branch's effect and price changed). The orchestrator should confirm.

## Working copies

The composed state and its composer are kept beside this report as `executor-4-walk-state.json` and `executor-4-walk-compose.mjs`. My scratch directory `.runs/executor-4` was removed, with its logs and the misplaced-edit patch. The Playwright CLI's working files in `.playwright-cli` were removed. No worktree was created by me.
