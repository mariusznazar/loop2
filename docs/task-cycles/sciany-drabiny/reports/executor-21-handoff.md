# Handoff — executor of Slice 21 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base 2865023b4c42431892ab0fe5db3945a91bf87300. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed. That limit does not hold back the walk: this slice's walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-21/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-21-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- Put no file into the session's scratch directory or the system's temporary directory, logs of checks included.
- Do not run every test file of a directory one by one either: that is a stage of the gate, which the orchestrator holds back; run the tests your *Checks* name and those your change plausibly reaches.
- A guideline file your *Read* names is read whole, in parts where it is over a read's cap.
- Your report holds these sections by these names: **Own-work check** (a section of its own, made as section 3 of `change/SKILL.md` gives, before you return; a report without it comes back to you), **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (each `none` where nothing), and each check with its command and exit code.
- `foundation_check.py` quotations left to slices: D-456 to Slices 5 and 7; D-64 and D-187 to Slice 5; D-188 to Slices 5, 21b, 21c and 28; D-439 to Slices 5 and 8; D-468 to Slice 11; D-438 to Slice 13. The listed line of `trip-transfer` is no error.
- Slice 6 (report `.runs/task-cycles/sciany-drabiny/reports/executor-6-report.md`, which you may read) found that the card of a map previews „Wejdzie: jagoda 15” for a wearer whose send packs 20: `src/browser/view/maps-screen.tsx:262` feeds both the warning (about line 264) and „Wejdzie” (about line 333) from `character.traits.carryingCapacity`; its probe `executor-6-probe-card.mjs` shows it. Both are yours, with `run-header.tsx` and `end-window.tsx`.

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

### Slice 21 — The view's warning of a cut trip plan and „Wejdzie” read the backpack's height

- **Goal:** Each place of the view that passes the carrying capacity as the backpack's height passes `backpackCap` of the character, which Slice 6 made the carrying capacity raised by the item worn on „Plecy”: the warning of a cut trip plan in `src/browser/view/end-window.tsx`, `src/browser/view/run-header.tsx` and `src/browser/view/maps-screen.tsx`, and what `src/browser/view/maps-screen.tsx` computes from the same capacity. Each is the replacement of a read and adds no line to `EndWindowView` (189 lines of code) or `CharacterRow` (167), which stand near the limit of a function of D-425. The change shows in the running product only for a character with the item worn whose plan holds more than 15 pieces; this slice walks through that case. The quotations of D-188 in the view's tests are Slices 21b and 21c's.
- **Change:** `src/browser/view/end-window.tsx` · `src/browser/view/run-header.tsx` · `src/browser/view/maps-screen.tsx`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/sciany-drabiny/task.md:28-28` To do · Foundation entries, rows 6, 7 and 29 · `foundations/decisions.md:9501-9524` D-188 · `foundations/decisions.md:11171-11200` D-329 · `foundations/invariants.md:1428-1437` function-and-file-size · `foundations/part_map.md:3-33` browser-view · `src/browser/sim/character.ts` · `src/browser/view/trip-lines.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/end-window.test.mjs` · `npm test -- tests/view/run-header.test.mjs` · `npm test -- tests/view/trip.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 20

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Wysokość plecaka to pojemność postaci podniesiona o premię przedmiotu założonego na „Plecy”; pojemność postaci zostaje 15 i żadna gałąź jej nie podnosi. — entry: D-64


## Passages of the task (copied word for word from `.runs/task-cycles/sciany-drabiny/task.md`)

### Lines 28-28, To do

1. Przyrząd balansu, tryb `progression`: mierzona postać mapy dostaje zapas i wprawę ze wszystkich map, które stoją przed nią w kolejności wierszy danych map gry (`src/browser/sim/data/maps.ts`), nie tylko z map, które ją po kolei otwierają (6.1 c, 6.3 a); program wzorcowy może nazwać gałęzie bierne, których potrzebuje, a przyrząd kupuje je z wprawy, na ile jej starczy (6.2 b) — w tej samej pętli, w której dziś kupuje gałęzie otwierające czynność (`skillsFor` w `balance/progression.mjs`: kolejność danych gałęzi, każdy stopień po kolei); przebiegi zapasu kandydata grają dalej wprawą mierzonej mapy, jak dziś. Program wzorcowy wymienia też wyposażenie, które nosi, a przyrząd zakłada je z zapasu wyniesionego z map przed mierzoną i brakującej rzeczy nie dokłada (10.2 a). Wysokość plecaka podniesiona przez przedmiot na „Plecy” działa wszędzie, gdzie dziś działa pojemność postaci — przy zbieraniu, pakowaniu wyprawy, wynoszeniu łupu, w zapisie gry i w przyrządzie. Zmienia D-438, D-448, D-468 i D-477, jak niżej w *Decisions in play*.

## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 6. D-64 — the height of the backpack is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn; carrying capacity stays 15 and no branch raises it | decision (change) | Settlements row 4 | Slices 5, 6, 11, 21 |
| 7. D-187 — gathering during the run is bounded by the backpack's height (D-64), which the map's caps leave unchanged | decision (change) | *Decisions in play* D-187 | Slices 5, 6 |
| 29. D-188 and D-439 — the warning of a cut trip plan and the cut of the take list of a judging go by the height of the character's backpack (D-64) in place of the carrying capacity | decision (change) — the cycle's | To do 1 (the height acts wherever capacity acts) | Slices 5, 6, 8, 21, 21b, 21c, 28 |

Where each row's entry stands:

- Foundation entries row 6 — D-64
- Foundation entries row 7 — D-187
- Foundation entries row 29 — D-188, D-439

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:9507-9530 D-188`
- `foundations/decisions.md:11178-11207 D-329`
- `foundations/invariants.md:1428-1437 function-and-file-size`
- `foundations/part_map.md:3-33 browser-view`
- `foundations/decisions.md:9481-9506 D-187`
- `foundations/decisions.md:13443-13481 D-439`
- `foundations/decisions.md:6891-6918 D-64`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
