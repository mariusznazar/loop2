# Handoff — executor of slice 19, task `siedziba-i-postac`

You are the executor of one slice of a planned change. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing in this handoff is the human's approval of a choice.

- **Worktree (your working directory for everything):** `the task's worktree`, branch `task/siedziba-i-postac`; the slice's base is `87ca1b0d1b217ba9963d855e4d871aa9b7d43b38` (the branch's head now; the foundation step's commits are below it). `.the-way` is populated at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`. Run the-way's scripts from the worktree's root as `python -B .the-way/<path>`.
- **Method of your stage:** `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole. Your variant is "a slice, or the retry of a slice": read `.the-way/task-cycle/change/slice.md` as the row of that variant gives, and each other file the method names only when the step that names it comes. The class of your slice is `same`; you were asked to work on `sonnet`.
- **Stage and boundary:** slice 19 of the plan. You make this slice's *Goal*, in the files of its *Change*, and nothing of another slice; you do not run the product's full gate; you do not review. Where the plan and the code disagree, `slice.md` says what to do.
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
- **Walk:** this slice's *Change* alters what a user sees in the running product, so you walk the change (and the part of it the *Goal* leaves to no later slice) in the running product as `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`; `.the-way/task-cycle/change/ui_check.md` gives where a screenshot shown to the human goes. The limit below on running checks holds back the full gate and does **not** hold back the walk or your browser.

## The plan's section for this slice (copied word for word from `.runs/task-cycles/siedziba-i-postac/plan.md`)

### Slice 19 — Postać: the tabs „Wyposażenie” and „Umiejętności”

- **Goal:** Under the header card Slice 13 built stand the tabs (task To do 9; Foundation entries,
  rows 6, 8, 11, 16, 22 and 27): „Wyposażenie” with „{n} z {m} miejsc” under its name, {n} the slots
  of the gear that hold something and {m} all its slots, and, from the first known tree,
  „Umiejętności” with „{k} pkt do wydania” in `accent` while the character has points to spend,
  otherwise the number of its known trees declined, „1 drzewo”, „4 drzewa”, „5 drzew”, in
  `text-label`; before the first known tree that tab is absent. Each entering of the screen — a change
  of the address to it, also from `#/postac/1` to `#/postac/2`, the screen being built anew for each
  character (`character-entry.ts`, `lives: "while-shown"`) — opens „Wyposażenie” with the trees
  folded and no tile chosen, while a change of tab keeps an open pick and open trees. No section
  heading and no card of a section stands in a tab: the name of the tab is the heading of the section
  in it (Settlements to record, row 7). At the top of the tab „Wyposażenie”, over all of its content,
  stands in `text-secondary` the sentence of D-287 „Przejście na mapie {mapa} jest niezakończone.
  Wyposażenie zmienisz po jego zakończeniu.” at the character of an unfinished manual map run, or the
  sentence of D-462 „Postać jest w pętli. Zmiana działa od następnego przejścia.” at a character in
  an earning loop; at the top of the tab „Umiejętności” the sentence of D-287 of that tab at the
  character of an unfinished manual map run. The content of the tabs keeps its layout until Slices 14
  and 15. Written first: the cases of these requirements in `tests/view/character-screen.test.mjs`,
  whose quotations of D-199 and D-446 follow the written entries, each changed or removed case naming
  the entry whose new wording forces it. The walk covers the tabs in both layouts — entering the
  screen, changing tabs with a pick and a tree open, a character with no tree known, with points to
  spend, in an earning loop and in an unfinished manual map run.
- **Announced failing tests:** cases of `tests/view/character-gear.test.mjs` that this slice leaves
  failing — those that find the sentences of D-287 and D-462 or the heading of the section
  „Wyposażenie” where they stood — are made to pass by Slice 14, which holds that file in its
  *Checks*; this slice does not change that file.
- **Added at the foundation step:** Three lines `decision:` of `tests/view/character-screen.test.mjs` that the foundation check still reports after Slice 13 — line 577 (D-199), line 1077 (D-445) and line 1542 (D-199) — quote the wording the foundation step wrote (Foundation entries, rows 8 and 11): each is replaced by the passage of the written entry that holds the requirement the case checks, and nothing else of the case changes.
- **Change:** `tests/view/character-screen.test.mjs` · `src/browser/view/character-screen.tsx` ·
  `src/browser/view/character-gear.tsx` · `src/browser/view/character-trees.tsx` ·
  `src/browser/character-screen.css` · `src/browser/tokens.css`
- **Read:** `.runs/task-cycles/siedziba-i-postac/task.md:66-66` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:68-68` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:107-110` Acceptance criteria ·
  Foundation entries, rows 6, 8, 11, 16, 22 and 27 ·
  `foundations/decisions.md:14327-14339` D-462 ·
  `foundations/invariants.md:478-516` browser-view-token-values; browser-view-focus-outline; design-token-contrast; design-token-sources ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:793-982` Two layouts to A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1619-1631` The screen Postać, its head ·
  `guidelines/styleguide-browser-view.md:1671-1693` The screen Postać, the tabs and the top of „Wyposażenie” ·
  `guidelines/styleguide-browser-view.md:1808-1811` The screen Postać, the tab „Umiejętności” ·
  `tests/view/character-screen.test.mjs:1-203` the head of the file ·
  `tests/view/character-screen.test.mjs:370-386` „Umiejętności” absent before a tree ·
  `tests/view/character-screen.test.mjs:560-590` and `tests/view/character-screen.test.mjs:1065-1090` and `tests/view/character-screen.test.mjs:1530-1555` the cases that quote D-199 and D-445 ·
  `tests/view/character-screen.test.mjs:484-531` the sentence of when a rank acts ·
  `tests/view/character-screen.test.mjs:864-959` the figure and the sections as cards ·
  `tests/view/character-screen.test.mjs:1081-1125` the trees folded at the build ·
  `tests/view/character-screen.test.mjs:1247-1278` the two areas ·
  `src/browser/view/character-entry.ts` · `src/browser/view/controls/react-tab-bar.tsx` ·
  mockup P:129 and mockup P:332 a change of tab keeps the pick and the trees · mockup P:241-248 the markup of the tabs ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — it puts two sections in tabs across three modules of the screen, with the entering that opens „Wyposażenie” and the sentences moved to the top of the tabs
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/view/judging-cache-gear.test.mjs` ·
  `npm test -- tests/view/spell-trees.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js`
  on the changed files · `python -B .the-way/elements/common/foundation_check.py` (no report about
  `tests/view/character-screen.test.mjs`) · the walk of the tabs in both layouts, as
  `.claude/skills/loop2-play/SKILL.md` gives
- **Depends on:** Slice 13 · Foundation entries, rows 6, 8, 11, 16, 22 and 27

Rows of the task's *Settlements to record* that the section above names:
- row 7 — Nagłówkiem sekcji, która stoi w zakładce, jest nazwa zakładki: w zakładce nie stoi nagłówek sekcji, a zdanie, które D-287 kładzie „under the heading „Wyposażenie””, stoi na górze zakładki „Wyposażenie”, tuż pod jej nazwą.
- row 11 — Obrazek postaci stoi na karcie w Siedzibie w polu 56 px w skali 1,3125, a w karcie nagłówka ekranu Postać w polu 96 px w skali 2,25, ta sama część klatki arkusza stania — w skalach ułamkowych, jak na makietach, bo obrazek się nie rusza i nie drga.

## Working copies (word for word from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Your directory for working copies is `.runs/executor-19/`. Before you return, remove each copy by its full path as the method gives, keep what the report needs in `reports/`, and state in the report where each copy stood and that it was removed.

## Report

Write your full report to `.runs/task-cycles/siedziba-i-postac/reports/executor-19-report.md` (the report file is the input of the cycle's scripts: `task-cycle/remarks_check.py` reads it, the case the note on report names leaves open; if your tool refuses the write, return the report whole as your answer). Its first line is your status (`done`, `done with concerns`, `questions`, `returned` or `blocked`). It holds what `task-cycle/change/SKILL.md` section 6 gives: each check with its command and exit code, the failing test of each kind with its result on the slice's base (`slice.md`), the own-work check (WAY-164), each reach beyond this handoff (what, where, why), **Unread material** (what this handoff names that stayed unread or was read in part, or `none`), **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), **Other places that state what changed** (places outside your *Change* that still state what you altered: file, place, what), the commits, the walk and its evidence where the slice has one, and the working-copy line.

`cycle.md` and the other files of the record directory (other agents' handoffs, reports and findings) are not yours to read unless this handoff names them.

## Notes of the orchestrator from the reports of the earlier slices

- **Slice 13 built the header card** (`.runs/task-cycles/siedziba-i-postac/reports/executor-13-report.md`, commits 6bb0ecb1 to 87ca1b0d; read its sections "Choices" and "Other places that state what changed"): the screen's boundary, the tab bar of the screen Postać and the plaque are there; you add the counters of the tabs, the opening of „Wyposażenie" at each entering, the sentences at the top of the tabs and the removal of the section headings inside the tabs. `resurrectionLine` stays in `team-lines.ts`: Mapy uses it.
- The cases of `tests/view/character-gear.test.mjs` that look for the sentences of D-287 and D-462 or the heading „Wyposażenie" in their old place fail after this slice (announced in the section above); slice 14 makes them pass. Do not change that file.
- Three D-199/D-445 quotations of `tests/view/character-screen.test.mjs` (lines 577, 1077, 1542) are yours through the bullet "Added at the foundation step"; the line numbers are those at the head after slice 13.
- `tests/view/account-screen.test.mjs` fails four cases that passed on the base (two of them on the resurrection line, two on „+ postać"); slice 18 owns them, not you.
- The ranges of the styleguide and of the tests in the section above were refreshed at the planner's split, before slice 13 changed `character-screen.test.mjs`; find a passage again by its heading or its words where a range misses.
