# Handoff — executor of slice 7, task `siedziba-i-postac`

You are the executor of one slice of a planned change. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing in this handoff is the human's approval of a choice.

- **Worktree (your working directory for everything):** `the task's worktree`, branch `task/siedziba-i-postac`; the slice's base is `f5e8375d6c511c2e2d44861625dd236701eb6f33` (the branch's head now; the foundation step's commits are below it). `.the-way` is populated at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`. Run the-way's scripts from the worktree's root as `python -B .the-way/<path>`.
- **Method of your stage:** `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole. Your variant is "a slice, or the retry of a slice": read `.the-way/task-cycle/change/slice.md` as the row of that variant gives, and each other file the method names only when the step that names it comes. The class of your slice is `same`; you were asked to work on `sonnet`.
- **Stage and boundary:** slice 7 of the plan. You make this slice's *Goal*, in the files of its *Change*, and nothing of another slice; you do not run the product's full gate; you do not review. Where the plan and the code disagree, `slice.md` says what to do.
- **Frozen task:** `.runs/task-cycles/siedziba-i-postac/task.md` (sha256 f674594db1fd); the passages your *Read* names are copied by their ranges there; read them whole. The plan is `.runs/task-cycles/siedziba-i-postac/plan.md`: you read only the slice section copied below and what its *Read* names.
- **Answers of step 4:** trust boundary: no; irreversible operation: no; risk of this slice per the plan: none.
- **Foundation entries are written** (the foundation step, commits a4cb3d30 to 539b176e). Where the slice's section names "Foundation entries, row N", the entry is as in this table; read each named entry whole, from its heading to the next heading, in `foundations/decisions.md` at the range given (the ranges are the log's at the slice's base):
  - row 1: D-502 (`foundations/decisions.md:11798-11821`)
  - row 2: D-503 (`foundations/decisions.md:11822-11848`)
  - row 3: D-27 (`foundations/decisions.md:5037-5110`)
  - row 4: D-282 (`foundations/decisions.md:4667-4706`)
  - row 5: D-475 (`foundations/decisions.md:14539-14553`)
  - row 6: D-446 (`foundations/decisions.md:4965-4999`)
  - row 7: D-447 (`foundations/decisions.md:5000-5032`)
  - row 8: D-199 (`foundations/decisions.md:7917-7985`)
  - row 9: D-184 (`foundations/decisions.md:9733-9752`)
  - row 10: D-246 (`foundations/decisions.md:10172-10295`)
  - row 11: D-445 (`foundations/decisions.md:4940-4964`)
  - row 12: D-461 (`foundations/decisions.md:14306-14326`)
  - row 13: D-201 (`foundations/decisions.md:8009-8027`)
  - row 14: D-389 (`foundations/decisions.md:11723-11797`)
  - row 15: D-474 (`foundations/decisions.md:14524-14538`)
  - row 16: D-499 (`foundations/decisions.md:5653-5671`)
  - row 17: D-39 (`foundations/decisions.md:5126-5154`)
  - row 18: D-40 (`foundations/decisions.md:5155-5177`)
  - row 19: D-42 (`foundations/decisions.md:5193-5211`)
  - row 20: D-44 (`foundations/decisions.md:5227-5249`)
  - row 21: D-274 (`foundations/decisions.md:5506-5534`)
  - row 22: D-276 (`foundations/decisions.md:5568-5596`)
  - row 23: D-272 (`foundations/decisions.md:5431-5472`)
  - row 24: D-217 (`foundations/decisions.md:6752-6784`)
  - row 25: D-280 (`foundations/decisions.md:4527-4620`)
  - row 26: D-330 (`foundations/decisions.md:11636-11655`)
  - row 27: D-287 (`foundations/decisions.md:11951-12024`)
  - row 28: D-467 (`foundations/decisions.md:14369-14385`)
  - row 30: D-217 (`foundations/decisions.md:6752-6784`), D-44 (`foundations/decisions.md:5227-5249`)
  - row 29: the invariant `loop2-container-sprites` (`foundations/invariants.md`, heading `## loop2-container-sprites`)
- **Rows of *Settlements to record*:** the plan's section names some by number; the task's table of them (`.runs/task-cycles/siedziba-i-postac/task.md`, section *Settlements to record*) gives each row's words, and `python -B .the-way/task-cycle/handoff_rows_check.py` has added them below.
- **Ranges of other files** in the section's *Read* (guidelines, tests, code) are those at the plan's base; where an earlier slice or the foundation step moved the text, find the passage again by its heading or its words. The line numbers of the task's own quotations "at a2d43a64" are only hints.
- **Mockups (outside the repository, read-only; the plan's *Read* names ranges of them as `mockup S:<first>-<last>` and `mockup P:<first>-<last>`):** mockup S = `the Siedziba mockup in the author's notes`; mockup P = `the Postać mockup (variant P-C) in the author's notes` (variant P-C). Open them with the Read tool (they are HTML files, readable as text) and read the named ranges: the values the task quotes come from these lines, and the source line you write beside a value in `tokens.css` is the line of the mockup.
- **Task 1 is merged** (the base holds the common look: palette, text sizes, button levels, tabs, collapser, section cards). Read the current styleguide and code, not the quotations of the task at a2d43a64.
- **Rules of the cycle for you:** the product's full gate (`npm test` with no file) is held back by the start argument of the cycle: **no agent runs it**; you run the focused checks the section's *Checks* names, and `npm ci` first where `node_modules` is absent in the worktree. A new or changed test comes first and fails for the right reason before the code. Commit with explicit paths (`git add <path> <path>`, never `git add -A`, `git add .` or `git commit -a`), a message in English in the style of the log (`feat: :sparkles: ...`, `fix: :bug: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`, `style: :art: ...`), one or more commits, nothing under `.runs/` committed, and a clean tree when you return. Read `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md` and `src/browser/AGENTS.md` where the section's *Read* names them, whole. Code in English; what the code writes into the product (texts for the player) stays Polish as the task gives it.
- **"Added at the foundation step"** in the section is part of your *Goal*: places that state the old shape and quotations of changed entries in your files.
- **Walk:** none; nothing a user sees changes in this slice.

## The plan's section for this slice (copied word for word from `.runs/task-cycles/siedziba-i-postac/plan.md`)

### Slice 7 — the block over the screen, a shared part of the view

- **Goal:** A shared part of the view, `src/browser/view/over-screen.tsx` with its stylesheet
  `src/browser/over-screen.css` and its `<link>` in `src/browser/index.html` (Choices, „shared parts”),
  draws a block that lies over the screen on `panel` with its frame in `accent`, with no shadow and
  nothing dimmed under it (Foundation entries, rows 16 and 18; Settlements to record, row 2), in three
  forms the later slices take: a window beside its anchor, 8 px under it and no further right than the
  area allows, with the place of Choices, „place of the window”: „The window of the details opens 8 px
  under its tile; where the room from the tile's lower edge to the lower edge of the browser's window
  does not hold it and the room above the tile does, it opens 8 px above the tile; in both cases it
  stands no further right than the area allows.”, standing in the page so that it moves with its
  anchor; a sheet across the window at its lower edge, radius 16 px at the top, frame at the top
  alone, padding 20 px above, 16 px at the sides and 24 px below, a handle 40 × 4 px in
  `control-border` in the middle of its upper edge, at most 80 % of the window's height with its
  content scrolling in it and the handle and „✕” in place, sliding in only within
  `@media (prefers-reduced-motion: no-preference)` with the time of the motion in the rule and its
  source in a comment beside it, and under it a layer with no look over the whole visible screen that
  takes every touch outside the sheet and only closes it; and a window in the middle of the screen
  (the credits' window of Slice 9 sets its width, radius and padding). The window beside an anchor
  comes with or without „✕” („✕” in the height of a plain button, with no frame and no side padding);
  all close by Escape and by a click outside them, which in the computer layout and for a block with
  no layer then acts where it landed; the sheet also closes when the page scrolls; any open block
  closes when the layout changes at the width of 1280 px. The focus after closing follows Choices,
  „focus”: closed by „✕”, by Escape or by a touch on the layer it goes to the control that opened the
  block, and closed by a click outside it stays where the click landed, and goes to that control where
  that place takes no focus. Each new length enters `src/browser/tokens.css` with its source
  (`siedziba.html`, lines 130-131 and 142-144). The cases in `tests/view/over-screen.test.mjs`, written
  first, cover the closing ways, the focus, the layer of the sheet and the closing at a change of
  layout and at a scroll, the layout read as the part reads it. No screen uses the part yet: the walk
  of the window and the sheet is left to Slice 9 (task To do 6, the window „Autorzy grafiki”), Slice 10
  (task To do 2, the explanation of the plaque) and Slice 12 (task To do 5, the details of an item).
- **Change:** `src/browser/view/over-screen.tsx` · `src/browser/over-screen.css` ·
  `src/browser/index.html` · `src/browser/tokens.css` · `tests/view/over-screen.test.mjs`
- **Read:** `.runs/task-cycles/siedziba-i-postac/task.md:40-40` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:52-55` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:58-59` To do ·
  Foundation entries, rows 16 and 18 ·
  `foundations/decisions.md:4707-4762` D-285 · `foundations/decisions.md:5632-5652` D-396 ·
  `foundations/decisions.md:4923-4939` D-421 · `foundations/decisions.md:4835-4849` D-408 ·
  `foundations/invariants.md:478-516` browser-view-token-values; browser-view-focus-outline; design-token-contrast; design-token-sources ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:100-190` No value in place of a design token; Visible focus ·
  `guidelines/styleguide-browser-view.md:567-691` A stylesheet of its own; Every value with its source ·
  `guidelines/styleguide-browser-view.md:734-921` Two layouts to A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1109-1221` Focus does not fall to the page; Menu bar, the menu „Konto” ·
  `guidelines/styleguide-browser-view.md:2536-2548` The body row of a map run, the motion of the row ·
  `guidelines/styleguide-browser-view.md:2643-2680` The section „Skrzynka” of Siedziba ·
  `src/browser/view/menu-bar.tsx` · `tests/view/game-stylesheets.mjs` · mockup S:130-147 the window and the sheet of the details · mockup S:301-347 their opening and closing
- **Model:** same — a shared part with behaviours in two layouts, a layer and the focus, on which three slices and the screen Wiedza of a later task build
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/over-screen.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/invariants/test_browser_view_focus_outline.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js`
  on the changed files
- **Depends on:** Slice 6 · Foundation entries, rows 16 and 18

Rows of the task's *Settlements to record* that the section above names:
- row 1 — `highlight` stoi też jako stałe tło rzeczy wyodrębnionej na swojej karcie — kafla skrzynki, kafelka miejsca wyposażenia, plakietki wskrzeszeń, bloku wyboru miejsca, pola obrazka w karcie nagłówka, kwadratu ikony w szczegółach przedmiotu, a także kafelka postaci w karcie „Wyślij na wyprawę”, plakietki przedmiotu i zegara na ekranie wyprawy; kontrolka na tym tle ma ramkę w `control-border` i pod kursorem nie zmienia tła ani ramki, a rzecz, której się nie klika, ma ramkę w `divider` albo żadnej.
- row 2 — Okienko i arkusz szczegółów przedmiotu, objaśnienie plakietki wskrzeszeń i okno „Autorzy grafiki” nie rzucają cienia, a pod arkuszem na telefonie ekran nie jest przyciemniony; blok nad ekranem nieprzyciemnionym przez samouczek odcina się bursztynową ramką — świadomy wyjątek od zasady, że od makiet odchodzi się tylko tam, gdzie wymusza to próg kontrastu, ten sam co przy menu „Konto”.

## Working copies (word for word from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Your directory for working copies is `.runs/executor-7/`. Before you return, remove each copy by its full path as the method gives, keep what the report needs in `reports/`, and state in the report where each copy stood and that it was removed.

## Report

Write your full report to `.runs/task-cycles/siedziba-i-postac/reports/executor-7-report.md` (the report file is the input of the cycle's scripts: `task-cycle/remarks_check.py` reads it, the case the note on report names leaves open; if your tool refuses the write, return the report whole as your answer). Its first line is your status (`done`, `done with concerns`, `questions`, `returned` or `blocked`). It holds what `task-cycle/change/SKILL.md` section 6 gives: each check with its command and exit code, the failing test of each kind with its result on the slice's base (`slice.md`), the own-work check (WAY-164), each reach beyond this handoff (what, where, why), **Unread material** (what this handoff names that stayed unread or was read in part, or `none`), **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), **Other places that state what changed** (places outside your *Change* that still state what you altered: file, place, what), the commits, the walk and its evidence where the slice has one, and the working-copy line.

`cycle.md` and the other files of the record directory (other agents' handoffs, reports and findings) are not yours to read unless this handoff names them.
