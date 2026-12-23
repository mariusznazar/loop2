# Handoff — executor of slice 9

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-9-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-9/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## From the orchestrator

Slice 8 left `actionFieldValue`, `actionTime` and `switchItems` taking a plain `Action`: check for a gone part before you pass them a rule's action.

## Your slice, copied from the plan

### Slice 9 — a gone part in the open editing of a rule

- **Goal:** A *gone part* is the record Slice 6 brings, `{gone: name}` in place of an action, a condition or a
  list, with `src/browser/sim/gone-parts.ts` to tell one and to give its text „nie działa w tej
  wersji: {name}”; read that file too.
  In the editing of a rule or a group the field of a gone part shows the marked text as its present
  value and opens on today's choices, which Slice 8 gives through `rule-picks.ts`; choosing one
  replaces the gone part through the edits of the same slice. The line of a gone condition has the
  menu every line has, a gone list stands as one such line, and no number, target or description is
  drawn for a gone part. The marked text is never among the choices of another field. `RulePanelView`
  stands at 193 counted lines of 200, so what this slice adds goes into the files of the pick and of
  the condition field, or into a component of its own, not into that function. The first case: the
  editing opened on a rule with a gone action shows its text on the button and, open, the six groups
  with no cell chosen. The type of a program holds no gone part before Slice 11, so the cases give programs written by
  hand, and the product shows none before Slice 22, whose walk takes over the requirements
  `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:37-41`.
- **Change:** `src/browser/view/rule-pick.tsx` · `src/browser/view/rule-panel.tsx` · `src/browser/view/condition-field.tsx` · `tests/view/gone-part-editing.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/view/open-rule.ts` · `src/browser/view/condition-field.tsx:55-130` addresses of the parts · `src/browser/view/condition-field.tsx:640-784` the lines and the lists · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:78-78` Fixing · Foundation entries, rows 25, 32 and 41
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/gone-part-editing.test.mjs` · `npm test -- tests/view/rule-pick-view.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/condition-window.test.mjs` · the working tree alone gets, in `src/browser/sim/types.ts`, a gone part added to `JoinedCondition`, to the action of `ProgramRule` and to the entries of `TripPlan`, `npm run typecheck` then names no file of this slice's *Change*, and the edit is taken back before the commit · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slices 7 and 8 · Foundation entries, rows 25, 32 and 41

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Element programu, którego gra już nie ma, zostaje na swoim miejscu ze starą nazwą i powodem „nie działa w tej wersji: {nazwa}”, a jego reguła jest pomijana. — entry: D-547

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 25 — D-491 — a part of a condition may be a gone part — D-491
- Foundation entries, row 32 — Gone elements — an element the game lacks stays in its place under its old name, is passed over, cannot be added, is not revived — entry: D-547
- Foundation entries, row 41 — The gone part, named as the player reads it, an element that does not work in this version

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:9640-9671` D-491
- `foundations/decisions.md:9672-9690` D-547
- `foundations/glossary.md:412-417` element that does not work in this version

## Passages the slice's Read names

### From `spec.md`, lines 78-78

- **Fixing.** The element's own field shows the marked text as its present value and offers today's choices; choosing one replaces the gone part. Deleting works as for any row, rule or position. The marked text is never among the choices of another field.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.
