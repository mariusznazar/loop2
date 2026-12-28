---
title: "Praca w obozie — program obozowy, jedzenie ze skrzynki, wspólne ognisko i wprawa, także przy zamkniętej grze"
status: draft
created: 2026-12-27
updated: 2026-12-27
tags: [zadanie]
related: ["a private note of the author", "a private note of the author", "a private note of the author", "a private note of the author", "a private note of the author", "a private note of the author"]
---

# Praca w obozie — program obozowy, jedzenie ze skrzynki, wspólne ognisko i wprawa, także przy zamkniętej grze

Status: ready for cycle
Project relation: plan item: plan_projektu_6_loop2.md — praca-w-obozie
Defect introduced by: none

## Description

### Need

- Cel zadania, zaproponowany do planu po podziale: „Postać, która nie jest na mapie, pracuje według swojego programu obozowego także przy zamkniętej grze: wytwarza z tego, co leży w skrzynce, je ze skrzynki, pilnuje wspólnego ogniska, dostaje za to wprawę, a gdy brakuje jedzenia albo ognia, jej praca staje, a ona nie ginie; karta postaci i raport po powrocie mówią, co zrobiła i co ją zatrzymało.”
- Dziś postać w obozie nie ma sytości, nic nie robi i nie zmienia skrzynki, a karta mówi o niej tylko „W obozie” (D-447).

### To do

Liczby są wartościami początkowymi w danych gry; ostateczne ustawia zadanie 15 planu.

1. **Najpierw próba czasu.** Zanim powstanie reszta, cykl mierzy szkic minuty obozowej dla 12 postaci w obozie po 30 dniach nieobecności, w Node na komputerze Mariusza. Każda postać ma program, a jedzenia, opału i składników nie brakuje, więc wszystkie pracują cały czas. Gdy doliczanie trwa dłużej niż 5 s, cykl zatrzymuje się i wraca z pomiarem i pytaniem, a limitu sam nie podnosi. W pytaniu podaje też, ile zyskałoby pomijanie minut, w których w obozie nic się nie dzieje, czyli przeskok do najbliższego zdarzenia: końca czynności, głodu, końca opału albo zmiany w skrzynce. To podpowiedź, nie nakaz.
2. **Program obozowy działa.** Postać w obozie wykonuje przypisany jej program z zadania „programy obozowe”: rozpala ognisko, dokłada do niego i wytwarza rzeczy, które nie potrzebują pieca. Zmiana programu działa od następnej czynności. Znika zdanie, że postacie jeszcze według niego nie pracują.
3. **Jedzenie.** Postaci w obozie sytość spada jak na mapie. Postać z programem obozowym je według reguły „Zjedz” i bierze jedzenie ze skrzynki. Postać bez programu je sama, gdy ma mniej niż 30 sytości, a z kilku rodzajów jedzenia bierze to, którego w skrzynce jest najwięcej. Przy równej liczbie bierze pierwsze w kolejności rzeczy w grze. Jedzenie trwa tyle co na mapie, daje wprawę i działa także przy zgaszonym ognisku.
   - Głód nie przerywa czynności w toku: postać ją kończy, a potem je.
4. **Wspólne ognisko.** Obóz ma jedno ognisko, które gra przechowuje w zapisie razem z czasem palenia; pali się i gaśnie w minutach obozu.
   - Rozpala je ten, kto umie i ma czym: mag energią natury, rzemieślnik krzesiwem ze skrzynki, które traci przy tym jedno użycie. Rozpalenie bierze 2 patyki, a gałęzie umiejętności, które to zmieniają, działają w obozie jak na mapie. Gdy nikogo takiego nie ma, ognisko czeka zgaszone.
   - Dokładać opał („Zasil”) może każda postać, niezależnie od archetypu. Wprawę dostaje ta, która ma umiejętność „Wytwarzanie ogniska”.
   - Opał pali się w obozie 12 razy dłużej niż dołożony na mapie: patyk 4 godziny, drewno na opał 8 godzin. Tak samo rośnie dodatek z gałęzi „Oszczędne dorzucanie”. Rozpalenie daje 8 godzin. Czas palenia nie ma górnej granicy, jak na mapie, więc reguła „Zawsze → Zasil” włoży w ognisko cały opał, którego gracz nie zostawi w skrzynce. Opis czynności w programie obozowym mówi to graczowi.
5. **Praca staje, postać nie ginie.** W obozie nie ma zimna ani ran.
   - Gdy ognisko nie płonie, staje każda praca poza rozpalaniem, dokładaniem i jedzeniem.
   - Gdy postać ma mniej niż 30 sytości, staje każda jej praca poza jedzeniem, rozpalaniem i dokładaniem. Dotyczy to też postaci, której program nie pozwala zjeść tego, co leży w skrzynce.
   - Czynność w toku postać kończy, a następnej nie zaczyna. Praca rusza sama, gdy jedzenie i ogień wrócą.
   - Gdy powodów jest kilka, karta i raport podają pierwszy z tej kolejności: głód, ognisko, „zostaw co najmniej N”, pełna skrzynka, brak składników, opału albo narzędzia. Gdy ognisko nie płonie, a reguła rozpalania nie działa z braku energii natury, powód brzmi „ognisko zgasło, brak energii natury”. Gdy żadna reguła nie pasuje, stoi samo „W obozie” i nie liczy się to jako postój.
6. **Wytwarzanie.** Postać bierze składniki ze skrzynki i odkłada do niej gotową rzecz. Składniki schodzą dopiero w chwili ukończenia; gdy ktoś zużył je w trakcie, czynność kończy się niczym, a karta i raport podają to jako powód. Wytwarzanie rusza tylko wtedy, gdy wynik zmieści się w skrzynce po odjęciu składników; inaczej postać sprawdza następną regułę, a karta podaje powód. Czas, wprawa, gałęzie i premia za poziom są takie jak na mapie. To samo sprawdza się na końcu: gdy skrzynka zapełniła się w trakcie, czynność kończy się niczym, składniki zostają, a powodem jest pełna skrzynka. Tak samo kończy się rozpalanie ogniska, które ktoś zdążył rozpalić. Ognisko, które zgasło w trakcie dokładania, zapala się od dołożonego opału, jak na mapie (D-69).
7. **Czas, wprawa i odkrycia.** Minuta obozu trwa minutę realną, także przy zamkniętej grze i bez względu na tempo wybrane dla wyprawy. Czynność zakończona skutkiem od razu dodaje wprawę. Praca w obozie niczego nie odkrywa.
8. **Powrót z mapy i wyjście na mapę.**
   - Po domkniętym przejściu ręcznym postać ma sytość z jego końca; po śmierci albo „Zakończ” przed końcem tę, z którą wyszła z obozu.
   - Po pętli, bez względu na to, czy zatrzymał ją gracz, czy śmierć, ma sytość z końca ostatniego domkniętego przejścia, a gdy żadnego nie było, tę, z którą wyszła.
   - Energia natury wraca według tej samej zasady. W obozie rozpalanie kosztuje jej tyle co na mapie, a odnawia się ona jak na mapie: w tym samym tempie i dopiero od 60 sytości. Na świeżych jagodach i z gotową regułą „Sytość poniżej 30 → Zjedz” sytość nie dochodzi do 60, więc gracz sam ustawia magowi wcześniejsze jedzenie albo daje mu suszone jagody. Gdy ogniska nie da się rozpalić, bo magowi brakuje energii, karta i raport podają to jako powód postoju.
   - Praca zaczyna się od pierwszej minuty po „Zakończ” albo po końcu pętli, także podczas doliczania.
   - Na mapę postać wchodzi z pełną sytością, ciepłem, zdrowiem i energią natury. Wysłanie na mapę przerywa czynność bez straty składników, a przepada tylko jej czas.
9. **Karta postaci.** Przy „W obozie” stoi bieżąca czynność albo powód postoju, np. „W obozie · robi: suszone jagody”, „W obozie · praca stoi: ognisko zgasło”, „W obozie · praca stoi: głód, program nie ma reguły Zjedz”. Głodna postać bez programu, dla której nie ma jedzenia, ma „W obozie · głód”.
10. **Raport po powrocie.** Każda postać z programem obozowym ma jedną linię: co zrobiła, jaką dostała wprawę i jak długo oraz przez co praca stała, np. „W obozie: zrobione suszone jagody ×12, wprawa Jedzenie +12; praca stała 3 godz.: brak jedzenia”. Wprawa jest już dodana, więc linia nie ma „Odbierz”.
    - Linię dostaje postać z programem obozowym, która podczas nieobecności spędziła w obozie co najmniej minutę; gdy była też w pętli, linia obozu stoi pod linią pętli. Kolejny powrót przed „Zamknij” dodaje do tej samej linii, a praca przy otwartej grze do raportu nie wchodzi.
    - „Zrobione” wymienia wytworzone rzeczy, wprawa obejmuje też jedzenie i ognisko, a każdy powód postoju ma swój czas, poniżej godziny w minutach.
    - Zdanie nad zakładkami liczy dalej tylko pętle. Gdy raport ma same linie obozu, stoi tam „Obóz pracował bez ciebie.”, a gdy praca każdej z nich stała cały czas, „Praca w obozie stała.”, a po nim, jak dziś, „Skrzynka jest pełna.” i „Zamknij”.
11. **„Zostaw co najmniej N”.** W szczegółach rzeczy w zakładce „Skrzynka” gracz ustawia, ile sztuk ma zostać; na początku 0. Obóz nie zejdzie niżej przy jedzeniu, opale ani składnikach, a wyprawy biorą bez tego ograniczenia. Gdy praca staje przez to ustawienie, karta i raport mówią to wprost. N jest jedno dla rodzaju rzeczy i liczy sztuki, także krzesiw: z ostatnich N obóz nie bierze nawet pojedynczego użycia. „Zapas w skrzynce” liczy wszystkie sztuki, razem z zostawionymi. Zapis gry pamięta to ustawienie, a „Zacznij od nowa” z polem „Skrzynka” je zeruje.
12. **Napis przy dłuższym doliczaniu.** Gdy doliczanie trwa już pół sekundy i się nie skończyło, na ekranie stoi „Przeliczam zdarzenia”, a raz pokazany napis zostaje co najmniej pół sekundy. Przy krótszym doliczaniu się nie pojawia.
13. **Doliczanie.** Postacie w obozie przechodzą minuty wspólnym obliczeniem z zadania 1, razem z pętlami, w kolejności listy: rzecz, którą jedna postać zostawi w skrzynce, druga bierze w tej samej minucie co przy otwartej grze. Losowania obozu biorą się z ziarna obozowego każdej postaci, trzymanego w zapisie, osobno dla każdego rodzaju losowania. Zegar idzie także wtedy, gdy żadna postać nie jest w pętli.
14. **Zapis gry.** Nowy stan wchodzi do nowej wersji zapisu, a starsze zapisy działają dalej. Każda postać zaczyna w obozie z pełną sytością i energią natury, a program obozowy przypisany jej wcześniej zostaje; ognisko stoi od początku i jest zgaszone. Czas sprzed wejścia zmiany się nie liczy. Gdy stan obozu się zmienił, otwarta gra zapisuje go co 5 minut; po utracie karty brakujące minuty dolicza powrót, z tym samym wynikiem.

### Acceptance criteria

- Doliczanie 12 postaci po 30 dniach trwa najwyżej 5 s na komputerze Mariusza, w Node, w trzech układach: wszystkie w obozie, wszystkie w pętlach, połowa tu i połowa tam.
- Gdy nie trwa ręczne przejście mapy, dla tego samego stanu i tych samych minut stan po doliczeniu jest identyczny jak po grze otwartej cały czas, także gdy postać z obozu i postać z pętli sięgają po tę samą rzecz.
- Przejście na mapie z tego samego ziarna daje ten sam wynik co przed zmianą.

### Questions to settle

Pytania rozstrzygnięte wcześniej, w planie:

- Gdzie leżą programy obozowe?
  - Answer: Na jednej liście z programami na mapy, ze znakiem „obóz”; postać ma osobno przypisany program na mapę i program obozowy.
  - Not chosen:
    - Osobna lista programów obozowych — drugi ekran do pilnowania.
  - Source: Mariusz, 2026-12-26, „a; przy czym trzeba będzie jakoś postaci przypisywać program "map'owy" i program "obozowy"”, `plan_projektu_6_loop2.md`
- Co robi postać bez programu obozowego?
  - Answer: Siedzi przy ognisku, je z zapasów i nic nie robi. Przyjęty słaby punkt: stare postacie zaczynają jeść zaraz po wejściu zmiany.
  - Not chosen:
    - Nie je — opłacałoby się wyłączać postacie, wbrew definicji.
  - Source: Mariusz, 2026-12-26, `plan_projektu_6_loop2.md`
- Skąd obóz bierze losowość?
  - Answer: Z ziarna obozowego każdej postaci, trzymanego w zapisie.
  - Not chosen:
    - Obóz bez losowości.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-26, `plan_projektu_6_loop2.md`
- Z jaką sytością postać wraca z mapy?
  - Answer: Jak w punkcie 8 „To do”.
  - Not chosen:
    - Zawsze pełna sytość — darmowy posiłek.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-26, `plan_projektu_6_loop2.md`

Odpowiedzi na pytania wysłane do doradcy dnia 2026-12-27; pełna treść z wariantami: `.runs\refine-praca-w-obozie\pytania.md`.

- 1. Ile opału bierze wspólne ognisko?
  - Answer: Patyk pali się w obozie 4 godziny, czyli 6 patyków na dobę.
  - Not chosen:
    - Jak na mapie, 48–72 patyki na dobę — obóz małej drużyny przez większość doby stoi zimny.
    - Patyk na 2 godziny, 12 patyków na dobę — jeden mag nie utrzyma jednej postaci.
  - Source: Mariusz, 2026-12-27, przez doradcę dnia, „a”
- 2. Kto rozpala ognisko obozu, gdy maga w nim nie ma, i czy latarenka działa też w obozie?
  - Answer: Rozpala ten, kto umie i ma narzędzie: mag, rzemieślnik krzesiwem, a kucharz latarenką, która w obozie też się zużywa (latarenkę wnosi zadanie 4). Bez nich ognisko czeka zgaszone. Dokładać może każda postać.
  - Not chosen:
    - Każdy rozpala patykami, bez narzędzia — krzesiwo i latarenka w obozie nic nie znaczą.
    - Latarenka w obozie się nie zużywa — kucharz ma ogień za darmo i bez końca.
  - Source: Mariusz, 2026-12-27, przez doradcę dnia, „a, ale mogą też przecież zasilać”; że dokładać może każdy archetyp: odczytanie doradcy dnia
- 3. Czy postać z programem obozowym je sama, czy według reguły?
  - Answer: Według reguły „Zjedz”, jak na mapie. Nowy program obozowy ma od razu na górze regułę „Sytość poniżej 30 → Zjedz”, którą można zmienić albo usunąć. Postać bez programu dalej je sama.
  - Not chosen:
    - Każda postać je sama, a program mówi tylko, co robić — gracz nie wybiera, kto je co.
  - Source: Mariusz, 2026-12-27, przez doradcę dnia, „b”; gotowa reguła na start i postać bez programu: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27
- 4. Czy obóz zostawia w skrzynce to, czego potrzebują wyprawy?
  - Answer: Domyślnie bez rezerwy: kto pierwszy, ten bierze, a „Zapas” czyta w obozie skrzynkę. Przy rzeczy w skrzynce, także przy jedzeniu, gracz może ustawić „zostaw co najmniej N”; to ustawienie wchodzi z zadaniem „praca w obozie”.
  - Not chosen:
    - Gra sama zostawia to, co stoi na listach „Zabierz” postaci w pętlach — nie widać, czemu postać głoduje obok jagód.
  - Source: Mariusz, 2026-12-27, przez doradcę dnia, „a + b”; połączenie obu wariantów i miejsce ustawienia: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27
- 5. Gdzie gracz przypisuje postaci oba programy?
  - Answer: Na ekranie Postać; robi to zadanie „programy obozowe” (`programy_obozowe_loop2.md`).
  - Source: Mariusz, 2026-12-27, przez doradcę dnia, „a”
- 6. Co o pracy w obozie mówi karta postaci i raport po powrocie?
  - Answer: Karta mówi, co postać robi albo dlaczego praca stoi, a raport ma jedną linię na postać z programem obozowym.
  - Not chosen:
    - Tylko karta — po nocy nie wiadomo, co przybyło i czemu praca stanęła.
    - Jedna wspólna linia dla obozu — nie widać, która postać stoi.
  - Source: Mariusz, 2026-12-27, przez doradcę dnia, „a”
- 7. Czy zadanie dzieli się na dwa?
  - Answer: Tak: najpierw `programy_obozowe_loop2.md`, potem to zadanie.
  - Not chosen:
    - Jedno zadanie — bardzo duża prośba o scalenie, a błąd w doliczaniu wstrzymuje też ekrany.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27, „7 a”
- 8. Które czynności działają w obozie w tym zadaniu?
  - Answer: Rozpalanie, dokładanie do ognia i wytwarzanie rzeczy bez pieca.
  - Not chosen:
    - Także naprawa, ostrzenie, łatanie i zaklinanie — działają na to, co postać ma na sobie i w plecaku, więc każda wymaga osobnych zasad.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27, „8 a”
- 9. Co z czynnością, którą przerywa wysłanie na mapę, i ze zmianą programu w trakcie pracy?
  - Answer: Składniki schodzą dopiero przy ukończeniu, więc przerwanie kosztuje tylko czas; zmiana programu działa od następnej czynności. Gdy składniki ktoś zużył w trakcie, karta i raport mówią to jako powód.
  - Not chosen:
    - Składniki schodzą na początku — przerwanie albo je traci, albo trzeba je zwracać.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27, „9 a”, „gdy składniki ktoś zużył w trakcie, karta i raport mówią to jako powód, a nie milczą”
- 10. Co, gdy skrzynka jest pełna?
  - Answer: Wytwarzanie rusza tylko, gdy wynik się zmieści.
  - Not chosen:
    - Nadmiar przepada — praca zużywa surowce na nic.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27, „10 a”
- 11. W jakim stanie zaczyna obóz i czy liczy się w nim zimno i zdrowie?
  - Answer: Pełna sytość i energia, ognisko stoi zgaszone, a program obozowy jest ten, który gracz już przypisał, albo żaden; bez zimna i ran; głód poniżej 30 sytości.
  - Not chosen:
    - Ognisko trzeba najpierw zbudować z 6 patyków — kolejny powód, dla którego nic nie działa na starcie.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27, „11 a”
- 13. Co widać podczas dłuższego doliczania?
  - Answer: Napis „Przeliczam zdarzenia”; przy krótkim doliczaniu nie może mignąć.
  - Source: Mariusz, 2026-12-27, przez doradcę dnia, „b - Przeliczam zdarzenia”, z zadania o nieobecności; próg pół sekundy zaproponowany w tym dokumencie
- 12. Czy głód w obozie zwolnić, skoro pętla przynosi mało jagód?
  - Answer: Nie, głód zostaje jak na mapie: program na jagody żywi jedną postać (pomiar w *Context*).
  - Not chosen:
    - Wolniejszy głód — obóz łatwiej utrzymać, ale trzeba zmienić przyjętą definicję, która to odrzuciła, a potrawy tracą część sensu.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27, „12 a, głód w obozie zostaje jak na mapie”
- 14. Od jakiej sytości mag odzyskuje w obozie energię natury?
  - Answer: Od 60, jak na mapie; gracz sam pilnuje, żeby mag jadł wcześniej albo miał suszone jagody. Brak energii jest powodem postoju, który widać na karcie i w raporcie.
  - Not chosen:
    - Rozpalanie w obozie nie kosztuje energii — czar nic wtedy maga nie kosztuje.
    - Od 30 sytości — działa samo, ale próg jest inny niż na mapie.
  - Source: Mariusz, 2026-12-27, przez doradcę dnia, „1. c”; pokazanie braku energii jako powodu: doradca dnia za Mariusza, niepotwierdzone przez Mariusza
- 15. Czy szczegóły dopowiedziane w tym dokumencie są przyjęte: czynność w toku kończona mimo głodu i zgaszonego ogniska, opał bez górnej granicy, liczenie „zostaw co najmniej N”, jedzenie postaci bez programu, próg napisu, zdania raportu, zapis co 5 minut oraz nowe brzmienie D-22 i `simulation-randomness`?
  - Answer: Tak, wszystkie, razem z dziesięcioma ustaleniami do fundamentu.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-27, „„praca w obozie” w wersji c722953aa561 przyjęta w całości, razem z B–J, dziesięcioma ustaleniami i nowym brzmieniem D-22 oraz simulation-randomness”

## Context

- Cykl rusza po scaleniu zadania 1 (`nieobecnosc_razem_loop2.md`), bo korzysta z jego wspólnego obliczenia otwartej gry i doliczania, i po scaleniu programów obozowych (`programy_obozowe_loop2.md`).
- Doliczanie z zadania 1 jest szybkie, bo postacie w pętlach spotykają się tylko na końcach przejść; postacie w obozie spotykają się przy skrzynce i ognisku w każdej minucie. 12 postaci po 30 dniach to 518 400 minut postaci, więc w 5 s na jedną wypada mniej niż 10 µs, a minuta przejścia liczona minuta po minucie kosztowała w próbie zadania 1 ok. 51 µs (26,5 s na tyle samo minut).
- Dziś bez pętli gra przestawia zegar na bieżącą chwilę (`src/browser/view/clock.ts`), więc bez zmiany obóz bez pętli by nie pracował.
- Rachunek obozu, liczby z `src/browser/sim/data/items.ts`, `campfire.ts` i `balance.ts` przy 7f5d6658:
  - Sytość spada o 0,6 na minutę, czyli o 864 na dobę. Jagoda daje 25, więc jedna postać zjada ok. 35 jagód na dobę. Suszona jagoda bierze 3 jagody i daje 75, czyli tyle samo; oszczędza miejsce i czas, nie jagody.
  - Ognisko pali się po rozpaleniu 60 minut za 2 patyki, a dołożony patyk daje 20 minut. Palone całą dobę kosztuje 72 patyki przy dokładaniu, a 48, gdy ktoś rozpala je od nowa po każdym wygaśnięciu. Drewno na opał daje tyle samo z tych samych patyków.
  - Pętla mierzona przyrządem balansu na 7f5d6658, nowa postać, pusta skrzynka, losowania 1–100, średnio po 24 godzinach, bez użytego wskrzeszenia. Program na same jagody (`.runs\refine-praca-w-obozie\w-eat50-cap15-exploreFirst.json`): 41,7 jagody na Skraju lasu i 32,6 na mapie Las. Program na jagody i patyki (`.runs\refine-praca-w-obozie\mix-b13-s2.json`): 35,2 jagody i 5,9 patyka na Skraju lasu, 25,5 i 4,7 na mapie Las.
  - Oba grzeją się czarem „Otul”, więc nie palą patyków. Najwięcej, ile da się przynieść, to 45 rzeczy na dobę: trzy domknięcia po 15 miejsc w plecaku. Jeden mag żywi więc jedną postać, a na ogień zostaje mu ok. 6 patyków na dobę.
- Pomiar balansu map obozu nie obejmuje; liczby obozu ustawia ostatecznie zadanie 15 planu.
- Obraz w Siedzibie pokazuje ognisko, które zawsze płonie (D-389); prawdziwy stan ogniska rysuje dopiero zadanie 10, do tego czasu mówi o nim tekst.
- **Wspólne pliki z wdrożeniem pieca** (`piec_rzemieslnika_loop2.md`), które może iść obok:
  - oba zmieniają na pewno: `src/browser/sim/types.ts`, `src/browser/sim/saved-game.ts` z numerem `SAVED_GAME_VERSION` i odczytem starszych zapisów oraz `foundations/decisions.md`;
  - prawdopodobnie też: `src/browser/sim/program.ts`, `src/browser/sim/understanding.ts`, `src/browser/sim/data/actions.ts`, `src/browser/sim/data/conditions.ts`, `src/browser/view/rule-picks.ts` i testy tych plików;
  - zasada: osobne gałęzie i katalogi robocze; scalające się drugie bierze najpierw `main`, podnosi numer wersji zapisu o jeden ponad ten z `main`, daje nowym decyzjom wolne numery i uruchamia wszystkie testy.
- Czynności i warunki programu obozowego daje zadanie „programy obozowe”; to zadanie sprawia, że działają.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Definicja `definicja_projektu_6_loop2.md`, odcisk 4e34c308. Zadanie zapisuje te części wpisów, które jego kod czyni prawdziwymi (WAY-126).

- (new) — How fast does time pass at the camp? — zapisuje to zadanie:
  > At the camp one game minute passes in one real minute, as in an earning loop (D-239), also while the game is closed, and the pace the player picks for a manual map run does not reach it.
- (new) — Does work at the camp pay practice? — zapisuje to zadanie:
  > An action that ends in effect at the camp adds its practice (D-193) to its character at once, with no completion of a map and nothing to collect.
- (new) — What does a character at the camp do, and what stops its work? — całość zapisuje zadanie 11:
  > A character at the camp works by a camp program of its own, and its satiety falls there as on a map while it eats from the chest and the stores. Where it has nothing to eat, or the common campfire of the camp does not burn, its work stops until there is food and fire again, save the work that brings them back: lighting and feeding the campfire, dressing a carcass and cooking. No character dies at the camp.
  - Prawdziwe po tym zadaniu: całość bez „and the stores” oraz „dressing a carcass and cooking”.
- D-240 — When and how is the time away computed? — całość zapisuje zadanie 11. Po tym zadaniu prawdziwe staje się także „at the campfire of the camp”, a „in the stores of the camp” jeszcze nie.
- `catch-up-state` — całość zapisuje zadanie 11:
  > For the same starting game state and real-time inputs, every character, the chest, the stores and the campfire of the camp and the resurrection have the same state after catch-up as after the game runs without a break over the same game minutes with no manual map run going on.
  - Prawdziwe po tym zadaniu: całość bez „the stores”. Warunek „with no manual map run going on” stoi już w `foundations/invariants.md`, bo doliczanie zostawia ręczne przejście mapy w pauzie; to zadanie go zachowuje.
- (new) — In what state of body does a character enter a map run? — całość zapisuje zadanie 4:
  > A character enters every map run with full satiety, body temperature and health, whatever its state at the camp was. The effect of a dish eaten at the camp does not go with it into a map run, so a dish that is to act on a map is carried there.
  - Prawdziwe po tym zadaniu: pierwsze zdanie.
- (new) — When does the player learn a recipe of a dish? — całość zapisuje zadanie 5; po tym zadaniu prawdziwe jest „Work at the camp discovers nothing.”
- Słownik, „at the camp” — całość zapisuje zadanie 13; warunek o czekaniu na listę „Zabierz” jeszcze nieprawdziwy.
- D-22 — Where does the simulation's randomness come from? — zmienia się. Dziś: „Every random draw of the simulation comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw […]”. Nowe brzmienie:
  > Every random draw of a map run comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw […]. Every random draw of a character's work at the camp comes from generators seeded by the camp seed the game state keeps for that character, one generator for each kind of draw, and moves no draw of a map run.
  - Reszta wpisu zostaje bez zmian.
- `simulation-randomness` — zmienia się. Dziś: „No file of the simulation draws a random number from any source other than the generator seeded from the map run's state.” Nowe brzmienie:
  > No file of the simulation draws a random number from any source other than a generator seeded from the map run's state or from the camp seed the game state keeps for a character.
- D-447 — karta postaci mówi dziś „W obozie”, a „The card shows no current action of the character” — zmienia się: na ekranie Postać i na karcie w Siedzibie dochodzi czynność albo powód postoju.
- D-246 — raport po powrocie — zmienia się: dochodzi linia pracy w obozie, bez „Odbierz”. Dziś wiersz nad zakładkami „holds a sentence that counts its lines” i liczy każdą linię jako pętlę; linii obozu liczyć nie będzie, a przy samych liniach obozu ma własne zdanie.
- D-560 — How does a character with no nature energy light a fire? — zmienia się. Dziś krzesiwo jest „from its backpack”, a dokładanie „open to every archetype whose predispositions hold the skill of the campfire”; w obozie krzesiwo jest ze skrzynki, a dokładać może każda postać.
- D-242 — zegar pętli — zmienia się: zegar idzie też wtedy, gdy żadna postać nie jest w pętli.
- D-207 — When does the game save the game state on the server? — zmienia się: dochodzi zapis pracy w obozie przy otwartej grze.
- D-68, D-69 — wypalone ognisko i dokładanie — zostają; w obozie zmienia się tylko czas z opału: „with no ceiling” obowiązuje też tu.
- D-63, D-562 — ile bierze rozpalenie i co zmieniają gałęzie — zostają.
- D-503 — szczegóły rzeczy w skrzynce — zmienia się: dochodzi „zostaw co najmniej N”.
- Energia natury (`natureEnergy` w `src/browser/sim/data/balance.ts`) — próg 60 zostaje, na mapie i w obozie.
- D-206 — przenoszenie starszych zapisów — zostaje.

## Settlements to record

Candidates: 10 shown, 10 accepted — 2026-12-27

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Opał pali się w obozie 12 razy dłużej niż na mapie, żeby jeden mag utrzymał jedną postać razem z ogniem. | decision | pytanie 1 (wybór Mariusza) | liczby ogniska z mapy |
| 2 | Ognisko obozu rozpala tylko ten, kto umie i ma czym, a dokładać może każda postać. | sentence of D-560 | pytanie 2 (wybór Mariusza) | dokładanie tylko dla archetypów z umiejętnością ogniska |
| 3 | Postać z programem obozowym je według reguły, a postać bez programu je sama. | sentence wpisu „What does a character at the camp do, and what stops its work?” | pytanie 3 (wybór Mariusza) i pytanie o postać bez programu | jedna zasada dla obu |
| 4 | Obóz bierze ze skrzynki bez rezerwy, dopóki gracz nie ustawi „zostaw co najmniej N”, które wiąże tylko obóz. | decision | pytanie 4 (wybór Mariusza) | rezerwa z list „Zabierz” albo ograniczenie także dla wypraw |
| 5 | Składniki wytwarzania w obozie schodzą dopiero przy ukończeniu, a wytwarzanie rusza tylko, gdy wynik zmieści się w skrzynce. | sentence wpisu „What does a character at the camp do, and what stops its work?” | pytania 9 i 10 | składniki na początku albo nadmiar przepada |
| 6 | Karta mówi, co postać robi albo dlaczego praca stoi. | sentence of D-447 | pytanie 6 (wybór Mariusza) | samo „W obozie” |
| 7 | Raport ma jedną linię na postać z programem obozowym, bez „Odbierz”. | sentence of D-246 | pytanie 6 (wybór Mariusza) | brak linii albo jedna wspólna |
| 8 | Energia natury odnawia się w obozie jak na mapie, od 60 sytości, a jej brak karta i raport podają jako powód postoju. | decision, ta sama co wiersz 1 | pytanie 14 (wybór Mariusza) | niższy próg w obozie albo mag, który nie rozpala ogniska bez podania powodu |
| 9 | Głód ani zgaszone ognisko nie przerywają czynności w toku; postać nie zaczyna tylko następnej. | sentence wpisu „What does a character at the camp do, and what stops its work?” | „To do” 5 | czynność przepada co kilkadziesiąt minut |
| 10 | Doliczanie dłuższe niż pół sekundy pokazuje „Przeliczam zdarzenia”. | sentence of D-240 | pytanie 13 (wybór Mariusza) | stojąca strona bez wyjaśnienia |

## Out of scope

- Rodzaj programu, edytor programu obozowego i przypisania (`programy_obozowe_loop2.md`).
- Naprawa, ostrzenie, łatanie i zaklinanie w obozie.
- Latarenka, kucharz i potrawy (zadania 4 i 5), tusze i mięso (6), budowle (9, 11, 12), obraz obozu (10), „Czekaj na komplet” (13).
- Ostateczne liczby obozu i pełny pomiar map (zadanie 15).
