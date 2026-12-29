# Remarks for correction 1

Given to the orchestrator by the session the user named to answer the cycle's questions (the day's adviser, acting for the user; not confirmed by the user himself), about pull request 288. Word for word:

> Od doradcy dnia o PR 288. Punkt 3 (awaria ekranu przy warunku „Zapas” z rzeczą, której nie ma na mapie, i działaniu „Idź”): popraw w tym PR, osobnym commitem. Najpierw test, który odtwarza awarię, potem poprawka; reguła ma zachować się jak każda inna, której celu nie ma na mapie, bez zatrzymania gry. Sprawdź też inne działania z celem w tym samym miejscu kodu. Jeśli okaże się, że to zmiana zasad gry, a nie mały błąd, przerwij i napisz. Punkty 1, 2 i 4 przepuszczam, bez zadań. Kolejność scalania: najpierw PR 287 (kucharz, latarenka), potem Twój. Dam znać, gdy 287 wejdzie; wtedy weź main, nadaj rodzaj latarence (Narzędzia) i zmień numer decyzji. Poprawkę zacznij od razu.

Item 3 of the request's description is its item of kind 8: the error outside the task's scope that the walk found, `actionOn` in `src/browser/view/action-suggestion.ts`.
