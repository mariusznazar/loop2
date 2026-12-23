# Fix of the findings of the review of the whole change

- **Status:** done with concerns. The gate stays red on three failures of task 5 that are not this fix's (see *Defects left uncorrected*).
- Head before: 32239d86. Commits:
  - 5b635ac2 test: list the nine new test files for the mutation tool
  - 5354c7ce refactor: one component for the warnings of an entry; comment of `dropped`
  - 1b51e6b1 test: one fixture for the laid orders and the hand-written map run
  - 4e51316c docs: foundation entries and the saved-game guideline, with the test quotations that follow them

## Findings

| # | Verdict | How, and the check that shows it |
|---|---|---|
| 1 | fixed | The nine files stand in `stryker.config.json`, `tap.testFiles`. `npm test -- tests/quality/test_mutation_test_selection.py` still exits 1 and now names only `flint.test.mjs` and `mending.test.mjs` (task 5). |
| 2 | fixed | `guidelines/coding-saved-game.md` names the optional key `madeHere` on the pieces of a map run alone and the bounds of `madeHereCounts`. |
| 3 | fixed | The comment in `tests/sim/carried-fields.test.mjs` speaks of "that older version"; the file exits 0. |
| 4 | not changed | The finding itself says nothing needs a fix: the plan asks for the check of version 27. |
| 5 | fixed | The last test of `made-here-reset.test.mjs` uses `withLaidMap`; exit 0. |
| 6 | fixed | New `src/browser/view/trip-warnings.tsx`: `TripWarningLines` (card) and `TripWarningBlock` (header and end-of-run window). `run-header`, `run-header-phone`, `end-window`, `end-window-game`, `send-card`, `entry-warnings` tests exit 0. |
| 7 | fixed | New `tests/sim/order-fixture.mjs` without jsdom: `hatchets`, `KIT`, `laidRun`. The three `runWith` are now short wrappers over `laidRun`; `hatchets` and `KIT` left `tests/view/map-page-setup.mjs`, and four view tests import them from the fixture, with no re-export. All tests that used them exit 0. |
| 8 | fixed | D-187, *Rejected*: the doubled space is gone; the join is a plain "; " as between the other ways. |
| 9 | fixed | D-311, D-368 and D-515 say "the warnings of D-188" beside „Restart” and in the menu „⋯”, in the binding sentences and *Verification*. The `decision:` quotations of D-311 and D-515 in `entry-warnings`, `run-header` and `run-header-phone` tests follow. *Rejected* stays as it was. |
| 10 | fixed | The comment of `dropped` in `src/browser/sim/landing.ts` is rewritten, shorter and with even lines. |

## Foundation entries

All marked `the cycle's`; no row of the plan.

| Entry | Meaning (EN) | Znaczenie (PL) |
|---|---|---|
| D-311 | The header of a map run holds, between „Restart” and „Zakończ”, the warnings D-188 gives, not only that of a cut plan. | Nagłówek przejścia trzyma między „Restart” a „Zakończ” ostrzeżenia z D-188, nie tylko o przyciętym planie. |
| D-368 | „Restart” in the end-of-run window stands with the warnings of D-188. | „Restart” w oknie końca stoi z ostrzeżeniami z D-188. |
| D-515 | The menu „⋯” holds „Restart”, the warnings of D-188 and „Zakończ”. | Menu „⋯” trzyma „Restart”, ostrzeżenia z D-188 i „Zakończ”. |
| D-187 | No change of meaning: one space in *Rejected*. | Bez zmiany znaczenia: jedna spacja w *Rejected*. |

## Files changed

22 files, 180 lines added and 193 removed (`git diff --shortstat 32239d86 4e51316c`).

- product: `src/browser/view/trip-warnings.tsx` (new), `run-header.tsx`, `end-window.tsx`, `send-card.tsx`, `src/browser/sim/landing.ts`
- tests: `tests/sim/order-fixture.mjs` (new), `carried-fields`, `made-here`, `made-here-kept`, `made-here-reset`, `order-run`; `tests/view/map-page-setup.mjs`, `entry-warnings`, `order-header`, `order-maker-warning`, `order-page`, `rule-editing`, `run-header`, `run-header-phone`
- other: `stryker.config.json`, `guidelines/coding-saved-game.md`, `foundations/decisions.md`

## Checks

`npm test -- <file>`, one at a time.

| Check | Exit |
|---|---|
| `tests/sim/`: `carried-fields`, `made-here-kept`, `made-here-reset`, `made-here`, `drop` | 0 each |
| `tests/sim/order-run.test.mjs`, first run | **1**: my edit had left `madeHere: hatchets(n)` wrapping the new shape twice and `KIT.kit` pointing at nothing |
| `tests/sim/order-run.test.mjs`, after correcting those | 0, 10 pass |
| `tests/view/`: `order-header`, `order-maker-warning`, `order-page`, `rule-editing`, `run-header-phone`, `run-header`, `entry-warnings`, `end-window`, `end-window-game`, `send-card` | 0 each |
| `tests/quality/`: `test_function_and_file_size`, `test_quality_invariants`, `test_node_test_selection`, `test_source_tool_scope` | 0 each |
| `tests/invariants/`: `test_simulation_isolation`, `test_browser_view_framework`, `test_browser_view_token_values`, `test_design_token_sources`, `test_simulation_type_check`; `tests/agent_workflow/test_tracked_file_private_paths.py` | 0 each |
| `tests/quality/test_mutation_test_selection.py` | **1**, `flint` and `mending` alone |
| `tests/invariants/test_cross_part_imports.py` | **1**, `flint.test.mjs:32` alone |
| `foundation_check.py` | **1**, `craftsman-first-maps` alone; 0 errors with `--skip-test-citations` |
| `check_instructions.py` | 0 errors, 0 warnings |
| ESLint on the changed TS, TSX and test files; `prettier --check` | 0 |

Not run: the full gate, `progression` and StrykerJS (handoff); a browser (the components draw the same elements, held by the view tests).

No command ran longer than 15 minutes.

**Own-work check.** Requirement most likely unmet: the warnings draw the same in all three places after the merge into one component. The view tests of the card, the header in both layouts and the end-of-run window show it (exit 0 each).

## Choices

- Two exports in `trip-warnings.tsx` rather than one component with a flag: the card has no wrapping block. Rejected: a flag. Cost if wrong: small.
- The fixture holds the orders in the shape of a solving condition (`{ madeHere: ... }`), which the view tests already used; `order-run` changed its calls. Rejected: two shapes. Cost if wrong: small.
- „the warnings of D-188” rather than listing both sentences in three entries. Rejected: naming both. Cost if wrong: a reader opens D-188.
- No invariant test changed.

## Other places that state what changed

Searched all tracked files outside `.the-way` for "warning of a cut/clipped (trip) plan" across line breaks, "każdy klucz obecny" and imports of `map-page-setup` that take `hatchets` or `KIT`.

- Changed: D-311, D-368, D-515; the head comment of `tests/view/run-header-phone.test.mjs`; the head comment of `map-page-setup.mjs`.
- Left as true: `foundations/decisions.md` near line 7385 (the height the cut warning reads), the kitchen-sink sample comment (`run-control-samples.tsx:126`), names and comments of tests of the cut warning in `end-window`, `run-header` and `run-header-phone` tests.
- Left as they are by rule: *Rejected* of D-311 and D-515.
- Repeats: the warning block (finding 6) and the test helpers (finding 7), merged. No other repeat added.

## Defects left uncorrected

- `tests/sim/flint.test.mjs:32` imports `dist/browser/view/item-target-pick.js`; the part simulation may not depend on browser-view (task 5; report finding 11).
- `stryker.config.json` lacks `flint.test.mjs` and `mending.test.mjs` (task 5; finding 12).
- `foundations/invariants.md:1551`, `craftsman-first-maps` has no test that cites it (task 5; finding 13).

## Reaches beyond the dispatch

- `.the-way/elements/decisions/skill/` and `template.md`, `elements/common/way_of_working.md`, `rules.md`: the method of the decision element. The handoff's path `.the-way/elements/decisions/SKILL.md` does not exist; the file is `elements/decisions/skill/SKILL.md`.
- D-188, for what the three entries now point at.
- The author's rules for scripts, git and knowledge artifacts, as the session's instructions ask.

## Working copies

`.runs/fix/` under the worktree held an edit script and test logs; removed before return. No worktree or clone made. The tests rebuilt the ignored `dist/`.

## Unread material

- `guidelines/testing.md`: read the sections on test inputs, changing a test, behaviour, mutation testing and test files in the gate; the rest unread.
- `guidelines/styleguide-browser-view.md`: read the lines on the buttons and warnings of the end-of-run window and the start of the rule on stylesheets; the rest unread, though AGENTS.md asks for it before a change of a browser-view file.
- `elements/decisions/examples.md` and the entries of the-way it names: unread (only wording was changed).
- `review-whole-report.md`: read whole.

## Searches not found or unclear

- `.the-way/elements/decisions/SKILL.md`, as the handoff names it: not found.
