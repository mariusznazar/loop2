# Executor report — slice 12 (the trees of Wiedza in a module of their own)

**Status:** done with concerns (the foundation check fails with 7 errors, the same 7 as on the base commit; see Checks)

**Commit:** `eaa83785` on `task/wiedza` (`refactor: :recycle: move the trees of the screen Wiedza into a module of their own`), on base `066b8e03`. Four files, by path; working tree clean afterwards.

## Files changed

| File | Change |
|---|---|
| `src\browser\view\knowledge-trees.tsx` | new, 129 lines: exports `KnownTrees({ understanding, open, onToggle })` and its props type; `Tree` and `Branch` move here unchanged |
| `src\browser\view\knowledge-screen.tsx` | `Tree` and `Branch` removed; the screen keeps `open` and `toggle` in its state and draws `<KnownTrees understanding open onToggle />` where the list stood; imports adjusted; header comment: tree classes now listed in the new module (107 lines changed in git's stat, mostly removed) |
| `tests\view\knowledge-trees.test.mjs` | new, 308 lines: the five tree cases (base lines 293–541) moved byte-identical, with their `// Catches` comments; imports `page-document.mjs` first; helpers it uses copied in |
| `tests\view\knowledge-screen.test.mjs` | the five cases and the helpers `rowNamed` and `branchesOf` removed; header comment updated to point at the new file (273 lines changed in git's stat, mostly removed) |

Count checks: the five moved case bodies diff as identical to base lines 293–541. `decision:` lines: 23 on base, 9 in the new file, 14 in the screen file. Tests: 12 on base, 7 in the screen file, 5 in the new file.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Trees test file | `npm test -- tests/view/knowledge-trees.test.mjs` | 0 | 5 pass, 0 fail |
| Screen test file | `npm test -- tests/view/knowledge-screen.test.mjs` | 0 | 7 pass, 0 fail (base: 12 of 12 for the same file before the move) |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 1 | 7 errors; **the same 7 errors on base `066b8e03`** (run in a temporary worktree of base): `tests/view/knowledge-screen.test.mjs` at lines 153, 176, 177, 268 (base 166, 189, 190, 281), `tests/view/knowledge-lines.test.mjs:56` and `:98` (both D-416 quotations), `tests/view/item-details.test.mjs:210` (D-535). None is in `knowledge-trees.test.mjs`. Not this slice's. |
| Typecheck | `npm run typecheck` | 0 | ran twice (before and after the prettier write) |
| Formatting | `npx prettier --check` on the four files | 0 | one `--write` on `knowledge-trees.tsx` before the commit (formatting only: one parameter line joined) |
| Lint | `npx eslint` on the four files | 0 | clean |

Not run: the full gate `npm test` with no file argument (held back, as the handoff says). No check ran longer than 15 minutes.

## Own-work check

- Requirement: the screen draws as before, nothing a player sees changes, the moved cases are unchanged but for imports, each keeps its `decision:` lines, and the screen keeps the open trees in its own state.
- Check: the diff of the moved case bodies against base; decision-line count; the two focused test files; the typecheck. All as in the table above.
- Mutation in my head, not run: dropping `open.includes(tree.id)` or the toggle wiring in `KnownTrees` would fail the open/fold assertions in the case at base line 359 (now in the trees file).
- Walkthrough: **none needed**. The change alters no behaviour a user sees, so `walkthrough.md` and `ui_check.md` were not read.

## Choices I made

1. `KnownTrees` calls `knownTrees(understanding)` itself, as the plan says it takes the Understanding. The screen still calls it for the count and to decide whether the right area stands. Cost: one pure list is built twice per draw. Rejected: passing a `trees` prop, which the plan's list of inputs does not have.
2. `Tree` and `Branch` are not exported; neither module re-exports what the other defines.
3. Comments in the moved and changed code stay in Polish, as the source files had them. This follows the repository's convention, since the repo's files are written in Polish, not the English the global note asks for.
4. Test-first was not applied: this is a pure move with no new behaviour. The moved cases already passed on base (5 of 5 of their share of the 12) and pass unchanged after the move.
5. The screen test header now names `tests/view/knowledge-trees.test.mjs`; the trees test header is new.

## Other places that state what changed

Searched the tracked files for `knowledge-screen.tsx`, `knowledge-screen.test`, `KnownTrees` and `knowledge-trees`:

- `guidelines/styleguide-browser-view.md:1663`: the section "The screen Wiedza" says `Plik: src/browser/view/knowledge-screen.tsx z src/browser/knowledge-screen.css — obszary, grupy rzeczy, drzewa, linia stopni.` It now also needs `knowledge-trees.tsx` for the trees. **Named, not changed (outside my Change).**
- `guidelines/coding-browser-module.md:54`: the "Files of this kind" table has a row for `knowledge-screen.tsx` (copy). The new module has no row; the guideline's own rule says a file added after the table's audit has no row. **Named, not changed.**
- `src/browser/knowledge-screen.css`: the class names are unchanged; no change needed.
- `foundations/part_map.md`: `src/browser/view/**` and `tests/view/**` already claim both new files; no change needed.
- Repeat code (taken over by the move, so the rule on repeats applies): `stateKnowing`, `mount`, `all`, `texts` and `rowsOf` are now in both test files; `rowsOf` also still serves a case that stays in the screen file, which is why it stayed there. **Named, not merged.** A merge would need a shared test support file, which is outside this slice's Change list. Recommendation: leave the copies (they are 1–8 lines each, and the repo's test helpers are file-local, e.g. `styled`), or extract them in a later slice that names the file.

## Working copies

- `.runs/executor-12/` (my scratch: a copy of the base test file, logs, and a temporary base worktree at `.runs/executor-12/base-wt`): removed. `git worktree list` shows no entry for it, and the directory is gone.

## Unread material

- `.the-way/task-cycle/change/walkthrough.md` and `.the-way/task-cycle/change/ui_check.md`: not read; the change alters no screen-visible behaviour, so their conditions do not apply.
- `foundations/decisions.md`: the entries D-416, D-500 and D-535 were not read; the decision lines in the moved and kept tests were not edited, and their quotations were checked only by the foundation check.
- `.runs/task-cycles/wiedza/task.md`: no passage was named by the slice's *Read*, so not read.
- Read whole: `.the-way/product-guidelines/reading.md`, `.the-way/task-cycle/change/SKILL.md`, `.the-way/task-cycle/change/slice.md`, `guidelines/styleguide-browser-view.md` (1747 lines, in four reads), `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `tests/view/knowledge-screen.test.mjs`, `src/browser/view/knowledge-screen.tsx`.

## Searches not found or unclear

- Why the seven foundation-check quotations of D-416 and D-535 do not match their entries: not investigated (D-416 and D-535 not read, and not this slice's).
- `grep` for a reference to `knowledge-trees` outside the slice: none found before the change, as expected.

## Questions

None blocking. For the cycle: whether to merge the repeated test helpers (see Other places) and whether to update the styleguide's "The screen Wiedza" file line to name `knowledge-trees.tsx`.
