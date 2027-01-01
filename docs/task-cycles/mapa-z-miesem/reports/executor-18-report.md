# Report — executor of Slice 18

- **Status:** done
- **Commit:** 8526bcf07b3b32470098611524ad5d16ff9d0548 (slice base 2fc519fd40cd60285639e74f088813bd46ab9a0b)
- **Files:** `tests/view/program-editor.test.mjs` +3 -0. `["Gulasz", false, null]` in the case of a known resource the map run lacks (the list of „Zapas poniżej”), and `["Gulasz (1 gulasz)", false]` twice in the case of the pick of the target of „Zjedz”, „Zasil” and „Zapal” (with and without a picked item).

## Checks

- Before the edit: `npm test -- tests/view/program-editor.test.mjs`, the two announced cases failed, each only for the extra „Gulasz” entry (exit code not captured, the output was piped).
- After the edit: the same command, exit code 0, 61 tests, 61 pass, 0 fail.
- At least 10 GB of memory was free before each run. One test file per run.
- Foundation check not run: the slice's *Checks* do not name it and no `decision:` line or quoted sentence changed. No full suite (CI's run).

## Own-work check

Requirement: no assertion is weakened. Check: `git diff --numstat` of the commit shows 3 added and 0 removed lines; the expectations stay exact `deepEqual` lists, with „gulasz” at the place the data order gives it.

## Walk

The change alters no behaviour a user sees: it edits expected values of one test file only.

## Other

- **Reach beyond the dispatch:** `.the-way/task-cycle/change/slice.md` and the head of `walkthrough.md`, as the method names them; the author's git rules file, before the commit; a search of `src/browser/sim/data/item-rows-dishes.ts` for the ids of the dishes; the plan's slice headings and goals, printed by a search for its headings.
- **Working copies:** none made.
- **Other places that state what changed:** none; the change alters nothing a file states, it brings a test's expectations to the data.
- **Unread material:** `guidelines/styleguide-browser-view.md` read in part, lines 1-420 (roles and the first rules); the rest not read, the change touches no look of a screen. The test file was read by search and ranges, as the *Goal* says. `guidelines/coding.md`, `guidelines/testing.md` and `src/browser/AGENTS.md` were read whole.
- **Searches not found or unclear:** none.
- **Choices:** none.
