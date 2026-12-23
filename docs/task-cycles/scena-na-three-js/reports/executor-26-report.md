# Report: executor of slice 26

**Status:** done

## Files and commits

Commit `ff0ea6c7` on task/scena-na-three-js (base `e0427ff0`): `refactor: :fire: drop from the scene memory what only the old scene called`.

- `src/browser/view/scene-memory.ts` +32 -76
- `tests/view/scene-archetype.test.mjs` +2 -48
- `tests/view/scene-memory.test.mjs` +2 -43

Removed: `effectEnded`, `creatureEffectEnded`, `figureEffectEnded` and `Effects.serial` (the old scene's element keys `effect-`, `creature-effect-`, `out-`). `runsEnded` still drops the three effects, now through a private `dropped()`, which also replaces the two inline copies of the same code in `effectsAfter` and `figureEffectsAfter`. Module comment and the comment of `runsEnded` follow. `walkEnded`, `tintReturned` and `momentSettled` stay (callers in `scene-timeline.ts` and `scene-host.ts`).

Test cases removed, one by one:

- `tests/view/scene-archetype.test.mjs`, "after „Wznów” the craftsman runs from its place to the right edge, once, …": only its last assertion (`figureEffectEnded(…)` leaves `shown` null) is removed; the case stays. The requirement that the run off is gone when it has run stands in `tests/view/scene-timeline-effects.test.mjs`, "after „Wznów” the craftsman runs off to the right edge in its frames of running, and is gone after 300 ms", which goes by the advance of time.
- `tests/view/scene-memory.test.mjs`: no case removed (none called a removed function). It and `scene-archetype.test.mjs` now take `doing` and `withRun` from `scene-timeline-fixture.mjs`; their own `sent`, `withRun`, `doing` are gone.

## Checks (final state of the commit)

- `npm test -- tests/view/scene-memory.test.mjs`: exit 0 (13 pass)
- `npm test -- tests/view/scene-archetype.test.mjs`: exit 0 (8 pass)
- `npm test -- tests/view/scene-timeline.test.mjs`: exit 0 (31 pass)
- `npm test -- tests/view/scene-host.test.mjs`: exit 0 (43 pass)
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0
- `npm run typecheck`: exit 0
- `npx eslint src/browser/view tests/view/scene-memory.test.mjs tests/view/scene-archetype.test.mjs`: exit 0
- `npx prettier --check` over the three files: exit 0. A first run, before `--write`, warned on `scene-memory.ts` (exit code not captured); formatted, then passed.
- Not run: the full gate and `progression` (handoff limits). No new test: no behaviour changes.

## Own-work check

Requirement: no behaviour changes, so a cut still drops all three effects. Mutation: in `runsEnded`, leave one of `effects`, `creatureEffects`, `figureEffects` not dropped, then `npm test -- tests/view/scene-memory.test.mjs`. Each of the three runs exited 1; the source was restored and the checks above ran after that. "Returns the same memory where nothing runs" is held by "ending what runs changes nothing where nothing runs".

## Walk

No behaviour a user sees changes (removal of uncalled exports and an unread number), so there is no walk and no screen check.

## Choices

- `Shown.walk` kept. It too was an element key of the old scene, but `walkEnded(memory, walk)` reads it and `scene-timeline.ts` (outside *Change*) calls it with `shown.walk`. Every caller passes the current number, so the comparison is always true. Rejected: remove `walk` and the parameter, which needs `scene-timeline.ts` and the `walk` assertions of the memory tests. Cost if wrong: one unneeded field stays.
- "No caller in the product" read as no caller outside the module's own `runsEnded`. Rejected: keep the three functions because `runsEnded` calls them; then the slice would remove nothing of the ends by CSS animation, and the archetype case would have no reason to change.
- `tintReturned` and `Effects.start` unchanged; the tint's `serial` is read by `tintAfter`.
- `scene-archetype.test.mjs` merged onto the fixture too, not only `scene-memory.test.mjs` (the same three helpers, in a file of *Change*). The fixture's `sent()` differs in one way from the removed copies: it also sets `discovery: null`. Both files pass with it.

## Reaches beyond the dispatch

- `src/browser/view/scene-timeline.ts` (parts) and `tests/view/scene-timeline-effects.test.mjs` (parts): to see who ends an effect by time and where the requirement of the removed assertion stands.
- `tests/view/scene-timeline-fixture.mjs`: the helpers the goal names.
- `git show 32172129:src/browser/view/{scene,scene-sheet,scene-archetype-figure}.tsx` (searched for keys): to tell which numbers keyed the old elements.
- `.the-way/task-cycle/change/slice.md`: the method's variant.

## Working copies

`.runs/executor-26/` held the edit, reflow and mutation scripts and check logs, no worktree. Removed (`.runs/executor-26`).

## Other places that state what changed

Searched the files git tracks (without `.the-way`) for `creatureEffectEnded|figureEffectEnded|number\s+that\s+tells\s+the\s+effect`: no match left. Searched `foundations`, `guidelines`, `.claude/skills` for `effectEnded|creatureEffect|figureEffect|serial`: the only `effectEnded` there (`guidelines/coding-browser-module.md`, about line 438) is the method of the screen state, not the removed function; unchanged.

Repeats:

- Named only, outside *Change*: many tests under `tests/view/` have their own `sent()` / `withRun` (for example `scene-picture.test.mjs:88`, `body-row-cells.test.mjs:38` and `:95`, `world-area.test.mjs:49` and `:128`). Their arguments and programs differ in part; I did not compare them one by one. Searched with `const withRun|function sent\(|const doing` over `tests/view`.
- Named only, outside *Change*, stale already before this slice: the head comment of `tests/view/scene-timeline-fixture.mjs` (line 1) says "What the two tests of the scene's timeline share", while more test files than two import it.

## Unread material

none (`guidelines/styleguide-browser-view.md` was read in two pages, whole).

## Searches not found or unclear

- The plan's "the keys of elements that nothing reads" does not name the fields; see the first choice for `walk`.

## Problems observed

none
