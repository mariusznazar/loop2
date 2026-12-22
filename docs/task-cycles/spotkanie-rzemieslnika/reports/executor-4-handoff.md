# Handoff: executor of slice 4 (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: af19b3d9f399a03108c66ed5521185960a60d3e7
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-4-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-4/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 4 — the craftsman in the game's data, with its icon

- **Goal:** The data hold the craftsman as the second archetype: name „Rzemieślnik”, the word of the game's sentences „rzemieślnik” (the mage's „mag”), no nature energy (the mage has it), its icon and title, its four sheets among the scene's figures, and the eight predispositions exploration, gathering of small items, crafting of a campfire, eating, tending of small wounds, one-handed combat, kicking and dodging (Foundation entries, rows 11 and 12). The icon is the one slice 3b picked, whose title, author and page stand in Foundation entries, row 13; its SVG file is prepared as the mage's `cultist.svg` is. The credits section shows the icon's line after the mage's, which this slice walks through itself. The other fields the archetype needs for the meeting come in slice 10. Limits: `CREATED_ARCHETYPE` stays; no control offers the craftsman; „Wytwarzanie prostych narzędzi” stays the mage's.
- **Change:** `src/browser/sim/data/archetypes.ts` · `src/browser/sim/data/scene.ts` · `assets/icons/<icon>.svg` · `src/browser/view/credits.ts` · `tests/view/icon-credits.test.mjs` · `tests/view/icons.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `tests/sim/archetypes.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:27-27` To do, point 1 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:54-54` To do, point 14 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:310-310` Settlements to record, item 7 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:318-318` Settlements to record, item 15 · Foundation entries, row 7 · `foundations/invariants.md:319-329` icon-file-content · `foundations/invariants.md:331-341` icon-credits · `foundations/invariants.md:343-352` loop2-container-icons · `foundations/invariants.md:236-246` content-identifiers, changed by Foundation entries, row 26 · Foundation entries, rows 13 and 14 · `tests/view/icons.test.mjs:160-195` titles · `tests/view/icons.test.mjs:300-350` ARCHETYPE_ICONS, NAMED · `tests/view/icons.test.mjs:484-502` the archetype's line of the credits · `tests/view/icons.test.mjs:556-568` the archetype's icon in the data · `tests/sim/data.test.mjs:1485-1500` the archetype and the pace are in data · `.claude/skills/loop2-play/SKILL.md:23-103` Start the game, Operate the game with Playwright CLI
- **Model:** cheaper
- **Risk:** trust boundary — `assets/icons/**`
- **Checks:** `npm test -- tests/sim/archetypes.test.mjs`, written first, failing: the two words, the flag of nature energy, the eight predispositions, no spell among them · `npm test -- tests/view/icon-credits.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/invariants/test_icon_file_content.py` · `npm run build`
- **Depends on:** Slice 3 · Slice 3b · Foundation entries, row 13

Rows of the task's *Settlements to record* that the section above names:
- row 7 — Archetyp nazywa się „Rzemieślnik”, a jego ikona to narzędzie rzemieślnika z game-icons.net inne niż młotek, który mają już czynności „Wytwórz”.
- row 15 — Każdy archetyp ma w danych, obok nazwy, słowo, którym stoi w zdaniach gry — „mag”, „rzemieślnik” — a nazwa „Mag żywiołów” zostaje na kafelku „+ nowa postać” i na ekranie Postać; niezmiennik `content-identifiers` i jego test obejmują też to słowo.


## Foundation entries, current ranges

- icon-file-content: foundations/invariants.md:318-329
- icon-credits: foundations/invariants.md:330-341
- loop2-container-icons: foundations/invariants.md:342-352
- content-identifiers: foundations/invariants.md:236-246
- Foundation entries, row 7: D-271, foundations/decisions.md:5446-5590
- Foundation entries, row 26: content-identifiers

## Passages of the task and the spec your Read names, word for word

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:27-27 To do, point 1

1. Rzemieślnik staje w danych gry jako drugi archetyp: nazwa „Rzemieślnik” i słowo, którym archetyp stoi w zdaniach gry, „rzemieślnik” (punkt 14); ikona z game-icons.net, która przedstawia narzędzie rzemieślnika inne niż młotek (ikonę `claw-hammer` mają już czynności „Wytwórz” i „Wytwórz — ognisko”), wybrana przez cykl i pokazana w opisie prośby o scalenie (Q6, punkt 1), z tytułem ikony ze strony game-icons.net w danych archetypu (`iconTitle`, pole wymagane, `src/browser/sim/data/archetypes.ts:10-11`) i z linią w sekcji kredytów, która bierze ikony archetypów z danych (`src/browser/view/credit-lines.ts:68`; D-291). Ikona to też plik SVG wprost w `assets/icons/`, który kontener podaje pod `/icons/<nazwa pliku>` (`loop2-container-icons`), wpis w `ICON_CREDITS` (`src/browser/view/credits.ts`, jak `cultist` maga) z autorem i stroną ikony, tytuł i autor pliku wypisane w teście `tests/view/icon-credits.test.mjs` (`TITLES`, `AUTHORS`) i ikona archetypu w `ARCHETYPE_ICONS` testu `tests/view/icons.test.mjs`; tytuł ikony, odczytany ze strony ikony na game-icons.net, a nie zgadnięty, staje jako nowy fakt środowiska `game-icons-<nazwa pliku>-title` ze stroną i jej kopią w archiwum (przez `the-way-record-environment-fact`), a niezmiennik `icon-credits` dopisuje go do *Rests on*, jak fakt `game-icons-cultist-title` maga. Predyspozycje przetrwania maga bez czarów: Eksploracja, Zbieranie małych przedmiotów, Wytwarzanie ogniska, Jedzenie, Opatrywanie małych ran, Walka bronią jednoręczną, Kopanie i Unik przed ciosem (definicja, *In scope* 1). „Wytwarzanie prostych narzędzi” zostaje w tym zadaniu przy magu, a umiejętności wytwarzania rzemieślnika wnosi zadanie 5 (D-479). Rzemieślnik nie ma energii natury, więc nie ma czarów i nic za nie nie płaci (D-175). To, czy archetyp ma energię natury, stoi w jego danych — mag ma, rzemieślnik nie ma — bo definicja mówi o postaci, „whose archetype has no nature energy” (wpis projektowany „How does a character with no nature energy light a fire?”, który zapisuje zadanie 5), a dane archetypu nie mają dziś takiego pola (`src/browser/sim/data/archetypes.ts`, typ `ArchetypeDef`); z tych danych biorą to wiersz ciała i warunek „Energia natury poniżej” (punkt 2).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:54-54 To do, point 14

14. Każdy archetyp ma w danych, obok nazwy, słowo, którym stoi w zdaniach gry — mag „mag”, rzemieślnik „rzemieślnik” — a nazwa „Mag żywiołów” zostaje na kafelku „+ nowa postać”, na karcie postaci w Siedzibie i na ekranie Postać (Q10 b). Zdania gry, które nazywają archetyp — pasek odkrycia i wpis kroniki „Poznano: rzemieślnik” (punkt 4), powód „robi to {archetyp}” (punkt 3) i teksty śmierci i walki (punkt 15) — biorą to słowo z danych. Niezmiennik `content-identifiers` i jego test (`tests/sim/content-identifiers.test.mjs`) obejmują także to słowo, tak jak dziś nazwę z danych, tak żeby słowo wpisane wprost w plik widoku, np. „robi to mag”, nie przeszło testu — także z wielką pierwszą literą, bo tak słowo zaczyna zdanie (punkt 15): test, który szuka słowa z wielkością liter z danych, nie złapałby „Mag zamarzł” ani „Mag odskakuje”, które dziś stoją wprost w `src/browser/view/now-lines.ts` i `src/browser/view/combat-line.ts`, a jedyne „mag” małą literą poza danymi stoi w komentarzu (`judging-lines.ts`, `deathWords`); test danych archetypów sprawdza nowe pole.

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:310-310 Settlements to record, item 7

| 7 | Archetyp nazywa się „Rzemieślnik”, a jego ikona to narzędzie rzemieślnika z game-icons.net inne niż młotek, który mają już czynności „Wytwórz”. | data or code: `src/browser/sim/data/archetypes.ts` | Q6, punkt 1 — wybór człowieka | nazwę archetypu i ikonę, także młotek, który czytałby się jak czynność |

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:318-318 Settlements to record, item 15

| 15 | Każdy archetyp ma w danych, obok nazwy, słowo, którym stoi w zdaniach gry — „mag”, „rzemieślnik” — a nazwa „Mag żywiołów” zostaje na kafelku „+ nowa postać” i na ekranie Postać; niezmiennik `content-identifiers` i jego test obejmują też to słowo. | data or code: `src/browser/sim/data/archetypes.ts` · sentence of invariant `content-identifiers` | Q10 b (Not chosen: a, c) — wybór człowieka | „robi to mag żywiołów” z nazwy małą literą albo zmianę nazwy maga; słowo wpisane wprost w widok, którego test nie łapie |


## Note of the orchestrator

- The icon slice 3b picked: `anvil` by Lorc, https://game-icons.net/1x1/lorc/anvil.html, title fact `game-icons-anvil-title`; a downloaded copy of the SVG lies in `.runs/executor-3b/pictures/anvil.svg` (from outside: check it is the plain icon before you prepare the file as `cultist.svg` is).
- The slice changes what a player sees (the credits line of the icon). Walk that through: run the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Working copies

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
