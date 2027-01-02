# Slice 18 report: the tabs in D-276, the tabs browser test and the PNG refusals

**Status:** done with concerns

- Commit: `15d8a29cc` on `task/nieaktualne-opisy-fundamentu` (base `ad9ec9d08`).
- Two concerns, both to decide by the orchestrator:
  1. `foundation_check.py` exits 1 with one error: `tests/static-files.test.mjs: no part claims it`. The new file needs a claim in `foundations/part_map.md` (build-tools *Files*, beside `tests/png-check.test.mjs`). I did not edit the part map: `the-way-update-part-map` asks the human at step 4 before it writes.
  2. The phrase check `git ls-files ... rg -U 'Drużyna\s+and\s+Skrzynka\s+of\s+Siedziba'` has one match, in the *Rejected* field of D-276 (`foundations/decisions.md`, the Rejected line of D-276). The Checks say "no match in any file", but *Rationale* and *Rejected* stay as records of the ways not chosen, so I left it. If the orchestrator wants it gone, that is a decision about the record, not a slice edit.

## Files changed

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 3 | 3 |
| `guidelines/testing.md` | 2 | 2 |
| `tests/browser/screen-acts.test.mjs` | 121 | 69 |
| `tests/png-check.test.mjs` | 279 | 196 |
| `tests/static-files.test.mjs` (new) | 44 | 0 |

## What changed

- **D-276**, first paragraph: the list of tabs per screen is gone. The sentence now ends "in the computer layout and in the phone layout alike; the decision of each screen names its tabs." Each tab was checked to be named by its screen's decision before the list went:
  - Drużyna, Skrzynka: D-502
  - Wyposażenie, Umiejętności: D-446
  - Krainy, Co daje, Postęp: D-325
  - Czynności, Przedmioty, Stworzenia, Umiejętności: D-416
  - Kronika, Teren (computer layout): D-311 ("the tabs „Kronika” and „Teren”")
  - Program, Kronika, Plecak, Teren (phone layout): D-515
  No tab was left unnamed, so nothing stayed in D-276. The sentence is English; the task rows give only Polish instructions, so I wrote the English words myself.
- **D-75 and D-88**, Verification: the `tests:` clause is removed; the unchecked part is stated in words and the existing complies/violates pairs stay. Every part the clauses named already had a `decision:` line in its test (D-75: screen-layout, screen-acts, lost-answer; D-88: screen-acts, screen-layout), so no line was added. No binding sentence of either changed.
- **`tests/browser/screen-acts.test.mjs`**: the page is scrolled with the mouse wheel, not `scrollTo`. The test walks down the page with the wheel, and for each height it asserts the page reached it, then checks the bar on top, a tab in sight while the bar is in the window, and no content over a tab. A locked page therefore fails. The test is renamed to "every screen longer than the window keeps its bar of tabs on top and each tab open to a tap as the page scrolls", so its name no longer promises each tab in sight. The start position is still set by an instant `scrollTo(0)`; see the journey observation below.
- **`tests/png-check.test.mjs`**: every refusal case now pairs its bytes with the reason pattern the refusal must match (for example `/it holds the chunk tEXt/`). The name of the file is still checked, with `^probe\.png is no PNG image of pixels alone: `. Its decision lines (D-271) are unchanged.
- **`tests/static-files.test.mjs`** (new, integration level because it uses real temporary directories): a folder named `sprite.png` is refused by `checkPictureFiles`, and a folder named `Tile.PNG` under `assets/sprites/` is refused by `checkSpriteFiles`. Both carry `decision: D-273`.
- **`guidelines/testing.md`**: `tests/png-check.test.mjs` moves from the integration recipe's *Files* to the unit recipe's *Files*. `tests/static-files.test.mjs` is listed in the integration recipe's *Files*, because it touches real files.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 1 | 1 error: `tests/static-files.test.mjs` no part claims it (see Concerns) |
| Tabs browser test | `npm test -- tests/browser/screen-acts.test.mjs` | 0 | 6 of 6 pass; the tabs test takes about 230 s |
| PNG check | `npm test -- tests/png-check.test.mjs` | 0 | 8 of 8 pass |
| Directory refusal | `npm test -- tests/static-files.test.mjs` | 0 | 2 of 2 pass |
| Quality | `npm test -- tests/quality/test_quality_invariants.py` (via `heavy.py`) | 0 | 8 of 8 pass, 66 s |
| Phrase search | `git ls-files -z -- ':!.the-way' \| xargs -0 rg -U 'Drużyna\s+and\s+Skrzynka\s+of\s+Siedziba'` | 123 (one match) | match only in D-276 *Rejected* (see Concerns) |

Runs of the tabs test, in order (logs in `.runs/slice-18/`):

1. Trial, locked page (`html, body { overflow: hidden !important }` added on purpose): fails at "headquarters, the tab 1, phone layout, scrolled by 40 px: the page does not scroll there under the wheel, it stands at 0 px". This was repeated on the final code (`trial-locked-final.log`) with "scrolled by 387 px … stands at 0 px". The trial line was removed afterwards; `grep TRIAL` on the file is empty.
2. Runs `pass-1` to `pass-5`: failures while the test was being fitted (the bottom of the page was taken from `scrollHeight`, which said 600 px where the wheel stopped at 560 px; and a journey failure, below). The debug fields added for them were removed.
3. `final-screen-acts.log`: 6 of 6 pass, exit 0.

The directory-refusal test was seen failing on purpose: `if (!entry.isFile())` set to `if (false && !entry.isFile())` gave 0 pass, 2 fail (`static-files-broken.log`). `scripts/static-files.mjs` was restored by `git checkout`; the tree is clean.

The original HEAD tabs test (copied to `tests/browser/zz-orig-screen-acts.test.mjs` for one run, then removed) passed 6 of 6 in about 10 s.

Checks that did not run: the full gate (`npm test`), and `tests/browser/screen-layout.test.mjs`, which the slice did not name. The gate is the orchestrator's.

## Choices and their cost

- **Wheel-driven scrolling with an instant reset for the start position.** Alternative: wheel for the reset too. It failed with the bar at doc 178 px at scroll 0 and doc 771 px at scroll 40 on the journey screen, tab 4 (run-phone-tabs), and passed with the instant reset. Cost: the test takes about 230 s instead of about 10 s.
- **Bottom of the page found by the wheel, not by `scrollHeight`.** Alternative: `scrollHeight - innerHeight`. It gave 600 px where the page stopped at 560 px. Cost: one extra wheel pass per tab.
- **Directory refusal in a new integration file, not in `tests/png-check.test.mjs`.** Alternative: put it in png-check. It needs real directories, so png-check would stop being a unit test, against the move the slice requires. Cost: a new file that the part map does not claim yet (see Concerns).

## Observation, not verified

On the journey screen (phone layout, tab 4), the visible `.tab-bar` at scroll 0 sits at document y 178 px, while at scroll 40 px the visible bar is the `run-phone-tabs` bar at document y 771 px. The bar is not at the top of the window there, so D-276 may not hold on that screen in that state. The wheel-based start measurement exposed it; the instant reset did not. I did not establish the cause. My guess is that the screen shows a different bar depending on the scroll history, but I did not check that. Worth a look by a person in a browser.

## Other places that state what changed

- Searched the tracked files for "Drużyna and Skrzynka of Siedziba" (the phrase as the Checks give it): the only match is D-276 *Rejected* (kept).
- Searched `tests/` for decision lines quoting the D-276 list: none. `D-276`'s remaining quote in `screen-acts.test.mjs` ("The bar of tabs stays at the top…") is a sentence the paragraph after the list keeps.
- Not searched: `.claude/skills/loop2-play` and the skills' copies for the tab list, since the slice does not touch them.

## Unread material

- `.the-way/task-cycle/change/slice.md`, `guidelines/coding.md`, `guidelines/testing.md`: read whole.
- `.the-way/elements/decisions/template.md` and `skill/SKILL.md`: read whole.
- `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`: read only lines 28-36, 66-72 and 136-142. `plan.md`: not read (the handoff's section was enough).
- `foundations/decisions.md` D-311: read only its first paragraph and the phone-layout paragraph (lines 13972-13990).
- `.the-way/elements/common/way_of_working.md`: not read. The steps of the cycle were followed from the handoff and the change skill.
- `.the-way/elements/part-map/skill/SKILL.md`: read whole; `write.md` (the show-and-ask step) not read, since I did not write the part map.

## Reaches beyond the dispatch

- `src/browser/view/controls/react-tutorial-step.tsx` (lines 560-600, 830-845) and a grep of `src/browser` for scroll listeners: to see whether the app reacts to scroll. Found the tutorial and over-screen listeners; not the cause of the journey observation.
- `tests/browser/screen-layout.test.mjs` (lines 150-170): to confirm where its `decision: D-75` and `D-88` lines stand.
- `a private note of the author`: read on the pre-commit hook's request.

## Working copies and the main checkout

- No worktree or clone made. `.runs/slice-18/` holds only logs of the runs above, kept as evidence.
- The temporary copy `tests/browser/zz-orig-screen-acts.test.mjs` was removed after its run.
- Mistake, fixed: my first edit of `guidelines/testing.md` was made on the main checkout `the main checkout` instead of the worktree. Its diff held only my two edits; I reverted it with `git -C the main checkout checkout -- guidelines/testing.md` and applied the edits in the worktree. The main checkout is clean again (checked by `git status`).

## Defects left uncorrected

- The journey observation above (not verified).
