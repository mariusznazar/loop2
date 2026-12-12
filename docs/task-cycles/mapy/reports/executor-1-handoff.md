# Handoff — slice 1 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `d5615f71`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-1/`. Report path: `.runs/task-cycles/mapy/reports/executor-1-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-1-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `d5615f71`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
- Tests that fail on the base and that no *Goal* names are not yours; you measure each failing test on the slice's base as `slice.md` gives; the handoff lists none.
- The outside sources: mockup M is `the file mapy.html in the author's private notes`, the notes of the agreed look `ustalenia_makiet_interfejsu_loop2.md` beside it, the sample pictures `a folder of the author's private notes`. Where your *Read* gives a range of mockup M, read exactly that range; where your slice changes a look, measure the game against the mockup's values and say what you measured.

## Limits on running checks

The product's full gate (`npm test` with no file argument, the CI run, `task-cycle/gate_times.py`) is held back until the day advisor's start signal; no agent of this cycle runs it, and your *Checks* name none. Focused checks, the invariant tests your *Checks* name and the walk through the running game are not held back.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## The foundation as it stands now (after the foundation step; ranges in the worktree at `d5615f71`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-325: `foundations/decisions.md:11500-11519`
- D-327: `foundations/decisions.md:11539-11557`
- D-329: `foundations/decisions.md:11578-11602`
- D-331: `foundations/decisions.md:11622-11638`
- D-149: `foundations/decisions.md:6214-6228`
- D-133: `foundations/decisions.md:6103-6142`
- D-134: `foundations/decisions.md:6143-6157`
- D-217: `foundations/decisions.md:6793-6823`
- D-39: `foundations/decisions.md:5126-5154`
- D-287: `foundations/decisions.md:11937-12018`
- D-243: `foundations/decisions.md:10082-10145`
- D-282: `foundations/decisions.md:4671-4710`
- D-504: `foundations/decisions.md:11805-11819`
- D-505: `foundations/decisions.md:11820-11834`

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 1 — the styleguide: the rule „The screen Mapy”

- **Goal:** In `guidelines/styleguide-browser-view.md` the rule „The screen Mapy” describes the new
  screen of task To do 1-15, through the method of `maintain-styleguide` named in *Read*, in place of
  today's catalog, its views „Dokąd”, „Co daje” and „Postęp”, the card of a map with „Kto idzie” and
  the bar „Wejdź — wybierz postać”: the title, the search and the tabs with their counters; the
  strips of the regions with their heading, counter and bar, their picture, path and circles, the
  padlocks, the circle the search does not find, the sideways scroll and where a strip opens and
  stands (task To do 5); „Co daje” and „Postęp” as lists; the page of a map with its picture, „Cel”,
  „Teren”, „Co tu jest” and „Odbiera”; the card „Wyślij na wyprawę” in each state of its characters,
  held in the window; the bar pinned at the bottom of the phone; the place of hint 1. It carries the
  meanings of Foundation entries, rows 1-7, 16, 17, 19, 20, 23 and 35-41, the rule of Settlements to
  record, row 3 and the rule of Settlements to record, row 13, and writes down word for word, where it
  describes the matter, these choices of the plan: „The strip is 200 px high in the computer layout
  and 180 px in the phone layout, the top of the page of a map 180 px and 120 px; the picture of the
  region stands at twice its pixels in both layouts, 1344 × 200 px, centred in height, the part
  outside the area cut off. The circles stand 140 px apart in the computer layout and 96 px in the
  phone layout, the first and the last 80 px and 56 px from the ends of the path, the centre of each
  at 36 % of the strip's height and of the next at 62 %, in turn; these positions are geometry of the
  drawing, computed in the view's TypeScript.” (Choices, „strip geometry”); „The circle the search
  does not find draws its frame and its icon in its colour of D-331 mixed with `panel` at the share
  the token file gives, 80 %, and its label at the same share.” (Choices, „dimmed circle”); „Under the
  name of a tab of Mapy stands a counter as the mockup draws it: „{n} czeka” in `accent` under
  „Krainy” while a map waits, nothing at none; „lista po zasobach” in `text-label` under „Co daje”;
  „{m} z {n}” in `text-label` under „Postęp”, the solved maps over all the maps of the data.”
  (Choices, „tab counters”); „The heading of a region reads „{m} z {n} rozwiązanych” in the computer
  layout and „{m} z {n}” in the phone layout.” (Choices, „region counter”); „The arrows at the
  heading of a region are plain shared buttons in the variant `square` with the sign „‹” or „›”,
  named „W lewo” and „W prawo”, inactive at the end their strip stands at, and none stands in the
  phone layout, where the strip scrolls by a drag.” (Choices, „arrows”); „The circle of a map that
  waits shows the icon of the first creature that attacks on it in the order of the map's data.”
  (Choices, „icon of a circle”); „The padlock is the icon `padlock` from game-icons.net, drawn by its
  mask in `text-label`.” (Choices, „padlock”); „The catalog keeps one vertical place while the screen
  Mapy stands, whatever tab stands: „← Mapy” brings it back, and entering the screen from another
  opens it at the top.” (Choices, „vertical place of the lists”); „A row of „Co daje” holds under the
  name first the line of the facts of the map, with its short demand, and under it the numbers of the
  resource of its group.” (Choices, „lines of „Co daje””); „After „Puść w pętlę”, or „Puść mimo to”,
  starts the earning loop, the focus stands on the tile of the character the pick passed to, and,
  where no character takes a pick, on the heading „Wyślij na wyprawę” of the card, which takes the
  focus then and stands in no order of the keyboard otherwise.” (Choices, „focus after the loop”);
  „The tile of a character is the shared pick cell in the look of a tile: the picture of the
  character, its name and under it its line, and the round mark of the pick at its right.” (Choices,
  „tile of a character”); „The picture on the tile is the still first frame of the idle sheet, in a
  field of 40 px, the sheet drawn at 240 × 60 px and shifted by −10 px and −20 px, as the mockup
  draws it.” (Choices, „picture on the tile”). The other rules' sentences that name the old screen
  are Slice 2's. The rule cites decisions by the identifiers the foundation step gave. No walk: no
  screen changes. The foundation check reports broken quotations in test files until the slices
  that own them re-point them; none of its reports may be about a file of `guidelines/`.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `.the-way/product-guidelines/styleguide/SKILL.md` ·
  `.the-way/product-guidelines/styleguide/orchestrated_mode.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.runs/task-cycles/mapy/task.md:27-84` To do ·
  `.runs/task-cycles/mapy/task.md:86-89` Acceptance criteria ·
  `.runs/task-cycles/mapy/task.md:243-252` Questions carried to cycle ·
  `.runs/task-cycles/mapy/task.md:606-629` Settlements to record ·
  Foundation entries, rows 1-7, 16, 17, 19, 20, 23 and 35-41 ·
  `guidelines/styleguide-browser-view.md:12-52` Roles ·
  `guidelines/styleguide-browser-view.md:100-168` No value in place of a design token ·
  `guidelines/styleguide-browser-view.md:991-1142` Main button, secondary action and tab ·
  `guidelines/styleguide-browser-view.md:1174-1212` A name typed by the player breaks in its row; Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1309-1558` Section headings, group headings and cards; The screen Mapy ·
  mockup M:9-130 the values, the controls, the page and the card · mockup M:181-209 the strips ·
  mockup M:221-333 the markup and the drawing of the strips and the page
- **Model:** same — it rewrites the longest rule of one document so that its sentences agree with the new entries and with the choices the later slices carry out
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` (no report about a file of
  `guidelines/`) · `python -B .the-way/instruction-files/check_instructions.py` · in Git Bash from the
  root, `git ls-files -z -- guidelines | xargs -0 rg -U -n 'Wejdź\s+—\s+wybierz\s+postać'` and
  `git ls-files -z -- guidelines | xargs -0 rg -U -n 'Wybierz\s+mapę\s+z\s+listy'` (no match in the
  rule „The screen Mapy”, read from the printed matches)
- **Depends on:** Foundation entries, rows 1-7, 16, 17, 19, 20, 23 and 35-41

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Pas krainy stoi tam, gdzie gracz go zostawił, dopóki stoi ekran Mapy, a do pierwszej czekającej mapy przewija się przy wejściu na ekran Mapy z innego ekranu; pas krainy bez czekającej mapy otwiera się przy ostatniej rozwiązanej mapie krainy, a gdy żadna nie jest rozwiązana, na początku. [entry: D-331]
- row 3 — Obraz krainy stoi na pasie i na górze strony mapy w dwukrotnym powiększeniu pikseli, w obu układach, nigdy przeskalowany ułamkowo, pod ciemną warstwą, a pas dłuższy od obrazu powtarza obraz w bok. [entry: styleguide text (Slice 1)]
- row 4 — Gdy postać wybrana w karcie „Wyślij na wyprawę” przestaje dawać się wybrać, jak po „Puść w pętlę”, wybór przechodzi na pierwszą postać w kolejności D-54, którą da się wybrać, jak przy otwarciu karty, a karta pokazuje jej program i jej linie. [entry: D-329]
- row 5 — Gdy żadnej postaci nie da się wybrać, bo każda jest w pętli zarobkowej albo w ręcznym przejściu, albo gdy drużyna jest pusta, karta stoi bez wyboru: kafelki stoją przygaszone, każdy z tym, gdzie jest postać, lista „Program” i linie postaci („Wejdzie: …”, linia wprawy, „Oceń na 12 ziarnach”, „Puść w pętlę”) nie stoją, a główny przycisk stoi na swoim miejscu nieaktywny jako „Wejdź →” bez imienia; pusta drużyna ma w karcie swoje zdanie; pasek przypięty do dołu ekranu telefonu stoi wtedy z nieaktywnym „Wejdź →”, bez imienia i bez programu. [entry: D-329]
- row 6 — „{imię}” w „Wejdź jako {imię} →” to imię postaci wybranej w karcie; gdy w karcie nie ma wybranej postaci, a ręczne przejście czeka albo się skończyło, zdanie „Przejście na mapie {mapa} jest niezakończone. Wróć do niego i je zakończ, żeby wysłać postać.” stoi pod nieaktywnym „Wejdź →” karty. [entry: D-287]
- row 7 — W układzie komputera karta „Wyślij na wyprawę” jest przytrzymana w oknie zawsze, bez względu na wysokość lewej kolumny, i nigdy nie jest wyższa od okna: jej górna część — kafelki, „Program”, „Wejdzie: …”, „Wejdź jako {imię} →”, linia wprawy, „Oceń na 12 ziarnach” i „Puść w pętlę” — stoi w oknie w całości, a wynik oceny pod przyciskami dostaje resztę wysokości okna i przewija się we własnym obszarze, gdy jest dłuższy; gdy sama górna część nie mieści się w oknie, cała karta przewija się w sobie. [entry: D-504]
- row 8 — Kółko mapy otwiera stronę mapy od góry okna, z obrazem krainy i nazwą mapy w oknie; „← Mapy” wraca do „Krainy” przewiniętej w pionie tam, gdzie gracz ją zostawił, dopóki stoi ekran Mapy, a wejście na ekran Mapy z innego ekranu otwiera go od góry. [entry: D-325]
- row 9 — Kółko, którego wyszukiwarka nie znajduje, dalej działa i ma kolory D-331 przyciemnione tylko tak daleko, że jego ramka i ikona trzymają co najmniej 4,5:1 na tle kółka, a podpis pod nim może zgasnąć mocniej; „stands dimmed” obejmuje takie przyciemnienie kolorów, które daje kółku D-331. [entry: D-325]
- row 10 — W układzie komputera „Odbiera” stoi pod parą „Teren” i „Co tu jest”, na całą szerokość lewej kolumny. [entry: D-327]
- row 11 — Kafelek postaci, której nie da się wybrać, stoi przygaszony przez role, nie przez przezroczystość: jego napisy i ramka stoją w `text-disabled`, a obraz postaci jest przyciemniony. [entry: D-505]
- row 12 — Pas krainy, której każda mapa stoi jako kłódka, stoi przygaszony mocniej przyciemnionym samym obrazem krainy, ciemniejszą warstwą, a kółka kłódek i ich warunki stoją w pełnym kolorze, bez przezroczystości pasa. [entry: D-149]
- row 13 — Na ekranie Mapy kafelek postaci, której nie da się wybrać, i pas krainy samych kłódek stoją przygaszone przez role i przyciemnienie obrazu, nie przez przezroczystość, która spycha tekst i ramki poniżej progów D-42: kafelek — napisy i ramka w `text-disabled`, obraz postaci przyciemniony; pas — ciemniejsza warstwa na samym obrazie krainy, kółka kłódek i ich warunki w pełnym kolorze. Reguła mówi tylko o tych dwóch rzeczach ekranu Mapy; kółko, którego wyszukiwarka nie znajduje, gaśnie tak, jak daje wiersz 9. [entry: styleguide text (Slice 1)]
- row 14 — Kafelek postaci w karcie „Wyślij na wyprawę” strony mapy stoi stale na tle `highlight`, jaśniejszy od karty, jak na makiecie, z ramką w `control-border`, bo się go klika, a pod kursorem tło i ramka zostają. [entry: D-40 (the sentence of task 2, kept)]
- row 15 — Na kafelku postaci w karcie „Wyślij na wyprawę”, którego nie da się wybrać (D-329), cała linia, gdzie postać jest, także „wskrzeszenia {u} z {c}”, stoi w `text-disabled`, jak każdy napis tego kafelka, także przy zerze użyć; `text-secondary` i `danger` tej decyzji mówią o kafelku, który da się wybrać, i tak samo test jej *Verification* „„wskrzeszenia {u} z {c}” after the state of each character in the card „Wyślij na wyprawę”, in `danger` at zero uses alone” sprawdza kafelek, który da się wybrać, a kafelek, którego nie da się wybrać, ma test linii w `text-disabled`, także przy zerze użyć. [entry: D-217]
- row 16 — Linia kafelka postaci w karcie „Wyślij na wyprawę”, której nie da się wybrać, ma przed „ · wskrzeszenia {u} z {c}” (D-217) słowa stanu z D-447 i D-244, skrócone do mapy, bez minuty i liczb pętli: „Przejście: {mapa}”, dopóki ręczne przejście tej postaci trwa albo czeka w pauzie, „Przejście: {mapa} · postać zginęła” albo „Przejście: {mapa} · mapa rozwiązana”, gdy się skończyło i czeka na „Restart” albo „Zakończ”, i „Pętla: {mapa}”, gdy postać jest w pętli zarobkowej. [entry: D-505]
- row 17 — W zakładce „Co daje” wiersz mapy ma pod nazwą i linię faktów mapy z jej krótkim żądaniem, tę samą co wiersz tej mapy w „Postęp”, i liczby zasobu swojej grupy, jak dziś: ile go na mapie i jak szybko wraca. [entry: D-325]
- row 18 — Linia kafelka postaci w karcie „Wyślij na wyprawę” (D-329), także gdy bierze słowa „Przejście:” i „Pętla:” albo zakończenie „ · postać zginęła” lub „ · mapa rozwiązana” z linii D-447 (wiersz 16), nie jest linią tego, co postać robi (D-447), więc nie stoi przed nią kropka „●” (D-39). [entry: D-329]
