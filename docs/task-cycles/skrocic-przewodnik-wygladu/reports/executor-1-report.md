# Report — executor of slice 1

**Status:** done

## Commit and files

`2a55bdc37c2caf212fc9d3426bd0bb0d6af3829e` (base 8967570412cd331eca5628c0cc1bf1a79f9480fa). Lines added/removed:

- `.prettierignore` 1/0 (new, the single entry `guidelines/`)
- `foundations/part_map.md` 1/0 (`.prettierignore` in the *Files* of `build-tools`, after `prettier.config.mjs`)
- `tests/quality/test_guideline_tables.py` 114/0 (new)
- `guidelines/`: coding-balance-instrument.md 24/24, coding-browser-module.md 125/125, coding-node-script.md 16/16, coding-python-script.md 5/5, coding-saved-game.md 12/12, coding-simulation-module.md 68/68, coding.md 16/16, styleguide-browser-view.md 73/73, testing.md 103/103

The nine files were changed as one unit by a throwaway script over `guidelines/*.md`, not committed.

## Checks

| Command | Exit |
|---|---|
| `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`, test written first, on the padded files | 1 (the repository case failed, listing the padded rows; the control case passed) |
| the same, after the change | 0 (2 tests) |
| `... -- npm test -- tests/quality/test_source_tool_scope.py` | 0 (4 tests) |
| `... -- npm test -- tests/quality/test_quality_invariants.py` | 0 (8 tests) |
| comparison of every line of the 17 files with the base, runs of spaces and hyphens in table lines made one | 0 (17 files, 9 changed, 0 differences) |
| `node node_modules/prettier/bin/prettier.cjs --check guidelines/testing.md` | 0; `--file-info` on the same file gives `"ignored": true` |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`) | 0, 0 errors |

The three test runs went through the shared queue, one at a time, with 19.3 GB free. The full suite was not run (the cycle's run). No walk and no browser: nothing a user sees changes.

## Own-work check

Requirement most likely to be missed: "the content of no cell changes, no line moves, and the indentation before a table inside a list item stays". The plan's comparison collapses runs of spaces, so it would hide a change of inner spaces of a cell. A second script compared, for each changed line, the indentation and every cell with only its end spaces stripped: 442 changed lines, 16 separator lines, 21 indented lines (the two tables of colours), 0 faults. Line counts of all files are equal to the base.

## Part map entry (row 3)

- English: `build-tools` also holds `.prettierignore`, which keeps Prettier from formatting the guidelines.
- Polish: Do części `build-tools` należy też plik `.prettierignore`, który nie pozwala Prettierowi formatować wytycznych.

Mark: `row 3`. Only the list of *Files* changes; the binding sentence of the part stays.

## Choices

- An empty cell is written with one space (`| |`), and the test accepts only that. No table has an empty cell today. Rejected: two spaces (one on each side). Cost if wrong: one line of the test.
- A data cell with no space (`|a|`) is reported too, since the goal asks for one space. The `|---|---|` separator stays accepted. Rejected: reporting only extra spaces. Cost if wrong: one condition.
- A separator with colons (`:---`) fails, since the goal asks for `---` in every column. No table has one.
- The test reads `guidelines/*.md` from the disk, not from git, so a new file not yet added is read too.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `.the-way/task-cycle/skill/foundation_step.md`, `.the-way/elements/part-map/skill/SKILL.md`, `decide_entry.md`, `write.md`, and the section "Assigning files" of `template.md`: to write the part map entry by its skill. `elements/common/way_of_working.md` and the rest of `template.md` were not read; the change adds one file name that the task and plan settle.
- `.the-way/project-level/skill/SKILL.md`: opened by mistake, not used.
- `task.md` lines 25-129 read in one piece, more than the passages named.

## Working copies

Scripts and test logs stood in `.runs/executor-1/`; the directory was removed.

## Other places that state what changed

Searched `prettierignore`, `ignore-path`, `ignore file`, Prettier near Markdown, and `prettier.config.mjs` across tracked files. Found: D-32 (`foundations/decisions.md:544`, "with no ignore file of its own able to hide a file") and `PRETTIER_FLAGS` in `tests/quality/test_quality_invariants.py:28`; both stay true, since the gate reads `.gitignore` alone and Markdown is outside its scope. `.gitattributes`, `eslint.config.mjs` and `guidelines/coding.md` name `prettier.config.mjs` for other reasons; nothing changed there. No repeated code was taken over.

## Unread material

`foundations/part_map.md`, `decisions.md` and `invariants.md`: the named ranges only. `.runs/guidelines-lite/testing.md` and `coding.md`: whole. Nothing else named was left unread.

## Searches not found or unclear

none
