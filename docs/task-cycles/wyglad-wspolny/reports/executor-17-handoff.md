# Handoff — executor of slice 17

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `make-change`, variant "a slice, or the retry of a slice". Read `.the-way/task-cycle/change/SKILL.md` and follow it; read a file it names only when the step or variant that names it comes.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`. Your base is 4ad112f3ac9f0cb9c59e1919e8fb0fd1b7b8ef3e. Every file you edit lies inside this worktree: give each edit the worktree's full path, never a path of the main checkout `src`. Read every file your *Read* names, the guidelines included, before you change code. Commit by explicit paths, commit messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3); never use another copy.

**Task and plan.** Frozen task `docs/task-cycles/wyglad-wspolny/task.md`, plan `docs/task-cycles/wyglad-wspolny/plan.md`. Your section of the plan and the passages of the task it names are copied below word for word.

**Answers of step 4.** Trust boundary: no. Irreversible operation: no. Open design choice: none. Never settle a reserved choice. A file the part map names as a trust boundary is not yours to change; if the work needs one, name it in your report.

**Choices of the cycle that bind you.** The *Choices* of the plan, copied below, stand. Quoted passages in tests follow the entries as they now stand in the foundation: a test quotation is moved to the entry's words, never the entry to the test. The styleguide is read by the ranges your *Read* names, found by their headings: this stands in place of reading it whole.

**Ranges as the worktree stands now** (they replace the plan's line numbers):

- Foundation entries row 3: D-40 — `foundations/decisions.md:5113-5135`
- Foundation entries row 4: D-42 — `foundations/decisions.md:5151-5169`
- Foundation entries row 5: D-44 — `foundations/decisions.md:5185-5209`
- Foundation entries row 6: D-274 — `foundations/decisions.md:5460-5481`
- browser-view-token-values — `foundations/invariants.md:478-487`
- browser-view-focus-outline — `foundations/invariants.md:488-497`
- design-token-contrast — `foundations/invariants.md:498-507`
- design-token-sources — `foundations/invariants.md:508-517`
- application-build-kitchen-sink — `foundations/invariants.md:518-527`
- `guidelines/coding.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `guidelines/styleguide-browser-view.md:683-724` The kitchen-sink page
- `guidelines/styleguide-browser-view.md:800-912` Scrolling; touch; both layouts
- `.claude/skills/loop2-play/SKILL.md`

**Walk.** The walk through your change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives (`.claude/skills/loop2-play/SKILL.md` says how to run the game). The limit on the full gate below does not hold it back.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Run the focused checks your section names. `foundation_check.py` may still report broken quotations in test files that later slices change; name them. Where `node_modules` is absent in the worktree, run `npm ci` there.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/executor-17-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/executor-17/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

### Slice 17 — every screen and state in the new look, and no broken quotation

- **Goal:** Every screen and state of the game, in the computer layout (1280 × 720) and the phone
  layout (360 px with touch) — Siedziba, Postać, Mapy, Programy, Wiedza, a map run, its end-of-run
  window, the login card in each state, the list of accounts, the waiting screens, the open menu
  „Konto”, a hint, the window of a rule — shows no element in the old look (the acceptance criterion:
  no main button with no fill, no small „▸”, no fuchsia frame of a hint, no grey section heading at the
  size of a caption, nothing without the new look); the kitchen-sink page shows every shared control in
  each state or the reason it does not apply, and every role (To do 15). A fault found is fixed here and
  named in the report with its screen; a fault whose fix lies outside the files of *Change* is reported
  to the orchestrator. The quotations of D-44 in the two test files of *Change*, and any other
  quotation the foundation check still reports, follow the changed entries, so that
  `python -B .the-way/elements/common/foundation_check.py` reports nothing.
  Added by the orchestrator, from slice 4: at 360 px check `span.now-text.warning` on the screen of
  a map run and `span.maps-catalog-state` „Otwarta” on Mapy, whose content stood wider than its box.
  Added by the orchestrator, from slice 20: after a reload and a move to `#/postac/1` by address a light
  frame stood round the whole screen, likely the focus ring of the screen's element; check whether
  it comes from this change.
- **Change:** `tests/view/end-question.test.mjs` · `tests/view/program-list.test.mjs` ·
  `src/browser/styles.css`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:65-66` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:79-81` Acceptance criteria ·
  Foundation entries, rows 3-6 ·
  `foundations/invariants.md:478-527` browser-view-token-values; browser-view-focus-outline; design-token-contrast; design-token-sources; application-build-kitchen-sink ·
  `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:583-617` The kitchen-sink page ·
  `guidelines/styleguide-browser-view.md:689-793` Scrolling; touch; both layouts ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — it judges the whole view against the settled look, across every part the slices touched
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent ·
  `npm test -- tests/view/end-question.test.mjs` · `npm test -- tests/view/program-list.test.mjs` ·
  `npm test -- tests/view/shared-controls.test.mjs` ·
  `npm test -- tests/invariants/test_application_build_kitchen_sink.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `python -B .the-way/elements/common/foundation_check.py` (nothing reported) ·
  `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slice 16

## Passages of the task

#### `docs/task-cycles/wyglad-wspolny/task.md:65-66`

14. Każdy ekran i stan gry, także Programy, karta logowania z każdym stanem, okno końca wyprawy, lista kont i strony oczekiwania, stoi w wyglądzie z pozycji 1–13 bez przebudowy swojego układu (definicja, „In scope” 1).
15. Strona wszystkich stanów (`src/browser/kitchen-sink/`) pokazuje każdą wspólną kontrolkę w nowym wyglądzie w każdym stanie albo z powodem, dla którego stan nie dotyczy — także przycisk główny, akcję sekcji, przycisk niszczący z ramką w `danger`, zakładkę z licznikiem i pasek zakładek przewijany w bok, zwijak zwinięty i otwarty, przełącznik ustawienia wyłączony (ustawienie nie działa), włączony i nieaktywny (nie da się go użyć), w rolach z pozycji 12, ramkę podpowiedzi na `panel` z ramką w `accent` — i każdą rolę, `accent` i `on-accent` też, bez `hint` i `window-frame` (D-45; `guidelines/styleguide-browser-view.md`, reguła „The kitchen-sink page”).
#### `docs/task-cycles/wyglad-wspolny/task.md:79-81`

### Acceptance criteria

- Żaden ekran ani stan gry — także Programy, karta logowania w każdym stanie, okno końca wyprawy i lista kont, w układzie komputera i telefonu — nie pokazuje elementu w starym wyglądzie: głównego przycisku bez wypełnienia, małego zwijaka „▸”, fuksjowej ramki podpowiedzi, szarego nagłówka sekcji w rozmiarze podpisu — ani nie stoi bez nowego wyglądu (definicja, „Success”: „którykolwiek ekran albo stan gry, także spoza makiet, pokazuje element w starym wyglądzie — główny przycisk bez wypełnienia, mały zwijak „▸”, fuksjowa ramka podpowiedzi, szare nagłówki sekcji w rozmiarze podpisu — albo stoi bez nowego wyglądu”).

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
