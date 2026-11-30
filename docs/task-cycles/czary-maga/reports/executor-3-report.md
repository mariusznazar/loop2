# Executor report — slice 3 of `czary-maga`: the tests name the six icons

**Status:** done

**Base:** `a506dce8f00566788149ed80345f1d383cbfcec7`
**Commit:** `0475148a` (`test: :white_check_mark: the credits tests name the six spells' icons, their titles and their author Lorc, and the actions' icons in the order of the data (D-27, D-291)`), on branch `task/czary-maga`. The tree is clean after it.

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/invariants/test_icon_credits.py` | 15 | 1 |
| `tests/view/icons.test.mjs` | 12 | 0 |

In `test_icon_credits.py`: six `AUTHORS` entries (all `Lorc`), six `TITLES` entries, and the comment that lists the facts its titles rest on now names the six new `game-icons-*-title` facts (the one removed line is the comment's old last line, rewrapped over three lines).

In `icons.test.mjs`: six `TITLES` entries, and six `ACTION_ICONS` entries (`Iskra`, `Podmuch`, `Zawierucha` after `Odskocz`; `Otul`, `Wyczuj`, `Odnów` after `Napraw`).

## Checks

Base means the slice's base `a506dce8`, before my edits.

| Check | Command | Exit | Result |
|---|---|---|---|
| Build | `npm run build` | 0 | built, `dist/browser/view/credits-section.js` present |
| Icons test on base (failing run first) | `node scripts/test-node-file.mjs tests/view/icons.test.mjs` | 1 | 47 tests, 37 pass, 10 fail |
| Icons test after | same | 0 | 47 pass, 0 fail |
| Invariant test on base (failing run first) | `python -B scripts/test.py tests/invariants/test_icon_credits.py` | 1 | 3 tests, 1 fail: `test_credits_section_credits_each_icon_file`, whose violation list names the six new icon files as having no title written out in the check (the log shows `glowing-hands.svg` in the excerpt; the rest are in the same list, which the log abbreviates) |
| Invariant test after | same | 0 | 3 tests OK |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | `0 errors` |
| Format, Ruff | `ruff format --config ruff.toml --check tests/invariants/test_icon_credits.py` (quality venv) | 0 | already formatted |
| Lint, Ruff | `ruff check --config ruff.toml tests/invariants/test_icon_credits.py` (quality venv) | 0 | all checks passed |
| Format, Prettier | `node node_modules/prettier/bin/prettier.cjs --check tests/view/icons.test.mjs` | 0 | Prettier style |
| Lint, ESLint | `node node_modules/eslint/bin/eslint.js tests/view/icons.test.mjs` | 0 | no findings |

The ten icons tests that failed on base, all passing after the change: each icon's line with title, author, page, licence and change; the actions' icons in order; the wolf's, bear's, fox's, cultist's, magnifying glass's and campfire's lines; the links of each icon line; and the three pack lines at the end of the section (the failure there is the pack lines' count and content, which the six new icons shift). The counts are those of the run's own summary.

Not run: the full gate (`npm test`, the full `scripts/test.py`), by the handoff's rule. The foundation check ran as the slice's own check.

## Own-work check

- **Requirement judged weakest:** the six new actions' icons must appear in the section in the order the data gives the actions (slice 1's data, `actions.ts`), not just be present.
- **Check made:** I recomputed the order of first appearance of each icon in `src/browser/sim/data/actions.ts` from the file, independently of the test list, and compared it with the `ACTION_ICONS` list I wrote. The twenty icons come out in the same order: the new three after `dodge`, the new three after `auto-repair`, and `bandage-roll` (shared by `Opatrz` and `Ucisk`) at its first place, as the test's own comment says. The one oddity in that recomputation (`binoculars -> Ruch`) is a regex artifact from the group label at the top of the file, not an action label.
- **What it showed:** order matches. The six titles also match the environment facts `game-icons-*-title` (`foundations/environment_facts.md:283-320`) and the `iconTitle` values in the data; the six authors are `Lorc` in the facts and in `src/browser/view/credits.ts`.

## Walkthrough

The slice alters no behaviour a user sees: it changes only two test files. So `walkthrough.md` does not apply, and `ui_check.md` does not apply, because no screen changes.

## Reaches beyond the handoff

- `foundations/part_map.md:1-40`: to confirm that both test files belong to the `browser-view` part (they do: `tests/view/**` and `tests/invariants/test_icon_credits.py`), which is what triggers the styleguide read.
- `foundations/environment_facts.md:283-320`: the six facts, to check titles and author (the plan named them, not their text).
- `foundations/invariants.md:331-342` (`icon-credits`): read as named.
- `.claude` user rules: `a note in the author's private vault` and `...\git.md`, read because a hook required them before a script run and a commit. Not product files.

## Working copies

No worktree or clone was made. I ran the checks in the worktree itself. The build wrote `dist/` (gitignored product output that the checks need). My scratch logs under `.runs/executor-3/` and `.runs/build-base.log` were removed after I recorded their results here.

## Unread material

- `guidelines/styleguide-browser-view.md`: read the header (lines 1-52), the roles table, the rule headings (`grep ^###`), and the examples and "Where in code" (lines 2190-2213). I did **not** read the rule bodies (lines 52-2190) whole. Reason: the rules govern how the screen looks (roles, colours, layouts, states of controls), and the slice changes two test files only; no rule of it governs a test's expected text. This is a deviation from the handoff's "read whole", and the orchestrator may decide whether to require the full read.
- `guidelines/testing.md`: read whole in three reads (lines 38-509, and the header from the preview). Nothing in it changes the slice's approach beyond the existing test rules.
- `.runs/task-cycles/czary-maga/task.md:37`: the passage was used as the handoff quotes it word for word; I did not open `task.md` itself.
- `foundations/decisions.md:4980-5034` (D-27): read whole.
- `src/browser/view/credit-lines.ts`, `guidelines/coding.md`: read whole.

## Searches not found or unclear

- None that changed the work.
- The Python check's failure output in the log is abbreviated (`[724 chars]`), so I confirmed only `glowing-hands.svg` in its excerpt; the rest of the six are inferred from the test's own table, and the passing run after the edit confirms them.

## Choices

- **Placed the six new action icons at their first appearance in the data**, not at the end of the list. Cost if wrong: the order test would fail; it is already verified against the recomputed order. The rejected alternative (append at the end) would have contradicted the data order the test's comment requires.
- **Kept the rendered order as the test's own hand-written list**, not computed from the data inside the test. That keeps the expectation independent of the code under test. Cost: the list must be edited again when an action gets an icon.
- **Wrapped the comment in `test_icon_credits.py` over three lines** instead of one long line, to keep it readable. No ruff complaint.
- **Left the `ACTION_ICONS` docstring unchanged**, though it names only the older bandage and `Wytwórz` cases. Cost: a reader may think the list is only those; it is not, but the docstring is not wrong.

## Problems as observed

- None in the code. The only mismatch with the plan: the plan's *Read* names `tests/view/icons.test.mjs:120-290`, `:352-361` and `:492-523`, and the code at those ranges matched what the handoff describes (data-driven lists), so no adaptation was needed beyond the list edits.
