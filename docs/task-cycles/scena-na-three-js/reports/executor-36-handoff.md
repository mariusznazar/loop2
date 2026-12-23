# Handoff: executor of slice 36 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: ca785791, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-36-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-36/`
- You do not read `cycle.md` or other files of the record directory beyond those named here.

This slice's *Change* alters what a user sees and you walk through it: the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives. The limits below on checks do not hold back the walk or its browser.

## Limits on checks

- Run the focused checks of your section. Never run the full gate (`npm test` with no file) or the balance measurement `progression`.
- Node tests may run in the background without asking, one run at a time. Long runs go in the background.
- The trial `(the trial's worktree)` is not saved in git: read only, change and delete nothing there, run nothing that writes there.
- Another session of this computer may run its own start of the game or its tests; stop no process you did not start.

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

## Your section of the plan

### Slice 36 — the colours of the effects, and the walk of the whole scene

- **Goal:** With everything drawn, the maker judges the dust, the specks, the glow of Otulina and the frost against the prop or the ground each stands at, in the new light, and changes what does not stand out: the tokens in `src/browser/tokens.css` and, for the dust, `assets/sprites/dust.png`, recoloured with the skill's script, pixels alone. The report gives the numbers and pictures and says for each whether anything covers it. Then the walk of the whole scene on the built game: every map, on each the actions and moments it has; both archetypes; both layouts, at the page width 360 px too; a walk cut at every kind of end; a return from another screen; „Restart” and a load, in a pause too; reduced motion switched while the scene stands; a background tab; a scene scrolled away; loss and regain; blocked pictures; a browser with no WebGL; the end-of-run window in each of these. Nowhere is the scene empty, no action loses the picture it has at 32172129, no character stays half way, no moment unfinished. The pictures for the request, in the place D-418 gives: the scene in the computer layout and at 360 px with the renderer name and the absence of the still picture, the scene beside the trial's `(the trial's worktree)/.runs/shots/full-1440-1.png`, the effects, the scene not drawn, and the scene at *equal* scale, made by the one setting and the script and not committed. A fault outside *Change* goes into the report with its file, for the orchestrator to give to an owner. The walk is made in a browser that draws with the graphics card, proved by the renderer name read from the game's own canvas and by the still picture being absent; SwiftShader, llvmpipe and Microsoft Basic Render Driver are no proof, and without such a browser the slice returns with the look unchecked.
- **Change:** `src/browser/tokens.css` · `assets/sprites/dust.png`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.runs/task-cycles/scena-na-three-js/task.md:27-67` To do, items 1 to 17 · `.runs/task-cycles/scena-na-three-js/task.md:77-81` Acceptance criteria · `.runs/task-cycles/scena-na-three-js/spec.md:373-377` Settled by the orchestrator after the review of the spec · `.runs/task-cycles/scena-na-three-js/spec.md:379-387` Left to the maker · `src/browser/tokens.css:206-222` the tokens of the scene · `src/browser/tokens.css:302-307` the glow of Otulina · `foundations/decisions.md:1772-1785` D-418 · `foundations/decisions.md:13808-13827` D-321 · Foundation entries, rows 2, 5 and 12
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/view/scene-look.test.mjs` · `npm test -- tests/view/scene-frost-contrast.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · the walk above, each case named in the report with what was seen
- **Depends on:** Slices 28, 34 and 35 · Foundation entries, rows 2, 5 and 12

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Testy automatyczne sprawdzają, co scena ma pokazać, a jej wygląd ogląda agent w prawdziwej przeglądarce; gra nie ma przełącznika do sprawdzania, a zrzutów sceny nie porównuje się z zapisanymi wzorami. — D-554

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — What does the player see where the browser cannot draw the scene? — D-551
- Foundation entries, row 5 — How is the scene checked? — D-554
- Foundation entries, row 12 — D-415 — D-415

## Current ranges, where they differ from the plan's

- `src/browser/tokens.css:206-238` the tokens of the scene (the plan gives 206-222)
- `src/browser/tokens.css:318-323` the glow of Otulina (the plan gives 302-307)
- `foundations/decisions.md:1811-1825` D-418 (the plan gives 1772-1785)
- `foundations/decisions.md:13922-13942` D-321 (the plan gives 13808-13827)

## Foundation entries of your *Read*

- row 2: D-551, `foundations/decisions.md:14153-14169`
- row 5: D-554, `foundations/decisions.md:1284-1298`
- row 12: D-415, `foundations/decisions.md:14121-14137`

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 27-67 — To do, items 1 to 17

1. Scenę ekranu wyprawy rysuje three.js na jednym płótnie, w obu układach i w dwóch rozmiarach z D-349 (672 × 304 i 336 × 152 px). Biblioteka wchodzi w wersji 0.187.0, tej z próby, a jej typy (`@types/three`, z tym samym numerem środkowym) tylko do budowania. Ekrany wokół sceny zostają w Reakcie, bez nakładki three.js na Reacta. Rozmiar sceny, gęstość ekranu i kolory z arkusza stylów scena odczytuje ze strony.
2. Nowa scena pokazuje wszystko, co pokazuje dzisiejsza, tymi samymi obrazkami postaci, zwierząt, ogniska i rzeczy, w tych samych miejscach i czasach:
   - postać (mag i rzemieślnik) stoi, idzie do miejsca czynności, schyla się przy zbieraniu i obchodzie, zwrócona do rekwizytu (D-318, D-319, D-364, D-540);
   - patyki, krzak jagód i mech stoją zawsze, a ognisko, gdy stoi na kafelku postaci: z pełnym płomieniem, z mniejszym przez ostatnie 20 minut albo wygasłe (D-316, D-373);
   - lot ikony po udanym zbieraniu i obłok kurzu po chybieniu (D-365, D-366, D-367);
   - zwierzę wbiega, szamoce się z postacią w obłoku kurzu, pada, odbiega albo zostaje przy postaci (D-316);
   - spotkana postać archetypu stoi przy odkryciu i odbiega po „Wznów” (D-316, D-322);
   - poświata Otuliny, szron na brzegach i plakietka nad głową ze słowami i paskiem (D-316, D-372, D-320);
   - pauza, odkrycie, śmierć (z chłodną warstwą po śmierci z zimna) i rozwiązanie mapy, z ostatnim obrazem chwili od razu po powrocie na ekran, przeładowaniu i wczytaniu (D-322, D-317).
3. Czynność, której scena nie zna, pokazuje tak, jak dziś pokazuje podobną: przy „Wytwórz” postać stoi tam, gdzie stała, a przy czynności na ognisku idzie do ogniska. Scena nie wywraca się na niej i nie zostaje pusta. Czynność, którą projekt 3 wprowadzi przed scaleniem tego zadania, ma w nowej scenie obraz, który miała w starej.
4. Las stoi w scenie w perspektywie, jak w próbie: drzewa osobno, bliżej i dalej, a dalsze są mniejsze. Zostają też pozostałe cechy próby: mgła gęstniejąca z odległością, cienie, poświata jasnych miejsc i rozmycie górnej części obrazu.
   - Drzewa to wszystkie sześć obrazków paczki Pixel Crawler, z których złożony jest dzisiejszy `assets/sprites/forest-scene.png`, razem z małym ośnieżonym drzewkiem; pliki podaje *Context*.
   - Podłoże to powtarzany kafelek śniegu, ten sam co w dzisiejszym obrazku. Ogień też jest z plików, nie rysowany kodem jak w próbie (D-271).
   - Postacie, zwierzęta, ognisko i rekwizyty mają równe piksele i ten sam rozmiar co dziś (D-349).
   - Żadne drzewo nie zasłania postaci, zwierzęcia, spotkanej postaci, ogniska ani rekwizytu, w żadnym z dwóch rozmiarów i przy przyciętych bokach.
   - Las wygląda tak samo przy każdym otwarciu gry: scena niczego nie losuje za każdym razem inaczej.
5. Jedno miejsce w kodzie ustala, o ile mniejsze jest to, co stoi dalej. Po ustawieniu go na równą skalę scena dalej jest cała: nic z niej nie znika, nic nie wychodzi z kadru i nic nie zasłania postaci ani rekwizytów, bez żadnej innej zmiany w kodzie. Nieruchomy obraz z punktu 12 jest plikiem, więc przy takiej zmianie powstaje od nowa. Prośba o scalenie pokazuje zrzut sceny przy równej skali.
6. Plakietki odkrycia dalej wychodzą z koron drzew, a drobinki światła po rozwiązaniu mapy unoszą się nad odkrytym śniegiem. Ich miejsca (`SCENE_MOMENTS` w `src/browser/sim/data/scene.ts`) są dziś dobrane do dzisiejszego obrazka, więc dopasowuje się je do lasu w perspektywie.
7. Światło sceny pada na wszystko, co scena rysuje, i nie jest wrysowane w żaden plik. Płonące ognisko oświetla ciepło to, co stoi blisko, słabiej przy mniejszym płomieniu, a wygasłe nie świeci. Poza światłem, we własnych kolorach, zostają plakietka nad głową, plakietki odkrycia, drobinki po rozwiązaniu mapy i szron. Nie obejmują ich też mgła, poświata jasnych miejsc ani rozmycie góry obrazu, więc zawsze są ostre. Chłodna warstwa po śmierci z zimna leży nad światłem, pod szronem.
8. Do zadania 3 każda mapa ma to samo światło dnia, a jego odcień idzie za passą tak jak dziś (D-316): bez błękitu i bez szarości pauzy. Odcień nie zmienia jasności obrazu: na tym samym kawałku odkrytego śniegu, z dala od ogniska, jasność (luminancja WCAG) przy passie 0, przy passie wymaganej i po rozwiązaniu mapy różni się najwyżej o 2,4%, tyle co dziś. Prośba o scalenie podaje te trzy liczby. Nocy, pory dnia i pogody to zadanie nie wprowadza.
9. Kolory i siła światła stoją w pliku tokenów `src/browser/tokens.css`, a kod sceny je stamtąd czyta. Kolory światła, szronu i efektów (kurzu, drobinek) dobiera wykonawca do nowego światła. Prośba o scalenie pokazuje liczby i zrzuty: czy efekt odróżnia się od rzeczy, przy której stoi, i czy nic go nie zasłania. Koloru i krycia chłodnej warstwy (`--scene-chill`, `--scene-chill-opacity`) zadanie nie zmienia: robi to tylko Mariusz.
10. Kontrast szronu wobec śniegu, co najmniej 3:1 (D-271), jest zmierzony na nowo na śniegu w świetle nowej sceny, przy każdym odcieniu passy, w najmniej korzystnym miejscu, na którym leży krawędź szronu, z cieniem, mgłą i światłem ogniska włącznie, a `tests/view/scene-frost-contrast.test.mjs` trzyma nowe zmierzone kolory śniegu.
11. Gdy przeglądarka nie umie narysować sceny albo przestaje umieć w trakcie wyprawy, wyprawa idzie dalej. W miejscu sceny stoi nieruchomy obraz lasu, a pod nim, na jednolitym tle, zdanie „Nie da się teraz pokazać animacji, ale gra działa dalej.”.
    - Na nieruchomym obrazie nic nie leży: ani plakietki, ani szron, ani szarość pauzy, ani chłodna warstwa. Stan wyprawy gracz czyta z reszty ekranu.
    - Gdy przeglądarka znów może rysować, scena wraca sama i pokazuje bieżącą chwilę wyprawy.
    - Błąd w kodzie samej sceny, przy starcie albo w trakcie rysowania, kończy się tak samo i nie psuje reszty ekranu. Scena nie ponawia wtedy próby co klatkę, tylko przy następnym wejściu na ekran wyprawy.
    - Każde przejście w ten stan zostawia jeden wiersz w konsoli przeglądarki, z przyczyną i bez danych gracza (reguła „Hiding a failure” w `guidelines/coding.md`, D-252).
    - Przeglądarka, która rysuje bez karty graficznej, dalej umie rysować, więc gracz dostaje w niej scenę.
12. Nieruchomy obraz pokazuje ten sam las co nowa scena: te same drzewa w tych samych miejscach i tej samej wielkości, w pełnym świetle i bez odcienia passy. Światło daje tylko scena, więc w pliku nie ma cieni, mgły, poświaty ani rozmycia (D-315); nie ma w nim też rekwizytów ani ogniska. To jeden plik dla obu rozmiarów sceny. Zastępuje dzisiejszy `forest-scene.png`, który też jest w pełnym świetle i bez cieni.
13. Zanim obrazki sceny się wczytają, w jej miejscu stoi ten sam nieruchomy obraz, bez zdania. Las nie przesuwa się, gdy scena go zastępuje, a gracz nigdy nie widzi pustego miejsca.
    - Gdy któryś obrazek się nie wczyta, gra raz ponawia pobranie brakujących. Dopóki to trwa, zdania nie ma.
    - Gdy i to się nie uda, gracz widzi to, co w punkcie 11: nieruchomy las i zdanie, a w konsoli zostaje wiersz. Przy następnym wejściu na ekran wyprawy gra próbuje wczytać obrazki jeszcze raz.
    - Gdy obrazki są już wczytane, po powrocie na ekran wyprawy od razu stoi scena; nieruchomy obraz nie miga.
14. Okno końca wyprawy otwiera się jak dziś, po efekcie śmierci albo rozwiązania. Otwiera się od razu, gdy efekt nie może się skończyć: gdy scena została ukryta w jego trakcie, gdy przeglądarka jej nie rysuje albo gdy obrazki jeszcze się nie wczytały. Scena, która potem wraca, pokazuje ostatni obraz tej chwili i nie odgrywa efektu drugi raz.
15. Scena sama czyta ustawienie ograniczonego ruchu i trzyma się go, jak podaje D-317. Gdy czas stoi, a nic się na scenie nie zmienia, i gdy sceny nie widać, scena nie rysuje kolejnych klatek.
    - Jedną klatkę rysuje jednak zawsze, gdy zmieni się to, co ma być widać: po odzyskaniu rysowania, po wczytaniu obrazków, po zmianie rozmiaru lub układu, po „Restart” i po wczytaniu gry, także w pauzie.
    - Dojścia i efekty biegną według czasu, nie według liczby narysowanych klatek. Po przerwie w rysowaniu postać stoi tam, gdzie powinna być teraz, a efekt, który w tym czasie minął, przepada.
16. Stara scena znika z kodu: jej elementy, reguły i animacje CSS oraz testy, które sprawdzają je zamiast wymagania. Nowa scena nie opiera się na żadnym ukrytym elemencie starej (w próbie takie elementy mówiły, kiedy kończy się dojście i chwila). Zostaje to, czego używają inne miejsca: animacja klatek w pasku Siedziby i na ekranie Postać, obrazki postaci na kartach i wiersz ciała.
17. Testy automatyczne sprawdzają to, co scena ma pokazać: kto gdzie stoi, która klatka ruchu, kiedy kończy się chwila i co widać, gdy rysowania nie ma. Wygląd ogląda agent w prawdziwej przeglądarce, a ten sam obraz tej samej chwili dostaje na tym samym komputerze, zatrzymując zegar przeglądarki narzędziem, którym ją prowadzi. Gdy zatrzymanie zegara nie zatrzymuje sceny, wykonawca wraca z pytaniem i nie dodaje do gry żadnego przełącznika.
    - Dowodem karty graficznej jest nazwa, którą podaje płótno samej gry, odczytana narzędziem prowadzącym przeglądarkę. Nazwa rysowania programowego (SwiftShader, llvmpipe, Microsoft Basic Render Driver) dowodem nie jest.
    - Gdy przeglądarka na komputerze wykonawcy nie używa karty graficznej, wygląd zostaje niesprawdzony: wykonawca wraca z tym i nie scala.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 77-81 — Acceptance criteria

### Acceptance criteria

- Po scaleniu gra jest grywalna na każdej mapie: scena nigdzie nie jest pusta i żadna czynność nie traci obrazu, który ma dziś. Wykonawca sprawdza to przed scaleniem. Źródło: dziennik zmian planu, 2026-12-23, „każde zadanie zostawia po scaleniu grę grywalną: bez pustej sceny i bez czynności, której obraz znika do następnego zadania”.
- Postać nie zostaje w pół drogi, a chwila nie zostaje niedokończona. Źródło: ryzyko nazwane w definicji przy wpisie „What draws the scene of a map run?” („its removal may bring stuck walks and unfinished moments”).
- Prośba o scalenie zawiera dowód, że zrzuty pokazują scenę narysowaną przez kartę graficzną, a nie programowo, i że na jej miejscu nie stoi nieruchomy obraz. Zrzuty są w układzie komputera i przy obszarze strony szerokości 360 px, w przeglądarce na komputerze wykonawcy; telefon Mariusza nie jest do tego potrzebny. Źródło: odpowiedź na Q3 i werdykt 3 krytyki pierwszej rundy.

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 373-377 — Settled by the orchestrator after the review of the spec

### Settled by the orchestrator after the review of the spec

- **Wording of D-315 for the flying icon** (the day's advisor for the human, 2026-12-23, as approved in the definition of project 5): „The badge over the character's head, the plaques of a discovery and the icon that flies to the character after a gathering, on its plaque, stay outside them on their solid `panel` background (D-320, D-322, D-365), and so do the specks of light after a completion and the frost on the edges of the frame, which keep their own colours; the cold layer after a death of cold (D-322) lies over the light, under the frost.” The rest of the new D-315 stays as the frozen task quotes it. Today's D-315 says the opposite of the icon in its *Verification* and *Rationale* too: both are corrected. In *Rationale*: the signs the player reads, the flying icon on its plaque among them, keep their colours; in *Rejected*: the flying icon in the light, as before — its plaque takes the hue of the light.
- **Trees** (the advisor, on the picture of the layout): in the designer's layout they stand too evenly and almost symmetrically, with a big pine at each edge. The maker places them a little irregularly, within every condition of decision 5; no second showing is needed.
- **The request** shows the finished scene beside the screenshot of the trial.

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 379-387 — Left to the maker

## Left to the maker

- The number, places and mirroring of the trees, within the conditions of decision 5 and near the shown picture: a wall with no wide gap, the tallest pines at the sides, sky above every crown. The new places of plaques and specks.
- Every colour and strength of light, sky, fog, shadow, glow, blur, dust, specks and frost, within decision 7; the way of toning the picture before the tint; the direction of the sun; the kind and sharpness of shadows.
- How relief is given to flat pictures, if at all, as long as no pixel moves.
- What a factory of a screen uses when a test gives it no host.
- The names of new files, tokens and functions, and the order of the work in slices.
- How the text of the MIT licence reaches the players: a separate text file in the served output, taken at build time from the installed package beside the fonts' `OFL.txt`, with its test. Only its name is open.
- Which checks run in the browser beside those named here. At least: every action and moment on each map that has it, both archetypes, both sizes, loss and regain through `WEBGL_lose_context` with the picture afterwards equal to the one before, blocked pictures with and without a successful retry, reduced motion, and a return from another screen.

