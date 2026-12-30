### Critical

None.

### Important

**1. The notice does not name a lost function, and says the whole part „Funkcje” was lost** (blocking, within the task)

- **Place:** `src/browser/sim/carried-programs.ts`, `carriedFunctions`: `lost` holds the name of each unreadable function, and only the boolean `unread` goes out. `src/browser/sim/carried-save.ts`, `carriedGame`: `if (functions.unread) unread.add("functions")`.
- **What is wrong:** where one function of several cannot be read, the notice says „Przepadło: część Funkcje, której nie dało się odczytać.” The other functions stand on the list, so the sentence is untrue. Its name is read but not told. Where a program used the function, the name still stands in the rule. Where none did, no text of the game says which function went.
- **Why it matters:** D-206 has the reader name to the player what was lost. D-96 has „Przepadło” name every lost thing, with the reason that each is named "so nobody has to search for what is missing". The notice is shown once and cannot be read again. The closest case, a program that cannot be read, is lost by its name (`programs.lost`), and an unreadable part is named only where the list itself cannot be read (`listRead`). `carriedFunctions` joins the two cases into one. The title of the slice is "a lost function says its name".
- **Evidence:** case 1 of `review-slice-14-probe.mjs`: functions „Jedzenie”, „Ognisko nocą” (unreadable, unused) and „Zwiad”; the list keeps two, and the notice holds „Przepadło: część Funkcje, której nie dało się odczytać.” and nowhere „Ognisko nocą”. The executor's own `.runs/checks/slice14-44.png` shows that sentence above a list „Funkcje” with two functions in it. `tests/sim/carried-functions.test.mjs` fixes the present answer by its constant `UNREAD`.
- **What a fix reaches:** give the names out of `carriedFunctions`, as `carriedPrograms` does; a kind of loss of its own; one case in `lostName` of `src/browser/view/carried-notice.ts` („funkcja {nazwa}”); „Funkcje” as a part only where the list itself is unreadable. The executor saw this and left it, since the view file is outside *Change*. That limit is a reason to widen the slice, and it does not lower the grade. The wording is the orchestrator's to settle.

