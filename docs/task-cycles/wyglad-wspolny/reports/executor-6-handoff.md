# Handoff — executor of slice 6

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `make-change`, variant "a slice, or the retry of a slice". Read `.the-way/task-cycle/change/SKILL.md` and follow it; read a file it names only when the step or variant that names it comes.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`. Your base is 609489cee4c35116266edccc3eda4291a08d0f2c. Every file you edit lies inside this worktree: give each edit the worktree's full path, never a path of the main checkout `src`. Read every file your *Read* names, the guidelines included, before you change code. Commit by explicit paths, commit messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3); never use another copy.

**Task and plan.** Frozen task `docs/task-cycles/wyglad-wspolny/task.md`, plan `docs/task-cycles/wyglad-wspolny/plan.md`. Your section of the plan and the passages of the task it names are copied below word for word.

**Answers of step 4.** Trust boundary: no. Irreversible operation: no. Open design choice: none. Never settle a reserved choice. A file the part map names as a trust boundary is not yours to change; if the work needs one, name it in your report.

**Choices of the cycle that bind you.** The *Choices* of the plan, copied below, stand. Quoted passages in tests follow the entries as they now stand in the foundation: a test quotation is moved to the entry's words, never the entry to the test. The styleguide is read by the ranges your *Read* names, found by their headings: this stands in place of reading it whole.

**Ranges as the worktree stands now** (they replace the plan's line numbers):

- Foundation entries row 1: D-499 — `foundations/decisions.md:5593-5611`
- Foundation entries row 7: D-276 — `foundations/decisions.md:5515-5536`
- Foundation entries row 20: D-396 — `foundations/decisions.md:5572-5592`
- D-395 — `foundations/decisions.md:4796-4810`
- D-265 — `foundations/decisions.md:4388-4435`
- D-260 — `foundations/decisions.md:3194-3214`
- D-346 — `foundations/decisions.md:12348-12370`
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
- `guidelines/styleguide-browser-view.md:394-456` the tab in States of shared controls
- `guidelines/styleguide-browser-view.md:799-911` Scrolling; touch; both layouts
- `guidelines/styleguide-browser-view.md:912-1037` Main button, secondary action and tab
- `tests/view/shared-controls.test.mjs:234-352` the cases of the tab
- `.claude/skills/loop2-play/SKILL.md`

**Walk.** The walk through your change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives (`.claude/skills/loop2-play/SKILL.md` says how to run the game). The limit on the full gate below does not hold it back.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Run the focused checks your section names. `foundation_check.py` may still report broken quotations in test files that later slices change; name them. Where `node_modules` is absent in the worktree, run `npm ci` there.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/executor-6-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/executor-6/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

### Slice 6 — the bar of tabs

- **Goal:** The bar of tabs is a shared control, `src/browser/view/controls/react-tab-bar.tsx`, which
  the switch of the login card and „Kronika” / „Teren” of the screen of a map run use (To do 8): the
  container of the class `tabs` keeps the tab buttons as its direct children; a tab may carry a
  counter under its name in `text-label`, or in `accent` when it invites the player to act; the bar
  stays at the top of the window while the content under it scrolls, on the background of the surface
  it stands on (`page`, on the login card `panel`); a bar whose tabs do not fit its width scrolls
  sideways inside its frame, snapping to whole tabs, with no scrollbar, with a fade 44 px wide and a
  chevron at each edge beyond which tabs remain (both a drawing that takes no click and no key), and
  the chosen tab scrolls into view by itself; under the system's setting for reduced motion the bar
  moves at once. The tabs are 52 px high on the login card and 46 px on the screen of a map run
  (48 px on the phone). The kitchen-sink page shows a tab with a counter and a bar that scrolls
  sideways. Written first: the cases in `tests/view/shared-controls.test.mjs` and, where the bar's
  markup changes them, in `tests/view/tabs-area.test.mjs`. Walk in both layouts: the login card and
  the screen of a map run (the bar at the top while the chronicle scrolls).
- **Change:** `src/browser/view/controls/react-tab-bar.tsx` · `src/browser/view/controls/react-button.tsx` ·
  `src/browser/view/account-card.tsx` · `src/browser/view/tabs-area.tsx` · `src/browser/styles.css` ·
  `src/browser/tokens.css` · `src/browser/kitchen-sink/control-samples.tsx` ·
  `tests/view/shared-controls.test.mjs` · `tests/view/tabs-area.test.mjs`
- **Read:** `docs/task-cycles/wyglad-wspolny/task.md:41-41` To do ·
  `docs/task-cycles/wyglad-wspolny/task.md:59-59` To do ·
  Foundation entries, rows 1, 7 and 20 · `foundations/decisions.md:4796-4810` D-395 ·
  `foundations/decisions.md:4388-4435` D-265 · `foundations/decisions.md:3194-3214` D-260 · `foundations/decisions.md:12351-12373` D-346 ·
  `foundations/invariants.md:35-44` browser-view-framework ·
  `foundations/invariants.md:478-527` browser-view-token-values; browser-view-focus-outline; design-token-sources; application-build-kitchen-sink ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:355-365` the tab in States of shared controls ·
  `guidelines/styleguide-browser-view.md:689-793` Scrolling; touch; both layouts ·
  `guidelines/styleguide-browser-view.md:794-861` Main button, secondary action and tab ·
  `tests/view/shared-controls.test.mjs:225-343` the cases of the tab · `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — a new control with scrolling, sticking and motion that no test of the layout can see
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/view/tabs-area.test.mjs` ·
  `npm test -- tests/view/account-screen.test.mjs` · `npm test -- tests/view/login-card-focus.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_framework.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_application_build_kitchen_sink.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Slice 5 · Foundation entries, rows 7 and 20

## Passages of the task

#### `docs/task-cycles/wyglad-wspolny/task.md:41-41`

   - pasek zakładek przewijany w bok (`wiedza.html`, linie 47–52): zanik przy krawędzi szeroki na 44 px (linia 52).
#### `docs/task-cycles/wyglad-wspolny/task.md:59-59`

8. Zakładka (D-276, rzutowane): wybrana ma tekst w `text-strong` i linię w `accent` u dołu, pod nazwą może nieść licznik w `text-label`, a w `accent`, gdy zaprasza do działania; pasek zakładek zostaje u góry okna, gdy treść pod nim się przewija; pasek, którego zakładki się nie mieszczą, przewija się w bok w swojej ramce, z przyciąganiem do całych zakładek, bez paska przewijania, z zanikiem i szewronem przy krawędzi, za którą stoją zakładki, a wybrana zakładka sama przewija się do widoku. Pasek trzyma się górnej krawędzi strony (`postac.html`, linia 122: `position:sticky; top:0`) na tle powierzchni, na której stoi (`page`, a na karcie logowania `panel`). Zanik i szewron przy krawędzi paska to rysunek, nie kontrolka: nie łapią kliknięcia ani klawiatury (`wiedza.html`, linia 52, `pointer-events:none`), bo klawiatura paska to tylko jego zakładki (D-276). Przejścia — obrót zwijaka, przewinięcie paska — przy systemowym ustawieniu ograniczonego ruchu stoją od razu, jak każde przejście gry (`src/browser/run-screen.css`, `@media (prefers-reduced-motion: no-preference)`). Dziś zakładkami są przełącznik karty logowania i „Kronika” / „Teren” ekranu wyprawy (`src/browser/view/account-card.tsx`, `src/browser/view/tabs-area.tsx`).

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
