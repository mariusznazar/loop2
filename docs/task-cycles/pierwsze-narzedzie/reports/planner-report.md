# Planner report — pierwsze-narzedzie

- Status: done with concerns
- Plan: `docs/task-cycles/pierwsze-narzedzie/plan.md` (11 slices)
- Size report: `docs/task-cycles/pierwsze-narzedzie/plan-size.md` — every slice fits; Slice 6 fits by ranges of `tests/sim/saved-game.test.mjs`, Slice 9 fits by ranges of `guidelines/styleguide-browser-view.md`
- Base: f56b65ba595d01ba4d472c4479e0fe13dbf6bb3f; `.the-way` at a1037baf, the commit the gitlink records

## Open design choice

None found. Every entry the plan writes comes from a row of *Settlements to record*, a projected entry the task carries, or follows from them with no way to choose (see concern 1). Reserved technology choices: none — no language, library, store or place to run beyond those settled.

## What reading the code showed

- `src/browser/sim/run.ts` stands at about 784 lines of code (counted without comments and blank lines, by a small script of mine, not by ESLint) against the 800 of D-425. Slice 8 adds to the end of a gathering, so Slice 1 first moves `finishGathering` out without a change of behaviour (WAY-365; Choices, row 1). `src/browser/sim/game.ts` stands at about 789 but the plan does not touch it. The measure is an estimate: the worktree has no `node_modules`, so I did not run `tests/quality/test_function_and_file_size.py`; Slice 1's Checks run it.
- `src/browser/sim/pieces.ts` (`NUMBERED`) knows three groups of piece numbers — weapon, clothing, shield — and `rowOfKind` throws for any other. Task 10's settlement says a new kind kept piece by piece comes "samą zmianą znacznika w danych", but that holds only for a kind with the numbers of one of the three groups. A tool needs a fourth group, so Slice 2 adds it.
- `PIECE_NUMBER_BOUNDS` in `src/browser/sim/saved-game.ts` is a `Record<PieceNumberName, …>`. Adding the tool's number names therefore forces a change of `saved-game.ts` in the same slice as the names (Slice 2, trust boundary). The version does not rise there, because no item uses the names yet. The version rises in Slice 6, once the toporek row changes the shape of `Backpack` (`guidelines/coding-saved-game.md`). Today the version is 16, so 17 is the next.
- `src/browser/view/credit-lines.ts:73-77` throws when an icon of the data has no credit. So the toporek row, its icon file and its credit go in one slice (Slice 3, trust boundary `assets/icons/**`).
- `src/browser/view/gear-lines.ts` `pieceWords` falls through to the words of a weapon for any kind that is neither clothing nor a shield. Between Slice 3 and Slice 9, a toporek piece therefore shows wrong words in the pick cells and the chest list. Slice 3 walks only what it shows correctly; Slice 9 walks the words.
- The tests that quote D-380's third paragraph now stand at `tests/sim/gear-wear.test.mjs:250` and `:320` and `tests/sim/gear-combat-wear.test.mjs:215` and `:399` (the task gives 202 and 380 for the second file, from 71cb1f1c). The test of the "a bandage in a pocket or in the backpack is enough" case is `tests/sim/pressure.test.mjs:223`. The invariant case of `action-duration-minimum` is `tests/sim/skills.test.mjs:295`.

## Answer to *Questions carried to cycle*

The balance instrument gives a kind kept piece by piece, when a flag (`--chest`, `--gear`) or a campaign names it, as `pieceOfKind`: the kind's numbers and no wear (`balance/engine.mjs:27`, `:98-110`, `:177-183`). In the mode `progression` the stock comes out of manual runs of the game (D-477), so a toporek the stock holds is a piece made by the game's own draw. This is the same treatment the weapons' pieces get after task 10. The plan changes no instrument code. Slice 10 checks agreement with a case in `tests/balance/agreement.test.mjs`.

## Concerns

1. **Entries beyond the task's list.** The task's *Decisions in play* do not name D-469 or D-471. The plan changes D-469's *Verification*, which says "one of the three" groups of numbers, and its first paragraph, which lists the kinds kept piece by piece; it also changes D-471's sentence on wear ("the blows or the minutes it has already borne"), so that the uses of a tool count too. I judged these no open design choice: D-469 is a projected entry the task carries (*Decisions in play*, last bullet), and both changes only state what *To do* 2 settles, with no alternative. If the orchestrator reads them as entries needing a decision, they come back as a question.
2. **The styleguide does not fit a slice whole.** `guidelines/styleguide-browser-view.md` holds about 208 000 characters (about 83 000 tokens), and `guidelines/testing.md` about 99 000 (about 39 000 tokens). Together they nearly fill the 150 000-token limit of a slice. Slice 9 changes the styleguide, so its Read names the four rules it touches by range (the screen Postać 1203-1367, the body row 1762-1946, „Skrzynka” and the chronicle 2033-2097, the order-of-work example 2272-2279), and the script accepts this as "fits by ranges".
   - Slices 3 and 5 touch files of `browser-view` but change no user interface: an icon file, a credit row, and tests that list items. Their Read omits the styleguide. This departs from "each guideline file whole", which `product-guidelines/reading.md` asks only for work that changes a user interface; my reading is that these slices do not.
   - Slice 7 changes the words of reasons the program panel shows, which come from the simulation (`src/browser/sim/program.ts`). Its Read also omits the styleguide.
   - The orchestrator may add the styleguide to any of these slices; a slice named that way would then report too large.
3. **Some named test files are guesses.** The tests that list items and break when the toporek row is added (Slices 4 and 5: `data.test.mjs`, `discovery.test.mjs`, `gear-state.test.mjs`, `program-editor.test.mjs`, `gear-rule-panel.test.mjs`, `gear-editor.test.mjs`) were found by searching for the items of the catalog, not by running the tests. Some may pass unchanged, and another test may fail. Each executor reports any test that fails on its base outside its Goal.
4. **Guideline changes.** Slice 2 changes `guidelines/coding-saved-game.md` (the tool's numbers and bounds), Slice 6 changes `guidelines/testing.md` (the version rows of the table of trust boundaries), Slices 1 and 8 add rows to `guidelines/coding-simulation-module.md`, and Slice 9 changes the styleguide. Each names the method of its guideline in Read. The rows of `testing.md` for `saved-game.ts` and `previous-programs.ts` name versions and case names that a raise of the version makes stale; no rule of the guideline says this, it follows from the pattern of the rows.
5. **Walks.** Slices 3, 7 and 8 change what the running product shows and walk it themselves. Slice 9 takes over what Slice 3 leaves (piece words) and what Slice 8 leaves (the entry „Toporek pękł”). Each walking slice reads `.claude/skills/loop2-play/SKILL.md`.
6. **Slice 11 tuning.** Slice 11 may change `src/browser/sim/data/maps.ts`, and the decisions that name a map's numbers (D-398, D-388 and others) are not in its Read. If the measurement asks to change a map, the executor is to stop at any number a decision names, as D-449 gives (D-449 is in its Read).
7. **No commands of the product run here.** Without `node_modules`, no command of the product ran in this worktree. All line counts and file sizes are from reading.

## Choices taken (copied in the plan's *Choices*)

There are 12 rows. Those that carry words or numbers into a slice's Goal:
- **Draws (row 3):** like the club's — minutes width 4 and bonus 1, uses width 6 and bonus 2.
- **Load bounds (row 4):** from 1.
- **Identifier and name forms (row 5):** `hatchet`; „toporek”, „toporki”, „toporków”.
- **Save version (row 6):** 17.
- **Words of a tool piece (row 7):** „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej”; in the line of the gear of a map run, „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)”.
- **Lines of the pockets on the screen Postać (row 8):** after „Nogi”.
- **Break (row 10):** one new event of the simulation in the minute the gathering ends.

## Relation to the styleguide's order-of-work example

The example (`guidelines/styleguide-browser-view.md:2272-2279`) orders environment, then values, then one screen, then states. This change adds no environment, library or token value. The view work is one slice (Slice 9), which comes after the simulation it shows. The example is followed as far as it applies: no new role, token or shared control.

## Guidelines found missing or uncertain

- The styleguide has no rule for a new kind of piece numbers. Its lists of words by kind are closed: weapon, clothing, shield (rule „The screen Postać”, about lines 1279-1290; „Skrzynka”, about 2049-2057). Its sentences „nie ma go też kieszeń” and „kieszenie liczby ciosów nie mają” contradict *To do* 9. Slice 9 changes them, as *To do* 9 asks.
- `guidelines/coding-browser-module.md` has no rows for `gear-lines.ts`, `character-gear.tsx` and some other view files. A subagent reported this; I did not check it.
- `guidelines/testing.md` names no command that runs several test files at once. Checks name one `npm test -- <file>` per file.

## Reaches beyond the dispatch

- `foundations/decisions.md:854-872`, D-425 — the threshold of the size rule, needed for the move slice that WAY-365 asks for.
- `foundations/decisions.md:13632-13681` (D-481) and `13587-13598` (D-462) — read in passing in the region of the gear decisions.
- D-289, D-293 and D-363 are named in Slice 5's Read. They were in the dispatch.
- `foundations/environment_facts.md:265-275` and `:421-425` — the form of a game-icons title fact, for Slice 3.
- `.the-way/product-guidelines/reading.md` (lines 1-60), for which guidelines a slice reads; `.the-way/task-cycle/slice_size.py` (lines 1-80), for its limits.
- Code read for cutting slices: `src/browser/sim/run.ts` (lines 120-279 and 680-790), `program.ts` (455-509 and 680-759), `items.ts` (1-236), `pieces.ts` (20-184), `skills.ts` (`actionMinutes`), the bounds and `piece` function of `saved-game.ts` (700-760), `credit-lines.ts` (60-90), and the gear handling of `balance/engine.mjs`, plus searches over tests.
- Explore subagents read the styleguide, `coding-browser-module.md`, and `testing.md` lines 181-510 (see Unread material).

## Working copies

My working directory was `.runs/planner/` under the worktree. It held two index files of the headings of `decisions.md` and `invariants.md`, two small scripts (one counting code lines, one renumbering slices) and the outputs of the size script. I removed it with `rm -rf` on its full path; nothing remains. The last size output is kept as `plan-size.md`. I made no worktree or clone.

## Unread material

- `guidelines/styleguide-browser-view.md`: I read lines 2070-2129 myself; an Explore subagent read the whole file and reported the rules, line ranges and quotes I used. This is not my own whole reading.
- `guidelines/coding-browser-module.md`: read only by the same subagent.
- `guidelines/testing.md`: I read lines 1-180; lines 181-510 were read by a second subagent, which reported the rule headings and the one-file command.
- `.claude/skills/loop2-balance/SKILL.md` and `.claude/skills/loop2-play/SKILL.md`: not read; they are named in the Read of the slices that use them.
- `task.md`: read whole. All decisions, invariants, the part map and the glossary that the dispatch names: read whole by identifier. `guidelines/coding.md`, `coding-simulation-module.md`, `coding-content-data.md`, `coding-saved-game.md`, `coding-balance-instrument.md` and `src/browser/AGENTS.md`: read whole.

## Searches not found or unclear

- No sentence in the guidelines says which tests to update when a new item enters the data; I found them by searching the tests for the items of the catalog.
- The name of the toporek's icon page on game-icons.net is left to the executor of Slice 3. I did not look it up, and I did not take an author or title from memory.
- `tests/view/program-editor.test.mjs`, `gear-rule-panel.test.mjs` and `gear-editor.test.mjs`: unclear whether they list all items, so they may not fail (concern 3).

## Questions still open

None that block the plan. Concerns 1 and 2 above carry proposed answers for the orchestrator to confirm.
