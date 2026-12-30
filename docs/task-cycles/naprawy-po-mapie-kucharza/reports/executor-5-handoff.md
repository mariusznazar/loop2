# Handoff — executor of slice 5

You are the executor of one planned slice of a task cycle of the-way. The person who requested this cycle delegated the intermediate choices to the orchestrator.

- Worktree (work from its root): `the worktree of the task`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Read the `SKILL.md` whole and each file it names when its step or variant comes.
- Stage and boundary: make slice 5 below and nothing of another slice; commit by path on the current branch; push nothing.
- Frozen task: `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`. Plan: `.runs/task-cycles/naprawy-po-mapie-kucharza/plan.md` (only the passages named here). Spec: none. Base of this slice: `54a26657e`.
- Answers of step 4: trust boundary: no; irreversible operation: no.
- The version of the saved game is not raised. New decisions, if any, are D-1180 to D-1189.
- Directory for your working copies: `.runs/executor-5/`
- Report path: `.runs/task-cycles/naprawy-po-mapie-kucharza/reports/executor-5-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required.
- `cycle.md` and the other files of the record directory not named here are not yours to read.
- Where the change needs a question answered, return it with the status `questions`.

## Your slice (word for word from the plan)

### Slice 5 — zdanie o zerowaniu na mapie z wędrowcami

- **Goal:** Point 8 of the task holds: on a map whose solving condition asks that those fed stay fed (`solving.fedStreak`), the rule panel of the copy, at a rule and at a group, says „Zmiana zeruje passę i czas najedzonych wędrowców.”; on the other maps the sentences stay as they are. A test of the rule panel, written first, checks the new sentence on a map with those fed. Every test line `decision: D-302` quotes the entry's words as Foundation entries, row 1 wrote them. The styleguide's section „Program editor and the editing of a rule” lists the sentences of D-302 that stand in `text-secondary`; its bullet names the new sentence too, within the limit of D-931.
- **Change:** `src/browser/view/rule-editing.tsx` · `tests/view/rule-editing.test.mjs` · `tests/view/program-panel.test.mjs` · `tests/view/extraction-words.test.mjs` · `tests/view/rule-editor.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:47-51` To do, point 8 · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:55-60` Acceptance criteria · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:70-72` Questions to settle, 2 · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:83-83` Context, point 8 · Foundation entries, row 1 · `foundations/decisions.md:12106-12119` D-302 · `foundations/decisions.md:6457-6488` D-131 · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `tests/view/program-panel.test.mjs:1-80` header and setup · `tests/view/program-panel.test.mjs:505-545` the sentence of the copy
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/rule-editing.test.mjs` · `npm test -- tests/view/program-panel.test.mjs` · `npm test -- tests/view/extraction-words.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/quality/test_styleguide_length.py` · the walk of the sentence on the map „Las — rozstaje”. The failing test first.
- **Depends on:** Foundation entries, row 1

## Passages of the task that *Read* names

From `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`, lines 47-51:

8. **Zdanie o zerowaniu.** Na mapie, której warunek prosi o najedzonych, panel reguły kopii mówi:

   > Zmiana zeruje passę i czas najedzonych wędrowców.

   Na pozostałych mapach zdania zostają bez zmian.

From `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`, lines 55-60:

- Poza punktami 4, 7 i 8 gra zachowuje się tak samo: przejście z tego samego ziarna daje ten sam wynik i te same zdarzenia, a postać stoi na scenie w tych samych miejscach.
- Zapis gry nie dostaje nowej wersji.
- W `landing.ts` i `run.ts` nie ma warunku ani kosztu karmienia, a `made-here.ts` nie zna czasu najedzonych.
- Zmiana reguły kopii, „Porzuć zmiany” i zamiana programu zerują te same liczniki co dziś.
- Test w przeglądarce mierzy ekran przejścia w układzie telefonu z długą nazwą programu i pada na dzisiejszym zapisie kolumny.
- Test panelu reguły sprawdza nowe zdanie na mapie z wędrowcami.

From `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`, lines 70-72:

- 2. Jak brzmi zdanie z punktu 8?
  - Answer: „Zmiana zeruje passę i czas najedzonych wędrowców.”, w kształcie zdań o zamówieniu i wydobyciu. Słaby punkt: słowo „wędrowców” pasuje do jedynej dziś mapy z karmieniem; gdy dojdzie mapa, na której karmi się kogoś innego, zdanie trzeba uzależnić od tego, kogo się karmi.
  - Source: propozycja z przeglądu, na prośbę doradcy dnia, 2026-12-30

From `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`, lines 83-83:

- Punkt 8: `copyNote` w `src/browser/view/rule-editing.tsx:67`; mapę poznaje się po `solving.fedStreak`. Testy zdań: `tests/view/rule-editing.test.mjs`, `tests/view/program-panel.test.mjs` i `tests/view/extraction-words.test.mjs`; dwa ostatnie cytują D-302 w całości.

## Limits of this computer (set by the user, they hold for you)

- Before every test run and every build, check that at least 5 GB of memory is free.
- Tests run in 2 processes. Wait for a result by a loop on a condition, never by a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of this computer> -- <command>`.
- Never run the whole directories `tests/sim` or `tests/view` locally, only named files. All tests run on GitHub, which the orchestrator orders.
- Break code on purpose (a mutation probe) only together with the test that is to catch it.
- Never run the full gate locally.
- One browser at a time, headless, and only with at least 6 GB of memory free.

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

## What changed since the plan was written

`main` with the functions in programs (PR 308) is merged into the task branch, and the foundation step wrote row 1 (commit `54a26657e`); the base above holds both. Line numbers of the task and the plan no longer hold: find places by content. The current entry D-302 starts at `foundations/decisions.md:12298` (read it to the next heading).

## The row of *Foundation entries* the slice names

Row 1: D-302 gains the sentence „Zmiana zeruje passę i czas najedzonych wędrowców.” for a map whose condition asks that those fed stay fed. Entry written: D-302.

## Told by the agent that wrote the entry

- Five test quotations of D-302 are stale: `tests/view/extraction-words.test.mjs:145`, `tests/view/program-panel.test.mjs:519`, `tests/view/rule-editing.test.mjs:449` and `:476`, `tests/view/rule-editor.test.mjs:1501` (the last one is added to your *Change*). `python -B .the-way/elements/common/foundation_check.py` must be clean at your end.
- The *Verification* of D-302 holds a pair of examples and the words that no test checks the new sentence, kept only until your test holds it; leave the entry as it is, the return step corrects it.
- `guidelines/styleguide-browser-view.md` near line 1019 lists the sentences; comments of `src/browser/view/rule-editing.tsx` name only the counts of an order or extraction.
- The functions merged from `main` may show the sentence of the copy in further places (the editing of a function during a map run): check that each place the player reads it says the new sentence on such a map, and report what you found.

## The walk

The slice changes what a user sees, so your walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives; `.claude/skills/loop2-play/SKILL.md` says how to run the game and operate it in a browser. A screenshot goes where `task-cycle/change/ui_check.md` says.
