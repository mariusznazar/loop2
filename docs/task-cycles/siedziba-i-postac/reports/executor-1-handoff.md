# Handoff — executor of slice 1, task `siedziba-i-postac`

You are the executor of one slice of a planned change. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing in this handoff is the human's approval of a choice.

- **Worktree (your working directory for everything):** `the task's worktree`, branch `task/siedziba-i-postac`; the slice's base is `539b176e00c73df769aad9c751b4d705164150eb` (the branch's head now; the foundation step's commits are below it). `.the-way` is populated at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`. Run the-way's scripts from the worktree's root as `python -B .the-way/<path>`.
- **Method of your stage:** `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole. Your variant is "a slice, or the retry of a slice": read `.the-way/task-cycle/change/slice.md` as the row of that variant gives, and each other file the method names only when the step that names it comes. The class of your slice is `same`; you were asked to work on `sonnet`.
- **Stage and boundary:** slice 1 of the plan. You make this slice's *Goal*, in the files of its *Change*, and nothing of another slice; you do not run the product's full gate; you do not review. Where the plan and the code disagree, `slice.md` says what to do.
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

### Slice 1 — the styleguide: the rules of Siedziba and of the screen Postać

- **Goal:** In `guidelines/styleguide-browser-view.md` the four rules „The picture band of
  Siedziba”, „The section „Drużyna” of Siedziba”, „The section „Skrzynka” of Siedziba” and „The
  screen Postać” describe the new screens of task To do 1-11, through the method of
  `maintain-styleguide` named in *Read*, with the meanings of Foundation entries, rows 1-3, 6-9, 16-18,
  24 and 27, of the sentences Settlements to record, rows 2, 13, 14 and 15 bring, and of the choices
  this plan takes: Siedziba with the band, the title and its sentence, the row of the report, the tabs
  with their counters, the tab „Drużyna” (the plaque with „ⓘ” and its explanation, the cards of the
  characters in their grid, „+ nowa postać”), the tab „Skrzynka” (the bar, the grid of item tiles in
  both layouts, the details in a window beside the tile and in a sheet from the bottom), the link
  „Autorzy grafiki” and its window; the screen Postać with „← Siedziba”, the header card, the tabs
  „Wyposażenie” and „Umiejętności” and their content. The four rules keep their headings (Choices,
  „headings of the rules”). The rules write down these choices word for word where they describe the
  matter: the focus „The details closed by „✕”, by Escape or by a touch on the layer under the sheet
  give the focus to the tile whose details stood open, or to the tab „Skrzynka” where that tile is
  gone; closed by a click outside them in the computer layout they leave the focus where the click
  landed, and on the tile where that place takes no focus. The explanation of the plaque closed by a
  second click on the plaque or by Escape gives the focus to the plaque, and closed by a click outside
  it leaves the focus where the click landed, and on the plaque where that place takes no focus. The
  window „Autorzy grafiki” closed by „✕”, by Escape or by a touch on the layer gives the focus to the
  link „Autorzy grafiki”, and closed by a click outside it leaves it where the click landed, and on
  the link where that place takes no focus. After „Zatrzymaj” in the header card the focus stands on
  „Wybierz mapę →”, which takes its place; after „Zatrzymaj” on a card on Siedziba it stands on the
  link of that card; after „Zamknij” of the report it stands on the chosen tab.” (Choices, „focus”);
  the place of the window „The window of the details opens 8 px under its tile; where the room from
  the tile's lower edge to the lower edge of the browser's window does not hold it and the room above
  the tile does, it opens 8 px above the tile; in both cases it stands no further right than the area
  allows. The explanation of the plaque stands by the same rule at its plaque.” (Choices, „place of
  the window”); the shared parts „The block over the screen is a shared part of the view,
  `src/browser/view/over-screen.tsx` with its stylesheet `src/browser/over-screen.css`; the content
  of an item's details is a shared part, `src/browser/view/item-details.tsx` with
  `src/browser/item-details.css`; the picture of a character on its card and in the header card is a
  shared part, `src/browser/view/character-portrait.tsx` with `src/browser/character-portrait.css`;
  the plaque of the resurrection is a shared part, `src/browser/view/resurrection-plaque.tsx`.”
  (Choices, „shared parts”). The sentences of other rules that still name the old Siedziba and the old
  screen Postać are Slice 2's. No walk: no screen changes. The foundation check reports broken
  quotations in test files until Slices 3-5 and the code slices re-point them; none of its reports
  may be about a file of `guidelines/`.
- **Added at the foundation step:** The foundation step found places of the four rules that state the old shape (lines at this slice's base; find them again by their words): „+ postać”, now „+ nowa postać” (D-44), at lines 2591, 2592, 2625 and 2632 of the rule of the section „Drużyna”, and the line of the resurrection under „Drużyna” (D-217, now the plaque) in the „Good” of that rule, lines 2581 and 2582.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `.the-way/product-guidelines/styleguide/SKILL.md` ·
  `.the-way/product-guidelines/styleguide/orchestrated_mode.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.runs/task-cycles/siedziba-i-postac/task.md:27-73` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:78-96` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:245-251` Questions carried to cycle ·
  `.runs/task-cycles/siedziba-i-postac/task.md:380-400` Settlements to record ·
  Foundation entries, rows 1-3, 6-9, 16-18, 24 and 27 ·
  `guidelines/styleguide-browser-view.md:1-52` Roles ·
  `guidelines/styleguide-browser-view.md:100-161` No value in place of a design token ·
  `guidelines/styleguide-browser-view.md:922-1056` Main button, secondary action and tab ·
  `guidelines/styleguide-browser-view.md:1109-1126` Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1222-1268` Section headings, group headings and cards ·
  `guidelines/styleguide-browser-view.md:1550-1756` The screen Postać ·
  `guidelines/styleguide-browser-view.md:2536-2548` The body row of a map run, the motion of the row ·
  `guidelines/styleguide-browser-view.md:2558-2680` The picture band of Siedziba; The section „Drużyna” of Siedziba; The section „Skrzynka” of Siedziba
- **Model:** same — it rewrites four rules of one document whose sentences must agree with each other, with the new entries and with the choices the later slices carry out
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` (no report about a file of
  `guidelines/`) · `python -B .the-way/instruction-files/check_instructions.py` · in Git Bash from the
  root, `git ls-files -z -- guidelines | xargs -0 rg -U -n 'Skrzynka\s+22/60'` and
  `git ls-files -z -- guidelines | xargs -0 rg -U -n 'Wskrzeszenie\s+drużyny:\s+użycia'` (no match,
  read from the printed matches)
- **Depends on:** Foundation entries, rows 1-3, 6-9, 16-18, 24 and 27

Rows of the task's *Settlements to record* that the section above names:
- row 1 — `highlight` stoi też jako stałe tło rzeczy wyodrębnionej na swojej karcie — kafla skrzynki, kafelka miejsca wyposażenia, plakietki wskrzeszeń, bloku wyboru miejsca, pola obrazka w karcie nagłówka, kwadratu ikony w szczegółach przedmiotu, a także kafelka postaci w karcie „Wyślij na wyprawę”, plakietki przedmiotu i zegara na ekranie wyprawy; kontrolka na tym tle ma ramkę w `control-border` i pod kursorem nie zmienia tła ani ramki, a rzecz, której się nie klika, ma ramkę w `divider` albo żadnej.
- row 2 — Okienko i arkusz szczegółów przedmiotu, objaśnienie plakietki wskrzeszeń i okno „Autorzy grafiki” nie rzucają cienia, a pod arkuszem na telefonie ekran nie jest przyciemniony; blok nad ekranem nieprzyciemnionym przez samouczek odcina się bursztynową ramką — świadomy wyjątek od zasady, że od makiet odchodzi się tylko tam, gdzie wymusza to próg kontrastu, ten sam co przy menu „Konto”.
- row 3 — Okno „Autorzy grafiki” stoi w układzie komputera na środku ekranu, z listą przewijaną w nim, gdy jest dłuższa niż okno, a w układzie telefonu jako arkusz od dołu, jak szczegóły przedmiotu; zamyka się „✕”, kliknięciem poza nim i klawiszem Escape.
- row 4 — Objaśnienie plakietki wskrzeszeń zamyka się drugim kliknięciem albo dotknięciem plakietki, kliknięciem poza nim i klawiszem Escape, bez „✕”.
- row 7 — Nagłówkiem sekcji, która stoi w zakładce, jest nazwa zakładki: w zakładce nie stoi nagłówek sekcji, a zdanie, które D-287 kładzie „under the heading „Wyposażenie””, stoi na górze zakładki „Wyposażenie”, tuż pod jej nazwą.
- row 9 — Kropka „●” należy do linii tego, co postać robi, i stoi przed nią wszędzie, gdzie ta linia stoi, także w karcie nagłówka ekranu Postać — w `positive` na mapie, w pętli zarobkowej i w przejściu ręcznym, w `text-secondary` w obozie.
- row 11 — Obrazek postaci stoi na karcie w Siedzibie w polu 56 px w skali 1,3125, a w karcie nagłówka ekranu Postać w polu 96 px w skali 2,25, ta sama część klatki arkusza stania — w skalach ułamkowych, jak na makietach, bo obrazek się nie rusza i nie drga.
- row 12 — „w skrzynce: {n}” w szczegółach przedmiotu podaje liczbę sztuk tego przedmiotu w skrzynce, także w szczegółach egzemplarza — przy dwóch tłukach „w skrzynce: 2”.
- row 13 — Pasek wprawy drzewa na ekranie Postać ma 6 px, trzykrotność `--bar-width`, dwa razy tyle co pasek wymagania w nagłówku ekranu wyprawy (3 px), tak jak pasek nad głową maga (6 px).
- row 14 — W układzie telefonu siatka skrzynki ma tyle kolumn, ile się mieści, każdą co najmniej 56 px szeroką i równo rozciągniętą do szerokości rzędu, a kafel jest kwadratem — przy 360 px pięć kafli po około 58 px, jak makieta, w szerszym oknie układu telefonu więcej kafli w rzędzie; od pięciu kolumn makiety odchodzi się tam, bo wymaga tego zatwierdzone „square tiles”.
- row 15 — Kliknięcie poza okienkiem szczegółów przedmiotu i poza oknem „Autorzy grafiki” w układzie komputera, a poza objaśnieniem plakietki wskrzeszeń w obu układach, zamyka blok i działa tam, gdzie trafiło; drugie kliknięcie otwartego kafla zostawia jego szczegóły otwarte. W układzie telefonu pod arkuszem szczegółów przedmiotu i arkuszem „Autorzy grafiki” leży warstwa bez wyglądu na cały widoczny ekran, która bierze każde dotknięcie poza arkuszem i tylko go zamyka — także drugie dotknięcie otwartego kafla — jak na makiecie, inaczej niż przy menu „Konto” (D-285).

## Working copies (word for word from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Your directory for working copies is `.runs/executor-1/`. Before you return, remove each copy by its full path as the method gives, keep what the report needs in `reports/`, and state in the report where each copy stood and that it was removed.

## Report

Write your full report to `.runs/task-cycles/siedziba-i-postac/reports/executor-1-report.md` (the report file is the input of the cycle's scripts: `task-cycle/remarks_check.py` reads it, the case the note on report names leaves open; if your tool refuses the write, return the report whole as your answer). Its first line is your status (`done`, `done with concerns`, `questions`, `returned` or `blocked`). It holds what `task-cycle/change/SKILL.md` section 6 gives: each check with its command and exit code, the failing test of each kind with its result on the slice's base (`slice.md`), the own-work check (WAY-164), each reach beyond this handoff (what, where, why), **Unread material** (what this handoff names that stayed unread or was read in part, or `none`), **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), **Other places that state what changed** (places outside your *Change* that still state what you altered: file, place, what), the commits, the walk and its evidence where the slice has one, and the working-copy line.

`cycle.md` and the other files of the record directory (other agents' handoffs, reports and findings) are not yours to read unless this handoff names them.
