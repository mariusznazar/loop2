# Author report — potem-po-czynnosci

**Status:** done

Worktree: `the task's worktree`, branch `task/potem-po-czynnosci`, base `f38cb91e`. Nothing pushed, no request opened.

## Commits

- `84f9cfdf` refactor: move the row types and the row „Teraz” (`nowLine`) out of `game.ts` into the new `src/browser/sim/now-next.ts`, no change of behaviour. Made first because `game.ts` stood at about 790 code lines against the 800 of D-425 (WAY-365); `game.ts` re-exports the types, so the API is unchanged.
- `92b047f4` feat: „Potem” forecast, D-335 rewritten, tests and two view tests.

## Files changed (both commits)

- `src/browser/sim/now-next.ts` — new in `84f9cfdf`, 58 lines (types `NowLine`, `NextLine`, `NowAndNext`; `nowLine`).
- `src/browser/sim/game.ts` — 54 lines changed in `84f9cfdf` (the move) and 64 in `92b047f4` (forecast in `nowAndNext`, `nextLine`, `pickedLine`, doc comments, imports).
- `foundations/decisions.md` — D-335 rewritten in place (binding sentences, Relations, Verification, Rationale, Rejected).
- `tests/sim/rule-signs.test.mjs` — 157 lines changed (old test "Potem names the winner..." replaced; new tests for To do 1–4 and the acceptance criterion; one new `decision:` line; `decision:` lines retargeted).
- `tests/view/now-lines.test.mjs` — `decision:` lines retargeted and one test title (8 lines).
- `tests/view/world-area.test.mjs` — one expectation changed (Potem of the start of an explore-then-wander program: from `Eksploruj · reguła 1.1` to `Wędruj · reguła 1.2`), `decision:` lines retargeted, a title and comment (21 lines).

## The change, in short

`nowAndNext` (game.ts) takes „Potem” from a forecast: `advanceMinutes(state, endMinute − minute)` on the state (pure; the generators of the state are used, so the draws are the real ones), and reads the activity the pick starts at the end minute. Fallback to the winner of `ruleSigns` now when: the run has ended, an attack is on, the forecast has an `attacked` or `discovered` event, the run ends (death or completion) in the window, or no pick starts at the end minute. In the resolution minute (`lastCombat.resolveMinute === minute`, `activeCombat` null, current activity started this minute) „Potem” names that activity's rule (none for a wait). The panel (`ruleSigns`, D-308 background) is untouched.

## Checks run (exit codes)

- `npm ci` — exit 0 (background run, completed with exit code 0).
- `npm run typecheck` — exit 0 (final).
- `npm test -- tests/sim/rule-signs.test.mjs` — exit 0, 47 pass (final). Before the test update, after the code change, 1 failure: the old test that expected Potem = winner now for explore→wander; it is the behaviour the task changes and was replaced by the three tests below.
- `npm test -- tests/view/now-lines.test.mjs` — exit 0 (final).
- `npm test -- tests/view/world-area.test.mjs` — exit 0, 20 pass (final). Before the expectation change: 1 failure (Potem `Eksploruj` vs the forecast `Wędruj`); changed per D-335 To do 1, cause named above.
- `npm test -- tests/view/hint-moments.test.mjs` — exit 0.
- `npm test -- tests/view/run-screen.test.mjs` — exit 0.
- `npm test -- tests/sim/completion.test.mjs` — exit 0.
- `npm test -- tests/sim/death.test.mjs` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (final). Earlier runs reported exactly the `decision:` quotations that no longer stood in D-335 (20 errors); they were retargeted.
- `npx prettier --check src/browser/sim/game.ts src/browser/sim/now-next.ts tests/sim/rule-signs.test.mjs tests/view/now-lines.test.mjs tests/view/world-area.test.mjs` — exit 0, "All matched files use Prettier code style!" (final; earlier `--write` runs were applied to game.ts and rule-signs.test.mjs before this).
- `npx eslint src/browser/sim/game.ts src/browser/sim/now-next.ts tests/sim/rule-signs.test.mjs tests/view/now-lines.test.mjs tests/view/world-area.test.mjs` — exit 0 (final). The first run on the same files, before the unused-import fix, reported 4 errors (unused imports in game.ts); its exit code was not captured, because the output went through `tail`, so it is not reported here. Those were fixed.
- `node tests/quality/eslint-size-rules.mjs` — exit 0, "0 functions and files over a threshold in 473 files" (final).
- `npm run typecheck` — exit 0 (final, rerun).
- Mutation check (own-work, WAY-164 style): forecast path replaced by the winner now (temporary edit, game.ts restored from a copy afterwards and verified). `rule-signs` exit 1 with 3 failures: the three tests that assert the forecast (explore→wander, explore→none, program change). The fallback tests (death, completion, discovery, attack) pass in both versions, as they should.
- Not run: the full `npm test` (per handoff: CI's), `python -B .the-way/instruction-files/check_instructions.py` (no instruction file changed; not run by me), the quality tests of `tests/quality/`.

## Own-work check (section 3)

- Requirement most likely missed: the forecast uses the real pick, so a bug in the window rules (attack, discovery, death, completion, end minute included) would show a wrong rule. Check: the four fallbacks and the end-minute discovery, each as a test (`rule-signs`: death of cold, completion at streak 479, discovery at minute 20 with an empty Understanding, attack found by a search over `attackRandom` seeds on forestDeep). All pass; the mutation check shows the forecast tests catch the removal of the forecast.
- Test first: not for the code. The tests were written after the code; the mutation check above is the evidence they fail without the change.
- No invariant was added; the invariant test rule does not apply.

## Performance (`nowAndNext` is called while the screen draws)

- Measured once with a temporary Node test on `dist` (50 calls): about 0.7 ms per call for a state with a 20-minute explore under way (forecast of 20 minutes, after the code of this change). The cost is linear in the minutes left to the end of the action; each draw of the screen runs it again. I did not measure longer actions, and I did not check how often the screen draws.
- The forecast runs only when the screen draws the row; `ruleSigns` is still computed as before.

## Walk of the running product (walkthrough.md)

The change alters what the player sees in the row „Potem”, so the walk was made. Way: `npm run local` (background, read the `Local game:` line, https://127.0.0.1:60231 in this run), `playwright-cli` 0.1.22 on the CLI default browser (desktop window), account made through the login card (made-up address at `example.test`), character „Ala”, map „Skraj lasu”, entered with „Wejdź”. Stopped with `npm run local:stop` and the browser closed.

Plan of cases, in order of state:

1. Empty program, start of the run (minute 7). Teraz: `Czeka — żadna reguła nie pasuje`. Potem: `żadna reguła nie pasuje — postać stanie`. Verdict: as in D-335 (pass). Read from the DOM rows `.now-row`/`.next-row`.
2. A rule `Zawsze → Eksploruj` added to the run's copy while the character waits (minute 18–33 region). Rows read right after the add: Teraz `Eksploruj · reguła 1.1 · zostało 17 z 20 min`, Potem `Eksploruj · reguła 1.1`. Verdict: the row changed at once (acceptance criterion) — pass.
3. Explore running; minute 33 (`zostało 9 z 20`): Potem `Eksploruj · reguła 1.1`. The game then paused at minute 42 with the band `Odkryto: …` (a discovery at the end minute); Teraz became `Czeka — żadna reguła nie pasuje`, Potem `żadna reguła nie pasuje — postać stanie`. Verdict: the window rule of To do 2 (discovery at the end minute included → rule that wins now) — pass, as the decision states. Side observation, see below.
4. Screenshot at the pause (minute 42) inspected: the rows read as in case 3; the rule editor popover covers part of the program, which is the existing layout. Verdict: no visual fault in the row. The file was a working copy, removed.

Not checked in the running product, with reasons:

- A forecast that differs from the rule that wins now (To do 1, the core case) in the running game: I found no way in the UI to a state with a rule whose pick at the end differs from the winner now without a discovery in the window (wander is unknown until explore reveals it; a gathering case needs stick on the tile). Covered by the tests `Potem names the rule the pick takes…` (explore→wander: Potem wander, winner explore) and `Potem names no rule where the pick at the end finds none` (explore→none).
- An attack in the window (To do 2): the forest edge has no attacker; the attacker map needs a solved map. Covered by the test with an attack found by a seed search.
- A death or a completion in the window: not reached in the UI; covered by tests.
- The resolution minute (To do 3): needs a fight; not reached in the UI; covered by the test at `rule-signs` (`Teraz names the creature fought in every minute of an attack…`, the Potem assertion added to it).
- Phone layout and touch: the change alters the words of one row only, not its markup; not checked.

Side observation: when the page opened, the console showed "2 errors" before any action (`playwright-cli` snapshot); not analysed, it may be unrelated to this change.

What the walk shows for the human (no defect against the task): the row keeps naming the rule that wins now (`Eksploruj`) right up to a discovery that stops the game at the end minute, and the pick after the pause is none. That is the decision's fallback (point 2 of To do). Worth knowing when reading the row against the pause band.

## Working copies (dispatch paragraph)

- `npm run local` built `dist/` and created the local start's database under `.runs/local-start/` (the product's own output; stopped with `npm run local:stop`).
- `playwright-cli` wrote its session files to `.playwright-cli/` (git-ignored, the tool's own). The screenshot went to `.runs/author/run-screen-42.png` and was removed after it was read. The walk's snapshots and the start log in `.runs/author/` were removed.
- A temporary test file `tests/sim/zz-probe.test.mjs` for the probes was removed before the commits; no copy was made otherwise. No worktree was created.

## Other places that state what changed

Search: `Potem` across `src/`, `tests/`, `foundations/`, `guidelines/` (and `.the-way` excluded), plus the D-335 wording words "wins now".

- Changed: `foundations/decisions.md` D-335 (the entry); `src/browser/sim/game.ts` doc comments of `nowAndNext`, `NowAndNext`-related text; `src/browser/sim/now-next.ts` (NextLine comment); the `decision:` lines and test titles listed above.
- Not changed, still true: `foundations/invariants.md` `rule-state-from-pick` (Derives from D-335; „Potem” still comes from the picking function); `guidelines/styleguide-browser-view.md` line 32 (the warning text of „Potem”); `src/browser/view/now-lines.ts`, `now-rows.tsx` (they draw what `nowAndNext` names).
- Named, not changed (Rationale, which the method leaves as it is): `foundations/decisions.md` D-309 Rationale (around line 10935): „Fixing it once keeps every sign that names the rule that wins now, „Potem” among them, from counting those minutes in its own way.” It is no longer exact for „Potem”. The orchestrator carries this to the human.
- Named, not changed (tests): `tests/view/run-screen.test.mjs` comment at line 760 says „Potem names rule 2.1 now” in a test of D-336 (the click); the test passes and the comment describes its own state.

## Reaches beyond the dispatch and unread material

- Read whole: `guidelines/coding.md`, `guidelines/testing.md` (in pages), `guidelines/coding-simulation-module.md`, `src/browser/AGENTS.md`, `.the-way/task-cycle/change/SKILL.md`, `task-cycle/skill/foundation_step.md`, `elements/decisions/template.md` (its decision, changing, verification and binding-sentence sections), `task.md`, `ui_check.md`, `walkthrough.md`, `.claude/skills/loop2-play/SKILL.md` (the start, the Playwright steps and the first map run; the phone section read only as far as its headings).
- Read in part only (not as the handoff asks): D-22 (first paragraph), D-118 (header and first sentences), D-122 (header and first lines), D-336 (first paragraph and part of Verification), D-334 (binding sentences and Verification), D-308 (binding sentences and part of Verification), D-309 (binding sentences, Verification and Rationale), D-20 (whole), D-335 (whole, before and after the rewrite).
- Not read: D-71, D-04 (`foundations/decisions.md`); invariants `simulation-inputs`, `simulation-isolation`, `minute-span-split`; `guidelines/styleguide-browser-view.md` and `guidelines/coding-browser-module.md` (no file of `src/browser/view/` changed; the `tests/view/*` files I changed are changed in comments and one expectation only). If the part map places `tests/view/` in `browser-view`, these two guideline files were due and are not read.
- `foundations/part_map.md` not read; the foundation check passed with 0 errors and reported no unclaimed file.

## Searches not found or unclear

- Whether `tests/view/*.test.mjs` belong to the part `browser-view` (see above) — unclear to me; the foundation check did not complain.
- Whether D-22, D-20 and D-118 should be listed under *Relations* of D-335 as „derives from”: I added them (the forecast rests on the seeded generators, the pick chooses again after an action, and a discovery stops time). If that link is not wanted, the cost is one extra relation edge; the check does not validate relation meaning.

## Choices made, with the way rejected and its cost

1. The forecast is `advanceMinutes` on the real state (chosen). Rejected: a separate simulation of the pick over the minute order. Cost if wrong: a second copy of the D-71 minute order that drifts from the game; the chosen way costs a full minute-by-minute run per draw (see Performance).
2. The move of `nowLine` and the row types into `now-next.ts` (WAY-365), with `game.ts` re-exporting the types. Rejected: moving `nowAndNext` with the forecast too, which needs `advanceMinutes` from `game.ts` and would form an import cycle. Cost if wrong: one extra file; no API change.
3. Fallback to the winner now for an attack, a discovery, a death or a completion in the window, end minute included (D-335 point 2, as the task decides). Rejected inside the decision: the forecast through those events and a note „Gdyby wybierał teraz” (see D-335 *Rejected*).
4. D-335 *Relations* gained D-22, D-20, D-118 (see above).
5. The existing test `Potem names the winner of the judgement...` was replaced by three tests and the `decision:` lines of the affected tests were retargeted to the new sentences. Cause: To do 1 and 5 of the task (D-335 changed).
6. The `world-area` expectation for Potem changed from explore to wander. Cause: the same change of D-335 (named as the task requires).

## Decision entry D-335 — rows of the task's *Settlements to record*

All four rows (1–4) are written into D-335; no new entry, no pair of examples, nothing marked as the cycle's.

- row 1 — EN: "Under „Teraz” the row „Potem” names the rule the game picks when the action under way ends, counted on a rewound copy of the state with the generators the state holds; the state does not change." PL: „Pod „Teraz” wiersz „Potem” nazywa regułę, którą gra wybierze po końcu czynności w toku, policzoną na przewiniętej kopii stanu z jego generatorami losowania; stan się nie zmienia.”
- row 2 — EN: "Where an attack, a discovery, the death of the character or the completion of the map falls in the minutes up to that end, the end minute included, the row names the rule that wins now." PL: „Gdy napad, odkrycie, śmierć postaci albo ukończenie mapy wypada w minutach do końca czynności, łącznie z minutą końca, wiersz pokazuje regułę wygrywającą teraz.”
- row 3 — EN: "In the minute an attack resolves, where „Teraz” still reads the fight, the row names the rule of the action that the game started in that minute." PL: „W minucie rozstrzygnięcia walki, gdy „Teraz” jeszcze czyta walkę, wiersz pokazuje regułę czynności, którą gra zaczęła w tej minucie.”
- row 4 — EN: "In the minutes of an attack the row names the combat rule the turn would choose; on the screen after the end of a map run it names the rule that wins at the stopped game minute." PL: „W minutach napadu wiersz pokazuje regułę walki, którą wybierze tura; na ekranie po końcu przejścia — regułę wygrywającą w zatrzymanej minucie gry.”

## Problems observed

- The row keeps the rule that wins now up to a discovery at the end minute, and the game then pauses and picks nothing (walk case 3). This is the decision's fallback working as written; I report it so that the human can judge the reading in the pause.
- D-309 Rationale (see above) is no longer exact for „Potem”.
- The forecast cost grows with the minutes left in the action; not measured beyond a 20-minute explore.
- Nothing else found in the code that the change touches.

## Defects left uncorrected

- none (beyond the stale D-309 Rationale phrase named above, which the method leaves as it is).
