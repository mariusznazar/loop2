checked 116 of 116, lacking 3

All three lack only a part of the sentence; the rest of each is held. All go back to the rule „States of shared controls”.

## Lacking

**13. Answer to the request for a password-reset link.**
- Held: `text`, the bar in the colour of the sentence, never `positive`, the place under the form (D-222, D-279); the thickness `--bar-width` (the sentence that stays).
- Held nowhere: the reason. The answer refuses nothing, so it does not stand in `warning`, though it stands where refusals stand. „The answer refuses nothing” stands only in the *Rationale* of D-222, which is no place.
- Goes back to: „States of shared controls”, bullet loading, its last sentence, in place of the one there now.
- Proposed: „Odpowiedź na prośbę o odnośnik do zmiany hasła (D-222) niczego nie odmawia, więc nie stoi w `warning`; ma belkę o grubości `--bar-width`.”

**71. Switch of joined buttons, the button in force under the pointer.**
- Held: the button not in force takes `highlight`, the one in force keeps its fill and text (test of `run-controls-look.test.mjs`).
- Held nowhere: the reason „bo `highlight` zostawiłby ciemny napis nieczytelny”. D-40 gives the fill and the text, not why the pointer leaves them. The nearest sentence, contrast 1,2:1 of `on-accent` on `highlight`, speaks of the main button only.
- Goes back to: „States of shared controls”, the entry of `react-joined-switch.tsx`.
- Proposed: „pod kursorem przycisk w mocy zostaje przy swoim wypełnieniu, bo na tle `highlight` jego ciemny napis byłby nieczytelny;”

**84. Checkbox, default.**
- Held: a frame in `control-border` and the text in `text` (list of states, bullet default).
- Held nowhere: that the frame goes round the whole row with the label, not the native box alone. The bullet default says only „ramka w `control-border`”, D-44 speaks of a native checkbox with its label, `checkbox.test.mjs` reads no style, and only the stylesheet (`.checkbox-row`) shows it. The entry names the row for the fill and the hover but the box alone for the focus, so the frame is open to both readings.
- Goes back to: „States of shared controls”, the entry of `react-checkbox.tsx`, after „Default —”.
- Proposed: „ramka w `control-border` wokół całego wiersza z etykietą, nie samego pola;”

## Covered by another place than the named one, or only together with it

- 4: the texts while waiting — D-514, as named; the names of the resting buttons „Wyślij odnośnik” and „Ustaw hasło” — D-96 and D-225.
- 6: the text — D-514, as named; that the button stands in the menu „Konto” — D-285.
- 7: D-97 gives „Wylogowywanie…” only for the save. The whole wait, the end of the session included — `tests/view/menu-bar.test.mjs` „while the page's logout waits „Wyloguj” reads Wylogowywanie…, disabled, …”.
- 69: the group, the variant and the one in force — as named; the one frame in `control-border` — `tests/view/run-controls-look.test.mjs` „the switch of joined buttons fills the button in force …” and „the frame of the switch is the buttons' own, …”.
- 98: the named tests, and for every pick cell, outside the rule panel too, `tests/view/shared-controls.test.mjs` „a greyed pick cell is aria-disabled, not disabled, …”; the reason, to read why it is greyed — D-306.
- 103: the order and the colour — the named tests; the reasons — D-486 („so that the player reads a description before a pick”) and D-42 (`text-disabled` has no threshold).

## Covered as named

1, 2, 3, 5, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 70, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 99, 100, 101, 102, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116

None of the 116 was already restored; 29, 53 and the shortened entries were compared with the text that stays in the file.

Judged as no requirement, no case and no reason, so not counted as lacking; the orchestrator may judge otherwise:
- 40, 114: the comparison with the look of the old Loop. The requirement and the reason stand without it.
- 66: „ekran Mapy zwijaka nie ma” — lists the state of the code; D-325 gives that screen no part that folds, and D-500 binds any fold added later.
- 79: „więc tekst pod menu zostaje pod ręką” — follows from the two sentences that stay (the click acts where it lands; a shadow would take the text under the menu below the threshold).
- 93: „jak rysuje makieta ekranu Postać (wiersz 81)” — the pointer to the mockup's line stands nowhere now. The requirement and its reason (the block of the pick stands on `highlight`) stand in the named test and in the rule „The screen Postać”.

## Unread material and searches

**Unread material:** none of what the entries name. Of the large test files only the named cases and those cited above were read, not whole files.

**Searches not found or unclear:**
- „niczego nie odmawia” / „refuses nothing” in the decisions, guidelines and `tests/view`: only the *Rationale* of D-222.
- „nieczyteln”, „1,2:1” in the guidelines and decisions: only the main button.
- styles of the checkbox (`.checkbox-row`) in `tests/`: none.

**Checks run:** reading and text searches only; no test was run. Working copies: `.runs/check-1/` (extracts of decisions and of the base rule, two scripts), removed.
