# Handoff — executor of slice 15

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `make-change`, variant "a slice, or the retry of a slice". Read `.the-way/task-cycle/change/SKILL.md` and follow it; read a file it names only when the step or variant that names it comes.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`. Your base is ddae9b06fff0ccf78181da6c0321b73dc32b7120. Every file you edit lies inside this worktree: give each edit the worktree's full path, never a path of the main checkout `src`. Read every file your *Read* names, the guidelines included, before you change code. Commit by explicit paths, commit messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3); never use another copy.

**Task and plan.** Frozen task `docs/task-cycles/wyglad-wspolny/task.md`, plan `docs/task-cycles/wyglad-wspolny/plan.md`. Your section of the plan and the passages of the task it names are copied below word for word.

**Answers of step 4.** Trust boundary: no. Irreversible operation: no. Open design choice: none. Never settle a reserved choice. A file the part map names as a trust boundary is not yours to change; if the work needs one, name it in your report.

**Choices of the cycle that bind you.** The *Choices* of the plan, copied below, stand. Quoted passages in tests follow the entries as they now stand in the foundation: a test quotation is moved to the entry's words, never the entry to the test. The styleguide is read by the ranges your *Read* names, found by their headings: this stands in place of reading it whole.

**Ranges as the worktree stands now** (they replace the plan's line numbers):

- Foundation entries row 5: D-44 — `foundations/decisions.md:5185-5209`
- Foundation entries row 12: D-500 — `foundations/decisions.md:5612-5628`
- Foundation entries row 16: D-27 — `foundations/decisions.md:5011-5068`
- icon-file-content — `foundations/invariants.md:319-330`
- icon-credits — `foundations/invariants.md:331-342`
- browser-view-token-values — `foundations/invariants.md:478-487`
- browser-view-focus-outline — `foundations/invariants.md:488-497`
- `foundations/part_map.md:3-33` browser-view
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `guidelines/styleguide-browser-view.md:558-596` A stylesheet of its own
- `guidelines/styleguide-browser-view.md:799-883` Scrolling; touch
- `tests/view/account-screen.test.mjs:2875-2895` the quotation of D-44
- `tests/view/account-screen.test.mjs:5540-5600` the credits after signing in
- `tests/view/account-screen.test.mjs:5880-5920` the credits on the card
- `tests/view/account-screen.test.mjs:6175-6230` the credits through the card's states
- `.claude/skills/loop2-play/SKILL.md`

**Walk.** The walk through your change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives (`.claude/skills/loop2-play/SKILL.md` says how to run the game). The limit on the full gate below does not hold it back.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Run the focused checks your section names. `foundation_check.py` may still report broken quotations in test files that later slices change; name them. Where `node_modules` is absent in the worktree, run `npm ci` there.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/executor-15-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/executor-15/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

### Slice 15 — the section of credits behind a collapser

- **Goal:** The section of credits on the login card and at the bottom of Siedziba is a row of the
  collapser of Slice 5 followed by „Autorzy grafiki” in `text-secondary` at 13 px, with no belt, no
  section heading and no card; what the collapser unfolds is the section. It stands folded at each
  building; the whole row folds on a click and takes `highlight` under the pointer. The list of credits
  stays in the document and is hidden while folded, so every credit is there as before. No `details`
  element remains. Written first: the reading of `tests/invariants/test_icon_credits.py`, whose
  `<details>` becomes the collapser's section (the reason: To do 11 and Foundation entries, row 12), and
  the cases of `tests/view/icons.test.mjs`, `tests/view/account-screen.test.mjs` and
  `tests/view/headquarters-screen.test.mjs`, whose quotations of D-27 and D-44 follow the changed
  entries. Walk both places in both layouts.
  Added by the orchestrator, from slice 5: a screen draws the collapser as
  `<ReactButton kind="collapser" label expanded />` in a row of the class `collapser-row`; a click on
  the button bubbles to the row, so a row with its own `onClick` gives the collapser none.
  Added by the orchestrator, from slice 7: the space above „Autorzy grafiki” on Siedziba grew from 16
  to 32 px, since the gap of the cards no longer collapses with the `margin-top` of
  `.headquarters details` (`src/browser/credits.css:13-14`).
- **Change:** `src/browser/view/credits-section.tsx` · `src/browser/credits.css` ·
  `tests/invariants/test_icon_credits.py` · `tests/view/icons.test.mjs` ·
  `tests/view/account-screen.test.mjs` · `tests/view/headquarters-screen.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:62-62` To do ·
  Foundation entries, rows 5, 12 and 16 · `foundations/invariants.md:319-342` icon-file-content; icon-credits ·
  `foundations/invariants.md:478-497` browser-view-token-values; browser-view-focus-outline ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:465-503` A stylesheet of its own ·
  `guidelines/styleguide-browser-view.md:689-765` Scrolling; touch ·
  `tests/view/account-screen.test.mjs:2875-2895` the quotation of D-44 ·
  `tests/view/account-screen.test.mjs:5540-5600` the credits after signing in ·
  `tests/view/account-screen.test.mjs:5880-5920` the credits on the card ·
  `tests/view/account-screen.test.mjs:6175-6230` the credits through the card's states ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/invariants/test_icon_credits.py` · `npm test -- tests/view/icons.test.mjs` ·
  `npm test -- tests/view/account-screen.test.mjs` · `npm test -- tests/view/headquarters-screen.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  ruff check and ruff format check of the changed Python file with `.runs/quality-venv` where it exists ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Slice 7 · Foundation entries, rows 12 and 16

## Passages of the task

#### `docs/task-cycles/wyglad-wspolny/task.md:62-62`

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
