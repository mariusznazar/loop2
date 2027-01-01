# Report — executor of slice 3

**Status:** done

## Files and commit

Branch `task/porzadek-po-pierwszej-podrozy--slice-3`, not pushed. Commit `54904860b` "fix: :bug: tell a player who knows a resource that a journey has not revealed it" (line counts: `git show --stat 54904860b`).

- `src/browser/view/rule-picks.ts` (692 lines after, under the 800 of D-425): new `noResourceReason`, used by the condition cells and by `ownCellReason`; the doc comment of `archetypeCellReason` names the journey.
- `tests/view/journey-picks.test.mjs`: new test "in a journey a cell with no resource to take on a revealed tile says whether the player knows one"; the assertion on „Zbierz” in the „Wyczuj” test now expects „nie ma go w odkrytym świecie” (cause: the requirement of the task).
- `tests/view/journey-body.test.mjs`: the comment moved back above "a journey has no row of those fed".
- `src/browser/styles.css`: the long comment line rewrapped (four lines reflowed).
- `src/browser/tokens.css`: the comment at `--tile-forest`.
- `src/browser/run-screen.css`: the header comment names the journey (the paragraph rewrapped).

## Checks (on the committed content)

- Failing run first: `node --test --test-concurrency=2 tests/view/journey-picks.test.mjs`, exit 1; 8 pass, 2 fail, both on „nie znasz jeszcze celu” where „nie ma go w odkrytym świecie” was expected.
- `npm run typecheck` exit 0; `npm run build` exit 0.
- `node --test --test-concurrency=2` on the eight files of *Checks*: exit 0, 169 pass, 0 fail (about 2 min).
- `python -B tests/invariants/test_browser_view_token_values.py` exit 0; `python -B tests/invariants/test_design_token_sources.py` exit 0.
- `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors.
- `prettier --check` on the changed files and `eslint` on the changed `.ts`/`.mjs`: exit 0.
- Not run: the other tests of the repository (left to CI by the handoff).

The first `npm run build` in this worktree failed (exit 1, `Cannot find module ...slice-3\node_modules\typescript-compiler\bin\tsc`): `scripts/build.mjs` takes the compiler by a path under its own root, so resolving from the parent directory is not enough. I made a junction `slice-3/node_modules` to the task worktree's `node_modules` (no install) and removed it before returning.

## Own-work check

- Requirement most at risk: „na mapach powody się nie zmieniają”, since the same two places compute the reason for maps and journeys. Check: a composed map run on „Skraj lasu” whose Understanding holds resources only absent from that map or none, read in the running game: „Tu leży”, „Idź”, „Zbierz”, „Wyczuj” read „nie znasz jeszcze celu”. The existing map tests in the eight files passed too.
- „Liczy się to, co zna gracz”: by reading, `repertoireOf` gives `items` as the Understanding's, unfiltered by archetype; the new test covers „knows only a thing the kind may not take” („Przywołaj” with a stick alone).

## Walk through the running product

Local start `https://127.0.0.1:61876` (`npm run local`), Playwright CLI headless Chromium on Windows 11, states composed with the simulation's functions and sent by the save request.

| Case | By what | Verdict |
|---|---|---|
| Journey, no tile revealed, player knows resources: „Tu leży”, „Idź”, „Zbierz” read „nie ma go w odkrytym świecie” | rule editing on the journey screen, 1280 × 720 | passed |
| Same: „Zapas” open, „Wyczuj” open, „Obchód” not bought keeps „gałąź niewykupiona”, „Odłup”/„Rozłup” keep „robi to rzemieślnik” | same | passed |
| Journey, player knows no resource: „Tu leży”, „Idź”, „Zbierz”, „Wyczuj” read „nie znasz jeszcze celu”, „Zapas” open | same | passed |
| Map run: reasons unchanged | same, on the map run screen | passed |
| Phone layout 360 × 740: the new reason fits its cell | `resize` and `phone-measure.js`: no sideways scroll, no text over its frame, no touch area under 48 px | passed |
| side observation | `playwright-cli console error`: 0 errors at the end | nothing to report |

What I did not check: „Obchód” bought, „Przywołaj” bought and „Odłup”/„Rozłup” for a craftsman in the browser („Obchód” and „Przywołaj” are covered by the new test); the case „a resource is revealed, so the cell opens” in the browser (covered by the test); the phone layout with touch (I resized the computer session, so no tap was made); the phone measure on states other than the open „Zbieranie” pick; Firefox and Edge.

Screenshot (phone, journey, „Zbierz” greyed with the new reason), pushed to the public screenshots repository, branch `loop2/porzadek-po-pierwszej-podrozy`:

![Wybór czynności w podróży na telefonie: „Zbierz” wyszarzone z powodem „nie ma go w odkrytym świecie”](https://github.com/mariusznazar/screenshots/blob/415d4b64784b1f41e4cc2abc28bb9111ec3e5d84/loop2/porzadek-po-pierwszej-podrozy/journey-pick-reason-360.png?raw=true)

## Left for the orchestrator

- The new test carries no `decision:` line: the sentence of D-310 that it holds (Foundation entries, row 1) is written by another agent and is not on this branch, so it cannot be quoted yet. After the merge of the entries, add a `# decision: D-310 "<the new sentence>"` line to the new test.

## Other places that state what changed

Searched `nie\s+znasz\s+jeszcze\s+celu` over every tracked file outside `.the-way`, and `3f6f54|3f6e54|provisional\s+choice`.

- `foundations/decisions.md`, D-289 (outside my *Change*, named only): its first paragraph gives „Idź”, „Zbierz”, „Obchód”, „Tu leży” with no target „nie znasz jeszcze celu”; the paragraphs on „Przywołaj” (no known food that lies on a map) and on „Odłup”, „Rozłup” (as „Zbierz” does) say the same. In a journey these now read „nie ma go w odkrytym świecie” where the player knows such a resource. The D-310 sentence of row 1 should be read against D-289 so that the two do not contradict each other.
- `src/browser/kitchen-sink/pick-samples.tsx:50` and `control-samples.tsx:374`: invented samples, still true.
- `--tile-forest`: no other place states that the value is a provisional choice.
- Code taken over: none.

## Reaches beyond the dispatch

- `src/browser/sim/understanding.ts` `repertoireOf`/`repertoireThrough`: whether `items` depend on the archetype.
- `src/browser/view/program-editor.ts` (`resourcesOfRun`, `offeredResources`, `targetableResources`), `rule-sentence.ts` (`takesResource`), `sim/action-targets.ts`, `function-picks.ts:170-200`: which cells take a resource.
- `tests/sim/journey-fixture.mjs`, branch data in `sim/data/skills.ts` and `branches-without-number.ts`: inputs of the test.
- `task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`, `.claude/skills/loop2-play/SKILL.md`, `compose-state.mjs`, `tests/browser/local-game.mjs` (head): method and walk.

## Working copies

All in `slice-3/.runs/executor-3/` (edit scripts, probe, composed states, browser scripts, test logs, the screenshot and the clone of the screenshots repository): removed. The junction `slice-3/node_modules`: removed, its target intact. `slice-3/.playwright-cli/`: removed. The local start was stopped and the browser closed; `slice-3/.runs/local-start/` and `slice-3/dist/` are the product's own files and stay.

## Unread material

none

## Searches not found or unclear

- The handoff says `node_modules` resolve from the parent directory of the worktree; `npm run build` needs them under the worktree's own root (see Checks).
