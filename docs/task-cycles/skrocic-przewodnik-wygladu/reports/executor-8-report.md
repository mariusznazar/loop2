# Report — executor of slice 8

## Status

done with concerns (the two choices under "Choices made" that a reviewer may see otherwise).

## Files changed and commits

- `guidelines/styleguide-browser-view.md`: 34 lines added, 96 removed.
- Commit `8727d11273071fdd3216c31c5358c8248bdd34d6` on `task/skrocic-przewodnik-wygladu`, not pushed.
- Outside git: section "## Slice 8" appended to `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md`.

## Length, Unicode characters

| | before (7d3eb1d9) | after |
|---|---|---|
| whole file | 142516 | 135386 |
| general rules | 92891 | 85761 |

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors", before the commit and again after it.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn, 157 info.
- `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`: in the background, 19.4 GB free before it, exit 0, 2 tests, OK.
- `git diff -U0` of the file: read; no `### ` line removed or changed (count 0); all hunks lie in the five rules of the slice.
- Not run: the rest of `npm test` and the full gate (the handoff allows no full gate here). No CI result exists for this commit.
- No command took over 15 minutes.

## Own-work check

The requirement most likely unmet: a removed sentence left with no entry in the list, or with a place that covers fewer cases. Checked: a script compared each sentence of the five sections at the base with the new file and the list's section; 12 differed only in part, and each was read and is answered by a shorter sentence or by an entry of its fragment. Another script found each test case the new entries name among the names in `tests/view/` (none missing; it was run before one added name, `world-goods.test.mjs` „the backpack stands under „Plecak 3/15” …”, which the same list of names includes). Sentences of the list's earlier entries that name these rules as their place (amber frame of the menu, sheet that does not dim, look of section and group headings, current item of the bar) are still in the file.

## Walk

The change alters none: it is text of a guideline, with no file of the game changed.

## Reaches

None beyond the dispatch. Comments in `src/browser/` and in one test were read to find sentences that something points at; nothing in them was changed.

## Working copies

`.runs/executor-8/` (three scripts, a test log, a list of compared sentences): removed.

## Other places that state what changed

Searched the names of the five rules in `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/`, `.agents/skills/`, `guidelines/coding.md`, `guidelines/testing.md`, and `src/browser/kitchen-sink/` for references to the styleguide on these subjects. The comments that cite these rules (in `styles.css`, `character-screen.css`, `programs-screen.css`, `credits.css`, `over-screen.css`, `screen-registry.ts` and others) cite sentences that stay. `tests/view/run-screen-phone-look.test.mjs:387` cites the rule on cards, whose sentence on the shared class stays. Found none that states a removed sentence as the styleguide's.

## Unread material

None of the *Read* list. D-514, seen while looking for the place of the waiting of „Wyloguj” and „Wyślij ponownie”, was not read and is named nowhere; D-97 and the two cases of `menu-bar.test.mjs` stand as the place.

## Searches not found or unclear

None that decided a removal.

## Choices made

1. The rule „A picture of a character and the dot before its line name no one” now has no text under its four fields, and *Good* and *Bad* read `none`: both requirements stand in assertions of four test cases, on the card and the header card, and the reason went with them. Rejected: keeping the sentence so the rule has a body. Cost if wrong: the rule says its requirement only in its English heading; the sentence, quoted in the list, goes back.
2. The sentence that lists which headings are section headings went, its place five test files (region strips, map catalog, map page, end window, trip plan). Rejected: keeping it as the general definition. Cost if wrong: an author of a new section gets the look of a section heading from the rule but no list of examples; a new screen is guarded by no one of those tests, as it was not by the list.
3. In the five rules, the sentences that code comments cite as their source stayed, also where a test covers them.
4. Sentences "Przegląd zmiany …" stayed: no other place was found for them, as in the earlier slices.

## Problems observed

None.
