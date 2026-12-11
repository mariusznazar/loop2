# Handoff — executor of slice 24

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `make-change`, variant "a slice, or the retry of a slice". Read `.the-way/task-cycle/change/SKILL.md` and follow it; read a file it names only when the step or variant that names it comes.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`. Your base is 364d9b8fcbb09ea4f6630b879c269359ee314221. Every file you edit lies inside this worktree: give each edit the worktree's full path, never a path of the main checkout `src`. Read every file your *Read* names, the guidelines included, before you change code. Commit by explicit paths, commit messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3); never use another copy.

**Task and plan.** Frozen task `docs/task-cycles/wyglad-wspolny/task.md`, plan `docs/task-cycles/wyglad-wspolny/plan.md`. Your section of the plan and the passages of the task it names are copied below word for word.

**Answers of step 4.** Trust boundary: no. Irreversible operation: no. Open design choice: none. Never settle a reserved choice. A file the part map names as a trust boundary is not yours to change; if the work needs one, name it in your report.

**Choices of the cycle that bind you.** The *Choices* of the plan, copied below, stand. Quoted passages in tests follow the entries as they now stand in the foundation: a test quotation is moved to the entry's words, never the entry to the test. The styleguide is read by the ranges your *Read* names, found by their headings: this stands in place of reading it whole.

**Ranges as the worktree stands now** (they replace the plan's line numbers):

- Foundation entries row 5: D-44 — `foundations/decisions.md:5185-5209`
- `foundations/part_map.md:3-33` browser-view
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `guidelines/styleguide-browser-view.md:912-1037` Main button, secondary action and tab
- `.claude/skills/loop2-play/SKILL.md`

**Walk.** The walk through your change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives (`.claude/skills/loop2-play/SKILL.md` says how to run the game). The limit on the full gate below does not hold it back.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Run the focused checks your section names. `foundation_check.py` may still report broken quotations in test files that later slices change; name them. Where `node_modules` is absent in the worktree, run `npm ci` there.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/executor-24-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/executor-24/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

### Slice 24 — the value buttons of the fields in the window of a rule are small

- **Goal:** The value buttons of the fields in the window of a rule and of a rule group
  (`src/browser/view/rule-panel.tsx`, the buttons „Czynność: Zbierz …” and their kind) are the small
  button of the shared button (32 px high, 13 px text, 10 px at the sides; 48 px high on the phone), as
  To do 4 and the styleguide give the window; they are plain 40 px buttons now. Added by the orchestrator
  at slice 13's report. The ranges below are at ee07909b. No role and no behaviour changes. Written first:
  a case in `tests/view/rule-window.test.mjs` asserting the variant of those buttons. Walk the window of a
  rule in both layouts.
- **Change:** `src/browser/view/rule-panel.tsx` · `tests/view/rule-window.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:49-49` To do ·
  Foundation entries, row 5 ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:912-1037` Main button, secondary action and tab ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — set by the orchestrator
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing case first ·
  `npm test -- tests/view/rule-window.test.mjs` · `npm test -- tests/view/rule-panel-descriptions.test.mjs` ·
  `npm test -- tests/view/condition-window.test.mjs` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 13 · Slice 23

## Passages of the task

#### `docs/task-cycles/wyglad-wspolny/task.md:49-49`

   - na komputerze każda wspólna kontrolka ma wysokość i odstępy, które rysuje makieta miejsca, w którym stoi (pytanie 1): zwykły przycisk 40 px (`postac.html`, linia 14), także „Gotowe” edycji reguły, „Pauza” i „Restart”, z bocznym odstępem 16 px na ekranach Siedziba, Postać i Mapy (`postac.html`, linia 50; `mapy.html`, linia 46; `siedziba.html`, linia 82) i 14 px na ekranie wyprawy, w jego kolumnie programu i w Wiedzy (`przejscie.html` i `samouczek.html`, linia 42; `program.html`, linia 41; `wiedza.html`, linia 45); mały przycisk 32 px z tekstem 13 px i bocznym odstępem 10 px (`program.html`, linia 46) — tylko w kolumnie programu ekranu wyprawy i w edycji reguły, także przycisk główny i akcja sekcji tam (`program.html`, linie 229–283; `przejscie.html`, linie 229 i 239; `samouczek.html`, linie 269 i 271); przycisk z samym znakiem jako kwadrat 32 × 32 px (`program.html`, linia 47); zakładki 52 px na ekranach Mapy, Postać i Wiedza (`mapy.html`, linia 61; `postac.html`, linia 123; `wiedza.html`, linia 40) i 46 px na ekranie wyprawy (`przejscie.html` i `samouczek.html`, linia 122); przyciski tempa 36 px z tekstem 13 px (`przejscie.html` i `samouczek.html`, linia 62); przełącznik ustawienia 32 px z tekstem 13 px (`program.html`, linia 141); przełącznik „wszystkie / którykolwiek” jako zaokrąglona pigułka z tekstem 12 px i odstępem 3 px nad i pod tekstem i 10 px z boków (`program.html`, linie 103–104); filtry kroniki jako zaokrąglone pigułki z tekstem 12 px i odstępem 2 px nad i pod tekstem (`przejscie.html`, linie 130–132); wiersz warunku w edycji reguły z odstępem 6 px nad i pod tekstem i 8 px z boków (`program.html`, linia 107); komórka wyboru z odstępem 7 px nad i pod i 10 px z boków w edycji reguły (`program.html`, linia 120) i 8 px i 12 px w wyborze wyposażenia na Postaci (`postac.html`, linia 81); odnośnik „← Siedziba” 36 px (`postac.html`, linia 40); lista wyboru w kolumnie programu 36 px (`program.html`, linia 50; `przejscie.html` i `samouczek.html`, linia 99), a wyszukiwarka i lista „Program” strony mapy 40 px (`mapy.html`, linie 57 i 122); pole liczby z odstępem 6 px nad i pod tekstem i 10 px z boków, bez własnej wysokości (`program.html`, linia 125); wiersze programu rosną dziś z około 20 px do 32 px;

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
