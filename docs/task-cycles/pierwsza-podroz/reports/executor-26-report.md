# Report - Slice 26 (executor)

**Status:** done with concerns

Concerns: some listed places needed no change, two file names in the plan did not match the code, and several new or newly described parts read as unchecked because their tests carry no line `decision:` (details below).

## Commits

- `930d4cb8208317f017592c709e5cb17bab486282` - docs: bring in line what still tells of the map run alone (base `c98f0d1a5`)

## Files changed (added / removed)

| File | + | - |
| --- | --- | --- |
| `.agents/skills/loop2-scene-art/SKILL.md` | 2 | 2 |
| `.claude/skills/loop2-scene-art/SKILL.md` | 2 | 2 |
| `foundations/decisions.md` | 46 | 52 |
| `guidelines/coding-browser-module.md` | 11 | 9 |
| `guidelines/coding-saved-game.md` | 2 | 1 |
| `guidelines/coding-simulation-module.md` | 2 | 0 |
| `guidelines/styleguide-browser-view.md` | 9 | 4 |
| `guidelines/testing.md` | 3 | 1 |
| `src/browser/program-panel.css` | 4 | 3 |
| `src/browser/run-screen.css` | 34 | 32 |
| `src/browser/view/journey-page-entry.ts` | 1 | 1 |
| `src/browser/view/scene-fight-shown.ts` | 6 | 5 |
| `src/browser/view/scene-gathering.ts` | 2 | 2 |
| `src/browser/view/scene-thing.ts` | 3 | 3 |
| `src/browser/view/scene-timeline.ts` | 7 | 7 |
| `src/browser/view/stage.ts` | 5 | 5 |
| `tests/sim/saved-game-spells.test.mjs` | 2 | 2 |

## Decisions, by what changed

- Verification that lost the part a test line now holds: D-41, D-118, D-130, D-164, D-171, D-207, D-283, D-287, D-310, D-338, D-339, D-344, D-505, D-548, D-1470, D-1471, D-1472, D-1473, D-1474. Where nothing unchecked was left it reads `none` and the pair of examples went.
- A journey added to the binding sentences: D-166, D-325, D-343, D-550, D-551, D-990, D-1015, D-1144, each with its new unchecked part in Verification.
- D-343 and D-519 held the old description `tests:`; it is removed, as the template gives for an entry whose sentences or tests changed.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` - first run exit 1 (D-325 had 628 words of at most 600); after shortening the D-325 sentence, exit 0, `0 errors`.
- `python -B .the-way/instruction-files/check_instructions.py` - 0 error, 0 warn.
- `npm test -- tests/sim/saved-game-spells.test.mjs` - exit 0, 14 of 14 pass.
- `prettier --check` on the changed `.ts` and `.mjs` files - exit 0. `git diff --cached --check` - no output.
- Not run: the whole `npm test`, `tests/quality`, browser tests (handoff limits; the changes outside one test list are prose and comments, and the size rules skip comments). No long measurement. The prose check of the-way does not reach a product.

## Own-work check

Requirement most likely unmet: a Verification that stops calling a part unchecked while no test carries a line `decision:` for it. Check: grep of the lines `decision:` under `tests/` for each clause removed, and for the first sentences of D-283 and D-505. Every removed clause has a line quoting its sentence. For D-338 and D-1471 I relied on the lines found for their sentences and did not reopen every test body.

## Walk

The slice alters no behaviour a user sees in the running product: only decisions, guidelines, a skill, comments and one test list changed.

## Adaptations and choices

- The *Goal* names `scene-fight-shown.ts`, `stage.ts`, `scene-gathering.ts`, `scene-thing.ts`, `scene-timeline.ts` and the skill `loop2-scene-art` with its copy, but *Change* does not list them. I changed them, because the Goal names each. Rejected: only naming them (they would stay wrong). Cost if wrong: a merge conflict in comments or the skill.
- The comment "near line 13 on the page of a journey" is not in `journey-entry.ts` (line 13 is an import). It is line 13 of `src/browser/view/journey-page-entry.ts`, which cited D-1470 for the tick of the switch's pick; D-1470 says nothing of it. Changed there to D-325, D-1015; `journey-entry.ts` is unchanged. This file is outside *Change*.
- D-550 and D-551: tests quote their sentences "of a map run" word for word, so I added a paragraph for the journey and left the quoted sentences. Rejected: rewording them, which breaks the quotations in tests outside my Change.
- D-325 is at its 600-word limit. It says only "The same holds under `#/mapy/podroz`."; the tick on the card is stated by D-1015.
- `saved-game-spells.test.mjs`: besides the comment I added version 50 to the list of refused versions, so the test asserts what the comment says. Not a changed expectation, one case more.
- D-281 needed no change: its Verification already names only `page-address-fragment`.
- D-272 unchanged: no line `decision:` holds its sentences about the journey's pictures and labels, so they still read as unchecked.
- D-528 unchanged: its Verification is already true with the lines of `journey-hints.test.mjs`.

## Parts that read as unchecked only for lack of a line `decision:`

Tests outside my Change could take one: `tests/view/journey-page.test.mjs` (D-325, D-1015), `journey-program.test.mjs` (D-1144), `journey-chronicle.test.mjs` line 199 (D-343 "no Passa"), a scene test of the journey (D-550, D-551). For D-166 (sentence of a journey) grep found no test with its words. For D-990 (resources a journey takes), D-272 and D-519 (window after a reload) I did not look for a test without a line.

## Other places that state what changed

Searched with `git ls-files | xargs rg -U` over line breaks: `scene of a/the map run`, `landscape of the map's kind`, `still picture of the map's kind`, `krajobrazu rodzaju miejsca mapy`, `under either address`, `pod oboma adresami`.

Changed: the places above. Named, not changed:

- `src/browser/view/scene-view.tsx` lines 5 and 41 - "still picture of the map's kind" (outside Change).
- `src/browser/styles.css` lines 307-308 - "the scene of a map run" (outside Change).
- `.claude/skills/loop2-play/SKILL.md` and `.agents/skills/loop2-play/SKILL.md` lines 274-275 and 504 - left to Slice 25 as the plan gives.
- `foundations/decisions.md`, D-552 (about line 15612) - still picture "of the map's kind of place" and "screen of a map run"; not on my list, and tests quote its sentences.
- `guidelines/styleguide-browser-view.md`, rule on the still picture ("rodzaju miejsca mapy") - the section now says it covers the screen of a journey, but this rule does not name the land of the tile.
- `src/browser/run-screen.css`, comments near lines 12, 98, 232, 481, 1174 - "screen of a map run"; not about the window at the end or the scene.

No code was taken over, so there is no repeat to merge.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md` and the decisions method files, which the skill names.
- `plan.md`: searched for the Slice 26 lines and for `journey-entry`, to resolve the mismatch of the file name.
- Product code and tests (`outing.ts`, `journey-opening.ts`, `program-check.ts`, `function-acts.ts`, `function-list.tsx`, `program-head.tsx`, `journey-*.ts(x)`, `card-pick.ts`, `scene-turns.ts`, `menu-bar.tsx`, `map-card.tsx`, the carried-fields fixture and the test files named above): to take each statement from the code.

## Working copies

`.runs/slice-26/.runs/executor-26/` held an edit script, dumps of decision entries and a test log; removed. No worktree or clone was made. The build of `npm test` wrote its ignored output in the slice worktree.

## Unread material

- `guidelines/styleguide-browser-view.md`: read the headings, the sections for the menu bar, Mapy and the screen of a map run, "Sections of screens"; not whole.
- `guidelines/testing.md`: lines 80-399 and the start; not whole.
- `guidelines/coding-simulation-module.md`, `coding.md`, `coding-saved-game.md`, `coding-browser-module.md`: read whole.
- `foundations/decisions.md`: the entries named, by range.
- `src/browser/run-screen.css`, `program-panel.css`, `tests/sim/saved-game-spells.test.mjs`, the `scene-*.ts` files, `stage.ts`, the skill files: read by search and passages.
- `.the-way/guidelines/prose.md` and the decisions `SKILL.md`: read whole.

## Searches not found or unclear

- The plan's "comment near line 13 of `journey-entry.ts`" is not in that file.
- The plan's *Change* of Slice 26 omits files its *Goal* names (the `scene-*.ts` files, `stage.ts`, `loop2-scene-art`).
