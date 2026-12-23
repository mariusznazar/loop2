# Executor 16 — the scene's host: failures, their lines, and the word to the end-of-run window

**Status:** done with concerns

**Commit:** 5070b47d on `task/scena-na-three-js`, base 41cf984b

Added / removed lines (`git show --numstat`):

```
256	41	src/browser/view/scene-host.ts
560	0	tests/view/scene-host-failures.test.mjs
```

`guidelines/coding-browser-module.md` (in *Change*) is unchanged: no file was added to `src/browser/view`.

## Concerns for the orchestrator

1. **Slice 19, order of the reading.** The host tells the end of an effect synchronously, also inside `read()` (a death while the scene is not drawn or under reduced motion). `run-screen-state.ts` ignores `effectEnded()` until its `taken()` has set `effectPending`. So the screen state has to take a result before the host reads it; the other way round the end-of-run window never opens in those cases. The host cannot hold this.
2. **Slice 17, `release` of the stage.** After an error the next entry opens a new stage on the same canvas and context (the spec asks for a new canvas only for a lost context). `Stage.release` therefore must not lose the context (no `forceContextLoss`), or the retry after an error finds a dead canvas.
3. **Slice 17 / 19, `elements()`.** While the scene is not drawn, `elements()` still gives those of the last frame. The component has to draw none of them unless the condition is `drawn`.
4. **Repeat left in the tests.** `watched`, `emptyPlace`, `settle` and most of the host bench (`setUp`, `standing`) of `tests/view/scene-host.test.mjs` are repeated, with fault switches added, in `tests/view/scene-host-failures.test.mjs`. Merging them needs a shared fixture file and a change of `scene-host.test.mjs`, both outside *Change*; not done.

## Interface for the next slices

- `SceneCondition` is now `drawn | waiting | not-drawn`.
- `subscribeEffectEnd(ended)` returns its end. Called once per moment whose effect began, when it is over (timer) or cannot go on. It is also called for a discovery, as the old scene's `onEffectEnd` is; the screen ignores it where it waits for nothing. A reading that brings a death or a completion while the scene has failed calls it too.
- `subscribe` / `snapshot` as before.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/view/scene-host-failures.test.mjs`, tests first, host with an empty `subscribeEffectEnd` stub only | 1 | 28 tests, 26 fail, 2 pass (software-renderer context; nothing told for a death with no events). The case of the early timer failed on an empty timer list (`TypeError`), the rest on assertions |
| same, on the written host | 0 | 28 pass; after four added cases 32 pass |
| `npm test -- tests/view/scene-host.test.mjs` | 0 | 43 pass |
| `npm run typecheck` | 0 | |
| `npx eslint src/browser/view tests/view/scene-host-failures.test.mjs` | 1, then 0 | `unbound-method` on the guard's `report`, fixed |
| `npx prettier --check` over the two files | 0 | |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | |
| `npm test -- tests/invariants/test_cross_part_imports.py` | 0 | run before the `report` lint fix, not repeated |
| `npm test -- tests/invariants/test_browser_view_framework.py` | 0 | same |
| `npm test -- tests/quality/test_node_test_selection.py` | 0 | same |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | the 8 known quotation errors in `scene.test.mjs` and `scene-frost-contrast.test.mjs`; none in the new file |

The four cases added after the code (a stage that opens as null, a release that throws, `newGame` while failed, a tab in the background) were not seen failing. Not run: the full gate and `progression` (forbidden by the handoff). No run took over 15 minutes.

## Own-work check

Requirement most likely unmet: the window opens "even where no frame is drawn" — the end told by the timer alone. Check: the case "a tab in the background draws nothing and the timer still tells the end" (tab set to the background, nothing drawn, told once). Passed. What a real browser does with a lost context or a missing WebGL 2 was not probed: the host is not wired into the page and `openStage` is still the placeholder.

## Walk

None: nothing in the product imports the host yet, so no behaviour a user sees changes.

## Choices (way rejected; cost if wrong)

- `openStage` returning null counts as `webgl-unavailable` (rejected: `scene-error`; cost: the code word of one line). Note that today's placeholder `openStage` returns null, so the host is `not-drawn` with it.
- `kind` of `pictures-missing` is `none`: the picture loader hands on no error, and `scene-pictures.ts` is outside *Change* (cost: the line does not name why the request failed).
- On an error the scene's memory is dropped, so the retry is a first draw of the latest reading (rejected: keeping the memory, which may be the thing that failed; cost: the figure stands at its default place, facing as at a first draw).
- While the scene has failed, readings are only kept, not computed (rejected: computing and not drawing, which is a new try of scene code before the next entry).
- A failure reported during a call of the scene is acted on after the call returns (rejected: releasing the stage from inside its own `draw`).
- An error thrown by `release` is swallowed (rejected: letting it break the caller). It writes no line; where it happens on the replacement of a lost canvas, the scene is then drawn and the release error leaves no trace.
- A second line is not written where an entry's retry fails at once and the condition never left `not-drawn` (rejected: one line per try; "each change into not drawn").
- The one line stands through `console.error`, with `place=view/scene-host.createSceneHost`, as the last-resort line does.
- No new file: the size test passes, `scene-host.ts` has 700 lines in all.

## Reaches beyond the dispatch

- `plan.md`: a search for the headings of Slices 16–20 and for the words of the effect's end (long lines omitted), to see who takes the new call.
- `spec.md` 126–128 and 185, found by search: what "hidden" means and the host's promised interface.
- `scene-timeline.ts`, `scene-memory.ts`, `scene-moments.ts`, `scene-pictures.ts` (parts), `run-screen-state.ts` and `scene.tsx` (parts), `scene-timeline-fixture.mjs`: the moment's length and end, what the screen does with its end.
- Report of executor 15: what that slice left, and the form of a report.

## Working copies

None in the sense of a copy of the tree. Three one-off edit scripts `.runs/executor-16-edit{,2,3}.py` and `.runs/executor-16.log` stood directly under `.runs/`, not in `.runs/executor-16/` as the handoff asks; all four removed, and the directory `.runs/executor-16/` was never made.

## Other places that state what changed

Searched `SceneCondition`, `createSceneHost`, `SceneHost`, `scene-host` in `src`: only `scene-host.ts` states the conditions and the interface; the module table of `coding-browser-module.md` names the file and stays true. No code was taken over from product code (`errorWords` of `last-resort.ts` is imported). The repeat in the tests is concern 4.

## Unread material

none

## Searches not found or unclear

none
