# Handoff — executor of slice 18

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `make-change`, variant "a slice, or the retry of a slice". Read `.the-way/task-cycle/change/SKILL.md` and follow it; read a file it names only when the step or variant that names it comes.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`. Your base is 634b6a1a91beb1c897ec09e40b3a6a796b2b02d2. Every file you edit lies inside this worktree: give each edit the worktree's full path, never a path of the main checkout `src`. Read every file your *Read* names, the guidelines included, before you change code. Commit by explicit paths, commit messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3); never use another copy.

**Task and plan.** Frozen task `docs/task-cycles/wyglad-wspolny/task.md`, plan `docs/task-cycles/wyglad-wspolny/plan.md`. Your section of the plan and the passages of the task it names are copied below word for word.

**Answers of step 4.** Trust boundary: no. Irreversible operation: no. Open design choice: none. Never settle a reserved choice. A file the part map names as a trust boundary is not yours to change; if the work needs one, name it in your report.

**Choices of the cycle that bind you.** The *Choices* of the plan, copied below, stand. Quoted passages in tests follow the entries as they now stand in the foundation: a test quotation is moved to the entry's words, never the entry to the test. The styleguide is read by the ranges your *Read* names, found by their headings: this stands in place of reading it whole.

**Ranges as the worktree stands now** (they replace the plan's line numbers):

- Foundation entries row 6: D-274 — `foundations/decisions.md:5460-5481`
- `foundations/part_map.md:3-33` browser-view
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `guidelines/styleguide-browser-view.md:912-1068` Main button, secondary action and tab
- `.claude/skills/loop2-play/SKILL.md`

**Walk.** The walk through your change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives (`.claude/skills/loop2-play/SKILL.md` says how to run the game). The limit on the full gate below does not hold it back.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Run the focused checks your section names. `foundation_check.py` may still report broken quotations in test files that later slices change; name them. Where `node_modules` is absent in the worktree, run `npm ci` there.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/executor-18-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/executor-18/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

### Slice 18 — the buttons that send a form of a game screen

- **Goal:** The buttons that send a form of a game screen are main buttons (To do 7, „formularze ekranów
  gry”): „Załóż” of the open „+ postać” tile of Siedziba, whose field and „Załóż” with Enter and „Anuluj”
  are its form, and „Zapisz” of each name field of a program — the rename of the list of programs, and
  „Zmień nazwę” and „Zapisz jako nowy program” of the program panel. Each takes the kind `main` of the
  shared button, since none of them stands in a `form` element and their markup stays; „Zapisz” of the
  question „Zapisać, odrzucić, wrócić?” stays plain, a question and no form. The styleguide's rule „Main
  button, secondary action and tab” names these forms where it says „formularze ekranów gry”. Written
  first: a case in `tests/view/headquarters-screen.test.mjs` and `tests/view/program-list.test.mjs`
  asserting the kind. Walk both places in both layouts.
  Added by the orchestrator, from slice 7: the comment at `src/browser/view/camp.tsx:2` still says the
  band lies over the screen's panel, which Siedziba no longer has; and the styleguide's rule „A
  stylesheet of its own for each screen and each shared part” names what `src/browser/styles.css`
  holds without the card and the headings, which it holds now.
  Added by the orchestrator, from slice 8: `guidelines/styleguide-browser-view.md` in the rule „The
  screen Postać” still says the screen has two areas each in a `screen-area` block; the left one is
  now a column of two cards with no block of its own.
  Added by the orchestrator, from slice 21: `guidelines/styleguide-browser-view.md:1682-1683` gives line counts of pick cells at 360 px that do not hold (they did not hold before slice 21 either).
  Added by the orchestrator, from slice 23: `guidelines/styleguide-browser-view.md` at its lines about the window of a rule (before slice 23, lines 1971 and 1981) calls „+ warunek”, „+ nawias”, „Usuń warunek”, „Usuń nawias” plain or destructive shared buttons; they are small buttons now, „↑” and „↓” of an open condition are squares and the two halves of „wszystkie / którykolwiek” are pills (Slice 4's variants).
  Find each rule of the styleguide named above by its heading ("A stylesheet of its own for each screen
  and each shared part", "The screen Postać", "The window of a rule and of a rule group", and the sentence
  on the line counts of the pick cells of a piece), read it whole before you change it, and change only
  the sentences that state what the code no longer does; the line numbers above were true when each
  note was written and have moved.
- **Change:** `src/browser/view/team-cards.tsx` · `src/browser/view/program-list.tsx` ·
  `src/browser/view/program-panel.tsx` · `guidelines/styleguide-browser-view.md` · `src/browser/view/camp.tsx` ·
  `tests/view/headquarters-screen.test.mjs` · `tests/view/program-list.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:58-58` To do ·
  Foundation entries, row 6 ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:794-887` Main button, secondary action and tab ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the `cheaper` class returned slice 8 as too large and left reading undone in slice 3 (set by the orchestrator)
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/view/program-list.test.mjs` ·
  `npm test -- tests/view/program-panel.test.mjs` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py` ·
  `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slice 4

## Passages of the task

#### `docs/task-cycles/wyglad-wspolny/task.md:58-58`

7. Przyciski, które stoją dziś, biorą poziom, który daje im D-274 (rzutowane): przyciskiem głównym są przycisk wysyłający każdy formularz (karta logowania, „Nie pamiętam hasła”, „Ustaw nowe hasło”, formularze ekranów gry), „Pauza” albo „Wznów” w nagłówku ekranu wyprawy, „Zapisz w programie” i „Wybierz mapę →” na ekranie Postać (dziś odnośnik, `src/browser/view/character-screen.tsx`); „Wejdź” przy każdej postaci w sekcji „Kto idzie” karty mapy, którego rzutowana D-274 nie wymienia, a który zadanie 3 zastępuje jednym „Wejdź jako {imię} →”, jest do tego czasu przyciskiem głównym, wypełnionym `accent`, przy każdej postaci, jak mówi obecna D-274 (Q5); akcją sekcji są „Kup” gałęzi, „+ reguła”, „+ dodaj grupę”, „Oceń na 12 ziarnach” i „Puść w pętlę”, także jako „Puść mimo to” (D-243); każdy inny przycisk zostaje zwykły albo w swoim rodzaju z D-44.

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
