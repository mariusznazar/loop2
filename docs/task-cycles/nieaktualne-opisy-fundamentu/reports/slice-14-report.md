# Report — slice 14, the memories the view may draw from

**Status:** done with concerns

## Commits and files

Base `5047927d0`. One commit, `ad9ec9d08` (docs: let the view draw from a memory a decision names outside the game state and the save, and add .part-name to the shared stylesheet of D-421).

| File | Added | Removed |
| --- | --- | --- |
| `foundations/decisions.md` | 18 | 26 |
| `tests/view/descriptions-setting.test.mjs` | 1 | 1 |
| `tests/view/judging-cache-page.test.mjs` | 2 | 2 |
| `tests/view/maps-record.test.mjs` | 1 | 1 |

- D-532: the closed list of the first paragraph gave way to the condition, in the words of the *Goal*; the scene paragraph is unchanged; *Verification* follows the new sentence; *Rejected* lost the reason of the list that was not whole.
- D-04: "the decision D-532 names" became "the decision D-532 allows"; the clause `tests:` is gone from *Verification*.
- D-421: `.part-name` stands with the classes of the headings.
- The four test lines that quote the first sentence of D-532 quote the new one.
- Binding words after the change: D-04 491, D-532 129, D-421 323.

## D-04, the parts of the removed clause `tests:`

Held by a test with a line `decision:` for D-04:

- TypeScript files alone — `tests/invariants/test_browser_view_framework.py`.
- A new game holding its moment — `tests/sim/content-revision.test.mjs`.
- Each path of the page that makes a new game, and a loaded game keeping its moment — `tests/view/judging-cache-page.test.mjs` (it already carried the line; its variants are the account with no save, three discarded saves, the loaded game, the conflict reload with no save and the whole reset).
- The blow marker — `tests/view/body-blow.test.mjs`, `tests/view/body-row-motion.test.mjs`.
- The open explanation — `tests/view/body-row-explanation.test.mjs`.
- The entering of Wiedza — `tests/view/knowledge-entering.test.mjs`.
- The moment of a carried and of a restored game — `tests/sim/carried-save.test.mjs`, `tests/view/page-restore.test.mjs`.

Moved to the unchecked parts: the hints of the tutorial (the memory of the page, its absence from the game state and the save, the start over at a reload, the hint standing again, the hint passed to the simulation). The only D-04 line in the tutorial's tests, in `tests/view/tutorial-step.test.mjs`, quotes the first sentence and tests the reduced-motion scroll; no file of this slice holds the hint parts. I did not read the other tutorial tests to see whether they check these without a line. *Verification* gives a complies and a violates case for this part.

## Checks

| Command | Exit |
| --- | --- |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors, after `git add`) | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 |
| `LOOP2_INVARIANT_PROCESSES=2 npm test -- tests/view/descriptions-setting.test.mjs` (9 pass) | 0 |
| `npm test -- tests/view/judging-cache-page.test.mjs` (6 pass) | 0 |
| `npm test -- tests/view/maps-record.test.mjs` (10 pass) | 0 |
| `heavy.py -- npm test -- tests/quality/test_quality_invariants.py` (8 tests OK, 57.5 s) | 0 |

The tests ran on the tree that was committed. No check failed and passed on a rerun. No test was written first: the change is prose and quotation lines.

No long measurement was left to the orchestrator.

## Own-work check

Requirement most likely missed: that a memory the old list named is still allowed by the new condition, that is, the decision of the thing it serves names it. Check: a grep of D-294, D-324, D-339, D-346, D-371, D-383, D-400, D-402, D-407, D-441 and D-486 for words of memory, storage and keeping. Result, see concern 1.

## Concerns

1. Under the new condition each memory needs a decision that names it. The grep shows it plainly for D-294, D-339, D-371, D-407, D-441 and D-486. It shows no such sentence for the tab and filter of the chronicle (D-383; D-346 says only that a reload does not keep the pick) and for the previous-save privilege the page keeps (D-400, D-402), and D-324 does not call its question a memory (D-407 names the question as state of the screen Przejście). D-400 and D-383 may name them in other words; I read only the matched lines. The old first sentence of D-532 was what listed them. The task says one-screen state needs nothing more because D-407 names it; the privilege and the chronicle's pick are what an orchestrator may want to weigh.
2. D-550 says "Between frames the scene may remember only what D-04 and D-532 name for it". It still reads true, since D-532 keeps the scene paragraph, but D-532's first paragraph now names nothing itself. Not changed.

## Walk through the running product

The change alters no behaviour a user sees: it edits decisions and the comment lines of tests.

## Other places that state what changed

Searched over the files git lists without `.the-way`, line breaks allowed: `besides these`, `these memories`, `memories that`, `D-532`, `draws the game only`, `draws from no memory`, `draws from a memory`, `only from these`; and `.part-name` in `src/browser/`.

- Changed: the sentence of D-04 and the four test lines.
- Left: the *Rationale* of D-04 ("the memories of D-532") and of D-532; the comments citing D-532 in `src/browser/view/scene-memory.ts`, `scene-readings.ts`, `scene-host.ts` and `tests/view/scene-memory-fight.test.mjs`, which still hold; `tests/view/journey-scene-host.test.mjs` quotes the unchanged scene paragraph; `tests/view/tutorial-step.test.mjs` quotes an unchanged part of D-04's first sentence.
- Named only: D-550 (concern 2).

No code was taken over, so no repeat to merge.

## Choices

- "allows" in D-04 for "names", rejected: "names", which D-532 no longer does. Cost if wrong: one word.
- D-532 *Rejected* gains "For the condition on a memory in place of a closed list: unknown", after the template's rule for a rewritten sentence and the form this branch already uses; rejected: adding nothing. The first rejected way is removed whole, not only its last clause, since without a list it has no member to be named by. Cost if wrong: one sentence of prose.
- D-04 and D-421 get no such line in *Rejected*: their sentences only follow D-532 and fill a gap in a list of classes.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, as the method names it.
- `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`, by grep for D-532 and F-51, to see whether the row keeps rejected ways.
- Lines of D-294, D-324, D-339, D-346, D-371, D-383, D-400, D-402, D-407, D-441, D-482, D-486 and D-550 found by grep, for the own-work check.
- `src/browser/styles.css` around `.part-name`.

## Working copies

`.runs/slice-14/` under the worktree held two edit scripts and four test logs; removed.

## Unread material

The first part of `guidelines/styleguide-browser-view.md` came as a truncated view of lines 1-778 and the rest was read in a second call; none left unread. The test files of my *Change* were read by the ranges around the changed lines (`judging-cache-page.test.mjs` lines 1-370, `descriptions-setting.test.mjs` 1-90, `maps-record.test.mjs` 495-545), not whole.

## Searches not found or unclear

None.
