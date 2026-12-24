**State: ready** — the change is complete and reviewed; two questions below wait for your answer and do not hold the merge.

## What you will see

Each of the seven resources is now gathered in a movement of its own, on the mage and on the craftsman: the stick is picked up into the other arm, the berries are plucked with both hands, the moss is scraped on one knee, the fibre is pulled with the feet astride, the stone is lifted from a squat, the mushroom is twisted out near the ground and the herb is torn off and held up to the eyes. With „Zbierz” the character stays at its place. With „Obchód” it walks to the other side of the thing after each repeat and back. The creature that attacks, the one met, the glow, the badge, the flying icon and the fall follow the character to where it really is. With reduced motion it stands still.

![All seven resources in motion: „Zbierz” and „Obchód”, mage and craftsman](https://github.com/mariusznazar/screenshots/blob/e90d3799de0dada6295695d4a640bf28b8e7738f/loop2/zbieranie-kazdego-zasobu/zbieranie-w-ruchu.gif?raw=true)

![„Obchód” on a map with six resources and a burning campfire](https://github.com/mariusznazar/screenshots/blob/e90d3799de0dada6295695d4a640bf28b8e7738f/loop2/zbieranie-kazdego-zasobu/obchod-szesc-zasobow.png?raw=true)

![„Obchód” in the phone layout](https://github.com/mariusznazar/screenshots/blob/e90d3799de0dada6295695d4a640bf28b8e7738f/loop2/zbieranie-kazdego-zasobu/obchod-telefon.png?raw=true)

![A wolf attacks while the character stands across the sticks](https://github.com/mariusznazar/screenshots/blob/e90d3799de0dada6295695d4a640bf28b8e7738f/loop2/zbieranie-kazdego-zasobu/napasc-przy-patykach.png?raw=true)

![The wolf runs in through the character at the berry bush](https://github.com/mariusznazar/screenshots/blob/e90d3799de0dada6295695d4a640bf28b8e7738f/loop2/zbieranie-kazdego-zasobu/wilk-wbiega-przez-postac.png?raw=true)

![„Obchód” with reduced motion](https://github.com/mariusznazar/screenshots/blob/e90d3799de0dada6295695d4a640bf28b8e7738f/loop2/zbieranie-kazdego-zasobu/ograniczony-ruch.png?raw=true)

![„Zbierz” in the phone layout](https://github.com/mariusznazar/screenshots/blob/4d6a857e4ea2dee94ffb7d222772471b28b05ccf/loop2/zbieranie-kazdego-zasobu/zbierz-telefon.png?raw=true)

![The drawings page: the rows of the new movements](https://github.com/mariusznazar/screenshots/blob/4d6a857e4ea2dee94ffb7d222772471b28b05ccf/loop2/zbieranie-kazdego-zasobu/przeglad-rysunkow.png?raw=true)

### Underneath

The movements are data in a file of their own; where a gathering walks, the scene computes the character's place from time. The trial movement of the drawings page is gone.

## For you to decide

### Needed from you

none

### Fix or let through

1. What happens: when an animal attacks while the character stands on the far side of the berry bush during „Obchód”, the animal runs in from the right edge through the character for about a fifth of a second and then stands on its left. A player sees it at that bush. The product's decisions already accept this at the right edge; this change adds one more place where it shows.
   - Fix here: an animal that stands on the left runs in from the left edge. It changes an accepted decision and costs one correction with its review; undoing it, one more correction.
   - Make a task of it: fold it into the planned task of the fighting movements, which rewrites those sentences anyway; until then it stays visible; undoing it, nothing.
   - Let it through: costs nothing now; it can be fixed at any later time.
   I recommend the task, because the fighting task changes the same rule. Its weak point: until it merges, players see the overlap. Fix it in this request, make a task of it, or let it through? (Findings outside the task's scope, 1)
2. On the phone the name badge covers the tip of the mage's hat when the mage stands upright with the head back, mostly at the herb. The movement stays readable and the badge's place is older than this change. Make a task of it? (Findings outside the task's scope, 2)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. Answers taken for you by the day's advisor during the night, which you have not confirmed: with „Obchód” the character crosses to the other side and may cover a neighbouring thing or the fire; the movements differ by the whole body; the old bending pictures stay unused until a small later task; outside a fight a repeating movement keeps its own rhythm at every pace.
4. The herb is held at the forehead, not above the head as the task says: the drawn arm is too short, and a new arm drawing was left out.
5. While „Obchód” goes on, the icon of what was gathered flies to the character where it now is, not to where it stood.
6. The decision on where the effect of a gathering appears now says that with „Obchód” it appears where the character has got to (the old sentence became untrue). Gra pokazuje efekt tam, dokąd postać doszła.
7. The description of the check for where the character walks no longer speaks of bending; the binding sentence is unchanged.
8. The decision on how the scene shows actions got a pair of examples that agents will compare later changes with: a new movement that kneels and digs with both hands complies; the movement of the sticks a little slower, which a player takes for the sticks, does not.
9. The map of the product's parts lost one line: the drawings page no longer has pictures of its own from outside.
10. Tests that hold rules were changed: the cases of the trial movement and of copying the page's pictures left with the code, a case for a wrong picture address was added, a new test holds that no other resource or action uses a gathering movement, and a test that quotes the corrected decision quotes the new sentence.

## Cost

About 2 hours of agents' working time (30 minutes without waiting for tools), 47.5 million tokens, 44.5 million of them cached: the model claude-opus-5-6 35.6 million, claude-sonnet-5-6 11.9 million. One fix round after the review of the whole change, and a review of the return step. The table of stages is in the record.

## How to merge

Merge with a merge commit, so that the link to the record of the work keeps working. The foundation has waited for a review through 135 merges since the last one; the review is already on the backlog as „Przegląd fundamentu loop2” (skill `the-way-review-foundation`), and nothing here waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest skończona i przejrzana; dwa pytania niżej czekają na odpowiedź i nie wstrzymują scalenia.

**Co zobaczysz**

Każdy z siedmiu zasobów postać zbiera teraz własnym ruchem, i mag, i rzemieślnik: patyk odkłada na zgiętą rękę, jagody skubie obiema rękami, mech skrobie na kolanie, włókno ciągnie w rozkroku, kamień dźwiga z kucek, grzyb wykręca przy ziemi, a zioło zrywa i unosi do oczu. Przy „Zbierz” postać stoi w miejscu. Przy „Obchodzie” po każdym powtórzeniu przechodzi na drugą stronę rekwizytu i wraca. Atakujące zwierzę, spotkana postać, poświata, plakietka, lecąca ikona i upadek idą za postacią tam, gdzie naprawdę jest. Przy ograniczonym ruchu postać stoi. Animacja wszystkich ruchów i zrzuty są wyżej.

Pod spodem: ruchy są danymi w osobnym pliku, a miejsce postaci przy chodzeniu scena liczy z czasu. Ruch próbny ze strony przeglądu rysunków został usunięty.

**Potrzebne od ciebie**

brak

**Do twojej decyzji — do poprawienia albo przepuszczenia**

1. Gdy zwierzę atakuje, a postać stoi przy „Obchodzie” po drugiej stronie krzaka jagód, zwierzę wbiega od prawej przez postać (ok. jednej piątej sekundy) i staje po jej lewej. Zapisana decyzja już to dopuszcza przy prawej krawędzi; ta zmiana dodaje jedno takie miejsce.
   - Poprawić tutaj: zwierzę stojące po lewej wbiega od lewej. Zmienia przyjętą decyzję i kosztuje jedną poprawkę z przeglądem; cofnięcie to kolejna poprawka.
   - Zrobić zadanie: dołączyć do zadania o ruchach walki, które i tak przepisuje te zdania; do tego czasu nakładanie widać; cofnięcie nic nie kosztuje.
   - Przepuścić: dziś nic nie kosztuje, można poprawić później.
   Polecam zadanie, bo walka zmienia tę samą regułę. Słaby punkt: do jej scalenia gracze to widzą. Poprawić tutaj, zrobić zadanie czy przepuścić?
2. W układzie telefonu plakietka z imieniem zasłania czubek kapelusza maga, gdy stoi wyprostowany z odchyloną głową, głównie przy ziole. Ruch dalej da się odczytać, a miejsce plakietki jest starsze niż ta zmiana. Zrobić z tego zadanie?

**Przyjmujesz scalając** (jeśli któryś punkt nie pasuje, powiedz który)

3. Odpowiedzi przyjęte w nocy przez doradcę dnia, przez ciebie niepotwierdzone: przy „Obchodzie” postać przechodzi na drugą stronę i może zasłonić sąsiedni rekwizyt albo ognisko; ruchy różnią się całym ciałem; stare arkusze schylania zostają nieużywane do małego osobnego zadania; poza walką powtarzany ruch trzyma własny rytm przy każdym tempie.
4. Zioło postać unosi do czoła, nie nad głowę, jak mówi zadanie: narysowana ręka jest za krótka, a nowego rysunku ręki nie robiłem.
5. Gdy „Obchód” trwa dalej, ikona zebranej rzeczy leci do postaci tam, gdzie teraz jest.
6. Decyzja o miejscu efektu zbierania mówi teraz, że przy „Obchodzie” efekt pojawia się tam, dokąd postać doszła.
7. Opis sprawdzenia chodzenia postaci nie mówi już o schylaniu; wiążące zdanie bez zmian.
8. Decyzja o tym, jak scena pokazuje czynności, dostała parę przykładów: nowy ruch klęczący i kopiący obiema rękami jest zgodny; ruch patyka trochę wolniejszy, który gracz weźmie za patyk, nie jest.
9. Z mapy części produktu zniknęła jedna linia: strona przeglądu rysunków nie ma już własnych obrazków z zewnątrz.
10. Zmieniły się testy pilnujące reguł: przypadki ruchu próbnego i kopiowania obrazków strony usunięte razem z kodem, dodany przypadek złego adresu obrazka, nowy test, że ruchu zbierania nie używa żaden inny zasób ani czynność, a test cytujący poprawioną decyzję cytuje nowe zdanie.

**Koszt**

Ok. 2 godziny pracy agentów (30 minut bez czekania na narzędzia), 47,5 mln tokenów, w tym 44,5 mln z pamięci podręcznej. Jedna runda poprawek po przeglądzie i przegląd kroku końcowego.

**Jak scalić**

Scal commitem scalającym, żeby link do zapisu pracy działał. Fundament czeka na przegląd od 135 scaleń; przegląd jest już na liście zadań jako „Przegląd fundamentu loop2” i nic tutaj na niego nie czeka.

</details>

## Technical changes

- What the player sees comes from seven described movements in `src/browser/sim/data/movements-gathering.ts`, with the second spot of each prop (`across`) in `src/browser/sim/data/scene.ts` and `walksAcross` in the play of „Obchód”; `src/browser/view/scene-round.ts` computes the place on a round from time (commit `54486d4f`).
- The unused choice of a torso drawing by the legs' posture is removed from `figures.ts` and `scene-figure.ts`, and the trial movement of the drawings page with its picture (`54486d4f`).
- Fixes after review: the test of one movement per resource reads every play, the drawings build refuses an address outside `/sprites/`, the sentences on the effect's place and two smaller texts are corrected (`41e60ecb`, `d018ee62`).
- `8708a2dd` merges `main` with the split of the tests between four machines; it had no conflict and touches none of the reviewed code.

## Checks

- The final gate is the CI run on the last head of this request; its result is filled in here once it ends.
- On the agents' side, all focused checks passed (build, view and sprite tests, quality, types, focused invariants, foundation and instruction checks). One view run failed once on two cases of a test that still read the old shape of the torso drawing; the test was corrected.
- The full `npm test` was not run on this computer, for lack of memory.
- Tests failing before the change: none (the `tests` check of request 248, whose tree the base holds).
- Walked in the running game: the seven resources on both characters and both scene sizes, „Obchód” with six resources and a lit fire, attacks, reduced motion, the drawings page. Mutation testing not run: the change to the simulation is data only.
- Directories of earlier tasks left standing, since this cycle was told only to read other worktrees or they are not finished: galezie-nie-liczbowe, krajobrazy-map, nastepcy-dzisiejszych-rzeczy, podpowiedzi-bledow-programu, testy-karty-i-python (with its base copy), testy-na-kilku-maszynach, zaklinanie (not merged or uncommitted); rekwizyty-zasobow, ruch-osobno-od-rysunku, skutki-w-walce-i-czary, strona-przegladu-rysunkow, testy-w-przegladarce, wlasny-mag-i-wilk, wlasny-rzemieslnik-niedzwiedz-i-lis, wytwarzanie-rzemieslnika (merged, removable).

## Foundation entries

- D-364, the character repeats the movement of the resource and on „Obchód” crosses to the other side of the prop after each repeat: `row 1` (the sentence on crossing), the rest `projected`.
- D-710, gathering is described in the data and uses no sheet: `row 2`, the sentence on gathering `projected`.
- D-720, the scene tells „Zbierz” and „Obchód” apart by movement and prop, and a repeating movement keeps its beat outside a fight: `projected`; its pair of examples `the cycle's`:
  - complies: a new resource whose movement kneels and digs with both hands, unlike every other
  - violates: a new resource whose movement is that of the sticks at a beat a little slower, which a player takes for the sticks
- D-317, the movement of a gathering is no short effect and stands as a picture under reduced motion: `projected`.
- D-540, the character stands, runs and dies in its sheets and gathers in a described movement: `projected`.
- The invariant `scene-picture-coverage`, each resource has its own picture and its own movement of gathering: `projected`; its test is new in `tests/view/gathering-movements.test.mjs`.
- D-367, with „Obchód” the effect stands where the character has got to: `the cycle's`; the test quoting it in `tests/view/gear-words.test.mjs` quotes the new sentence.
- D-318, the description of its test no longer speaks of bending: `the cycle's`.
- Part map, `browser-view`: the trust-boundary line for the drawings page's own pictures is gone: `the cycle's`.

## Minor findings

none

## Findings outside the task's scope

1. An attacking animal runs through the character on the far side of the berry bush (the far spot at 256 in `scene.ts`, the run-in in `scene-timeline.ts`); D-316 accepts it at the right edge, and its binding sentence, rationale and verification speak of the right edge alone, so the task that rewrites the fight sentences has to widen all three.
2. On the phone the badge covers the tip of the mage's hat in the upright poses with the head back, mostly at the herb (the walk's report); the badge's position is older than this task.

## Course of the cycle

- **Task and sources:** plan item „zbieranie-kazdego-zasobu” of project 5 of loop2, its definition with fingerprint 6bef9e63.
- **Process pin:** `49639a42`.
- **Spec:** none; the task and its settlements leave no open design choice.
- **Route:** one author without a plan, review of the whole change and of its fix, return step and its review.
- **Plan:** none.
- **Choices:** in the record's questions table.
- **Blocking findings left:** none.
- **Record:** written and linked after the record's commit
