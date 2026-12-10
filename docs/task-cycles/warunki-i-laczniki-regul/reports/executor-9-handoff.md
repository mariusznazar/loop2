# Handoff: executor-9, slice 9

You are the executor of slice 9 in a task cycle of the-way on the product loop2. The person who requested this cycle has delegated its intermediate choices to the orchestrator; no choice or go-ahead of the orchestrator is that person's approval.

- Worktree (work from its root): the task's worktree, branch `task/warunki-i-laczniki-regul`. Your slice's base, the head as you start: `52d747b72a3adc7eec3afa35d577082bf27a485c`. Dependencies are installed (`npm ci` done); Ruff for a changed Python file is `.runs/quality-venv/Scripts/ruff.exe` (`check` and `format --check`).
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), variant "a slice, or the retry of a slice".
- Stage and boundary: your slice alone, as the section below gives it; commit on the branch and return before review. Do not push.
- Trust boundary: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`. The cycle prepares the rise of the saved game's version and never deploys it.
- Limits on checks (they hold back no walk through the running game): never run `npm test` without a file, which is the whole gate; run one test file as `npm test -- <file>`. Never run the full `progression` measurement.
- `foundation_check.py` reads only the files git tracks: run it after your commit (or after `git add`), so that its verdict covers a new test file. A new test file of `tests/sim/` is listed in `stryker.config.json`.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`; plan: `.runs/task-cycles/warunki-i-laczniki-regul/plan.md`. Read of them what this handoff copies below; open more only where your slice needs it, and name the reach in your report.
- Your directory for working copies: `.runs/executor-9/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-9-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, commits, a one-line check result and the report's path.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond the ones this handoff names.
- Your slice changes what a user sees: walk it in the running game as `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`.
- Reference outside the worktree, read-only: the accepted mockup in `.runs/project-refinement/makieta-warunki-i-laczniki-regul/`.
- Slice 5 found: the window of a rule or group whose condition is a list opens with no focus inside and no pick standing open, because it asks for a field such a holder lacks (a saved game can hold one); your slice's window opens on the first row.

## Your slice, copied word for word from the plan

### Slice 9 — the window shows a joined condition as a list

- **Goal:** In the window of a rule and of a group the field „Warunek” is a list (To do 2; Foundation entries, rows 10 and 11): over each list of two parts or more the switch „wszystkie / którykolwiek”, a button of two halves with the chosen one looking as a button chosen in a group (D-44); under it the rows, each a cell with the sentence of its condition; one row open at a time, its pick unfolding under it — condition, then number and target where it has them, today's pick — with a line in `selected` at its left; a list in a list indented with a line at its left. The window opens on the first row in the order the row reads, into brackets; after the last field of a row the window goes to the action in the window of a rule and stays on that row in the window of a group; a tap on another row opens it on its pick of a condition; the window of a rule keeps its fields of the action under the condition. Every control holds the touch target of 48 × 48 px in the phone layout (D-396), and at a page area 360 px wide nothing scrolls to the side and no text crosses its frame, with a condition of a list and a bracket in it. The window uses the edits of Slice 8, which build and change a joined condition by the address of a row, and keeps its look in the roles and tokens the styleguide gives; the look comes from the accepted mockup with the threshold of question 4, its dashed buttons excepted (Choice „no dashed look”: "„+ warunek”, „+ nawias” and „+ reguła” take the look D-44 gives them, not the dashed look of the mockup, which D-44 and the styleguide give to „+ postać” alone."). „+ warunek” and „+ nawias” under every list, and the stop of the indent at 360 px, are Slice 10's; the deletion of a row and of a bracket, „W nawias” and the arrows of a row are Slice 11's. The code of the field stands in the new `src/browser/view/condition-field.tsx`, so that `src/browser/view/rule-panel.tsx` and `RulePanelView` stay under the thresholds of D-425. The tests come first, in the new file `tests/view/condition-window.test.mjs`, each holding a sentence of the changed D-306 or D-288 with its `decision:` line; the tests of the window that exist stay green. Until Slice 10 no condition can be added in the window, so the walk takes a game state composed as section "Compose a game state" of `.claude/skills/loop2-play/SKILL.md` gives, holding a rule and a group whose conditions are joined, a bracket among their parts: walk in the running game, in both layouts, To do 2 as far as this slice makes it — the switch, the rows, the open row and its pick, the order of the fields. The walk of To do 1, of To do 3 in the chronicle and the end window and of To do 4, which Slices 5 and 8 left to this slice, is left in turn to Slice 10, where a joined condition is built in the window, and so is To do 7 for a condition three brackets deep. The report names each departure from the mockup and why, for the request. Slice 1 moved `columnsOf` and `drawnColumns` from `src/browser/view/rule-panel.tsx` to `src/browser/view/rule-pick.tsx`: this slice corrects the comments of the stylesheet about lines 427 and 595 that still name the old file; Slice 11 corrects the sentence of the styleguide that does.
- **Change:** `src/browser/view/rule-panel.tsx` · `src/browser/view/condition-field.tsx` · `src/browser/view/rule-pick.tsx` ·
  `src/browser/program-panel.css` · `tests/view/condition-window.test.mjs`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:30-41` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:49-53` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:70-74` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:87-91` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:129-134` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:166-172` Questions carried to cycle ·
  Foundation entries, rows 10 and 11 · `foundations/decisions.md:10187-10320` D-288 ·
  `foundations/decisions.md:10797-10852` D-306 ·
  `foundations/decisions.md:11071-11086` D-486 · `foundations/decisions.md:5175-5198` D-44 ·
  `foundations/invariants.md:478-496` browser-view-token-values; browser-view-focus-outline · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:12-173` Roles; Each role in its meaning; Every background with its text; No value in place of a design token; Visible focus ·
  `guidelines/styleguide-browser-view.md:243-301` States of shared controls ·
  `guidelines/styleguide-browser-view.md:618-792` Two layouts and one threshold between them; Nothing scrolls to the side in the phone layout, and no text crosses its frame; Everything is done by touch, and every control holds the touch target; A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:906-916` Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1463-1643` Program editor; The window of a rule and of a rule group ·
  `src/browser/view/condition-edits.ts:1-40` · `src/browser/view/condition-edits.ts:113-336` the address of a row and the edits of its condition ·
  `src/browser/view/condition-edits.ts:464-477` the switch of a list · `src/browser/view/rule-sentence.ts` ·
  `.claude/skills/loop2-play/SKILL.md` · the accepted mockup in .runs/project-refinement/makieta-warunki-i-laczniki-regul/ of the main checkout (../../project-refinement/makieta-warunki-i-laczniki-regul/ from the worktree's root) (notatka.md and the pictures po/komputer-programy-okno.png, po/telefon-przejscie-okno.png and przed/komputer-programy-okno.png), read only
- **Model:** strongest — the field is designed within the threshold of the mockup and measured at 360 px
- **Risk:** none
- **Checks:** the failing tests of `tests/view/condition-window.test.mjs` first · `npm test -- tests/view/condition-window.test.mjs` ·
  `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/rule-window.test.mjs` ·
  `npm test -- tests/view/program-panel.test.mjs` · `npm test -- tests/view/item-verb-panel.test.mjs` ·
  `npm test -- tests/view/gear-rule-panel.test.mjs` · `npm test -- tests/view/rule-panel-descriptions.test.mjs` ·
  `npm test -- tests/view/hints-program-panel.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_browser_view_focus_outline.py` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  `python -B .the-way/elements/common/foundation_check.py` · the measurement of section "Check the phone layout" of
  `.claude/skills/loop2-play/SKILL.md` at a page area 360 px wide, with a condition of a list and a bracket in it open in the window,
  its lists `contentWiderThanItsBox`, `outsideTheWindow` and `controlsSmallerThan48` empty
- **Depends on:** Slice 8 · Foundation entries, rows 10 and 11

Rows of the task's *Settlements to record* that the section above names:
- row 2 — W oknie reguły i w oknie grupy pole „Warunek” to lista: przełącznik „wszystkie / którykolwiek”, pod nim wiersze warunków, „+ warunek” i „+ nawias”; lista w liście stoi wcięta, z linią po lewej. (entry D-288, foundations/decisions.md:10233-10390)
- row 3 — Każdy wiersz warunku w polu „Warunek” otwiera dzisiejszy wybór warunek → liczba → cel; pola okna idą dalej do czynności i jej celu. (entry D-306, foundations/decisions.md:10883-10946)
- row 4 — Wiersz reguły i nagłówek grupy pokazują warunek z kilku warunków w liniach: każdy warunek w osobnej linii, łącznik słowem na początku linii („i …”, „lub …”), nawias wcięty i w nawiasach, czynność „→ …” pod warunkami; kronika podaje to samo zdanie jednym ciągiem. (entry D-288, foundations/decisions.md:10233-10390)

## Current ranges

The entries and files moved since the plan was written; these ranges hold.

- `foundations/decisions.md:10187-10320` of the plan is now `foundations/decisions.md:10233-10390`
- `foundations/decisions.md:10797-10852` of the plan is now `foundations/decisions.md:10883-10946`
- `foundations/decisions.md:11071-11086` of the plan is now `foundations/decisions.md:11164-11180`
- `foundations/decisions.md:5175-5198` of the plan is now `foundations/decisions.md:5175-5199`
- `foundations/invariants.md:478-496` of the plan is now `foundations/invariants.md:478-497`

## Rows of the plan's *Foundation entries* your section names

The foundation step has written rows 1, 3 to 11 and 13 (commit be8dff7a); the new decision is D-491.

- row 10 (D-306, foundations/decisions.md:10883-10946): | D-306 — each condition of the field „Warunek” opens the pick condition, number, target, and after the target of a condition the window goes on to the action | decision change | *Settlements to record*, row 3 | Slices 8 and 9 |
- row 11 (D-288, foundations/decisions.md:10233-10390): | D-288 — the field „Warunek” of the window of a rule and of a group as a list (switch „wszystkie / którykolwiek”, rows, „+ warunek”, „+ nawias”, a list in a list indented with a line at its left), and the row of a rule and the header of a group showing a joined condition in lines, the connective's word at the start of a line, a bracket indented and in parentheses, the action under the conditions, the chronicle giving the same sentence in one string | decision change | *Settlements to record*, rows 2 and 4 | Slices 8, 9, 10 and 12 |

## Passages of the task your *Read* names, word for word

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 30-41:

1. Warunek reguły programu i warunek grupy reguł to jeden warunek z zamkniętej listy albo lista warunków z jednym łącznikiem — „wszystkie” (AND) albo „którykolwiek” (OR) — której każda pozycja to warunek z zamkniętej listy albo kolejna taka lista; lista w liście to nawias, dowolnie głęboko, a na jednym poziomie AND i OR się nie mieszają. Gracz składa go w edytorze programu z listy i nigdy nie wpisuje go jako tekstu (projektowany wpis „How does a program rule join several conditions?”; pytanie 1). Sprawdzenie programu odrzuca listę pustą — warunek nigdy nie zostaje pusty — a przyjmuje nawias o tym samym łączniku co lista, w której stoi, oraz „Zawsze”, powtórzony warunek i warunki sprzeczne w jednej liście: sprawdza tylko, czy każda pozycja należy do zamkniętej listy (D-23). Edytor nie ogranicza głębokości nawiasów; program tak głęboki, że kod go nie przeczyta, sprawdzenie odrzuca jak każdy program wadliwy, zamiast się wywrócić. Reguły stworzeń (`src/browser/sim/data/creatures.ts`) zostają przy jednym warunku — projektowany wpis mówi tylko o regule programu i grupie reguł.
2. W oknie reguły i w oknie grupy pole „Warunek” staje się listą: przełącznik „wszystkie / którykolwiek”, pod nim wiersze warunków, z których każdy otwiera dzisiejszy wybór (warunek → liczba → cel), „+ warunek” i „+ nawias”; lista w liście stoi wcięta, z linią po lewej (pytanie 1). Okno otwiera się na pierwszym wierszu warunku; po celu wiersza wybór idzie do czynności (wiersz 3 *Settlements to record*). „+ warunek” dokłada wiersz „Zawsze” otwarty na swoim wyborze, jak „Dodaj regułę” dokłada „Zawsze → Eksploruj”; „+ nawias” dokłada nawias z jednym takim wierszem, z łącznikiem przeciwnym do łącznika listy, w której staje; warunek z kilku warunków zaczyna od „wszystkie”. Opis prośby o scalenie mówi, że nowy wiersz „Zawsze” w liście „którykolwiek” czyni cały warunek spełnionym, dopóki gracz nie wybierze warunku. Każdy wiersz i każdy nawias da się usunąć z okna, jak regułę jej „Usuń”; ostatni wiersz warunku nie zostawia warunku pustego (punkt 1) — czy jego „Usuń” stoi wyszarzone, czy zamienia warunek w „Zawsze”, ustala cykl. Gracz bierze w nawias wiersz albo cały warunek, który już stoi, i przestawia wiersz w obrębie jego listy, nie wybierając warunków od nowa; jak wyglądają te kontrolki (np. „W nawias” oraz „↑” i „↓” przy otwartym wierszu, jak strzałki reguł), ustala cykl i pokazuje na zrzutach w prośbie o scalenie, z progiem z pytania 4 (punkt 11); każda ma cel dotyku 48 × 48 px na telefonie (punkt 7). Przenoszenia wiersza z jednego nawiasu do innego zadanie nie daje — taka przebudowa idzie przez usunięcie i ponowny wybór (pytanie 14, wiersz 19 *Settlements to record*). Granice, w których cykl projektuje te kontrolki (przegląd decyzji, które dokument zostawia wykonawcy, `.runs/decisions-list/warunki-i-laczniki-regul.md` repozytorium loop2, *Verdicts — redo for To do 2*); pierwszą i czwartą z nich — kontrolki wierszy warunku w oknie w każdym układzie, przy zdaniu D-288 o układzie komputera, które dotyczy strzałek i „Usuń” samej reguły i grupy, oraz łącznik inny niż lista obok przy braniu w nawias — przyjął człowiek (doradca dnia w imieniu Mariusza, 2026-12-10: „Zawężenie D-288 do strzałek i Usuń samej reguły i grupy oraz łącznik przeciwny przy objęciu nawiasem — przyjęte.”):
   - kontrolki wierszy warunku — usuwanie wiersza i nawiasu, branie w nawias, strzałki wiersza — stoją w oknie reguły i grupy w każdym układzie, także w układzie komputera, bo poszczególne warunki składa się tylko w oknie; to inne kontrolki niż „↑”, „↓” i „Usuń” samej reguły i grupy, które zostają tam, gdzie stawia je D-288, i mają własne nazwy, inne niż „W górę”, „W dół” i „Usuń” reguły (`src/browser/view/rule-window.tsx`), bo w układzie telefonu stoją w jednym oknie z nimi (punkty 9 i 10);
   - „+ warunek” i „+ nawias” stoją pod każdą listą, na jej wcięciu, jak w makiecie, a nowy wiersz staje na końcu listy;
   - otwarty jest naraz jeden wiersz, a dotknięcie innego wiersza otwiera go na wyborze warunku; po „W nawias” i po strzałce ten sam wiersz zostaje otwarty na tym samym polu i idzie za swoim nowym miejscem, jak reguła przesunięta strzałką (D-306); w oknie grupy, które nie ma czynności, okno po celu wiersza zostaje na nim;
   - nowa lista, którą tworzy branie w nawias, ma łącznik inny niż lista obok niej: wzięty w nawias wiersz — inny niż łącznik jego listy, jak przy „+ nawias”; wzięty w nawias cały warunek — inny niż łącznik tej listy. Nawias stoi więc tam, gdzie zmienia się łącznik (pytanie 1), a w przykładzie pytania 14 Szczapa trafia od razu do listy „którykolwiek”, bez przełączania. Czy w nawias da się wziąć także nawias, ustala cykl;
   - strzałka przesuwa wiersz o jedno miejsce w jego liście, a obok nawiasu zamienia się z całym nawiasem i do niego nie wchodzi; na końcach listy strzałka jest wyłączona; czy nawias ma własne strzałki, ustala cykl;
   - żadna lista, także nawias, nie zostaje pusta (punkt 1); jak działa „Usuń” ostatniego wiersza nawiasu — wyszarzone, usuwa nawias czy zamienia go w „Zawsze” — ustala cykl, ważąc to, że kontrolka, która przy warunku z jednego wiersza nigdy nie działa, zajmuje w każdym oknie reguły na telefonie linię 48 px; usunięcie wiersza i nawiasu nie pyta, jak usunięcie reguły i grupy (D-303);
   - po usunięciu wiersza albo nawiasu fokus idzie na wiersz, który stoi teraz w jego miejscu, inaczej na wiersz przed nim, inaczej na „+ warunek” jego listy (reguła styleguide'u „Focus does not fall to the page”);
   - każda z tych czynności i każda inna, po której zapisany warunek jest inny, jest zmianą reguły: daje wpis kroniki (D-342), zeruje serię (D-131) i licznik „Wykonano n×” (D-93); opis prośby o scalenie mówi, że przestawienie wierszy listy zeruje serię i licznik, choć reguła działa tak samo.
3. Wiersz reguły i nagłówek grupy w liście reguł, na ekranie Programy i na ekranie przejścia, pokazują warunek z kilku warunków tak: każdy warunek w osobnej linii, łącznik słowem na początku linii („i …”, „lub …”), nawias wcięty i w nawiasach, czynność „→ …” pod warunkami — np. „Mam co najmniej 5 szt. · Patyk / i Mam co najmniej 2 szt. · Jagoda / i Mam co najmniej 1 szt. · Kieł wilka / → Wytwórz — Nóż z kła” (ukośnik = nowa linia). Wpis kroniki o zmianie reguły (D-342) podaje to samo zdanie jednym ciągiem (pytanie 2), ze słowami łączników i z nawiasami; tak samo jednym ciągiem stoi reguła na liście reguł, które w przejściu nie ruszyły (`unfiredRules` w `src/browser/view/end-window-lines.ts`), a oba zdania daje jedna funkcja.
4. Postać wybiera regułę i grupę według całego warunku: reguła albo grupa jest spełniona, gdy spełnione jest całe wyrażenie, a znaki stanu (D-308) i powód reguły, która nie może ruszyć (D-310), liczą cały warunek. Regułę albo grupę, której którakolwiek część warunku albo cel tej części leży poza repertuarem postaci, symulacja pomija w całości, jak dziś regułę i grupę z takim warunkiem (D-126, D-127) (pytanie 8). Znaki stanu idą za D-308 bez zmiany jego słów: taka reguła świeci na bursztynowo z powodem „jeszcze nieodkryte: {nazwa}”, gdzie {nazwa} to pierwsza część poza repertuarem w kolejności, w jakiej czyta się wiersz, w głąb nawiasów (jak dziś `undiscoveredPart` w `src/browser/sim/understanding.ts`); taka grupa liczy się jak grupa, której warunek nie jest spełniony — jej pasek i paski wszystkich jej reguł są ciemne, bez powodu.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 49-53:

6. Edytor programu — na ekranie Programy i na ekranie przejścia, w układzie komputera i w układzie telefonu — jest czytelniejszy niż dziś w całości: wiersze reguł, nagłówki grup, okno reguły i okno grupy, nie tylko miejsce warunku złożonego (definicja, „In scope”, pozycja 7). Co w dzisiejszym edytorze najbardziej się zlewa, zapisy nie mówią (pytanie 5); kierunek zmiany pokazuje makieta, przyjęta przez doradcę dnia z uwagami (pytania 3 i 12): czynności w jednej kolumnie pod warunkami, łącznik słowem na początku linii, kolory stanu reguł na ekranie przejścia zostają, okno składa listy czytelnie. Cykl bierze z makiety układ wierszy reguł, nagłówków grup oraz okna reguły i grupy, z progiem z pytania 4 (punkt 11). Uwagi doradcy są wskazówkami dla cyklu:
   - długość: lista na ekranie Programy rośnie w makiecie z ok. 615 do ok. 960 px, głównie przez reguły z jednym warunkiem, które zajmują dwie linie (np. „Zawsze / → Idź — ognisko”); reguła z jednym warunkiem może zostać w jednej linii jak dziś (warunek → czynność), a w osobnych liniach stoją tylko warunki złożone — cykl wybiera, co czyta się lepiej, i pokazuje w prośbie o scalenie zestawienie obu na tym samym programie, w układzie komputera i przy 360 px;
   - nawias na liście (w makiecie reguła 1.2): nawias otwierający stoi przesunięty w prawo względem kolumny tekstu i wygląda jak błąd wyrównania; nawias ma stać tak, żeby warunki w nim zaczynały się w tej samej kolumnie co pozostałe, albo lista pokazuje nawias jak okno — wcięciem z linią po lewej — żeby lista i okno mówiły tym samym językiem;
   - trzy poziomy nawiasów przy 360 px nie przechodzą w makiecie sprawdzenia: cykl ogranicza wcięcie na kolejnych poziomach, bez blokowania „+ nawias”, bo wpis mówi o dowolnej głębokości (punkt 7), i pokazuje ten przypadek na zrzucie w prośbie o scalenie.
7. Edytor po zmianie mieści się w układzie telefonu przy 360 px bez przewijania w bok i bez tekstu poza ramką, także przy warunku zagnieżdżonym w kilku nawiasach, a każda jego kontrolka ma cel dotyku co najmniej 48 × 48 px (D-396). Głębokość nawiasów zostaje dowolna (punkt 1); od pewnego poziomu wcięcie przestaje rosnąć, a od którego i jak gracz widzi wtedy głębokość, ustala cykl po pomiarze przy 360 px (w makiecie przy trzecim poziomie przełącznik „wszystkie / którykolwiek” wychodzi o 3 px poza ramkę; tak samo trzecia wskazówka werdyktu makiety, punkt 6).

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 70-74:

- Pytanie 1 (pytanie planu: „Jak edytor programu pokazuje wyrażenie warunków z łącznikami i nawiasami i jak gracz je buduje, czytelnie i wygodnie, także na telefonie?” — rozstrzygają je razem pytania 1, 2 i 3): jak gracz składa warunek z kilku warunków w oknie reguły i w oknie grupy?
  - Answer: listy warunków z jednym łącznikiem. Warunek to lista warunków, nad którą gracz wybiera „wszystkie” (AND) albo „którykolwiek” (OR); każda pozycja listy to jeden warunek z dzisiejszego wyboru (warunek → liczba → cel) albo kolejna taka lista — to jest nawias. W oknie pole „Warunek” staje się listą: przełącznik „wszystkie / którykolwiek”, pod nim wiersze warunków, z których każdy otwiera dzisiejszy wybór, „+ warunek” i „+ nawias”; lista w liście stoi wcięta, z linią po lewej. Na jednym poziomie nie da się zmieszać AND i OR, więc gracz nie uczy się kolejności działań — nawias stoi dokładnie tam, gdzie zmienia się łącznik. Koszt: nowy kształt warunku w programie, w zapisie gry i w programach wzorcowych, przebudowane pole warunku w oknie reguły i grupy, zmiana D-23, D-288 i D-306. Słaby punkt, który pytanie podało: „A i B lub C” trzeba od razu rozpisać na „(A i B) lub C” albo „A i (B lub C)”, jednym dotknięciem więcej; każdy poziom nawiasu zabiera wcięcie, więc przy 360 px głęboki nawias zwęża wiersze (ile poziomów mieści się czytelnie — niezmierzone).
  - Not chosen:
    - wyrażenie z klocków: warunki, między każdymi dwoma łącznik „i” albo „lub” (dotknięcie przełącza), nawiasy „(” „)” jako osobne klocki, które gracz wstawia, „i” wiąże mocniej niż „lub” — „Koszt: to, co w a, i reguła kolejności, której gracz nie widzi na ekranie („A lub B i C” znaczy „A lub (B i C)”); wstawianie i przesuwanie nawiasów palcem przy 360 px i sprawdzanie nawiasów bez pary. Cofnięcie później: drogie, jak w a.”
  - Source: doradca dnia w imieniu Mariusza, z jego ustalenia, 2026-12-10, odpowiedź na pakiet rundy 1 doprecyzowania Projektu 3: „WSZYSTKIE REKOMENDACJE I WSZYSTKIE ODPOWIEDZI Z CZĘŚCI C PRZYJĘTE, POZA: […]” — tego pytania (T6 Q1) nie ma wśród wyjątków, więc przyjęta droga polecana a.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 87-91:

- Pytanie 4: czy odpowiedzi tego zadania o wyglądzie i makieta wiążą agenta dosłownie, czy są progiem?
  - Answer: próg, jak w zadaniach 3, 17, 18, 19, 20 i 21 Projektu 2: odpowiedzi i makieta są punktem wyjścia; agent może od nich odejść w wyglądzie, słowach, proporcjach, odstępach i ułożeniu, pokazuje to na zrzutach w prośbie i mówi, od czego odszedł i dlaczego; nie sięga po warianty niewybrane i nie zmienia sposobu składania warunku z pytania 1. Koszt: odejście, które się nie spodoba, cofa jedna uwaga do prośby. Słaby punkt, który pytanie podało: agent może odejść od makiety w szczegółach, które już oceniono.
  - Not chosen:
    - dosłownie — „Koszt: każde ulepszenie, które agent zobaczy przy robocie, czeka na twoją uwagę przy przeglądzie; edytor wyjdzie najwyżej tak dobry, jak opisują go odpowiedzi i makieta. Cofnięcie później: zero.”
  - Source: doradca dnia w imieniu Mariusza, 2026-12-10, jak przy pytaniu 1 — tego pytania (T6 Q4) nie ma wśród wyjątków, więc przyjęta droga polecana a.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 129-134:

- Pytanie 12: jaki werdykt dostaje makieta edytora z pytania 3 i co z niej bierze cykl?
  - Answer: makieta przyjęta z uwagami. Kierunek przyjęty: czynności w jednej kolumnie pod warunkami, łącznik słowem na początku linii, kolory stanu reguł na ekranie przejścia zostają, okno składa listy czytelnie; cykl bierze z makiety układ wierszy reguł, nagłówków grup oraz okna reguły i grupy, z progiem z pytania 4. Uwagi 1–3 doradcy — długość listy przez reguły z jednym warunkiem w dwóch liniach, nawias na liście przesunięty względem kolumny tekstu, trzy poziomy nawiasów przy 360 px — wchodzą do punktu 6 *To do* jako wskazówki dla cyklu, nie jako wymagania, bez nowej makiety (najbliżej drogi b pytania, z tą różnicą, że poprawki są wskazówkami, a dwie z nich zostawiają wybór cyklowi). Uwaga 4 odpowiada na pytanie 14. Obejrzane obrazki: `po/komputer-programy-lista.png`, `po/komputer-programy-okno.png`, `po/telefon-przejscie-lista.png`, `przed/komputer-programy-lista.png` w katalogu makiety `.runs/project-refinement/makieta-warunki-i-laczniki-regul/` repozytorium loop2.
  - Not chosen:
    - przyjęta jako kierunek, bez uwag — „punkt 6 *To do* mówi, że cykl bierze z makiety układ wierszy reguł, nagłówków grup i okna reguły i grupy, z progiem z pytania 4 (może odejść w szczegółach i powie dlaczego); zadanie idzie dalej do gotowości. Koszt: nic teraz. Cofnięcie później: uwaga do prośby o scalenie.”
    - odrzucona — „agent rysuje makietę od nowa według twoich uwag, a zadanie czeka na drugi werdykt, jedną rundę dłużej. Koszt: druga makieta i runda. Cofnięcie później: zero.”
  - Source: doradca dnia w imieniu Mariusza, który wydaje werdykt o makiecie z odpowiedzi na pytanie 3, 2026-12-10: „T6 Q12 (makieta edytora) - przyjmuję z uwagami (obejrzane: po/komputer-programy-lista, po/komputer-programy-okno, po/telefon-przejscie-lista, przed/komputer-programy-lista). Kierunek dobry: czynności w jednej kolumnie pod warunkami, łącznik słowem na początku linii, kolory stanu reguł na ekranie przejścia zostają, okno składa listy czytelnie. Uwagi dla cyklu, jako wskazówki: 1. Długość: lista na Programach rośnie z ok. 615 do ok. 960 px głównie przez reguły z jednym warunkiem, które zajmują teraz dwie linie (np. Zawsze / -> Idź - ognisko). Reguła z jednym warunkiem może zostać w jednej linii jak dziś (warunek -> czynność), a w osobnych liniach stoją tylko warunki złożone; cykl wybiera, które czyta się lepiej, i pokazuje w PR-ze zestawienie obu na tym samym programie, komputer i 360 px. 2. Nawias na liście (reguła 1.2): nawias otwierający jest przesunięty w prawo względem kolumny tekstu, więc wygląda jak błąd wyrównania. Nawias ma stać tak, żeby warunki w nim zaczynały się w tej samej kolumnie co pozostałe, albo lista pokazuje nawias tak jak okno - wcięciem z linią po lewej - żeby lista i okno mówiły tym samym językiem. 3. Trzy poziomy nawiasów przy 360 px nie przechodzą sprawdzenia: cykl ogranicza wcięcie na kolejnych poziomach (bez blokowania + nawias, bo wpis mówi o dowolnej głębokości) i pokazuje ten przypadek na zrzucie w PR-ze.”

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 166-172:

## Questions carried to cycle

- Kształt warunku złożonego w programie, w zapisie gry i w programach wzorcowych oraz nowy numer wersji zapisu (D-206) — wybór cyklu, w granicach:
  - edytor, sprawdzenie programu, zdanie reguły i porównanie „ta sama reguła” (`sameData`, `reconcileCounts`) zgadzają się co do jednej postaci każdego warunku; edytor zapisuje tylko to, co sprawdzenie odbuduje bez zmiany, bo inaczej zapis gry zostaje odrzucony i gra zaczyna się od nowa (D-206);
  - czynność edytora, po której warunek czyta się i działa tak samo, nie jest zmianą reguły — nie zeruje serii (D-131) ani licznika „Wykonano n×” (D-93) i nie daje wpisu kroniki; dlatego lista z jednym warunkiem albo nie zostaje w programie, albo nie ma przełącznika „wszystkie / którykolwiek” (makieta stawia przełącznik tylko nad listą z co najmniej dwiema pozycjami);
  - lista warunków ma zawsze tę samą kolejność kluczy;
  - jedna postać obowiązuje też na najwyższym poziomie: warunek z jednego wiersza i lista z jednym wierszem na najwyższym poziomie czytają się tak samo, więc w programie stoi tylko jedna z tych postaci (którą — wybór cyklu); nawias z jednym wierszem zostaje nawiasem i czyta się „(…)”, więc jest inną postacią niż sam wiersz, a jego dodanie albo zdjęcie jest zmianą reguły.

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
