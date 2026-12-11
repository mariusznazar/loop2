# Handoff: executor of slice 9

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`; your slice starts at its present head. Dependencies are installed (`npm ci`).
- Your directory for working copies: `.runs/executor-9/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-9-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Make slice 9 of the plan. Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a slice, or the retry of a slice"; a file it names, only when the step that names it comes. Boundary: this slice and nothing more; commit your work by path in this repository's commit style and leave the worktree clean. Questions go to the orchestrator, never to the human.

`cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Every path you edit lies under the worktree above; the main checkout `the repository's main checkout` outside `.runs/worktrees/` is another session's. Every scratch file stands in your directory for working copies.
- Write your report file yourself at the path above: the cycle's scripts read it, which is the case a general note against report files leaves open.
- Read what your *Read* names before you change code. `foundation_check.py` reads only files git tracks: run it after staging a new file.

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the full gate alone — not the focused tests (`npm test -- <file>`), not your walk through the running game.
- Your report holds each check with its command and exit code, for each failing test its result on your slice's base, your own-work check, **Other places that state what changed**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives them. Return your status, your commits, a one-line check result and the report's path.

## Notes of the orchestrator for this slice

- Done before you: the foundation step and slices 1-8 (head `39bb8013`): the count at a character is `judgingResets`, the saved-game version is 22; the judging cache of the browser view still stores the field `gearChanges` under key version 3 — your slice renames it and raises the key version to 4.
- Your slice crosses a trust boundary (`judging-cache.ts`): another agent reviews it after you.
- Your report has a section headed "Own-work check".

## Your section of the plan (word for word)

### Slice 9 — the take-back of a rank, which erases the judgings, and judging-cache version 4

- **Goal:** `takeBackBranch(state, characterId, branchId)` in `src/browser/sim/skills.ts`, used as
  `buyBranch` is, removes the last bought rank of a branch: it changes nothing where a purchase is closed
  (D-200), where the character or the branch is unknown, or where no rank is bought; otherwise the points
  of that rank return (spent points are counted from the ranks held), a branch left with no rank has no
  entry among the ranks, and the character's count `judgingResets` (Slice 7's field of the acts that
  erase its judgings) rises by one. A purchase counts none and the count never falls. A map run going on
  or waiting keeps the skills of its start, so „Restart” after a take-back starts with the rank, and the
  next map run, the next of an earning loop included, without it; a program rule with the action of a
  branch no longer bought stays and gives the reason „gałąź niewykupiona”. The judging cache stores the
  count under the new name in a value whose key version is 4, so a value of version 3 shows nothing.
  Written first: the new `tests/sim/take-back.test.mjs`; follow the cache's form in the three tests of the
  judging cache, which pass again here, with a case in which a take-back erases a remembered judging and a
  repurchase does not bring it back. The table of trust boundaries of `guidelines/testing.md`, which
  describes the cases of the judging cache by the count of gear changes and by key version, names the new
  count, the new version and the new cases. No walk: the control is Slice 11.
- **Change:** `src/browser/sim/skills.ts` · `src/browser/view/judging-cache.ts` · `tests/sim/take-back.test.mjs` ·
  `tests/view/judging-cache.test.mjs` · `tests/view/judging-cache-gear.test.mjs` ·
  `tests/view/judging-cache-record.test.mjs` · `guidelines/testing.md`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:97-99` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:38-54` One count ·
  `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:90-96` Units ·
  Foundation entries, row 1 · Foundation entries, row 7 · Foundation entries, row 8 · Foundation entries, row 9 ·
  Foundation entries, row 10 · `foundations/decisions.md:7884-7907` D-200 ·
  `foundations/decisions.md:13732-13781` D-440 · `foundations/decisions.md:13782-13835` D-441 ·
  `foundations/decisions.md:14031-14047` D-463 · `foundations/decisions.md:10727-10791` D-289 ·
  `foundations/invariants.md:226-235` simulation-inputs · `foundations/invariants.md:1478-1487` judging-cache-reading ·
  `foundations/glossary.md:308-313` judging · `foundations/part_map.md:3-66` browser-view; simulation ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:766-793` A change is checked in both layouts ·
  `foundations/decisions.md:11096-11140` D-310
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/view/judging-cache.ts`
- **Checks:** the failing tests of `tests/sim/take-back.test.mjs` first · `npm test -- tests/sim/take-back.test.mjs` ·
  `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/gear-acts.test.mjs` ·
  `npm test -- tests/view/judging-cache.test.mjs` · `npm test -- tests/view/judging-cache-gear.test.mjs` ·
  `npm test -- tests/view/judging-cache-record.test.mjs` · `npm test -- tests/view/judging-cache-page.test.mjs` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7 · Foundation entries, row 1 · Foundation entries, row 7

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Cofnięcie stopnia na ekranie Postać kasuje wszystkie oceny tej postaci na każdej mapie, jak zmiana wyposażenia. — entry: D-440

## Foundation entries as they stand now

The ranges of the plan's *Read* were taken before the foundation step; these current ranges hold. Read each entry whole.

- D-200: `foundations/decisions.md:7903-7925`
- D-440: `foundations/decisions.md:13868-13920`
- D-441: `foundations/decisions.md:13921-13974`
- D-463: `foundations/decisions.md:14170-14198`
- D-289: `foundations/decisions.md:10861-10925`
- D-310: `foundations/decisions.md:11230-11274`
- D-492: `foundations/decisions.md:8124-8140`
- glossary „judging”: `foundations/glossary.md:308-313`

The rows of the plan's *Foundation entries* your section names:

- Foundation entries, row 1: D-492 (new, take-back of a rank)
- Foundation entries, row 7: D-440 (changed)
- Foundation entries, row 8: D-463 (changed, heading too)
- Foundation entries, row 9: D-441 (changed, *Rationale*)
- Foundation entries, row 10: D-200 (changed)

The other entries of your *Read* (invariants, part map, glossary entries not listed here) stand where the plan says.

## Passages of the task and the spec your *Read* names (word for word)

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:97-99`

4. Gracz cofa ostatni wykupiony stopień gałęzi przyciskiem „Cofnij” przy tej gałęzi na ekranie Postać, zawsze wtedy, gdy gra pozwala kupić stopień (D-200): przy postaci w obozie, przy postaci w pętli zarobkowej i przy postaci przejścia ręcznego, które czeka w pauzie albo skończyło się i czeka na „Restart” albo „Zakończ”; gdy przejście ręczne trwa, gra cofnięcia odmawia, jak odmawia kupna. Postać odzyskuje punkty, które ten stopień kosztował, bez innego kosztu. „Cofnij” to zwykły wspólny przycisk obok „Kup”, zawsze obecny przy każdej gałęzi, nieczynny przy gałęzi bez kupionego stopnia i wtedy, gdy kupno jest zamknięte (Q8, punkt 8.1).
5. Cofnięty stopień przestaje działać od następnego przejścia tej postaci, także następnego przejścia jej pętli zarobkowej, a przejście, które trwa, zostaje przy umiejętnościach swojego początku; „Restart” po cofnięciu w czekaniu zaczyna z umiejętnościami przejścia, które zastępuje, więc z cofniętym stopniem, jak zaczyna bez stopnia kupionego w czekaniu (D-200). Reguła z czynnością gałęzi, której stopień cofnięto, zostaje w programie i podaje powód „gałąź niewykupiona”, jak przy postaci, która tej gałęzi nie kupiła (D-289, D-310).
6. Cofnięcie stopnia na ekranie Postać kasuje wszystkie oceny zapamiętane dla tej postaci, na każdej mapie, tak jak zmiana wyposażenia zrobiona przez gracza na ekranie Postać (Q6; D-440, D-463); kupno stopnia ocen dalej nie kasuje.

### `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:38-54`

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


### `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:90-96`

### 4. Units

- **The data of the branches.** Each branch holds the skill level of its tier, the first tier included, none implied. The branches of a tree stand by tier, and within a tier in today's order, the new branch after them (task, *To do* 2). Rejected: a list of tiers at each skill naming its branches, which says a second time which branches a tree holds.
- **Whether a tier is reached.** The simulation answers in one place whether a character's level of a skill reaches the tier of a branch, from the character's skills and the branch. The purchase, the load and the screen Postać ask there.
- **The purchase.** It refuses a branch whose tier is not reached, as it refuses one the points do not pay.
- **The take-back.** A new operation of the simulation beside the purchase, used the same way: it takes the game state, a character and a branch and gives the game state after. It changes nothing where a purchase is closed (D-200), where the character or the branch is unknown to the game, or where no rank is bought. Otherwise it removes the last rank, the points returning because the points spent are counted from the ranks held, and raises the count of decision 1. A branch left with no rank has no entry among the ranks, since the load admits a rank from 1 alone. The screen sends it as it sends a purchase.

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
