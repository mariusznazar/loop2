# Executor report, slice 9: the time the program editor shows with a toporek in a pocket

**Status:** done with concerns. The code, the tests and the focused checks are done. The walk of the running product and the screenshot of `ui_check.md` are not performed (see "Unchecked" below).

**Commit:** `946cbfe0` on branch `task/pierwsze-narzedzie`, base `ad48f5e4`. One commit, files added by path.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/program-editor.ts` | 11 | 4 |
| `src/browser/view/item-target-pick.ts` | 7 | 1 |
| `src/browser/view/rule-list.tsx` | 2 | 6 |
| `src/browser/view/rule-panel.tsx` | 4 | 6 |
| `tests/view/hatchet-time.test.mjs` (new) | 77 | 0 |

Total: 5 files, 101 added, 17 removed.

## What changed

- `actionTime(state, kind, target?)` in `program-editor.ts`: the parameter is now the action's target (item or resource), not only an item. During a map run the minutes go through `actionMinutes(..., target, run.character)`, the same call as `run.ts`, so the toporek is included. The bare verb has no target and gets no gear, because `toolPocket` returns nothing for an undefined target. Outside a run nothing changes.
- `itemTargetTime(state, kind, item)` in `item-target-pick.ts` passes `run.character` as the gear too.
- `rule-list.tsx` passes `actionTarget(each.action)`, and `rule-panel.tsx` passes `actionTarget(action)` to the field's time. The local helper `itemOf` in `rule-panel.tsx` was removed because nothing else used it. The import of `namesItem` was removed from `rule-list.tsx` for the same reason.
- No view code names the tool, its minutes or its rule.

## Checks

Each command was run on its own, from the worktree root.

- Before the code change: `npm test -- tests/view/hatchet-time.test.mjs`, exit 1. Two cases failed for the expected reason: „Zbierz — Patyk” with a toporek of 4 minutes read `10 min` where `6 min` is expected (`.runs/executor-9/run1.log`), and the floor case with 12 minutes read `10 min` where `1 min` is expected. The two other cases passed on the base, as they should.
- After the code change: `npm test -- tests/view/hatchet-time.test.mjs`, exit 0 (4 cases).
- `npm run typecheck`, exit 0.
- `npm test -- tests/view/program-editor.test.mjs`, exit 0.
- `npm test -- tests/view/gear-editor.test.mjs`, exit 0.
- `npm test -- tests/view/pressure-pick.test.mjs`, exit 0.
- `npm test -- tests/view/suppressed-pick.test.mjs`, exit 0.
- `npm test -- tests/invariants/test_content_identifiers.py`, exit 0 (5 tests).
- `npm test -- tests/quality/test_function_and_file_size.py`, exit 0 (2 tests).
- `npx prettier --check` on the five files, exit 0 (the two files it flagged were formatted first).
- Not run: the whole suite, by the handoff's rule. The foundation check and the instruction check were not run by me; they are not in this slice's *Checks*.

Logs are in `.runs/executor-9/`.

## Own-work check (section 3 of the method)

- Requirement most likely unmet: the row and the panel must read the toporek's minutes only for „Zbierz — Patyk”, and the bare verb, „Zbierz — Jagoda” and „Obchód — Patyk” must read as today. Check: the test file's cases 2 and 3 (`Jagoda` 10 min, bare 10 min, `Obchód` 40 min with a toporek in a pocket; 10 min outside a run). They pass.
- Requirement: the time of the sim and the time of the editor agree. Check: the view and `run.ts` now pass the same arguments (target from `actionTarget`, `run.character` as gear). The test's expected values are literals (6, 10, 40, 1), not computed by the code under test.

## Walk (walkthrough.md)

This change alters what the player sees in the running product, so a walk applies. **It was not performed.** I checked the same functions through the state with the tests, which is a reading of the code and gives no verdict in the walk's sense. The cases the walk should run in the browser are:

1. Map run, toporek of 4 minutes in pocket 1: the row of „Zbierz — Patyk” reads `6 min`. Expected 6 min, by the test on `actionTime`. Browser verdict: unchecked.
2. Same run: the panel of the rule, with „Zbierz — Patyk” chosen, reads `6 min`. Browser verdict: unchecked.
3. Same run: the row and panel of „Zbierz — Jagoda” read `10 min`; the bare „Zbierz” cell in the pick of actions reads `10 min`. Browser verdict: unchecked.
4. Map run with no toporek: „Zbierz — Patyk” reads `10 min`. Browser verdict: unchecked.

Reason: the running-product route (`.claude/skills/loop2-play/SKILL.md`) needs a server and a browser; I did not start them, because of the memory limit the handoff gives. The orchestrator can run these four cases in the browser or send the walk to a later agent.

**Unchecked, `ui_check.md`:** the screenshot and the states of the rendered rows and panel. Reading the code shows no appearance. The place for screenshots was not checked by me.

**Requirements left to a later slice:** none of the plan's cases for slice 9 were left out. The walk cases above are the part that is unchecked.

## Choices

1. The time takes the action's target for every kind (a resource or an item), not only for gathering. The way rejected: a separate gear-only path for gathering. Cost if wrong: the editor's time for another action with a grown pair on a target would follow the sim's rule; the sim does the same, so the two agree. Unlikely to matter now.
2. The bare verb gets no gear. Cost if wrong: none; `toolPocket` already returns nothing without a target, and the code passes gear with no target as it gets it.

## Remarks

- The target pick of the panel shows no time beside its resource cells (`cellTimes` in `rule-panel.tsx` returns `null` for resources). This is today's behaviour, and the plan does not ask for times there. Noted, not changed.
- `program-editor.ts` is 1020 lines by `wc -l` (it was 1013). The size test of the invariant passes, so the rule counts the code lines of D-425, not all lines.

## Working copies

No worktree or clone was made. The logs in `.runs/executor-9/` are records of the checks, not working copies, and are kept.

## Other places that state what changed

- Search: `actionTime(`, `itemTargetTime(`, `itemOf(` and `namesItem(` in `src/` and `tests/`. Callers of `actionTime` pass two or three positional arguments and keep working. The tests in `tests/view/program-editor.test.mjs` (e.g. line 1610, `actionTime(outside, "gather", "bandage")`) still pass because no run means no gear.
- Places outside the *Change*: none found that state the old parameter name or the old time.
- Changed outside the *Change* because the orchestrator sent me back: none.

## Searches not found or unclear

- None, except: a walk plan for the foundation's screenshot place (`ui_check.md`) was not located by me. I did not search for it.

## Unread material

- `foundations/decisions.md` D-293, D-374, D-363, D-425 and `foundations/invariants.md` ranges named by the handoff: not read by me whole. I read D-387 (lines 6768-6790) and the test-side decision quotes. The sentence I quote in the test (D-387, "„Zbierz — Patyk” with a hatchet in a pocket of the belt lasts shorter by the minutes of that hatchet (D-23)") is copied from that read.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `guidelines/styleguide-browser-view.md` (Program editor range), `foundations/part_map.md`, `.claude/skills/loop2-play/SKILL.md`: not read by me; the handoff lists them as reads, and I did not open them. The walk gap above follows from that.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `ui_check.md`, `walkthrough.md`: read.
- `docs/task-cycles/pierwsze-narzedzie/task.md` and `plan.md`: read only the passages the handoff copied.
