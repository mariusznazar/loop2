# Handoff — executor of slice 13, task `siedziba-i-postac`

You are the executor of one slice of a planned change. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing in this handoff is the human's approval of a choice.

- **Worktree (your working directory for everything):** `the task's worktree`, branch `task/siedziba-i-postac`; the slice's base is `2ada4f920416802eec25b8a69973dccb6336e9a4` (the branch's head now; the foundation step's commits are below it). `.the-way` is populated at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`. Run the-way's scripts from the worktree's root as `python -B .the-way/<path>`.
- **Method of your stage:** `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole. Your variant is "a slice, or the retry of a slice": read `.the-way/task-cycle/change/slice.md` as the row of that variant gives, and each other file the method names only when the step that names it comes. The class of your slice is `same`; you were asked to work on `sonnet`.
- **Stage and boundary:** slice 13 of the plan. You make this slice's *Goal*, in the files of its *Change*, and nothing of another slice; you do not run the product's full gate; you do not review. Where the plan and the code disagree, `slice.md` says what to do.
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

### Slice 13 — Postać: the header card with the plaque and the main button

- **Goal:** Under „← Siedziba” stands across the content the header card (task To do 8; Foundation
  entries, rows 6, 7, 16, 17, 21, 24 and 25): at the left the picture of Slice 8
  (`character-portrait.tsx`) at 96 px; beside it the name as the heading of the screen at the size of a
  screen title, broken in its row; under it one line — „pokolenie {n} · ” from 2 up, the archetype's
  icon as a mask in the colour of its name, the archetype's name in `text-secondary`, „ · ” and „●” and
  the line of what the character does in `text`, the dot in `positive` while the character is on a map
  run, in an earning loop or a manual map run and in `text-secondary` at the camp; under it the line of
  a stop right under „W obozie” where it stands; under them the plaque of Slice 8
  (`resurrection-plaque.tsx`); at the right, at a character at the camp, the main button „Wybierz
  mapę →” to `#/mapy`, 52 px high with text 17 px, and in an earning loop „Zatrzymaj” in its place, no
  other button; in the phone layout that button under the facts across the card. The frame of today's
  left area is gone. After „Zatrzymaj” the focus stands on „Wybierz mapę →”, which takes its place; a
  refused stop leaves it on „Zatrzymaj” (Choices, „focus”: „After „Zatrzymaj” in the header card the
  focus stands on „Wybierz mapę →”, which takes its place”). `resurrectionLine` leaves `team-lines.ts`
  with its cases in `tests/view/team-lines.test.mjs`, as no screen uses it after this slice. Under the
  card the sections „Wyposażenie” and „Umiejętności” keep their cards, headings and sentences as they
  stand; Slice 19 puts them in tabs. Written first: the cases of these requirements in
  `tests/view/character-screen.test.mjs`, whose quotations of D-445, D-446 and D-447 follow the written
  entries, each changed or removed case naming the entry whose new wording forces it. The walk covers
  the header card in both layouts — at the camp, in a manual map run going, paused and ended, in an
  earning loop, after a stop — and the requirements Slice 8 left to it: the plaque, its explanation
  opening and closing and its time rewritten while it stands, and the picture.
- **Added at the foundation step:** Every line `decision:` of `tests/view/character-screen.test.mjs` that the foundation check reports for this slice's header card — line 258 (D-217), 868 (D-272) and 534 (D-280) — quotes the wording the foundation step wrote (Foundation entries, rows 6, 24 and 25); the comment of `character-screen.css` (line 296) that says the frame of a character in the camp holds the link „Wybierz mapę →” says the header card holds the main button.
- **Announced failing tests:** from this slice on the branch `#/postac/1` of the case „a clock tick rewrites the resurrection line of Siedziba, of Postać and of Mapy while a manual map run waits…” (about line 5325 of `tests/view/account-screen.test.mjs`) fails, since the header card shows the plaque in place of the line; Slice 18 rewrites it. This slice does not change that file.
- **Added at the foundation step:** Every line `decision: D-446` of `tests/view/character-parts.test.mjs` that the foundation check reports (lines 53, 74 and 96, cases Slice 8 wrote) quotes the wording of D-446 the foundation step wrote (Foundation entries, row 6), with nothing else of that file changed.
- **Change:** `tests/view/character-screen.test.mjs` · `src/browser/view/character-screen.tsx` ·
  `src/browser/view/team-lines.ts` · `src/browser/character-screen.css` · `src/browser/tokens.css` ·
  `tests/view/team-lines.test.mjs` · `tests/view/character-parts.test.mjs`
- **Read:** `.runs/task-cycles/siedziba-i-postac/task.md:39-40` To do ·
  `tests/view/character-parts.test.mjs:40-110` the cases that quote D-446 ·
  `.runs/task-cycles/siedziba-i-postac/task.md:65-65` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:107-110` Acceptance criteria ·
  Foundation entries, rows 6, 7, 16, 17, 21, 23-25 ·
  `foundations/decisions.md:6785-6806` D-218 ·
  `foundations/invariants.md:478-516` browser-view-token-values; browser-view-focus-outline; design-token-contrast; design-token-sources ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:793-982` Two layouts to A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1154-1192` A name typed by the player breaks in its row; Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1619-1670` The screen Postać, „← Siedziba” and the header card ·
  `guidelines/styleguide-browser-view.md:1854-1857` The screen Postać, its roles ·
  `tests/view/character-screen.test.mjs:1-369` the head, the name, the line and the loop ·
  `tests/view/character-screen.test.mjs:532-581` „Wybierz mapę →” and „← Siedziba” ·
  `tests/view/character-screen.test.mjs:864-932` the figure under the frame ·
  `tests/view/character-screen.test.mjs:960-1080` the title and the frame ·
  `src/browser/view/resurrection-plaque.tsx` · `src/browser/view/character-portrait.tsx` ·
  mockup P:15-64 the styles of the header card · mockup P:118-119 the phone layout of the button · mockup P:232-240 the markup of the header card ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — it rebuilds the header card and the focus after „Zatrzymaj” on the screen's boundary, with the plaque that opens an explanation over the screen
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/view/team-lines.test.mjs` ·
  `npm test -- tests/view/character-parts.test.mjs` · `npm test -- tests/view/screen-address.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js`
  on the changed files · `python -B .the-way/elements/common/foundation_check.py` (no report about the
  lines of `tests/view/character-screen.test.mjs` this slice changed) · the walk of the header card in
  both layouts, as `.claude/skills/loop2-play/SKILL.md` gives
- **Depends on:** Slice 12 · Foundation entries, rows 6, 7, 16, 17, 21, 23-25

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Objaśnienie plakietki wskrzeszeń zamyka się drugim kliknięciem albo dotknięciem plakietki, kliknięciem poza nim i klawiszem Escape, bez „✕”.
- row 9 — Kropka „●” należy do linii tego, co postać robi, i stoi przed nią wszędzie, gdzie ta linia stoi, także w karcie nagłówka ekranu Postać — w `positive` na mapie, w pętli zarobkowej i w przejściu ręcznym, w `text-secondary` w obozie.
- row 11 — Obrazek postaci stoi na karcie w Siedzibie w polu 56 px w skali 1,3125, a w karcie nagłówka ekranu Postać w polu 96 px w skali 2,25, ta sama część klatki arkusza stania — w skalach ułamkowych, jak na makietach, bo obrazek się nie rusza i nie drga.

## Working copies (word for word from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Your directory for working copies is `.runs/executor-13/`. Before you return, remove each copy by its full path as the method gives, keep what the report needs in `reports/`, and state in the report where each copy stood and that it was removed.

## Report

Write your full report to `.runs/task-cycles/siedziba-i-postac/reports/executor-13-report.md` (the report file is the input of the cycle's scripts: `task-cycle/remarks_check.py` reads it, the case the note on report names leaves open; if your tool refuses the write, return the report whole as your answer). Its first line is your status (`done`, `done with concerns`, `questions`, `returned` or `blocked`). It holds what `task-cycle/change/SKILL.md` section 6 gives: each check with its command and exit code, the failing test of each kind with its result on the slice's base (`slice.md`), the own-work check (WAY-164), each reach beyond this handoff (what, where, why), **Unread material** (what this handoff names that stayed unread or was read in part, or `none`), **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), **Other places that state what changed** (places outside your *Change* that still state what you altered: file, place, what), the commits, the walk and its evidence where the slice has one, and the working-copy line.

`cycle.md` and the other files of the record directory (other agents' handoffs, reports and findings) are not yours to read unless this handoff names them.

## Notes of the orchestrator from the reports of the earlier slices

- **The plaque and the picture exist** (slice 8: `src/browser/view/resurrection-plaque.tsx`, `src/browser/view/character-portrait.tsx`, `src/browser/character-portrait.css`; the words of the plaque in `src/browser/view/team-lines.ts`). Slice 10 renamed the picture's classes to `character-portrait-card` and `character-portrait-head` and added `box-sizing: border-box` to `.character-portrait` (its report `.runs/task-cycles/siedziba-i-postac/reports/executor-10-report.md`, sections "Changed after the return to the agent" and "Choices"): use `character-portrait-head` for the 96 px field of the header card. The card of a character on Siedziba (slice 10, `src/browser/view/team-cards.tsx`) is your example for the line with „●", the line of the stop and „Zatrzymaj" and for the focus after „Zatrzymaj" (the card there keeps the focus on the card's link).
- **The block over the screen** (slice 7): read "What the part is" of `.runs/task-cycles/siedziba-i-postac/reports/executor-7-report.md` (about lines 21-39). The plaque is the opener; the explanation closes with a second click on the plaque, a click outside and Escape; slice 10 closes it at a change of tab and at leaving by remounting the plaque under a new key: do the same here, or better if you find a cleaner way, and name it.
- **Readings of slice 1 in the styleguide** (do not change them): the header card stands on `panel` with its frame in `divider`; the report row of the card of a character, the card's padding and the 52 px / 17 px of „Wybierz mapę →" are as the rules say. The styleguide gives no size for „Zatrzymaj" in the header card: use the ordinary size of a button of the action of a section, as on the card on Siedziba, and name it in your report.
- Three D-446 quotations of `tests/view/character-parts.test.mjs` (lines 53, 74, 96, slice 8's cases) are in your *Change* through the bullet "Added at the foundation step".
- The cases of `tests/view/character-gear.test.mjs` that look for the sentences of D-287 and D-462 or the heading „Wyposażenie" are slice 19's; do not touch the tabs' content (slice 19 does).
- The ranges of the styleguide and of the tests in the section above were refreshed after slice 12 at the planner's split; where one still points at the wrong text, find the passage by its heading or its words.
