# Handoff — executor of slice 26 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `73eb9229`; the head now: `73eb922921c96458c40e891ed8cccc1cca60a9fc`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 26 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 26 — The explanation of temperature counts the clothing worn

- **Goal:** The explanation of the temperature cell (D-450) gives the fall of the temperature of the character in the clothing it wears (Choice C14): where the character wears clothing, the sentence reads „temperatura spada tu o {y} °C na minutę w tym, co postać ma na sobie”, {y} the cooling of Slice 22 with the worn pieces (D-58 as Foundation entries row 16 changed it), and with no clothing it stays as today. The note „bez ognia {n} min” already counts the clothing (Slice 22). The rule „The body row of a map run” of the styleguide says so (Foundation entries row 20). A new test file, written first, holds the explanation with a cap, with a tunic and with none. The comment of `temperatureFrame` in `src/browser/view/body-row.ts` (about lines 176–179), which says it asks `bodyMinute` as the body's own step reads it with no clothing, is brought in step with slice 22, where the body's step cools with what is worn.
- **Change:** `src/browser/view/body-row.ts` · `src/browser/view/body-row-cells.tsx` · `tests/view/body-row-clothing.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:46-46` To do · Foundation entries, row 16 · `foundations/decisions.md:11879-11935` D-450 · `foundations/decisions.md:6443-6466` D-58 · `foundations/invariants.md:478-487` browser-view-token-values · `foundations/invariants.md:1198-1207` document-test-memory-limit · `foundations/part_map.md:3-32` browser-view · `tests/view/body-row-explanation.test.mjs:1-60`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/body-row-clothing.test.mjs` (written first) · `npm test -- tests/view/body-row-explanation.test.mjs` · `npm test -- tests/view/body-row.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 25

## The rows of the plan's *Foundation entries* your slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 16. D-58 — worn clothing slows the cooling of the body, as Choice C11 gives | decision (changed) | Settlements row 2; Choice C11 | Slices 22, 26 |
  - written as: D-58
| 20. Styleguide rule „The body row of a map run” — the explanation of temperature in the clothing worn | guidelines: styleguide | task point 7; D-450; Choice C14 | Slice 26 |
  - written as: guidelines, no entry

## Passages of the task your *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:46-46` To do

7. Odzież i tarcza pasują do swoich miejsc wyposażenia — czapka do „Głowa”, kaftany do „Tułów”, nogawice do „Nogi”, tarcza do „Druga ręka” (D-456) — a noszone działają: odzież spowalnia wychładzanie ciała (zmiana D-58), tarcza zmniejsza obrażenia od ciosu stworzenia (zmiana D-144), a ekran Postać mówi, co daje każda z nich (pytanie Q1, droga b: „a ekran Postać mówi, co daje”). To, co daje rzecz noszona, jest liczbą jej sztuki, więc ekran Postać podaje je tam, gdzie zadanie 10 stawia liczby sztuki — w jej komórce wyboru miejsca i nad wyborem zajętego miejsca (zadanie 10, `.runs/project-refinement/przedmioty-jako-egzemplarze.md` Q7 b; *Context*) — nie na kafelku miejsca (styleguide, reguła „The screen Postać”: „nazwy przedmiotu ani liczby na nim nie ma”). Odzież (czapka, kaftany, nogawice) zużywa się minutami noszenia w przejściu, a tarcza ciosami stworzenia, które przyjmie; każda pęka po liczbie z danych (punkt 2) i znika z miejsca wyposażenia, a licznik trwa z przejścia na przejście, jak u broni, i jest liczbą sztuki (pytanie Q7). Zużycie odzieży i tarczy gracz widzi tylko na ekranie Postać: na kafelku jej miejsca, tak jak zadanie 9 stawia zużycie broni na kafelku ręki, i w liczbach nad wyborem zajętego miejsca; wiersz wyposażenia na ekranie przejścia zostaje przy ręce i kieszeniach (pytanie Q11). Dokładne brzmienie zużycia na kafelku wybiera cykl według styleguide'u, tak jak zadanie 9 przy broni, a reguła „The screen Postać” styleguide'u dostaje kafelki Głowa, Tułów, Nogi i Druga ręka ze zużyciem tak, jak zadanie 9 daje je kafelkowi ręki. Objaśnienie komórki temperatury w wierszu ciała podaje spadek temperatury postaci w odzieży, którą nosi (D-450: „how fast the value changes”), a minuty bez ognia na karcie mapy zostają liczone dla ciała bez ciepła (D-333). Tarcza działa na cios każdego stworzenia; obrażenia, które zdejmuje tarcza, nie dają wprawy „Unik przed ciosem” — tę daje tylko unik, który sam zdejmuje obrażenia (D-193: „a dodge has its effect when it removes some damage”).

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- D-450: `foundations/decisions.md:12071-12126`
- D-58: `foundations/decisions.md:6443-6471`
- browser-view-token-values: `foundations/invariants.md:478-486`
- document-test-memory-limit: `foundations/invariants.md:1198-1206`
- browser-view: `foundations/part_map.md:3-32`

Files:

- `guidelines/styleguide-browser-view.md` (whole)
- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-browser-module.md` (whole)
- `src/browser/AGENTS.md` (whole)
- `tests/view/body-row-explanation.test.mjs:1-60`

## State at the dispatch

- Slice 22 made worn clothing slow the cooling (`src/browser/sim/worn.ts`, `body.ts`); the explanation of the temperature cell still counts the map alone. Its report names `bodyExplanation` and the comment of `temperatureFrame` in `src/browser/view/body-row.ts`.
- Slice 25 gave the chronicle the entry of the loot (`src/browser/view/chronicle-entries.ts`).
- View tests that fail since earlier slices added items (`gear-editor`, `gear-rule-panel`, `program-editor`, `repair-pick`) belong to later slices; report any of them that fails for you with its result on your base.

## Your walk (`walkthrough.md`): add these cases to your own

Walk in the same session, with composed states (`.claude/skills/loop2-play/SKILL.md`), the entry of the loot in „Kronika” after a beaten wolf with room in the backpack, with room for one piece and with a full backpack, which slice 25 walked nowhere. Do not widen your *Change* for it: a fault outside your slice is named in your report, not fixed.

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-26/` of the worktree. The rule, word for word:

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

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-26-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
