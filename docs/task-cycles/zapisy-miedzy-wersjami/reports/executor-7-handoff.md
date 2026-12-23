# Handoff — executor of slice 7

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-7-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-7/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.
- The plan's measure fits this slice by ranges of `src/browser/program-panel.css`: do not read that file whole; read it by the ranges named and by search.

## Your slice, copied from the plan

### Slice 7 — a gone part in the lines of rules and groups

- **Goal:** A *gone part* is the record Slice 6 brings, `{gone: name}` in place of an action, a condition or a
  list, with `src/browser/sim/gone-parts.ts` to tell one and to give its text „nie działa w tej
  wersji: {name}”; read that file too.
  With this slice every sentence that reads a rule or a group — the line of a rule, the header of a
  group, the sentence over the editing, the chronicle, the end window, which all go through
  `rule-sentence.ts` — says „nie działa w tej wersji: {name}” in the element's own place, in a run and
  outside one, whether the group holds or not. The line of a rule with a gone action has no time and
  no icon of an action. The marked words stand in the styleguide's role for a reason that a rule does
  not run, `warning`; an amber rule does not repeat the words that already stand in its line, and
  keeps the bar (Choices, „The amber rule”: „the bar alone marks it where the line already says the
  words”). The drawing of a bracket in the window of the tutorial and the question whether a condition
  holds a bracket pass over a gone part. The first case: a rule of a gone action „Wytwórz — tłuk” reads
  „… → nie działa w tej wersji: Wytwórz — tłuk”. The type of a program holds no gone part before Slice 11, so the cases give programs written by
  hand, and the product shows none before Slice 22, whose walk takes over the requirements
  `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:37-41`.
- **Change:** `src/browser/view/rule-sentence.ts` · `src/browser/view/rule-row.tsx` · `src/browser/view/rule-editing.tsx` · `src/browser/view/tutorial-bracket.tsx` · `src/browser/program-panel.css` · `tests/view/gone-part-lines.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/program-panel.css:1-80` head of the sheet · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:66-78` Rules of its life · `foundations/decisions.md:11362-11441` D-308 · `foundations/decisions.md:11484-11523` D-310 · Foundation entries, rows 16, 32 and 41
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/gone-part-lines.test.mjs` · `npm test -- tests/view/rule-signs.test.mjs` · `npm test -- tests/view/rule-editing.test.mjs` · `npm test -- tests/view/tutorial-bracket.test.mjs` · the working tree alone gets, in `src/browser/sim/types.ts`, a gone part added to `JoinedCondition`, to the action of `ProgramRule` and to the entries of `TripPlan`, `npm run typecheck` then names no file of this slice's *Change*, and the edit is taken back before the commit · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slices 5 and 6 · Foundation entries, rows 16, 32 and 41

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Element programu, którego gra już nie ma, zostaje na swoim miejscu ze starą nazwą i powodem „nie działa w tej wersji: {nazwa}”, a jego reguła jest pomijana. — entry: D-547

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 16 — D-310 — the reason „nie działa w tej wersji: {name}” before the others — D-310
- Foundation entries, row 32 — Gone elements — an element the game lacks stays in its place under its old name, is passed over, cannot be added, is not revived — entry: D-547
- Foundation entries, row 41 — The gone part, named as the player reads it, an element that does not work in this version

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:11423-11503` D-308
- `foundations/decisions.md:11545-11587` D-310
- `foundations/decisions.md:9672-9690` D-547
- `foundations/glossary.md:412-417` element that does not work in this version

## Passages the slice's Read names

### From `spec.md`, lines 66-78


- **Name.** Not empty after trimming, at most 100 characters. It is made once, by the reader, and never looked up again, so the state needs no row to show it.
- **Strict load.** A saved program with a well-formed gone part loads as it stands. A gone part anywhere else is refused.
- **Making one.** Only the reader makes one. A stored gone part that the reader meets passes unchanged.
- **Editing.** The editor's check accepts a gone part only where the program before the edit held one of the same name in the same kind of place — action, condition, „Zabierz”, „Wynieś” — and no more of them than before. Moving a rule or a row, wrapping a row in a bracket and changing the count of a marked trip thing pass; adding one, doubling one or renaming one is refused. A copy of a program carries its gone parts. A copy of a run saved into a program compares with what that copy held.
- **Running.** A gone part of a condition does not hold, and it lies outside every repertoire. A rule with one in its action or anywhere in its condition is passed over whole, whatever the connectives (D-126), and a group with one in its own condition is passed over whole. A trip position with one is neither taken nor brought, and is left out of the sentences about what goes in and out, of the frozen bring list and of a judging.
- **Loop with nothing to bring.** The mark „Pętla nic nie zarobi do skrzynki” counts only the positions that work, since a list of gone things alone earns nothing.
- **What stands in its place.** The element's own place — the action, the row of the condition, the bracket of a gone connective, the trip position — always shows „nie działa w tej wersji: {name}”, in a map run and outside one, in a group that holds and in one that does not. This is a text of the element, not the reason of a rule, so D-308 says nothing about it and stays as it is.
- **Reason and bar.** The reason of a rule with a gone part is „nie działa w tej wersji: {name}”, before every other reason of D-310; the first gone part in reading order, condition before action, gives the name. It is shown exactly where D-308 and D-310 show the reason of a rule outside the repertoire, so in a map run:
  - in a group whose condition holds, the rule's bar is amber with that reason, whether or not the rule's own condition would hold;
  - in a group whose condition does not hold now, the rule is dark with no reason, as every rule there;
  - a group with a gone part in its own condition is dark, as a group outside the repertoire is, and has no reason of its own; every rule in it is dark with no reason. The player reads why in the place of the condition.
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
