Status: done with concerns

# Planner report — odrzucony-zapis-bez-utraty

- Plan: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` — 12 rows of *Foundation entries*,
  19 slices, 13 choices.
- Size report: `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan-size.md` — the last run of
  `python -B .the-way/task-cycle/slice_size.py`, exit 0: every slice fits; Slices 3, 4, 6 fit by
  ranges of `tests/sim/saved-game.test.mjs`, Slice 15 by ranges of `tests/http.test.mjs`, Slice 16
  of `tests/account-api.test.mjs`, Slice 17 of `tests/view/game-saver.test.mjs`. The largest reads
  are Slices 19 (143 186 estimated tokens), 13 (141 072), 17 (137 550), 14 (135 709) and 12
  (134 763).
- Open design choice: none found. Reserved choice: none (no new language, library, store or place
  to run).

## The plan in short

Foundation step first (rows 1–10 of the table): D-213, D-386, the new invariant of tolerance,
D-399, `previous-save-slot`, the glossary term "previous save", D-206, D-204, and the entries the
WAY-33 search of those rows finds (row 9: decisions whose *Verification* holds a refusal the trim
drops — D-58, D-64, D-120, D-140 found so far; row 10: entries saying only a higher version or a
reset moves a save — D-210, D-401, D-402 to look at). Row 11 (D-425, conditional) is Slice 9; row 12
(the coding guideline of settlement 6) is written in its place by Slice 2.

Slices: 1 the rule "Trust boundaries" (*To do* 9, 10) · 2 the shared checking functions,
`checkAction` exported, part map, coding guideline, comments of *To do* 6 · 3 the current document
written out and a small document per version · 4 the matrix of bad numbers from a table · 5 the
trim of the load and the saved-game guideline · 6, 7, 8 the test files that expected refusals that
went · 9 D-425 if `saved-game.ts` falls under 800 lines of code · 10, 11 the test of the new
invariant and the hardening of the simulation · 12, 13 the view lines · 14 database · 15 route ·
16 account client · 17 saver · 18 game view and state store · 19 page.

Risk `trust boundary`: Slices 2, 5 (the load), 14, 15 (`src/server/**`), 16 (`account-api.ts`, as
the handoff orders) and 17, 18, 19 (the marker, as the handoff orders).

## Item 3 of the task: the count of places to harden

15 places, the task's list in *Context*, in 13 files: 9 of the simulation (`gear.ts`, `trip.ts`,
`gathering.ts`, `loot.ts`, `character.ts` where `backpackCap` stands, `game.ts`, `skills.ts`,
`wear.ts`, `body.ts`) and 4 of the view (`chest-lines.ts`, `gear-lines.ts`, `end-window-lines.ts`,
`body-row.ts`). Three more view places already bear a state above the limit and are left:
`away-report.ts:182` (`>=`), `character-skills.ts:127` (`costs[rank] ?? null`) and
`headquarters.tsx:331` (prints "16 / 15", no negative number). The plan holds them in four slices
(10–13); I see no need for a split by the human.

## Choice of the wire form of the marker (handoff, step 4)

Choice 1: optional field `afterRefusedLoad` in the body of `PUT /api/saved-game`, sent only as
`true`; the server accepts exactly the three fields or the three plus that field, a boolean, and
reads a missing field as `false`. A required field was rejected because a tab left open across the
deployment would get 400 on every save. Choices 2 and 3 settle when the browser marks (every
request until one is stored, after every refused load, the kept state of D-211 included) and the
single move in the transaction.

## Order against the orchestrator's guidance and the styleguide's example

- Departure from the guidance (Choice 7): `guidelines/testing.md` first, because each later slice
  reads it and the rule "Trust boundaries" is about 55 of its 108 KB, so every later slice reads
  less; the rewrite of `tests/sim/saved-game.test.mjs` (Slices 3, 4) before the trim, so the trim's
  test slice (6) reads a file about 1 900 lines shorter; the comments of *To do* 6 in Slice 2.
  Note: `slice_size.py` measures the files at the base, so the sizes it reports do not show these
  savings.
- The styleguide's example "Plan of a user-interface change" (environment, values, one screen,
  states) does not apply: no slice changes a user interface, token, stylesheet or control.

## Guidelines found missing or uncertain

1. `AGENTS.md` asks every agent to read `guidelines/styleguide-browser-view.md` (164 000
   characters, about 66 000 estimated tokens) before changing any file of `browser-view`, a user
   interface or not; `.the-way/product-guidelines/reading.md` ties the styleguide to a change of a
   user interface. I followed `AGENTS.md`: 7 browser slices (12, 13, 16–19) each read it, and it is
   why the browser marker work is split into four slices (16–19). This is a finding to hand back,
   not something to fix in this cycle.
2. The part map does not list `src/browser/account-api.ts` as a trust boundary, but the handoff
   does. I marked Slice 16 as the handoff orders.
3. `guidelines/coding.md`, "Size of a function and a file", gives no way to measure a file under
   the threshold. I counted lines of code with ESLint's `max-lines` set as in
   `tests/quality/eslint-size-rules.mjs` (see Working copies). At the base: `saved-game.ts` 1 639,
   `database.ts` 793, `game.ts` 787, `programs.ts` 780, `account-routes.ts` 775. Choice 11 explains
   why no move slice is needed and tells a slice to stop if it would pass 800.
4. `guidelines/coding-saved-game.md`, "Wersja podnoszona razem z kształtem", says the previous
   documents stay in the test. After Slice 3 that means a small document per version; Slice 5
   brings the guideline in line.
5. `stryker.config.json` lists the simulation's test files by name
   (`tests/quality/test_mutation_test_selection.py`), so Slices 2, 5 and 10 register their new
   files, and Slice 7 removes a file it empties.

## Reaches beyond the dispatch

- `.the-way/elements/common/way_of_working.md` "Reading the foundation", `.the-way/product-guidelines/reading.md`,
  `.the-way/task-cycle/skill/foundation_step.md`, `.the-way/task-cycle/slice_size.py` (docstring),
  `.the-way/task-cycle/handoff_rows_check.py` (docstring): the rules of the plan's form and its
  checks.
- `.the-way/product-guidelines/testing/template.md:184-209`: the passage *To do* 10 quotes.
- Decisions not named by the handoff, found while checking which refusals of the load other
  decisions bind: D-58 (6690–6698), D-64 (7092–7108), D-120 (lines naming the load), D-140, D-214,
  D-221, D-241, D-252 (its first paragraph). Ranges of D-117, D-145, D-177, D-189, D-219, D-351,
  D-379 and D-494 were located for the slices' *Read*, not read.
- Invariants read whole beyond `previous-save-slot`: simulation-isolation, simulation-inputs,
  account-client-requests, account-client-outcomes, nature-energy-range, trip-transfer,
  trip-run-end, trip-plan-progress, player-save-isolation, saved-state-http-exchange, save-version,
  resurrection-renewal, death-settled-once, cross-part-imports, previous-save-programs-reader,
  function-and-file-size.
- Code: `src/browser/view/game-saver.ts` whole; the passages of `state-store.ts` and `game-view.ts`
  that hand on `afterConflict`; `src/server/account-routes.ts` (`saveFields`, the PUT route);
  `src/server/database.ts` (`SaveRequest`, `writeSavedGame`, `movePreviousSave`);
  `stryker.config.json`; `tests/quality/test_mutation_test_selection.py`;
  `tests/quality/eslint-size-rules.mjs` (head); `tests/quality/test_function_and_file_size.py:90-115`;
  `.claude/skills/loop2-play/SKILL.md:405-475` (its rules of `earningLoop` all stay, since they
  only compare fields of one document); outlines and excerpts of the test files the slices change.

## Working copies

- `.runs/planner/` in the task's worktree held `index.md` and `sections.md` (output of
  `decision_index.py`), `sizes.mjs` (a script that counts lines of code with ESLint, run with the
  `node_modules` of the main checkout `the main checkout of the repository`, reading the worktree and changing
  nothing in the main checkout) and `size.md` (an early size report). The whole directory was
  removed before returning.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–400, 675–834 and 1739–1763 (roles, values,
  focus, contrast, the start of "States of shared controls", the rules on faults, sources and the
  kitchen-sink page, Examples). Lines 401–674 and 835–1738 were not read: they are rules of look,
  layout and single screens, and no slice changes a user interface.
- `src/browser/sim/saved-game.ts`: read 110–669, 1680–1740, 1985–2055 and searched for every
  check against data; the rest only through its list of declarations.
- The hardening files of item 3 (`gear.ts`, `trip.ts`, `gathering.ts`, `loot.ts`, `game.ts`,
  `skills.ts`, `wear.ts`, `body.ts`, `chest-lines.ts`, `end-window-lines.ts`, `gear-lines.ts`,
  `body-row.ts`): searched and measured, not read.
- `src/browser/sim/programs.ts`: list of declarations and lines 44–50, 271–275.
  `src/browser/view/app.ts`: lines 76–320. `src/browser/account-api.ts`: lines 100–130 and
  240–540.
- `tests/sim/saved-game*.test.mjs` and `tests/sim/previous-programs.test.mjs`: lists of cases and
  excerpts only.
- Decisions D-07, D-73, D-96 and D-104: their binding sentences from the index, not the whole
  entries; the plan changes none of them.
- Invariants whose *Part* names a touched part but that have nothing to do with loading, saving or
  their tests (rules of the map run, accounts, mail, deployment): not read.

## Searches not found or unclear

- The "Minor findings" of correction 1 in PR #218 were not opened. Slice 2 works from the task's
  own wording of *To do* 6.
- The task's line anchors come from `main` 4ab88401. At the base some have moved: `chest-lines.ts`
  has 68 lines and the share of the chest is computed at line 67, not 72.
- Whether the refusals tied to D-221 (a death not settled), D-241 (an earning loop whose map run
  has ended), D-214 (the marks of a map run) and D-490 (a loop on a map its character completed)
  are an agreement of fields of one document (kept) or a rule of today's game (dropped). My reading
  is kept, because each compares fields of the same document and reads no game data; Slice 5 weighs
  them against the new D-213.
- D-252's principle for when a business event needs a log line is not clear from its first
  paragraph, so Choice 8 records "no event" and the way rejected.
- Whether the phrase "the first save after a refused load" needs a glossary entry is left to the
  WAY-95 search of the foundation writer.
- *To do* 7 names four test files. Three more also hold refusals that go away:
  `saved-game-spells-cast.test.mjs`, `weapon-wear.test.mjs` and `team.test.mjs` (it quotes the
  D-386 sentence on a lowered number of uses). The plan includes all three (Slices 7, 8).

## Concerns and open questions, with proposed answers

1. Row 9 and row 10 of *Foundation entries* change decisions outside the task's rows: the
   *Verification* of D-58, D-64, D-120 and D-140, and the "only" passages of D-210, D-401 and
   D-402. Proposed: they follow directly from *To do* 2 and settlements 4 and 5, so the foundation
   writer makes them as consequences of its WAY-33 search. This is no open design choice. It
   becomes a WAY-30 question only if the writer finds one that changes the meaning of a binding
   sentence.
2. Walk (WAY-406) for Slices 12 and 13: the changed view text shows only for a saved state above a
   data limit, which ordinary play does not reach. Proposed: no walk. If the orchestrator wants one,
   it can add it to Slice 13 with a composed state (`.claude/skills/loop2-play/SKILL.md`, "Build
   the state…").
3. Slice 9 will very likely only measure (1 639 lines of code at the base; the trim is unlikely to
   reach 800). Choice 13 keeps it as its own small slice, so settlement 8 has an owner.
4. Choice 9 assumes the foundation step keeps, word for word, the quoted sentences of D-206 and
   D-204 that stay true. If it rewrites them, foundation-check failures appear in test files no
   slice owns: `tests/sim/previous-programs.test.mjs:397`,
   `tests/view/previous-save.test.mjs:397,487` and the D-206 quotes of
   `tests/view/account-screen.test.mjs`. The orchestrator then gives those an owner.
5. The full gate, `npm test`, is left to the orchestrator. Each slice's *Checks* runs one test file
   at a time, plus the foundation check where the slice writes or changes a `decision:` line.
