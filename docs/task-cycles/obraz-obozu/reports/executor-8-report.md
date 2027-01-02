# executor-8 — obraz-obozu, Slice 8

## Status

done with concerns

Concerns: I read the whole frozen task document, against `slice.md`; I read the guideline files only after the first commit; the tests I rewrote were not run against the slice's base.

## Commits and files

- `0fa6ad233` refactor: :recycle: keep the picture band to the windows of the tutorial alone
- `277c047e7` docs: :bulb: say what draws Siedziba without telling what stood there

Added / removed lines against `4fe45dcc8`:

| File | + | - |
|---|---|---|
| `guidelines/styleguide-browser-view.md` | 21 | 13 |
| `src/browser/headquarters.css` | 4 | 85 |
| `src/browser/tutorial.css` | 75 | 6 |
| `src/browser/view/camp-picture.ts` | 6 | 15 |
| `src/browser/view/camp.tsx` | 12 | 25 |
| `src/browser/view/tutorial-picture.tsx` | 5 | 4 |
| `tests/view/camp-picture.test.mjs` | 11 | 38 |
| `tests/view/tutorial-picture.test.mjs` | 12 | 12 |
| `tests/view/tutorial-skills-window.test.mjs` | 7 | 7 |

## Checks

- `node scripts/build.mjs` — exit 0.
- `node --test --test-concurrency=2` on `tests/view/{camp-picture,tutorial-picture,tutorial-skills-window,scene-picture,camp-view,headquarters-screen}.test.mjs` — 203 passed, 0 failed (an earlier run without `headquarters-screen`: 128 passed).
- `python -B -m pytest -q tests/invariants/test_browser_view_token_values.py` — 4 passed, exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — first run exit 1, 5 errors; after the quotes were fixed exit 0, and exit 0 again after the last commit.
  - 4 errors were quotes I had written that did not begin a sentence.
  - 1 was the `D-271` quote of "the chest is one still picture" ("the clearing of Siedziba with its chest"), which stood in no binding sentence. I had not touched that quote or `D-271`, so I infer the error stood on the slice's base; I did not run the check there.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 error, 0 warn, 154 info.
- `prettier --check` on the changed TS, CSS and test files — first run named `camp.tsx` and `tutorial-picture.tsx`; formatted, then clean.
- `eslint` on the changed TS and test files — no output.
- Not run: the full suite and `tests/quality` (CI's run); no failing run of the rewritten tests on the base. The rewritten margin case expects one `.camp` rule with no margin; the base has two and a margin (reasoned, not run).
- No check ran longer than 15 minutes; no long measurement.

## Own-work check

The requirement most at risk: the window of the tutorial looks exactly as before after its rules moved to a sheet that the page links earlier, before `standing-figure.css`. Check: the base (`4fe45dcc8`) and the branch run side by side, the element `.tutorial-picture` of the window of the first skills captured and compared pixel by pixel. Result: 0 differing pixels at 1280 × 720 (518 × 96) and at 360 × 740 (342 × 97 capture, band 96 px high).

## Walk

The change is to alter nothing a user sees, so the walk is the comparison with the base. System: Windows 11, Chrome headless through `playwright-core`, local starts over HTTPS on 127.0.0.1, computer layout 1280 × 720 and phone layout 360 × 740 with touch.

| Case | By what | Verdict |
|---|---|---|
| The window's picture equals the base in both layouts | screenshot pixels, reduced motion | passed, 0 differing pixels |
| Band 96 px, no margin, overflow hidden, every element at the same place, size and `position` | page reading, motion on | passed, identical |
| The fire and the standing figure still animate | `document.getAnimations()` | passed, two `scene-frames` of 640 ms on both |
| Siedziba holds no band and does not scroll to the side | page reading after closing the window | passed, both layouts; no page error |
| Side observation | | the composed state's `fiberCap` on the head was dropped on loading ("Zapis był uszkodzony … czapka z włókna × 1"), on the base too: a fault of my probe's input (a piece with no numbers), so starting clothes over worn gear rest on the jsdom case of `tutorial-picture.test.mjs` |

What I did not check: the windows other than that of the first skills (they draw the same component), a band with several characters in the browser, Firefox and Edge, the camp picture itself (not changed).

## Styleguide

Changed as a file of the slice, following `product-guidelines/styleguide/template.md`. `the-way-maintain-styleguide` leads a refinement with a human; I read it and `maintain-styleguide/SKILL.md`, which gives the writing to the cycle's author, and ran none of its human steps.

Changed: "No value in place of a design token", "Nothing scrolls to the side…", "Everything is done by touch…" (second exception), "The screen Siedziba" (decision line, files, Bad, no flash, four rules), "The screen Postać" (decision line and the size of the figure). The table of files of the browser-module guidelines is untouched.

Rules new to "The screen Siedziba" with *Decision* none, which the human has not seen in the task (they state what the product does): the order and text roles of the close-up; the still forest and working controls before pictures come or without a canvas; where the focus goes when a control leaves; the exclamation mark whole in the close-up and the arrow on the whole picture alone.

## Choices (way rejected, cost if wrong)

- Test cases of Siedziba removed from the band's tests: only the one on worn gear and the starting-clothes switch, which `headquarters-screen.test.mjs` holds for the camp picture ("painted in what it wears") and which the band no longer has. The cases on who is at the camp (map run, its phases, journey, earning loop, order) stay, because `D-389` still binds them for the window's band and the screen's file holds no journey or paused-run case. Rejected: removing them too — would leave `inCamp` unguarded for those states. Cost if wrong: a few duplicate cases.
- `.camp` lost its `margin-bottom` and the override `.tutorial-picture .camp` went with it. Rejected: moving both rules — two declarations whose order in a sheet would decide. The margin case now asserts one `.camp` rule with no margin.
- `CampMember` lost `gear`; `Camp` passes `gear={null}` to the standing figure.
- The `D-271`, `D-272` and `D-389` quotes of the band's tests now quote the sentences as the entries read.

## Reaches beyond the dispatch

- The whole `task.md` (one `cat` at the start, before I opened `slice.md`), against "you open neither the whole plan nor the whole task".
- Decisions `D-271`, `D-445`, `D-540`, `D-1690`, `D-1691`, `D-396`: wording for quotes and for the styleguide.
- `camp-view.tsx` whole, parts of `camp-scene.ts` (data and view), `camp-canvas.ts` by search: what the styleguide is to say.
- `headquarters-screen.test.mjs` (camp cases), `camp-view.test.mjs` (names), `scene-picture.test.mjs` (the case using `campDrawing`), `game-stylesheets.mjs`: what the tests already hold.
- `loop2-play` skill (sections on the start and composing a state): the comparison with the base.
- `product-guidelines/template.md`, `styleguide/template.md`, the project skill `the-way-maintain-styleguide`.

## Working copies

- `.runs/executor-8/` in the worktree: base worktree `base/` with a `node_modules` junction, two probe scripts, state, logs, screenshots. The junction was removed first, then the worktree (`git worktree remove --force`, `git worktree prune`) and the directory. Both local starts were stopped. `.runs/local-start/` holds what the start script makes itself.

## Other places that state what changed

Searched (files git lists, without `.the-way`, whitespace between words): "band (at the top) of Siedziba", "picture band at the top", "Siedziba … picture band", "camp band", "startingClothes", "pas obozu" and its forms; and `git grep` for "picture band", "camp-team", "camp-member", "camp-stores", "camp-chest", "camp-background", "camp-fire".

- Changed in *Change*: the headers and comments of `headquarters.css`, `tutorial.css`, `camp.tsx`, `camp-picture.ts`, `tutorial-picture.tsx`, the test headers, the styleguide.
- Named only, outside *Change*: `foundations/decisions.md:5870`, the *Rejected* of `D-272` ("the middle of the band of Siedziba") — a record, which stays. The comments of `styles.css`, `scene.ts`, `run-screen.css`, `scene-sheet.tsx` and `character-figure.tsx` already speak of the band of the tutorial's windows.
- Code taken over: none; the band's rules were moved, not copied.

## Unread material

- `src/browser/headquarters.css`: read lines 1-200 and 615-720, the rest by search, as the handoff allows.
- The guideline files of the section's *Read* (`src/browser/AGENTS.md`, `coding.md`, `coding-browser-module.md`, `testing.md`) were read whole only after the first commit; the check of the diff against them gave the one comment fixed in `277c047e7`.

## Searches not found or unclear

- The slice asks for the styleguide change "through the project skill `the-way-maintain-styleguide`", whose skill is for a refinement with a human and says nothing of a slice's author beyond its table ("The cycle's author").
