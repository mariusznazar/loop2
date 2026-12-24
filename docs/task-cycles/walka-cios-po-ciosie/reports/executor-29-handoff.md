# Handoff - executor of slice 29

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-29-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-29/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.

## Your section of the plan, word for word

### Slice 29 — the texts speak of the new fight

- **Goal:** `guidelines/styleguide-browser-view.md` says how the scene shows a fight: the layers without the cloud of the scuffle and with the held things, the spells and the signs; the camera that comes closer in a fight; the badge that waits while the camera goes back; that the picture does not shake at blows (Settlements to record, number 7); and where the times of the scene stand, the new files among them. Both copies of the skill `loop2-scene-art`, equal to a byte, say how to add a movement to an animal, a pose to its sheet, a weapon, a spell and a sign, and speak no more of `CREATURE_FIGURES`, of the scuffle or of the trial movement. `README.md` names the new pictures and the fight as they are. The texts describe the present state, with the values that stand in the code. What another merged task wrote there stays. The skill also names what the slices added and it does not say yet: `targetInHand` and the state of readiness of a play (slice 7), `held-things.ts` as the place of `THINGS` (slice 6). It also says how to add the picture of a spell and of a sign (slice 9). Lines 178 and 1856 of `guidelines/styleguide-browser-view.md` still name `scene-timeline.ts` for timings that now lie in `scene-thing.ts` (slice 21): correct them. Line 1867 of the styleguide still compares the run of a met archetype to the right with a departing creature, which now leaves by the edge of its side (slice 22): correct it. Line 288 of `.claude/skills/loop2-scene-art/SKILL.md` and its copy under `.agents/` still say the scene plays no movement of a creature, which slice 24 made untrue. Since the second merge of `main`: done already: `held-things.ts` as the place of `THINGS` in the skill, and the held things and weapons in `README.md`. Still to do: the skill names `movements-gathering.ts` and `movements-doings.ts` but not `movements-fight.ts`; lines 308-312 of both copies (`CREATURE_FIGURES`, "plays no movement of a creature yet") are still untrue; lines 178 and 1856 of the styleguide still name `scene-timeline.ts`. `README.md` still says "of a miss and of a scuffle". After the merge of the landscapes: the part of `README.md` is done; the untrue passage on `CREATURE_FIGURES` in both copies of the skill is at about line 314; the styleguide lines to correct are about 178, 1861, 1870 and 1872; main's new section on landscapes in the skill stays.
- **Change:** `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md` · `README.md` · `guidelines/styleguide-browser-view.md`
- **Read:** `.the-way/product-guidelines/reading.md` · `.the-way/product-guidelines/styleguide/SKILL.md` · `docs/task-cycles/walka-cios-po-ciosie/task.md:58-58` To do 6 · `docs/task-cycles/walka-cios-po-ciosie/task.md:59-66` To do 7 · `docs/task-cycles/walka-cios-po-ciosie/task.md:75-75` To do 11 · `docs/task-cycles/walka-cios-po-ciosie/task.md:292-310` Settlements to record · `docs/task-cycles/walka-cios-po-ciosie/spec.md:157-179` choices 7 and 8 · Foundation entries, row 4 · Foundation entries, row 6
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** none
- **Checks:** `python -B .the-way/instruction-files/check_instructions.py`; `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'CREATURE_FIGURES|szamotanin|trial\s+movement|scuffle'` run from the root in Git Bash, each printed match judged: none speaks of the scene as it is; `python -B .the-way/elements/common/foundation_check.py`; `git diff --no-index .claude/skills/loop2-scene-art .agents/skills/loop2-scene-art` prints nothing. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 28 · Slice 10

## Entries written for the plan's Foundation entries rows

- Foundation entries, row 4: D-833 (new) in `foundations/decisions.md`, read whole by its heading
- Foundation entries, row 6: D-835 (new) in `foundations/decisions.md`, read whole by its heading

## Passages of the task and the spec, word for word

### task.md:58-58

6. Obłok szamotaniny i pętla szarpaniny znikają z gry. Kurz po nieudanym zbieraniu zostaje, a z nim plik `dust.png`, z którego był też obłok, i paczka Smoke & Fire; usuwa je dopiero zadanie 15. Znika też ruch próbny ze strony przeglądu rysunków, jeśli nie usunęło go wcześniej zadanie 7 albo 8.

### task.md:59-66

7. Kamera podchodzi w walce bliżej, najwyżej 1,28 raza, i wraca, gdy walka się kończy.
   - Podchodzi i wraca płynnie, w tym samym czasie zegarowym przy każdym tempie. Gdy walka kończy się, zanim kamera dojdzie, zawraca z miejsca, w którym jest.
   - Zbliżając się, przesuwa się ku środkowi między obiema stronami walki, w granicach sceny.
   - Po wczytaniu gry albo powrocie na ekran w trakcie walki stoi od razu blisko.
   - Gdy atak jest odkryciem, rusza dopiero po „Wznów”.
   - Gdy walka kończy się śmiercią, odkryciem albo rozwiązaniem mapy, wraca razem z efektem tej chwili, a ostatni obraz jest ze zwykłej odległości (Q3). Tak samo, gdy taka chwila przychodzi tuż po walce i zastaje kamerę w drodze.
   - Obie strony walki mieszczą się w kadrze w całości, także przy obszarze strony szerokim na 360 px, i nic z krajobrazu ich nie zasłania, na żadnej mapie z napaściami.
   - Szron i plakietka nad głową nie ruszają się z kamerą. Obraz się nie trzęsie.

### task.md:75-75

11. Teksty mówią o nowej walce: `guidelines/styleguide-browser-view.md` (warstwy sceny i zdania o szamotaninie, kamera), obie kopie skilla `loop2-scene-art` (jak dodać ruch zwierzęciu), `README.md` i komentarz o kurzu w `src/browser/view/credits.ts`. Fundament dostaje części wpisów z *Decisions in play*.

### task.md:292-310

## Settlements to record

Candidates: 15 shown, 12 accepted — 2026-12-23

Wiersze 1 i 2 powtarzają wybór między pokazanymi drogami. Wiersze 3–11 to propozycje agentów, które przyjął doradca dnia za Mariusza, 2026-12-23: „Propozycje W1–W6, M1–M5 i R1–R5 oraz cytat z dokumentu zadania 2 przyjęte.” Mariusz sam potwierdził tylko wiersz 2 (Q4). Dwunasty przyjęty wiersz, o stroju dorysowanym rzemieślnikowi z paczki, wypadł, bo tej postaci nie ma już w grze.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Gdy żadna tura nie zajdzie, bo mapa rozwiąże się w trakcie walki, i, poza zwierzęciem, które traci turę (Q9), przed ciosem w każdej turze walki tak krótkiej, że ruchy nie wypełniają jej czasu, obie strony grożą sobie: zwierzę kołysze się z opuszczoną głową i szczerzy zęby, postać stoi w gotowości. | decision | Q2 i Q7 | Zostawiłby zwierzę jako nieruchomą klatkę, pokazał ciosy, których nie było, albo rozegrał walkę na początku i kazał obu stronom czekać. |
| 2 | Postać trzyma na czas uderzenia tę rzecz, którą uderza. | decision | Q4 | Dałby jej zawsze patyk albo sam ruch ręki. |
| 3 | Upadek pokonanego zwierzęcia kończy się przed efektem odkrycia albo rozwiązania mapy, a gdy na upadek zabrakło czasu, zwierzę od razu leży. | sentence of D-316 | To do 4; propozycja W2 | Grałby upadek razem z efektem, choć D-322 pozwala ruszać się wtedy tylko efektowi i kamerze, albo pominął leżące zwierzę przy szybkim tempie. |
| 4 | Od scalenia tego zadania nowa czynność, także poza walką, nie przechodzi testów bez własnego obrazu, a na tymczasowej liście wyjątków stoi tylko to, co jest winne zadanie jeszcze niescalone. | data or code: test obrazów czynności | To do 9; propozycja W3 i „Test z zadania 6 ma objąć także te zaległości, bez stałej listy wyjątków.” (doradca dnia za Mariusza, 2026-12-23) | Pilnowałby samych czynności walki albo dopisywał nowe czynności do listy wyjątków. |
| 5 | Gdy tur jest mało, ruch nie zwalnia poniżej własnego rytmu. | decision | To do 2; propozycja W4 | Rozciągnąłby jedną turę na całe 5 s. |
| 6 | Ugryzienie, które nie odbiera zdrowia, wygląda w scenie inaczej niż to, które odbiera. | decision | To do 4; propozycja W4 | Pokazałby to samo ugryzienie, choć tarcza zatrzymała cały cios. |
| 7 | Obraz sceny nie trzęsie się przy ciosach. | guidelines: styleguide | To do 7; propozycja W4 | Przeniósłby trzęsienie obrazu z próby three.js. |
| 8 | Kamera zbliża się w walce i wraca w takim samym czasie zegarowym przy każdym tempie. | sentence of D-349 | To do 7; propozycja W5 | Przyspieszyłby kamerę razem z tempem, więc przy 16× obraz by skakał. |
| 9 | Przy ataku, który jest odkryciem, kamera rusza dopiero po „Wznów”. | sentence of D-322 | To do 7; propozycja W5 | Pokazałby plakietkę odkrycia na obrazie z bliska. |
| 10 | Wbieganie zwierzęcia skraca się z tempem gry. | sentence of D-317 | To do 2; propozycja W5 | Dałby wbieganiu stałe 300 ms, czyli przy 8× połowę walki. |
| 11 | „Ucisk” pokazuje opatrunek albo okład, którego używa. | decision | To do 3; propozycja W6 | Pokazałby sam ruch rąk, taki sam dla obu rzeczy. |

### spec.md:157-179

If wrong: the rectangle is the only thing the rest knows, so a nearer camera can replace it inside the stage.

**When.** One rule: the view is close while a fight is under way and time is going or the player's pause holds it; else it is the usual one. From this follow the approach at „Wznów” after an attack that is a discovery, the return with the effect of a discovery, a death or a completion, also one just after a fight, and a discovery in the middle of a fight, at which it goes back and comes again.

**How fast.** Every move of the view takes **400 ms of real time** at every pace, starting and ending slowly. It begins from the rectangle that is seen at that moment, so a fight that ends early, or another that begins elsewhere before the return ends, makes no jump. Starting value; judged in the built game at 1× and 16× beside 300 and 600 ms, by whether the eye keeps the two figures.

- A move runs on scene time while time goes, stands in the player's pause, and runs on the time of the moment at a stop. A stop's effect lasts at least as long as the return, also at a discovery with no plaque. „Wznów” before the return ends lets it go on from where it is; where a fight is under way it turns round there.
- After a load or a return to the screen in a fight the view is close at once. Where a stop is drawn again at its last image, and under reduced motion, it is the usual one.

**What follows the view.** The landscape, the figures, the light, the shadows, the grains and the bands of the weather are in the scene and follow it by themselves. Two things count in lines of the canvas and are told the view: the line above which the picture is blurred, which would otherwise reach the figures' heads, and the line and the edges by which heat bends the landscape. The frost and the specks are drawn on the finished picture and stay. Figures are set on whole pixels of the canvas through the view. Where the scene cannot be drawn and the still picture stands, the view is the usual one.

### 8. The flying icon follows, the badge waits

- **The icon of a gathering** keeps its own size and flies between places of the scene. Its place is turned into a place of the frame through the view at each instant, so it leaves the prop and reaches the character where they are seen.
- **The badge** stands at its usual place over the head, and only while the view is the usual one. No badge stands in a fight (D-320), so this adds only its absence in the return, at most 400 ms; it appears where the camera has come back. A player's pause in those 400 ms holds the scene without it.
- **The plaques** of a discovery keep their places of the frame.

Rejected for the badge:

- *Following the head at its own size.* It would move with the camera, which the task and the wording for D-349 exclude.
- *Standing at its usual place through the return.* The head is then up to about 33 px beside it and 14 px higher, so the badge covers the face of a character or stands beside it.

If wrong: one condition; the badge follows by the same turning of places the icon has.


## Since the merge of `main` (the gathering task): where your section no longer fits the code

- **Slice 29:** the passage about the trial is gone already; the one on `CREATURE_FIGURES` (line 286 of both copies of the skill) still waits for it and is untrue today.

## Working copies (copied from the cycle's rules)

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

