# Executor report — slice 14 of `czary-maga`: the body row under Otulina

## Status

**done with concerns.** The code and the states are done and checked in code. The walk in the running game was not performed (see Walk); the screenshot is slice 23's, as the handoff says.

## Commits

- `64d0f13c` feat: the frame of the temperature cell is amber while Otulina lasts, the note under temperature reads the Otulina that lasts (D-337, D-39, D-58). Base `0c302d73`. Committed by path: `src/browser/view/body-row.ts`, `tests/view/body-row-otulina.test.mjs`.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/body-row.ts` | 6 | 3 |
| `tests/view/body-row-otulina.test.mjs` (new) | 147 | 0 |

The change in `body-row.ts`: `temperatureFrame` returns `warming` also when `wrapLeft(run) !== null` (import of `wrapLeft` from `../sim/spells.js`), and its comment names Otulina. No token, role or note text changed.

## Adaptation of the plan (section 4)

One line: slice 8 already put the Otulina note order into `needNotes` (`src/browser/sim/body.ts`), with the order D4 gives (chilled, fire, not-cooling, Otulina, minutes), so this slice changed only the frame.

## Checks (command, exit code)

Base for the red run: `0c302d73`, code unchanged.

1. `npm run build` — exit 0 (run before the red run, and again after the change).
2. `node scripts/test-node-file.mjs tests/view/body-row-otulina.test.mjs`, written first, on the base — **exit 1**: 7 cases, 2 pass, 5 fail. The failing cases, all on the frame, with the result on the base:
   - 60 min away from fire on the 7 °C map (`MAPS.forestDeep`), 36,5 °C: note `otulina 60 min` right, frame `cooling`, expected `warming`.
   - 37,0 °C on Las: note right, frame `cooling`, expected `warming`.
   - chilled at 34,5 °C: note `marznie` right, frame `cooling`, expected `warming`.
   - „Druga skóra” with 3 blows: note `otulina, 3 ciosów` right, frame `cooling`, expected `warming`.
   - map that does not cool (Las copy at 37 °C), 36,5 °C: note `nie stygnie` right, frame `plain`, expected `warming`.
   - The two cases that already held on the base: the fire case (`przy ogniu` first, frame warming) and the ended-Otulina case (`bez ognia 16 min`, frame cooling).
3. Same command after the change — **exit 0**, 7 pass, 0 fail.
4. `node scripts/test-node-file.mjs tests/view/body-row.test.mjs` — exit 0, 27 pass.
5. `node scripts/test-node-file.mjs tests/view/body-row-cells.test.mjs` — exit 0, 9 pass.
6. `npm run typecheck` — exit 0, "0 errors".
7. `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors".
8. `npx prettier --write` on the two files: `body-row.ts` unchanged, the new test reformatted before its commit.

Not run: `npm test` and any full gate, as the handoff forbids. Logs are in `.runs/executor-14/` (`executor-14-red.txt`, `executor-14-green.txt`, `executor-14-bodyrow.txt`, `executor-14-cells.txt`, `executor-14-typecheck.txt`, `executor-14-foundation.txt`, `executor-14-build.txt`).

Expected values were derived by hand, not from the code: the 16 minutes of `bez ognia 16 min` come from 36,0 °C falling 0,002 × (37 − 7) = 0,06 °C a minute, first below 35 after 17 minutes (34,98), so 16 minutes stay (35,04 after 16). The test passes that value.

## Own-work check

- The requirement I judge weakest: "the frame changes when Otulina starts and when it ends or breaks, and at no other moment of Otulina" (spec D1). My check: the red/green cases above cover start (frame warming with Otulina) and end (cooling without it) at one minute each. They do not check the frame at intermediate minutes (e.g. 59 or 1 minute left). By the code, `wrapLeft` stays non-null until `wrapMinute` sets `wrap` to `null`, so the frame should stay `warming` throughout, but no test reads a middle minute. This is a gap in the test, not a known fault; I did not add a case, since the handoff's Checks list is fixed.
- Mutation in head: dropping the `wrapLeft` condition turns five cases red (shown by the red run), so the new condition is what they hold.

## Walk (walkthrough.md)

The change alters behaviour a user sees (the frame colour under Otulina), so the walk applies. **It was not performed in the running game.** Reason: the handoff's Checks run no browser; the walk needs `loop2-play` (`npm run local`, an account through the login card, a map run with `Otul` cast and Otulina lasting), which I did not start in this slice. That is my choice of scope, not a missing tool. The cases the walk would check are the seven states of the new test; the screen itself is unchecked. **Decision for the orchestrator:** run the walk on this slice, or leave the screen check to slice 23 (the 360 px check, which the handoff says carries the screenshot).

## Screenshot (ui_check.md)

None taken, none shown. The states were checked in code (the frame and note of `bodyRowCells`, the function the component draws from). The handoff says the screenshot is slice 23's.

## Reaches beyond the handoff

- `src/browser/sim/spells.ts`: read lines 1–90 (the `wrapLeft` definition and its uses), to take the query of Otulina as the handoff names it.
- `src/browser/sim/body.ts`: read `needNotes` (lines 140–250), as the handoff names.

## Working copies

None made. The checks ran in the worktree itself, which already had `node_modules` as a junction. Output logs are in `.runs/executor-14/` of the worktree (ignored by git); they are outputs, not copies. Nothing to remove.

## Unread material

- `guidelines/styleguide-browser-view.md` (2213 lines): read only lines 1706–1830 (section "The body row of a map run", including "Ramka komórki temperatury") and grep hits for `warming-frame`, `chill-zone`, and "The body row of a map run" (lines 44–47, 216–218, 387). The rest is unread.
- `guidelines/testing.md` (510 lines): read lines 1–312. Lines 313–510 unread.
- `foundations/decisions.md` D-337 (lines 11478–11602) and D-39 (lines 5050–5078): not read whole; grep hits only (lines 5066, 11506–11548). The plan's Foundation entries for D-337 and D-39: not read beyond the copy in the handoff.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `ui_check.md`, `walkthrough.md`: read whole.
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`: read whole.
- `src/browser/sim/body.ts` and `src/browser/sim/spells.ts`: partial, as in "Reaches" above.
- `.runs/task-cycles/czary-maga/spec.md` D1 and D4 and `plan.md`: read as the handoff copies them, not in the file.

## Searches not found or unclear

- The handoff asks for "the walk's cases" in the running game, but its Checks name no browser run. Unclear which one binds; I reported it as the decision above rather than guess.
- No other search came up empty.

## Choices, with the way rejected and the cost if wrong

- The frame condition is one `||` in `temperatureFrame`, not a new colour or role. Rejected: a separate Otulina colour or role (spec D1 rejects it; cost: new token, contrast pair, invariant test). Cost if wrong: one condition and the test cases.
- The note text and order are not changed (already done by slice 8). Rejected: moving the Otulina note before „nie stygnie” (D4 keeps the order). Cost if wrong: one case in `needNotes`.
- A copy of Las at 37 °C for the non-cooling map, and `MAPS.forestDeep` (7 °C) for the cooling map, rather than new map data. Rejected: adding map data (not in the slice). Cost if wrong: a test that depends on a copy of a map instead of data.

## Problems as observed

- None in code. The test file, prettier and the checks all pass on the commit.
- The middle-minute gap in the frame test above, as a limit of the test rather than a fault.
