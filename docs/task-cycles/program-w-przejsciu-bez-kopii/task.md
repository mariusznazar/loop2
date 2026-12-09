---
title: "loop2: program w przejściu bez słowa „kopia” — gracz widzi program, który wybrał, z niezapisanymi zmianami, które zapisuje w nim, zapisuje jako nowy program albo porzuca"
status: draft
created: 2026-12-08T21:19
updated: 2026-12-08
tags: [zadanie]
related: "the project note of the game, in the author's backlog"
---

# loop2: program w przejściu bez słowa „kopia” — gracz widzi program, który wybrał, z niezapisanymi zmianami, które zapisuje w nim, zapisuje jako nowy program albo porzuca

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Nowy gracz, który w trakcie przejścia zmienia program, czyta na ekranie przejścia „Kopia w przejściu”, „Kopia: {nazwa}” i „Niezapisane zmiany w kopii.”, a w kronice „Porzucono zmiany kopii” i „Zapisano kopię…”; nie wie, co to kopia ani po co mu ona (uwaga 6 Mariusza z przejścia gry 6.12.2026).
- Na liście „Program:” ekranu przejścia gracz widzi dziś ten sam program dwa razy — jako „Kopia w przejściu” i niżej pod jego nazwą — i musi zrozumieć, czym się różnią.
- Dla gracza to po prostu program, który wybrał: jego zmiany w trakcie przejścia są tymczasowe, a gracz zapisuje je w programie, zapisuje jako nowy program albo porzuca. Przyciski tych trzech czynności już są.
- Kopia zostaje w grze tak, jak działa dziś; znika tylko z tego, co gracz widzi i czyta.

### To do

1. Lista „Program:” panelu programu na ekranie przejścia trzyma na górze program, którym gra postać — ten, do którego należy kopia przejścia, po „Zapisz jako nowy program” nowy program (D-171) — pod jego nazwą, a gdy ma niezapisane zmiany, jako „{nazwa} — niezapisane zmiany”. Program usunięty w trakcie przejścia stoi tam pod nazwą, którą miał, z tym dopiskiem, bo jego zmiany liczą się jako niezapisane (D-168). Pod nim stoją pozostałe programy gracza w kolejności listy; program, którym gra postać, nie stoi na liście drugi raz. Wybór pierwszej pozycji pokazuje program, którym gra postać, z jego niezapisanymi zmianami, jak dziś wybór „Kopia w przejściu”, a po „Przełącz postać na ten program” panel pokazuje pierwszą pozycję, już z nowym programem.
2. Nagłówek „Kopia: {nazwa programu}” nad programem, którym gra postać, czyta „{nazwa programu}”; program usunięty w trakcie przejścia zostaje pod nazwą, którą miał (D-168).
3. Linia „Niezapisane zmiany w kopii.” czyta „Niezapisane zmiany.”, w tym samym miejscu i roli `warning`.
4. Linia D-172 przy przyciskach zapisu i pod pytaniem „Zapisać, odrzucić, wrócić?” czyta „Zapisany program {nazwa} ma zmiany, których nie ma w tym przejściu.”, a przy niezapisanych zmianach „Zapisany program {nazwa} ma zmiany, których nie ma w tym przejściu — zapis w programie je zastąpi.”
5. Wpisy kroniki (D-342): „Porzucono zmiany kopii” czyta „Porzucono niezapisane zmiany”, „Zapisano kopię w programie „…”” czyta „Zapisano zmiany w programie „…””, a „Zapisano kopię jako nowy program „…”” czyta „Zapisano jako nowy program „…””.
6. Podpowiedź samouczka przy pierwszej zmianie programu w przejściu (`copyChange` w `src/browser/sim/data/hints.ts`), dziś „Zmieniasz kopię programu tego przejścia. Program na liście zmieni się dopiero po „Zapisz w programie”.”, czyta „Zmiana działa już w tym przejściu. Zapisany program zmieni się dopiero po „Zapisz w programie”.”
7. Styleguide w regule „Hints of the tutorial”, w punkcie o podpowiedziach 4, 7, 8 i 5 („tuż pod nagłówkiem kopii i jej linią „Niezapisane zmiany w kopii.” z przyciskami”), cytuje linię w nowym brzmieniu „Niezapisane zmiany.”.

### Acceptance criteria

- Żaden napis gry nie nazywa programu, którym gra postać w przejściu, kopią — słowem „kopia” w żadnej odmianie, na ekranie przejścia, w pytaniu „Zapisać, odrzucić, wrócić?”, w kronice ani w podpowiedzi. Nie dotyczy to czasownika „Kopie” w stanie czynności „Kopnij” ani przycisku „Kopiuj”, który dodaje zadanie pokrewne.

### Questions to settle

- Co stoi na liście „Program:” panelu programu na ekranie przejścia w miejscu pozycji „Kopia w przejściu” i czy program, którym gra postać, stoi na niej drugi raz jako zapisany?
  - Answer: jedna pozycja na program: program, którym gra postać, stoi na górze pod swoją nazwą, z dopiskiem przy niezapisanych zmianach, a jego zapisanej wersji na tej liście nie ma; zapisaną wersję gracz ogląda i zmienia na ekranie Programy. Zmienia D-166 i D-174 (*Decisions in play*).
  - Not chosen:
    - program postaci na swoim miejscu w kolejności listy, nie na górze — gracz szuka na długiej liście programu, którym gra, a program usunięty w trakcie przejścia nie ma miejsca w kolejności, więc i tak stoi na górze jako wyjątek; do tego zmiana uzasadnienia D-166
    - obie pozycje zostają, pierwsza pod nową nazwą bez „kopii”, np. „Las — w tym przejściu” — gracz dalej widzi ten sam program dwa razy i musi pojąć różnicę, wbrew „Użytkownik nie musi wiedzieć że istnieje jakakolwiek kopia. Dla niego to jest program który wybrał.”
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „pytanie 1 — a. Jedna pozycja na program; program postaci na górze pod swoją nazwą, z dopiskiem przy niezapisanych zmianach; bez drugiego wpisu tej samej wersji zapisanej. Powód: wprost jego słowa „Dla niego to jest program który wybrał”.”
- Jak brzmią napisy w miejscach, w których dziś stoi słowo „kopia” (punkty 2–6 „To do” i dopisek z punktu 1)?
  - Answer: jednym słownictwem — „niezapisane zmiany” i „zapisany program” — jak podają punkty 1–6 „To do”; brzmienia zaproponował agent, a doradca przyjmuje je z całym dokumentem.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „Brzmienia napisów (punkty 2–6) to szczegóły w ustalonym kierunku. Zaproponuj je sam, krótko i spójnie, jednym słownictwem we wszystkich sześciu miejscach (np. „niezapisane zmiany”), wpisz do dokumentu i pokaż mi całość do akceptacji. Pytaj tylko wtedy, gdy któreś brzmienie zmienia, jak gra działa.”

## Context

- Źródło: uwaga 6 Mariusza z przejścia gry 6.12.2026, przepisana dosłownie: „Kopia w przejściu jest mało zrozumiała. Nowy gracz nie wie co to jest przejście i do czego służy "kopia w przejściu" Zastanawiam się czy z punktu widzenia użytkownika nie łatwiej byłoby po prostu wybrać program i wszelkie zmiany w tym programie są tymczasowe - można je zapisać w programie, zapisać jako nowy program, albo porzucić zmiany. Użytkownik nie musi wiedzieć że istnieje jakakolwiek kopia. Dla niego to jest program który wybrał.”
- Napisy ze słowem „kopia”, odczytane z `main` na commicie `f38cb91e`: „Kopia w przejściu” (stała `COPY_TEXT` w `src/browser/view/program-panel.tsx`, pierwsza pozycja listy w `programListOptions`), nagłówek „Kopia: {nazwa}” i linia „Niezapisane zmiany w kopii.” (komponent `RunHead` w tym samym pliku), linia D-172 (`copyLacksSentence` w `src/browser/view/end-question.tsx`, używana przy przyciskach zapisu i w pytaniu „Zapisać, odrzucić, wrócić?”), trzy wpisy kroniki (`actEntries` w `src/browser/view/chronicle-entries.ts`) i podpowiedź `copyChange` (`src/browser/sim/data/hints.ts`).
- Słowo „Kopie” w `src/browser/sim/data/actions.ts` to stan czynności „Kopnij” (kopać), nie kopia programu.
- Na ekranie przejścia lista „Program:” trzyma dziś najpierw „Kopia w przejściu”, a pod nią wszystkie zapisane programy, także ten, do którego należy kopia; wybór zapisanego programu otwiera go do edycji, a przy programie innym niż program kopii staje „Przełącz postać na ten program” (D-166, D-174).
- Wersję zapisaną programu, którym gra postać, gracz zmienia w trakcie przejścia na ekranie Programy, nad którego edytorem stoi „Zmiany tutaj nie dotykają przejścia na mapie {mapa}.” (D-166); linia z punktu 4 „To do” mówi wtedy na ekranie przejścia, że zapisany program ma zmiany, których nie ma w przejściu.
- Podpowiedź z punktu 6 „To do” staje przy każdej niezapisanej różnicy programu w przejściu, planu wyprawy też (`src/browser/view/hint-moments.ts`, chwila `copyChanged`), ale ekran przejścia nie daje zmienić planu wyprawy (edytor planu tylko na Programy, `program-panel.tsx`; D-180), a zmiana reguł działa od następnego wyboru reguły przez postać (komentarz `setProgram` w `src/browser/sim/game.ts`) — stąd „już w tym przejściu”, nie „od razu”.
- Słowo „przejście” zostaje: nazywa ekran, przycisk „Koniec przejścia” i zdania na innych ekranach; to zadanie usuwa tylko słowo „kopia”.
- Napisy trzymają testy w `tests/view/program-panel.test.mjs`, `tests/view/end-question.test.mjs`, `tests/view/chronicle.test.mjs`, `tests/view/hints-program-panel.test.mjs`, `tests/view/run-screen.test.mjs`, `tests/view/account-screen.test.mjs`, `tests/sim/copy-actions.test.mjs`, `tests/sim/hints.test.mjs` i `tests/sim/trip.test.mjs` (`git grep` na `f38cb91e`).
- Pojęcie „copy” w słowniku (`foundations/glossary.md`, wpis „copy”), słowo „copy” w angielskim tekście decyzji, testów i kodu oraz „kopia” w polskim tekście styleguide'u dla agentów zostają: nazywają mechanizm, którego gracz nie czyta.
- Pokrewne zadanie „trzy błędy ekranów z przejścia gry” (`the note of the related task about three screen errors, in the author's backlog`) dodaje na ekranie Programy przycisk „Kopiuj” i zmienia D-167, D-169 i D-442; to zadanie tych trzech decyzji nie zmienia, a słowo „copy” w ich tekście nazywa mechanizm, nie napis gry. Które z dwóch zadań scali się drugie, to zgra swoje zmiany decyzji z tym, co zastanie.
- Pokrewne, ale osobne: the related task note about carrying out after a program switch, in the author's backlog rozstrzyga regułę gry (czyj plan wyprawy obowiązuje po przełączeniu programu w trakcie przejścia); to zadanie zmienia tylko słowa i listę panelu.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- **D-166 — Where does the player see the player's programs and pick the one to edit?** (`foundations/decisions.md`, sekcja „Programs: ownership, names and the copy”). Dziś: „On the screen of a map run the program panel shows the copy, and its select list holds „Kopia w przejściu” at its top and the player's saved programs below it.” *Verification* mówi to samo („its select list holding „Kopia w przejściu” at its top and the saved programs below it”), uzasadnienie: „during a map run one list reaches both the copy and the saved programs, the copy first as what the map run carries out”, a *Rejected*: „„Kopia w przejściu” on the list of Programy — the list and the address would have to handle the copy, though a fix would then work from every place”.
  - Zmiana, którą robi to zadanie: lista panelu na ekranie przejścia trzyma na górze program, do którego należy kopia, pod jego nazwą, z „ — niezapisane zmiany” po niej, gdy kopia ma niezapisane zmiany, a pod nim pozostałe zapisane programy, bez drugiej pozycji tego programu (punkt 1 „To do”); *Verification* i uzasadnienie idą za tym, a odrzucona droga „„Kopia w przejściu” on the list of Programy” w *Rejected* traci cytat napisu, którego już nie ma, i mówi o kopii na liście Programy.
- **D-174 — How does the player switch the character to another program during a map run?** Dziś: „its click switches the character to that program at once, and the panel shows „Kopia w przejściu” again”; to samo w *Verification*, a uzasadnienie: „the unsaved changes of the old copy are lost without a question, the line „Niezapisane zmiany w kopii.” having warned of them”.
  - Zmiana, którą robi to zadanie: po kliknięciu panel pokazuje znów pierwszą pozycję listy, program, którym teraz gra postać; z *Verification* odpada przypadek „beside the copy's program”, bo ten program nie stoi już na liście osobno; cytat linii w uzasadnieniu idzie za punktem 3 „To do”.
- **D-171 — How does the program panel show the copy and its unsaved changes?** Dziś: „During a map run the program panel shows the copy under the heading „Kopia: {program name}”. While the copy's program is on the player's list and the copy differs from it as the copy was taken from it or last saved into it, the line „Niezapisane zmiany w kopii.” stands under the heading in the role `warning` […]”.
  - Zmiana, którą robi to zadanie: nagłówek „{program name}” i linia „Niezapisane zmiany.” (punkty 2 i 3 „To do”), w zdaniu, w *Verification* i w części „complies”.
- **D-168 — What becomes of a map run whose copy's program the player deletes?** Dziś: „the line „Niezapisane zmiany w kopii.” stands and „Zapisz jako nowy program” is active until the copy is saved as a new program”, to samo w *Verification*.
  - Zmiana, którą robi to zadanie: linia „Niezapisane zmiany.”; pozycja listy z punktu 1 „To do” pod nazwą, którą program miał, z dopiskiem.
- **D-172 — How does the game announce a save of the copy over a program that changed?** Dziś: „a line in the role `warning` beside the save buttons reads „Program {name} ma zmiany, których nie ma w tej kopii.” where the copy holds no unsaved changes and „Program {name} ma zmiany, których nie ma w tej kopii — zapis w programie je zastąpi.” where it holds some”, to samo w *Verification*.
  - Zmiana, którą robi to zadanie: oba brzmienia z punktu 4 „To do”.
- **D-342 — Which changes of the program give an entry of the chronicle, and how does it read?** Dziś wymienia „„Porzucono zmiany kopii”, „Zapisano kopię w programie „…”” […] „Zapisano kopię jako nowy program „…””.
  - Zmiana, którą robi to zadanie: trzy brzmienia z punktu 5 „To do”.
- **D-173 — What can the player do with the copy after a map run ends?**, **D-212 — How does a manual map run come back from a loaded saved game state?** i **D-96 — What does a player see before and after signing in?** W *Rejected* cytują linię „Niezapisane zmiany w kopii.” (D-173: „„Zakończ” acting at once with unsaved changes, the line „Niezapisane zmiany w kopii.” alone warning of it”; D-212 i D-96: „without the line „Niezapisane zmiany w kopii.” that warns before „Zakończ””).
  - Zmiana, którą robi to zadanie: cytat linii w nowym brzmieniu „Niezapisane zmiany.”; nic poza tym.
- **D-482 — How does the game teach a new player?** Bez zmiany; to zadanie ją spełnia: „A change that makes a hint's sentence untrue, or no longer the whole truth about the game, corrects that sentence in the same change.” (punkt 6 „To do”).
- **D-164 — Who owns a program?** Bez zmiany: „A change made during a map run goes into the copy and reaches the program only when the player saves it there or as a new program, or is dropped when the player discards it or switches the character to another program”.

## Settlements to record

Candidates: 3 shown, 2 accepted — 2026-12-08

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Na liście „Program:” ekranu przejścia program, którym gra postać, stoi raz, na górze, pod swoją nazwą, z dopiskiem przy niezapisanych zmianach; jego zapisanej wersji na tej liście nie ma. | sentence of D-166 · sentence of D-174 | pytanie „Co stoi na liście „Program:” panelu programu na ekranie przejścia…” | czy zostawić drugą pozycję tego samego programu i gdzie na liście stoi program postaci |
| 2 | Żaden napis gry nie nazywa kopią programu, którym gra postać w przejściu; gracz czyta o programie, który wybrał, i o jego niezapisanych zmianach. Zdanie mówi wprost o programie w przejściu i nie jest ogólnym zakazem słowa — przycisk „Kopiuj” na ekranie Programy go nie dotyczy. | sentence of D-171 | uwaga 6 Mariusza („Użytkownik nie musi wiedzieć że istnieje jakakolwiek kopia. Dla niego to jest program który wybrał.”); doradca dnia w imieniu Mariusza, 2026-12-08: „1 a […] Zdanie w D-171 ma wprost mówić o programie w przejściu, żeby nikt nie wziął go za ogólny zakaz słowa (przycisk „Kopiuj” na ekranie Programy go nie dotyczy).”; droga nie wybrana: bez zdania w decyzji — zakaz trzymają tylko testy napisów tego zadania i nowy napis może znów powiedzieć „kopia” | czy nowy napis o programie w przejściu — przyszła podpowiedź, wpis kroniki, zdanie panelu — może użyć słowa „kopia” |

## Out of scope

- Słowo „przejście” w napisach gry.
- Przycisk „Kopiuj” na ekranie Programy i zmiany D-167, D-169 i D-442 — robi je zadanie „trzy błędy ekranów z przejścia gry”.
