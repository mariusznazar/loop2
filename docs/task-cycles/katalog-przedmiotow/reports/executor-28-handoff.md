# Handoff — executor of slice 28 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `758fde21`; the head now: `758fde21cca9d3b84274de0913252417c4abb7a1`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 28 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 28 — View tests that list items, targets and places follow the catalog

- **Goal:** The view tests that list the items, the targets of a verb or the places of the gear in full — the targets of „Wytwórz”, „Załóż”, „Ucisk”, „Napraw” and „Uderz” (D-290's *Verification* as Foundation entries row 8 changed it), the places of „Puste — {miejsce}”, the items of a pick — hold the items Slices 14, 17 and 21 added in the order of the data, and each case checks what it checked. The files below are those the item slices are likeliest to have broken; the orchestrator sets this slice's *Change* to the view tests those slices reported failing, and a file here that does not fail is reported and left. Where a view test holds the clause of D-454's *Verification* on a slot that no item of the data fits (`tests/view/character-gear.test.mjs`) or of D-459's on a place no item of the data fits not offered (`tests/view/gear-editor.test.mjs`, `tests/view/gear-rule-panel.test.mjs`) and now finds every place filled, the case keeps the clause on data made for it.
- **Change:** `tests/view/item-verb-panel.test.mjs` · `tests/view/gear-rule-panel.test.mjs` · `tests/view/character-gear-pick.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:30-40` To do · Foundation entries, row 8 · `foundations/decisions.md:13313-13327` D-459 · `foundations/part_map.md:3-32` browser-view · `tests/view/character-gear-pick.test.mjs:1-80`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/item-verb-panel.test.mjs` · `npm test -- tests/view/gear-rule-panel.test.mjs` · `npm test -- tests/view/character-gear-pick.test.mjs` · `npm test -- tests/view/pressure-pick.test.mjs` · `npm test -- tests/view/repair-pick.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 27

Rows of the task's *Settlements to record* that the section above names:
- row 8 — Zużycie odzieży i tarczy gracz widzi tylko na ekranie Postać — na kafelku jej miejsca i w liczbach nad wyborem zajętego miejsca — a wiersz wyposażenia na ekranie przejścia wymienia tylko rękę i kieszenie.

Where the section above writes "Foundation entries row N" or "Foundation entries, rows N", it means the plan's table below, not the rows of *Settlements to record* listed here, which stand because the row check asks for every row number. Only "Settlements row N" names a row listed here.

## The rows of the plan's *Foundation entries* your slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 8. D-290, D-318 — „Zapal” and „Zasil” in the group Ogień after „Zapal — ognisko”, „Zjedz” first in Żywność i walka; the mage to the campfire at „Zasil” with every fuel, standing where it stands at „Zapal” and „Zjedz” with an item as the target and at „Zbierz” and „Obchód” with mushrooms or herbs as with fibre; D-290's *Verification* naming the knives and the spear among the targets of „Uderz” | decision (changed) | *Decisions in play* (task 200, 209); Choices C1, C5, C18 | Slices 1, 11, 28 |
  - written as: D-290, D-318

## Passages of the task your *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:30-40` To do

1. Do gry wchodzą nowe przedmioty katalogu (pytanie Q1, droga c ze zmianą łupu), każdy z tym, skąd gracz go bierze, czym go używa w programie i jak go zużywa:
   - jedzenie: suszone jagody — wytwarzane z 3 jagód, sycą jak 3 jagody, a zajmują 1 miejsce w plecaku; grzyby — zbierane, sycą mniej, je się je krócej;
   - opał: szczapy — wytwarzane z patyków, zasilają ognisko dłużej za 1 miejsce w plecaku;
   - rzecz do zapalenia: pochodnia — z patyka i włókna, pali się i grzeje dłużej niż patyk;
   - leczenie: zioła — zbierane, materiał okładu, same nie leczą (jak mech przy opatrunku, D-121); okład z ziół — leczy więcej niż opatrunek, dłużej się go robi, pasuje do kieszeni, więc jest celem „Ucisk” tak jak opatrunek (D-456, D-144);
   - broń do ręki głównej: kamienny nóż — słabszy od tłuka, wolniej się zużywa; włócznia — z patyka, kamienia i sznura, mocniejsza od tłuka, szybciej się zużywa; nóż z kła — wytwarzany przepisem z kła;
   - odzież: czapka, kaftan i nogawice z włókna — na głowę, tułów i nogi, postać w nich wolniej się wychładza; kaftan ze skóry — cieplejszy niż kaftan z włókna; kaftan z futra — z futra, najcieplejszy z odzieży na tułów (pytanie Q10, część 2);
   - osłona: tarcza ze skóry — z patyków i skóry wilka, do drugiej ręki, mniejsze obrażenia od ciosu stworzenia, np. wilka; kory w grze nie ma (pytanie Q10, część 1);
   - łup z walki: skóra i kieł z pobitego wilka, futro z pobitego niedźwiedzia; skóra jest materiałem kaftana ze skóry i tarczy, kieł — noża z kła, futro — kaftana z futra.

   Jedzenie, opał, pochodnia i zioła nie pasują do żadnego miejsca wyposażenia (D-456: „An item whose data name no place fits no slot.”).

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- D-459: `foundations/decisions.md:13542-13555`
- browser-view: `foundations/part_map.md:3-32`
- D-290 (written for row 8): `foundations/decisions.md:10514-10555`
- D-318 (written for row 8): `foundations/decisions.md:12836-12882`

Files:

- `guidelines/styleguide-browser-view.md` (whole)
- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `tests/view/character-gear-pick.test.mjs:1-80`

## State at the dispatch

- Slice 21 already edited `tests/view/gear-editor.test.mjs` and `tests/view/gear-rule-panel.test.mjs` for the „Puste” cases; one case of `gear-rule-panel` („Załóż” takes its item from a pick of the items that fit a place) still fails on your base. `gear-editor`, `program-editor` and `repair-pick` belong to slice 33.
- Report any file of your *Change* that does not fail as needing nothing.

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-28/` of the worktree. The rule, word for word:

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

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-28-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
