# Handoff: executor of slice 7

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`; your slice starts at its present head. Dependencies are installed (`npm ci`).
- Your directory for working copies: `.runs/executor-7/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-7-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Make slice 7 of the plan. Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a slice, or the retry of a slice"; a file it names, only when the step that names it comes. Boundary: this slice and nothing more; commit your work by path in this repository's commit style and leave the worktree clean. Questions go to the orchestrator, never to the human.

`cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Every path you edit lies under the worktree above; the main checkout `the repository's main checkout` outside `.runs/worktrees/` is another session's. Every scratch file stands in your directory for working copies.
- Write your report file yourself at the path above: the cycle's scripts read it, which is the case a general note against report files leaves open.
- Read what your *Read* names before you change code. `foundation_check.py` reads only files git tracks: run it after staging a new file.

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the full gate alone — not the focused tests (`npm test -- <file>`), not your walk through the running game.
- Your report holds each check with its command and exit code, for each failing test its result on your slice's base, your own-work check, **Other places that state what changed**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives them. Return your status, your commits, a one-line check result and the report's path.

## Notes of the orchestrator for this slice

- Done before you: the foundation step and slices 1-6 (head `7bdad273`): tiers and thresholds, the new branches and their effects, „Kontra” and the one rank of „Zwinny odskok”, and the paragraph of an encounter.
- Your slice crosses a trust boundary (`saved-game.ts`, `judging-cache.ts`): another agent reviews it after you.
- The tests your section names as failing until a later slice stay failing; name each with its result in your report. Any other test that fails on your head and not on your base is yours.

## Your section of the plan (word for word)

### Slice 7 — one count of the acts that erase a character's judgings, and saved-game version 22

- **Goal:** The count at a character that today counts the gear changes becomes the field
  `judgingResets`, the one count of the player's acts on Postać that erase the character's judgings (spec,
  decision 1): putting on, exchanging and taking off count one each as today; Slice 9 adds the take-back.
  The type, the new game, the gear acts, the load and the save take the new name, and the judging cache
  of the browser view reads it from the character; the cache's stored field and key version stay until
  Slice 9. `SAVED_GAME_VERSION` rises to the next number after main's, 22, and its doc comment says why
  (the shape changes here; the tiers and the numbers of the dodge branches change what the rules make).
  Written first: the name and the count in `tests/sim/gear-acts.test.mjs`, followed in
  `tests/sim/gear-pieces.test.mjs` and `tests/sim/gear-state.test.mjs`. `src/browser/sim/game.ts` stands
  at about 796 of the 800 lines of D-425: add no line to it. This slice leaves failing, until the slice
  named: `tests/sim/saved-game.test.mjs`, `tests/sim/team.test.mjs`, `tests/sim/previous-programs.test.mjs`
  and `tests/sim/saved-game-spells.test.mjs` (Slice 8); `tests/view/judging-cache.test.mjs`,
  `tests/view/judging-cache-gear.test.mjs` and `tests/view/judging-cache-record.test.mjs` (Slice 9);
  `tests/sim/saved-game-pieces.test.mjs` (Slice 10). No walk: no screen changes.
  Comments the foundation step left stale, which speak of „the count of the gear changes (D-463)” (D-463 now counts every act of the player that erases judgings): in `src/browser/sim/gear.ts`, `src/browser/sim/types.ts`, `src/browser/sim/saved-game.ts` and `src/browser/view/judging-cache.ts` (Slice 9 holds the latter too).
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/game.ts` · `src/browser/sim/gear.ts` ·
  `src/browser/sim/saved-game.ts` · `src/browser/view/judging-cache.ts` · `tests/sim/gear-acts.test.mjs` ·
  `tests/sim/gear-pieces.test.mjs` · `tests/sim/gear-state.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:38-81` One count; The saved game state ·
  Foundation entries, row 8 · `foundations/decisions.md:14031-14047` D-463 ·
  `foundations/decisions.md:3896-3948` D-206 · `foundations/invariants.md:1048-1057` save-version ·
  `foundations/invariants.md:1478-1487` judging-cache-reading ·
  `foundations/invariants.md:1428-1437` function-and-file-size · `foundations/glossary.md:338-343` gear ·
  `foundations/part_map.md:3-66` browser-view; simulation ·
  `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/coding-simulation-module.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:766-793` A change is checked in both layouts ·
  `src/browser/sim/saved-game.ts:100-165` SAVED_GAME_VERSION · `src/browser/sim/saved-game.ts:595-665` the character of the team
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts` · `src/browser/view/judging-cache.ts`
- **Checks:** the failing cases of `tests/sim/gear-acts.test.mjs` first · `npm test -- tests/sim/gear-acts.test.mjs` ·
  `npm test -- tests/sim/gear-pieces.test.mjs` · `npm test -- tests/sim/gear-state.test.mjs` ·
  `npm test -- tests/sim/gear-transfer.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 5 · Foundation entries, row 8

## Foundation entries as they stand now

The ranges of the plan's *Read* were taken before the foundation step; these current ranges hold. Read each entry whole.

- D-463: `foundations/decisions.md:14170-14198`
- D-206: `foundations/decisions.md:3896-3948`
- glossary „gear”: `foundations/glossary.md:338-343`

The rows of the plan's *Foundation entries* your section names:

- Foundation entries, row 8: D-463 (changed, heading too)

The other entries of your *Read* (invariants, part map, glossary entries not listed here) stand where the plan says.

## Passages of the task and the spec your *Read* names (word for word)

### `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:38-81`

### 1. One count at a character for what erases its judgings

The count of gear changes becomes one count of the acts of the player on the screen Postać that erase the character's judgings: putting on, exchanging and taking off a piece, as today, and taking back a rank. Each counts one. A purchase, a refused act, a return from a map run and a death count none, and the count never goes down, so buying the rank again does not bring an erased judging back. A remembered judging holds this one count, and reading it and removing it when the page opens compare the count as they compare the gear count today.

The count is no longer named after gear, in the game state and in the stored judging. The key version of the stored judging rises from 3 to 4, so a value of version 3 shows nothing (D-463).

The reason for the shape that exists, from the description of merged request #182 (merge commit `be4e9c09`), point 9: „stan gry liczy przy każdej postaci zmiany wyposażenia, które gracz robi na ekranie Postać, a zapamiętana ocena programu trzyma ten licznik i stoi tylko dopóki równa się on liczbie w grze, więc znaczek „szczelny: 12 z 12” nie przeżyje zmiany wyposażenia, także zrobionej na innym urządzeniu. […] Nie wybrałem drogi starszej reguły (strona kasująca zapamiętane oceny przy zmianie), bo znaczek zrobiony na innym urządzeniu dalej by kłamał.” The take-back keeps that reason.

Rejected:

- A second count for take-backs alone: the gear count keeps its meaning, but the game state and each stored value hold two numbers and compare two, with no difference the player can see.
- Take-backs added to the count under its present name: the smallest change, with no new version of the stored judging, but a saved key that says gear would count ranks, and renaming it later raises the saved-game version again, which discards every saved game.
- The browser view removing the stored judgings at a take-back: a judging in a browser on another device keeps standing.
- The judging holding the character's ranks and comparing them: buying the rank back would bring the erased judging back.

Cost if wrong: if something later needs the gear changes alone, splitting the count raises the saved-game version.

### 2. The saved game state: version 22 and what the load refuses

The version rises to the next number after the one on the main branch, 22 as the worktree stands. Two grounds: the count of decision 1 changes the shape, and the rows and the new numbers of the dodge branches change what the rules can make. Every document of an earlier version is refused whole as another version (D-206), so a saved character with two ranks of „Zwinny odskok” never reaches the check of shape, and nothing is migrated. As at every earlier raise, each saved game starts anew; the server keeps the replaced document as the previous save, whose programs an account with the privilege can pull (D-206, D-401).

A document of the current version is refused as `shape` where:

- a branch holds a rank and the practice of the same record does not give the level of the branch's tier — at a character of the team and at the character of a map run, a map run of an earning loop included;
- a branch holds more ranks than it has prices, the check that stands today, which follows the new data by itself;
- a turn of „Odskocz” in a combat record deals damage above 0 and the character of that map run, by the map run's own skills, bought no rank of „Kontra”.

It is admitted:

- damage of „Odskocz” of any amount from 0 where „Kontra” is bought, with a shield or without; the amount is not compared with the ranks;
- skills of a map run's character that differ from those of the team's character, as after a take-back while the map run waits;
- no new key for „Parowanie” or „Podcięcie”, since the reduction they set is in no saved state.

Rejected:

- Admitting a rank above the level of its tier: the load would take, and the game would act on, a state no rule makes.
- Admitting damage of „Odskocz” without „Kontra”, as the load does today: an effect that only a branch gives would stand with no branch, against what the load already holds for an action a branch opens.
- Refusing damage of „Odskocz” with a shield: the record holds no gear for each turn, so the one sound check covers part of the cases (the gear left holds a shield and no turn of „Załóż” stands in the encounter). It would guard no more than a line the player reads, and the load does not compare a creature's recorded damage with the shield either.
- Comparing the damage with the ranks times the damage of a rank: the load compares no recorded damage with its numbers, and a later change of that number would refuse documents of the current version.

Cost if wrong: a refusal too wide shows a player „Zapis był uszkodzony” and loses the game, so a later change that raises the level of a tier, or a threshold, past a rank a save may hold raises the version. An admission too wide lets a document written by hand show, on that player's own screen, a creature's health after an „Odskocz” that the rules would give none.

The paragraph of `guidelines/coding-saved-game.md` that lists what the load checks against the data names both new checks.

## Working copies (word for word from the cycle)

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
