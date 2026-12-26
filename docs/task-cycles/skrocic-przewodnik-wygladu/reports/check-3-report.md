checked 117 of 117, lacking 6

## Lacking

- **238** — No place holds the measures of the character's picture on its tile in the card „Wyślij na wyprawę”: a field of 40 px, a strip of 240 × 60 px, a shift of −10 px and −20 px, as the mockup draws them. D-446 gives the field and the scale only for the card on Siedziba and for the header card; D-272 gives no measure. `tests/view/character-parts.test.mjs` asserts the token values of `portrait-card-*` and `portrait-head-*`, but for the tile only that the stylesheet reads `--character-tile-*`, so another value passes. A value against the mockup would be a fault, so this is not only the state of the code.
  - Goes back to: No value in place of a design token (the paragraph „Obrazek postaci na jej karcie w Siedzibie…”).
  - Wording: „Na kafelku pole ma 40 px, pasek 240 × 60 px, a przesunięcie −10 px i −20 px, jak rysuje je makieta (D-272).”
- **247** — No place holds the reason: the browser counts focus moved by a script after a reload or after a click as visible. The rule Focus does not fall to the page holds `focusVisible: false` with no reason, D-47 and the invariant hold the one rule and its selector, and `tests/view/screen-focus.test.mjs` gives the reason in comments alone.
  - Goes back to: Focus does not fall to the page (the paragraph „Kontener ekranu, na który strona przenosi fokus…”), or Visible focus.
  - Wording: „Powód: fokus przeniesiony ze skryptu po przeładowaniu albo po kliknięciu przeglądarka liczy za widoczny.”
- **290** — Only the place is lacking: the link stands at the bottom of the page. „the foot links the licence of three.js” asserts a link inside `.drawings-licence`, and `footOf` finds the link by its text anywhere in the document; neither fails when the foot moves to the top. No decision names the place.
  - Goes back to: The drawings page (the list of what the page shows).
  - Wording: „na dole odnośnik do tekstu licencji three.js;”
- **308** — The computer layout is lacking. The sentence, like the second half of the rule's heading, names no layout; D-396 forbids text over the border of a frame „in the phone layout”, and `tests/browser/screen-layout.test.mjs` reads `textOverItsFrame` only for `layout === "phone"`. The rule A name typed by the player breaks in its row covers only what the player typed.
  - Goes back to: Nothing scrolls to the side in the phone layout, and no text crosses its frame.
  - Wording: „Żaden napis nie wychodzi poza ramkę, w której stoi.”
- **323** — Only the reason is lacking: at a screen resolution of 1280 × 720 px the page area is smaller. The ban itself is held (D-396: the page area is „not the resolution of the screen”; the *Bad* of the rule). The reason stands only in *Rejected* of D-396, which does not count.
  - Goes back to: A change is checked in both layouts (first bullet).
  - Wording: after „w sesji bez dotyku”: „— nie przy rozdzielczości ekranu 1280 × 720 px, bo obszar strony jest wtedy mniejszy”.
- **346** — Only the reason is lacking: the mockups draw two tabs as halves. The equal parts, no gap, no tab narrower than its text are held by the named test, and the scrolling by D-276; no place says where the equal parts come from.
  - Goes back to: Main button, secondary action and tab (the paragraph on the phone layout, at „Boczny odstęp zakładek, które dzielą pasek na równe części”).
  - Wording: „Zakładki dzielą tam pasek na równe części, bo makiety rysują dwie zakładki na połówki; ich boczny odstęp jest odstępem z makiety ekranu: …” (the rest of that sentence unchanged).

## Covered by another place than the named one

- **237** — the heights 36 % and 62 %, which the list calls the state of the code, are held by `tests/view/region-strips.test.mjs` „the circles stand in the order of the data on a path through their centres, one higher and the next lower, at the positions of the layout” (72 and 124 px of 200 px; 64.8 and 111.6 px of 180 px) and by the `y` values in `tests/view/strip-lines.test.mjs`. The distances of the circles stand in the rule The screen Mapy. The rest is covered as named.

## Covered as named

233, 234, 235, 236, 239, 240, 241, 242, 243, 244, 245, 246, 248, 249, 250, 251, 252, 253, 254, 255, 256, 257, 258, 259, 260, 261, 262, 263, 264, 265, 266, 267, 268, 269, 270, 271, 272, 273, 274, 275, 276, 277, 278, 279, 280, 281, 282, 283, 284, 285, 286, 287, 288, 289, 291, 292, 293, 294, 295, 296, 297, 298, 299, 300, 301, 302, 303, 304, 305, 306, 307, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 324, 325, 326, 327, 328, 329, 330, 331, 332, 333, 334, 335, 336, 337, 338, 339, 340, 341, 342, 343, 344, 345, 347, 348, 349

No entry of this part was found already restored in the file.

Notes on entries that were close:
- **243** (sources in the comments at the rules and constants of times and greys) counts as the state of the code: the code does not follow it as a requirement today (`PLAQUE_MS`, `PLAQUE_GAP_MS` and `SPECK_MS` in `src/browser/view/scene-timeline.ts` have a comment with no source), and it only closed the list of files of 242.
- **281**: that the sample is built from the React controls is held by D-269 with D-265; that it is drawn on the page itself is the state of the code.
- **332**: the main button „Gotowe” of the editing of a rule group is held by D-274 („the one main action of a part with a task of its own”) and D-288 („in the same form”).

**Unread material:** none of the named places; the project skills and guidelines other than the styleguide were not read as places, since the criterion does not accept them.

**Searches not found or unclear:** a decision, an invariant or a test with the token values of the tile (238), with the reason of `focusVisible: false` (247), with the place of the foot of the drawings page (290), with text over a frame in the computer layout (308) or with the halves of the mockup (346) — none found.

**Checks run:** the binding text of the named decisions, the four invariants, the bodies of the named test cases and the current and the base text of the rules compared entry by entry; `git status --short` empty. No test was run. The working copies — extracts of the decisions, the tests and the base text, and the scripts that made them — stood in `.runs/check-3/` and were removed.
