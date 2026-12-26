checked 116 of 116, lacking 3

Each of the three lacks a part of its sentence, not the whole. No entry of this part was found already restored as a marked restoration.

## Lacking

### 132 — item tile, disabled (part: the frame)

- **What no place holds:** a disabled item tile has its frame in `control-border`. The named test („the stylesheets draw an item tile 56 px square …”) reads of a disabled tile only the colour of the tile and of its count (`text-disabled`), never its frame. The bullet „disabled” of the list of states says only „tekst w `text-disabled`”; it names no frame, while the bullet „hover” does. D-274 speaks of the main button and the action of a section, and the tests that read the frame of a disabled button cover those two, the destructive button and the tile of a slot of the gear, not the item tile. The other half of the sentence (content in `text-disabled`) is covered by the named test.
- **Goes back to:** „States of shared controls”, bullet „disabled”.
- **Proposed wording** (the bullet whole): „disabled — tekst w `text-disabled`; wyłączony kafel przedmiotu ma ramkę w `control-border`, jak każdy wyłączony przycisk z ramką;”

  The wording does not say it of every control, since the tile of a character that takes no pick has its frame in `text-disabled` (D-505).

### 208 — the track of the bar of practice, 2:1 (part: the reason)

- **What no place holds:** the reason of the threshold: so that the track does not merge with the background it stands on. D-513 and the invariant `design-token-contrast` hold the number, the three backgrounds, „pairs of its own” and „a floor of the product that no criterion of WCAG sets”, but not what the floor is for. The reasons of the single backgrounds are held: `page` by „Section headings, group headings and cards” (the content of a tab stands on the page, with no card), `highlight` by D-500 (the whole row of a collapser takes `highlight` under the pointer).
- **Goes back to:** „Contrast of every pair”, the list „poza nimi”.
- **Proposed wording** (a new bullet): „próg 2:1 toru paska wprawy drzewa, `text-disabled` (D-513), jest po to, żeby tor nie zlał się z tłem, na którym stoi;”

### 214 — a block over the screen with no shadow (part: the reason)

- **What no place holds:** for the blocks the tutorial does not dim — the window and the sheet of the details of an item, the sheet of a card of Wiedza, the explanation of the plaque, „Autorzy grafiki”, the menu „⋯” — that the amber frame is what sets them apart from the screen in place of a shadow or dimming. D-499 and D-40 give the frame and its 3:1, not this purpose. The rule „Menu bar, the menu „Konto” and the list of programs” says it of the menu „Konto” alone, so it covers fewer cases. The bullet that stayed gives another reason (a lightened shadow would not render what the mockups draw).
- **Goes back to:** „Contrast of every pair”, the second bullet („brak cienia pod okienkami i arkuszami …”).
- **Proposed wording** (added at the end of that bullet): „blok, którego samouczek nie przyciemnia, odcina od ekranu bursztynowa ramka, tak jak menu „Konto””

## Covered by another place than the named one

In each of these the named place holds the rest of the sentence; the place below holds the part the named one does not.

- 133 — the reason for error stands in `NOT_APPLYING.buttonError` of `src/browser/kitchen-sink/sample-parts.tsx`, shown on the page (`ITEM_TILE_NOT_APPLYING` holds empty and loading).
- 151 — the three reasons stand in `NOT_APPLYING` of `src/browser/kitchen-sink/sample-parts.tsx`, which `explainSample` shows.
- 165 — the frame of the strip of a region: also the rule „Section headings, group headings and cards” („pas, który ma własną cienką ramkę w `divider`”).
- 188 — the text of a selected button under the pointer: „States of shared controls”, bullet „hover” („ramka i rola tekstu bez zmiany”); the named test reads it at rest.
- 190 — „tylko” of `on-accent`: the row `on-accent` of the table „Roles” together with the rule „Each role in its meaning”.
- 193 — state of the code, and it requires nothing; the sentence that the rule does not decide whether such a track needs a text role stayed in „Every background with its text”.
- 206 — the dot of the tab: D-499 too (`discovery` on a tab only as the dot).
- 228 — that words stand beside the icon over the head: D-320; the colour: D-43, as named.

## Covered as named

117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 189, 191, 192, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 207, 209, 210, 211, 212, 213, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 229, 230, 231, 232

Entries marked „state of the code” in this list: 209 (the ratios are values of today; that the threshold does not hold for text stands in D-42), 231 (the parts that require something — geometry computed in TypeScript, positions as percentages of the frame — stay in „No value in place of a design token”), 232 (the size of its own stands in D-349).

**Unread material:** of `guidelines/styleguide-browser-view.md` as it stands, the sections of the screens other than „The screen Mapy”, the list of accounts, „Examples” and „Where in code” were not read whole; of the decisions, only the binding text of those the entries name and of the ones cited above (D-505 in the quotation of its test); of the test files, only the cases named in the list and the cases on a disabled button.

**Searches not found or unclear:** a test that reads the frame of a disabled item tile: none found in `tests/view/shared-controls.test.mjs`; `tests/view/headquarters-screen.test.mjs`, the only other test file that names the item tile, holds no case on a disabled one (searched by „disabled” and „item-tile”). The purpose of the 2:1 track and of the amber frame in place of a shadow: searched in the styleguide by „zlał”, „zlewa”, „odcina” and „przyciemni”; not found beyond the menu „Konto”.

**Checks run:** the sentences of the part compared with their context at `238c6ce5`, with the binding text of the decisions (up to the first field), with the sentence and the code of the invariant `design-token-contrast`, with the sentences of `browser-view-token-values` and with the bodies of the named test cases and of the two sample files. No test was run.

**Working copies:** `.runs/check-2/` held the styleguide at the base and extracts of the decisions; it was removed.
