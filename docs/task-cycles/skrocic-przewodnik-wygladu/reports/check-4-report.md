checked 117 of 117, lacking 6

## 1. Lacking

Five of the six lack a reason only; 440 lacks a clause of a requirement. No binding decision text, invariant, rule of the styleguide or test assertion holds the parts below.

- **364.** Rule "A line at a text takes the colour of that text". The colours are held (D-331, D-149, D-329). Not held: that the frame of a map's circle and the frame of the card „Wyślij na wyprawę” are no frame at a text, with the reason that each goes round the circle or the card and not the text beside it. The list in D-499 of `accent` lines that are no frame at a text names neither, and D-279 does not either, while the rule tells a review to compare every such frame with the text it stands at. Proposed, after the sentence on the block over the screen:
  „Nie jest nią też ramka kółka mapy (D-331, D-149) ani karty „Wyślij na wyprawę” (D-329): obejmuje kółko albo kartę, nie tekst obok.”
- **396.** Rule "A block over the screen closes where the click lands". The two requirements (394, 395) are held by tests; neither test holds a reason, in its assertions or messages, nor does D-503 or D-396. Proposed, at the end of the paragraph on the sheet, with the two requirements shortened so that the reason has something to stand at:
  „Arkusz wysuwa się tylko w `@media (prefers-reduced-motion: no-preference)` i ma najwyżej 80 % wysokości okna. Powód: ruchu nie chce ten, kto go ograniczył, a wyższy arkusz chowałby „✕”.”
- **440.** Rule "Program editor and the editing of a rule", bullet on the touch field of the mark. The named rule says that the text of the control itself does not grow with its field („Rośnie pole dotyku, nie tekst: tekst stoi w środku celu”); it says nothing of the text of the row the control stands in, which is what the removed clause protects. The tests of the mark leave the touch field to the browser walk. Proposed:
  „W układzie telefonu pole dotyku znaku ma 48 × 48 px, czyli co najmniej `--touch-target-min` (D-396), i nie zmienia tekstu wiersza.” (the reason of the bullet stays)
- **443.** Rule "Program editor and the editing of a rule". D-295 and D-305 bind the behaviour (441, 442); neither binding text gives the reason. Proposed, as a bullet:
  „Zwinięta grupa pokazuje w nagłówku znak swojej reguły (D-295). Powód: gracz widzi, że coś w niej wymaga uwagi, zanim ją rozwinie.”
- **454.** Rule "Hints of the tutorial". D-529 and D-536 bind which places stay clear or light, and give no reason in their binding text. Proposed, as a bullet:
  „Krok i okno omijają pasek menu, wiersz ostrzeżeń i zdanie o stracie, a krok późniejszej chwili także nagłówek ekranu przejścia (D-536, D-529). Powód: tych miejsc gracz nie może stracić z oczu.”
- **457.** Rule "Hints of the tutorial". D-42 holds only that focus is visible. Not held: why the page must scroll by the game's own code — the window is pinned to the screen, so the browser does not scroll to it by itself. The test of 455 holds the behaviour without the reason. Proposed, in place of the bullet on the click:
  „Kliknięcie w przycisk okna nie przewija strony, także gdy zdanie o stracie zostawia oknu mniej miejsca, niż potrzebuje przycisk; fokus z klawiatury przewija ją wtedy, aż okno stoi całe. Powód: okno jest przypięte do ekranu, więc przeglądarka sama do niego nie przewinie, a fokus stałby poza widokiem (D-42).”

## 2. Covered by another place than the named one

- **411, 412, 413, 414** — already brought back: the rule "A picture of a character and the dot before its line name no one" holds the requirement for every picture of a character and every dot, with both reasons. The shared file in 413 is state of the code; D-446 binds that both places show the same picture.
- **428** — the named test holds only the move of a row for „każda zmiana zmienia regułę”; the whole case is held by D-131 (an edit after which the copy's rules or rule groups differ sets the streak and the count to zero). „Żadna zmiana nie pyta” is held by the cases of `tests/view/condition-window.test.mjs`, each of which expects the commit at the click: „+ warunek”, „+ nawias”, the switch, „W nawias” of a row and of a list, the moves, „Usuń warunek”, „Usuń nawias”. D-303 alone would not do: it speaks of rules and groups.
- **453** — D-529 holds the light sentence of a loss; that a sentence with no button stays dimmed follows only with D-482 (everything under the step or the window is dimmed and out of reach save what D-529 excepts) and D-286, which tells the two kinds of sentence apart.

## 3. Covered as named (105)

350-363, 365-395, 397-410, 415-427, 429-439, 441-442, 444-452, 455-456, 458-466

The entries marked "state of the code" or "state of the text" were read for a requirement: 353, 381, 420, 421, 449 and the paths of 460, 462, 463 required nothing. The one demand near 449, no step or window of a screen's own, stands in D-501 and in the rule's *Bad* line.

## 4. Remarks

- Judged covered, though the place holds the content in other words: 424 (D-491: the program check refuses a condition too deep, the editor makes none; the test asserts that no button is off) and 459 (D-536 gives one order of places for every step).
- Not a removal, seen on the way: the rule "Section headings, group headings and cards" calls the resource groups of „Co daje” group headings, with no bar, while `tests/view/map-catalog.test.mjs:606` asserts the look of a section heading, with the bar, for the headers of „Co daje” as well as „Postęp”.

**Unread material:** none of the named places. Of test files only the named cases and their helpers were read.

**Searches not found or unclear:** a reason for the sheet's reduced motion and height (`prefers-reduced-motion`, „reduced motion”, „ogranicz… ruch”, „less motion” in `foundations/` and `guidelines/`): found for the scene and other elements, none for the sheet.

**Checks run:** the binding text of each cited decision printed up to its first field; the body of each named test case read; the present rules of the styleguide read beside the base text of `238c6ce5`. No test was run.

**Working copies:** `.runs/check-4/` held the base text, printed decisions and three reading scripts; removed.
