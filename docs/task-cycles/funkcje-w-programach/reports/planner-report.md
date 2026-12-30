# Planner report — funkcje w programach

**Status:** done with concerns

- Plan: .runs/task-cycles/funkcje-w-programach/plan.md
- Size report: .runs/task-cycles/funkcje-w-programach/plan-size.md — 14 slices, all fit
- Commits: none. No tracked file changed.

## Concerns

- **Two last slices, not one.** The handoff asks for the saved game's work in the last slice. The reader, its fixtures, the carrying and their tests come to more than 409 000 characters and 11 files against a limit of 375 000 and 10, so it is cut into Slices 13 and 14. Both wait for the human's sign and the merge of main, and between them the carrying tests named in Slice 13 fail. Slices 1 to 12 need neither.
- **Functions are lost, or the save is refused, on a reload before Slice 13.** Today's reader takes no unknown field. The walks of Slices 9 to 12 therefore never reload, and the branch must not reach players before Slice 14.
- **Slices 7 and 8 have no walk of their own.** Nobody can make a function before Slice 9, whose walk takes theirs over and is long.
- **Room in the slices of the view is small.** Slice 2 stands at 372 189 of 375 000 characters, Slice 7 at 358 813, Slice 10 at 357 059. The size script counts files that earlier slices make as 0 characters, so Slices 8 to 12 are really larger by those files: by estimate 10 000 to 20 000 characters. Rerun the script after Slices 7, 9 and 10, when these files exist.
- **Slices 13 and 14 are measured on the base.** The merge of main changes the files and the line ranges; rerun the script and correct the ranges after it.

## Guidelines missing or uncertain

- The table of files in `guidelines/coding-browser-module.md` lacks rows for many newer files of the view. The plan adds no rows for its new view files; whether to is for the orchestrator.
- That table marks `src/browser/view/open-rule.ts` „do not copy”; Slice 8 changes it and does not take it as a pattern.

## Order against the styleguide's order of work

The example goes environment, token values, one screen, its states. The plan keeps the order inside the view: token and icon (Slice 6), the row (7), its editing (8), the buttons and the pick (9), the second screen (10), the sentences (11), the words elsewhere (12). The simulation goes first, since every state of the row reads it.

## Reaches beyond the dispatch

- D-425 with `tests/quality/eslint-size-rules.mjs`, for the limits of functions and files.
- `.claude/skills/loop2-play/SKILL.md` and `.claude/skills/loop2-balance/SKILL.md`, in part, for the walks and for the proof of an unchanged simulation.
- `foundations/decisions.md`, D-281, an entry the task does not name: the plan adds the address of a function there.
- Two plans of earlier cycles in git history, read for their form.

## Working copies

- .runs/planner/probe — a worktree of the base, for type checks of two shapes of a rule's action. Removed with `git worktree remove --force`, then `git worktree prune`.
- .runs/planner/ — the scripts that printed ranges, measured functions and wrote the plan. Removed.

What the probe showed: widening the action of a rule with a use of a function gives type errors in 12 files (5 of the simulation, 7 of the view); a separate type for a written program touches about 22.

## Checks

- `slice_size.py`: every slice fits, two of them by ranges.
- Every path in the plan exists on the base or is made by a slice of the plan.
- Unchecked: no test, build or foundation check was run, since the plan changes none of what they check. That the composed numbers of inner rules and the expansion work was reasoned from the code, not tried.

**Unread material:**
- `.runs/orchestrator/index.md`: its first part only.
- Decisions of the task: many were opened in part, the first paragraphs or the quoted sentence. Slice 1 reads every changed one whole.
- `foundations/invariants.md` and `foundations/glossary.md`: headings and the entries on programs, rules, copies and the saved game.
- `foundations/part_map.md`: the parts browser-view and simulation, the second in part.
- The mockup images: not viewed; the plan follows the task's description of them and its three errors.
- `src/browser/sim/saved-game.ts` and the tests of the saved game: read in part.

**Searches not found or unclear:**
- No existing entry says how a carried program „(z wyprawy)” treats something shared by several programs; the plan follows question 2 of the task.
- Unclear until the merge: the cook's feeding counter, the running row without a reason, the new name of „Kopnij w łapę” and the order of the carrying steps. Slices 13 and 14 name them.

## Open questions, with proposed answers

1. May the last part be two slices? Proposed: yes; the size limit allows no other cut.
2. „Rozwiń na reguły” when the joined condition would be deeper than the program check allows (100 levels): the task does not say. Proposed, and in the plan: the button stands off with a sentence.
3. Does a function have an address of its own on Programy? The task does not say. Proposed, and in the plan: `#/programy/funkcja/{n}`, so the back button works.
4. Which number does the chronicle give when a function used several times is changed in a map run? The task does not say. Proposed, and in the plan: one entry, with the number of the first use.
5. The sentence for a function used only by an ended map run has no wording in the task. Proposed: „Nie usuniesz: używa jej zakończone przejście. Zrób „Restart” albo „Zakończ”.”

# Second pass: Slices 13 and 14 cut again after the merge

**Status:** done with concerns

- Plan and size report: the same paths as above. Head measured: 151967872. Commits: none.
- Slices 13 and 14 became Slices 13, 14 and 15. Slices 1 to 12 are unchanged, compared as text. Changed besides: the paragraph before the slices, two rows of *Coverage* and one of *Choices*.
- **13**, the reader and version 44: 8 files, 365 141 characters, fits by ranges of `tests/sim/saved-game.test.mjs`.
- **14**, the carrying of older versions, with the version number in two large tests: 10 files, 352 063 characters, fits by ranges of `tests/sim/saved-game-pieces.test.mjs`.
- **15**, the browser tests and the *Verification* of the entries: 3 files, 226 643 characters.

## Why not two slices

The guidelines every such slice reads come to 139 000 characters, so two slices have room for about 470 000 more. What remains is more than 500 000, also with one large test in each slice counted by ranges, which is all the script allows.

## Concerns of the second pass

- **Slice 13 has about 10 000 characters to spare**, and Slice 14 stands at the limit of 10 files. A further addition belongs in Slice 15.
- **Tests fail between the slices.** Slice 13 names those that fail until Slice 14. `tests/browser/screen-layout.test.mjs` fails, as since Slice 10, until Slice 15.
- **The size report calls Slices 7 to 10 and 12 too large.** They are made; their files grew while they and later slices were made. Left as written, as asked, so the script still ends with an error code.
- **The sign.** Slice 13 still says it starts after the human's sign. The message of this pass does not say it was given, and I cannot take it as given.

## What the code showed

- The number 43 stands in `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs` and also `tests/sim/saved-game-dish.test.mjs`, which nobody had named. `tests/sim/saved-game-fed.test.mjs` holds none, so it left *Change* and stands in *Checks*.
- `src/browser/sim/program-functions.ts` left *Change* of Slice 13: the bound and the way back from a composed number are there already. If the reader needs more of it, the executor says so.
- The points the merge report calls reconciled are no longer asked for. Every addition the orchestrator wrote into the Goals is kept, those on `tests/browser` and on *Verification* in Slice 15.
- My additions: a sentence in D-386, which says what the load admits, in Slice 14; in the walk of Slice 15 the reload and the back button on the address of a function, the phone measure and the folded running row, which earlier reports leave unchecked.

## Checks of the second pass

- `slice_size.py`: Slices 13, 14 and 15 fit.
- Every path they name exists or is made by them. Ranges of `foundations/` were computed from the headings of the current files.
- Unchecked: no build, test or foundation check was run.

## Working copies of the second pass

- .runs/planner/ — a copy of the plan before this pass and the script that wrote the new slices. Removed.

**Unread material:**
- `reports/merge-report.md` was read whole; the reports of Slices 3 to 12 and their reviews only in the lines that name Slice 13, Slice 14, the saved game or a reload.
- `src/browser/sim/saved-game.ts`, the carrying files and their tests: read in part, by headings, keys and version numbers.
- The *Verification* of the entries Slice 15 corrects: not read.

**Searches not found or unclear:**
- Whether the other browser tests stay green with a function in `tests/browser/known-game.mjs` is not known; Slice 15 runs them.
