# Report — merge of `main` between slices

**Status:** done with concerns (the concerns are for the plan, not for the merge: see "What a later slice rests on" and "Plan gap").

## Commits

- `af77faf8b` — merge commit, parents `a8b3aeb3a` (branch) and `cf8c8a405` (`origin/main`). No rebase, nothing pushed.

## Conflicts and repairs

Textual conflicts, both sides held:

- `foundations/decisions.md`, D-720: „„Idź — podopieczni” and „Idź — obóz” are shown as „Idź — ognisko” is.”
- `tests/view/doing-movements.test.mjs`: the quote of that sentence.
- `tests/view/fed-end-window.test.mjs`: the test's title names „podopieczni” and „obóz”, the quote of D-368 is the branch's; `main`'s minutes (`walkToWanderers: 20`, `walkToCamp: 10`) stay.
- `tests/view/program-editor.test.mjs`, `tests/view/rule-pick-view.test.mjs`: „Idź — podopieczni”, then „Idź — obóz”.

Conflicts of meaning, repaired in the merge:

- `foundations/decisions.md`, the pick of an action: `main`'s new sentence now reads „„Idź — obóz” stands right after „Idź — podopieczni” in Ruch.”
- `src/browser/sim/fed.ts`: the merged code did not type-check. `main` let a journey, which has no `mapId`, into `feedRefusal` and `feedLanded`. `feedRefusal` now answers a journey with „nie ma tu podopiecznych”; `feedLanded` takes `Ground & Pick<MapRun, "character" | "fed">` and returns a journey as it is. No test of its own was added: a journey has no fed, so the existing `!state.fed` path already gave the same result, and the change is for the types.

Decision numbers: `main` adds no `###` entry to `foundations/decisions.md`; D-1330 and D-1331 stand once each.

## `main`'s new uses of the old word (left to their slices)

- `guidelines/styleguide-browser-view.md:1342` — „Idź — wędrowcy” i „Idź — obóz”: Slice 7, which lists line 1342; it has to keep „Idź — obóz”.
- `.claude/skills/loop2-scene-art/SKILL.md:302` and `.agents/…` the same — „Idź — piec”, „Idź — wędrowcy” and „Idź — obóz”: Slice 14; keep „Idź — obóz”.
- `main` adds no use of `FED_GROUP` or of the old reasons.

## What a later slice rests on

- **Saved game:** `main` holds 49 (`saved-game.ts:142`), so Slices 15 and 16 are unblocked and take 50. `tests/sim/carried-document-48.mjs` and `carried-fields-48.test.mjs` are the newest pattern. The saved document of `main` leaves the journey out. `carried-save.ts` is unchanged, so Slice 15's range 640-686 holds.
- **Sizes** (code lines by ESLint `max-lines`, blank and comment lines skipped, limit 800): `actions.ts` 777 -> **792** (8 left), `items.ts` 745 -> 745, `maps.ts` 778 -> 778, `combat.ts` 676 -> 677. No later slice lists `actions.ts` in its *Change*. The size test passes on the merged tree.
- **Moved code:** `main` adds `ground.ts`, `run-start.ts`, `journey.ts`; no file a later slice lists in *Change* was split or moved. `fed.ts`'s run functions now take `Ground`; `types.ts` has `MapRun`, `JourneyRun`, `OutingRun`.
- **Read ranges that shifted** (approximate, from the diff hunks): Slice 10 `tests/sim/data.test.mjs` about +3 to +12 lines (`main` also added `walkToCamp` to its lists); Slice 16 `tests/sim/saved-game.test.mjs` about +4 to +9. Ranges into `foundations/decisions.md` moved; find entries by heading (D-133 now 6580, D-466 6920, D-302 12792, D-327 13224, D-1094 13675, D-19 13709, D-368 14355).
- **Slice 7:** the styleguide lines 1029, 1250, 1252, 1328, 1342, 1368, 1369 still carry the words it changes.
- Slices' *Goal*: nothing else found that `main` changes. Whether `main`'s rebuild of the run moves the balance numbers of Slice 13 was not checked.

## Plan gap (present before the merge too)

These cases fail on `a8b3aeb3a` and on the merge alike, and are in neither the handoff's list of announced failures nor the *Change* of a later slice:

- `tests/view/program-editor.test.mjs`, two cases (lines 1448 and 2153 of the merged file). The first showed „Gulasz” in the actual list and not in the expected one; the second was not read. No later slice changes this file.
- `tests/sim/saved-game-fed.test.mjs`, seven cases. No later slice lists the file. Slice 15 changes `saved-game-fixture.mjs`, which may repair them (a guess, not checked).

Proposed: give `program-editor.test.mjs` to Slice 11 or 12, and `saved-game-fed.test.mjs` to Slice 15.

## Checks

| Command (from the worktree's root) | Result |
|---|---|
| `npm run typecheck`, first run on the merged tree | errors in `fed.ts` (148) and `landing.ts` (497), repaired |
| `npm run typecheck`; `npm run build`, after the repair | pass |
| `npx prettier --check src/browser/sim/fed.ts` | failed, then `--write` |
| `node --test --test-concurrency=2` on 24 files: `tests/view/{doing-movements,fed-end-window,program-editor,rule-pick-view,rule-picks,icons}`, `tests/sim/{feed,fed,fed-goal,fed-program-kept,fed-condition,function-fed,saved-game-fed,camp-landing,camp-walk,journey-beside,journey-run,journey-tiles-run,dish-effect,uprooted-map,program-closed-lists,former-names,data,import-cycles}` | exit 1: 452 tests, 434 pass, 18 fail (`data`, `former-names`, `saved-game-fed`, `program-editor`) |
| the same four failing files on `a8b3aeb3a` | exit 1: the same 18 names |
| `node --test` on `tests/sim/{carried-fields-48,carried-versions,carried-save,saved-game,saved-game-pieces,saved-game-spells,saved-game-dish,simulation-inputs}` | 328 tests, 41 fail |
| the same on `a8b3aeb3a` (without `carried-fields-48`, which is new) | 325 tests, the same 41 names |
| `python -B -m unittest tests/quality/test_function_and_file_size.py` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py`, after the commit | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |

The comparison with `a8b3aeb3a` is by the names of the failing cases, not by their messages. Names of the failing cases: `reports/merge-1-failing.txt` (the 18, then the 41).

Not run: the full test set, the other files of `tests/sim` and `tests/view`, `tests/balance`, `tests/browser`, whole-repository lint, CI.

**Own-work check:** requirement — a journey carrying this branch's feeding code must neither break the types nor feed anyone; check — `npm run typecheck` and the journey test files; both pass.

## Rest

- **Walk:** none; the merge brings no behaviour of this task a user sees beyond what each side already had.
- **Working copies:** `.runs/merge-1/` with a worktree of `a8b3aeb3a` in `.runs/merge-1/head` (its own `npm ci`) and logs; removed, `git worktree prune` run.
- **Other places that state what changed:** searched `wędrow`, `FED_GROUP`, „Idź — obóz” in `src`, `guidelines`, `foundations`, both skill trees and `tests/view`; changed and named as above. `.claude/skills/loop2-balance/SKILL.md:309` („Sytość wędrowców”) is the branch's own, Slice 14.
- **Reach beyond the dispatch:** `.the-way/task-cycle/change/SKILL.md` whole; `task.md` with the plan.
- **Unread material:** none.
- **Searches not found or unclear:** none.
