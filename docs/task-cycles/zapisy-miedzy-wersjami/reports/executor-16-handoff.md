# Handoff — executor of slice 16

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-16-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-16/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## From the orchestrator

## From the orchestrator

Slice 12 made the helpers of the reader: `carried-numbers.ts` (`addedUpTo`, `carriedNumbers`), and exports of `saved-game.ts` (`orNothing`, `integer`, `count`, `identity`, `givenName`, `piece`, `wear`, `gearSlot`, `skillEntry`) and `ownField` of `document-checks.ts`. Use them. Its review found that no test held the depth bound of nested values: every bound your reader keeps on a value from outside gets a case that fails without it. Write the part map changes following .the-way/elements/part-map/skill/SKILL.md.

## Your slice, copied from the plan

### Slice 16 — the reader of the team

- **Goal:** `src/browser/sim/carried-team.ts` reads, from the team of an old document, the characters with their
  numbers, names, archetypes, generation, skills, gear, wear and completed maps, the chest with its
  pieces, and the spent resurrections with the moment of the next return. A bad value takes only its
  own thing: the spec's list for characters, gear and pieces, maps, numbers and resurrections says
  what each becomes and what is named. What no longer fits its slot goes to a pile of taken-off gear,
  which Slice 13's closing of outings puts into the chest first; the gear of a character that is lost
  goes there too. The skills of the archetype that the document lacks come with practice 0. It uses the
  exported checks of `saved-game.ts` with the function that gives nothing on a refusal,
  `src/browser/sim/carried-numbers.ts` and `src/browser/sim/former-names-lookup.ts`, all in place since
  Slices 4 and 12, and accepts another set of former names for its tests; two identifiers that became
  one are joined as the spec says. It throws for no value. The part map names the file under *Trust
  boundary*. The first case: a character with one unreadable skill keeps everything else, and the
  skill is named with the character. The test carries a `decision:` line of Foundation entries, row 33
  and the `invariant:` line of Foundation entries, row 37.
- **Change:** `src/browser/sim/carried-team.ts` · `tests/sim/carried-team.test.mjs` · `stryker.config.json` · `foundations/part_map.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `src/browser/sim/saved-game.ts` · `src/browser/sim/types.ts` · `src/browser/sim/pieces.ts` · `src/browser/sim/resurrection.ts` · `src/browser/sim/document-checks.ts` · `foundations/part_map.md:30-48` simulation · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:108-111` The rows, both identifiers · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:158-175` What each part does with a bad or unknown value · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:33-33` To do, item 2 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:36-36` To do, item 5 · `foundations/decisions.md:684-769` D-213 · `foundations/decisions.md:4386-4405` D-386 · Foundation entries, rows 33, 37 and 42
- **Model:** cheaper
- **Risk:** trust boundary — the reader of a stored document's team
- **Checks:** `npm test -- tests/sim/carried-team.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 4, 12 and 15 · Foundation entries, rows 33, 37 and 42

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — Przeniesienie dopisuje do Zrozumienia to, co wynika wprost z już odkrytego, i daje postaciom nowe umiejętności ich archetypu z wprawą 0. — entry: D-548

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 33 — Understanding — carrying adds only what follows from the discovered itself, and gives new skills practice 0 — entry: D-548
- Foundation entries, row 37 — The reader — it throws for no document value, and every game it gives is accepted by the strict load; in place of previous-save-programs-reader; check: `tests/sim/document-checks.test.mjs` from Slice 3, `tests/sim/carried-save.test.mjs` from Slice 18 — entry: saved-game-reader
- Foundation entries, row 42 — Part map, *simulation*, *Trust boundary* — `previous-programs.ts` out, the reader's files in; each change written by the slice that removes or adds the file — entry: no entry

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- simulation: not found in the worktree (withdrawn or written by a slice)
- `foundations/decisions.md:682-765` D-213
- `foundations/decisions.md:4356-4376` D-386
- `foundations/decisions.md:4489-4505` D-548
- `foundations/invariants.md:1387-1396` saved-game-reader

## Passages the slice's Read names

### From `spec.md`, lines 108-111

- No identifier has left the data since version 24, so the tables start empty; a test of the data compared with the full save of version 24 confirms it. `FORMER_ACTION_ITEMS` goes, since it serves versions before 24.
- Hints and slots of the gear need no row: a hint is no thing the player loses, and a slot that is gone sends its gear to the chest under the item's own name.

**When both identifiers of a *became* row stand in one document** (two things merged into one): counts of an item and pieces add up (see *Numbers*); maps and discoveries join; of two skills or two branches of one character the one under today's identifier stays and the other is named as lost.

### From `spec.md`, lines 158-175

#### What each part does with a bad or unknown value

The base is a new game made at the given moment; the parts below are put into it.

- **Document.** An unknown extra field is passed over; a missing one counts as unreadable, and only its own part suffers. An unreadable whole part, such as the team or the chest, leaves that part as in a new game, and the report names it by its name on the screen.
- **Programs.** A lost program is named by its name. A program with an unreadable name takes the name of a new program; a name already taken is numbered as D-169 gives. An unreadable or repeated number becomes the next free one. The content revision starts at 0 (nothing remembered compares with it, D-441). With no readable program the game holds one empty program, as a new game does. The rules and groups keep their order and identities.
- **Characters.** Lost, and named, only when the archetype is unknown or unreadable; its gear goes to the pile. An unreadable name becomes the word of the archetype as its name; an unreadable generation becomes 1; an unreadable or repeated number becomes the next free one, and then no choice or outing is tied to it. Unreadable practice counts as 0 and the skill is named. A skill the archetype does not teach today is lost and named; a skill it teaches and the document lacks comes with practice 0.
- **Known by having.** The archetype of a carried character, and the tree of a skill in which it has practice or ranks, enter the Understanding if missing, since the strict load wants them and the character is proof of them.
- **Gear and pieces.** A good item in a slot it no longer fits, or in a slot that is gone, goes to the pile. A piece kept one by one whose numbers are unreadable is lost and named; so is an unknown item. In the chest, the count of such a kind follows its readable pieces. Unreadable wear counts as a new piece's.
- **Maps.** An unknown map is lost and named. A map a character completed enters the opened maps if missing.
- **Choices, hints, pace, counters.** The program choice of a character and the last used and last entered program are kept where they name a carried program, otherwise dropped in silence; hints likewise. An unreadable pace becomes a new game's. Each counter is the larger of the document's and one above the greatest number in use, by the rule of *Numbers*.
- **Numbers.** A value may pass its own check and still not bear being added to, so these rules hold everywhere the reader reckons, and the first one also in the closing of outings and the kept copy when a reset uses them:
  - *A sum* — practice paid from a loop or a run, counts of an item or of a trip position put together, pieces put into the chest — that would pass the largest safe integer stops at it. Nothing is named as lost: no player reaches such a number by playing.
  - *A number that hands out the next one* — of a character, of a program, and the two counters — is readable only up to 2^52. A greater one counts as unreadable: the thing gets the next free number, and the counter is reckoned from the numbers in use. The document's size bounds how many numbers the reader can give, so the next one is always safe.
  - A moment of the resurrection's clock from which the next one cannot be reckoned as a safe integer counts as unreadable.
- **Resurrections.** The spent uses are kept, cut to today's number; an unreadable moment of return starts the clock anew from the given moment.
- **What the player has seen on Wiedza** is kept, lowered by the entries that are gone; the entries carrying adds count as not seen.


### From `task.md`, lines 33-33

2. Przechodzą: postacie (imię, archetyp, wprawa, wyposażenie ze zużyciem, przebyte mapy, pokolenie), skrzynka z egzemplarzami, zużyte wskrzeszenia, Zrozumienie, otwarte mapy, programy z planem wyprawy i wybór programu przy postaci, pokazane podpowiedzi samouczka, tempo i liczniki numerów programów i postaci. Zła wartość jednej rzeczy zabiera tylko tę rzecz (egzemplarz, umiejętność, program), a nie całą postać. Postać o archetypie, którego gra nie ma, przepada, a jej wyposażenie idzie do skrzynki.

### From `task.md`, lines 36-36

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
