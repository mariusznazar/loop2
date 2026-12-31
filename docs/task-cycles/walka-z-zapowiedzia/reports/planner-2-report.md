# Report of the planner — Walka z zapowiedzią ruchu i reakcjami zwierząt, second plan

Status: done with concerns

- Plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md`, 38 slices to make on the head e5d71eb93, 10 made slices listed.
- Size report: `.runs/task-cycles/walka-z-zapowiedzia/plan-size.md`; every slice fits.

## Checks

- `slice_size.py`: exit 0, no slice too large or unchecked. Eleven slices fit by ranges of their first file.
- Every path in *Change* and *Read* exists or is made by the slice or an earlier one; every new slice reaches Slice 34 through
  *Depends on*; two slices that change one file depend on each other; all 42 rows of the table stand in *Coverage*. Checked by a script.
- A trial of the new rules, with the new creature numbers and the swap of the maps, was patched into a built copy, and tests/sim,
  tests/view and tests/balance ran in it and in an unchanged copy of the head: 350 failing cases at the head, 448 in 93 files
  in the trial. Each failing file has one owner in the plan, and no slice before its owner has it in *Checks* as passing, but
  `tests/view/fight-effects.test.mjs` in Slice 41, whose Goal names the two cases that go on failing.
  Failures of the copies alone (no `node_modules`: the pages of the drawings and `tests/balance/fingerprint.test.mjs`) were run
  in the worktree and pass at the head, but for the two cases of `drawings-list` that Slice 31 owns.
- Not in the trial, so its owners rest on reading: the new „Podcięcie” and „Rozbłysk”, the condition „Wytrzymałość”, the new record of
  a round and the new reference programs. The trial skipped the full sweeps of the carried saves.
- A third run, with the swap of the maps alone, was stopped at its start: the trial already held the swap.
- The foundation check at the head gives 131 findings, all quotes in tests that later slices own. No build and no full gate was run.

## Concerns

1. The bars of both sides stand under the scene, not on it as `makieta-runda-*.png` draw them, because D-321 keeps the scene free of text but
   the words of the badge. Proposed answer: keep it so (Slice 42, *Choices*). Another answer changes Slice 42 and Foundation entries,
   rows 5 and 21, alone.
2. The new lines of `src/browser/sim/data/actions.ts` (763 lines of code) and `src/browser/sim/data/maps.ts` (773) stand close to the limit of 800, and other
   sessions change these files too. Each slice checks the size and reports before moving rows.
3. The measurement on the old rules already showed Las — głębiej no harder than Las and its rungs flat, and Zbocze — długi stok and
   Zbocze — kuźnia pod granią at 0 %. If the cold and the frequency of the seven maps do not suffice, Slice 9 reports it and changes nothing
   outside the task.
4. Versions 45 and 46 may be missing on `main` when Slice 18 is due. The plan says what the code and one test do then.
5. „Las — młodnik”, if it comes with the merge, goes into the last short check with the seven maps.

## Guidelines missing or uncertain

- None is missing. The styleguide has no rule on how a fight's strength is shown or on a caption at a rule; Slice 33 adds what was built.

## Order and the styleguide's example

The styleguide's example is environment and library, then values at their source, then one screen, then its states. The plan follows it in kind:
data and reading place (35), rules (36 to 38), numbers (9), drawings and looks (41, 17, 22), then the screens (42, 43, 27). It departs in that
tests of the course of a fight come in groups after the numbers, and the saved game last, since it waits for a merge.

## Reaches beyond the dispatch

- Entries found by the planner beyond the decisions in play: D-22, D-178, D-290, D-311, D-337, D-450, D-487, D-581, D-582, D-774, D-1021, the glossary on
  „combat turn” and the invariant program-rule-pick. The task makes a sentence of each untrue.
- `git fetch` in the worktree, to read what `main` holds. Reports of the executors of this cycle were read for their findings.

## Working copies

`.runs/planner-2/base`, `.runs/planner-2/trial` and `.runs/planner-2/swap` in the worktree, each an archive of the head with a copy of `dist`. Removed with
`.runs/planner-2`.

## Unread material

- `guidelines/testing.md`: read to about line 140, the rest by headings.
- `guidelines/styleguide-browser-view.md`: read in the parts on the screen of a map run, the program editor and the order of work, the rest by headings.
- `guidelines/coding-browser-module.md`: all but about its last 5 KB.
- `.claude/skills/loop2-play/SKILL.md`: by headings. `foundations/part_map.md`: searched, not read whole.
- `tests/sim/carried-documents.mjs`, `tests/sim/saved-game.test.mjs` and other long tests: by search.

## Searches not found or unclear

- „Tuning once” in the task against `AGENTS.md`, which asks no measurement before a merge: read as one quick measurement between Slices 40 and 9, with a new one
  after each corrected number, and the short check at the end.
- The task does not say whether the mage's cell follows the shown turn: read as no, by „widoczna jak dziś”.

## Open questions

None that holds the plan. Concern 1 has its proposed answer.

## Correction after the plan: version 46 and pull request 311

Status: done with concerns. Two facts from the orchestrator are in the plan; nothing else changed.

- **Version.** The saved game takes 46. Slices 18 to 21, *Coverage* and *Choices* say so, and what stood on a version 46 of another task is
  gone. Where 45 (variables in functions) is on `main`, Slice 20 takes its full document and makes its file of the fields; where it is
  not, 46 is raised from 44 and one test names 45 as missing. A game of 44 may hold ranks of „Mocne plecy”, since pull request 311 raises
  no version; Slice 20 keeps them. This replaces concern 4 above.
- **Pull request 311.** Open when looked at, at 84966356f. The merge of `main` stands in the steps of the orchestrator as step 1, after
  Slice 35 and before Slice 36, the first unmade slice that changes one of its files. The later steps are renumbered. The step names the
  twelve slices whose files it touches; the Goals of Slices 36, 44, 13 and 31 say what of it stays. In `src/browser/sim/combat.ts` it changes one
  import alone, not `backpackCap`.
- **Conflicts to expect**, from a trial merge of the head e5d71eb93 with the request (`git merge-tree`, no file of the worktree touched):
  `foundations/decisions.md` in D-379, D-495 and D-496, and `tests/view/knowledge-lines.test.mjs`. Slice 34 changes D-379 too, so that conflict will grow.
- **Ranges.** Those of `program.ts`, `run.ts`, `game.ts` and `data/skills.ts` are moved to where the merge puts them, cut at the present end of the file so that
  the size script accepts them. If the request changes again before its merge, they may shift. Ranges of
  `foundations/decisions.md` are those of the head; the plan says to find an entry by its number from Slice 35 on.
- **Check:** `slice_size.py` exits 0, every slice fits; `plan-size.md` is written anew.
- **Reach:** `git fetch origin pull/311/head`, read only. No tracked file was changed and no working copy was made.
- **Unread material:** the diff of the request was read whole for the files these slices change in the simulation, in the decisions and in
  five tests; the other files of it by name and by search for `backpackCap`.
