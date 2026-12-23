# Handoff — executor of slice 4

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-4-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-4/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 4 — the former names of the data and the register that demands them

- **Goal:** `src/browser/sim/data/former-names.ts` holds one table for each catalogue — actions, conditions,
  connectives, places of the gear, items, skills, branches, maps, creatures, archetypes — keyed by an
  identifier the data no longer hold. An entry says *removed*, with the old name as the player read
  it, or *became*, with the identifier that took its place. The tables are empty. A small unit of the
  simulation, `src/browser/sim/former-names-lookup.ts`, takes a catalogue and an identifier and
  answers today's identifier, or gone with a name, or, with no entry, gone with the raw identifier as
  the name; it follows *became* from entry to entry, looks identifiers up as own keys only, ends on a
  circle, and takes another set of tables where a caller gives one. The register in
  `tests/sim/former-names.test.mjs` writes out every identifier each catalogue has had since version
  24, and fails, naming what to write, in the four cases the spec lists; a control shows each of the
  four failing on made-up catalogues. The first case to write is the control of a removal with no
  entry. The full document of version 24 is compared with the data in Slice 20, not here. The test
  carries the `invariant:` line of Foundation entries, row 38 and a `decision:` line of Foundation
  entries, row 34. `guidelines/coding-content-data.md` gains the file in its table, with what an
  author writes there.
- **Change:** `src/browser/sim/data/former-names.ts` · `src/browser/sim/former-names-lookup.ts` · `tests/sim/former-names.test.mjs` · `stryker.config.json` · `guidelines/coding-content-data.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/conditions.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/skills.ts` · `tests/sim/content-identifiers.test.mjs` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:98-128` 2. The rows of old names and the test that demands them · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:152-162` Co robi autor zmiany kształtu zapisu · `foundations/invariants.md:236-245` content-identifiers · Foundation entries, rows 34 and 38
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/former-names.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 3 · Foundation entries, rows 34 and 38

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 34 — Former names — where they stand, what an entry of them says, the register that demands them — entry: D-549
- Foundation entries, row 38 — Former identifiers — every identifier that ever stood in a catalogue since version 24 is in the data or has an entry of its former name; check: `tests/sim/former-names.test.mjs` of Slice 4 — entry: former-identifiers

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/invariants.md:236-246` content-identifiers
- `foundations/invariants.md:1397-1406` former-identifiers
- `foundations/decisions.md:4542-4558` D-549

## Passages the slice's Read names

### From `spec.md`, lines 98-128

### 2. The rows of old names and the test that demands them

**Chosen: one data file of rows, and one register of identifiers in the tests.**

**The rows** stand in `src/browser/sim/data/former-names.ts`, one table per catalogue, keyed by the identifier the data no longer hold.

- Catalogues: actions, conditions, connectives, places of the gear, items, skills, branches, maps, creatures, archetypes. A resource of a map is always an item of the same identifier, so the items cover the resources.
- A row says one of two things: *removed*, with the old name as the player read it — for an action or a condition its label alone — or *became*, with the identifier that took its place.
- The unit has one use: give it a catalogue and an identifier, and it answers "today's identifier", "gone, with this name" or, with no row, "gone, with the raw identifier as the name". It follows *became* from row to row until it reaches today's data or a *removed* row.
- The reader uses today's table by default and accepts another one, so a test can hand it rows of made-up content.
- No identifier has left the data since version 24, so the tables start empty; a test of the data compared with the full save of version 24 confirms it. `FORMER_ACTION_ITEMS` goes, since it serves versions before 24.
- Hints and slots of the gear need no row: a hint is no thing the player loses, and a slot that is gone sends its gear to the chest under the item's own name.

**When both identifiers of a *became* row stand in one document** (two things merged into one): counts of an item and pieces add up (see *Numbers*); maps and discoveries join; of two skills or two branches of one character the one under today's identifier stays and the other is named as lost.

**The register** stands in a test file of its own under `tests/sim/`: every identifier each catalogue has had since version 24, written out. The test fails, naming the line or the row to write, when:

1. a registered identifier is neither in today's data nor in a row — the removal without a row the task asks about;
2. an identifier of today's data is not in the register — without this a later removal of it would go unseen;
3. a row stands for an identifier that is still in the data, or for one the register lacks;
4. a chain of *became* rows does not end in today's data or in a *removed* row, or runs in a circle.

A control shows on made-up catalogues that each of the four fails.

**Rejected:**

- *Taking the known identifiers from the full saves the tests hold.* No register to keep, but a save holds only what its game had, and an identifier added and removed between two raises of the version, or added with no raise, is never seen.
- *Comparing the data with an earlier commit through git.* Nothing to write by hand, but the tests also run where git tracks nothing (the mutation tool's sandbox), and a shallow clone in CI lacks the commit.
- *Leaving a removed entry in the data with a flag.* The name stays where it was, but every loop over the catalogue would have to skip it.

Cost: whoever adds a map, an item or a branch writes one more line in the register, as `content-identifiers` already asks for maps, resources, items and archetypes. The register does not take over that list, since that test also needs the names. Cost if wrong: low; the table and the register can move with no change of the save.

### From `task.md`, lines 152-162

## Context

### Co robi autor zmiany kształtu zapisu

Reguła zakłada, że to zadanie jest już scalone; dotyczy każdego następnego, które zmienia kształt zapisu.

1. Podnosi wersję zapisu o jeden, jak dziś, i dopisuje nowe pole do pełnego zapisu bieżącej wersji w teście.
2. Mówi, co czytnik robi z nowym polem: przenosi je (i jaką wartość dostaje zapis, który go nie ma) albo wymienia je jako pomijane. Bez tego test nie przechodzi.
3. Gdy usuwa z danych gry czynność, warunek, przedmiot, umiejętność, gałąź, mapę, stworzenie albo archetyp, dopisuje jeden wiersz z jej starą nazwą. Gdy ją przemianowuje, dopisuje jeden wiersz „stare → nowe”.
4. Zapis wersji, która przestaje być bieżąca, zostawia w teście w całości, z tym, co ma z niego zostać.
5. Samych zmian liczb i nowych gałęzi drzew nie opisuje nigdzie: czytnik sprawdza przy najbliższej zmianie wersji, czy kupione stopnie da się dalej mieć. Do tego czasu drzewo zostaje takie, jakie jest, jak dziś.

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
