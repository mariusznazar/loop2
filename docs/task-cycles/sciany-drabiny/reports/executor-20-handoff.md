# Handoff — executor of Slice 20 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base 97713c45f3cc0e817b41faebaf38aa7aa047550e. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed. That limit does not hold back the walk: this slice's walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-20/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-20-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- Put no file into the session's scratch directory or the system's temporary directory, logs of checks included.
- Do not run every test file of a directory one by one either: that is a stage of the gate, which the orchestrator holds back; run the tests your *Checks* name and those your change plausibly reaches.
- A guideline file your *Read* names is read whole, in parts where it is over a read's cap.
- Your report holds these sections by these names: **Own-work check** (a section of its own, made as section 3 of `change/SKILL.md` gives, before you return; a report without it comes back to you), **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (each `none` where nothing), and each check with its command and exit code.
- `foundation_check.py` quotations left to slices: D-456 to Slices 5 and 7; D-64 and D-187 to Slice 5; D-188 to Slices 5, 21b, 21c and 28; D-439 to Slices 5 and 8; D-468 to Slice 11; D-438 to Slice 13. The listed line of `trip-transfer` is no error.
- Slice 19 (report `.runs/task-cycles/sciany-drabiny/reports/executor-19-report.md`, which you may read) wrote the tests of the tile in `tests/view/character-gear.test.mjs`; it modelled the pick cells on the existing pick code and could not show them passing, so confirm them with your code and say in your report which of its cases needed more than your change. The styleguide's rule „The screen Postać” was written by Slice 18 with nine tiles.
- Your walk goes through the screen Postać at the page area of 1280 px and of 360 px (the phone layout).

## Working copies (copied word for word)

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

## Your section of the plan (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

### Slice 20 — The screen Postać shows the tile „Plecy”

- **Goal:** The section „Wyposażenie” of the screen Postać shows the ninth tile as the rule of the screen Postać in `guidelines/styleguide-browser-view.md` (written by Slice 18) and the tests of `tests/view/character-gear.test.mjs` (written first by Slice 19) give it: in `src/browser/view/character-gear.tsx` the place `back` among the places on the right of the figure, after „Druga ręka” (Choice C11: „the tile „Plecy” stands on the right of the figure, under „Druga ręka”, so that three tiles stand on each side; a counted item gives it no line of wear”), its comment counting nine tiles, the place giving no line of wear; `src/browser/character-screen.css` laying three tiles on each side in both layouts, the figure with its tiles fitting a page area 360 px wide with nothing scrolling to the side and every tile holding the touch target. The change shows in the running product, so this slice walks through it in both layouts, the requirements of To do 2 among them — the item put on and taken off on the screen Postać, its icon on the tile, „Plecak {n}/20” after a send with it worn.
- **Change:** `src/browser/view/character-gear.tsx` · `src/browser/character-screen.css`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/sciany-drabiny/task.md:29-29` To do · Foundation entries, rows 6 and 8 · `foundations/decisions.md:13756-13770` D-461 · `foundations/decisions.md:13637-13655` D-454 · `foundations/decisions.md:4948-4972` D-445 · `foundations/invariants.md:478-487` browser-view-token-values · `foundations/invariants.md:1428-1437` function-and-file-size · `foundations/part_map.md:3-33` browser-view
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/character-gear.test.mjs` · `npm test -- tests/view/character-gear-pick.test.mjs` · `npm test -- tests/view/character-gear-pieces.test.mjs` · `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 19c

Rows of the task's *Settlements to record* that the section above names:
- row 3 — Wyposażenie ma dziewiąte miejsce „Plecy”, na przedmiot, który zwiększa pojemność plecaka. — entry: D-456
- row 4 — Wysokość plecaka to pojemność postaci podniesiona o premię przedmiotu założonego na „Plecy”; pojemność postaci zostaje 15 i żadna gałąź jej nie podnosi. — entry: D-64


## Passages of the task (copied word for word from `.runs/task-cycles/sciany-drabiny/task.md`)

### Lines 29-29, To do

2. Nowe miejsce wyposażenia „Plecy” (dziewiąte, zmienia D-456) i przedmiot z katalogu, który się na nie zakłada (3.2 a, 9.2 b): nazwa robocza „nosidło ze skóry”, nie „plecak” ani nazwa ze słowem „plecak”; podnosi wysokość plecaka o 5 sztuk (punkt startowy, cykl stroi go pomiarem Zbocza) — zmienia D-64 (9.3 a); przepis: 2 skóry wilka i 1 sznur, 20 minut gry, czynność „Wytwórz” (3.3 a); nie zużywa się, a premia jest stała, bez losowania (3.4 a); zakłada się go czynnością „Załóż”, stoi na ekranie Postać i w zapisie gry, wchodzi na mapę i z niej wychodzi jak reszta wyposażenia (D-187). Gracz poznaje go jak kaftan ze skóry, przy pierwszej pobitej napaści wilka.

## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 6. D-64 — the height of the backpack is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn; carrying capacity stays 15 and no branch raises it | decision (change) | Settlements row 4 | Slices 5, 6, 11, 21 |
| 8. D-456 — a ninth slot „Plecy”, one, of a place of its own, which only the item of row 6 of Settlements fits | decision (change) | Settlements row 3 | Slices 5, 6, 7, 18, 19, 20 |

Where each row's entry stands:

- Foundation entries row 6 — D-64
- Foundation entries row 8 — D-456

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:13753-13767 D-461`
- `foundations/decisions.md:13634-13652 D-454`
- `foundations/decisions.md:4948-4972 D-445`
- `foundations/invariants.md:478-487 browser-view-token-values`
- `foundations/invariants.md:1428-1437 function-and-file-size`
- `foundations/part_map.md:3-33 browser-view`
- `foundations/decisions.md:13670-13690 D-456`
- `foundations/decisions.md:6891-6918 D-64`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
