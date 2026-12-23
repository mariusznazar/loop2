# Handoff — executor of slice 6

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-6-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-6/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 6 — a gone part in the simulation: what it is and that it is passed over

- **Goal:** The simulation knows a *gone part*, the record that stands in a program where an element the game no
  longer has stood: `{gone: name}` for an action, a condition, a part of a list or a list whose
  connective is gone, and `{gone: name, count}` for a position of „Zabierz” or „Wynieś”. Its types
  stand in `types.ts`, and the unit `src/browser/sim/gone-parts.ts` says whether a value is one, gives
  the reason text „nie działa w tej wersji: {name}”, the first gone part of a rule in reading order,
  condition before action, the working positions of a trip list, and the gone parts of a program by
  the kind of their place. Running, as the spec settles it: a gone part of a condition does not hold
  and lies outside every repertoire; a rule with one in its action or anywhere in its condition is
  passed over whole, whatever the connectives, and a group with one in its own condition too; a trip
  position with one is neither taken nor brought, and is left out of the frozen bring list of a run
  and of a loop and of the warning that a map cuts the plan. The reason stands before every other
  reason of D-310, exactly where a rule outside the repertoire shows its reason, so an amber rule has
  it, and a rule in a group that does not hold, or whose own condition is gone, is dark with none.
  The type `Program` itself is not widened here: Slice 11 does that once the view can draw a gone
  part. The functions take a gone part already, so the tests give them programs written by hand. The
  first case: a program whose first rule holds „any” of a gone part and „Zawsze” passes to its second
  rule. The user sees nothing until Slice 22 lets a stored game with a gone part in; its walk takes
  over the whole of the task's item 6, the passages `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:37-41`. The new test carries `decision:`
  lines of Foundation entries, rows 16, 25 and 32.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/gone-parts.ts` · `src/browser/sim/program.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/run-readouts.ts` · `src/browser/sim/trip.ts` · `src/browser/sim/game.ts` · `src/browser/sim/loop.ts` · `tests/sim/gone-parts.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:52-96` 1. The shape of an element the game no longer has · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:37-41` To do, item 6 · `foundations/decisions.md:9453-9479` D-126 · `foundations/decisions.md:11362-11441` D-308 · `foundations/decisions.md:11484-11523` D-310 · `foundations/decisions.md:9598-9629` D-491 · `foundations/decisions.md:10017-10039` D-181 · `foundations/invariants.md:247-261` program-rule-pick · `foundations/invariants.md:1237-1245` rule-state-from-pick · Foundation entries, rows 8, 16, 25, 32 and 41
- **Model:** same — one meaning has to hold in eight files of the simulation, some of which the type checker does not point at
- **Risk:** none
- **Checks:** `npm test -- tests/sim/gone-parts.test.mjs` · `npm test -- tests/sim/joined-program.test.mjs` · `npm test -- tests/sim/rule-signs.test.mjs` · `npm test -- tests/sim/trip.test.mjs` · `npm test -- tests/sim/loop.test.mjs` · `npm test -- tests/sim/program-rule-pick.test.mjs` · the working tree alone gets, in `src/browser/sim/types.ts`, a gone part added to `JoinedCondition`, to the action of `ProgramRule` and to the entries of `TripPlan`, `npm run typecheck` then names no file of this slice's *Change*, and the edit is taken back before the commit · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 5 · Foundation entries, rows 8, 16, 25, 32 and 41

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Element programu, którego gra już nie ma, zostaje na swoim miejscu ze starą nazwą i powodem „nie działa w tej wersji: {nazwa}”, a jego reguła jest pomijana. — entry: D-547

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — D-181 — a position of the trip plan may be a gone part — D-181
- Foundation entries, row 16 — D-310 — the reason „nie działa w tej wersji: {name}” before the others — D-310
- Foundation entries, row 25 — D-491 — a part of a condition may be a gone part — D-491
- Foundation entries, row 32 — Gone elements — an element the game lacks stays in its place under its old name, is passed over, cannot be added, is not revived — entry: D-547
- Foundation entries, row 41 — The gone part, named as the player reads it, an element that does not work in this version

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:9500-9527` D-126
- `foundations/decisions.md:11423-11503` D-308
- `foundations/decisions.md:11545-11587` D-310
- `foundations/decisions.md:9640-9671` D-491
- `foundations/decisions.md:10078-10101` D-181
- `foundations/invariants.md:247-262` program-rule-pick
- `foundations/invariants.md:1237-1246` rule-state-from-pick
- `foundations/decisions.md:9672-9690` D-547
- `foundations/glossary.md:412-417` element that does not work in this version

## Passages the slice's Read names

### From `spec.md`, lines 52-96

### 1. The shape of an element the game no longer has

**Chosen: a small record of its own that holds only the name, standing in the element's place.** Called here a *gone part*: an object with the single field `gone`, the old name as the player reads it — in a trip list with `count` beside it.

| Where it stands | What it replaces | Example of the name |
|---|---|---|
| the action of a rule | the whole action, verb and target | „Wytwórz — tłuk” |
| a condition of a rule or a group, or one part of a list | that one condition, with its number and target | „Zapas poniżej 8 szt. · tłuk” |
| a list whose connective the game no longer has | the whole list | the name of the connective |
| a position of „Zabierz” or „Wynieś” | the item; the count stays | „tłuk” |

What it is in the types: the program's action, condition, condition part and trip position each admit a gone part. `Action`, `Condition` and the `TripEntry` of a run, a deposit, a loot or a judging do not. A running activity, a combat record, a bring list frozen at the start of a run and a judging's equipment thus never hold one, and the type checker shows every place that reads a program and must say what it does with one.

Rules of its life:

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

When the reader makes one:

- An action, or a condition that is no list, whose `kind` is a text and which the check of a stored element refuses — the kind is gone, its target is gone, the verb no longer takes that target, or its number is unreadable — becomes a gone part.
- Its name is composed as the player reads that element today: label, number and target. A piece the data no longer hold takes the name of its former row, and with no row its raw identifier. An unreadable number or target is left out.
- An element renamed in the data, target included, is translated to its new identifier and works on; no gone part is made.
- What has no text `kind`, is no list, is nested deeper than the bound or would have a name over 100 characters cannot be named. Its program is lost and named in „Przepadło”.
- A trip position whose item is gone or unknown and whose count is good becomes a gone part; two of one name in one list become one with the counts added (see *Numbers*). A position with no readable item text or a bad count costs its program.

**Rejected:**

- *A new kind „gone” inside `Action` and `Condition`.* Fewer types, and the discriminator `kind` stays everywhere. But every table keyed by the kinds — labels, minutes, prices, counts by action, the picks — gets a kind with no row, and a running activity or a combat record could hold one. Each such place fails at run time instead of at the type check.
- *Keeping the old element as it was, looking its name up when shown.* It would allow a revival. But the state would hold unchecked data from a document, and the row of the old name would be needed in every later version by saves already in the current shape.
- *A mark on the rule beside a legal stand-in element.* Little change of types, but the program would hold an element the player never wrote, and any place that forgets the mark runs it.

Cost if wrong: the shape goes into the saved document, so changing it later is one more raise of the version, with this same reader to carry it. Cost accepted: no revival, and about a dozen places of the view and of `balance/` that must handle the new case.

The document and the state hold the same shape, so `SAVED_GAME_VERSION` becomes 26 with no other new field.

### From `task.md`, lines 37-41

6. Program przechodzi w całości. Element, którego gra nie ma, stoi na swoim miejscu ze starą nazwą i powodem „nie działa w tej wersji: {nazwa}”, np. „nie działa w tej wersji: Wytwórz — tłuk” (Q5):
   - reguła z takim elementem w czynności albo w dowolnej części warunku jest pomijana, a grupa z takim elementem w swoim warunku jest pomijana cała;
   - rzecz z planu wyprawy stoi oznaczona i nie jest brana ani wynoszona;
   - reszta programu działa, program da się wysłać, puścić w pętlę, skopiować i edytować, a edycja innego miejsca nie rusza oznaczonego elementu;
   - gracz element poprawia albo usuwa; nowego takiego elementu nie da się dodać.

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
