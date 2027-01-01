# Planner report — Las — wykrot

Status: done with concerns

- Plan: `.runs/task-cycles/mapa-z-miesem/plan.md`, 17 slices, 27 foundation entries.
- Final size report: `.runs/task-cycles/mapa-z-miesem/plan-size.md`, exit code 0, every slice fits, five of them by ranges of
  one file. The tightest is Slice 2, with about 149 200 of 150 000 tokens.
- `.the-way` stands on the pinned commit `05c7b2724b8d246d007518ad38d3e955c977fef8`.
- Not run: no test, build, measurement or browser. The plan changes no product file, and the ranges and counts in it come from
  reading.

## Questions carried to cycle, the first step

The task was compared with the base by reading: the numbers of the decisions, the version of the saved game (48), the numbers
of the wolf and the places in the code named in *Context*. I found no difference that changes how the game plays. One sentence
does not fit the rules of the instrument, the first question below; it concerns a measurement, not the play.

## Open questions, each with a proposed answer

1. **"Wyniki dotychczasowych map się nie zmieniają" (To do, 10 and question 11) cannot hold for the cook on „Las —
   rozstaje”.** „Las — wataha” opens the new map, which the cook measures, so by D-448 the cook measures „Las — wataha” too.
   It stands before „Las — rozstaje” in the data, so by D-438 and D-982 the cook takes his practice and his stock there from
   it (`charactersOf` in `balance/counted-programs.mjs`: `measuring` and `takenBefore`). I read this from the code and did not
   run it. The results of the mage and of the craftsman do not move. Proposed answer, which the plan follows: accept it, say
   it in the description of the request, and leave the instrument alone. What it costs: the result noted for the cook on „Las —
   rozstaje” (86 % in the skill of the balance) is measured again at the end of the project. The other way: a rule that keeps
   the old result, with a changed D-438 or D-982, one more slice of the instrument, and an exception to explain at each later
   map of the cook.
2. **The version of the saved game.** The handoff gives 49 to another session and 50 to this change. A version cannot be
   raised over one that is missing, so Slices 15 and 16 wait until 49 is on `main`. Proposed answer: wait, since everything
   else can be done before; if this change is ready first, the orchestrator agrees with that session that this one takes 49.

## Reaches beyond the dispatch

- Decisions that the task does not name and that hold a changed name or rule: D-443 („Idź — wędrowcy”; the targets of „Nakarm”
  come from a property of the things), D-368 („Idź — wędrowcy”, the words of the end window), D-450 (what the explanations of
  the needs say of a dish, where the stew under health is missing). They stand in *Foundation entries*, rows 24 to 26, marked
  as reach; without them the foundation says what the game no longer does.
- `.claude/skills/loop2-scene-art/SKILL.md` and its copy under `.agents/`: they name „Idź — wędrowcy”. Slice 14 changes them.
- `guidelines/styleguide-browser-view.md`: seven lines name the wanderers as the general word. Slice 7 changes them.

## Guidelines

None is missing for a part the change touches. Uncertain: whether a slice that changes only tests under `tests/view/` has to
read the styleguide whole. `AGENTS.md` asks it before any file of the part, so Slices 11 and 12 read it; Slice 1, which
changes there quotes and names alone, does not, so as to stay one slice.

## Order

The styleguide's example goes from the environment and the library to the values in the source, then one screen, then its
states. Nothing of the first two is new here: no library, no token. The pictures and the data come first (Slices 1 to 5),
then the scene (6), the screens with their states (7 to 9), the lists of the tests (10 to 12), the balance (13 and 14), the
saved game (15 and 16) and the walk (17). The balance stands late because its programs need the whole map, and the saved game
last because its version waits for `main`.

## For the executors' judgment

- The fingerprint of the balance instrument relies on the rows of the maps being written literals, which the new table of rows
  in `map-rows-cook.ts` has to stay.
- Which lists of the tests fail after Slices 3 to 5 was found by searching the names of the neighbouring maps and things, not by
  a run, so the lists in the Goals may miss a file; the Goal of Slice 10 says what to do then for the simulation, and the full
  run on GitHub shows the rest.

**Unread material:** none of what the handoff names. Read only in part, by search: `balance/progression.mjs`,
`src/browser/sim/saved-game.ts` and the large test files that the plan names by ranges.

**Searches not found or unclear:** none.

## Working copies

All stood in `.runs/planner/` of the worktree: extracts of decisions, the plan of an earlier cycle taken from git history, and
the scripts that found the ranges and composed the plan. The directory was removed before the return. No worktree was made.
