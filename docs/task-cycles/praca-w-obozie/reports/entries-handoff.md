Handoff: the agent of the plan's *Foundation entries* (stage of its own; none of the rows of the variants table of `make-change`).

Delegation: the orchestrator of the task cycle, for the user.

- Worktree (work from its root): the task's worktree, branch task/praca-w-obozie, head 0fb06f6e. You commit on this branch.
- Your method, read it whole: .the-way/task-cycle/change/SKILL.md, and .the-way/task-cycle/skill/foundation_step.md (read it whole; it names the SKILL.md of each element you write an entry of).
- Frozen task: .runs/task-cycles/praca-w-obozie/task.md, the sections Decisions in play and Settlements to record (lines 191-242); read more of it where an entry needs a value.
- guidelines/testing.md (you change `decision:` comment lines of tests); AGENTS.md of the worktree.
- Your report: .runs/task-cycles/praca-w-obozie/reports/entries-report.md (the input of the cycle's scripts).
- Your directory for working copies: .runs/entries/
- You do not read cycle.md or other files of the record beyond those named here; the plan's part that binds you is copied below, word for word.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository." Remove your copies by their full paths before you return and say so in the report.

## Two questions at start
- Trust boundary: yes (src/browser/sim/saved-game.ts); you change no code.
- Operation that cannot be undone: no.

## From the plan, word for word
## Foundation entries

One agent of its own writes every entry of the table with `make-change`, before slice 1. Numbers: decisions from D-1002 on, the next free on the base; the orchestrator renumbers after the kiln task merges.

| # | Entry | Kind | From | What depends on it |
| --- | --- | --- | --- | --- |
| 1 | (new) How fast does time pass at the camp? | decision | *Decisions in play* | Slices 7, 8 |
| 2 | (new) Does work at the camp pay practice? | decision | *Decisions in play* | Slice 6 |
| 3 | (new) What does a character at the camp do, and what stops its work? — without "and the stores" and "dressing a carcass and cooking" | decision | *Decisions in play* · Settlements 3, 5, 9 | Slices 5, 6, 7 |
| 4 | (new) In what state of body does a character enter a map run? — the first sentence | decision | *Decisions in play* | Slice 9 |
| 5 | (new) When does the player learn a recipe of a dish? — only "Work at the camp discovers nothing." | decision | *Decisions in play* | Slice 6 |
| 6 | (new) How long does fuel burn in the campfire of the camp, and when does nature energy come back there? | decision | Settlements 1, 8 | Slices 4, 5, 6, 7 |
| 7 | (new) What may work at the camp take from the chest? | decision | Settlement 4 | Slices 3, 5, 6 |
| 8 | D-22, a changed first sentence and one sentence on the camp seed | decision | *Decisions in play* | Slices 2, 6 |
| 9 | simulation-randomness, held by `tests/sim/simulation-randomness.test.mjs` | invariant | *Decisions in play* | Slices 2, 6, 8 |
| 10 | D-240, "and at the campfire of the camp" | decision | *Decisions in play* | Slice 8 |
| 11 | D-240, a long catch-up shows „Przeliczam zdarzenia” | decision | Settlement 10 | Slice 11 |
| 12 | D-242, the clock runs with no character in an earning loop | decision | *Decisions in play* | Slices 8, 10 |
| 13 | catch-up-state without "the stores", held by `tests/sim/catch-up.test.mjs`, and by `tests/sim/camp-together.test.mjs` from slice 8 on | invariant | *Decisions in play* | Slices 8, 9 |
| 14 | D-560, the flint of the camp from the chest, feeding open to every character | decision | *Decisions in play* · Settlement 2 | Slices 5, 6 |
| 15 | D-503, „Zostaw co najmniej” in the details of an item of the chest | decision | *Decisions in play* | Slice 15 |
| 16 | loop clock, counts the minutes of the camp too | glossary | code of slice 8 | Slice 8 |
| 17 | D-447, the card says what the character at the camp does or why its work stops | decision | *Decisions in play* · Settlement 6 | Slice 12 |
| 18 | D-166 and D-446, the sentence that nobody works at the camp yet goes | decision | "To do" 2 | Slice 13 |
| 19 | D-246, the line of the camp in the report and the sentence above the tabs | decision | *Decisions in play* · Settlement 7 | Slice 14 |
| 20 | D-207, a save every 5 minutes of the work at the camp | decision | *Decisions in play* | Slice 10 |

D-63, D-68, D-69, D-206, D-562 and the nature energy threshold of 60 stay as they are. The glossary term "at the camp" stays: its new condition is not true yet.

**Notes for the agent of the entries.** It reads, beside the methods of its elements, `guidelines/testing.md` and `.runs/task-cycles/praca-w-obozie/task.md:191-242`, Decisions in play and Settlements to record.

- Wordings that *Decisions in play* gives are taken word for word, cut to the part the table names. New decisions stand in the section „Earning loop and time away”, except Foundation entries, row 4, in „Team, body, death and resurrection”, and Foundation entries, row 5, in „Discovery and the Understanding”.
- What the entries say beyond those wordings:
  - Foundation entries, row 3: a character with a camp program eats by its rule, one with none eats by itself; ingredients leave the chest only when the making ends, and a making starts only where its result fits in the chest; neither hunger nor an extinguished fire breaks off an action under way, the character only starts no next one.
  - Foundation entries, row 6: fuel in the campfire of the camp burns 12 times longer than on a map, so that one mage keeps one character together with the fire; nature energy comes back at the camp as on a map, from 60 satiety, and its lack is named as the reason of a stop.
  - Foundation entries, row 7: the camp takes from the chest with no reserve until the player sets „zostaw co najmniej N”, which binds the camp alone.
  - Foundation entries, row 10: the sentence reads "finds in the chest and at the campfire of the camp".
  - Foundation entries, row 11: a catch-up that takes longer than half a second shows „Przeliczam zdarzenia”, which then stands at least half a second.
  - Foundation entries, row 12: the clock runs also while no character is in an earning loop.
  - Foundation entries, row 14: at the camp the flint is one of the chest, and every character may feed the campfire there, the practice going to one that has the skill „Wytwarzanie ogniska”.
  - Foundation entries, row 15: the details of an item of the chest hold „Zostaw co najmniej”, one number for the kind, pieces included, which binds the camp alone.
  - Foundation entries, row 17: at the camp the line of the screen Postać and of the card on Siedziba says after „W obozie” what the character does, or why its work stops, and „W obozie” alone where it does neither; a character in a map run or an earning loop still shows no current action.
  - Foundation entries, row 18: above the editor of a camp program and under „Program w obozie” stands no sentence.
  - Foundation entries, row 19: one line of the camp for each character with a camp program that spent at least a minute at the camp in the absence, with what it made, its practice and how long and why its work stood, with no „Odbierz”, under the line of its earning loop; a further return before „Zamknij” adds to it, and the work of the open game does not enter it. The sentence above the tabs counts only the lines of earning loops, and with lines of the camp alone reads „Obóz pracował bez ciebie.”, or „Praca w obozie stała.” where the work of each stood the whole time.
  - Foundation entries, row 20: the open game also saves every 5 real minutes where the work at the camp changed the game state.
- Sentences of D-207, D-242, D-503 and D-560 that tests quote stay word for word; new sentences are added beside them.
- This agent, not a slice, updates every line `decision:` of an existing test that quotes a sentence it changes, in the same commit as the entry, so that the foundation check runs with no switch at each later slice. It finds them by the old words, changes comment lines alone and no assertion. The places on the base:
  - D-22: `tests/sim/encounters.test.mjs`, `gather.test.mjs`, `layout.test.mjs`, `random.test.mjs`, `saved-game-pieces.test.mjs`, `simulation-randomness.test.mjs`, whose head comment also repeats the invariant;
  - D-240: three lines in `tests/sim/catch-up.test.mjs`;
  - D-447: `tests/view/character-screen.test.mjs`, `headquarters-screen.test.mjs`;
  - D-246: `tests/view/away-report.test.mjs`, `headquarters-screen.test.mjs`, `page-headquarters-report.test.mjs`;
  - D-166 and D-446: `tests/view/camp-programs.test.mjs`. The line that quotes the sentence of D-166 that goes is removed; the line of D-446 loses its second sentence. The two cases still assert the old sentence on the screen, which stands until slice 13 removes it and changes them.
- A new or changed sentence that no test holds yet is named in *Verification* as unchecked, with a pair of examples kept only until a test of this change holds it. Slices 2 to 15 add the lines `decision:` with their tests and name in their reports each part held since.
- The return step, not this agent and no slice, takes those parts and pairs out, and corrects *Verification* of D-991, which says that no test checks work by the camp program, and of D-992, as far as tests of slices 5 to 8 hold them.
- Checks: `python -B .the-way/elements/common/foundation_check.py` with no switch, since tests that stand cite both invariants; `npm test -- tests/sim/simulation-randomness.test.mjs`; `git ls-files -z -- ':!.the-way' | xargs -0 rg -U 'Every\s+random\s+draw\s+of\s+the\s+simulation'` finds nothing, and the same with `'do\s+not\s+work\s+at\s+the\s+camp\s+yet'` finds only the comments under `src/`, which slice 13 removes.

## Running on this computer (the human's limits; they bind every agent)

- Before any test run or build, check that at least 5 GB of memory is free. Tests run in 6 processes only when at least 10 GB is free (`heavy.py --free 10`), otherwise in 2.
- `tests/quality`, `npm ci` and larger test batches always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result with a loop that checks for it, never with one fixed sleep.
- Do not run the full gate (`npm test`) on this computer; CI on the request runs it.
- Stryker runs on small fragments, at most 25 mutants at once.
- A browser: one at a time, only with at least 6 GB free, headless.
- Another session builds and tests on this computer at the same time.

Return to me the short form your method gives and the report path.
