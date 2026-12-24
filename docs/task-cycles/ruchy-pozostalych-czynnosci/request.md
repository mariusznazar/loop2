**State: ready** — two items below wait for your answer, and neither holds back the merge.

## What you will see

Every action outside a fight and gathering now has a movement of its own and a thing in the hand: the four ways of travelling, throwing away, the four actions at the campfire, lighting and striking a thing, eating, dressing a wound, putting on, making, repairing, sharpening, patching and the three spells. At the campfire the character faces the fire. At the right edge it faces right, and at the three actions of walking it walks on in place.

The mage:

![Every action in motion, the mage](https://github.com/mariusznazar/screenshots/blob/a6a7301cb9020bf88255f220d940ec93502ef545/loop2/ruchy-pozostalych-czynnosci/mag-czynnosci.png?raw=true)

The craftsman:

![Every action in motion, the craftsman](https://github.com/mariusznazar/screenshots/blob/a6a7301cb9020bf88255f220d940ec93502ef545/loop2/ruchy-pozostalych-czynnosci/rzemieslnik-czynnosci.png?raw=true)

The way to the right edge and walking in place:

![Walking to the right edge and on in place](https://github.com/mariusznazar/screenshots/blob/a6a7301cb9020bf88255f220d940ec93502ef545/loop2/ruchy-pozostalych-czynnosci/chodzenie-przy-brzegu.png?raw=true)

Two agents that had not made the movements looked at them in phone size without captions, named each in their own words and only then got the list of actions.

- First look, all actions: 19 of 21 matched rightly on each character, three of them by elimination; making and repairing were swapped. The second character was looked at after the first, so its result is not independent.
- After corrections, second look, the ten changed ones: 7 of 10 matched rightly. Walking to a place was taken for exploring, lighting the campfire for walking to a place, repairing for sharpening.
- After that, walking to a place, lighting the campfire, putting on and lighting a thing were redrawn once more. Nobody but their author has judged them in this final form.

How the glowing things look at night was not checked: the new landscapes are not on the main branch yet, so the landscape task checks it.

### Underneath

The movements and the things are data in files of their own; the scene's code learnt only which way a place turns the character, and a new test fails when an action has no movement or thing of its own.

## For you to decide

### Needed from you

none

### Fix or let through

1. Walking in place: does it look strange? A player sees it through most of "wander", "go to" and "go to the campfire": the character stands at the right edge and walks while the background does not move (the third picture above). Keeping it costs nothing today and undoing it later is one small correction. Changing it so that the character reaches the edge and stops costs one correction with its review; then nothing shows that it walks, and undoing that is another such correction. I recommend keeping it, since standing still would hide that the character walks. The weak point: it was judged only by agents, and a player may read it as running into a wall. Keep it, change it in this request, or make a task of it?
2. Some actions can be taken for others. A player who reads no captions may read repairing as sharpening, the spell that lights a thing as raising an ordinary torch, and the spyglass covers most of the craftsman's face while exploring; walking to a place, lighting the campfire and putting on were redrawn after the last look without names. Letting it through costs nothing now, and a movement can be changed later at the price of one correction. Another round in this request costs about an hour of an agent, a review and no certainty that the next reader sees more; undoing it, nothing. A task of its own costs a later session. I recommend letting it through and judging the movements in the game. The weak point: three of them were never read by anyone but their author in their final form. Let it through, fix in this request, or make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. When the campfire is lit by the spell, the small flame floats just past the fingers and not straight over the palm: over a low hand it lay on the face.
4. The written rule of the scene says the thing is held in the hand. After putting on, the belt is round the waist, and while the campfire is built the laid stones lie on the ground by the hand. The cycle read the rule as still true, since it is set against things that stand beside the character, and did not reword it.
5. A creature that attacks turns the character toward itself before the place does, so the character never shows its back to the wolf.
6. The cycle added an example pair to the written rule of the scene: a new action at a furnace, working a bellows with both hands, complies; a new action holding the maker's hammer in another colour does not.

## Cost

About 4 h 30 min of agents' work, 54 million tokens, 51 million of them read from the cache: Opus 5.6 for the agents, Sonnet 5.6 for the orchestrator. Two rounds of fixes after review. Table of the stages: written and linked after the record is committed.

On your computer: while stopping the page of drawings, the author picked a wrong process by its port and asked Windows to force-stop the SSH server service. Windows refused, and the service was checked and still runs. A first reviewer was stopped by the cycle because it waited on a permission to delete a directory; nobody granted it, and it was replaced.

Directories of earlier tasks were not examined, since the cycle was told only to read them.

## How to merge

Merge with a merge commit, so that the link to the record stays valid. The cycle of the fight shown blow by blow copied the put-on movement and three pictures from this branch; whichever of the two merges second removes the doubled copy.

The foundation has waited for a review through 137 merges since the tag of the last review. The review is the skill `the-way-review-foundation`, started in a session in this repository; the backlog already holds its task, "Przegląd fundamentu loop2". Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — dwa punkty niżej czekają na Twoją odpowiedź i żaden nie wstrzymuje scalenia.

## Co zobaczysz

Każda czynność poza walką i zbieraniem ma teraz własny ruch i rzecz w ręce: cztery czynności drogi, wyrzucanie, cztery przy ognisku, zapalanie i krzesanie rzeczy, jedzenie, opatrywanie, zakładanie, wytwarzanie, naprawa, ostrzenie, łatanie i trzy czary. Przy ognisku postać stoi przodem do ognia. Przy prawym brzegu patrzy w prawo, a przy trzech czynnościach drogi idzie dalej w miejscu.

Obrazy w ruchu (mag, rzemieślnik, droga do brzegu i chodzenie w miejscu) są wyżej, w części angielskiej.

Dwaj agenci, którzy tych ruchów nie robili, obejrzeli je w wielkości telefonu bez napisów, nazwali własnymi słowami i dopiero potem dostali listę czynności.

- Pierwszy ogląd, wszystkie czynności: na każdej postaci dobrze dopasowane 19 z 21, w tym trzy przez eliminację; „Wytwórz” i „Napraw” zamienione miejscami. Drugą postać oglądano po pierwszej, więc jej wynik nie jest niezależny.
- Po poprawkach drugi ogląd dziesięciu zmienionych: dobrze 7 z 10. „Idź” wzięte za „Eksploruj”, „Zapal — ognisko” za „Idź”, „Napraw” za „Naostrz”.
- Potem „Idź”, „Zapal — ognisko”, „Załóż” i „Zapal” narysowano jeszcze raz. W tej ostatecznej postaci ocenił je tylko ich autor.

Jak świecące rzeczy wyglądają nocą, nie sprawdzono: nowych krajobrazów nie ma jeszcze na głównej gałęzi, więc sprawdza to zadanie o krajobrazach.

### Pod spodem

Ruchy i rzeczy to dane w osobnych plikach; kod sceny dostał tylko wiedzę, w którą stronę miejsce obraca postać, a nowy test nie przechodzi, gdy czynność nie ma własnego ruchu albo rzeczy.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić albo przepuścić

1. Chodzenie w miejscu: czy wygląda dziwnie? Gracz widzi je przez większość „Wędruj”, „Idź” i „Idź — ognisko”: postać stoi przy prawym brzegu i idzie, a tło się nie przesuwa (trzeci obraz wyżej). Zostawienie nie kosztuje dziś nic, a cofnięcie później to jedna mała poprawka. Zmiana na „dochodzi do brzegu i staje” to jedna poprawka z przeglądem; wtedy nic nie pokazuje, że postać idzie, a powrót to kolejna taka poprawka. Polecam zostawić, bo stanie ukryłoby drogę. Słaby punkt: oceniali to tylko agenci, a gracz może to odczytać jak bieg w ścianę. Zostawić, zmienić w tym PR czy zrobić z tego zadanie?
2. Część czynności można pomylić. Gracz bez napisów może wziąć „Napraw” za ostrzenie, „Zapal” za uniesienie zwykłej pochodni, a przy „Eksploruj” luneta zasłania większość twarzy rzemieślnika; „Idź”, „Zapal — ognisko” i „Załóż” przerysowano po ostatnim oglądzie. Przepuszczenie nie kosztuje teraz nic, a ruch da się później zmienić jedną poprawką. Kolejna runda w tym PR to około godziny pracy agenta i przegląd, bez pewności, że następny oglądający odczyta więcej; cofnięcie nic nie kosztuje. Osobne zadanie to późniejsza sesja. Polecam przepuścić i ocenić ruchy w grze. Słaby punkt: trzech z nich w ostatecznej postaci nie odczytał nikt poza autorem. Przepuścić, poprawić w tym PR czy zrobić zadanie?

### Przyjmujesz przez scalenie

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, napisz który.

3. Przy zapalaniu ogniska czarem płomyk wisi tuż za palcami, a nie prosto nad dłonią: nad nisko trzymaną dłonią leżał na twarzy.
4. Zapisana reguła sceny mówi, że rzecz trzyma się w ręce. Po „Załóż” pas jest wokół pasa postaci, a przy układaniu ogniska położone kamienie leżą na ziemi przy dłoni. Cykl uznał, że reguła dalej jest prawdziwa, bo przeciwstawia rzecz w ręce rzeczom stojącym obok postaci, i jej nie zmienił.
5. Atakujące zwierzę obraca postać ku sobie, zanim zrobi to miejsce, więc postać nie pokazuje wilkowi pleców.
6. Cykl dopisał do reguły sceny parę przykładów: nowa czynność przy piecu, z pracą miechem obiema rękami, spełnia ją; nowa czynność z młotkiem od „Wytwórz” w innym kolorze — nie.

## Koszt

Około 4 h 30 min pracy agentów, 54 miliony tokenów, z czego 51 milionów z pamięci podręcznej: Opus 5.6 dla agentów, Sonnet 5.6 dla orkiestratora. Dwie rundy poprawek po przeglądzie. Tabela etapów: link po zapisaniu zapisu cyklu, w części angielskiej.

Na Twoim komputerze: przy zatrzymywaniu strony z rysunkami autor po porcie wskazał zły proces i poprosił Windows o wymuszone zamknięcie usługi serwera SSH. Windows odmówił, usługa została sprawdzona i działa. Pierwszego recenzenta cykl zatrzymał, bo czekał na zgodę na skasowanie katalogu; zgody nikt nie dał i zastąpił go nowy.

Katalogów wcześniejszych zadań nie sprawdzano, bo cykl miał je tylko czytać.

## Jak scalić

Scal commitem scalającym, żeby link do zapisu cyklu nie przestał działać. Cykl walki cios po ciosie skopiował z tej gałęzi ruch „Załóż” i trzy obrazki; kto scala drugi, usuwa zdublowaną kopię.

Fundament czeka na przegląd od 137 scaleń od tagu ostatniego przeglądu. Przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium; zadanie na niego jest już w backlogu: „Przegląd fundamentu loop2”. Nic w tym PR na niego nie czeka.

</details>

## Technical changes

- The change in c1ed0ee2: 21 movements in `src/browser/sim/data/movements-doings.ts`, their things in `things-doings.ts`, the shared stances in `movement-legs.ts`, the side of a place in `scene.ts`, `scene-actions.ts`, `scene-memory.ts`, `scene-timeline.ts`, a new test `tests/view/doing-movements.test.mjs`, pictures `assets/sprites/held-*.png`.
- Corrections after the looks without names: 35fbbad6, ec174e92.
- The fix for the Minor findings of the review: 5ddc963d. The return step: efd4d5cc; the fix of its blocking finding, the second copy of the scene art skill: 4f0484da.
- The merge of the target branch: 15361099, without conflict.

## Checks

- The final gate is the CI run on the last head: written here once it ends.
- The agents' focused checks passed on their last runs (build, view and sim tests, quality, eight invariant tests, the tests of agent workflow, lint, format, foundation and instruction checks). One of the skill's tests failed at efd4d5cc and passes at 4f0484da.
- `npm test`, `tests/browser/` and `tests/balance` were not run on this computer, for lack of memory.
- Tests failing before the change: none (the CI run of request 252, whose tree the base holds).
- Walked in the running game: every movement on both characters in both scene sizes, with reduced motion, and on the drawings page. After the last fix of the lighting of a thing the drawings page was not looked at again.
- The form check and the checks of the record: written here after the record is committed.

## Foundation entries

- D-720, the scene shows each action outside a fight and gathering by its own movement and held thing, faces the campfire or the edge and walks on in place: `row 1`, `row 2`, `row 3`, `projected`, and `the cycle's` for the added pair:
  - complies: a new action at a furnace, at which the character stands bent and works a bellows with both hands
  - violates: a new action whose held thing is the hammer of „Wytwórz” in another colour
- The invariant `scene-picture-coverage`, every such action names a movement and a held thing no other names: `projected`; its tests are new.
- D-318, the reasons no longer say that the scene holds no picture of making and dressing: `projected`.
- D-373, the smaller flame is made from the frames of the full flame: `projected`.

## Minor findings

- The texts say the second drawing of a held thing may show another state for a thing never held aslant, and the unlit branch is both drawn aslant and unlit. The reviewer's words: "The three texts allow another state in `slanted` only for a thing never held aslant. The branch of „Zapal” breaks this". Places: `src/browser/sim/data/figures.ts:73`, `src/browser/sim/data/things-doings.ts:3-5`, `.claude/skills/loop2-scene-art/SKILL.md:272`. It changes nothing in the game.

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** every action outside a fight and gathering gets its own movement and thing; plan item `ruchy-pozostalych-czynnosci` of the fifth project; the task document of 2026-12-24.
- **Process pin:** `49639a42`.
- **Spec:** none; the task and its settlements leave no open design choice.
- **Route:** one author without a plan, two looks without names, review of the whole change and of its fix, return step, its review and fix.
- **Plan:** none.
- **Choices:** 5 others, in the record's questions table.
- **Blocking findings left:** none.
- **Record:** linked after the commit.
