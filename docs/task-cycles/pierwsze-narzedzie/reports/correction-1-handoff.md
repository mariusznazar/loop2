# Handoff: correction 1 after the human's remarks on the request, task pierwsze-narzedzie

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human, and never label an answer as the human's approval. You are a fresh agent on the task's branch.

- Worktree: `the task's worktree` — work from its root. Branch `task/pierwsze-narzedzie`, the request https://github.com/mariusznazar/loop2/pull/195.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant: "a correction for the human's remarks".
- The remarks: `docs/task-cycles/pierwsze-narzedzie/reports/correction-1-remarks.md`; they bind. They stand word for word below too.
- The correction's range starts at the head now, `84e61445ec0faa578fd96f26bdf07ff4f4a40441` (its code is that of `a4624e03`; the two commits above add and remove the cycle's record). The task's base is `f56b65ba595d01ba4d472c4479e0fe13dbf6bb3f`; the target branch has not moved since.
- Frozen task: `docs/task-cycles/pierwsze-narzedzie/task.md` (sha256 8e29635210a1200e).
- Reports you may read, under `docs/task-cycles/pierwsze-narzedzie/reports/`: `review-return-report.md` (the findings Minor 1 to 3 and its probe `review-return-probe-equip-hatchet.mjs`), `executor-10-report.md` (the side observation of the first click on „Wytwórz”) with `executor-10-click-probe.js`, and `review-whole-report.md` (Minor 16 and its out-of-scope findings).
- Trust boundary of the task: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`. Operation that cannot be undone: none.
- Report: `docs/task-cycles/pierwsze-narzedzie/reports/correction-1-report.md`; the report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file, through the shell where your tool refuses it.
- Your directory for working copies: `.runs/correction-1/`.
- `cycle.md` and the other files of the record directory are not yours to read.
- This computer is low on memory: one check, build or running copy of the game at a time, never the whole suite (`npm test` with no file). The dependencies of the worktree are installed.

## Orchestrator's answers that bind the correction

1. Items 1 to 3 of „Napraw albo przepuść”, the lines „Przepuść bez zadania” and „Przyjmujesz scalając 5–9” call for no change. The sentence of item 1 about the *Open questions* of the project plan is no work of this cycle, which writes nothing outside the product repository; the line on the review of the foundation calls for nothing.
2. The click on „Wytwórz” (item 4): first compare with the game before the change, the base `f56b65ba`, in a checkout of your own under `.runs/correction-1/` with `.the-way` populated and its dependencies installed, and remove it when done. Reasonable time means about one hour of work on the cause. A small fix is a local change to the rule window or its pick, with a test that fails before it, that redesigns neither the behaviour of a shared control nor the layout of the screen. Where the cause stays unclear after that time, or the fix would be larger, fix nothing and report what you established: whether the base shows it too and what moves the page. Say in your report which of these happened, and whether the base shows the fault. A fix of what a user sees takes the walk through the running product and the screenshot as your method gives.
3. Minor 1: the case the remark asks beside `tests/sim/gear-wear.test.mjs:170` runs „Załóż — Toporek” to its end and reads the piece in the pocket; D-456's *Verification* gets the example back, written as the decisions' method writes a part a test holds.
4. Minor 3: make the case and the sentence agree; prefer a case that reads the wear on the character of the map run „Restart” starts, where that stays small.
5. Write the foundation changes through `.the-way/elements/decisions/skill/SKILL.md` read as a file, as `.the-way/task-cycle/skill/foundation_step.md` gives. D-380's binding sentences stand at 599 of 600 words.

## Foundation and guidelines

Read whole the entries your changes touch, by identifier (`foundations/decisions.md`): D-456, D-145, D-458; for the click, reach for the decisions of the rule window and its pick as you need them and name each reach. Guideline files, each whole before you change a file of theirs: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`; the rules of `guidelines/styleguide-browser-view.md` „Program editor” and „The window of a rule and of a rule group” where you change the view. For the running game: `.claude/skills/loop2-play/SKILL.md`.

## The remarks, word for word

Uwagi doradcy dnia w imieniu Mariusza

**Napraw albo przepuść**

1. Pomiar balansu z reguł nigdy nie ma toporka — **przepuść w tej prośbie, bez osobnego zadania.** Pomiar map przebudowuje zaraz zadanie 14 (ściany drabiny), które i tak stroi Zbocze, ściany i ich pomiar; luka trafia do *Open questions* planu projektu jako warunek dla zadania 14: zanim ściany i stopnie dostaną liczby, pomiar z reguł ma mieć drogę do toporka (włókno na sznur z mapy przed Zboczem albo inna droga). Zrobienie tego tutaj kosztowałoby godzinę liczenia i ruszyłoby udziały, które zadanie 14 i tak ustawi od nowa.
2. Części zmiany nikt nie oglądał w działającej grze — **przepuść** (trzymają je testy).
3. Przegląd całej zmiany przeczytał w całości 6 z 77 decyzji — **przepuść** (zdania wiążące przeczytane, zmienione wpisy krok powrotny przeczytał w całości).
4. Pierwsze kliknięcie „Wytwórz” na ekranie Programy przy 1280 × 720 nic nie robi — **popraw w tej prośbie**: najpierw porównaj z grą sprzed zmiany (baza f56b65ba); jeśli przyczyna wyjdzie i poprawka jest mała — popraw z testem; jeśli przyczyna się nie wyjaśni w rozsądnym czasie albo poprawka okaże się duża — nie poprawiaj, tylko opisz w prośbie, co ustalono (czy jest w bazie, co przesuwa stronę).

**Minor findings — popraw w tej samej rundzie**

- Minor 1: D-456 straciło w *Verification* przykład „Załóż — Toporek” wkładającego toporek do kieszeni, a żaden test nie prowadzi tej czynności do końca — dodaj taki przypadek (obok `tests/sim/gear-wear.test.mjs:170`) i przywróć przykład.
- Minor 2: komentarze testów cytujące całe zdanie, choć przypadek sprawdza jego część — niech cytują część, którą sprawdzają (`tests/sim/data.test.mjs:1221`, `tests/sim/gear-state.test.mjs:83`, `tests/sim/hatchet-gathering.test.mjs:157`, `tests/view/hatchet-time.test.mjs:66`).
- Minor 3: *Verification* D-145 twierdzi o „Restart” do następnego przejścia, a przypadek czyta zużycie u postaci drużyny — doprowadź zdanie i przypadek do zgody (albo przypadek robi „Restart”, albo zdanie mówi to, co przypadek sprawdza).
- Findings outside the task's scope 2: komentarz `withCatalogItems` (`tests/sim/saved-game.test.mjs:39`) mówi nieprawdę o skrzynce — popraw zdanie.

**Przepuść bez zadania:** Minor 4 i 5, Findings outside the task's scope 3 i 4 (dziś nic się nie psuje).

**Przyjmujesz scalając 5–9:** przyjęte.

Przegląd fundamentu loop2 (79 scaleń): linia w backlogu stoi z datą ustawioną przez Mariusza — bez zmian.

## Checks

Run the focused checks of the files you change, one at a time, `python -B .the-way/elements/common/foundation_check.py` (0 errors at the head), and Prettier and ESLint on the changed files. Commit by path.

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
