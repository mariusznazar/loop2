# Report — executor of slice 7

**Status:** done with concerns

## Commit and files

- `7d3eb1d9174a8f9c8b185787727955faf920a019` — docs: :memo: shorten the rules on buttons, lines at a text, bars, typed names and focus
- `guidelines/styleguide-browser-view.md`: +32 / -125
- Outside git: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md`, section "Slice 7" appended (42 entries).

## Lengths (Unicode characters)

| | before (61261b2b) | after |
|---|---|---|
| whole file | 150 094 | 142 516 |
| general rules | 100 469 | 92 891 |

## Per rule

- Main button, secondary action and tab: most of the cut (levels, who takes which level, dashed and secondary kinds, tabs, menu bar, phone tab sharing).
- A line at a text: the lines of chosen values, state bars, editing frames and Mapy frames left to D-279, D-288, D-510, D-331, D-149, D-329.
- Bars of the game: the list of which bar takes which multiple left to the tests of each bar.
- A name typed by the player: two sentences merged, shorter.
- Focus does not fall to the page: the owner-panel exception and its consequence sentence left to Visible focus, D-47 and tests.
- The menu bar stays in sight: unchanged (the test of `preventScroll` opens another screen than a map run).
- Headings, the four fields, Decision, Invariant, Good and Bad are unchanged.

## Concerns

1. Two places of removed sentences are decisions that the rule's *Decision* field does not list, and the field was not changed (the plan forbids it): D-515 (the rule editing replaces the list inside the tab „Program” of the phone and does not replace the tabs) and D-502 (the dashed „+ nowa postać” after the cards of „Drużyna”). The identifiers do not lead a reader to these two.
2. „Bars of the game” no longer says which bar takes which `n`. Each of the values is asserted by a test, but the rule now gives only the form `calc(var(--bar-width) * n)`.

## Kept because something points at them

- „Puść w pętlę” also as „Puść mimo to” is an action of a section: comment in `tests/view/send-card.test.mjs` (line 2622).
- The look of „← {imię postaci}” (link, `text-strong`, no underline, `highlight`, focus): comment in `src/browser/run-screen.css` (line 261).
- A block over the screen has no line at a text: comment in `src/browser/maps-screen.css` (line 779).
- The select-list exception, the typed-name sentences and the focus rule: comments in `src/browser/` and `tests/view/`.
- The `positive` kind („Odbierz”), the switch heights, the 48 px of the phone: named in the list as places of earlier removals.

## Checks

| command | result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0 (INFO lines only in the part read) |
| `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py` (background, about 19 GB free) | exit 0, 2 tests OK |
| `git diff -U0 61261b2b HEAD -- guidelines/styleguide-browser-view.md` | no `### ` or field line changed; hunks only in the sections of this slice |

The diff was read before the commit (`git diff -U0 HEAD`, saved output, by its hunk list and a full reading of the resulting sections).
The full suite was not run (not in the slice's checks). The checks ran on the content that was committed.

## Own-work check

Requirement most likely unmet: each removed sentence has a place covering at least the same cases. Checks: the script that wrote the list quoted each entry from the base and asserted the quote is no longer in the file; a search of `tests/view` found each of 15 cited test names once; the assertions behind them were read. The tests of the bars of the body row, of the tree and of the badge over the head are cited by description (one badge case: „the badge over the head has its words in text-strong …, its bar three widths of a bar thick …” in `tests/view/world-look.test.mjs`; the list calls it the case of the badge over the mage's head).

## Walk

The slice changes no behaviour a user sees: it edits prose of a guideline only. No walk, no browser.

## Choices

- *Good* and *Bad* lines left as they are; rejected: replacing test-covered ones with `none`. Cost if wrong: the file is a few lines longer than it could be.
- Kept the sentence that a submit button takes the main look from submitting and others take `kind="main"`, shortened; rejected: removing it as state of the code. Cost: a few lines.
- Kept the drop line and the pressed main button as cases of a line at a text, since D-279's examples do not name them.
- Kept all sizes that no decision binds and no test asserts.

## Reaches beyond the dispatch

- `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md` read whole, for the passages the plan names.
- D-515 and D-502 (binding text read by search), D-381 (search for a place of the focus sentences; none used).
- Other rules of the styleguide as places: States of shared controls, Visible focus, Every value with its source, Two layouts, Nothing scrolls to the side, Everything is done by touch, Menu bar, A block over the screen, The screen Siedziba.
- Tests under `tests/view/` and comments under `src/browser/`, as places and pointers.

## Working copies

`.runs/executor-7/` held the script that appended the list and the test log; both and the directory were removed.

## Other places that state what changed

Searched the names of the six rules and „line at a text”, „typed by the player” with `git grep` over `src`, `tests`, `scripts`, `foundations`, `.claude`, `.agents`, `guidelines` (single-line search; a name broken across two lines could be missed, and a second search by „styleguide” over `src` and `tests` showed the broken „Focus does not fall” comments). Found comments that cite the rules by name; the sentences they rest on stay, so none was changed. In the styleguide, the screen rules that point at these rules (Siedziba, Postać, Mapy) point at sentences that stay. `scripts`, `.claude` and `.agents` hold no hit. No code taken over.

## Unread material

Of D-27, D-39, D-40, D-44, D-47, D-274 to D-277, D-279, D-287, D-288, D-304, D-311, D-329, D-330, D-331, D-396, D-416, D-447, D-499, D-500, D-501, D-510 and D-513 I read the binding sentences (the text before *Scope*), not their fields, *Rationale* and *Rejected*. D-130, D-149, D-243, D-246, D-265, D-280 and D-281 read whole. `removed-sentences.md` read by search and its first and last lines, as the handoff allows.

## Searches not found or unclear

none
