# Handoff: executor of Slice 14

Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
A skill a method names by name alone is read as a file.
Stage and boundary: make this slice alone, commit it by path, return before any review. Do not push.
Base of the slice: 113c3891. Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-14-report.md`
Your directory for working copies: `.runs/executor-14/`.

Your *Goal* holds a walk: run the product as `.the-way/task-cycle/change/walkthrough.md` gives, one headless browser, at least 6 GB free, closed at the end.

Commit messages: English, as the recent commits of the repository (type, emoji code, short text).
Read every file your *Read* names before you write. Write every file with its present line endings. Do not install packages unless a build fails for want of them.

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 14 — the scene shows a campfire taken apart and a summoned thing in flight

- **Goal:** At „Rozbierz — ognisko” the character goes to the place of the campfire, as at its making, and the campfire is gone at the end; at „Wielka odnowa” and „Przywołaj” it stays. At the end of „Przywołaj” the icon of the thing flies to the character as after a successful „Zbierz”, a berry from its bush, a mushroom from the ground, and no miss is ever shown. For the count of one reading of the game „Przywołaj” is a gathering: with another gathering ended in the same reading nothing is shown; „Rozbierz” shuts the effect out as an action that takes from the backpack does. A fight, „Rzuć” and „Kopnij w łapę” change nothing of the scene. The failing tests to start from, in `tests/view/scene-picture.test.mjs`: the place of the character at each of the three actions, and the effect of one reading for „Przywołaj” alone, with a gathering, and „Rozbierz” with a gathering. The walk, in both layouts: „Rozbierz” and „Przywołaj” to their ends on the screen of a map run, the campfire gone from the scene, the drawing of the map and the list of tiles. Added after Slice 4: `src/browser/view/scene-picture.ts` looks up the campfire of the character’s tile with a line of its own; use `campfireHere` of `src/browser/sim/branch-actions.ts` there instead.
- **Change:** `src/browser/view/scene-actions.ts` · `src/browser/view/scene-gathering.ts` · `src/browser/view/scene-picture.ts` · `tests/view/scene-picture.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `guidelines/styleguide-browser-view.md:1-104` When to read to Every background with its text · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md` · `guidelines/styleguide-browser-view.md:951-1026` Two layouts and one threshold between them · `guidelines/styleguide-browser-view.md:1113-1145` A change is checked in both layouts · `.claude/skills/loop2-scene-art/SKILL.md` · `.runs/task-cycles/galezie-nie-liczbowe/task.md:50-50` To do, point 2, the scene · `.runs/task-cycles/galezie-nie-liczbowe/task.md:226-226` To do, point 13, the scene · `.runs/task-cycles/galezie-nie-liczbowe/task.md:288-288` To do, point 15, the scene · `foundations/decisions.md:14004-14043` D-318 · `foundations/decisions.md:14235-14250` D-365 · `foundations/decisions.md:14265-14276` D-367
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/view/scene-picture.test.mjs tests/view/scene-timeline.test.mjs tests/view/scene-timeline-effects.test.mjs` (before each run at least 5 GB of free memory) · `npm run typecheck` · the walk named in *Goal* (headless, one browser, at least 6 GB of free memory, closed at the end) · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 13 · Foundation entries, rows 23 and 24

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 23 — 23. D-318: „Rozbierz — ognisko”; *Verification* for „Wielka odnowa” and „Przywołaj” — D-318
- Foundation entries, row 24 — 24. D-365, D-367: „Przywołaj” as a gathering, „Rozbierz” shuts the effect out — D-365

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-318: `foundations/decisions.md:14187-14229`
- D-365: `foundations/decisions.md:14420-14438`
- D-367: `foundations/decisions.md:14452-14468`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:50-50 — To do, point 2, the scene

   - Scena: postać idzie do miejsca ogniska, jak przy stawianiu (D-318). Po skończeniu ognisko znika ze sceny, z rysunku mapy i z listy odkrytych kafelków, bo wszystkie trzy biorą je z tej samej listy ognisk przebiegu (D-70, D-316). Patyki nie lecą na scenie, bo lot ikony należy do zbierania (D-365). Gdy w tym samym odczycie gry kończy się też zbieranie, scena nie pokazuje ani trafienia, ani pudła, jak przy czynnościach, które biorą coś z plecaka (D-367; lista `USES_BACKPACK` w `src/browser/view/scene-gathering.ts`): patyki z rozbiórki udawałyby trafienie.

#### task.md:226-226 — To do, point 13, the scene

   - Ikona: „Anvil impact icon” (`https://game-icons.net/1x1/lorc/anvil-impact.html`, autor Lorc, CC BY 3.0). Scena: postać zostaje na miejscu, jak przy „Odnów” (D-318). Kronika: zwykły wpis o początku czynności, „Wielka odnowa” (D-340).

#### task.md:288-288 — To do, point 15, the scene

   - Ikona: „Magnet icon” (`https://game-icons.net/1x1/lorc/magnet.html`, autor Lorc, CC BY 3.0). Scena: postać zostaje na miejscu, jak przy „Wyczuj” (D-318), a na końcu ikona rzeczy leci do niej jak przy udanym „Zbierz” — jagoda od krzaka, grzyb spod stóp (D-365); pudła nie ma. Dla D-367 koniec „Przywołaj” liczy się jak koniec zbierania: gdy w jednym odczycie skończyło się i to, i to, scena nie pokazuje nic. Kronika: „Przywołaj — Jagoda”. Wiersz „Skąd” na karcie jagody i grzyba się nie zmienia (D-487).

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


## Rules of this cycle that bind every agent

- Delegation: the person who requested this cycle delegated intermediate choices to the orchestrator. Questions go back to the orchestrator in your return, never to the human.
- Worktree: `the worktree of the task`, branch `task/galezie-nie-liczbowe`. Work from its root. Every other worktree and checkout of this repository is read-only for you; other cycles work in them now. Never run `git stash`.
- The files of `.runs/task-cycles/galezie-nie-liczbowe/` other than those this handoff names are not yours to read.
- Memory of the computer is nearly full. Before every test run and every build check the free physical memory and go on only with at least 5 GB free (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB`); if it is less, wait and check again. Tests run with at most 2 processes at once (`node --test --test-concurrency=2 <files>`). Do NOT run `npm test` or any other run of the whole gate: CI on the request is the gate. Run focused tests of what you change.
- Browser: at most one at a time, only with at least 6 GB free, headless (no window). Close it when done.
- Do not run a `progression` measurement of the balance instrument; the human gives its start signal later.
- New decisions of this task are numbered D-770 to D-789, and no other number. D-790 and above belong to other tasks.
- After this task `src/browser/sim/data/skills.ts` must keep at least 40 free lines of code under the limit of 800.
- The version of the saved game is one higher than the one on `main` today (29); it is checked again just before the merge, since parallel cycles raise it too.
- The pinned the-way is `.the-way` in the worktree. Name of the other parallel cycles: enchanting (`task/zaklinanie`, merges after this one) and hints of program errors (`task/podpowiedzi-bledow-programu`). Their shared behaviour is written by the cycle merged second, not by this one.
- Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required; write it at the report path given.
- `npm run build` and `npm run typecheck` run directly (outside the queue), only with at least 5 GB free. `tests/quality` checks, `npm ci`, stryker and larger batches of test files go through the queue shared by all cycles: `python .runs/heavy/heavy.py -- <command>`, in the background. A command that has waited long at its start runs an old version of the queue: stop it and start it again; do not interrupt one that already runs. A single test file and the browser never go through the queue.
- Make no junction and no link to `node_modules`. A working copy under `.runs/` has none of its own and `npm run build` fails there; compile it with the parent worktree's `tsc -p tsconfig.browser.json`.
