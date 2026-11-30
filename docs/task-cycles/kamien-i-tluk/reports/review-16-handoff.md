# Handoff - reviewer of Slice 16 (stage `review-change`)

**Your stage.** A review of Slice 16 by an agent that did not make it: method `.the-way/task-cycle/review/SKILL.md` (`review-change`) - read it whole; you are read-only (no commit, no file of the product changed). **Range to review:** `8ee67cb0..a1af2366` on the branch `task/kamien-i-tluk` (the slice's base to its head). **The executor's report:** `.runs/task-cycles/kamien-i-tluk/reports/executor-16-report.md` - read it. A slice marked as a trust boundary is reviewed for crafted input at that boundary (the answer “yes” of the two questions at start). The tests the slice's *Goal* says stay failing for a named later slice are no finding of this review. Your selection of the foundation and the guidelines is the slice's *Read* below, plus what you judge the diff reaches; the guideline files of the *Read* are read whole.

**Notes of the orchestrator for this review.** (1) The risk mark is `src/browser/sim/saved-game.ts`: the version rises to 13 (the code change is the constant and its comment; the reading of the counts of blows, the mark of a broken weapon, the new items, the action `repair` among the keys of `minutesByAction` and the strike's key were written by Slices 4, 12, 3 and 15). Judge: the new document of version 13 fills every new optional branch (counts above 0, a turn that broke its weapon, the tree among the mage's skills and in the Understanding, the new items); the document of version 12 is refused as another version (D-206); the crafted cases (counts with a key that is no weapon, a weapon missing, negative, fractional, not a safe integer, at its weapon's limit, a mark that is no boolean or true on a non-strike, a strike with no target, with a rope, with the former kind) go through the real load and are refused as `shape` for the reason they name; and the invariant `save-version` (the version rises with the shape; `guidelines/coding-saved-game.md`). (2) The executor doubts the claim of the task's item 17 that a version-12 save "would never get" the new tree (`understanding.ts` `newlyRevealed`: the tree enters when the rope is newly revealed, and no version-12 game holds a rope); the raise of the version is required by the task's item 17 anyway (D-206, shape changes) - do not report the raise as unneeded; say if a comment or the test claims something false. (3) Known and owned elsewhere: `tests/view/chronicle.test.mjs`, `combat-line.test.mjs`, `gear-words.test.mjs`, `icons.test.mjs` (Slices 19, 23, 24). (4) Run StrykerJS on the changed lines if it can start now that `saved-game.test.mjs` passes (the earlier reviews could not).


**Model class asked:** strongest (opus)

**Your directory for working copies:** `.runs/review-16/`. **Your report path:** `.runs/task-cycles/kamien-i-tluk/reports/review-16-report.md`.

**Where the foundation stands.** The foundation entries of this task were written before Slice 1 (commits `3b95cc34`, `14b879ea`, `dea58c3d`); a decision named below is read as it stands now. Line ranges of the plan's *Read* into `foundations/decisions.md` are given again below as they stand now; ranges into test files and code may have moved by a few lines (the foundation step and earlier slices edited them): find a passage by its content where the numbers differ, and the current numbers hold. The tests a slice leaves failing and the foundation step's note on the `decision:` lines of tests are in the slice's *Goal*; the handoff lists no failing test of its own - the executor measures each test that fails for its slice on the slice's base, as `slice.md` gives.

## The slice, word for word from `plan.md`

### Slice 16 — The saved game's version 13

- **Goal:** `SAVED_GAME_VERSION` rises to 13: the shape changed by the new items of the backpack, the strike's kind, the counts of blows, the mark of a broken weapon, the action „Napraw” among the keys of `minutesByAction`, and the new tree, which a saved game with its actions already discovered would never get (D-195; `guidelines/coding-saved-game.md`). The document of the current version in `tests/sim/saved-game.test.mjs` is written anew in the new shape, filling each optional branch — counts above 0, a turn whose strike broke its weapon, the tree among the mage's skills and in the Understanding, the new items in the backpack, the chest and the Understanding — and the document of version 12 joins the earlier ones, refused as another version. Crafted cases refused whole as `shape`: counts with a key that is no weapon, a weapon missing, a count negative, fractional, not a safe integer or at its weapon's limit, a mark that is no boolean. `tests/sim/previous-programs.test.mjs` gains the case that a program of a document of version 13 holding the former strike is skipped and named. `tests/sim/saved-game.test.mjs` passes again (failing since Slice 3). Added in the plan review (Slice 4's report, concern 1): the closed list of combat verbs in `saved-game.ts` carries the key `strike` that Slice 4 renamed, guarded until now only by the type check; the saved-game test of this slice holds a program with the strike accepted with a weapon of the data as its target and refused with no target, with a rope as its target and with the former kind.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game.test.mjs` · `tests/sim/previous-programs.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:3918-3969` D-206 · `foundations/decisions.md:688-731` D-213 · `foundations/decisions.md:4320-4335` D-401 · `foundations/decisions.md:7452-7471` D-195 ·
  `foundations/invariants.md:1048-1056` save-version · `foundations/invariants.md:1378-1386` previous-save-programs-reader ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:45-45` To do 17 ·
  `tests/sim/saved-game.test.mjs:1074-1300` the document of the current version · `tests/sim/saved-game.test.mjs:1514-1530` · `tests/sim/saved-game.test.mjs:1839-1860` · `tests/sim/saved-game.test.mjs:3130-3160` · `tests/sim/saved-game.test.mjs:3601-3620`
- **Model:** strongest — the version and the strict reading of a document at a trust boundary.
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/previous-programs.test.mjs` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the changed files · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 15 · Slice 5

## Passages of the task the *Read* names (word for word from `task-frozen.md`)

### task-frozen.md lines 45-45

17. Wersja kształtu zapisanego stanu gry rośnie o jeden: zapis zyskuje licznik ciosów postaci, a zapis, w którym są już odkryte drzewa i czynności, nie dostałby nowego drzewa ani nowych przedmiotów tak, jak odkrywa je nowa gra (D-195); gra odrzuca zapis innej wersji (D-206); `guidelines/coding-saved-game.md`. Czytnik programów z poprzedniego zapisu (D-401, `src/browser/sim/previous-programs.ts`) przekłada dawną czynność „Uderz — patyk” na „Uderz — Patyk” czynności z celem i dopiero potem przepuszcza program przez sprawdzenie edytora, jak dziś; reszty programu nie zmienia (pytanie Q11). Przekład stoi w czytniku jako tabela z jednym wierszem, do której zadanie 11 dopisze swoje trzy dawne czynności („Zjedz — jagoda”, „Zasil — ognisko”, „Zapal — patyk”). Test niezmiennika `previous-save-programs-reader` (`tests/sim/previous-programs.test.mjs`, który dziś oczekuje `{ kind: "strikeWithStick" }` z dokładnie tą treścią) i zdanie weryfikacji D-443 („a program of every kind of action of today, as a previous save of version 9 holds it, read and appended with exactly its content”) dostają dawne „Uderz — patyk” jako rodzaj czytany po przekładzie.

## The decisions the *Read* names, with their ranges in `foundations/decisions.md` now

- D-206: `foundations/decisions.md:3918-3970` (the plan gave 3918-3969)
- D-213: `foundations/decisions.md:688-732` (the plan gave 688-731)
- D-401: `foundations/decisions.md:4320-4338` (the plan gave 4320-4335)
- D-195: `foundations/decisions.md:7493-7513` (the plan gave 7452-7471)

Also read, whole, each file and entry the *Read* names that is not a decision of the list above (guidelines, invariants by the lines the plan gives, the part map, the glossary, the code files). Where the work reaches something the *Read* does not name, read it and name the reach in the report.

## Common part of every handoff of this cycle

**Delegation.** The person who requested this cycle has delegated intermediate choices to the orchestrator (me). Nothing I answer is that person's approval. The human's only contact in this cycle is the pull request, so you ask the human nothing; a question goes to me in your report with status `questions`.

**Worktree.** Work from the root of the task's worktree, `the task's worktree`, branch `task/kamien-i-tluk`, base `71cb1f1c` on `main`. The pinned the-way is its `.the-way` (commit `6ed3cb364adedacea214d2a0df690cea32f2e72f`; verified). Read your stage's method by its path under `.the-way/task-cycle/`, whole; read a file it names, one beside it included, only when the step or variant that names it comes. Run the-way's scripts from the worktree's root as `.the-way/<path>`. Dependencies are installed (`npm ci` done). Read the product's `AGENTS.md` (it names the guidelines and skills for each kind of work).

**The task.** The frozen task is `.runs/task-cycles/kamien-i-tluk/task-frozen.md` (a copy of the task document, Polish; its `Status: ready for cycle`, approved 2026-11-29). Its sections *To do*, *Questions to settle* (S1–S4, Q1–Q13, the joint question), *Decisions in play*, *Settlements to record* and *Out of scope* bind. Reports, code comments and commit messages are in English; strings the game shows stay in Polish as the task gives them.

**The two answers at start.** (1) Trust boundary: yes — `assets/icons/**` and `assets/sprites/**` (the change adds game-icons.net icons and the pictures of the fox from a pack of free licence) and `src/browser/sim/previous-programs.ts`, `src/browser/sim/saved-game.ts` (programs and saved game from the server). Crafted input at these boundaries is to be considered. (2) Irreversible operation: no.

**Route.** Planned slices (orchestrator's judgment). No spec exists: the task leaves no open design choice. A decision-sized choice that you meet and that the task, the foundation and its sources do not settle is returned as `returned` with no code (see your method), never made silently.

**The foundation you read.** What the slice's *Read* names (above); the index of decisions `.runs/orchestrator/decision-index.md` may be used to find a decision a wider reach needs.

**Working copies.** An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Before you return, remove each working copy by its full path (a worktree with `git worktree remove --force`, then `git worktree prune`), keep in `reports/` what the report needs, and state in the report where each copy stood and that it was removed.

**Files of the cycle.** `cycle.md` and the other files of `.runs/task-cycles/kamien-i-tluk/` — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.

**The gate.** Do not run the product's full gate (`npm test`): its run is mine or CI's. Run the focused checks of the slice that your review needs (read-only, no change of the product's files) (a single test file, the type check, the linter on the files you changed). Windows, Git Bash and PowerShell are both available; before you write any script read `a note of the author's vault`.

**Your report.** Write the full report to the path named below. The file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); its name begins with your role as required. Its last parts are **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear** (each thing you looked for and did not find or found unclear, or `none`). Return to me: your status, your commits, a one-line check result naming what failed or did not run, the report's path, your questions and concerns, each reach beyond this handoff. Never start the next stage.
