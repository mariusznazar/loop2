# Handoff — executor of slice 19

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `make-change`, variant "a slice, or the retry of a slice". Read `.the-way/task-cycle/change/SKILL.md` and follow it; read a file it names only when the step or variant that names it comes.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`. Your base is 355da44bbfffff45a662f7c33b7bb8ed7a4dceb8. Every file you edit lies inside this worktree: give each edit the worktree's full path, never a path of the main checkout `src`. Read every file your *Read* names, the guidelines included, before you change code. Commit by explicit paths, commit messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3); never use another copy.

**Task and plan.** Frozen task `docs/task-cycles/wyglad-wspolny/task.md`, plan `docs/task-cycles/wyglad-wspolny/plan.md`. Your section of the plan and the passages of the task it names are copied below word for word.

**Answers of step 4.** Trust boundary: no. Irreversible operation: no. Open design choice: none. Never settle a reserved choice. A file the part map names as a trust boundary is not yours to change; if the work needs one, name it in your report.

**Choices of the cycle that bind you.** The *Choices* of the plan, copied below, stand. Quoted passages in tests follow the entries as they now stand in the foundation: a test quotation is moved to the entry's words, never the entry to the test. The styleguide is read by the ranges your *Read* names, found by their headings: this stands in place of reading it whole.

**Ranges as the worktree stands now** (they replace the plan's line numbers):

- Foundation entries row 12: D-500 — `foundations/decisions.md:5612-5628`
- Foundation entries row 13: collapser — `foundations/glossary.md:356-361`
- Foundation entries row 17: D-199 — `foundations/decisions.md:7849-7907`
- D-416 — `foundations/decisions.md:4856-4915`
- content-identifiers — `foundations/invariants.md:236-247`
- browser-view-token-values — `foundations/invariants.md:478-487`
- browser-view-focus-outline — `foundations/invariants.md:488-497`
- `foundations/part_map.md:3-33` browser-view
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `guidelines/styleguide-browser-view.md:421-445` the collapser in States of shared controls
- `guidelines/styleguide-browser-view.md:799-911` Nothing scrolls to the side; Everything is done by touch; A change is checked in both layouts
- `guidelines/styleguide-browser-view.md:1090-1101` Focus does not fall to the page
- `guidelines/styleguide-browser-view.md:1444-1524` The screen Wiedza
- `guidelines/styleguide-browser-view.md:1525-1535` The screen Postać, its examples
- `guidelines/styleguide-browser-view.md:1688-1712` The screen Postać, the row of a tree
- `src/browser/view/controls/react-button.tsx:1-60` the kinds of the button
- `src/browser/styles.css:984-1039` the collapser and its row
- `tests/view/character-screen.test.mjs:1081-1214` the folds and the rows of the trees
- `tests/view/knowledge-screen.test.mjs:74-92` the folds of the trees
- `tests/view/knowledge-screen.test.mjs:295-571` the trees
- `.claude/skills/loop2-play/SKILL.md`

**Walk.** The walk through your change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives (`.claude/skills/loop2-play/SKILL.md` says how to run the game). The limit on the full gate below does not hold it back.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Run the focused checks your section names. `foundation_check.py` may still report broken quotations in test files that later slices change; name them. Where `node_modules` is absent in the worktree, run `npm ci` there.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/executor-19-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/executor-19/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

---

## Your section of the plan (`docs/task-cycles/wyglad-wspolny/plan.md`)

### Slice 19 — the collapser at the tree rows of Postać and Wiedza

- **Goal:** Every tree row of the screen Postać and of the screen Wiedza folds by the collapser of
  Slice 5 at its start (To do 10 and 11), named by the tree's name, the whole row on `highlight` under
  the pointer and folding on a click or a touch, the keyboard stopping at the collapser alone, which
  says by `aria-expanded` whether the tree stands open; no „▸” or „▾” stays on either screen. The rest of
  the look of the two screens stands already (Slices 7, 8, 20 and 21). The line ranges of *Read* are those
  of the files at 1c89aaae and are read as they stand, with no shift; the lines of a file Slice 8 or
  Slice 20 changed are found by their names. Written first: the cases in
  `tests/view/character-screen.test.mjs` and `tests/view/knowledge-screen.test.mjs`, whose quotations
  of D-199 follow the changed entry. Walk the trees of both screens in both layouts, folded and open.
  Added by the orchestrator, from slice 5: a screen draws the collapser as
  `<ReactButton kind="collapser" label expanded />` in a row of the class `collapser-row`; a click on
  the button bubbles to the row, so a row with its own `onClick` gives the collapser none.
  Added by the orchestrator, from slice 20: after a tap on the phone a tree's row stood in a blue-teal
  fill, likely the browser's own tap highlight on the clickable row (not compared with the base);
  check it on the rows with the collapser.
- **Change:** `src/browser/view/character-trees.tsx` · `src/browser/character-screen.css` ·
  `src/browser/view/knowledge-screen.tsx` · `src/browser/knowledge-screen.css` ·
  `tests/view/character-screen.test.mjs` · `tests/view/knowledge-screen.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:61-62` To do ·
  Foundation entries, rows 12, 13 and 17 · `foundations/decisions.md:4856-4915` D-416 ·
  `foundations/invariants.md:236-247` content-identifiers ·
  `foundations/invariants.md:478-497` browser-view-token-values; browser-view-focus-outline ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:421-445` the collapser in States of shared controls ·
  `guidelines/styleguide-browser-view.md:799-911` Nothing scrolls to the side; Everything is done by touch; A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1090-1101` Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1444-1524` The screen Wiedza ·
  `guidelines/styleguide-browser-view.md:1525-1535` The screen Postać, its examples ·
  `guidelines/styleguide-browser-view.md:1688-1712` The screen Postać, the row of a tree ·
  `src/browser/view/controls/react-button.tsx:1-60` the kinds of the button ·
  `src/browser/styles.css:975-1030` the collapser and its row ·
  `tests/view/character-screen.test.mjs:957-1090` the folds and the rows of the trees ·
  `tests/view/knowledge-screen.test.mjs:74-92` the folds of the trees ·
  `tests/view/knowledge-screen.test.mjs:295-571` the trees ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/view/knowledge-screen.test.mjs` ·
  `npm test -- tests/view/spell-trees.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Slice 7 · Slice 8 · Slice 20 · Foundation entries, rows 12 and 17

## Passages of the task

#### `docs/task-cycles/wyglad-wspolny/task.md:61-62`

10. Zwijak — rodzaj wspólnego przycisku (rzutowana decyzja „What folds and unfolds a part of a screen of the browser view?”): kwadrat 32 px na komputerze i 40 px na telefonie (ustalenia makiet: „kwadratowy przycisk 32 px (40 px na telefonie)”), z ramką w `control-border`, na początku wiersza, z grubym szewronem w prawo, gdy to, co zwija, jest zwinięte, i obróconym o ćwierć obrotu w dół, gdy stoi otwarte; cały wiersz zwijaka bierze `highlight` pod kursorem i zwija albo rozwija na kliknięcie albo dotknięcie, klawiatura zatrzymuje się tylko na zwijaku, który mówi `aria-expanded`, czy to, co zwija, stoi otwarte, a cel dotyku trzyma wiersz (D-396). W nagłówku grupy reguł zwijak stoi pierwszy, przed uchwytem, w obu układach, a jego cel dotyku to jego własne pole 48 × 48 px wokół kwadratu, bo kliknięcie w inne miejsce tego nagłówka nie zwija (pozycja 11); cały nagłówek grupy bierze `highlight` pod kursorem, jak dziś.
11. Zwijak stoi w miejscu każdego dzisiejszego zwijania: wiersze drzew na ekranie Postać i w Wiedzy, nagłówek grupy reguł (gdzie zwija tylko zwijak, a kliknięcie w inne miejsce nagłówka robi to, co dziś), sekcja „Plan wyprawy” na ekranie Programy (D-180), zwinięta lista rozwiązanych map w katalogu ekranu Mapy i sekcja „Autorzy grafiki” na karcie logowania i w Siedzibie (D-27, dziś `<details>`); „zmień ▾” i inne wybory, które otwierają swoje pozycje, zachowują swój znak. Wiersz „{n} rozwiązane” to lista, nie sekcja: ma zwijak i swój tekst, bez belki i bez nagłówka sekcji. Wiersz „Autorzy grafiki” to podpis wiersza zwijaka, a sekcją jest to, co zwijak rozwija: zwijak, za nim „Autorzy grafiki” w `text-secondary`, 13 px, bez belki i bez karty, jak odnośnik na dole Siedziby w makiecie (`siedziba.html`, linie 126–127 i 277) (Q8, pytanie 3, droga b).

## Choices of the plan

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| „styleguide by ranges”: each slice reads the rules of the styleguide it needs by ranges of lines, found by their headings where an earlier slice moved them; the styleguide whole with `guidelines/testing.md` passes the limit of one agent before any code | the whole styleguide in each slice | a rule outside the ranges is missed until the review of the whole change |
| „quoted passages”: the writer of the foundation step keeps word for word each passage a test quotes whose meaning does not change, and adds new meaning as new sentences | rewording entries freely | many test files carry broken quotations that slices must move |
| The text sizes keep today's token names and take new values (label and detail 13, body 15, heading, map title and game title 17, map card title 24), with new `--font-size-section` 18 and `--font-size-title` 24 | five new tokens by the names of the mockups, renaming every stylesheet | two tokens of equal value stay; a later rename is mechanical |
| Sizes by place are variants and classes of the shared controls whose rules stand in `src/browser/styles.css` | custom properties set by each screen's stylesheet; sizes written per screen on the controls | a place missing its class keeps 40 px; adding it is one line |
| The main button under the pointer underlines its text, pressed it also draws a frame inside the fill in `on-accent` (To do 6, agent's choice, to be named in the request) | `text-strong` as a fill or a frame, a role outside its meaning | a change of one style rule |
| An unchosen tab's text stands in `text-secondary`, as the *Rationale* of the projected D-276 says | `text-label`, which D-40 no longer gives to names of sections | a change of one style rule |
| The chevron of the collapser is an SVG drawn by the shared control in the colour of its text | an icon file in `assets/icons/` (a trust boundary, with a credit) | redrawing in one component |
| The switch of a setting and the bar of tabs are new controls in files of their own | kinds of `ReactButton` | a move of code inside `controls/` |
| The list of credits stays in the document, hidden while folded | the list drawn only while open, which empties the static markup the invariant icon-credits reads | one condition in one component |
| The heading of a form on the login card and the name of a map on its card are titles at 24 px; the card heading has no belt | section headings with a belt, outside the closed list of To do 5 | a class on two headings |
| „Zabierz”, „Wynieś”, the headings of the tiers on Postać and of the sections of a pick are group headings; „sprawdzane od góry” stays a note | section headings with a belt, a new use of `accent` | a class per heading |
| The styleguide is written first (Slices 1 and 2), so each code slice reads the rules it follows | each code slice writing its own rules, many slices changing one large document | a rule that the code proves wrong is corrected by the slice that finds it, with a reviewer's note |
| Quotations of D-44 in test files no slice changes, and the walk of every screen, are a last slice | spreading them over unrelated slices | a slice more |
