---
title: "Programy obozowe — program ze znakiem „obóz” i dwa programy przypisane każdej postaci"
status: draft
created: 2026-12-27
updated: 2026-12-27
tags: [zadanie]
related: ["the project's note", "the project's plan note", "the project's definition note", "the note of the next task"]
---

# Programy obozowe — program ze znakiem „obóz” i dwa programy przypisane każdej postaci

Status: ready for cycle
Project relation: plan item: plan_projektu_6_loop2.md — programy-obozowe
Defect introduced by: none

## Description

### Need

- Cel zadania, zaproponowany do planu: „Gracz pisze na liście programów także programy obozowe, oznaczone „obóz”, z czynności i warunków, które mają sens w obozie, i przypisuje każdej postaci osobno program na mapę i program obozowy; gra zapamiętuje oba, a przy programie obozowym mówi, że postacie jeszcze według niego nie pracują.”
- Dziś każdy program jest programem na mapę, a postać nie ma programu przypisanego na stałe: gra podpowiada ostatnio użyty (D-170).
- Bez tego zadania następne, „praca w obozie”, nie ma według czego kierować postacią.

### To do

1. **Dwa rodzaje programów.** Program jest „na mapę” albo obozowy. Rodzaj wybiera się przy zakładaniu: na ekranie Programy, zaraz za „Nowy program”, stoi „Nowy program obozowy”. Pojawia się, gdy gracz odkrył pierwszą czynność, która działa w obozie. Rodzaju się potem nie zmienia, a kopia ma rodzaj oryginału. Wszystkie dzisiejsze programy stają się programami na mapę.
2. **Lista programów.** Oba rodzaje stoją na jednej liście w kolejności zakładania, a przy nazwie programu obozowego stoi znak „obóz”. Nowy program obozowy nazywa się „Obóz”, a następne „Obóz 2” i dalej, pierwszym wolnym numerem.
3. **Nowy program obozowy** ma jedną grupę „Grupa 1” pod „Zawsze”, jak nowy program na mapę, a w niej regułę „Sytość poniżej 30 → Zjedz — jagoda”, którą można zmienić albo usunąć. Dopóki gracz nie odkrył jagody, „Sytości” i „Zjedz”, grupa jest pusta, a reguła nie dopisuje się później sama.
4. **Czynności do wyboru w programie obozowym:** „Zjedz”, „Zapal — ognisko”, „Skrzesaj — ognisko”, „Zasil” i „Wytwórz” z każdą rzeczą, która nie potrzebuje pieca. „Wytwórz — ognisko” nie ma, bo ognisko w obozie stoi od początku. „+ reguła” zaczyna od „Zawsze” i pierwszej odkrytej czynności z tej listy, a podpowiadanie czynności do warunku, które działa tylko w regule dopiero co dodanej, proponuje tylko czynności z niej. Czynności stoją w tych samych grupach wyboru co w programie na mapę: „Ogień”, „Żywność” i „Wytwarzanie”; grup bez czynności obozowej nie widać.
5. **Warunki do wyboru w programie obozowym:** „Zawsze”, „Sytość”, „Energia natury”, „Zapas” i „Czas palenia ogniska”, z zaprzeczeniami i łączeniem jak w programie na mapę. „Zapas” mówi tu o skrzynce, więc w edytorze programu obozowego nazywa się „Zapas w skrzynce” i przyjmuje liczby do 60, czyli do pojemności skrzynki. „Czas palenia ogniska” przyjmuje do 1440 minut, bo ognisko w obozie pali się znacznie dłużej niż na mapie.
6. **Plan wyprawy.** Program obozowy go nie ma i edytor go przy nim nie pokazuje.
7. **Odkrycia.** W programie obozowym, jak w programie na mapę, gracz wybiera tylko to, co już odkrył. Wyprawa, która akurat trwa, nie zawęża tego wyboru.
8. **Dwa przypisania na ekranie Postać.** W karcie na górze ekranu, nad zakładkami, stoją obok siebie, a na telefonie jedna pod drugą, listy „Program na mapę” i „Program w obozie”, na samym dole karty. Druga ma jako pierwszą pozycję „bez programu” i tak jest ustawiona, dopóki gracz czegoś nie wybierze. Oba wybory działają też wtedy, gdy postać jest na mapie albo w pętli: trwające przejście i pętla idą dalej ze swoją kopią programu.
9. **Jeden program na mapę w dwóch miejscach.** Lista „Program” w karcie „Wyślij na wyprawę” pokazuje to samo przypisanie, a zmiana w jednym miejscu zmienia drugie. Przypisanie zmienia się też wtedy, gdy postać rusza z programem na mapę albo w pętlę, gdy gracz przełącza ją na inny program w trakcie przejścia i gdy zapisuje kopię jako nowy program; dziś te same chwile zmieniają program podpowiadany. Postać, która nie ma przypisania, dostaje program podpowiadany jak dziś.
10. **Bez pomyłek między rodzajami.** Programu obozowego nie da się wybrać do wejścia na mapę, do pętli, do oceny na 12 ziarnach ani do przełączenia postaci w trakcie przejścia, a programu na mapę do obozu. Podpowiadany program też nigdy nie jest obozowy.
11. **Usuwanie i zaczynanie od nowa.** Usunięcie programu obozowego zostawia postacie, które go miały, „bez programu”, a po usunięciu programu na mapę postać dostaje podpowiadany jak dziś. Ostatni program na mapę zostaje na liście; programów obozowych może nie być wcale. „Zacznij od nowa” z polem „Programy” usuwa też programy obozowe i zostawia, jak dziś, jeden pusty program, na mapę.
12. **Zdanie dla gracza.** Dopóki „praca w obozie” się nie scali, pod listą „Program w obozie” i nad edytorem programu obozowego, na miejscu zdania „Zmiany tutaj nie dotykają przejścia na mapie {mapa}.”, stoi: „Postacie jeszcze nie pracują w obozie. Program zacznie działać po jednej z następnych zmian gry.”
13. **Zapis gry.** Rodzaj programu i oba przypisania wchodzą do nowej wersji zapisu. W starszym zapisie program na mapę bierze się z dzisiejszego podpowiadania, a program obozowy jest pusty. Gdy z zapisu nie da się odczytać żadnego programu na mapę, gra dokłada jeden pusty.

### Questions to settle

Rozstrzygnięte:

- Czy zadanie „praca w obozie” dzieli się na dwa?
  - Answer: Tak, najpierw programy obozowe, potem praca. Pole „Program w obozie” do drugiego scalenia mówi wprost, że postacie jeszcze według niego nie pracują.
  - Not chosen:
    - Jedno zadanie — bardzo duża prośba o scalenie, a błąd w doliczaniu wstrzymuje też ekrany.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27, „7 a”
- Które czynności działają w obozie?
  - Answer: Rozpalanie, dokładanie do ognia i wytwarzanie rzeczy bez pieca, a po odpowiedzi o jedzeniu także „Zjedz”; reszty nie da się wybrać.
  - Not chosen:
    - Także naprawa, ostrzenie, łatanie i zaklinanie — działają na to, co postać ma na sobie i w plecaku, a w obozie nie ma plecaka, więc każda wymaga osobnych zasad.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27, „8 a”
- Gdzie leżą programy obozowe?
  - Answer: Na jednej liście z programami na mapy, ze znakiem „obóz”; postać ma osobno przypisany program na mapę i program obozowy.
  - Not chosen:
    - Osobna lista programów obozowych — drugi ekran do pilnowania.
  - Source: Mariusz, 2026-12-26, „a; przy czym trzeba będzie jakoś postaci przypisywać program "map'owy" i program "obozowy"”, the project's plan note

Odpowiedzi z pełnej listy pytań; ich treść z wariantami: `.runs\refine-praca-w-obozie\pytania.md`, numery 3, 4 i 5:

- Czy postać z programem obozowym je sama, czy według reguły?
  - Answer: Według reguły „Zjedz”, jak na mapie. Nowy program obozowy ma od razu na górze regułę „Sytość poniżej 30 → Zjedz”, którą można zmienić albo usunąć. Postać bez programu dalej je sama.
  - Not chosen:
    - Każda postać je sama, a program mówi tylko, co robić — gracz nie wybiera, kto je co.
  - Source: Mariusz, 2026-12-27, przez doradcę dnia, „b”; gotowa reguła na start i postać bez programu: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27
- Czy obóz zostawia w skrzynce to, czego potrzebują wyprawy?
  - Answer: Domyślnie bez rezerwy: kto pierwszy, ten bierze, a „Zapas” czyta w obozie skrzynkę. Przy rzeczy w skrzynce, także przy jedzeniu, gracz może ustawić „zostaw co najmniej N”; to ustawienie wchodzi z zadaniem „praca w obozie”.
  - Not chosen:
    - Gra sama zostawia to, co stoi na listach „Zabierz” postaci w pętlach — nie widać, czemu postać głoduje obok jagód.
  - Source: Mariusz, 2026-12-27, przez doradcę dnia, „a + b”; połączenie obu wariantów i miejsce ustawienia: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27
- Gdzie gracz przypisuje postaci oba programy?
  - Answer: Na ekranie Postać stoją obok siebie „Program na mapę” i „Program w obozie”. Karta „Wyślij na wyprawę” pokazuje ten sam program na mapę, a zmiana w jednym miejscu zmienia też drugie.
  - Not chosen:
    - Na ekranie Postać tylko „Program w obozie” — przypisania są w dwóch różnych miejscach.
  - Source: Mariusz, 2026-12-27, przez doradcę dnia, „a”

- Czy szczegóły dopowiedziane w tym dokumencie są przyjęte: gotowa reguła tylko z jagodą, „Nowy program obozowy” i nazwy „Obóz”, „Zapas w skrzynce” do 60 i ognisko do 1440 minut, chwile zmiany przypisania, zdanie do czasu drugiego scalenia?
  - Answer: Tak, wszystkie, razem z siedmioma ustaleniami do fundamentu.
  - Not chosen:
    - Gotowa reguła na każde odkryte jedzenie — program jest dłuższy, a postać zjada też suszone jagody odłożone na wyprawę.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27, „„programy obozowe” w wersji db051d9cc836 przyjęte, razem z A–F i wszystkimi siedmioma ustaleniami”

## Context

- Cykl rusza po scaleniu gałęzi `task/wygodniejsze-pisanie-programu` (PR 279), która zmienia te same pliki edytora: `src/browser/view/program-editor.ts`, `program-panel.tsx`, `rule-panel.tsx`, `rule-picks.ts`, `src/browser/sim/programs.ts`, `understanding.ts`, `data/actions.ts` i `data/conditions.ts`. Na zadanie 1 (the note of task 1 of the plan) nie czeka, bo nie rusza doliczania.
- Zadanie 1 zmienia zegar i pętle, to zadanie programy; wspólne mogą być `foundations/decisions.md` i, jeśli zadanie 1 zmieni kształt zapisu, `saved-game.ts`.
- **Wspólne pliki z wdrożeniem pieca** (the note of the furnace task):
  - na pewno: `src/browser/sim/types.ts`, `src/browser/sim/saved-game.ts` z numerem `SAVED_GAME_VERSION` i `foundations/decisions.md`;
  - prawdopodobnie: `src/browser/sim/understanding.ts`, `src/browser/sim/data/actions.ts`, `data/conditions.ts` i `src/browser/view/rule-picks.ts`;
  - zasada: osobne gałęzie i katalogi robocze; scalające się drugie bierze najpierw `main`, podnosi numer wersji zapisu o jeden ponad ten z `main`, daje nowym decyzjom wolne numery i uruchamia wszystkie testy.
- Przypisanie programu na mapę opiera się na dzisiejszym „ostatnio użytym” (`lastUsedPrograms` w `src/browser/sim/types.ts`) i na wyborze przed wysłaniem (`pickedPrograms`).
- Ocena programu na mapie i liczniki reguł dotyczą tylko programów na mapę.
- Miejsca, które dziś zakładają jeden rodzaj programu i łatwo je pominąć: `teamProgram` w `src/browser/sim/programs.ts` bierze pierwszy program z listy, a „ostatni program zostaje” sprawdzają `deleteProgram` tamże oraz `program-head.tsx`, `program-panel.tsx` i `program-list.tsx`; największa liczba warunku jest dziś jedna dla rodzaju warunku i pilnuje jej `src/browser/sim/program-check.ts`.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Definicja the project's definition note, odcisk 92e91abc.

- (new) — What does a character at the camp do, and what stops its work? — to zadanie przygotowuje „a camp program of its own”, ale żadnej części wpisu jeszcze nie czyni prawdziwą, więc go nie zapisuje; robi to the note of the next task.
- D-164 — Who owns a program? — zmienia się. Dziś: „Programs belong to the player, as one list shared by all characters; a character picks a program when it enters a map — by default the one it used last […]”. Lista zostaje jedna, dochodzą rodzaj programu i dwa przypisania postaci.
- D-167 — What can the player do with the list of programs? — zmienia się. Dziś: „The list of programs offers „Nowy program”, „Kopiuj”, „Zmień nazwę” and „Usuń”, and a new program holds one empty rule group named „Grupa 1” [po scaleniu PR 279; na `main` jeszcze „Program”], whose condition is „Zawsze”. […] A program left alone on the list stays there, „Usuń” leaving it in place.” Dochodzi wybór rodzaju, a na miejscu zostaje ostatni program na mapę.
- D-170 — Where does the player pick the program a character enters a map with, and which one stands there first? — zmienia się. Dziś: „The player picks the program a character enters a map with on the select list under the label „Program” […] The list shows the first program still on the player's list of these: the program picked for that character before it is sent, which stays with the character until it is sent; the program that character used last […]”. Wybór staje się przypisaniem, które stoi też na ekranie Postać i zostaje po wysłaniu; lista pokazuje tylko programy na mapę, a podpowiadanie zostaje dla postaci bez przypisania.
- D-446 — What does the screen Postać show of a character in its header card, and what stands under that card? — zmienia się: do karty na górze dochodzą obie listy programów.
- D-402 — How does an account with the privilege start the game anew, in whole or in part? — zostaje: „„Programy” leaves one empty program”; ten program jest na mapę, a przypisania obozowe się opróżniają.
- D-169 — How is a program named? — dochodzi nazwa nowego programu obozowego.
- D-118 — odkrycia — zostaje.
- D-166 — Where does the player see the player's programs and pick the one to edit? — zmienia się. Dziś: „while a manual map run goes on, or has ended and waits for „Restart” or „Zakończ”, „Zmiany tutaj nie dotykają przejścia na mapie {mapa}.” stands above the editor”; nad programem obozowym tego zdania nie ma. Lista wyboru na ekranie przejścia pokazuje tylko programy na mapę.
- D-182 — What trip plan does a new program hold? — dotyczy odtąd tylko programów na mapę.
- D-206 — przenoszenie starszych zapisów — zostaje; nowa wersja dopisuje rodzaj i przypisania.

## Settlements to record

Candidates: 7 shown, 7 accepted — 2026-12-27

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Programy obozowe leżą na jednej liście z programami na mapę, ze znakiem „obóz”, a rodzaj wybrany przy zakładaniu się nie zmienia. | decision | pytanie „Gdzie leżą programy obozowe?” (wybór Mariusza); stałość rodzaju: „To do” 1 | osobna lista albo przełącznik rodzaju w edytorze |
| 2 | Postać ma dwa przypisania, program na mapę i program w obozie, na ekranie Postać, a karta „Wyślij na wyprawę” pokazuje i zmienia to samo przypisanie na mapę. | sentence of D-170 | pytanie „Gdzie gracz przypisuje postaci oba programy?” (wybór Mariusza) | dwa niezależne wybory programu na mapę |
| 3 | W obozie działają rozpalanie, dokładanie, wytwarzanie bez pieca i jedzenie; innych czynności nie da się wybrać. | decision | pytanie „Które czynności działają w obozie?”; jedzenie: pytanie o regułę „Zjedz” | pełna lista czynności, z których część nigdy nie zadziała |
| 4 | „Zapas” w programie obozowym czyta skrzynkę. | decision, ta sama co wiersz 3 | pytanie „Czy obóz zostawia w skrzynce to, czego potrzebują wyprawy?” | warunek czytający pusty plecak |
| 5 | Nowy program obozowy zaczyna z regułą „Sytość poniżej 30 → Zjedz”, żeby zapomniana reguła nie zatrzymała pracy przy pełnej skrzynce. | sentence of D-167 | pytanie „Czy postać z programem obozowym je sama, czy według reguły?” | pusty program, jak na mapę |
| 6 | Ostatni program na mapę zostaje na liście, a programów obozowych może nie być wcale. | sentence of D-167 | „To do” 11 | zakaz usunięcia ostatniego programu w ogóle |
| 7 | Program obozowy: program, według którego postać pracuje w obozie; nie ma planu wyprawy. | glossary term | „To do” 1 i 6 | „program” dalej z planem wyprawy |

## Out of scope

- Praca postaci w obozie, jedzenie, ognisko i raport (the note of the next task).
- Naprawa, ostrzenie, łatanie i zaklinanie w obozie.
- Wybór rzeczy w regule według rodzajów i z wyszukiwaniem (zadanie 2 planu).
