# Handoff — executor of slice 5

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `make-change`, variant "a slice, or the retry of a slice". Read `.the-way/task-cycle/change/SKILL.md` and follow it; read a file it names only when the step or variant that names it comes.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`. Your base is ccb3a2fd939568d48c5307879a9966af1d4414a1. Every file you edit lies inside this worktree: give each edit the worktree's full path, never a path of the main checkout `src`. Read every file your *Read* names, the guidelines included, before you change code. Commit by explicit paths, commit messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3); never use another copy.

**Task and plan.** Frozen task `docs/task-cycles/wyglad-wspolny/task.md`, plan `docs/task-cycles/wyglad-wspolny/plan.md`. Your section of the plan and the passages of the task it names are copied below word for word.

**Answers of step 4.** Trust boundary: no. Irreversible operation: no. Open design choice: none. Never settle a reserved choice. A file the part map names as a trust boundary is not yours to change; if the work needs one, name it in your report.

**Choices of the cycle that bind you.** The *Choices* of the plan, copied below, stand. Quoted passages in tests follow the entries as they now stand in the foundation: a test quotation is moved to the entry's words, never the entry to the test. The styleguide is read by the ranges your *Read* names, found by their headings: this stands in place of reading it whole.

**Ranges as the worktree stands now** (they replace the plan's line numbers):

- Foundation entries row 3: D-40 — `foundations/decisions.md:5113-5135`
- Foundation entries row 4: D-42 — `foundations/decisions.md:5151-5169`
- Foundation entries row 12: D-500 — `foundations/decisions.md:5612-5628`
- Foundation entries row 13: collapser — `foundations/glossary.md:356-361`
- Foundation entries row 15: switch of a setting — `foundations/glossary.md:368-372`
- Foundation entries row 20: D-396 — `foundations/decisions.md:5572-5592`
- Foundation entries row 22: D-501 — `foundations/decisions.md:5629-5643`
- D-486 — `foundations/decisions.md:11332-11348`
- D-395 — `foundations/decisions.md:4796-4810`
- D-265 — `foundations/decisions.md:4388-4435`
- browser-view-framework — `foundations/invariants.md:35-44`
- browser-view-token-values — `foundations/invariants.md:478-487`
- browser-view-focus-outline — `foundations/invariants.md:488-497`
- design-token-sources — `foundations/invariants.md:508-517`
- application-build-kitchen-sink — `foundations/invariants.md:518-527`
- `foundations/part_map.md:3-33` browser-view
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `guidelines/styleguide-browser-view.md:262-542` States of shared controls
- `guidelines/styleguide-browser-view.md:799-883` Nothing scrolls to the side; Everything is done by touch
- `guidelines/styleguide-browser-view.md:1864-1947` The window of a rule and of a rule group
- `tests/view/shared-controls.test.mjs:1-350` the kinds of the button
- `tests/view/rule-panel-descriptions.test.mjs:75-130` the switch „Opisy”
- `.claude/skills/loop2-play/SKILL.md`

**Walk.** The walk through your change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives (`.claude/skills/loop2-play/SKILL.md` says how to run the game). The limit on the full gate below does not hold it back.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Run the focused checks your section names. `foundation_check.py` may still report broken quotations in test files that later slices change; name them. Where `node_modules` is absent in the worktree, run `npm ci` there.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/executor-5-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/executor-5/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

### Slice 5 — the collapser, the switch of a setting and the switch „Opisy”

- **Goal:** Two shared controls stand with every state. The collapser is a kind of the shared button
  (To do 10): a square of 32 px in the computer layout and 40 px in the phone layout, framed in
  `control-border`, with a chevron of 16 × 16 px drawn with a stroke of 2,2 and rounded ends, pointing
  right while folded and turned a quarter, downwards, while open, the turn lasting 0,15 s and standing
  at once under the system's setting for reduced motion; it carries an accessible name and
  `aria-expanded`; the chevron is an SVG the control draws in the colour of the text, no icon file.
  In the phone layout its touch target is 48 × 48 px, held by its row or by its own field, which a
  screen asks for through the control (the header of a rule group in Slice 11). The shared styles
  give a row of a collapser `highlight` under the pointer. The switch of a setting is a new control
  `src/browser/view/controls/react-switch.tsx`, a `button` with `aria-pressed` whose visible text is
  its label alone, with a track of 26 × 14 px and a knob of 10 px, 32 px high with 13 px text in the
  computer layout and 48 px on the phone, in the roles of To do 12 for off, on and disabled. The
  switch „Opisy” of the window of a rule and of a rule group is this switch (D-486 reads it by
  `aria-pressed`, as today). The kitchen-sink page shows the collapser folded and open and the switch
  off, on and disabled. Written first: the cases of both controls in
  `tests/view/shared-controls.test.mjs` (each state, as the guideline „Wspólna kontrolka w jednej
  postaci” asks). Walk in both layouts: the switch in the window of a rule; the collapser on the
  kitchen-sink page (the screens take it in Slices 8, 9, 11, 12 and 15).
- **Change:** `src/browser/view/controls/react-button.tsx` · `src/browser/view/controls/react-switch.tsx` ·
  `src/browser/view/rule-window.tsx` · `src/browser/styles.css` · `src/browser/tokens.css` ·
  `src/browser/kitchen-sink/control-samples.tsx` · `tests/view/shared-controls.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:41-41` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:61-63` To do ·
  Foundation entries, rows 3, 4, 12, 13, 15, 20 and 22 · `foundations/decisions.md:11337-11353` D-486 ·
  `foundations/decisions.md:4796-4810` D-395 · `foundations/decisions.md:4388-4435` D-265 ·
  `foundations/invariants.md:35-44` browser-view-framework ·
  `foundations/invariants.md:478-527` browser-view-token-values; browser-view-focus-outline; design-token-sources; application-build-kitchen-sink ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:243-449` States of shared controls ·
  `guidelines/styleguide-browser-view.md:689-765` Nothing scrolls to the side; Everything is done by touch ·
  `guidelines/styleguide-browser-view.md:1618-1699` The window of a rule and of a rule group ·
  `tests/view/shared-controls.test.mjs:1-343` the kinds of the button ·
  `tests/view/rule-panel-descriptions.test.mjs:75-130` the switch „Opisy” ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — it makes two new shared controls with every state, which later slices build on (set by the orchestrator at the review of the plan)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/view/rule-panel-descriptions.test.mjs` ·
  `npm test -- tests/view/descriptions-game.test.mjs` · `npm test -- tests/view/rule-window.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_framework.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_application_build_kitchen_sink.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Foundation entries, rows 12, 15 and 22

## Passages of the task

#### `docs/task-cycles/wyglad-wspolny/task.md:41-41`

   - pasek zakładek przewijany w bok (`wiedza.html`, linie 47–52): zanik przy krawędzi szeroki na 44 px (linia 52).
#### `docs/task-cycles/wyglad-wspolny/task.md:61-63`

10. Zwijak — rodzaj wspólnego przycisku (rzutowana decyzja „What folds and unfolds a part of a screen of the browser view?”): kwadrat 32 px na komputerze i 40 px na telefonie (ustalenia makiet: „kwadratowy przycisk 32 px (40 px na telefonie)”), z ramką w `control-border`, na początku wiersza, z grubym szewronem w prawo, gdy to, co zwija, jest zwinięte, i obróconym o ćwierć obrotu w dół, gdy stoi otwarte; cały wiersz zwijaka bierze `highlight` pod kursorem i zwija albo rozwija na kliknięcie albo dotknięcie, klawiatura zatrzymuje się tylko na zwijaku, który mówi `aria-expanded`, czy to, co zwija, stoi otwarte, a cel dotyku trzyma wiersz (D-396). W nagłówku grupy reguł zwijak stoi pierwszy, przed uchwytem, w obu układach, a jego cel dotyku to jego własne pole 48 × 48 px wokół kwadratu, bo kliknięcie w inne miejsce tego nagłówka nie zwija (pozycja 11); cały nagłówek grupy bierze `highlight` pod kursorem, jak dziś.
11. Zwijak stoi w miejscu każdego dzisiejszego zwijania: wiersze drzew na ekranie Postać i w Wiedzy, nagłówek grupy reguł (gdzie zwija tylko zwijak, a kliknięcie w inne miejsce nagłówka robi to, co dziś), sekcja „Plan wyprawy” na ekranie Programy (D-180), zwinięta lista rozwiązanych map w katalogu ekranu Mapy i sekcja „Autorzy grafiki” na karcie logowania i w Siedzibie (D-27, dziś `<details>`); „zmień ▾” i inne wybory, które otwierają swoje pozycje, zachowują swój znak. Wiersz „{n} rozwiązane” to lista, nie sekcja: ma zwijak i swój tekst, bez belki i bez nagłówka sekcji. Wiersz „Autorzy grafiki” to podpis wiersza zwijaka, a sekcją jest to, co zwijak rozwija: zwijak, za nim „Autorzy grafiki” w `text-secondary`, 13 px, bez belki i bez karty, jak odnośnik na dole Siedziby w makiecie (`siedziba.html`, linie 126–127 i 277) (Q8, pytanie 3, droga b).
12. Przełącznik ustawienia — wspólna kontrolka, której tor wypełnia się `accent`, gdy ustawienie jest włączone (rzutowana decyzja „Which shared controls besides the button, the fields and the pick cell do the screens build on?” i hasło „switch of a setting”): „Opisy” okna reguły i okna grupy (D-486) stoi jako ten przełącznik w miejscu dzisiejszego przycisku wybranego w grupie (`src/browser/view/rule-window.tsx`, góra okna). Przełącznik zostaje elementem `button` z `aria-pressed`, jak dziś przycisk „Opisy”, bo tak go czytają testy D-486 (`tests/view/descriptions-game.test.mjs`). Jego rozmiar to rozmiar makiety (`program.html`, linie 141–146): 32 px wysokości na komputerze, tekst 13 px, tor 26 × 14 px, gałka 10 px; na telefonie 48 px wysokości (pozycja 4; Q7, pytanie 3). Jego kolory daje rzutowana D-40, akapit o przełączniku ustawienia (Q9, droga b): wyłączony (ustawienie nie działa) — ramka w `control-border`, tor w `text-disabled`, gałka i napis w `text-secondary`; włączony — ramka w `selected`, tor wypełniony `accent`, gałka w `on-accent`, napis w `text-strong`; nieaktywny (nie da się go użyć) — napis w `text-disabled`, tor i gałka jak w stanie wyłączonym, bez `accent`. Kontrast daje rzutowana D-42, akapit o przełączniku: przełącznik rozpoznaje się po ramce, a jego stan po gałce wobec toru i po wypełnieniu toru; gałka wyłączonego (`text-secondary`) ma co najmniej 3:1 wobec toru (`text-disabled`) — dziś 3,26:1, para niezmiennika `design-token-contrast` — gałka włączonego (`on-accent`) co najmniej 3:1 wobec toru w `accent` (8,90:1), a sam tor wyłączonego (2,36:1 wobec `panel`) progu nie ma.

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
