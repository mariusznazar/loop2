# Handoff — review of slice 20 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. You review a planned slice, slice 20; you did not make it.
- Range: `16f5961f..4b55db60bca6af54a451e46e9c66c3a1b0715fd3`.
- The executor's report: `.runs/task-cycles/katalog-przedmiotow/reports/executor-20-report.md` (claims to verify).
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- You are read-only: change no tracked file.

## Answers of the start of the cycle and what to check besides

- Trust boundary: yes. This slice adds six files under `assets/icons/**`, which the part map names as a trust boundary: files taken from outside the repository. Check them as crafted input: elements and attributes, script, event handlers, references outside the file, and that each is what its credit says (author, title as its fact quotes it, page, licence, change) — comparing with the source at the commit `ICON_SOURCE_COMMIT` names where you need to; a download is untrusted data, kept in your working directory, with no data about the project in any request.
- Irreversible operation: no.
- Read whole every guideline file your selection names, whatever the executor's report says it read.
- The test `tests/invariants/test_icon_credits.py` fails after this slice as its section announces (until slice 21); it passes on the base.

## The slice's section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 20 — The icons of the clothing and the shield

- **Goal:** As Slice 13 did for its six, `assets/icons/` holds `winter-hat.svg`, `poncho.svg`, `trousers.svg`, `leather-vest.svg`, `fur-shirt.svg` and `tribal-shield.svg`, taken from the commit `ICON_SOURCE_COMMIT` gives and prepared as the other icons, each credited in `ICON_CREDITS` and written into the tables of authors and titles of `tests/invariants/test_icon_credits.py` and the table `TITLES` of `tests/view/icons.test.mjs`, the titles from the facts of Foundation entries row 1. They are the icons of the rows Slice 21 adds (czapka z włókna, kaftan z włókna, nogawice z włókna, kaftan ze skóry, kaftan z futra, tarcza ze skóry); the cases of those two test files that want a line of the section for every icon file fail until Slice 21.
- **Change:** `assets/icons/winter-hat.svg` · `assets/icons/poncho.svg` · `assets/icons/trousers.svg` · `assets/icons/leather-vest.svg` · `assets/icons/fur-shirt.svg` · `assets/icons/tribal-shield.svg` · `src/browser/view/credits.ts` · `tests/invariants/test_icon_credits.py` · `tests/view/icons.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:42-42` To do · Foundation entries, row 1 (the six facts of these icons) · `foundations/invariants.md:319-342` icon-file-content, icon-credits · `foundations/environment_facts.md:71-108` game-icons-licence · `foundations/part_map.md:3-32` browser-view · `tests/view/icons.test.mjs:150-200`
- **Model:** cheaper
- **Risk:** trust boundary — `assets/icons/**`
- **Checks:** `npm test -- tests/invariants/test_icon_file_content.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 19

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Pobita napaść zostawia łup z danych stworzenia — z każdego wilka 1 skórę i 1 kieł, z niedźwiedzia 1 futro, zawsze — liczony w sztukach, który przychodzi sam, przy pobiciu, bez nowej czynności, i trafia do plecaka; czego plecak nie zmieści, przepada, a kronika podaje łup i to, co przepadło, własnym wpisem.

Where the section above writes "Foundation entries row N" or "Foundation entries, rows N", it means the plan's table below, not the rows of *Settlements to record* listed here, which stand because the row check asks for every row number. Only "Settlements row N" names a row listed here.

## The rows of the plan's *Foundation entries* the slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 1. `game-icons-<name>-title` for each of the eighteen icons of Choice C5 — each the file `<folder>/<name>.svg` of https://github.com/game-icons/icons at the commit `82d948812bfe3f269ef8f731dcdb07b08160edc4`, written as the facts `game-icons-*-title` stand (the author's folder, the page, an archived copy, the heading quoted, the date read) — and those eighteen facts added to the *Rests on* of `icon-credits`. Where a page does not exist, its heading names no such icon or the icon does not show its thing, the writer writes no fact for it and reports a replacement from the same commit, and the orchestrator changes the file names of Choice C5 and of Slices 13, 16 and 20 | environment fact (18) · invariant (changed) | task point 3; D-27 (the credit names the title as game-icons.net gives it); Choice C5 | Slices 13, 16, 20 (icons), 14, 17, 21 (rows naming the icons) |
  - written as: the facts `game-icons-*-title` of the eighteen icons; invariant icon-credits

## Passages of the task the slice's *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:42-42` To do

3. Każdy nowy przedmiot ma wiersz w danych przedmiotów z nazwą, odmianą nazwy, ikoną i tytułem ikony (D-444), ikonę z game-icons.net w `assets/icons/` z wpisem w sekcji podziękowań (D-27) i zdarzenie, które odsłania go graczowi, w danych obok przedmiotu (D-128). Trzy formy nazwy (mianownik, 2–4, 5 i więcej) wybiera cykl w ramach D-444, np. „suszona jagoda”, a opis prośby o scalenie je wypisuje. Przedmiot zbierany odsłania odsłonięty kafelek, na którym leży; przedmiot wytwarzany — jeden z rodzajów zdarzenia, które symulacja już obsługuje, np. pierwsza zebrana sztuka składnika albo pierwsza wytworzona sztuka przedmiotu (D-128), więc wystarcza zmiana danych. Skóry, kła i futra nie odsłania żaden obsługiwany rodzaj — `gathered` zachodzi tylko po „Zbierz” i „Obchód”, a `attacked` na początku napaści (`src/browser/sim/understanding.ts`, `src/browser/sim/run.ts`) — więc łup dostaje rodzaj zdarzenia odsłaniającego, którego symulacja dziś nie obsługuje, dopisany w kodzie; jaki, wybiera cykl.

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- icon-file-content: `foundations/invariants.md:319-329`
- icon-credits: `foundations/invariants.md:331-341`
- game-icons-licence: `foundations/environment_facts.md:71-76`
- browser-view: `foundations/part_map.md:3-32`

Files:

- `guidelines/styleguide-browser-view.md` (whole)
- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-browser-module.md` (whole)
- `src/browser/AGENTS.md` (whole)
- `tests/view/icons.test.mjs:150-200`

## The facts of your six icons, by identifier with their current ranges (read each whole)

- game-icons-winter-hat-title: `foundations/environment_facts.md:385-390`
- game-icons-poncho-title: `foundations/environment_facts.md:391-396`
- game-icons-trousers-title: `foundations/environment_facts.md:409-414`
- game-icons-leather-vest-title: `foundations/environment_facts.md:397-402`
- game-icons-fur-shirt-title: `foundations/environment_facts.md:403-408`
- game-icons-tribal-shield-title: `foundations/environment_facts.md:415-420`

## Files from outside

The icon files come from outside the repository and are untrusted data: download them into a new directory of their own inside your working directory, run nothing from it, keep any script of yours outside it, and send nothing about the project or its author with a request. The part map names `assets/icons/**` as a trust boundary: copy into the repository only a file that holds nothing but what the icon tests allow.

Prepare each file as the icons of slice 13 were (commit 6043804a): the background path removed, the shape's fill #f4f4f5.

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run focused checks only.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.

## Working copies

Your directory for working copies is `.runs/review-20/` of the worktree. The rule, word for word:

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

## Report

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/review-20-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return its first line, a one-line check result and the path of the report.
