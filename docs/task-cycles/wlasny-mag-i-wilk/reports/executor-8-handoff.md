# Handoff — executor of slice 8 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only here, from its root): , branch task/wlasny-mag-i-wilk. The slice's base is the head you find there.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Stage boundary: this slice only; return before review.
- Report: `docs/task-cycles/wlasny-mag-i-wilk/reports/executor-8-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); writing it is required.
- Your directory for working copies: `.runs/executor-8/`.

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

`cycle.md` and the other files of the record directory are not yours to read unless this handoff names them.

## Answers of the start of the cycle

- Trust boundary: yes — `assets/sprites/**`, `assets/sprite-variants/**` (files from outside). Irreversible operation: no.
- Run no full test gate and no browser; focused checks only, one Node test run at a time (memory is short, nine sessions work). Node and mutation tests in at most 3 processes side by side (--test-concurrency=3, Stryker --concurrency 3); a background command killed for lack of memory is no test failure, run it again later; before any run of a browser or the whole test set check free memory and below 6 GB wait. Run long commands in the background rather than letting them time out.
- Commit by path (`git add <file> ...`, never `-A` or `.`), message in English in the form of the repository's commits (type, gitmoji, text). Do not push.

## Notes

- The branch of the drawings page is merged here (efaabc78, task 2 at 3f86c583): `npm run drawings -- --build-only` passed. Run `npm run drawings` in the background, read the address it prints and stop it when you are done. The page is served on this computer alone; its own server and page are task 2's, so report a fault of the page itself as such, apart from a fault of a variant.
- Browser: one at a time, only with at least 6 GB of memory free (check before each start, wait and check every minute below that), closed right after use. Read `.claude/skills/loop2-play/SKILL.md` for how this repository drives a browser and where screenshots for the human go.
- Night: branch `task/krajobrazy-map` (worktree `.runs/worktrees/krajobrazy-map`, do not change it; it has uncommitted work, so trial-merge its last commit) may have maps with night, and `main` has none. If it has a night map that draws, look at the variants on it on a trial merge of both branches in a worktree under your directory for working copies, never pushed, removed afterwards; the orchestrator allows it. If it draws no night yet, say so with the evidence.
- Also save one screenshot per motion of the page with all variants side by side, and one by night if there is one, where the loop2-play skill says screenshots for the human go; name them in your report.
- You change no file of the repository. Run no full test gate and no Node test.


## Your section of the plan (word for word)

### Slice 8 — every variant looked at on the drawings page, and by night

- **Goal:** Every one of the nine variants — mages `1`, `2`, `3`, each also as `-kaftan`, and wolves `1`, `2`, `3` — has been looked at in motion on the drawings page, at both sizes of the scene and at a page 360 px wide, and, where a map with night exists, on it at that width. The report says for each variant what was seen, whether each motion reads and closes, whether anything is cut off, and whether it is readable by night; or that no night map was there, which the request then has to tell the human. The slice changes no file: a fault is reported with the variant, the motion, the frame and what to change, and the orchestrator adds a correction for the figures at fault, under the labels they have, before the independent review. **The slice needs, before it starts:** the branch of the drawings page merged into this one with `npm run drawings` and the page working, which at fe5dce56 they are not; and a browser that draws with the graphics card. **For the night:** a map with night on `main` or on `task/krajobrazy-map`. Where only that branch has it, the look is on a trial merge of both branches in a worktree in the agent's own directory, never pushed and removed afterwards; neither branch is changed by it.
- **Change:** none
- **Read:** `docs/task-cycles/wlasny-mag-i-wilk/task.md:37-51` To do 4 and 5 · `docs/task-cycles/wlasny-mag-i-wilk/task.md:172-180` Q14 · `docs/task-cycles/wlasny-mag-i-wilk/task.md:204-208` Context, how the page shows the variants · `docs/task-cycles/wlasny-mag-i-wilk/task.md:230-231` Context, night · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:128-150` 6. Every variant keeps today's frame, line of feet and frame counts · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:152-167` 7. The three styles · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:169-193` 8. Order of phase 1, and what is checked · `.claude/skills/loop2-play/SKILL.md` · `foundations/decisions.md:13529-13569` D-315 · `foundations/decisions.md:12755-12833` D-349 · `foundations/decisions.md:1284-1297` D-554 · `foundations/decisions.md:6061-6078` D-600 · `foundations/decisions.md:6080-6095` D-601
- **Model:** same — the slice judges motion and readability by eye, over the page, the scene and a trial merge.
- **Risk:** none
- **Checks:** `npm run drawings` starts and names no refused file · the page shows, for each motion, a line of the mage with seven figures and of the wolf with four, and no gap · screenshots at both sizes, at 360 px and by night, with the name of the graphics card the canvas gives, kept where the handoff says · `git status --short` prints nothing, and `git worktree list` no longer names the trial merge
- **Depends on:** Slice 2 · Slice 7 · the drawings page on this branch

## Passages of the task and the spec that your Read names

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:37-51` — To do 4 and 5

4. Warianty stoją w miejscu, które zakłada zadanie 2 (`assets/sprite-variants/`, kształt w *Context*), i widać je na stronie przeglądu obok obecnych rysunków. Każdy ruch ma na niej osobny rząd: w rzędach maga stoi obecny mag i jego warianty, w rzędach wilka obecny wilk i jego warianty.
   - każdy ruch powtarza się bez końca i zaczyna we wszystkich w tej samej chwili;
   - obie wielkości sceny, jeden i dwa razy, widać naraz;
   - w tle stoi mapa wybrana na górze strony, w jej świetle i pogodzie, a gdy zadanie 3 nie jest jeszcze scalone, las;
   - każdy ma stały podpis, którym Mariusz wskazuje wybór. Mag i wilk jednego stylu mają w podpisie ten sam numer albo tę samą literę, bo strona nie stawia ich obok siebie.

   Kodu strony to zadanie nie zmienia. Mag z założoną rzeczą jest na niej osobną, podpisaną pozycją przy swoim wariancie: ma własny katalog, podpis zaczynający się od podpisu tego wariantu, więc staje tuż za nim, i te same ruchy, bo brakujący strona pokazuje jako lukę.
5. **Tu cykl, czyli praca agentów nad tym zadaniem, zatrzymuje się i czeka na Mariusza.** Gdy wszystkie warianty są narysowane, przejrzane przez niezależnego agenta i widoczne na stronie, którą da się otworzyć z gałęzi tego zadania, cykl otwiera prośbę o scalenie jako szkic, który czeka na wybór, i na tym staje.
   - Gdy mapa z nocą jest już na `main` albo na gałęzi zadania 3 (`task/krajobrazy-map`), agent przed otwarciem prośby ogląda na niej każdy wariant, w szerokości telefonu, i słabo widoczny poprawia, zanim zobaczy go Mariusz (Q14). Gdy noc jest tylko na gałęzi zadania 3, robi to na próbnym połączeniu obu gałęzi w osobnym katalogu roboczym. Tego połączenia nie wypycha i po sprawdzeniu je usuwa, gałęzi zadania 3 nie zmienia ani nie dołącza do swojej, a poprawki wariantów zapisuje tylko na gałęzi tego zadania.
   - Prośba mówi Mariuszowi wprost, czy warianty były już sprawdzone w nocy. Jeśli nie, mówi, że nocne sprawdzenie nastąpi później i sprawa może do niego wrócić.
   - Prośba mówi zwykłymi słowami, jak otworzyć stronę z gałęzi tego zadania (`npm run drawings`), jakie podpisy są do wyboru i że na życzenie może powstać kopia strony do obejrzenia na telefonie. Kopii cykl sam nigdzie nie wrzuca.
   - Prośba nie poleca żadnego rysunku. Wybiera tylko Mariusz: ani wykonawca, ani recenzent, ani doradca dnia nie robią tego za niego.
   - Prośba mówi wprost, co znaczy zostawienie obecnego rysunku. Na obecnym magu ubrań nie będzie widać, a zadanie 9, które je pokazuje, wróci do Mariusza. Gdy zostaje tylko obecny mag, obecny zostaje też rzemieślnik, a gdy tylko obecny wilk, także niedźwiedź i lis, chyba że Mariusz poprosi o własne (Q9). Gdy zostają oboje, zadania 5 i 9 wracają do niego.
   - Przed wyborem z tego zadania nie scala się nic. Nic z niego nie scala się też przed zadaniem 2, nawet gdy Mariusz wybierze wcześniej. Gracz ma w tym czasie dzisiejszego maga i wilka.
   - Inne zadania na wybór nie czekają i scalają się w tym czasie, poza zadaniami 5 i 9, które w planie są po tym. Gdy któreś dołoży magowi albo wilkowi ruch, strona pokazuje przy wariantach podpisaną lukę, a wybrany rysunek dostaje ten ruch po wyborze, przed scaleniem.

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:172-180` — Q14

- Q14. Co robimy, gdy wybrany mag albo wilk jest słabo widoczny nocą na telefonie?
  - Answer: agent ogląda nocą każdą wersję, zanim Mariusz wybiera, i poprawia słabo widoczną jeszcze przed pokazaniem. Jeśli mimo to wybrany rysunek jest nieczytelny po dorysowaniu ruchów, wykonawca poprawia światło sceny, tylko na mapach z nocą, i pokazuje w prośbie o scalenie zrzut tej samej mapy przed zmianą i po niej. Samego rysunku nie rusza bez Mariusza. Gdy światło nie pomaga, scalenie czeka na jego słowo. Zmiana światła zmienia też wygląd nocnego krajobrazu.
    - Przed wyborem działa to wtedy, gdy mapa z nocą jest już na `main` albo na gałęzi zadania 3. Jeśli jej nie ma, prośba o wybór mówi, że nocne sprawdzenie nastąpi później i sprawa może wrócić do Mariusza.
    - Przed scaleniem działa to tylko wtedy, gdy zadanie 3 jest już scalone. W przeciwnym razie noc sprawdza zadanie 3, już na nowych postaciach.
    - Mariusz jeszcze nie odpowiedział, czy noc w ogóle będzie. Gdy wybierze mapy bez nocy, to samo dotyczy najciemniejszej pary pory dnia i pogody, jaka zostanie.
  - Not chosen:
    - scalić i opisać problem w prośbie — gracze dostają postać, której nocą nie widać, a wymaganie z zadania 3 przestaje być spełnione
    - zawsze wracać do Mariusza — drugie czekanie także wtedy, gdy wystarczyłoby rozjaśnić światło
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „1 a” (ostatnia lista) i „światło wykonawca poprawia tylko na mapach z nocą, a w prośbie o scalenie pokazuje zrzut tej samej mapy przed zmianą i po niej. Mariusz jeszcze nie odpowiedział, czy noc w ogóle będzie; gdyby wybrał wariant bez nocy, ten punkt dotyczy najciemniejszej pary, jaka zostanie.”; o prośbie i o gałęzi zadania 3, przy przyjęciu dokumentu tego samego dnia, też jeszcze niepotwierdzone przez Mariusza: „ma mówić Mariuszowi wprost, czy warianty były już sprawdzone w nocy, a jeśli nie, że nocne sprawdzenie nastąpi później i sprawa może do niego wrócić. Jeśli mapa z nocą jest już wtedy na gałęzi krajobrazów, cykl sprawdza na niej warianty przed prośbą.”

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:204-208` — Context, how the page shows the variants

- **Jak strona pokaże warianty** (`src/browser/drawings/drawings-list.ts` i `motion.ts`, zapis 2a75db40):
  - Środek klatki staje w jednym miejscu, a jej dolna krawędź na linii ziemi (u wilka niżej o `sink`). Postacie patrzą w prawo, zwierzęta w lewo, a śmierć postaci jest szara.
  - Klatka trwa 160 ms, a cały bieg i cały upadek zwierzęcia 300 ms, tak jak w grze. W jednym rzędzie wariant o mniejszej liczbie klatek czeka na ostatniej, aż skończy najdłuższy. Bieg maga trwa w grze 640 ms, więc z jego sześciu klatek widać cztery pierwsze.
  - Rząd, który nie mieści się na szerokość, przewija się w bok (dokument zadania 2, *To do* 8). Rząd maga ma siedem pozycji: obecnego, trzy warianty i trzy z kaftanem.
- Warianty ogląda się z gałęzi zadania, przed scaleniem (dokument zadania 2, *Context*). Każde scalenie do `main` od razu aktualizuje grę na serwerze (dziennik planu, 2026-12-23).

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:230-231` — Context, night

- Usunięcie dzisiejszych plików maga i wilka nie psuje testu kolorów stroju rzemieślnika: wszystkie 10 kolorów stroju jest też w obrazkach polany i skrzyni (`camp-clearing.png` i `chest.png`; policzone na plikach przy main 80866e7c).
- Noc: ani na `main`, ani na gałęzi strony nie ma jeszcze map z nocą, a strona daje do wyboru tylko las w dzień. Zadanie 3, które noc wprowadza, biegnie równolegle od zapisu 62c32fa5. Jeśli prośba o wybór otworzy się, zanim mapa z nocą będzie choć na jego gałęzi, Mariusz wybiera z wersji, których nikt nie oglądał nocą, i prośba mu to mówi (*To do* 5). Gdy zadanie 3 scali się, zanim wejdzie to zadanie, noc sprawdza się przed scaleniem tego (*To do* 7), a gdy później, sprawdza ją zadanie 3 (Q14).

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:128-150` — 6. Every variant keeps today's frame, line of feet and frame counts

### 6. Every variant keeps today's frame, line of feet and frame counts

| | Mage | Wolf |
|---|---|---|
| Frame | 64 × 64 | 64 × 32 |
| Frames | `idle` 4, `run` 6, `bend` 4, `death` 6 | `idle` 1, `run` 5, `bite` 5, `death` 4 |
| Direction | right | left |
| Lowest visible pixel | the bottom row, in every frame | the bottom row, in every frame; `sink` left out |
| Standing size | 29–34 rows high, 21–29 columns wide | 27–32 rows high, 57–64 columns wide |
| Place in the frame | standing: inside columns 16–47 and rows 30–63, its middle within one column of column 32, in the kaftan too; running and bending: no higher than row 29 | the nose within three columns of the left edge in `idle` and `bite` |

What single frames must do:

- `run`, mage: the first four frames read as a whole step by themselves, since the game shows only those in 640 ms; the six close into a loop for the page.
- `bend`: full bend, half bend, standing, half bend. The first frame is the full bend, on which the mage stands under reduced motion.
- `death`: the figure falls to the right and lies inside the frame; the last frame lies.
- `bite`: the first frame is the wolf's `idle` frame.

**The crop:** the chosen mage needs no other crop on the small pictures. Standing inside columns 16–47 and rows 30–63 of a sheet of four 64 px frames puts it whole inside every crop, in the band and on Postać, and the craftsman's numbers stay untouched.

- *Rejected: own sizes and counts for each variant.* The task allows them, but they change shared numbers of the scene, and on the page a shorter loop would stand still while the longest one finishes.
- *Accepted with it:* the six-frame run shows only four frames in the game, as today.
- *If wrong:* a mage outside these bounds needs numbers of its own in the scene data, which *To do* 6 provides for.

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:152-167` — 7. The three styles

### 7. The three styles

Proportions, outline and amount of detail all differ between any two styles. Mage and wolf of one number share the outline and shading rule and lean the same way in proportions.

| | 1 | 2 | 3 |
|---|---|---|---|
| Proportions | stocky: large head, short limbs; the wolf low, with a large head and thick neck | slender: small head, long limbs; the wolf long-legged, with a narrow muzzle | between the two, broadened by clothing and fur; the wolf shaggy, with a mane and a full tail |
| Outline | full, one pixel, near black | one pixel, in a dark shade of the colour it encloses | none; the edge is the darkest shade of its own material |
| Shades of a material | two | three | four or more |
| Detail | large plain areas | a few accents: belt, clasp, a line of fur | folds, trim, texture of cloth and fur |

- The mage reads as a mage of the elements at first sight. Its silhouette, with the colours removed, differs from the craftsman's, a narrow figure 15 pixels wide with a small cap. The wolf's differs from the bear's and the fox's.
- The kaftan is the same garment in all three: undyed plant fibre, straw-coloured, to the hip, with long sleeves and a cord at the waist, drawn in each style's own manner. It differs in colour from each mage's starting clothes.
- No drawing holds a shadow on the ground, a glow or a time of day.
- **Not traced.** No pixel is taken, moved or recoloured from a picture of a pack, today's mage and wolf included. Today's files are used only to measure and to compare.
- *Rejected: three colourings of one figure,* which the task excludes. *Rejected: one shared set of proportions,* which would make the materials cheaper but show less difference than Q2 asks for.

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:169-193` — 8. Order of phase 1, and what is checked

### 8. Order of phase 1, and what is checked

1. The three wolves, and drafts of the three mages' look under `.runs/`. Neither waits for anything.
2. The agreement of decision 3; then the mages' materials, the script, its test and the six mage variants.
3. Once the drawings page works on this branch: every variant looked at on it, at both sizes and at 360 px width; and, where a map with night exists on `main` or on `task/krajobrazy-map`, the night check as *To do* 5 gives it.
4. The review by an agent that drew nothing; then the draft request; then the stop.

Permanent test of phase 1, `tests/mage-sprites.test.mjs`. Its expectations are relations written out by hand on small figures, or a comparison of two files, so none of them needs an entry of the foundation (D-82):

- joining, on small figures made in the test: the order of the parts; each part's point landing on the torso's point, also after a shift and after a quarter turn of the torso; the place of the hand points;
- each refusal of the script, with nothing written;
- the committed mage variants equal, pixel by pixel, to what the script makes from the committed materials.

Two things stay out of the permanent test, because only this spec holds them and a test may expect only what the foundation holds (D-82):

- *The bounds of decision 6,* for mages and wolves alike, are measured once for every variant with `sheet-frames.mjs measure`, and the numbers go into the request.
- *That a worn item hides the starting clothes of its gear place, and only those,* is checked in phase 1 by the reviewing agent on the kaftan's frames. Its permanent case comes in phase 2, with the decision that then holds the rule.

The agent that did not draw reports on each variant:

- that it is not traced, from laying it beside and over today's figure;
- for each mage, where a cap, leggings, a shield, a carrier and a weapon would go in every motion, naming the layer place or hand point;
- for each mage, that both hand points lie on the hand in every frame, seen on a picture with the points marked, since no sheet shows a wrong one;
- for each mage in the kaftan, that nothing of the starting clothes of the torso and the arms shows, and that the hat and the leg clothes are still there;
- that the silhouettes differ as decision 7 asks.

## The other things your Read names (read them in the worktree)

- `.claude/skills/loop2-play/SKILL.md`
- `foundations/decisions.md:13529-13569` D-315
- `foundations/decisions.md:12755-12833` D-349
- `foundations/decisions.md:1284-1297` D-554
- `foundations/decisions.md:6061-6078` D-600
- `foundations/decisions.md:6080-6095` D-601
