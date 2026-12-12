# Handoff — executor of slice 14, task `siedziba-i-postac`

You are the executor of one slice of a planned change. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing in this handoff is the human's approval of a choice.

- **Worktree (your working directory for everything):** `the task's worktree`, branch `task/siedziba-i-postac`; the slice's base is `fa67081d3b6d8dce56eacdd74438dcf96a5d742d` (the branch's head now; the foundation step's commits are below it). `.the-way` is populated at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`. Run the-way's scripts from the worktree's root as `python -B .the-way/<path>`.
- **Method of your stage:** `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole. Your variant is "a slice, or the retry of a slice": read `.the-way/task-cycle/change/slice.md` as the row of that variant gives, and each other file the method names only when the step that names it comes. The class of your slice is `cheaper`; you were asked to work on `haiku`.
- **Stage and boundary:** slice 14 of the plan. You make this slice's *Goal*, in the files of its *Change*, and nothing of another slice; you do not run the product's full gate; you do not review. Where the plan and the code disagree, `slice.md` says what to do.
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

### Slice 14 — Postać: the tab „Wyposażenie” in two columns

- **Goal:** The tab „Wyposażenie” stands as task To do 10 gives (Foundation entries, rows 11, 12, 18,
  20, 28): in the computer layout two columns, the figure with the tiles of the slots in a column
  360 px wide and 32 px beside it the rest, in the phone layout one column with 8 px between its parts,
  the figure and the tiles first; the figure and the tiles in a grid of three columns — 64 px, the
  rest, 64 px — and four rows of 64 px, gap 8 px, at most 340 px wide, centred, „Głowa”, „Tułów”,
  „Nogi” at the left, „Ręka główna”, „Druga ręka”, „Plecy” at the right, the figure in the middle over
  three rows and the three pockets in the fourth, the figure at four times the pixels of its sheet as
  today; the tiles in the variant of 64 × 64 px Slice 6 gave, on a standing `highlight`, the chosen one
  framed in `selected`. In the second column from the top: „Kliknij miejsce, żeby coś założyć ze
  skrzynki albo zdjąć.” in `text-secondary`; the lines of wear, each with the item's icon 18 × 18 px,
  the slot's name in `text-secondary` at the small size in a column at least 88 px wide and the item's
  words in `text`, divided by a line in `divider` with 5 px above and below; under them the pick of a
  slot with its heading „{miejsce}: {rzecz}” in `text-strong` and its cells, in a block with radius
  6 px and padding 12 px on `highlight` with no frame, under the tiles in the phone layout. The rest of
  the gear's behaviour stays as the rule „The screen Postać” of the styleguide gives it today. The cases
  of `tests/view/character-gear.test.mjs` that Slice 19 left failing, by moving the sentences of D-287
  and D-462 to the top of the tab and taking away the heading of the section, pass again, following
  the written entries. The quotations of D-461 in `tests/view/character-gear-pick.test.mjs`,
  `tests/view/character-gear-pieces.test.mjs` and `tests/view/character-gear.test.mjs` follow the
  written entry, each changed or removed case naming the entry whose new wording forces it. Written
  first: the cases of these requirements in `tests/view/character-gear.test.mjs`. The walk covers the
  tab in both layouts, with an open pick of a hand holding a club, at a character in an earning loop
  and in an unfinished manual map run.
- **Added at the foundation step:** Every line `decision: D-467` of `tests/view/character-gear-pieces.test.mjs` (lines 275 and 293) and of `tests/view/character-gear.test.mjs` (lines 263 and 401) quotes the wording of D-467 the foundation step wrote (Foundation entries, row 28), which says the line of the wear stands beside the tiles and under them in the phone layout; the comments of `character-gear.tsx` (line 11) and `character-screen.css` (line 138) that say „right under the tiles” say so.
- **Change:** `tests/view/character-gear-pick.test.mjs` · `src/browser/view/character-gear.tsx` ·
  `src/browser/character-screen.css` · `src/browser/tokens.css` · `tests/view/character-gear.test.mjs` ·
  `tests/view/character-gear-pieces.test.mjs`
- **Read:** `.runs/task-cycles/siedziba-i-postac/task.md:67-72` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:107-110` Acceptance criteria ·
  Foundation entries, rows 11, 12, 18, 20 and 28 ·
  `foundations/decisions.md:14327-14339` D-462 · `foundations/decisions.md:14477-14497` D-471 ·
  `foundations/invariants.md:478-516` browser-view-token-values; browser-view-focus-outline; design-token-contrast; design-token-sources ·
  `foundations/invariants.md:1478-1486` judging-cache-reading ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:793-982` Two layouts to A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1619-1857` The screen Postać ·
  `src/browser/view/character-figure.tsx` · `src/browser/view/gear-lines.ts` ·
  `tests/view/character-gear-pick.test.mjs:1-60` the head of the file ·
  `tests/view/character-gear-pick.test.mjs:110-280` the cases of the pick beside and under the tiles ·
  `tests/view/character-gear-pick.test.mjs:475-590` the cases of the pieces in the pick ·
  `tests/view/character-gear-pieces.test.mjs:265-300` the cases that quote D-467 ·
  `tests/view/character-gear.test.mjs:255-270` the case that quotes D-467 · `tests/view/character-gear.test.mjs:395-405` the case that quotes D-467 ·
  mockup P:65-82 the figure, the tiles, the lines of wear and the pick · mockup P:129-131 the columns · mockup P:245-250 and mockup P:279-332 the markup of the tab "Wyposazenie" ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/character-gear.test.mjs` · `npm test -- tests/view/character-gear-pick.test.mjs` ·
  `npm test -- tests/view/character-gear-pieces.test.mjs` · `npm test -- tests/view/judging-cache-gear.test.mjs` ·
  `npm test -- tests/view/character-screen.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js`
  on the changed files · `python -B .the-way/elements/common/foundation_check.py` (no report about the
  test files of *Change*) · the walk of the tab „Wyposażenie” in both layouts, as
  `.claude/skills/loop2-play/SKILL.md` gives
- **Depends on:** Slice 18 · Slice 19 · Foundation entries, rows 11, 12, 18, 20 and 28

Rows of the task's *Settlements to record* that the section above names:
- row 1 — `highlight` stoi też jako stałe tło rzeczy wyodrębnionej na swojej karcie — kafla skrzynki, kafelka miejsca wyposażenia, plakietki wskrzeszeń, bloku wyboru miejsca, pola obrazka w karcie nagłówka, kwadratu ikony w szczegółach przedmiotu, a także kafelka postaci w karcie „Wyślij na wyprawę”, plakietki przedmiotu i zegara na ekranie wyprawy; kontrolka na tym tle ma ramkę w `control-border` i pod kursorem nie zmienia tła ani ramki, a rzecz, której się nie klika, ma ramkę w `divider` albo żadnej.
- row 5 — Ekrany budują kafel skrzynki ze wspólnej kontrolki, nowego rodzaju przycisku „kafel przedmiotu”: kwadratu z ikoną przedmiotu, liczbą w rogu i ramką w `accent`, dopóki stoją jego szczegóły.

## Working copies (word for word from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Your directory for working copies is `.runs/executor-14/`. Before you return, remove each copy by its full path as the method gives, keep what the report needs in `reports/`, and state in the report where each copy stood and that it was removed.

## Report

Write your full report to `.runs/task-cycles/siedziba-i-postac/reports/executor-14-report.md` (the report file is the input of the cycle's scripts: `task-cycle/remarks_check.py` reads it, the case the note on report names leaves open; if your tool refuses the write, return the report whole as your answer). Its first line is your status (`done`, `done with concerns`, `questions`, `returned` or `blocked`). It holds what `task-cycle/change/SKILL.md` section 6 gives: each check with its command and exit code, the failing test of each kind with its result on the slice's base (`slice.md`), the own-work check (WAY-164), each reach beyond this handoff (what, where, why), **Unread material** (what this handoff names that stayed unread or was read in part, or `none`), **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), **Other places that state what changed** (places outside your *Change* that still state what you altered: file, place, what), the commits, the walk and its evidence where the slice has one, and the working-copy line.

`cycle.md` and the other files of the record directory (other agents' handoffs, reports and findings) are not yours to read unless this handoff names them.

## Notes of the orchestrator from the reports of the earlier slices

- **Slice 19 built the tabs** (`.runs/task-cycles/siedziba-i-postac/reports/executor-19-report.md`, commits 8ff6f428, 2f7ca0bd, 1a2bd71e; read its sections "Choices" and "Changed after the return to the agent"): the tab bar of Postać (`ReactTabBar`), the counters, the sentences of D-287 and D-462 at the top of the tab „Wyposażenie", no heading in a tab, and **no card round the content of a tab** (`section.character-tab`, the content directly under the bar, as the mockup P-C draws it). You build the layout inside the tab „Wyposażenie".
- **Five cases of `tests/view/character-gear.test.mjs` fail now** (announced in the section above): they look for the sentences of D-287 and D-462 or the heading „Wyposażenie" in their old place. You make them pass by following the written entries, and you hold that file in your *Checks*.
- The tile of a slot (kind `tile`) has the variant `slot` (64 × 64 px, slice 6, `src/browser/view/controls/react-button.tsx`); the picture's classes are `character-portrait-card` / `character-portrait-head` (slice 10), the figure of the gear is `character-figure.tsx`.
- The ranges of the tests and of the styleguide in the section above are those after the planner's split, before slices 13, 19 and 18 changed files; find a passage again by its heading or its words.
