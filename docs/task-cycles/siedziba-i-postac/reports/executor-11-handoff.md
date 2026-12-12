# Handoff — executor of slice 11, task `siedziba-i-postac`

You are the executor of one slice of a planned change. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing in this handoff is the human's approval of a choice.

- **Worktree (your working directory for everything):** `the task's worktree`, branch `task/siedziba-i-postac`; the slice's base is `914f2635d355f2ca8d9b8fb98d157ca919df122a` (the branch's head now; the foundation step's commits are below it). `.the-way` is populated at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`. Run the-way's scripts from the worktree's root as `python -B .the-way/<path>`.
- **Method of your stage:** `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole. Your variant is "a slice, or the retry of a slice": read `.the-way/task-cycle/change/slice.md` as the row of that variant gives, and each other file the method names only when the step that names it comes. The class of your slice is `cheaper`; you were asked to work on `haiku`.
- **Stage and boundary:** slice 11 of the plan. You make this slice's *Goal*, in the files of its *Change*, and nothing of another slice; you do not run the product's full gate; you do not review. Where the plan and the code disagree, `slice.md` says what to do.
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

### Slice 11 — the words of the chest's tiles and the content of an item's details

- **Goal:** Pure functions give what the tab „Skrzynka” shows, and a shared part draws an item's
  details (Choices, „shared parts”; Foundation entries, rows 2, 5, 15, 28). In a new pure module
  `src/browser/view/chest-lines.ts`: the tiles of the chest — one for each counted item the chest
  holds, with its count, in the order of the game's data, and one for each piece of a kind kept piece
  by piece, in the order the pieces came into the chest — each with the icon of its item, the name the
  browser's hint gives (`title`; of a piece its words with numbers), the name a reader of the screen
  reads („{nazwa}: {n}” for a counted item, in the words `chestLines` of `team-lines.ts` gives today;
  of a piece its words); the share of how full the chest is, the pieces of all items over the chest's
  cap; and the facts of an item's details as pairs name–value, each line the screen Wiedza writes
  (`itemOrigins` and `itemBaseValues` of `src/browser/view/knowledge-facts.ts`) split at its first
  colon — „Skąd” and the rest at each origin, „Bazowo, bez wprawy i umiejętności” (`BASE_VALUES_LEAD`)
  and the parts joined by „ · ” at the base values — so that no word of Wiedza is lost, and no pair for
  an item with neither. In `src/browser/view/gear-lines.ts` the numbers of a piece in the words of its
  kind stand apart from its name, so that the details write „16/22 ciosów, 14 obrażeń” and every
  other place still writes „Tłuk — 16/22 ciosów, 14 obrażeń” from one place in the code. The shared
  part `src/browser/view/item-details.tsx` with `src/browser/item-details.css` and its `<link>` in
  `src/browser/index.html` draws the content of the details: the icon 40 × 40 px in a square on
  `highlight` framed in `divider`, radius 6 px, padding 5 px; beside it the name in `text-strong` at
  the size of a name and under it „w skrzynce: {n}” in `text-secondary` at the small size, {n} the
  pieces of that item in the chest, in the details of a piece too (Settlements to record, row 12);
  under them the description from the data, of a piece its numbers in one line in `text` with no name
  of a field, and the pairs, the name in `text-label` and the value in `text` (`siedziba.html`, lines
  133-139 and 315-317). Each new length enters `src/browser/tokens.css` with its source. The cases in
  `tests/view/chest-lines.test.mjs`, `tests/view/gear-lines.test.mjs` and
  `tests/view/item-details.test.mjs` are written first. Nothing a user sees changes: the walk of the
  details is left to Slice 12 (task To do 4 and 5).
- **Added at the foundation step:** The line `decision: D-467` of `tests/view/gear-lines.test.mjs` (line 200) quotes the wording of D-467 the foundation step wrote (Foundation entries, row 28), and the comment of `gear-lines.ts` (line 5) that says „the chest list of Siedziba” says the tiles of the chest.
- **Change:** `src/browser/view/chest-lines.ts` · `src/browser/view/gear-lines.ts` ·
  `src/browser/view/item-details.tsx` · `src/browser/item-details.css` · `src/browser/index.html` ·
  `src/browser/tokens.css` · `tests/view/chest-lines.test.mjs` · `tests/view/gear-lines.test.mjs` ·
  `tests/view/item-details.test.mjs`
- **Read:** `.runs/task-cycles/siedziba-i-postac/task.md:47-51` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:57-57` To do ·
  Foundation entries, rows 2, 5, 15, 18 and 28 ·
  `foundations/decisions.md:4863-4922` D-416 · `foundations/decisions.md:8836-8852` D-487 ·
  `foundations/decisions.md:14477-14497` D-471 · `foundations/decisions.md:9598-9620` D-50 ·
  `foundations/invariants.md:236-246` content-identifiers ·
  `foundations/invariants.md:478-516` browser-view-token-values; browser-view-focus-outline; design-token-contrast; design-token-sources ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:100-167` No value in place of a design token ·
  `guidelines/styleguide-browser-view.md:625-749` A stylesheet of its own; Every value with its source ·
  `guidelines/styleguide-browser-view.md:2810-2936` The section „Skrzynka” of Siedziba ·
  `src/browser/view/team-lines.ts` · `src/browser/view/knowledge-facts.ts` · mockup S:133-139 the content of the details · mockup S:315-317 the markup of the details ·
  `tests/view/gear-lines.test.mjs:190-210` the case that quotes D-467
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/chest-lines.test.mjs` · `npm test -- tests/view/gear-lines.test.mjs` ·
  `npm test -- tests/view/item-details.test.mjs` · `npm test -- tests/view/hand-piece-words.test.mjs` ·
  `npm test -- tests/view/wearable-words.test.mjs` · `npm test -- tests/view/knowledge-facts.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js`
  on the changed files
- **Depends on:** Slice 10 · Foundation entries, rows 2, 5, 15, 18 and 28

Rows of the task's *Settlements to record* that the section above names:
- row 1 — `highlight` stoi też jako stałe tło rzeczy wyodrębnionej na swojej karcie — kafla skrzynki, kafelka miejsca wyposażenia, plakietki wskrzeszeń, bloku wyboru miejsca, pola obrazka w karcie nagłówka, kwadratu ikony w szczegółach przedmiotu, a także kafelka postaci w karcie „Wyślij na wyprawę”, plakietki przedmiotu i zegara na ekranie wyprawy; kontrolka na tym tle ma ramkę w `control-border` i pod kursorem nie zmienia tła ani ramki, a rzecz, której się nie klika, ma ramkę w `divider` albo żadnej.
- row 12 — „w skrzynce: {n}” w szczegółach przedmiotu podaje liczbę sztuk tego przedmiotu w skrzynce, także w szczegółach egzemplarza — przy dwóch tłukach „w skrzynce: 2”.

## Working copies (word for word from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Your directory for working copies is `.runs/executor-11/`. Before you return, remove each copy by its full path as the method gives, keep what the report needs in `reports/`, and state in the report where each copy stood and that it was removed.

## Report

Write your full report to `.runs/task-cycles/siedziba-i-postac/reports/executor-11-report.md` (the report file is the input of the cycle's scripts: `task-cycle/remarks_check.py` reads it, the case the note on report names leaves open; if your tool refuses the write, return the report whole as your answer). Its first line is your status (`done`, `done with concerns`, `questions`, `returned` or `blocked`). It holds what `task-cycle/change/SKILL.md` section 6 gives: each check with its command and exit code, the failing test of each kind with its result on the slice's base (`slice.md`), the own-work check (WAY-164), each reach beyond this handoff (what, where, why), **Unread material** (what this handoff names that stayed unread or was read in part, or `none`), **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), **Other places that state what changed** (places outside your *Change* that still state what you altered: file, place, what), the commits, the walk and its evidence where the slice has one, and the working-copy line.

`cycle.md` and the other files of the record directory (other agents' handoffs, reports and findings) are not yours to read unless this handoff names them.

## Notes of the orchestrator from the reports of the earlier slices

- The ranges of the styleguide and of the tests in the section above were refreshed after slices 1-10; where one still points at the wrong text, find the passage by its heading or its words.
- Slice 9 repaired nine cases of `tests/view/chest-pieces.test.mjs` for the removal of the old chest heading; slice 12, not you, builds the grid and moves `chestLines`.
- `src/browser/view/item-details.tsx` is a shared part the screen Wiedza of a later task will take; keep it free of anything that belongs to Siedziba alone (it draws the content of the details, not the window around them).
