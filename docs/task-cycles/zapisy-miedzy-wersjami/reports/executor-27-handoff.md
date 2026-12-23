# Handoff — executor of slice 27

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-27-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-27/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.
- The plan's measure fits this slice by ranges of `src/browser/styles.css`: do not read that file whole; read it by the ranges named and by search.
- Earlier slices changed these files, so the line ranges the copied section gives are stale: `src/browser/styles.css:1485-1560`, `src/browser/styles.css:1700-1730`. Find the passages by their headings and by search.

## Your slice, copied from the plan

### Slice 27 — the shared checkbox

- **Goal:** The shared controls have a checkbox, `src/browser/view/controls/react-checkbox.tsx`: a native
  checkbox with its label, ticked or not, that can be locked in either state and can carry a line of
  explanation under the label (Choices, „The checkbox”: „a shared control of its own, a native
  checkbox”). It has the states the styleguide asks of every shared control, stands on the page of all
  states with the ones that do not apply named with their reason, holds the touch target in the phone
  layout, and takes its look from the design tokens in `styles.css`. The styleguide's rule *States of
  shared controls* gains it in its list of controls. The sample of a waiting destructive button on that
  page is labelled „Zacznij od nowa” in place of „Zacznij od zera”. The window of Slice 28 is its first
  use. The first case: a locked, ticked checkbox gives no change and says that it is ticked. The slice
  looks at the page of all states in both layouts; the game itself does not show the control before
  Slice 29. The test carries a `decision:` line of Foundation entries, row 2.
- **Change:** `src/browser/view/controls/react-checkbox.tsx` · `src/browser/styles.css` · `src/browser/kitchen-sink/control-samples.tsx` · `guidelines/styleguide-browser-view.md` · `tests/view/checkbox.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/view/controls/react-switch.tsx` · `src/browser/styles.css:1485-1560` the switch of a setting · `src/browser/styles.css:1700-1730` the touch target of the controls · `foundations/decisions.md:5365-5384` D-44 · `foundations/decisions.md:5900-5917` D-501 · `foundations/decisions.md:5386-5399` D-45 · `foundations/decisions.md:4522-4568` D-265 · Foundation entries, rows 2 and 26
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/checkbox.test.mjs` · `npm test -- tests/view/shared-controls.test.mjs` · `npm run kitchen-sink` and a look at the page · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Foundation entries, rows 2 and 26

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — D-44 — the names of the two controls and their waiting, and a shared checkbox in its list of the shared controls, for the fields of the window „Zacznij od nowa” — D-44
- Foundation entries, row 26 — D-507 — the names of the destructive buttons — D-507

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:5366-5386` D-44
- `foundations/decisions.md:5901-5919` D-501
- `foundations/decisions.md:5387-5401` D-45
- `foundations/decisions.md:4527-4574` D-265
- `foundations/decisions.md:5920-5936` D-507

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
