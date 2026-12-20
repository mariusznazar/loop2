# Executor report — slice 13 (the lines of the tabs of Wiedza and of what is new)

**Status:** done with concerns (the foundation check exits 1 on errors that stand on the base too; see Checks).

**Commit:** `6d8bac8c` on `task/wiedza` (base `eaa83785`), message `feat: :sparkles: give the tabs of Wiedza, what is new in them and the tab at an entering, as pure functions`. Worktree clean after the commit.

**Files changed:**
- `src/browser/view/knowledge-lines.ts`: +110 / −9 (the three list builders extracted from `knownGroups`, same output; new types `KnowledgeTabKind`, `KnownTile`, `KnownTreeRow`, `KnownTab`; new functions `knownTabs` and `entryTab`).
- `tests/view/knowledge-lines.test.mjs`: +158 (four new test cases, each with its `decision:` lines; helper `seen`).

## Order of work (test first)

1. Added type and stub exports (`knownTabs` returns `[]`, `entryTab` returns `"actions"`) so the new tests reach their assertions.
2. Wrote the four new test cases with their `decision:` lines.
3. Red run: `npm test -- tests/view/knowledge-lines.test.mjs`, exit 1. Four new cases failed on assertions (`[]` against four tabs; a campfire-and-berry newness list; a tree newness list; `"actions"` against `"trees"`). The seven existing cases passed.
4. Implemented; green run exit 0, 11 of 11 pass. Rerun after formatting: exit 0, 11 of 11.

## Checks

| Check | Command | Result |
|---|---|---|
| Focused tests, red | `npm test -- tests/view/knowledge-lines.test.mjs` (before implementation) | exit 1; 4 failed on assertions, 7 passed |
| Focused tests, green | same command (after implementation) | exit 0; 11 of 11 |
| Focused tests, after formatting | same command | exit 0; 11 of 11 |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | exit 1; 7 errors, all on quotations of D-416 and D-535 that stand outside the binding sentences; none on a line I added; see below |
| Typecheck | `npm run typecheck` | exit 0 |
| Formatting | `prettier --check` on the two files | exit 0 (my additions were reformatted with `prettier --write`; the two originals were clean at base) |
| Lint | `eslint` on the two files | exit 0 |

Foundation check errors (all present on the base as well):
- `tests/view/item-details.test.mjs:210` — quotation of D-535 not beginning a sentence (file not touched).
- `tests/view/knowledge-screen.test.mjs:153, 176, 177, 268` — quotations of D-416 outside its binding sentences (file not touched).
- `tests/view/knowledge-lines.test.mjs:68` and `:110` — quotations of D-416 that existed at base (lines 56 and 98 there); the line numbers moved by 12 because of the `seen` helper I added above them. The quoted text and D-416 are unchanged.

I did not run the foundation check on the base itself; the base-presence claim rests on the untouched files and on the unchanged quotations above.

Not run: the full gate `npm test` with no file argument (held back by the human's instruction); `check_instructions.py` (part of the full gate only).

## Own-work check (section 3)

- **Requirement:** a thing and a tree are new where its place in its list lies beyond the count held for that kind, whatever order the screen shows the trees in; tabs in the bar's order, a tab with nothing to show left out; the entry tab is the first in the bar with something new, else „Czynności”; nothing a player sees changes.
- **Most likely miss:** the newness test uses the data order for trees instead of the Understanding's order. The tree case in the tests fails under that mutation (Kopanie, Understanding index 0, is data index 2, so it would show as new against a count of 1, and the test expects it old). Also covered: `>` instead of `>=` at the count boundary (the `explore` case, index 1 against count 1, expects new), a campfire left out of the items' count, and the fall-back of the entry tab.
- **What it showed:** all cases pass on the implementation; the mutations above are caught by the expected cases. Nothing a player sees changes: the existing cases for `knownGroups` (which the screen still uses) pass unchanged.
- **Mutation tool:** not run (the testing guideline has no mutation tool for `browser-view`; the check above is by reasoning and the cases named).

## Walkthrough and ui_check

Neither was read or run: the slice's *Change* alters no screen and no behaviour a user sees (the slice says "Nothing a player sees changes"; the functions have no caller yet). The walk of `walkthrough.md` is therefore not triggered.

## Unread material

- `.runs/task-cycles/wiedza/task.md`: read in ranges only, lines 20–94 (To do items 2, 3, 6; Q1–Q8) and 180–200 (Decisions in play). The rest of the task was not read; the slice did not name it.
- `foundations/decisions.md`, D-416: its first paragraphs are read whole; its *Verification* and *Rejected* lines were printed with a 1500-character cut and are read in part.
- `foundations/invariants.md`, invariant `understanding-order`: not read (not named in the slice's *Read*).
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: not read (not triggered, see above).
- Guidelines named by *Read*, read whole: `guidelines/styleguide-browser-view.md` (in five parts), `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`; `src/browser/AGENTS.md` whole.
- Also read, not named: `src/browser/sim/knowledge-seen.ts` whole and `src/browser/sim/types.ts` lines 285–325 (the types `Understanding` and `KnowledgeSeen`), `.the-way/elements/decisions/template.md` lines 300–315 (the rule of the `decision:` line), `tests/quality/eslint-size-rules.mjs` only by grep (the size thresholds from D-425: 200 lines a function, 800 a file; both are met).

## Searches not found or unclear

- The handoff's numbering of the Foundation entries is unclear: the slice's text cites "Foundation entries, row 2" for newness and "row 11" for the entry tab, while the copied *Settlements to record* list gives row 2 as the entry tab. I took the content: newness is D-531 and the entry tab is D-534, and cited those in the `decision:` lines. The orchestrator should confirm the mapping.
- The slice names `tests/view/knowledge-lines.test.mjs` for the new cases; that file imports from `dist/`, so `npm test -- <file>` builds first; this worked.

## Other places that state what changed

- Search: the functions added are new exports; no count, name, list or path that another file states changed. The behaviour is stated by D-416, D-531 and D-534 in `foundations/decisions.md`, which this slice does not change.
- Result: none.

## Working copies

- `.runs/executor-13/` held only the logs of my runs; removed before this report.

## Questions

None. No choice was left open by the handoff; the one mapping point above is recorded under unclear searches.
