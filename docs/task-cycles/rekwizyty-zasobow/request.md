**State: ready** — one item waits for your answer: a few moments of the game were not looked at in the browser.

## What you will see

Every resource of a map now has its own thing standing in the scene. Fibre, stone, mushroom and herb get new drawings; sticks, the berry bush and moss keep theirs. The scene shows the things of the resources the map has, and no others. The character walks to the thing it gathers and bends facing it; the icon of the gathered piece flies from that thing, and the dust of a miss stands at it.

![the four new drawings with the three present ones, the mage and the dust, at both sizes](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/cztery-rysunki.png?raw=true)

A map with two resources, and one with six, on a computer:

![a map with berry and stick](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/komputer-2-skraj-lasu.png?raw=true)
![a map with six resources](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/komputer-5-las-jar.png?raw=true)

The other maps on a computer:

![berry alone](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/komputer-1-pustkowie.png?raw=true)
![berry, fibre, moss, stick](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/komputer-3-las.png?raw=true)
![berry, herb, mushroom, stick, stone](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/komputer-4-zbocze.png?raw=true)

The five maps on a narrow phone:

![phone, berry alone](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/telefon-1-pustkowie.png?raw=true)
![phone, berry and stick](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/telefon-2-skraj-lasu.png?raw=true)
![phone, four resources](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/telefon-3-las.png?raw=true)
![phone, five resources](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/telefon-4-zbocze.png?raw=true)
![phone, six resources](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/telefon-5-las-jar.png?raw=true)

Each new thing before a miss and under its dust, and both characters gathering the four new resources:

![each new thing before a miss and under the dust](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/kurz-przy-rzeczach.png?raw=true)
![the mage and the craftsman gathering the four new resources](https://github.com/mariusznazar/screenshots/blob/a3afa82b92bf5699818d3661e1fa6f0dd75ac2ca/loop2/rekwizyty-zasobow/zbieranie-mag-i-rzemieslnik.png?raw=true)

### Underneath

The game's data now give each of the seven resources a picture, a place and the side from which the character comes. The rules of the game, the saved game and the balance do not change.

## For you to decide

### Needed from you

none

### Fix or let through

1. A fight, a met character, the sparks after a solved map and the campfire next to the new things were not looked at in the browser; reduced motion, other browsers and a real phone were not tried either. If one of them looks wrong, a player sees it when playing: for instance a creature standing over a new thing. Looking now costs a browser session, and a round of correction if something is off; undoing it, nothing. Making a task of it leaves it unseen until that task; undoing it, nothing. Letting it through costs nothing today; a fault found later is a separate correction. I recommend letting it through, since automatic tests hold that no thing overlaps the campfire and a creature already covers the campfire today. Its weak point: no test judges how a fight looks beside the new things. Look now, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. Start the game and send a character to a map with many resources.
   2. Watch one fight: the creature and the things beside it should read clearly.
   3. Light a campfire there: it should not cover or merge with any thing.
   4. Wait until the map is solved: the rising sparks should not make a thing unreadable.

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. I drew the four new things without waiting for your choice; fibre is a clump of dry grass, because a sheaf and a flax plant read as other things. You can have any of them redrawn later.
3. Each of the seven things has a place of its own, so the left half of the scene is close: while the character gathers fibre it hides the moss almost whole, while it gathers stone it hides most of the sticks, and standing at the campfire it hides most of the stone. The thing being gathered stays visible. Sharing one place for fibre and stone, which the task allowed for a narrow phone, was not needed.
4. The written rules of the game gain that the game's data name a thing for each resource, entering the game together with the resource.
5. The rule about where the character walks now gives as examples that eating a mushroom leaves it where it stands, in place of two older examples about gathering that the change turned around.
6. The rule about where pictures come from now covers the four drawings made for the game, with an example of each side.
7. The rule about who picks drawings now says the maker draws a thing that has no picture, with an example of each side. You have not confirmed that sentence yet.
8. The rule about what the scene shows states that only the things of the map's resources stand in it; one other sentence of it, about the tint of the light, was shortened without changing its meaning.
9. The test that checks every picture is credited to its pack now also accepts the game's own drawings.

## Cost

About 1 hour 20 minutes of agents' work; the author and the reviewer worked on Claude Opus 5.6, the coordinating session on Claude Sonnet 5.6. One review of the whole change and one review of its small fix. The table of stages with the tokens is in the record linked below. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them.

## How to merge

Merge the drawings page first, then this one, with a merge commit, which keeps the link to the record. The foundation has waited for a review through 123 merges since the last one; the task "Przegląd fundamentu loop2" already stands in your backlog, and nothing here waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe do przeglądu** — na Twoją odpowiedź czeka jedna sprawa: kilku momentów gry nie obejrzano w przeglądarce.

## Co zobaczysz

Każdy zasób mapy ma teraz w scenie własną rzecz. Włókno, kamień, grzyb i zioło dostają nowe rysunki; patyki, krzak z jagodami i mech zostają. Scena pokazuje rzeczy tych zasobów, które mapa ma, i żadnych innych. Postać podchodzi do tego, co zbiera, i schyla się zwrócona do tej rzeczy; ikona zebranej sztuki wylatuje od niej, a kurz po chybieniu staje przy niej. Zrzuty są wyżej.

### Pod spodem

Dane gry podają teraz dla każdego z siedmiu zasobów rysunek, miejsce i stronę, z której postać podchodzi. Zasady gry, zapis i balans się nie zmieniają.

## Do Twojej decyzji

### Potrzebne od Ciebie

nic

### Poprawić albo przepuścić

1. W przeglądarce nie obejrzano walki, spotkanej postaci, drobinek po rozwiązaniu mapy ani ogniska obok nowych rzeczy; nie sprawdzono też ograniczonego ruchu, innych przeglądarek i prawdziwego telefonu. Jeśli któreś wygląda źle, gracz zobaczy to w grze, na przykład zwierzę stojące na nowej rzeczy. Obejrzenie teraz kosztuje sesję w przeglądarce i rundę poprawek, gdy coś nie gra; cofnięcie nic nie kosztuje. Osobne zadanie zostawia to nieobejrzane do czasu jego zrobienia; cofnięcie nic nie kosztuje. Przepuszczenie nic dziś nie kosztuje, a błąd znaleziony później to osobna poprawka. Radzę przepuścić, bo testy pilnują, że nic nie zachodzi na ognisko, a zwierzę zasłania ognisko już dziś. Słaby punkt: żaden test nie ocenia, jak walka wygląda obok nowych rzeczy. Obejrzeć teraz, zrobić z tego zadanie czy przepuścić?
   Kroki sprawdzenia ręcznie, a wynik napisz jako uwagę:
   1. Uruchom grę i wyślij postać na mapę z wieloma zasobami.
   2. Obejrzyj jedną walkę: zwierzę i rzeczy obok powinny być czytelne.
   3. Rozpal tam ognisko: nie powinno zasłaniać żadnej rzeczy ani się z nią zlewać.
   4. Poczekaj na rozwiązanie mapy: unoszące się drobinki nie powinny zamazać żadnej rzeczy.

### Przyjmujesz scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie odpowiada, napisz który.

2. Cztery nowe rzeczy narysował wykonawca bez czekania na Twój wybór; włókno to kępa suchej trawy, bo snopek i len czytały się jak co innego. Każdą można potem przerysować.
3. Każda z siedmiu rzeczy ma własne miejsce, więc po lewej jest ciasno: przy zbieraniu włókna postać zasłania mech prawie w całości, przy kamieniu większość patyków, a stojąc przy ognisku większość kamienia. Zbierana rzecz zostaje widoczna. Wspólne miejsce dla włókna i kamienia, dopuszczone na wąski telefon, nie było potrzebne.
4. Spisane zasady gry zyskują zdanie, że dane gry nazywają rzecz każdego zasobu i wchodzi ona do gry razem z zasobem.
5. Zasada o tym, dokąd idzie postać, ma teraz przykład, że jedzenie grzyba zostawia ją w miejscu, zamiast dwóch starszych przykładów o zbieraniu, które ta zmiana odwróciła.
6. Zasada o pochodzeniu rysunków obejmuje cztery rysunki zrobione dla gry, z przykładem po obu stronach.
7. Zasada o tym, kto wybiera rysunki, mówi, że rzecz bez obrazka rysuje wykonawca, z przykładem po obu stronach. Tego zdania jeszcze nie potwierdziłeś.
8. Zasada o tym, co pokazuje scena, mówi, że stoją w niej tylko rzeczy zasobów mapy; jedno inne jej zdanie, o odcieniu światła, skrócono bez zmiany znaczenia.
9. Test pilnujący, że każdy rysunek ma wskazaną paczkę, przyjmuje teraz także własne rysunki gry.

## Koszt

Około 1 godz. 20 min pracy agentów; autor i recenzent na Claude Opus 5.6, sesja koordynująca na Claude Sonnet 5.6. Jeden przegląd całej zmiany i jeden przegląd drobnej poprawki. Tabela etapów z tokenami jest w zapisie pod linkiem niżej. Katalogi wcześniejszych zadań dalej stoją, bo skrypt nie mógł stwierdzić, że są zbędne; nic tu na nie nie czeka.

## Jak scalić

Najpierw scal stronę przeglądu, potem tę prośbę, commitem scalającym, który zachowuje link do zapisu. Fundament czeka na przegląd od 123 scaleń; zadanie „Przegląd fundamentu loop2” stoi już w Twoim backlogu i nic tu na nie nie czeka.

</details>

## Technical changes

- Four still drawings of the game's own, each its own commit, in `fc01967f`.
- `47ebf78c`: `SCENE_PROPS` in `src/browser/sim/data/scene.ts` holds a picture, a place and a side for each of the seven resources; the view reads it for the walk, the facing, the icon and the dust, and the case with no prop is gone. Tests in `tests/view/scene-props.test.mjs` hold the limits of the places.
- `a95b5b4d`: the foundation entries, `README.md` and both copies of the `loop2-scene-art` skill.
- `6f1d4f39`: the fix of the three Minor findings of the review, comments only.
- Merge commits bring in the branch of the drawings page, whose changes are not part of this task, and `main`.

## Checks

- The final gate is the CI run on the last head of this request; its result is added here when the run ends. No full gate was run on the cycle's own system, on the head or on the base, because the start arguments forbid it.
- Focused Node tests of the view on the author's head: 3390 pass, 0 fail. Build and type check pass.
- Not run locally: the test of the container's list of pictures, which needs Docker; CI runs it.
- Own-work check of the author: a character at a prop does not hide the thing gathered; it passes.
- The walk in a real browser, with the scene drawn by an NVIDIA GeForce RTX 3070 Ti: all seven resources with the mage and the craftsman on a computer, the mage at 360 px, the flight of the icon and the dust at the four new things, a map run saved before the change. Every case looked at was right. Screenshots are above.
- The criterion on the landscapes of task 3 was not exercised: they are not merged.
- Brown dust against the new things: the median contrast runs from 1.44 (herb, the lowest) to 3.05; all four are seen.
- The author once opened a browser with 5.7 GB of memory free, below the 6 GB limit given to it, and closed it after one sign-up.
- Directories of earlier tasks left standing by the script: krajobrazy-map (task/krajobrazy-map), ruch-osobno-od-rysunku, serwer-i-kopie, skutki-w-walce-i-czary, skutki-w-walce-i-czary-fundament, strona-przegladu-rysunkow, testy-karty-i-python with its base copy, testy-w-przegladarce, tury-walki-z-gory, wlasny-mag-i-wilk, wytwarzanie-rzemieslnika: uncommitted changes, commits not on the remote, or no merge seen.

## Foundation entries

- D-316 (the cycle's): the scene shows the props of the resources the map holds, and no others.
- D-318 (the cycle's): the character walks to the prop of what it gathers. Added: complies "„Zjedz — Grzyb” leaving it where it stands"; violates "a mage walking to a prop for „Zjedz — Grzyb”".
- D-364 (projected): the character always faces the prop it gathers from.
- D-365 (projected): the icon of a gathered thing always flies from the prop.
- D-366 (projected): the dust of a miss always stands at the prop.
- D-271 (the cycle's): things no pack gives are drawn for the game. Added: complies "the mushrooms of the scene drawn from nothing for the game, in the outline and the few colours the pack's things have"; violates "the prop of a resource traced from the picture of a pack the game does not use, with its colours changed".
- D-415 (the cycle's): the maker draws a thing with no picture, and the merge does not wait. Added: complies "the prop of a new resource drawn by its maker, merged with its picture in the request and redrawn later because the human asked for it"; violates "a new resource held back from the merge until the human picks its prop".
- D-720 (the cycle's, new): the game's data name the prop of each resource, which enters the game together with it.
- `scene-picture-coverage` (projected): every resource names a picture for the scene that no other resource names.
- `sprite-credits` (the cycle's): the pack is checked for a file that comes from a pack; its test in `tests/view/icons.test.mjs` changed with it.

## Minor findings

none

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** the plan item rekwizyty-zasobow of project 5; the task document accepted 2026-12-23; the definition at fingerprint 6bef9e63.
- **Process pin:** `49639a422dcbe4d2b8e4b1ed68c20b922b8250ad`.
- **Spec:** none; no open design choice.
- **Route:** one author without a plan.
- **Plan:** none.
- **Choices:** the cycle's choices are in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added by a commit of this branch; the link follows.
