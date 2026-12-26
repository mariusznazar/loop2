# Report — executor of slice 2

**Status:** done with concerns

## Files and commits

- `guidelines/styleguide-browser-view.md` — 43 added, 209 removed. Commit `2eaa6936`.
- `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md` — created, outside git, 88 quotes with their places.

## Length (Unicode characters, a line end counted as one)

| | before | after |
|---|---|---|
| whole file | 196 043 | 182 748 |
| general rules (without "The screen …" and "The list of accounts") | 146 418 | 133 123 |

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors (before the commit on the staged file, and after the commit).
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 errors, 0 warnings.
- `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py` — exit 0, 2 tests, run in the background, 19.4 GB free.
- `git diff -U0` of the styleguide read whole: no `### ` line removed or changed, every hunk inside this slice's passage.
- The full gate was not run, as the handoff gives.

## Own-work check

Requirement most likely unmet: every removed requirement is answered by an entry of the list or by a shorter sentence. Check: a script split the old passage into fragments and printed those neither in the new text nor covered by a quote of the list. It showed one missed clause ("czyli przycisk wybrany w grupie narysowany jako zakładka", D-276), now in the list; the other 13 fragments it prints are kept sentences in shorter or re-capitalised form, read one by one. The script compares text; whether each named place covers every case rests on my reading of the decisions and of the test bodies.

## Walk

The slice alters no behaviour a user sees: it changes prose of guidelines only.

## Choices (way rejected, cost if wrong)

- Sentences of an entry that only repeat the list of states of the same rule (hover keeps frame and text, disabled text in `text-disabled`) were removed with the place "list of states of this rule", under the Goal's first sentence; the listed places of the criteria name "another rule", not the same one. Rejected: keep them. Cost if wrong: about six short clauses to restore.
- A test of `npm test` that asserts the look through the stylesheet counted as a place; I read the test bodies for the sentences it replaced, but did not break any of them to see it fail. Cost if wrong: a requirement with no guard.
- Whole entries removed: the first entry of the button (plain, destructive, selected), the button in `positive`, the dashed button, the switch of a setting, the badge of an item. Each departure stands in a decision or a test, and each reason for a state that does not apply on the kitchen-sink page. Rejected: keep each path with its reason. Cost if wrong: see the first concern.
- Kept though a test holds part of them: the states of the list itself, the clause on `--place-control-border` and the loading sentence, since the comment in `src/browser/styles.css` (the block "The shared controls … in their states") takes them from the rule; the focus returned after a wait, since `tests/view/saved-game-controls.test.mjs` (the comment before "the focus goes into the window when it opens …") names the rule as its source.
- Kept: the entry of the collapser with the caption "Autorzy grafiki", since the rule "Section headings, group headings and cards" points at it ("reguła States of shared controls, zwijak").
- Kept: the surface of the bar of tabs ("na karcie logowania `panel`"), since the test of the bar holds the component's two surfaces and no test holds that the login card passes the panel one.
- Kept with its requirement: the reason the main button takes no `highlight` (1.2:1), the reason of the focus strip of the joined switch and of the missing shadow of the menu "⋯"; none stands in a binding sentence.
- The removed state-of-code sentence "Pole tekstowe i pole hasła … od listy nie odstępują" counted as a listing of the code.

## Concerns

- The sentence after this passage, "Kontrolka, która odstępuje od listy stanów, stoi tu ze swoją ścieżką i powodem" (slice 3's lines), now stands beside departures that have no entry: the destructive button (`danger` at rest), the button in `positive`, the dashed frame, the switch of a setting, the badge of an item. The plan's Goal lets an entry go where the departure stands elsewhere; the reviewer should judge whether "stands in a decision" is enough against that sentence.

## Other places that state what changed

Searched: `git grep` for "States of shared controls" and for comments naming the styleguide's rule in `src/`, `tests/`, and for "styleguide" in `foundations/`, `scripts/` and the loop2 skills. I did not search the words of each removed sentence one by one.

Named, not changed (outside my *Change*):

- `src/browser/kitchen-sink/sample-parts.tsx:104`, `src/browser/kitchen-sink/run-control-samples.tsx:39`, `src/browser/kitchen-sink/tile-kind-samples.tsx:16`, `:56`, `:91` — "in the words of the styleguide's rule": the reasons of the entries removed here now stand only on the page (item 7 of the task).

Named, still true after the change:

- `guidelines/styleguide-browser-view.md`, rule "Nothing scrolls to the side in the phone layout …", its pointer to "States of shared controls" for the bar of tabs: the rule itself states the sideways scroll, and D-276 gives it.
- The same file, rule "Main button, secondary action and tab", "ich stany podaje reguła States of shared controls": for the button in `positive` and the dashed button the states are now the list of states with D-44.
- The same file, rule "Menu bar, the menu „Konto” and the list of programs", "„Wyloguj” i „Wyślij ponownie” czekają na serwer jak każdy wspólny przycisk": the loading state stays.
- `src/browser/styles.css`, the comment "The shared controls … in their states", and `tests/view/saved-game-controls.test.mjs:212`: the sentences they take from the rule stay.

Repeats of code: none, no code changed.

## Reaches beyond the dispatch

- Decisions read as binding text: D-217, D-289, D-291, D-334, D-337, D-396, D-450, D-461, D-482, D-499, D-503, D-505, D-509, D-535 (named by the rule's *Decision*, needed to judge places).
- Other rules of the styleguide: "No value in place of a design token", "Visible focus", "Everything is done by touch …", "Main button, secondary action and tab", "A line at a text …", "A block over the screen …", "Program editor …", "Hints of the tutorial", and lines around the pointers named above — to find places.
- Tests under `tests/view/` (`shared-controls`, `run-controls-look`, `checkbox`, `accounts-screen`, `send-card`, `saved-game-controls`) and the kitchen-sink files `control-samples.tsx`, `tile-kind-samples.tsx`, `tutorial-samples.tsx` — to find places and reasons shown.

## Unread material

`.the-way/foundations/decisions.md` WAY-312 and the listed decisions of the product were read as binding text before their first field (D-27, D-38–D-47 whole); their *Verification* and *Rationale* were otherwise not read. `foundations/part_map.md` and the invariant `application-build-kitchen-sink` read as given.

## Working copies

`.runs/executor-2/` of the worktree held helper scripts and a test log; removed. No worktree or clone was made.

## Searches not found or unclear

- The criteria list "another rule of the styleguide" as a place, while the Goal also asks that the passage hold only what departs from the list of states; whether a repeat within the same rule may go was unclear (first choice above).
