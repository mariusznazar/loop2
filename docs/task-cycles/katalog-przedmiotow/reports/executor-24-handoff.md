# Handoff — executor of slice 24 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `d06ffcff`; the head now: `d06ffcffe21a9b867e1f0372729949e670dbc85e`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 24 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 24 — The screen Postać and Siedziba name the clothing and the shield with their wear

- **Goal:** The words of a piece follow its kind (Choice C13): a weapon „{Przedmiot} — {n} z {limit} ciosów, {d} obrażeń” as today; a piece of clothing „{Przedmiot} — {n} z {limit} min, −{p} % chłodu”; the shield „{Przedmiot} — {n} z {limit} ciosów, zdejmuje {r} obrażeń”, the noun of {r} declined by its count as `pieceWords` declines the damage; {limit} is the piece's limit number, {n} that limit less its wear. On the screen Postać the tile of each of Głowa, Tułów, Nogi and Druga ręka, which D-454 keeps on the screen empty or not, shows the icon of the piece it holds alone, and a screen reader reads „{miejsce}: {words}”; under the tiles, above the pick, one line in `text` for each slot holding a piece kept piece by piece, in the order Ręka główna, Druga ręka, Głowa, Tułów, Nogi; the header of the pick of a slot holding a piece reads „{miejsce}: {words}”, and the cells of the pick give each piece its words. The list of the chest in Siedziba names each piece with its words through `pieceWords`, which `chestLines` of `src/browser/view/team-lines.ts` already calls, the kinds in the order of the data and the pieces of a kind in the order they came (Choice C17, as today); `pieceWords` keeps its signature, so no caller changes. The line of the gear on the screen of a map run stays with the main hand and the pockets (task point 7, Q11). The rules „The screen Postać” and „The section „Skrzynka” of Siedziba” of the styleguide get the tiles of Głowa, Tułów, Nogi and Druga ręka with their wear as the tile of the main hand has it, and the words of clothing and of the shield (Foundation entries row 19, Settlements row 8), and its *Good* examples follow. A new test file, written first, holds the words of each kind, the lines under the tiles, the names a screen reader reads, the header of the pick and the chest list with a cap, a tunic and a shield. The comment of `src/browser/view/character-gear.tsx` (about line 9) that speaks of slots no item of the data fits is brought in step: every slot now has an item that fits it. Until this slice, the chest list and the pick word a piece of clothing or of the shield with a weapon's words and show „NaN” and „undefined” (observed in the running game at slice 21).
- **Change:** `src/browser/view/gear-lines.ts` · `src/browser/view/character-gear.tsx` · `tests/view/wearable-words.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:46-46` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:146-151` Questions to settle · `.runs/task-cycles/katalog-przedmiotow/task.md:255-255` Settlements to record · `foundations/decisions.md:13386-13400` D-467 · `foundations/decisions.md:13341-13355` D-461 · `foundations/decisions.md:13485-13499` D-475 · `foundations/decisions.md:13472-13484` D-474 · `foundations/decisions.md:13244-13256` D-454 · `foundations/invariants.md:478-487` browser-view-token-values · `foundations/invariants.md:236-247` content-identifiers · `foundations/invariants.md:1198-1207` document-test-memory-limit · `foundations/part_map.md:3-32` browser-view
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/wearable-words.test.mjs` (written first) · `npm test -- tests/view/gear-lines.test.mjs` · `npm test -- tests/view/character-gear.test.mjs` · `npm test -- tests/view/character-gear-pieces.test.mjs` · `npm test -- tests/view/character-gear-pick.test.mjs` · `npm test -- tests/view/chest-pieces.test.mjs` · `npm test -- tests/view/team-lines.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_content_identifiers.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 23

Rows of the task's *Settlements to record* that the section above names:
- row 8 — Zużycie odzieży i tarczy gracz widzi tylko na ekranie Postać — na kafelku jej miejsca i w liczbach nad wyborem zajętego miejsca — a wiersz wyposażenia na ekranie przejścia wymienia tylko rękę i kieszenie.

Where the section above writes "Foundation entries row N" or "Foundation entries, rows N", it means the plan's table below, not the rows of *Settlements to record* listed here, which stand because the row check asks for every row number. Only "Settlements row N" names a row listed here.

## The rows of the plan's *Foundation entries* your slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 19. Styleguide rules „The screen Postać” and „The section „Skrzynka” of Siedziba”: the tiles of Głowa, Tułów, Nogi and Druga ręka with their wear as the tile of the main hand has it, the words of clothing and of the shield, their wear on the screen Postać alone | guidelines: styleguide | Settlements row 8; Choice C13 | Slice 24 |
  - written as: guidelines, no entry

## Passages of the task your *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:46-46` To do

7. Odzież i tarcza pasują do swoich miejsc wyposażenia — czapka do „Głowa”, kaftany do „Tułów”, nogawice do „Nogi”, tarcza do „Druga ręka” (D-456) — a noszone działają: odzież spowalnia wychładzanie ciała (zmiana D-58), tarcza zmniejsza obrażenia od ciosu stworzenia (zmiana D-144), a ekran Postać mówi, co daje każda z nich (pytanie Q1, droga b: „a ekran Postać mówi, co daje”). To, co daje rzecz noszona, jest liczbą jej sztuki, więc ekran Postać podaje je tam, gdzie zadanie 10 stawia liczby sztuki — w jej komórce wyboru miejsca i nad wyborem zajętego miejsca (zadanie 10, `.runs/project-refinement/przedmioty-jako-egzemplarze.md` Q7 b; *Context*) — nie na kafelku miejsca (styleguide, reguła „The screen Postać”: „nazwy przedmiotu ani liczby na nim nie ma”). Odzież (czapka, kaftany, nogawice) zużywa się minutami noszenia w przejściu, a tarcza ciosami stworzenia, które przyjmie; każda pęka po liczbie z danych (punkt 2) i znika z miejsca wyposażenia, a licznik trwa z przejścia na przejście, jak u broni, i jest liczbą sztuki (pytanie Q7). Zużycie odzieży i tarczy gracz widzi tylko na ekranie Postać: na kafelku jej miejsca, tak jak zadanie 9 stawia zużycie broni na kafelku ręki, i w liczbach nad wyborem zajętego miejsca; wiersz wyposażenia na ekranie przejścia zostaje przy ręce i kieszeniach (pytanie Q11). Dokładne brzmienie zużycia na kafelku wybiera cykl według styleguide'u, tak jak zadanie 9 przy broni, a reguła „The screen Postać” styleguide'u dostaje kafelki Głowa, Tułów, Nogi i Druga ręka ze zużyciem tak, jak zadanie 9 daje je kafelkowi ręki. Objaśnienie komórki temperatury w wierszu ciała podaje spadek temperatury postaci w odzieży, którą nosi (D-450: „how fast the value changes”), a minuty bez ognia na karcie mapy zostają liczone dla ciała bez ciepła (D-333). Tarcza działa na cios każdego stworzenia; obrażenia, które zdejmuje tarcza, nie dają wprawy „Unik przed ciosem” — tę daje tylko unik, który sam zdejmuje obrażenia (D-193: „a dodge has its effect when it removes some damage”).

### `.runs/task-cycles/katalog-przedmiotow/task.md:146-151` Questions to settle

- Q11. Gdzie gracz widzi zużycie odzieży i tarczy?
  - Answer: droga b — „Tylko na ekranie Postać: na kafelku miejsca i w liczbach nad wyborem, tak jak przy broni; wiersz wyposażenia na ekranie przejścia zostaje przy ręce i kieszeniach.” Koszt, który pytanie podało: mały; koszt cofnięcia mały. Słaby punkt, który pytanie podało: „w czasie przejścia nic nie mówi, że czapka zaraz pęknie — gracz zobaczy to dopiero po tym, jak miejsce stanie puste”.
  - Not chosen:
    - a) tak jak broń: na kafelku miejsca na ekranie Postać i w wierszu wyposażenia na ekranie przejścia, który wymienia też czapkę, kaftan, nogawice i tarczę z ich zużyciem — „przy pełnym wyposażeniu wiersz nie zmieści się w jednej linii przy 360 px, więc potrzebny drugi wiersz albo skróty, a z nimi zmiana styleguide'u i D-311 — to zmienia warunek Twojej odpowiedzi 15”; koszt cofnięcia mały.
    - c) tylko w liczbach sztuki nad wyborem zajętego miejsca, bez kafelka — „gracz musi otworzyć wybór miejsca, żeby zobaczyć, ile zostało”; koszt cofnięcia mały.
  - Source: Mariusz przez doradcę dnia, 2026-11-29, drugi pakiet rundy, pozycja 8 (`katalog-przedmiotow.md`, tura 26; treść pozycji: `kamien-i-tluk.md`, tura 27): „8 b”.

### `.runs/task-cycles/katalog-przedmiotow/task.md:255-255` Settlements to record

| 8 | Zużycie odzieży i tarczy gracz widzi tylko na ekranie Postać — na kafelku jej miejsca i w liczbach nad wyborem zajętego miejsca — a wiersz wyposażenia na ekranie przejścia wymienia tylko rękę i kieszenie. | guidelines: styleguide | pytanie Q11 (jego *Not chosen*) — wybór Mariusza | czy dopisać rzeczy noszone z ich zużyciem do wiersza wyposażenia na ekranie przejścia |

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- D-467: `foundations/decisions.md:13609-13622`
- D-461: `foundations/decisions.md:13564-13577`
- D-475: `foundations/decisions.md:13763-13776`
- D-474: `foundations/decisions.md:13750-13761`
- D-454: `foundations/decisions.md:13461-13478`
- browser-view-token-values: `foundations/invariants.md:478-486`
- content-identifiers: `foundations/invariants.md:236-246`
- document-test-memory-limit: `foundations/invariants.md:1198-1206`
- browser-view: `foundations/part_map.md:3-32`

Files:

- `guidelines/styleguide-browser-view.md` (whole)
- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-browser-module.md` (whole)
- `src/browser/AGENTS.md` (whole)

## State at the dispatch

- Slices 14 to 23 added the catalog's items, the loot, the effects and wear of clothing (`src/browser/sim/worn.ts`) and of the shield. Until your slice, the chest list and the pick word a piece of clothing and of the shield with a weapon's words and show „NaN” and „undefined”.
- View tests that fail since earlier slices added items (`gear-editor`, `gear-rule-panel`, `program-editor`, `repair-pick`) belong to later slices; report any of them that fails for you with its result on your base.

## Your walk (`walkthrough.md`): add these cases to your own

Earlier slices walked no running product for these; walk them where the running game lets you, in the same session, and name any you leave unchecked with the reason: the new items of food, fire and healing in the picks of „Wytwórz”, „Zjedz”, „Zasil”, „Zapal” and „Opatrz” and in the credits; the new weapons in the pick of „Uderz” and „Napraw”; the skin, the fang and the fur known after a beaten wolf or bear (composed state is fine); a wolf's blow against a character holding the shield, in the record of the fight. Do not widen your *Change* for them: a fault outside your slice is named in your report, not fixed.

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-24/` of the worktree. The rule, word for word:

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

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-24-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
