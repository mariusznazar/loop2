# Handoff — executor of slice 2, task `siedziba-i-postac`

You are the executor of one slice of a planned change. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing in this handoff is the human's approval of a choice.

- **Worktree (your working directory for everything):** `the task's worktree`, branch `task/siedziba-i-postac`; the slice's base is `4d2ee555b2953a839af7c8c6efea2c1f89f489cd` (the branch's head now; the foundation step's commits are below it). `.the-way` is populated at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`. Run the-way's scripts from the worktree's root as `python -B .the-way/<path>`.
- **Method of your stage:** `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole. Your variant is "a slice, or the retry of a slice": read `.the-way/task-cycle/change/slice.md` as the row of that variant gives, and each other file the method names only when the step that names it comes. The class of your slice is `same`; you were asked to work on `sonnet`.
- **Stage and boundary:** slice 2 of the plan. You make this slice's *Goal*, in the files of its *Change*, and nothing of another slice; you do not run the product's full gate; you do not review. Where the plan and the code disagree, `slice.md` says what to do.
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
- **Task 1 is merged** (the base holds the common look: palette, text sizes, button levels, tabs, collapser, section cards). Read the current styleguide and code, not the quotations of the task at a2d43a64.
- **Rules of the cycle for you:** the product's full gate (`npm test` with no file) is held back by the start argument of the cycle: **no agent runs it**; you run the focused checks the section's *Checks* names, and `npm ci` first where `node_modules` is absent in the worktree. A new or changed test comes first and fails for the right reason before the code. Commit with explicit paths (`git add <path> <path>`, never `git add -A`, `git add .` or `git commit -a`), a message in English in the style of the log (`feat: :sparkles: ...`, `fix: :bug: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`, `style: :art: ...`), one or more commits, nothing under `.runs/` committed, and a clean tree when you return. Read `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md` and `src/browser/AGENTS.md` where the section's *Read* names them, whole. Code in English; what the code writes into the product (texts for the player) stays Polish as the task gives it.
- **"Added at the foundation step"** in the section is part of your *Goal*: places that state the old shape and quotations of changed entries in your files.
- **Walk:** none; nothing a user sees changes in this slice.

## The plan's section for this slice (copied word for word from `.runs/task-cycles/siedziba-i-postac/plan.md`)

### Slice 2 — the styleguide: the sentences of other rules that name the old Siedziba and Postać

- **Goal:** In `guidelines/styleguide-browser-view.md` the sentences of the rules outside the four
  Slice 1 rewrote, which today describe Siedziba and the screen Postać in their old shape, speak of
  the new ones, through the method of `maintain-styleguide` named in *Read*, as task To do 13 lists
  them (the passages quoted at a2d43a64; where task 1 already rewrote a sentence, the point concerns
  what of it remains about the old screens): the table „Roles”, rows of `positive` (the frame of the
  card of a character and the dot before the line of what it does, also in the header card, Foundation
  entries, row 17) and of `highlight` (the standing background of a thing set apart on its card,
  Foundation entries, row 18); „Contrast of every pair” (the green frame of a card with no background
  of its own); „No value in place of a design token” (the picture of a character on its card and in
  the header card, whose frame and field stand in the view's TypeScript, `character-portrait.tsx`, Choices,
  „picture of a character”); „States of shared controls” (the dashed „+ nowa postać” after the cards
  of the tab „Drużyna”; the tile of a slot on a standing `highlight` with no change under the pointer;
  the states of the two new kinds, the item tile, kind `item-tile`, „kafel przedmiotu”, and the
  explanation button, kind `explain`, „przycisk objaśnienia”, Choices, „names of the two kinds”);
  „Main button, secondary action and tab” (the main buttons „Wybierz mapę →” of the header card and of
  the card of a character at the camp, „Podejrzyj wyprawę” a plain button, „+ nowa postać” and its
  „Anuluj”, the tabs of Siedziba and Postać in the list of the game's tabs, the sentence that the
  larger main button stands so „póki tej karty nie ma” gone); „A stylesheet of its own for each screen
  and each shared part” (the rules of the credits in the folded section and in the window, which stay
  in `src/browser/credits.css`); „A name typed by the player breaks in its row” (the card of a
  character and the name as the heading of the header card); „Focus does not fall to the page” (the
  focus after „Zatrzymaj” on the link of the card); „Menu bar, the menu „Konto” and the list of
  programs” (the part D-330 gives, Foundation entries, row 26); „Two layouts and one threshold between
  them” (the tab „Wyposażenie”, whose two columns stand one under the other in the phone layout, the
  figure and the tiles first); the comparisons in „The screen Wiedza” and „The body row of a map run”
  said in their own words, their look unchanged; the bar of the practice of a tree 6 px,
  `calc(var(--bar-width) * 3)`, twice the bar of the header, as Settlements to record, row 13 gives;
  the blocks over the screen without a shadow and without dimming (Settlements to record, row 2). The sentences the task names as
  staying („jak „Siedziba” na swoim ekranie”, the sentence of „The screen Mapy” on „Kto idzie”) stay.
  Rules cite decisions by the identifiers the foundation step gave. No walk: no screen changes.
- **Added at the foundation step:** The foundation step found places outside the four rules that state the old shape (lines at this slice's base; find them again by their words): „+ postać”, now „+ nowa postać” (D-44), at lines 387, 949, 971 and 977, and the row `positive` of the table „Roles”, line 32 (the dot and the frame of the card, Foundation entries, row 17).
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `.the-way/product-guidelines/styleguide/SKILL.md` ·
  `.the-way/product-guidelines/styleguide/orchestrated_mode.md` ·
  `.runs/task-cycles/siedziba-i-postac/task.md:77-96` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:380-400` Settlements to record ·
  Foundation entries, rows 17-22, 26 and 30 ·
  `guidelines/styleguide-browser-view.md:1-269` Roles to Contrast of every pair ·
  `guidelines/styleguide-browser-view.md:270-606` States of shared controls; A stylesheet of its own ·
  `guidelines/styleguide-browser-view.md:734-808` Two layouts and one threshold between them ·
  `guidelines/styleguide-browser-view.md:922-1126` Main button to Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1139-1221` Menu bar, the menu „Konto” and the list of programs ·
  `guidelines/styleguide-browser-view.md:1469-1549` The screen Wiedza ·
  `guidelines/styleguide-browser-view.md:2364-2440` The body row of a map run, its bars
- **Model:** same — it reconciles sentences across many rules of one document with the rules Slice 1 wrote
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` (no report about a file of
  `guidelines/`) · `python -B .the-way/instruction-files/check_instructions.py` · in Git Bash from the
  root, `git ls-files -z -- guidelines | xargs -0 rg -U -n 'jak\s+„rozwiązana”\s+na\s+liście'` and
  `git ls-files -z -- guidelines | xargs -0 rg -U -n 'odnośnika\s+nie\s+ma\.'` (no match, read from
  the printed matches)
- **Depends on:** Slice 1 · Foundation entries, rows 17-22, 26 and 30

Rows of the task's *Settlements to record* that the section above names:
- row 1 — `highlight` stoi też jako stałe tło rzeczy wyodrębnionej na swojej karcie — kafla skrzynki, kafelka miejsca wyposażenia, plakietki wskrzeszeń, bloku wyboru miejsca, pola obrazka w karcie nagłówka, kwadratu ikony w szczegółach przedmiotu, a także kafelka postaci w karcie „Wyślij na wyprawę”, plakietki przedmiotu i zegara na ekranie wyprawy; kontrolka na tym tle ma ramkę w `control-border` i pod kursorem nie zmienia tła ani ramki, a rzecz, której się nie klika, ma ramkę w `divider` albo żadnej.
- row 2 — Okienko i arkusz szczegółów przedmiotu, objaśnienie plakietki wskrzeszeń i okno „Autorzy grafiki” nie rzucają cienia, a pod arkuszem na telefonie ekran nie jest przyciemniony; blok nad ekranem nieprzyciemnionym przez samouczek odcina się bursztynową ramką — świadomy wyjątek od zasady, że od makiet odchodzi się tylko tam, gdzie wymusza to próg kontrastu, ten sam co przy menu „Konto”.
- row 5 — Ekrany budują kafel skrzynki ze wspólnej kontrolki, nowego rodzaju przycisku „kafel przedmiotu”: kwadratu z ikoną przedmiotu, liczbą w rogu i ramką w `accent`, dopóki stoją jego szczegóły.
- row 6 — Ekrany budują plakietkę „♥ Wskrzeszenia” ze wspólnej kontrolki, nowego rodzaju przycisku: pigułki z tekstem, która otwiera objaśnienie, nazwanego innym słowem niż „plakietka przedmiotu”, plakietki „teraz” / „potem” i plakietka odkrycia.
- row 9 — Kropka „●” należy do linii tego, co postać robi, i stoi przed nią wszędzie, gdzie ta linia stoi, także w karcie nagłówka ekranu Postać — w `positive` na mapie, w pętli zarobkowej i w przejściu ręcznym, w `text-secondary` w obozie.
- row 10 — Po tekście plakietki „♥ Wskrzeszenia {u} z {c}” stoi znak „ⓘ”, który mówi, że plakietkę da się kliknąć, i który czytnik ekranu pomija; znak to dopisek obok tekstu plakietki, nie jego część.
- row 13 — Pasek wprawy drzewa na ekranie Postać ma 6 px, trzykrotność `--bar-width`, dwa razy tyle co pasek wymagania w nagłówku ekranu wyprawy (3 px), tak jak pasek nad głową maga (6 px).

## Working copies (word for word from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Your directory for working copies is `.runs/executor-2/`. Before you return, remove each copy by its full path as the method gives, keep what the report needs in `reports/`, and state in the report where each copy stood and that it was removed.

## Report

Write your full report to `.runs/task-cycles/siedziba-i-postac/reports/executor-2-report.md` (the report file is the input of the cycle's scripts: `task-cycle/remarks_check.py` reads it, the case the note on report names leaves open; if your tool refuses the write, return the report whole as your answer). Its first line is your status (`done`, `done with concerns`, `questions`, `returned` or `blocked`). It holds what `task-cycle/change/SKILL.md` section 6 gives: each check with its command and exit code, the failing test of each kind with its result on the slice's base (`slice.md`), the own-work check (WAY-164), each reach beyond this handoff (what, where, why), **Unread material** (what this handoff names that stayed unread or was read in part, or `none`), **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), **Other places that state what changed** (places outside your *Change* that still state what you altered: file, place, what), the commits, the walk and its evidence where the slice has one, and the working-copy line.

`cycle.md` and the other files of the record directory (other agents' handoffs, reports and findings) are not yours to read unless this handoff names them.

## Notes of the orchestrator from the report of slice 1 (commit 4d2ee555, which rewrote the four rules)

- The four rules are now written (in Polish, the file's language) in `guidelines/styleguide-browser-view.md`; find them again by their headings: line numbers of the *Read* ranges for lines after the rule „The screen Postać” have moved.
- **The link „Autorzy grafiki” is a secondary action** by D-275 (the task, To do 6), while the rule „Main button, secondary action and tab” defines the secondary action more narrowly (an action that opens or leaves the state of a form, under that form). Where you rewrite that rule, read D-275 whole and make the rule say what D-275 gives, so that the link fits it; name the change in your report.
- Slice 1 read the task where it is silent in three places and wrote its reading into the rules: the header card of the screen Postać stands on `panel` with its frame in `divider`; the link „Autorzy grafiki” stands outside the card of the tab; the card of a character takes the padding of the card of a section, with no number. Do not change these three; name any sentence of yours that depends on them.
