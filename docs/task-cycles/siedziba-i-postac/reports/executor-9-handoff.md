# Handoff — executor of slice 9, task `siedziba-i-postac`

You are the executor of one slice of a planned change. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing in this handoff is the human's approval of a choice.

- **Worktree (your working directory for everything):** `the task's worktree`, branch `task/siedziba-i-postac`; the slice's base is `9be24c34fcccf5ade73d716125cd46c1d50627e4` (the branch's head now; the foundation step's commits are below it). `.the-way` is populated at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`. Run the-way's scripts from the worktree's root as `python -B .the-way/<path>`.
- **Method of your stage:** `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole. Your variant is "a slice, or the retry of a slice": read `.the-way/task-cycle/change/slice.md` as the row of that variant gives, and each other file the method names only when the step that names it comes. The class of your slice is `same`; you were asked to work on `sonnet`.
- **Stage and boundary:** slice 9 of the plan. You make this slice's *Goal*, in the files of its *Change*, and nothing of another slice; you do not run the product's full gate; you do not review. Where the plan and the code disagree, `slice.md` says what to do.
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

### Slice 9 — Siedziba: the title and its sentence, the tabs, the report's row and the window „Autorzy grafiki”

- **Goal:** Siedziba stands from the top as Foundation entries, row 1 gives (task To do 1): the band
  of the camp as it is (task To do 7), the title „Siedziba” in the size of a screen title with under it
  „Tu wraca drużyna: postacie wyruszają stąd na wyprawy, a to, co przyniosą, trafia do skrzynki.” in
  `text-secondary` (Settlements to record, row 8, with its case), the row of the report from absence above
  the tabs while it stands, the bar of tabs „Drużyna” with „{n} postać/postacie/postaci” under its name
  („0 postaci” for an empty team) and „Skrzynka” with „{sztuki} / {pojemność}” under its name, both in
  `text-label`, the content of the chosen tab in a card of a section with no section heading in it
  (Foundation entries, rows 22 and 27), and last, 32 px under the tab's content, „Autorzy grafiki” in
  `text-secondary` at the small size, a secondary action (`kind: "secondary"`, a button, as it has no
  address), holding the touch target in the phone layout. Every entering of Siedziba — a change of the
  address to it from another screen, back or forward, „← Siedziba”, a reload — opens „Drużyna”, a
  redraw or the item „Siedziba” of the menu bar on Siedziba does not; the screen learns of an entering
  and a leaving through the hooks `placed` and `leave` that `src/browser/view/screen-registry.ts`
  already gives an entry, and its boundary gives the content of its tabs a way to close what stands
  open at a change of tab and at a leaving, which Slices 10 and 12 use; „+ nowa postać” open with its
  typed name stays through a change of tab and a leaving. „Autorzy grafiki” opens today's content of
  credits (`credits-section.tsx`) unfolded, under the heading „Autorzy grafiki”, in the window of
  Slice 7 in the middle of the screen in the computer layout — 400 px wide, radius 12 px, padding
  14 px above and below and 16 px at the sides, at most 80 % of the window's height with its list
  scrolling — and in its sheet in the phone layout across the whole window even where it is wider than
  400 px, with the layer; closed by „✕”, a click or a touch outside and Escape; at opening the focus
  moves to the window, and after closing it follows Choices, „focus”: „The window „Autorzy grafiki”
  closed by „✕”, by Escape or by a touch on the layer gives the focus to the link „Autorzy grafiki”,
  and closed by a click outside it leaves it where the click landed, and on the link where that place
  takes no focus.” (Foundation entries, row 3). The folded section on the login card stays. After
  „Zamknij” of the report the focus stands on the chosen tab (Choices, „focus”). Until Slices 10 and
  12 the tab „Drużyna” holds today's cards and resurrection line and the tab „Skrzynka” today's list,
  with no heading over them. Written first: the cases of these requirements in
  `tests/view/headquarters-screen.test.mjs`, whose quotations of the written entries follow them
  (D-246, D-27, D-282, D-184), each changed or removed case naming the entry whose new wording forces
  it. The walk covers Siedziba's top, its tabs, the report's row and the window and the sheet
  „Autorzy grafiki” in both layouts, the requirements of task To do 6 that Slice 7 left to it among
  them.
- **Change:** `src/browser/view/headquarters.tsx` · `src/browser/view/headquarters-entry.ts` ·
  `src/browser/view/credits-section.tsx` · `src/browser/headquarters.css` · `src/browser/credits.css` ·
  `src/browser/tokens.css` · `tests/view/headquarters-screen.test.mjs`
- **Read:** `.runs/task-cycles/siedziba-i-postac/task.md:33-37` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:58-61` To do ·
  Foundation entries, rows 1, 3, 4, 9, 10, 14, 22 and 27 ·
  `foundations/decisions.md:5535-5567` D-275 ·
  `tests/view/headquarters-screen.test.mjs:1-167` the head of the file and its helpers ·
  `foundations/invariants.md:478-516` browser-view-token-values; browser-view-focus-outline; design-token-contrast; design-token-sources ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:567-606` A stylesheet of its own ·
  `guidelines/styleguide-browser-view.md:734-921` Two layouts to A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:2558-2680` The picture band of Siedziba; The section „Drużyna” of Siedziba; The section „Skrzynka” of Siedziba ·
  `src/browser/view/screen-registry.ts:40-80` the instance and the entry ·
  `src/browser/view/screen-registry.ts:236-300` show ·
  the module Slice 7 made, src/browser/view/over-screen.tsx · `src/browser/view/controls/react-tab-bar.tsx` ·
  mockup S:16-66 the styles of the screen · mockup S:126-127 the link of the credits · mockup S:186-188 the grid · mockup S:238-277 the markup of the screen ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — it changes the boundary of the screen with the registry, its entering and leaving, and the whole order of the screen that two further slices fill
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/view/icons.test.mjs` ·
  `npm test -- tests/view/account-screen.test.mjs` · `npm test -- tests/view/screen-address.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js`
  on the changed files · `python -B .the-way/elements/common/foundation_check.py` (no report about
  `tests/view/headquarters-screen.test.mjs`) · the walk of Siedziba in both layouts, as
  `.claude/skills/loop2-play/SKILL.md` gives
- **Depends on:** Slice 8 · Foundation entries, rows 1, 3, 4, 9, 10, 14, 22 and 27

Rows of the task's *Settlements to record* that the section above names:
- row 3 — Okno „Autorzy grafiki” stoi w układzie komputera na środku ekranu, z listą przewijaną w nim, gdy jest dłuższa niż okno, a w układzie telefonu jako arkusz od dołu, jak szczegóły przedmiotu; zamyka się „✕”, kliknięciem poza nim i klawiszem Escape.
- row 7 — Nagłówkiem sekcji, która stoi w zakładce, jest nazwa zakładki: w zakładce nie stoi nagłówek sekcji, a zdanie, które D-287 kładzie „under the heading „Wyposażenie””, stoi na górze zakładki „Wyposażenie”, tuż pod jej nazwą.
- row 8 — Pod tytułem „Siedziba” stoi zdanie „Tu wraca drużyna: postacie wyruszają stąd na wyprawy, a to, co przyniosą, trafia do skrzynki.”.

## Working copies (word for word from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Your directory for working copies is `.runs/executor-9/`. Before you return, remove each copy by its full path as the method gives, keep what the report needs in `reports/`, and state in the report where each copy stood and that it was removed.

## Report

Write your full report to `.runs/task-cycles/siedziba-i-postac/reports/executor-9-report.md` (the report file is the input of the cycle's scripts: `task-cycle/remarks_check.py` reads it, the case the note on report names leaves open; if your tool refuses the write, return the report whole as your answer). Its first line is your status (`done`, `done with concerns`, `questions`, `returned` or `blocked`). It holds what `task-cycle/change/SKILL.md` section 6 gives: each check with its command and exit code, the failing test of each kind with its result on the slice's base (`slice.md`), the own-work check (WAY-164), each reach beyond this handoff (what, where, why), **Unread material** (what this handoff names that stayed unread or was read in part, or `none`), **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), **Other places that state what changed** (places outside your *Change* that still state what you altered: file, place, what), the commits, the walk and its evidence where the slice has one, and the working-copy line.

`cycle.md` and the other files of the record directory (other agents' handoffs, reports and findings) are not yours to read unless this handoff names them.

## Notes of the orchestrator from the reports of the earlier slices

- **The shared block over the screen** (slice 7, `src/browser/view/over-screen.tsx`, `src/browser/over-screen.css`): read the section "What the part is (the interface the later slices take)" of `.runs/task-cycles/siedziba-i-postac/reports/executor-7-report.md` (about lines 21-39). The part listens in the capture phase and treats the opener as inside: the opener must toggle, keep open or move the block itself. The plaque (slice 8, `src/browser/view/resurrection-plaque.tsx`) and the picture (`src/browser/view/character-portrait.tsx`) exist already; this slice does not place them yet (slice 10 does).
- **The slice-1 readings in the styleguide** (do not change them): the link „Autorzy grafiki" stands outside the card of the tab; the card of a section on Siedziba takes the padding of the card of a section.
- **Gaps named by slice 2** (the styleguide gives no sentence): the height of the tabs of Siedziba and the look of the heading „Autorzy grafiki" inside the window: follow the common look of task 1 (the tab bar of the screen Postać and the heading of a section) and name in your report the value you took and its source.
- The line numbers of the styleguide in the section above have moved; find the rules by their headings.
- `tests/view/team-lines.test.mjs:35` quotes a D-475 sentence that no binding sentence holds; that is slice 12's, not yours.
