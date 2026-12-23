# Report: the plan's Foundation entries — "Scena na three.js"

- **Status:** done with concerns
- **Commit:** 478c6ad7 on `task/scena-na-three-js` (base 32172129)
- **Files:** `foundations/decisions.md` +226 −118; `foundations/environment_facts.md` +12 −0

## Concerns for the orchestrator

1. **D-555 is an entry the plan does not list.** Row 10 puts the settlement "draws no further frames" (*Settlements to record*, row 6) into D-316. With it the binding sentences of D-316 had 626 words, over the limit of 600 (WAY-05). The foundation step then has a kept row written as a decision of its own, so it stands as D-555, marked `the cycle's`. D-316 keeps "The scene is drawn anew frame by frame while time goes on…". A slice that is to hold the sentence on frames (row 10 names slices 15, 29 and 34) quotes **D-555**, not D-316.
2. **D-316, one more wording.** Today's "a fight shows as a scuffle that pictures no single blow" now reads "The scuffle pictures no single blow." The entry already says "The two scuffle" above it; the shorter form was written to keep the entry within 600 words. D-316 passes the check of the limit now but has almost no words to spare, so tasks 3, 6 and 7 meet it when they change the entry.
3. **Numbers.** New decisions start at D-550. The branch `task/zapisy-miedzy-wersjami` already holds D-544 to D-549. Until it merges, the log of this branch has a gap; if another branch takes D-550 to D-555 first, whoever merges second renumbers them, with the `decision:` lines of the tests.
4. **D-415, who gave the answers.** Checked on 2026-12-23 in the approval record of the definition (now fingerprint d35922df): the human has still not confirmed the advisor's answers. *Rationale* says so, with "an agent gave as the human's stand-in" for the day's advisor. If the human confirms before the merge, that sentence has to change.
5. **D-271, the last paragraph no longer binds the frost and the specks to squares of one pixel of the scene in colours of the packs' palettes.** The projected wording drops it. The spec keeps the grid of pixels; no decision now holds it.

## Entries

Each is written in the commit above. The mark is that of WAY-114. An entry with pairs of examples its source left as `TODO` is marked `the cycle's`, also where the rest is projected; the pairs stand word for word at the end.

| Plan | Entry | Mark | Meaning (en) | Znaczenie (pl) |
|---|---|---|---|---|
| Foundation entries, row 1 | D-550 (new), section "Architecture and technology" | the cycle's: projected entry without "and what it wears", with a pair | three.js draws the scene on one canvas, the screens around it stay in React, and the scene remembers only what D-04 and D-532 name. | Scenę rysuje three.js na jednym płótnie, ekrany wokół zostają w Reakcie, a scena pamięta tylko to, co wymieniają D-04 i D-532. |
| Foundation entries, row 2 | D-551 (new), section "Scene" | the cycle's: projected entry in part, with the error of the scene's own code and "with nothing laid over it" (To do 11), and a pair | Where the browser cannot draw the scene the map run goes on over a bare still picture of the forest with a sentence, and the scene returns by itself; an error in its own code ends the same way and is tried again at the next entry. | Gdy przeglądarka nie rysuje sceny, wyprawa trwa, a w jej miejscu stoi nieruchomy las ze zdaniem; scena wraca sama, a po błędzie w jej kodzie gra próbuje przy następnym wejściu. |
| Foundation entries, row 3 | D-552 (new), section "Scene" | the cycle's: rows 5 and 7 whole, with "comes with the code of the game" from the spec, and a pair | Until the pictures load the still forest stands with no sentence; missing pictures are asked for once more, then the sentence stands and the next entry tries again. | Zanim obrazki się wczytają, stoi nieruchomy las bez zdania; brakujące gra pobiera jeszcze raz, potem pokazuje zdanie i próbuje przy następnym wejściu. |
| Foundation entries, row 4 | D-553 (new), section "Scene" | the cycle's: row 1 whole, with a pair | The colours and strengths of the scene's light stand in the file of design tokens, never in the game's data. | Kolory i siła światła sceny stoją w pliku tokenów, a dane gry nie podają koloru światła. |
| Foundation entries, row 5 | D-554 (new), section "Testing discipline" | the cycle's: row 2 whole, with a pair | Tests hold what the scene is to show and an agent looks at it, drawn by the graphics card; the game has no switch for checking and no saved screenshots are compared. | Testy sprawdzają, co scena ma pokazać, a wygląd ogląda agent na scenie z karty graficznej; bez przełącznika w grze i bez porównywania zrzutów. |
| Foundation entries, row 6 | D-04 (changed) | projected | The scene no longer asks the browser where the walking mage is. | Scena nie pyta już przeglądarki, gdzie jest idący mag. |
| Foundation entries, row 7 | D-271 (changed: last paragraph, with its verification and rationale) | the cycle's: projected paragraph, with the sky added | Only light, a sky of one flat colour, specks and the frost may be drawn without a file; the frost has 3:1 against the ground it lies on. | Bez pliku wolno rysować tylko światło, jednobarwne niebo, drobinki i szron; szron ma 3:1 wobec tego, na czym leży. |
| Foundation entries, row 8 | D-314 (changed) | the cycle's | The background is a forest in snow of the same pictures, each tree standing by itself, no longer one still picture. | Tło to las w śniegu z tych samych obrazków, z osobno stojącymi drzewami, a nie jeden nieruchomy obrazek. |
| Foundation entries, row 9 | D-315 (changed) | the cycle's: projected wording with the flying icon, as the spec gives it, and a pair | Light falls on everything the scene draws and stands in no file; the badge, the plaques of a discovery, the flying icon on its plaque, the specks and the frost keep their own colours. | Światło pada na wszystko, co scena rysuje; plakietki, lecąca ikona, drobinki i szron zostają we własnych kolorach. |
| Foundation entries, row 10 | D-316 (changed: the paragraph on motion, with its verification and rationale) | the cycle's: projected sentence, with the sentence on the scuffle reworded | The scene is drawn anew frame by frame while time goes on, at a beat of its own. | Scena rysuje się klatka po klatce, dopóki czas płynie, we własnym rytmie. |
| Foundation entries, row 10 | D-555 (new), section "Scene" | the cycle's: row 6 whole, split off D-316, with the one frame at a change (To do 15) and a pair | Where time stands and nothing changes, or the scene is out of sight, it draws no further frames, but one at each change of what is to be seen. | Gdy czas stoi i nic się nie zmienia albo sceny nie widać, nie rysuje kolejnych klatek, poza jedną przy każdej zmianie obrazu. |
| Foundation entries, row 11 | D-349 (changed: third paragraph added) | the cycle's: projected part without weather and camera, with examples added | The landscape stands in perspective and its pixels may be uneven; characters, creatures, campfire and props keep equal pixels. | Krajobraz jest w perspektywie i może mieć nierówne piksele, a postacie, zwierzęta, ognisko i rekwizyty mają równe. |
| Foundation entries, row 12 | D-415 (changed, heading included) | the cycle's: projected part without weather, landscapes and things with no picture, with a pair | The maker picks and judges the colours of light, effects and frost and the merge does not wait; the cold layer and the replacement of a pack's picture stay the human's. | Kolory światła, efektów i szronu dobiera i ocenia wykonawca, a scalenie nie czeka; chłodna warstwa i wymiana obrazka z paczki należą do człowieka. |
| Foundation entries, row 13 | D-532 (changed: second paragraph added) | the cycle's: projected part without the turns of a fight, with examples added | The scene also draws from where things stand and how far they moved, whether its pictures loaded and whether the browser can draw it. | Scena rysuje też z położenia i postępu ruchu rzeczy, z tego, czy obrazki się wczytały i czy przeglądarka umie ją narysować. |
| Foundation entries, row 14 | `three-js-webgl-requirement` (new fact) | the cycle's | three.js 0.187.0 draws through WebGL 2 and throws where the browser gives none. | three.js 0.187.0 rysuje przez WebGL 2 i rzuca błąd, gdy przeglądarka go nie daje. |
| Foundation entries, row 15 | `three-js-licence` (new fact) | the cycle's | The MIT licence of three.js 0.187.0 asks for its notices in every copy. | Licencja MIT three.js 0.187.0 wymaga swojej treści w każdej kopii. |

Row 16 is left to slice 8. D-550 names both facts in *Based on*, so neither stands alone.

*Rejected* reads `unknown` for: the error of the scene's code and "nothing laid over" (D-551); what stands while the pictures load and its coming with the game's code (D-552); the sky (D-271); D-555 whole. The template asks this for the cycle's own sentences and for a row whose source keeps no way; the ways the spec rejected stand in the spec.

*Verification*: the parts of D-271, D-314 and D-315 that tests held stand as pairs of examples until a test quotes the new sentences; the return step then brings back the clause `tests:` and takes away the part of the pair the test holds.

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` on the base: exit 0, "0 errors".
- `python -B .the-way/elements/common/foundation_check.py` after the first draft: exit 1, 11 errors, one of them D-316 with 626 words (corrected, concern 1).
- The same on the committed state: exit 1, 10 errors, all quotations of lost sentences, as the plan expects: `tests/view/scene-picture.test.mjs:258` (D-314) and `:1435` (D-271); `tests/view/scene.test.mjs:1491`, `:1492`, `:2251`, `:2289`, `:2824` (D-315), `:1717`, `:2290` (D-271); `tests/view/scene-frost-contrast.test.mjs:41` (D-271).
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `git diff --check`: clean. Passages of both facts read at the commit npm records for three 0.187.0 (`gitHead` 7e89746a), all addresses answered 200.
- Not run: `npm test`, as the handoff says.
- **Own-work check:** the requirement most likely missed was that no quotation but those the plan names breaks, since D-04, D-316, D-349 and D-532 are quoted by many tests. The list of errors above holds none of these four.
- The change alters no behaviour a user sees: it changes foundation files alone, so there is no walk.

## Reaches beyond the dispatch

- The definition of project 5, entries D-04, D-271, D-314, D-315, D-316, D-349, D-415, D-532, the two new ones and the approval record: the frozen task quotes the binding sentences alone, not *Rationale*, *Rejected* and *Relations*, and D-415 had to be checked again there.
- `.runs/technology/scene-drawing.md` of the main checkout: the template asks to read the settled technology question for D-550.
- D-03, D-43, D-62, D-75, D-87, D-88, D-148, D-252, D-263, D-270, D-317 to D-322, D-364 to D-367, D-372, D-373, D-389, D-407, D-417, D-445, D-539, D-540 and the invariants on sprites and tokens: neighbours of the changed entries.
- The branch list and the log of `task/zapisy-miedzy-wersjami`: the free number.
- GitHub and npm: the source of the two facts.

## Working copies

`.runs/foundation/` of the worktree held the scripts of the edits, the diff and the search; it was removed. No worktree or clone was made.

## Other places that state what changed

Searched over the files git tracks, without `.the-way`, whitespace between words free: `mix-blend`, `browser gives`, `loop of drawing`, `drawing loop`, `human judges`, `człowiek`, `ocenia człowiek`, `still picture`, `forest-scene`, `nieruchom`, `pętl`, `graphics engine`, `full light`, `from CSS`, `by CSS`, `CSS draws`, `buduje CSS`, `against the snow`, `wobec śniegu`, `keyframes`, `animacj`, `animation`, `scene-sheet`, and the numbers D-271, D-314, D-315, D-316, D-349, D-415, D-532.

Changed, in the files of my *Change*:

- `foundations/decisions.md`, *Verification* of D-317 and D-367: they said an effect ends with the browser's animation or its cancelling; they now say it ends when its time is over, or at once when the scene is hidden. No binding sentence changed.

Named only, outside my *Change*:

- `guidelines/styleguide-browser-view.md:753` (the human judges the effect at the request), `:1699` (layers of the scene, the flying icon under the tint), `:1700` (`mix-blend-mode`), `:1702` (the human judges the glow of Otulina), `:1703` (CSS builds the frost; 3:1 against the snow alone), `:1706` (the end of a moment read from an animation), `:1690` (the motion of the scene in `run-screen.css`), `:152` (files with the scene's geometry), `:863` (the animation of the scene's frames in the stylesheet); its lists **Decision:** at `:107`, `:1685` do not hold the new numbers.
- `guidelines/coding-browser-module.md:85` (the row of `scene.tsx`).
- `.claude/skills/loop2-scene-art/SKILL.md` and its copy in `.agents/skills/`: `:17`, `:86`, `:180` (the human judges, D-415), `:88` (3:1 against the snow), `:68` to `:76` and `:52` (colours of the packs), `:55`, `:106` and `preview.mjs:17` (`forest-scene.png`, which keeps its name).
- `src/browser/tokens.css:220`, `:221` (sources of the specks), `:304` to `:306` (D-415 leaves the glow to the human).
- `README.md:32` (what the pictures of `assets/sprites/` are).
- `src/browser/sim/data/scene.ts:48` ("The forest in snow of D-314, the frame's whole picture") and `:49`.
- `src/browser/run-screen.css:1208`, `:1222`, `:1535`, `:1720`, `:1754`, `:1902`, `:1974`, `:2002` and `src/browser/styles.css:2096` (layers, tint and motion of the scene from CSS); `src/browser/view/scene.tsx:3`, `:14`, `:39`, `:449`, `:629`, `src/browser/view/scene-otulina.tsx:2` and `src/browser/view/scene-archetype-figure.tsx:2`; `src/browser/view/world-area.tsx:44`.
- `tests/view/scene.test.mjs:1488` and `:2384` (the flying icon under the tint; `mix-blend-mode`), beside the ten quotations above.
- `foundations/decisions.md`, left as they are: D-389 says the picture band "moves as the scene does … with no loop of drawing", which holds, since it speaks of the beat and gives the band its own rule; *Rationale* of D-322 (the human chose the colours of the specks) and of D-417 (the clock of Playwright does not move motion made by CSS) are rationales, which stay.

Code taken over: none.

- **Unread material:** none of what the handoff names.
- **Searches not found or unclear:** none

## Choices

- New numbers from D-550. Rejected: D-544, the next number of this branch alone — a certain collision with a live branch. Cost if wrong: a gap in the log.
- D-551 says "with nothing laid over it". Rejected: leaving it to the code — D-322 and D-320 give the grey and the badge to "the scene", and a reader could lay them on the still picture. It comes from To do 11.
- D-554 stands beside D-87 in "Testing discipline". Rejected: "Scene", where who checks what is not looked for.
- D-553 does not name the invariant `browser-view-token-values` in *Verification*, since that invariant derives from D-43 and the spec changes no invariant.
- D-04, *Rejected*: the way "with the scene counting the place of the mage" is gone, as the task says; its cost belonged to it alone, so the way "D-348 and D-371 as narrowing" stays with `no cost to the product known`.

## Pairs of examples, word for word

**D-550**

- complies: the canvas of the scene kept and used again at the next entry to the screen of a map run; the badge over the character's head, with its words, standing as an element of the page over the canvas; a new archetype whose sheet of standing is one file for the scene, the picture band and the screen Postać
- violates: a second canvas of three.js living beside the first; a second graphics library, or a wrapper of three.js for React, among the runtime dependencies; the character's health or backpack kept by the scene from one frame to the next; a figure of the scene put together in code while Siedziba shows it from a file

**D-551**

- complies: a browser with no WebGL 2 showing the still forest and the sentence at a pause and after a death too, in full colour, while the program, „Teraz” and the body row go on as with the scene; the scene back at the current minute once the browser can draw again; the still picture showing the same trees in the same places as the scene
- violates: a map run that stops, or a screen that goes blank, because the scene cannot be drawn; the badge, the frost or the grey of the pause laid over the still picture; the earlier scene of page elements kept as a spare; a scene that comes back only after the game is opened again; an error in the scene's code tried again at each frame

**D-552**

- complies: the first entry to the screen of a map run on a slow connection showing the still forest alone and then the scene, no tree moving at the change; one picture lost at the first try asked for once more, the pictures that came not asked for again
- violates: an empty place, or the sentence, while the pictures load for the first time; the still picture fetched by a request of its own, which can fail; a scene that starts without the picture of the berry bush; a missing picture asked for again and again while the player stays on the screen

**D-553**

- complies: the colour of the daylight, that of the campfire's light and the strength of the shadows each a custom property of the file of design tokens; the direction of the sun, which is geometry, in the code of the scene
- violates: a colour of the light among the scene's data or in the data of a map; the strength of the haze written as a number in the code of the scene

**D-554**

- complies: a test that gives a state of the game and a moment and reads where the character stands and which frame it shows; an agent that holds the browser's clock with the tool that drives the browser and shows, beside its screenshots, the name of the graphics card that the game's own canvas gives
- violates: a parameter of the page's address or a hidden key that stops the scene for a screenshot; a test that compares a screenshot of the scene with a file kept in the repository; the look of the scene approved on the still picture that stands in its place, or on a scene drawn in software

**D-555**

- complies: in the player's pause one frame drawn when the size of the scene changes and none after it; a scene on a tab in the background drawing nothing; the effect of a death drawn frame by frame while game time stands
- violates: a scene that goes on drawing frames in the player's pause with nothing in it changing, or while it is out of sight; a scene that stays empty or stretched in the pause after its size has changed

**D-271**

- complies: a picture composed from the pack's trees, fire and mage kept in `assets/sprites/` as a PNG file with no chunk but its pixels'; the clearing of the picture band composed from the pack's snow ground and trees, and its chest cut from the pack's sheet with every pixel moved unchanged, the band's characters the files of their archetypes and its fire that of the fire, as the scene takes them; the mage of the scene drawn from a sprite file made from the pack's mage; the craftsman of the scene drawn from sprite files that hold the pack's base character and its outfit already joined, each frame moved so that its feet stand on the line the mage's stand on; the cloud of dust a sprite file made from the smoke of Smoke & Fire Animated Particle [16x16] in browns the scene holds, which the cloud of a scuffle is too; the wolf a set of sprite files made from the side views of the pack LPC Wolf, every pixel of them moved unchanged into frames of one size; the bear a set of sprite files made from the side views of the pack „[LPC] bears, deer, lions and more”, every pixel of them moved unchanged into frames of one size, its standing figure made of a frame of its walk; the smaller flame of the campfire a sprite file made from the frames of the pack's fire with the flame cut down by hand; the fall of the mage a sprite file made from the pack's death sheet of the mage; the light of the scene with its shadows, the sky, the specks of light after a completion and the frost on the edges of the frame drawn by the code of the view with no picture file; the outline of the frost or its fill at 3:1 or more against every colour of the snow and of the sky measured where the frost lies; the specks standing out from the open snow they rise over; the picture of each region composed of sprites of Pixel Crawler, every pixel of them moved unchanged, the picture of Pustkowie on dry, rust-coloured ground
- violates: a picture of a region made from the forest of the scene recoloured by a filter of the browser, or from sprites with a pixel changed; the picture of Pustkowie on snow; a sprite file no test reads carrying text or metadata chunks; a picture drawn from a pack other than the four named, or an outfit drawn over no figure of a pack; the craftsman drawn by the game as a body with a layer of clothing over it; a frame of the craftsman standing above or below the mage's line of feet; an outfit in a colour no picture of a pack holds; the cloud of dust in a colour that does not stand out from the ground it stands on; the hooded figure of loop as the mage of the scene; a mage, a creature, a prop, a tree or the flame of the campfire drawn by the code of the view as a shape; a frost measured against the snow alone where it lies on the sky too; a speck in a colour that does not stand out from the snow it rises over; a chest of the picture band drawn from an icon file as a mask

**D-314**

- complies: a forest of pines, a tree and a sapling in their snow variants, each a picture of its own that loop cut from Pixel Crawler, on the tile of snow loop cut from it
- violates: a green forest; a tree composed from pictures cut anew from the pack's sheets; one picture of the whole forest put behind the characters

**D-315**

- complies: the pictures of the trees and of the snow as light as the pack's and in their colours, with no tint, no shadow and no haze in them; the still picture of the forest (D-551) in full light; the props, a burning and an extinguished campfire, the character, the creature, the cloud of the scuffle, the dust and the glow of Otulina in the light and in the tint; the badge, the plaques of a discovery and the flying icon on its plaque in the same colours at streak 0 and at a completion, as are the specks and the frost; the cold layer over the light and the tint, and under the frost
- violates: a file of the forest darkened, as the picture behind the login card is, or tinted; a tint drawn by putting another file in place of a picture; an extinguished campfire or the glow of Otulina left out of the light; a plaque of a discovery, or the plaque of the flying icon, that takes the hue of the light; a frost whose colour changes with the streak

**D-316**

- complies: the place where the mage stands kept by the scene and not in the game state; the file and the place of the sticks, the bush, the moss and the wolf read from the files of the game's data; a burning campfire moving and an extinguished one standing still; the frames of the mage's sprite changing at the same beat at 1× and at 16×; the mage in the frames of its idle sheet while it scuffles; the tint never blue, never greying the scene, leaving its brightness as it is and changing nothing in the game; a loss of the streak taking the tint back over 2 s; the effect of Otulina drawn around the mage, a spell of combat leaving no flash in the scuffle; the craftsman of a meeting at its place beside the mage that has not begun to walk to its next action
- violates: the picture of a resource named in the code of the browser view; the picture or the file of the wolf named in the code of the browser view; a blow shown by a flash or a mark of its own; a movement of the scene that jumps from one reading of the game to the next; the beat of the frames following the pace; an extinguished campfire whose flame still moves; the place where the mage stands kept in the game state; a tint that darkens or greys the scene or turns it blue; a return of the tint in one frame; the craftsman of a meeting left in the scene after „Wznów”, or standing at the place the next action leads the mage to while the mage still stands elsewhere

**D-349**

- complies: the scene of a map run drawn 672 × 304 px in a window 1280 px wide and in one 1920 px wide; drawn whole at 336 × 152 px in the phone layout at a page area 360 px wide, its sides cropped slightly only where the place is narrower, the mage standing at the right edge of the forest and a creature at an edge in full sight; the icon on the plaque of a discovery and the badge over the mage's head legible at 336 × 152 px, at a size of their own; an effect of the scene made for these two sizes; a pine at the back of the forest drawn smaller than the same pine nearer, its pixels uneven, while the berry bush, which stands farther away than the character, keeps its size and equal pixels
- violates: a style rule that draws the scene at a fraction of its picture, such as one and a half times, or at three times it; the scene at 336 × 152 px in the computer layout; a crop that hides the mage at the edge of the forest or a creature; a small element of the scene shrunk with it to a size that is hard to read; an effect of the scene made for a third size of it; a prop, a creature or a campfire drawn smaller because it stands farther away than the character; a forest whose trees all keep one scale however far away they stand

**D-415**

- complies: a change of an effect whose request shows the contrast of the effect's colours against samples of the ground and of the prop it stands at, and a picture of the scene with the effect laid over the elements that may cover it, says what its maker judged from them, and is merged with no wait for the human's look; a colour of the light changed later because the human asked for it
- violates: a request that brings a new colour of an effect with no numbers and no picture; a test of the scene or a rule of style that sets a least contrast of an effect against a prop, or a rule that no element covers an effect, with no decision that gives it; the colour or the opacity of the cold layer changed by the maker alone; the picture of the wolf replaced by a drawing the human did not choose

**D-532**

- complies: the game view keeping whether the end-of-run window is open as a memory of the page; the scene keeping in the page alone the moment a walk began, the place it began from and that one of its pictures is still missing
- violates: the screen Wiedza keeping which things the player saw in the browser's lasting storage, with no member of this decision; the scene keeping the character's temperature or its backpack as a state of its own; the place a walking character has reached written into the game state or the save
