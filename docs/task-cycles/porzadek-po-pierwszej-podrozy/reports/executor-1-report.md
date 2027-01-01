# Executor report — slice 1 (the scene shows a fight of a journey)

**Status:** done

## Commits (branch task/porzadek-po-pierwszej-podrozy--slice-1, not pushed)
- `bad93a55d` fix: :bug: show the turns of a journey's fight in the scene
- `a9563944c` docs: :memo: say the creature is read from the run shown

Files changed against 62b15e56e (added / removed):
- `src/browser/view/scene-fight.ts` 11 / 4
- `src/browser/view/scene-gathering.ts` 3 / 2
- `src/browser/view/scene-memory.ts` 14 / 16
- `src/browser/view/scene-view.tsx` 5 / 4
- `tests/view/journey-scene.test.mjs` 91 / 2

`scene-picture.ts`, `scene-pictures.ts`, `stage-light.ts` unchanged. No game text changed.

## Checks
- First failing run, before the code: `npm run build` exit 0; `node --test --test-concurrency=2 tests/view/journey-scene.test.mjs` exit 1, 6 pass, 2 fail (turns test: `wolf-idle.png` where `wolf-bite.png` was expected; start test: `creatureIn` where `null` was expected).
- The turns test's expectations were then wrong in order (I had the creature's turn first; the character's kick turn comes first). With the code in place it failed (exit 1) on `wolf-poses.png`; I probed the frames and rewrote the assertions. The final form of both tests was then run against the base view sources (`git checkout HEAD~1 -- src/browser/view`, build exit 0, test exit 1, both new tests fail: `wolf-idle.png` x 203 for `wolf-poses.png` x 206; `creatureIn` for `null`), and the sources were restored (build exit 0).
- `npm run typecheck` exit 0; `npm run build` exit 0.
- The nine test files of *Checks*, through the queue (`heavy.py`), `--test-concurrency=2`: first run exit 1, 180 pass, 1 fail (the turns test with the wrong order, above); second run exit 0, 181/181.
- After the last, comment-only commit: typecheck exit 0, build exit 0, `journey-scene` + `scene-memory-fight` 27 pass, 0 fail (not the whole nine again).
- ESLint and Prettier on the changed files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors (the test carries a `decision:` line quoting D-830).
- Not run: whole `tests/view`, `tests/sim`, quality, the gate (forbidden by the handoff).

## Own-work check
- Requirement most likely missed: "the places of both sides, the same as on a map" in the running game, which a memory-level test can pass while the screen differs. Check: the same hand-written fight loaded as a map run and as a journey in the browser (below). Both showed the same.
- "A map run behaves as before": existing scene tests in the nine files pass; map fight seen in the browser.

## Walk through the running product
Where: Windows 11, headless Chromium through Playwright CLI 0.1.22, `npm run local` (https://127.0.0.1:55567), computer layout 1280x720.

No player can reach a fight on a journey yet (the task says so), so both fights were written by hand into a composed state, accepted by `loadSavedGame`, and sent with the ordinary save request.

| Case | By what | Verdict |
|---|---|---|
| A journey with a fight under way: closer view, turns one after another, both sides in their places | browser, six frames after „Wznów” | passed (read from screenshots; the scene is a canvas, so no reading of page state exists for it) |
| The same fight on a map run behaves as before | browser, six frames | passed (same) |
| „Restart” of a journey starts the scene anew without a leftover creature or effect | browser | passed: the character alone at the clearing, no console error |
| Side observation | console and screen | 0 console errors; nothing else noticed in the scene |

What I did not check: the phone layout; reduced motion; a journey fight that a real encounter starts (there is none); the end of a journey fight (departure, defeat, death) on screen; paces other than 1x; an edit of the program during a journey fight. The turn-rewinding code (`fight-followed.ts`) already read the run shown and is unchanged.

No screenshot was shown or published: the journey fight exists only in a hand-written state, and the handoff forbids a push. The screenshots were removed.

## Choices
- `startsRun` lives in `scene-fight.ts`, as the section says; importers repointed, no re-export. Cost if wrong: one import line each.
- The second test (the start of a journey) is beyond the one test the section asks for; it covers "a journey's start is recognised".
- Two expected pixel places in the test (kick turn x 206, bite turn x 199) equal the literals of `scene-timeline-fight.test.mjs` for the same places; they were confirmed by running the code.
- Two comments of `scene-fight.ts` (`creatureOf`, `lyingOf`) now say "the run shown" instead of "the map run".
- Adaptation: `scripts/build.mjs` reads `node_modules/typescript-compiler` from the worktree root, so resolution from the parent directory does not serve the build. I made a directory junction `.runs/slice-1/node_modules` to the task worktree's `node_modules` (no install) and removed the junction afterwards (`cmd /c rmdir`; the target is intact). Other slices will meet the same.

## Reaches beyond the dispatch
- `src/browser/sim/outing.ts`, `sim/types.ts`, `view/fight-followed.ts`, `view/scene-fight-shown.ts`: whether the run shown is enough for the fight code.
- `tests/view/scene-timeline-fixture.mjs`, `scene-timeline-fight.test.mjs` (lines 120-240), `tests/sim/journey-fixture.mjs`: fixtures and the observable pictures of turns.
- `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs`, `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`: the walk.
- `src/browser/sim/journey*`, `data/maps.ts`, `data/scene.ts`: whether a real fight can be produced; creature sheets.

## Working copies
- `.runs/executor-1/` — it was created in the task worktree's `.runs/` (beside `slice-1`, not inside it, through a relative path). Held the compose probe, send scripts, logs and screenshots. Removed.
- `.runs/slice-1/.playwright-cli/` (browser scripts and screenshots): removed. Browser closed, local start stopped (`npm run local:stop`, 1 stopped).
- The junction `.runs/slice-1/node_modules`: removed.
- Short-lived logs `.runs/x.log`, `.runs/slice-1-fail.log`, `.runs/fc.log` of the task worktree: removed.

## Other places that state what changed
Searched the tracked files (without `.the-way`) for `startsRun`, `map run alone`, `reading of a map run started`, `fight of a map run`, and "map run" in the scene modules.
- Changed (in *Change*): the doc comments of `creatureEffect` and `sceneEffect` ("a run started"), of `creatureOf` and `lyingOf` ("the run shown"), and the wrapped comment at the head of `scene-view.tsx`.
- Named only, outside my *Change*: `foundations/decisions.md:15874` (D-830: "After a load in a fight, or a return to the screen of the map run, it enters the turn ...") names the map run alone, while D-21 already applies D-830 to a journey's clock; D-835 is quoted by an existing test with the same "screen of the map run" wording. The orchestrator decides whether the Foundation entries touch them.
- `mapRun` (`sim/outing.ts`) lost its two users in the view; the simulation still uses it.
- No repeated code taken over.

## Unread material
- `guidelines/testing.md`: read lines 48-157, 434-458, 547-606 and the head; not "Trust boundaries", "AI in tests", "Mutation testing", "Flaky tests". These and the parts of the next item were read after the code was written.
- `guidelines/styleguide-browser-view.md` (about 160 KB): only its head and the first rows of "Roles"; the change touches no look, token or text.
- `guidelines/coding-browser-module.md`: lines 153 to the end, and the first rows of the file table; not the rest of the table.
- `foundations/part_map.md`, D-21, D-830, D-1473, task lines, `coding.md`, `src/browser/AGENTS.md`: read whole.
- `tests/view/journey-clock.test.mjs:100-122` and `scene-memory-fight.test.mjs`: read.

## Searches not found or unclear
- The handoff says node_modules resolve from the parent directory; the build does not (see Adaptation).
