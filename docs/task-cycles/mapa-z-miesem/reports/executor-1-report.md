# Executor 1 — Slice 1: one word for all those fed

**Status:** done with concerns

## Concerns

1. `tests/view/icons.test.mjs` fails in **two** cases, not in the one the *Goal* announces. Both fail only for the missing `assets/icons/lynx.svg`: "each icon the data and the interface name exists as a file" (the list differs by `lynx` alone) and "one picture has one meaning" (ENOENT on `lynx.svg`, it reads every named picture). Slice 2 should repair both.
2. Order of work: the *Goal* asks for `fed-program-kept.test.mjs` before any other line changes. I ran the script that rewrites the `decision:` comment lines first, then wrote the test. Product code was untouched at that moment, so its expected values are those of the base; it was green before the product change and after it. It is committed first.
3. No screenshot and no look at the rule panel: the *Goal* leaves the words of the rule panel to the walk of Slice 17. The longer labels („Sytość podopiecznych”, „Idź — podopieczni”) should be checked there for wrapping.

## Commits and files

- 7ad03a3a2 `test: pin that a saved program feeds the wanderers as before`
- ef8eb4f6b `test: quote the decisions on those fed as they stand` (41 comment lines in 22 files)
- 4c1995800 `feat(sim): name those fed podopieczni and give each group its words`

Added/removed lines, base 2b1479352 to 4c1995800: `src/browser/sim/data/actions.ts` 4/4, `data/conditions.ts` 2/2, `data/fed-people.ts` 36/7, `fed.ts` 5/5, `types.ts` 1/1, `tests/sim/fed-program-kept.test.mjs` 57/0, `tests/sim/fed-condition.test.mjs` 22/19 (Prettier rewrapped), `tests/view/icons.test.mjs` 5/2; the other changed test files 1-10 lines each (`git diff --numstat 2b1479352..4c1995800`).

## Checks

Free memory 11 GB at each build or test batch.

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (base) | 1 | 41 quotation errors |
| the same, after the requote and at the end | 0 | 0 errors |
| `npm test -- tests/sim/fed-program-kept.test.mjs` (before the product change) | 0 | 4 pass |
| `npm test -- tests/sim/fed-condition.test.mjs` (written first) | 1 | 1 fail: the reasons |
| `npm test -- tests/sim/feed.test.mjs` (written first) | 1 | 1 fail: the reason |
| `npm test -- tests/sim/{fed-program-kept,fed-condition,feed,function-fed,data}.test.mjs`, one at a time, after | 0 each | 4, 5, 19, 3, 94 pass |
| `npm test -- tests/view/{action-suggestion,rule-picks,rule-pick-view,program-editor,fed-end-window}.test.mjs` | 0 each | 15, 19, 17, 61, 4 pass |
| `npm test -- tests/view/icons.test.mjs` | 1 | 45 pass, 2 fail (concern 1) |
| the other 16 changed test files, `node --test --test-concurrency=2` through `heavy.py` | 0 | 277 pass |
| `npx prettier --check` on changed files | first run warned on `fed-condition.test.mjs`, fixed with `--write` | |
| `npx eslint` on changed files | no output | |

`npm ci` ran through the shared queue (the worktree had no `node_modules`); exit 0. Not run: the full set, `tests/quality`, browser tests, balance tests (none changed). No check ran longer than 15 minutes. No long measurement left to the orchestrator.

The test files that get new words (`data`, `fed-condition`, `feed-skill`, `feed`, `function-fed`, `action-suggestion`, `fed-end-window`, `program-editor`, `rule-pick-view`, `rule-picks`) were changed by one replacement of the four old phrases over `tests/`; words of „Las — rozstaje” itself stay.

## Own-work check

- Requirement most likely unmet: the group table gives the right Polish forms and the view's `FED_GROUP` is the wanderers row. Probe on the built game: `countedName` over `FED_GROUPS.lynxes.counted` for 1, 2, 5 gave „ryś”, „rysie”, „rysiów”; `FED_GROUP === FED_GROUPS.wanderers` gave `true`.
- Saved programs unchanged: no identifier changed; `fed-program-kept` holds outcome, minute and both satieties for seeds 1-4 (3164/2350/2644/1841, solved), the same on base and after.

## Walk

The slice alters words the user sees (action label, status and description, condition label and description, „Nakarm” description, two refusal reasons). All are To do, 5, whose look the *Goal* leaves to Slice 17; the acceptance criterion on saved programs is held by the new test and the existing saved-game code, with no identifier changed. So no case was run in a browser.

| Case | By what | Verdict |
|---|---|---|
| side observation | — | none |

What I did not check: every screen, in any browser (left to Slice 17).

## Choices

- The two reasons left the group row for a constant `FED_REASONS` in `fed-people.ts`, since they are the same on every map. Rejected: repeating them in both rows. Cost if wrong: one move.
- Row fields of the group type `FedGroupDef`: `wellFed` („najedzeni”/„najedzone”) and `wellFedOf` (genitive). Nothing reads them yet; Slice 8 will. Cost if wrong: a rename.
- `fed-program-kept` plays with `newMapRun` and `stepMinute` and builds the cook itself (2 lanterns, 10 sticks), rather than importing `balance/engine.mjs` into `tests/sim`. Its minutes agree with the engine's `runOnce` for seeds 1-4.
- It is a pin of today's outcome, as the *Goal* asks: a later deliberate change of the map's or the cook's numbers will move its values.

## Reaches beyond the dispatch

`balance/engine.mjs` (lines 40-460, how a reference program is played), `tests/sim/fed-map.test.mjs` (the start), `tests/sim/carcass-runs.test.mjs` (the head), `package.json` and `scripts/test.py` (how tests run), `src/browser/view/counted-name.ts`, `src/browser/drawings/drawings-list.ts` (who reads `FED_GROUP`), `src/browser/AGENTS.md`, `.the-way/task-cycle/change/{slice,walkthrough,ui_check}.md`.

## Working copies

`.runs/executor-1/` (probe and replacement scripts, logs) and `.runs/fc-base.txt` in the worktree, both removed. The replacement script is kept as `reports/executor-1-requote.py`; its input was the output of the foundation check on the base.

## Other places that state what changed

Searched with `rg -U` over tracked files without `.the-way` for „Idź — wędrowcy”, „Sytość wędrowców”, „tu wędrowców”, „przy wędrowcach”, „do wędrowców”, and `foundations/` for the same.

Named only, outside my *Change*:

- `.claude/skills/loop2-balance/SKILL.md:309` and `.agents/skills/loop2-balance/SKILL.md:309` — „Sytość wędrowców”.
- `.claude/skills/loop2-scene-art/SKILL.md:302` and `.agents/skills/loop2-scene-art/SKILL.md:302` — „Idź — wędrowcy”.
- `guidelines/styleguide-browser-view.md:1342` — „Idź — wędrowcy”.

In `foundations/` the old words stand only in *Rationale* and *Rejected*. The words of „Las — rozstaje” itself in `src/browser/view/` (`rule-editing.tsx:74`, and comments in `catalog-lines.ts`, `map-lines.ts`, `status-row.ts`, `tile-list.ts`) and `map-rows-cook.ts:33` stay: they name the wanderers. The view reads `FED_GROUP` until Slice 8.

Code taken over: none.

## Unread material

- `tests/sim/reference-programs.mjs`: lines 1-80 and 2445 to about 2510.
- `tests/view/icons.test.mjs`: about lines 215-270 and the parts the searches showed.
- `foundations/decisions.md`: of the plan's *Foundation entries* rows, D-380, D-1023, D-144, D-1091, D-133, D-136, D-466, D-302, D-327, D-1094, D-19, D-1027, D-1028, D-1330, D-1331, D-1006, D-368, D-450 and those of the current ranges were read whole, most of them after the code was written. The glossary entry "those fed" was read whole.

## Searches not found or unclear

none
