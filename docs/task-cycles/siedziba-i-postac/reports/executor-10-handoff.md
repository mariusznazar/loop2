# Handoff — executor of slice 10, task `siedziba-i-postac`

You are the executor of one slice of a planned change. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing in this handoff is the human's approval of a choice.

- **Worktree (your working directory for everything):** `the task's worktree`, branch `task/siedziba-i-postac`; the slice's base is `49752a6ad628a687d94319957a90477db26f5ef0` (the branch's head now; the foundation step's commits are below it). `.the-way` is populated at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`. Run the-way's scripts from the worktree's root as `python -B .the-way/<path>`.
- **Method of your stage:** `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole. Your variant is "a slice, or the retry of a slice": read `.the-way/task-cycle/change/slice.md` as the row of that variant gives, and each other file the method names only when the step that names it comes. The class of your slice is `same`; you were asked to work on `sonnet`.
- **Stage and boundary:** slice 10 of the plan. You make this slice's *Goal*, in the files of its *Change*, and nothing of another slice; you do not run the product's full gate; you do not review. Where the plan and the code disagree, `slice.md` says what to do.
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

### Slice 10 — Siedziba: the tab „Drużyna”, its plaque and the cards of the characters

- **Goal:** The tab „Drużyna” holds at its top, while the team holds a character, the plaque of
  Slice 8 (`resurrection-plaque.tsx`) at the right of the card, and under it the cards of the
  characters in the order of creation and the closed „+ nowa postać” after them (task To do 2 and 3;
  Foundation entries, rows 1, 7, 17, 20, 21, 24-26): the grid in columns 260-320 px wide, as many as fit,
  in the computer layout and one card a row in the phone layout, the gap `--gap`; „+ nowa postać” as
  the dashed button in the variant Slice 6 gave it (150 px, 56 px on the phone), its open tile with the
  archetype's sign and name, the field, „Załóż” and „Anuluj” and the empty team as today, growing with
  its content. A card: radius 8 px, padding `--pad`, 8 px between its rows, the picture of Slice 8
  (`character-portrait.tsx`) at 56 px and 12 px from it the name in `text-strong` at `--fs-name`, under
  it „pokolenie {n} · ” from 2 up and the archetype's name in `text-secondary` at the small size, no
  archetype's icon; under them „●” and the line of what the character does, the line of a stop under
  „W obozie”, „Zatrzymaj” under the line of an earning loop; then the lines of the report under a line
  in `divider` with „Odbierz” in `positive`; at its foot „Wybierz mapę →”, the main button at the
  height of a plain button, a link to `#/mapy`, at a character at the camp, or the plain button
  „Podejrzyj wyprawę” to the screen of its manual map run, across the card in the phone layout; no
  resurrection line. The card has no background of its own, its frame in `control-border`, on
  `highlight` under the pointer with the frame unchanged; while the character is on a map run, in an
  earning loop or a manual map run its frame and dot stand in `positive`, the dot in `text-secondary`
  at the camp. The whole card is one link named by the name; „Wybierz mapę →”, „Podejrzyj wyprawę”,
  „Zatrzymaj” and „Odbierz” are controls of their own. After „Zatrzymaj” the focus stands on the
  card's link (Choices, „focus”). The explanation of the plaque closes at a change of tab and at
  leaving Siedziba, by the way Slice 9 gave. Written first: the cases of these requirements in
  `tests/view/headquarters-screen.test.mjs`, whose quotations of the written entries (D-246, D-446,
  D-447) follow them, each changed or removed case naming the entry whose new wording forces it. The
  walk covers the tab „Drużyna” in both layouts — the team empty, a character at the camp, in an
  earning loop, after a stop, in a manual map run, with a report — and the requirements Slices 7 and 8
  left to it: the plaque, its explanation opening and closing in both layouts and its time rewritten
  while it stands, and the picture on the card.
- **Added at the foundation step:** Every line `decision:` of `tests/view/headquarters-screen.test.mjs` that the foundation check reports for the entries this slice's cards make true — lines 442, 459 and 460 (D-217, the plaque), 583 (D-39), 584 (D-42) and 1388 (D-330) — quotes the wording the foundation step wrote (Foundation entries, rows 17, 19, 24 and 26); the case at line 1388 asserts that nothing on Siedziba leads to Mapy, which is false now, so it is rewritten to the new behaviour („Wybierz mapę →” of the card and the item „Mapy” both lead to the maps), naming D-330 as the entry that forces it. The comments of `team-cards.tsx` (lines 5, 150, 154 and 216), `headquarters.tsx` (line 8) and `headquarters.css` (lines 3 and 292) that say „+ postać” say „+ nowa postać”; in the two identical copies of the skill `loop2-play`, `.claude/skills/loop2-play/SKILL.md` and `.agents/skills/loop2-play/SKILL.md`, the words „+ postać” of step 2 (line 93) become „+ nowa postać”, and the two copies stay byte for byte equal (`cmp`).
- **Announced failing tests:** from this slice on two cases of `tests/view/account-screen.test.mjs` fail, since they read the resurrection line that the plaque replaces on Siedziba: „a clock tick rewrites the resurrection line of the headquarters at the clock's moment…” (about line 3328) and, in its branch `#/`, „a clock tick rewrites the resurrection line of Siedziba, of Postać and of Mapy while a manual map run waits…” (about line 5325); Slice 18 rewrites them and holds that file in its *Checks*. This slice does not change that file.
- **Change:** `src/browser/view/team-cards.tsx` · `src/browser/view/headquarters.tsx` ·
  `src/browser/headquarters.css` · `src/browser/tokens.css` · `tests/view/headquarters-screen.test.mjs` ·
  `.claude/skills/loop2-play/SKILL.md` · `.agents/skills/loop2-play/SKILL.md`
- **Read:** `.runs/task-cycles/siedziba-i-postac/task.md:38-46` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:107-110` Acceptance criteria ·
  Foundation entries, rows 1, 7, 17, 19-21 and 24-26 ·
  `tests/view/headquarters-screen.test.mjs:1-167` the head of the file and its helpers ·
  `tests/view/headquarters-screen.test.mjs:430-470` the cases that quote D-217 · `tests/view/headquarters-screen.test.mjs:570-600` the cases that quote D-39 and D-42 ·
  `tests/view/headquarters-screen.test.mjs:1380-1410` the case of D-330 ·
  `foundations/decisions.md:6442-6486` D-51; D-52 · `foundations/decisions.md:6487-6507` D-54 ·
  `foundations/decisions.md:6785-6806` D-218 · `foundations/decisions.md:10112-10171` D-244; D-245 ·
  `foundations/invariants.md:478-516` browser-view-token-values; browser-view-focus-outline; design-token-contrast; design-token-sources ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:734-921` Two layouts to A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1088-1126` A name typed by the player breaks in its row; Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:2577-2642` The section „Drużyna” of Siedziba ·
  the modules Slice 8 made, src/browser/view/character-portrait.tsx and src/browser/view/resurrection-plaque.tsx ·
  mockup S:84-110 the card, its picture and its buttons · mockup S:187-188 the grid of the cards · mockup S:245-260 the markup of the tab "Druzyna" ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — raised by the orchestrator from `cheaper` at the plan's review: the slice rebuilds the whole tab with every state of a card (stop, report, manual map run) and stands within 1 % of the reading limit with modules of earlier slices unmeasured
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/view/character-parts.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js`
  on the changed files · `python -B .the-way/elements/common/foundation_check.py` (no report about
  `tests/view/headquarters-screen.test.mjs`) · the walk of the tab „Drużyna” in both layouts, as
  `.claude/skills/loop2-play/SKILL.md` gives
- **Depends on:** Slice 9 · Foundation entries, rows 1, 7, 17, 19-21 and 24-26

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Objaśnienie plakietki wskrzeszeń zamyka się drugim kliknięciem albo dotknięciem plakietki, kliknięciem poza nim i klawiszem Escape, bez „✕”.
- row 5 — Ekrany budują kafel skrzynki ze wspólnej kontrolki, nowego rodzaju przycisku „kafel przedmiotu”: kwadratu z ikoną przedmiotu, liczbą w rogu i ramką w `accent`, dopóki stoją jego szczegóły.
- row 9 — Kropka „●” należy do linii tego, co postać robi, i stoi przed nią wszędzie, gdzie ta linia stoi, także w karcie nagłówka ekranu Postać — w `positive` na mapie, w pętli zarobkowej i w przejściu ręcznym, w `text-secondary` w obozie.

## Working copies (word for word from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Your directory for working copies is `.runs/executor-10/`. Before you return, remove each copy by its full path as the method gives, keep what the report needs in `reports/`, and state in the report where each copy stood and that it was removed.

## Report

Write your full report to `.runs/task-cycles/siedziba-i-postac/reports/executor-10-report.md` (the report file is the input of the cycle's scripts: `task-cycle/remarks_check.py` reads it, the case the note on report names leaves open; if your tool refuses the write, return the report whole as your answer). Its first line is your status (`done`, `done with concerns`, `questions`, `returned` or `blocked`). It holds what `task-cycle/change/SKILL.md` section 6 gives: each check with its command and exit code, the failing test of each kind with its result on the slice's base (`slice.md`), the own-work check (WAY-164), each reach beyond this handoff (what, where, why), **Unread material** (what this handoff names that stayed unread or was read in part, or `none`), **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), **Other places that state what changed** (places outside your *Change* that still state what you altered: file, place, what), the commits, the walk and its evidence where the slice has one, and the working-copy line.

`cycle.md` and the other files of the record directory (other agents' handoffs, reports and findings) are not yours to read unless this handoff names them.

## Notes of the orchestrator from the reports of the earlier slices

- **The block over the screen** (slice 7): read "What the part is (the interface the later slices take)" of `.runs/task-cycles/siedziba-i-postac/reports/executor-7-report.md` (about lines 21-39): the part listens in the capture phase and treats the opener as inside; the opener must toggle, keep open or move the block itself. The plaque and the picture already exist (slice 8: `src/browser/view/resurrection-plaque.tsx`, `src/browser/view/character-portrait.tsx`); you place them.
- **Siedziba after slice 9** (`.runs/task-cycles/siedziba-i-postac/reports/executor-9-report.md`, read its sections "Values taken", "Choices" and "Other places that state what changed"): both tab cards, „Drużyna" and „Skrzynka", stay mounted and the card not chosen is `hidden`, because the open „+ postać" tile keeps its typed name in the state of `src/browser/view/team-cards.tsx`; the boundary of the screen gives the content of the tabs a way to close what stands open at a change of tab and at a leaving; „Autorzy grafiki" and the credits window are done. Keep all of this.
- **The slice-1 readings in the styleguide** (do not change them): the card of a character takes the padding of the card of a section, with no number.
- `tests/view/team-lines.test.mjs:35` and `chest-pieces`/`wearable-words` tests are slice 12's. The two cases of `tests/view/account-screen.test.mjs` that read the resurrection line fail after your slice; that is announced in the section above and slice 18 rewrites them.
- The ranges of the styleguide in the section above have moved; find the rules by their headings.
