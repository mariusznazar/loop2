# Handoff — executor of slice 25

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `make-change`, variant "a slice, or the retry of a slice". Read `.the-way/task-cycle/change/SKILL.md` and follow it; read a file it names only when the step or variant that names it comes.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`. Your base is 027d4f5b9536486d784a918939c6e1029879ed4e. Every file you edit lies inside this worktree: give each edit the worktree's full path, never a path of the main checkout `src`. Read every file your *Read* names, the guidelines included, before you change code. Commit by explicit paths, commit messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3); never use another copy.

**Task and plan.** Frozen task `docs/task-cycles/wyglad-wspolny/task.md`, plan `docs/task-cycles/wyglad-wspolny/plan.md`. Your section of the plan and the passages of the task it names are copied below word for word.

**Answers of step 4.** Trust boundary: no. Irreversible operation: no. Open design choice: none. Never settle a reserved choice. A file the part map names as a trust boundary is not yours to change; if the work needs one, name it in your report.

**Choices of the cycle that bind you.** The *Choices* of the plan, copied below, stand. Quoted passages in tests follow the entries as they now stand in the foundation: a test quotation is moved to the entry's words, never the entry to the test. The styleguide is read by the ranges your *Read* names, found by their headings: this stands in place of reading it whole.

**Ranges as the worktree stands now** (they replace the plan's line numbers):

- `foundations/part_map.md:3-33` browser-view
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `guidelines/styleguide-browser-view.md:683-724` The kitchen-sink page
- `guidelines/styleguide-browser-view.md:800-825` Nothing scrolls to the side
- `src/browser/run-screen.css:600-720` the rows „Teraz” and „Potem”
- `tests/view/run-screen.test.mjs:900-960` the rows „Teraz” and „Potem”
- `.claude/skills/loop2-play/SKILL.md`

**Walk.** The walk through your change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives (`.claude/skills/loop2-play/SKILL.md` says how to run the game). The limit on the full gate below does not hold it back.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Run the focused checks your section names. `foundation_check.py` may still report broken quotations in test files that later slices change; name them. Where `node_modules` is absent in the worktree, run `npm ci` there.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/executor-25-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/executor-25/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

### Slice 25 — two faults the final walk found, mended

- **Goal:** Two faults that slice 17's walk found in files no earlier slice held are mended. (A) On the
  screen of a map run at 360 px the sentence in the row „Potem” (`span.now-text.warning`) is cut with an
  ellipsis („… postać sta…”) since the larger text no longer fits one line: in the phone block of
  `src/browser/run-screen.css` the text of `.next-row .now-text` wraps (`white-space: normal`), as that of
  `.now-row .now-text` does, with no change of the row's other rules; a case of
  `tests/view/run-screen.test.mjs` reads that declared value. (B) On the kitchen-sink page the sample „Dwie
  podpowiedzi w jednym stosie” is 140 px high in a sample box that ends 8 px higher, so its second hint
  reaches over the caption: the sample box of the two stacked hints is made tall enough, in
  `src/browser/kitchen-sink/kitchen-sink.css`, so that nothing overlaps its caption. Added by the
  orchestrator at slice 17's report; the ranges below are at 027d4f5b. Walk the screen of a map run at 360 px
  with touch (a row „Potem” whose sentence is the longest: „żadna reguła nie pasuje — postać stanie …”) and
  the kitchen-sink page at 1280 px.
- **Change:** `src/browser/run-screen.css` · `src/browser/kitchen-sink/kitchen-sink.css` ·
  `tests/view/run-screen.test.mjs`
- **Read:** `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:683-724` The kitchen-sink page ·
  `guidelines/styleguide-browser-view.md:800-825` Nothing scrolls to the side ·
  `src/browser/run-screen.css:600-720` the rows „Teraz” and „Potem” ·
  `tests/view/run-screen.test.mjs:900-960` the rows „Teraz” and „Potem” ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — set by the orchestrator
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing case first ·
  `npm test -- tests/view/run-screen.test.mjs` ·
  `npm test -- tests/invariants/test_application_build_kitchen_sink.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_browser_view_focus_outline.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 17

## Passages of the task

none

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
