# Handoff — executor of slice 17, task `siedziba-i-postac`

You are the executor of one slice of a planned change. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing in this handoff is the human's approval of a choice.

- **Worktree (your working directory for everything):** `the task's worktree`, branch `task/siedziba-i-postac`; the slice's base is `d66a39a47c525bea6a888962a3a9b869981caa3c` (the branch's head now; the foundation step's commits are below it). `.the-way` is populated at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`. Run the-way's scripts from the worktree's root as `python -B .the-way/<path>`.
- **Method of your stage:** `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole. Your variant is "a slice, or the retry of a slice": read `.the-way/task-cycle/change/slice.md` as the row of that variant gives, and each other file the method names only when the step that names it comes. The class of your slice is `same`; you were asked to work on `sonnet`.
- **Stage and boundary:** slice 17 of the plan. You make this slice's *Goal*, in the files of its *Change*, and nothing of another slice; you do not run the product's full gate; you do not review. Where the plan and the code disagree, `slice.md` says what to do.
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

### Slice 17 — every state of Siedziba and Postać beside the mockups, and no broken quotation

- **Goal:** The acceptance criteria of the task hold: screenshots of the game beside the mockups
  `siedziba.html` (the tab „Drużyna”, the tab „Skrzynka” with open details of an item, the same screen
  in the phone layout) and `postac.html`, variant P-C (the tab „Wyposażenie” with an open pick of a
  slot, the tab „Umiejętności” with an open tree, the same screen in the phone layout) differ from the
  mockups by no more than the changes the task agrees (its answers, task 1's and the mechanics of the
  trees) and the content the mockups give as an example; and no state of Siedziba or of the screen
  Postać — an empty team, an empty chest, a character in an earning loop, in a manual map run and
  after a stop, the report from absence — shows an element in the old look. The screenshots shown to
  the human go where `.the-way/task-cycle/change/ui_check.md` says. A fault found in a file of *Change*
  is fixed here and named in the report with its screen; a fault outside them is reported to the
  orchestrator. `python -B .the-way/elements/common/foundation_check.py` reports nothing, any quotation
  it still reports following the written entries.
- **Change:** `src/browser/headquarters.css` · `src/browser/character-screen.css`
- **Read:** `.runs/task-cycles/siedziba-i-postac/task.md:27-73` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:107-110` Acceptance criteria ·
  `.runs/task-cycles/siedziba-i-postac/task.md:402-408` Out of scope ·
  Foundation entries, rows 1 and 14 ·
  `foundations/invariants.md:478-516` browser-view-token-values; browser-view-focus-outline; design-token-contrast; design-token-sources ·
  `guidelines/coding.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:793-982` Two layouts to A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:3137-3155` Examples ·
  `.the-way/task-cycle/change/ui_check.md` ·
  mockup S and mockup P, each whole, the two mockups the criteria compare with ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — it judges both screens in every state against the mockups and the agreed changes
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent ·
  `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/view/character-screen.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `python -B .the-way/elements/common/foundation_check.py` (nothing reported) ·
  `python -B .the-way/instruction-files/check_instructions.py` · the walk of every state of Siedziba
  and Postać in both layouts beside the mockups, as `.claude/skills/loop2-play/SKILL.md` gives
- **Depends on:** Slice 16 · Foundation entries, rows 1 and 14

## Working copies (word for word from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Your directory for working copies is `.runs/executor-17/`. Before you return, remove each copy by its full path as the method gives, keep what the report needs in `reports/`, and state in the report where each copy stood and that it was removed.

## Report

Write your full report to `.runs/task-cycles/siedziba-i-postac/reports/executor-17-report.md` (the report file is the input of the cycle's scripts: `task-cycle/remarks_check.py` reads it, the case the note on report names leaves open; if your tool refuses the write, return the report whole as your answer). Its first line is your status (`done`, `done with concerns`, `questions`, `returned` or `blocked`). It holds what `task-cycle/change/SKILL.md` section 6 gives: each check with its command and exit code, the failing test of each kind with its result on the slice's base (`slice.md`), the own-work check (WAY-164), each reach beyond this handoff (what, where, why), **Unread material** (what this handoff names that stayed unread or was read in part, or `none`), **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), **Other places that state what changed** (places outside your *Change* that still state what you altered: file, place, what), the commits, the walk and its evidence where the slice has one, and the working-copy line.

`cycle.md` and the other files of the record directory (other agents' handoffs, reports and findings) are not yours to read unless this handoff names them.

## Notes of the orchestrator: open points that the earlier slices left to you (the walk and the comparison with the mockups)

Read the mockups `siedziba.html` and `postac.html` whole (mockup S, mockup P above), and compare the game with them state by state in both layouts (computer 1280 px, phone 360 px with touch). Every difference that is no change the task agrees (its answers Q1-Q11, task 1's answers, the mechanics of the trees, the example content of the mockups) is a fault. You fix a fault in `src/browser/headquarters.css` and `src/browser/character-screen.css` (your *Change*); a fault in another file you report with its file, place and the value the mockup gives. Points the earlier executors left open:
- **Slice 6** did not open the mockups: compare the tokens of the new kinds (item tile 56 px / 30 px icon / radius 6 px / count 11 px; the explanation button with its padding and 48 px on the phone; the slot tile 64 px / 34 px icon / 12 px name; the tall dashed button 150 px / 56 px) with the mockup lines the task cites, and report each value that differs. It also saw the figure and the scene sheet on Postać wider than their boxes at the phone width and did not compare with the base: measure it on the base commit `c5ae2f43` (a clean worktree of it in `.runs/executor-17/`, with `npm ci` there, or compare by reading the CSS) and say whether the overflow predates this task.
- **Slice 9** took values where the styleguide gave none (the height of the tabs of Siedziba, the heading of the credits window): see `reports/executor-9-report.md` "Values taken" and compare them with the mockup `siedziba.html`.
- **Slice 13**: the size of „Zatrzymaj" in the header card (the ordinary size of a button of the action of a section was taken) and the background of the header card (`panel`, frame in `divider`, slice 1's reading): compare with `postac.html`.
- **Slice 14**: the gap of the wear lines is 8 px, where the task gives 5 px above and below (10 px between); the sentence „Kliknij miejsce, żeby coś założyć ze skrzynki albo zdjąć." is hidden while the tiles are locked (an unfinished manual map run): compare with the task (To do 10) and the mockup.
- **Slice 19**: the content of a tab of Postać stands with no card (as `postac.html`); Siedziba's tabs stand in a card of a section.
- **Not walked by earlier executors**: „Odbierz" and the report from absence in a real browser, the open „+ nowa postać" tile beside cards on a phone, a manual map run going or completed, a character in an earning loop with „Zatrzymaj" and „+n pkt czeka w pętli", the wear line and an open pick that holds a club. The loop2-play skill tells how to compose a game state; walk what you can reach and name each state you could not reach with the reason.
- The acceptance criteria and the screenshots go where `.the-way/task-cycle/change/ui_check.md` says (the screenshots repository, branch `loop2/siedziba-i-postac`, the folder earlier executors used; no image in the repository); name the links in your report. Run all the focused checks of your *Checks* at the end.
