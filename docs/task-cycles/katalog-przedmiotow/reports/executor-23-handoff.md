# Handoff — executor of slice 23 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `f38a7d24`; the head now: `f38a7d24d5e4eb259effc115ff680b4cacdcd995`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 23 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 23 — A shield in the second hand lowers a creature's blow and wears by the blows

- **Goal:** A shield in the second hand lowers the damage of each blow of a creature (Choice C12, making true D-144 as Foundation entries row 18 changed it): its `reduction` is subtracted after the pending reduction of „Odskocz”, the damage floored at 0, and the practice of „Unik przed ciosem” counts only where the dodge itself removed some damage (D-193), so what the shield takes gives none. The shield wears by one blow at each creature's blow that reaches it with damage above 0 after the dodge, at the piece; at its `blows` it breaks and leaves the slot, with no entry of the chronicle and no new field in the record of a turn (Choice C12), and the wear lasts between map runs as the wear of a weapon kept piece by piece does (D-145) — the shield's part of Foundation entries row 17. The blow of Otulina with „Druga skóra” counts as before. The code stands in `src/browser/sim/worn.ts` beside the clothing of Slice 22, and `src/browser/sim/combat.ts` calls it. A new test file, written first, holds a wolf's and a bear's blow against a character with the shield and without it (Foundation entries row 9), the dodge with the shield, the practice of the dodge, the wear and the break of the shield, and its piece in the result of the encounter, and `stryker.config.json` lists it.
- **Change:** `src/browser/sim/worn.ts` · `src/browser/sim/combat.ts` · `tests/sim/shield.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:46-46` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:250-250` Settlements to record · Foundation entries, row 9 · Foundation entries, row 17 · Foundation entries, row 18 · `foundations/decisions.md:7148-7197` D-144 · `foundations/decisions.md:7198-7250` D-145 · `foundations/decisions.md:7538-7560` D-193 · `foundations/decisions.md:7013-7067` D-140 · `foundations/decisions.md:7068-7094` D-141 · `foundations/decisions.md:13433-13445` D-471 · `foundations/invariants.md:548-557` minute-span-split · `foundations/glossary.md:174-178` combat turn · `foundations/part_map.md:34-65` simulation
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/shield.test.mjs` (written first) · `npm test -- tests/sim/combat.test.mjs` · `npm test -- tests/sim/encounters.test.mjs` · `npm test -- tests/sim/otulina.test.mjs` · `npm test -- tests/sim/gear-combat-wear.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 22

Rows of the task's *Settlements to record* that the section above names:
- row 9 — „Szybki posiłek” i „Szybka ręka” działają na każdy cel swojej czynności: „Szybki posiłek” na „Zjedz” z każdym jedzeniem, a „Szybka ręka” na „Zapal — ognisko” i na „Zapal” z każdą rzeczą do zapalenia.

Where the section above writes "Foundation entries row N" or "Foundation entries, rows N", it means the plan's table below, not the rows of *Settlements to record* listed here, which stand because the row check asks for every row number. Only "Settlements row N" names a row listed here.

## The rows of the plan's *Foundation entries* your slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 9. What each item of the catalog gives over what the game gave in its role without it: dried berries satiety per piece of the backpack against the berry; mushrooms the minutes of eating against the berry; firewood minutes of burning per piece of the backpack against the stick; the torch minutes of burning and warmth against the stick; the poultice healing against the bandage; the stone knife slower wear against the club; the spear damage against the club; the fang knife its numbers against the stone knife; each piece of clothing slower cooling against the body without it, the leather tunic also against the fibre one and the fur tunic also against the leather one; the shield the damage of a blow against a second hand without it; the numbers themselves free | decision (new) | task point 2 and Q3 (a) — beyond the rows of *Settlements to record*, recorded in this cycle (orchestrator's answer); Choice C19 | Slices 14, 17, 21, 22, 23 (the tests of the gains) |
  - written as: D-478 (new)
| 17. Clothing wears by the minutes it is worn in a map run, a shield by the creature's blows it takes; each breaks at the number of its data and leaves its slot; the count lasts from map run to map run, as a weapon's, and is a number of the piece | decision (new) | Settlements row 6; Choices C11, C12 | Slices 22, 23 |
  - written as: D-481 (new)
| 18. D-144 — a shield in the second hand lowers the damage of a creature's blow, as Choice C12 gives | decision (changed) | Settlements row 3; Choice C12 | Slice 23 |
  - written as: D-144

## Passages of the task your *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:46-46` To do

7. Odzież i tarcza pasują do swoich miejsc wyposażenia — czapka do „Głowa”, kaftany do „Tułów”, nogawice do „Nogi”, tarcza do „Druga ręka” (D-456) — a noszone działają: odzież spowalnia wychładzanie ciała (zmiana D-58), tarcza zmniejsza obrażenia od ciosu stworzenia (zmiana D-144), a ekran Postać mówi, co daje każda z nich (pytanie Q1, droga b: „a ekran Postać mówi, co daje”). To, co daje rzecz noszona, jest liczbą jej sztuki, więc ekran Postać podaje je tam, gdzie zadanie 10 stawia liczby sztuki — w jej komórce wyboru miejsca i nad wyborem zajętego miejsca (zadanie 10, `.runs/project-refinement/przedmioty-jako-egzemplarze.md` Q7 b; *Context*) — nie na kafelku miejsca (styleguide, reguła „The screen Postać”: „nazwy przedmiotu ani liczby na nim nie ma”). Odzież (czapka, kaftany, nogawice) zużywa się minutami noszenia w przejściu, a tarcza ciosami stworzenia, które przyjmie; każda pęka po liczbie z danych (punkt 2) i znika z miejsca wyposażenia, a licznik trwa z przejścia na przejście, jak u broni, i jest liczbą sztuki (pytanie Q7). Zużycie odzieży i tarczy gracz widzi tylko na ekranie Postać: na kafelku jej miejsca, tak jak zadanie 9 stawia zużycie broni na kafelku ręki, i w liczbach nad wyborem zajętego miejsca; wiersz wyposażenia na ekranie przejścia zostaje przy ręce i kieszeniach (pytanie Q11). Dokładne brzmienie zużycia na kafelku wybiera cykl według styleguide'u, tak jak zadanie 9 przy broni, a reguła „The screen Postać” styleguide'u dostaje kafelki Głowa, Tułów, Nogi i Druga ręka ze zużyciem tak, jak zadanie 9 daje je kafelkowi ręki. Objaśnienie komórki temperatury w wierszu ciała podaje spadek temperatury postaci w odzieży, którą nosi (D-450: „how fast the value changes”), a minuty bez ognia na karcie mapy zostają liczone dla ciała bez ciepła (D-333). Tarcza działa na cios każdego stworzenia; obrażenia, które zdejmuje tarcza, nie dają wprawy „Unik przed ciosem” — tę daje tylko unik, który sam zdejmuje obrażenia (D-193: „a dodge has its effect when it removes some damage”).

### `.runs/task-cycles/katalog-przedmiotow/task.md:250-250` Settlements to record

| 3 | Tarcza w drugiej ręce zmniejsza obrażenia od ciosu stworzenia. | sentence of D-144 | pytanie Q1 (jego *Not chosen*) — wybór Mariusza | czy osłona działa na cios stworzenia, czy tylko stoi w miejscu wyposażenia |

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- D-144: `foundations/decisions.md:7173-7231`
- D-145: `foundations/decisions.md:7233-7294`
- D-193: `foundations/decisions.md:7626-7647`
- D-140: `foundations/decisions.md:7038-7091`
- D-141: `foundations/decisions.md:7093-7118`
- D-471: `foundations/decisions.md:13700-13714`
- minute-span-split: `foundations/invariants.md:548-556`
- combat turn: `foundations/glossary.md:174-178`
- simulation: `foundations/part_map.md:34-65`
- D-478 (written for row 9): `foundations/decisions.md:13790-13836`
- D-481 (written for row 17): `foundations/decisions.md:13621-13668`

Files:

- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-simulation-module.md` (whole)

## State at the dispatch

- Slice 22 made the new module `src/browser/sim/worn.ts` with the effects and wear of clothing; the shield goes beside it. It set the cap on the insulation at `BALANCE.body.insulationCap`.
- `src/browser/sim/combat.ts` is where a creature's blow lands.
- Tests of the simulation that fail since earlier slices added items (`gear-state`, `gear-wear`, `gear-combat-wear`, `combat`, `pressure`, `actions`) belong to a later slice; report any of them that fails for you with its result on your base.

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-23/` of the worktree. The rule, word for word:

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

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-23-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
