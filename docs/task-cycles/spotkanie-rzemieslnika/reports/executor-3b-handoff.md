# Handoff: executor of slice 3b (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: 40e63e19100a291511e199e897031fa9e203012d
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-3b-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-3b/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 3b — the craftsman's icon picked, and its title recorded

- **Goal:** The icon of the craftsman is picked: a craftsman's tool of game-icons.net other than the hammer `claw-hammer`, which the actions „Wytwórz” have, legible at the size of the game's icons beside the mage's `cultist`. Its title, author and page are read on the icon's page, never guessed, the page is archived, and Foundation entries, row 13 records them; Foundation entries, row 14 rests on it, its sentence unchanged. Limits: the SVG file itself comes in slice 4, since the test of `icon-credits` asks a credit of every icon file and the credits come from the data. The report names the icon, its page and the ways seen, with a picture of it for the merge request.
- **Change:** `foundations/environment_facts.md` · `foundations/invariants.md`
- **Read:** `.runs/task-cycles/spotkanie-rzemieslnika/task.md:27-27` To do, point 1 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:310-310` Settlements to record, item 7 · `foundations/decisions.md:5148-5222` D-27 · `foundations/decisions.md:11157-11189` D-291 · `foundations/invariants.md:331-341` icon-credits · `foundations/environment_facts.md:235-239` game-icons-cultist-title · `.claude/skills/the-way-record-invariant/SKILL.md` · `.the-way/elements/invariants/skill/SKILL.md` · `.claude/skills/the-way-record-environment-fact/SKILL.md` · `.the-way/elements/environment-facts/skill/SKILL.md` · `tests/view/icon-credits.test.mjs`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/view/icon-credits.test.mjs`
- **Depends on:** none


## Foundation entries, current ranges

- D-27: foundations/decisions.md:5177-5252
- D-291: foundations/decisions.md:11270-11303
- icon-credits: foundations/invariants.md:330-341
- game-icons-cultist-title: foundations/environment_facts.md:235-240

## Passages of the task and the spec your Read names, word for word

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:27-27 To do, point 1

1. Rzemieślnik staje w danych gry jako drugi archetyp: nazwa „Rzemieślnik” i słowo, którym archetyp stoi w zdaniach gry, „rzemieślnik” (punkt 14); ikona z game-icons.net, która przedstawia narzędzie rzemieślnika inne niż młotek (ikonę `claw-hammer` mają już czynności „Wytwórz” i „Wytwórz — ognisko”), wybrana przez cykl i pokazana w opisie prośby o scalenie (Q6, punkt 1), z tytułem ikony ze strony game-icons.net w danych archetypu (`iconTitle`, pole wymagane, `src/browser/sim/data/archetypes.ts:10-11`) i z linią w sekcji kredytów, która bierze ikony archetypów z danych (`src/browser/view/credit-lines.ts:68`; D-291). Ikona to też plik SVG wprost w `assets/icons/`, który kontener podaje pod `/icons/<nazwa pliku>` (`loop2-container-icons`), wpis w `ICON_CREDITS` (`src/browser/view/credits.ts`, jak `cultist` maga) z autorem i stroną ikony, tytuł i autor pliku wypisane w teście `tests/view/icon-credits.test.mjs` (`TITLES`, `AUTHORS`) i ikona archetypu w `ARCHETYPE_ICONS` testu `tests/view/icons.test.mjs`; tytuł ikony, odczytany ze strony ikony na game-icons.net, a nie zgadnięty, staje jako nowy fakt środowiska `game-icons-<nazwa pliku>-title` ze stroną i jej kopią w archiwum (przez `the-way-record-environment-fact`), a niezmiennik `icon-credits` dopisuje go do *Rests on*, jak fakt `game-icons-cultist-title` maga. Predyspozycje przetrwania maga bez czarów: Eksploracja, Zbieranie małych przedmiotów, Wytwarzanie ogniska, Jedzenie, Opatrywanie małych ran, Walka bronią jednoręczną, Kopanie i Unik przed ciosem (definicja, *In scope* 1). „Wytwarzanie prostych narzędzi” zostaje w tym zadaniu przy magu, a umiejętności wytwarzania rzemieślnika wnosi zadanie 5 (D-479). Rzemieślnik nie ma energii natury, więc nie ma czarów i nic za nie nie płaci (D-175). To, czy archetyp ma energię natury, stoi w jego danych — mag ma, rzemieślnik nie ma — bo definicja mówi o postaci, „whose archetype has no nature energy” (wpis projektowany „How does a character with no nature energy light a fire?”, który zapisuje zadanie 5), a dane archetypu nie mają dziś takiego pola (`src/browser/sim/data/archetypes.ts`, typ `ArchetypeDef`); z tych danych biorą to wiersz ciała i warunek „Energia natury poniżej” (punkt 2).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:310-310 Settlements to record, item 7

| 7 | Archetyp nazywa się „Rzemieślnik”, a jego ikona to narzędzie rzemieślnika z game-icons.net inne niż młotek, który mają już czynności „Wytwórz”. | data or code: `src/browser/sim/data/archetypes.ts` | Q6, punkt 1 — wybór człowieka | nazwę archetypu i ikonę, także młotek, który czytałby się jak czynność |


## Note of the orchestrator

- Read the pages of game-icons.net and make their archive copy as the existing fact `game-icons-cultist-title` does. Requests to outside services carry no personal data of the user (no name, no e-mail).
- A picture of the picked icon for the merge request goes into `.runs/executor-3b/pictures/`; leave it there.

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
