# Handoff — executor of slice 15

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-15-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-15/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 15 — trees that can no longer be held, and what follows from the discovered

- **Goal:** Two units for the reader of Slice 18. `src/browser/sim/carried-trees.ts` keeps a character's tree
  whole when every bought branch is in the data and belongs to that skill, has no more ranks than
  today's, the practice reaches its tier, and the cost of all ranks is at most the points the practice
  has earned, compared on earned and spent points themselves; otherwise it empties the whole tree and
  names the skill and the character. `src/browser/sim/completed-understanding.ts` joins the held
  Understanding with that of a new game and then repeats, until nothing new comes: a skill tree enters
  where a pair of verb and target it grows is held, not where the data give the tree an event of its
  own; an entry of the data enters where its event is itself the discovery of a held entry — „tree
  discovered”, „attacked” by a held creature, „met” of a held archetype, „tile holds” of a held item.
  No other event adds anything. A tree or an entry of made-up data given to the units shows each rule
  apart from today's data. The first cases: a tree whose branch costs more points than the practice
  earned comes back empty and named; an Understanding without „Eksploruj” gets it. The test carries
  `decision:` lines of Foundation entries, rows 4, 9, 20, 30 and 33.
- **Change:** `src/browser/sim/carried-trees.ts` · `src/browser/sim/completed-understanding.ts` · `tests/sim/carried-trees.test.mjs` · `tests/sim/completed-understanding.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/types.ts` · `src/browser/sim/skills.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/data/skills.ts` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:201-212` The trees · What follows from the discovered · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:34-36` To do, items 3 to 5 · `foundations/decisions.md:8629-8665` D-118 · `foundations/decisions.md:8132-8151` D-195 · `foundations/decisions.md:4477-4516` D-403 · Foundation entries, rows 4, 9, 20, 30 and 33
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/carried-trees.test.mjs` · `npm test -- tests/sim/completed-understanding.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 14 · Foundation entries, rows 4, 9, 20, 30 and 33

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Drzewo umiejętności po przeniesieniu wraca puste, z oddanymi punktami, tylko wtedy, gdy kupionych stopni nie da się mieć według nowych danych. — entry: D-545
- Settlements to record, row 6 — Przeniesienie dopisuje do Zrozumienia to, co wynika wprost z już odkrytego, i daje postaciom nowe umiejętności ich archetypu z wprawą 0. — entry: D-548

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — D-118 — carrying adds to the Understanding besides play — D-118
- Foundation entries, row 9 — D-195 — a skill tree entering by carrying — D-195
- Foundation entries, row 20 — D-403 — the case is completed by the reader — D-403
- Foundation entries, row 30 — Trees — a carried tree is emptied only when its ranks cannot be held today — entry: D-545
- Foundation entries, row 33 — Understanding — carrying adds only what follows from the discovered itself, and gives new skills practice 0 — entry: D-548

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:8634-8673` D-118
- `foundations/decisions.md:8135-8157` D-195
- D-403: not found in the worktree (withdrawn or written by a slice)
- `foundations/decisions.md:4455-4469` D-545
- `foundations/decisions.md:4489-4505` D-548

## Passages the slice's Read names

### From `spec.md`, lines 201-212

#### The trees

After the practice is paid, a tree is kept whole when for every bought branch: the branch is in the data and belongs to that skill; its ranks are no more than today's; the character's practice reaches its tier; and the cost of all ranks in the tree is at most the points the practice has earned. The last comparison is made on earned and spent points themselves, since `skillProgress` never shows a shortage. Otherwise the whole tree is emptied and named with the skill and the character. A renamed branch stays bought.

#### What follows from the discovered

The held part of the document joined with what a new game holds from its start (so D-403's case passes), then these repeated until nothing new comes:

- a skill tree enters where the Understanding holds a pair of verb and target the tree grows — not where the data give the tree an event of its own;
- an entry of the data enters where its event *is* the discovery of a held entry: „tree discovered” of a held tree, „attacked” by a held creature, „met” of a held archetype, „tile holds” of a held item.

Any other event — something gathered, crafted, lit, beaten, a full backpack, the first exploration — is something the player probably lived through, so it adds nothing. An archetype that the data add with an event of its own is likewise not given.

### From `task.md`, lines 34-36

3. Drzewo umiejętności zostaje kupione, jeśli wszystkie kupione stopnie da się mieć według nowych danych. Wraca puste, z oddanymi punktami, gdy kupiona gałąź zniknęła, ma mniej stopni, wymaga wyższego poziomu, niż postać ma, albo całość kosztuje więcej punktów, niż postać ma (Q3).
4. Trwająca wyprawa się kończy: postać odzyskuje założone wyposażenie, a zawartość plecaka idzie do skrzynki, ile się zmieści. Pętle się zatrzymują tak samo, z plecakiem do skrzynki, a czekająca w nich wprawa jest wypłacona. Wyprawa, która już skończyła się przejściem mapy albo śmiercią, zamyka się jak „Zakończ”: niczego nie oddaje drugi raz, a nierozliczone pierwsze przejście mapy najpierw się rozlicza. Przepada wprawa z trwającej wyprawy ręcznej i czas pętli od ostatniego zapisu (Q4).
5. Gra dopisuje do Zrozumienia to, co wynika wprost z już odkrytego, np. nowe drzewo dla czynności odkrytej dawno; postać dostaje nowe umiejętności swojego archetypu z wprawą 0 (Q6).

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
