# decision_index.py: index of the decisions of the log

Log: foundations/decisions.md
Listed in full: 47. Listed by heading alone: 0.

## Listed in full

### D-281 — How does an address name a screen?

An address names a screen in the fragment after `#`: `#/`, `#/postac/{n}`, `#/mapy`, `#/mapy/{map}`, `#/programy`, `#/programy/{n}`, `#/wiedza` and `#/postac/{n}/przejscie`, {n} being the number of a character (D-56) or of a program (D-165), {map} the identifier of a map (D-332) and the last address naming a map run by the number of its character, and an address that leads to no existing screen silently opens the nearest one: `#/postac/{n}/przejscie` with no map run the screen Postać of that character, `#/programy/{n}` with no such program `#/programy`, and any other Siedziba, the address of a map that is not on the list of open maps included. The screen of a map run takes its map run as a parameter and reads no map run of the game state by itself. The fragments of emailed links (D-156, D-224) stand apart from these, and after them the page opens Siedziba.

`#/konta` names the screen of the list of accounts (D-411) for an account with the owner role; for any other account it leads to no existing screen, falls under „any other” and opens Siedziba.

- **Scope:** browser-view

### D-282 — What do the screens leave room for from the start?

Each column of a screen is an area of its own that a narrower layout can rearrange, Siedziba holds the team in a tab of its own, „Drużyna”, beside which a further section of Siedziba takes a tab of its own, and the rule panel offers its pick in steps, the action first and its target after it. The narrower layout is the phone layout (D-396).

- **Scope:** browser-view

### D-447 — What does the screen Postać say of what the character does now?

In the header card of the screen Postać (D-446), after the archetype's name, stands always one line in the role `text` that says what the character does: „W obozie” where the character is neither the character of a manual map run nor in an earning loop; „Przejście: {mapa} · minuta {m}” while its manual map run goes on or waits in a pause, that line followed by „ · postać zginęła” or „ · mapa rozwiązana” once the map run has ended and waits for „Restart” or „Zakończ”, {m} being the minute the clock in the header of that map run writes; and the line of its earning loop (D-244) while it is in one, with „Zatrzymaj” at the right of the card. After a stop of its earning loop the line reads „W obozie” with the line of the stop under it (D-245). The card shows no current action of the character and holds no button but „Zatrzymaj”, „Wybierz mapę →” and the plaque of the resurrection (D-217).

The card of a character on Siedziba shows that same line, always, under the character's name and archetype: „W obozie”, „Przejście: {mapa} · minuta {m}” with its ending, or the line of its earning loop with „Zatrzymaj”, and after a stop of its earning loop „W obozie” with the line of the stop under it (D-245).

While the character is at the camp, the main button of the screen Postać (D-274), „Wybierz mapę →”, stands at the right of its header card, under the facts in the phone layout, and the same main button stands at the foot of its card on Siedziba; each leads to `#/mapy` (D-280). In a manual map run and in an earning loop neither stands, and the card on Siedziba of the character of a manual map run holds at its foot the plain button „Podejrzyj wyprawę”, which leads to the screen of that map run (D-280).

`positive` also stands as the frame of a character's card on Siedziba and as the dot „●” before the line of what it does, wherever that line stands, while it is not at the camp, the dot in `text-secondary` at the camp; that frame is no frame at a text (D-279) and takes no colour from the text beside it.

- **Scope:** browser-view

### D-27 — Where do the game's icons come from?

The game's icons are SVG files from game-icons.net, kept in `assets/icons/` outside the directory the account and save server serves and copied into that directory when the application is built. An icon file holds nothing that runs and refers to nothing outside itself. A section of credits, folded and opened with one click, stands on the login card as its last part, and the same section opens on Siedziba in a window over the screen (D-40) from the link „Autorzy grafiki”, the last thing of that screen; it credits each icon with its title as game-icons.net gives it, its author, its page on game-icons.net and its licence, and says how the icon file differs from its source.

On the login card the section of credits stands folded under the row of its collapser (D-500), whose caption reads „Autorzy grafiki”. The window of the credits stands in the middle of the screen in the computer layout, its list scrolling in it where the list is longer than the window, and in the phone layout it is a sheet that slides in from the bottom of the screen, as the details of an item of the chest are (D-503); it closes with „✕”, with a click outside it and with Escape.

- **Scope:** browser-view, build-tools, simulation

### D-39 — What do the signal colours of the browser view mean?

In the browser view the role `positive` means that something works, is in order or is active now; `warning` means caution, that something is not carried out or is not saved, a wrong value typed into a field included; `danger` means that a character, progress or data may be lost; `discovery` means that something new was discovered; and `player-change` means that the player did it. Each of the five is a role of the kind text and stands as text on the backgrounds `page`, `panel`, `highlight`, `rule-winning` and `rule-running`.

`warning` stands in no progress bar.

`positive` also stands as a fill of the bar of the button of a cell of the body row (D-44), on a track in `highlight`, with a contrast ratio of at least 3:1 against it at full opacity, and `warning` stands in no such bar: its orange fill takes the role `satiety-fill`, which means how much satiety the character has, on the same track and with the same ratio.

- **Scope:** browser-view

### D-40 — What do the neutral roles of the browser view mean?

The background `page` means that here is the game, `panel` a block set apart, `highlight` that this row or track is marked, this control under the pointer or, always, this thing set apart on its card, framed in `divider` or none where it takes no click, `rule-winning` that this program rule wins now, and `rule-running` that this rule's action runs now; `divider` means that one section ends and the next begins, `control-border` that something can be clicked or typed into, `selected` the value chosen in a setting, while the player's tab and what stands open take `accent`, and `condition-unmet` that this program rule's or rule group's condition does not hold. Of the text roles, `text-strong` means a name, heading or value looked at first, `text` content to read, `text-secondary` a description, explanation or note, `text-label` the name of a field, a date, or a word joining conditions, or a condition to an action, „i”, „lub” or „→”, and `text-disabled` that this cannot be used now. Each of the five stands as text on the backgrounds `page`, `panel`, `highlight`, `rule-winning` and `rule-running`.

The bar of the button of a cell of the body row (D-44) has its track in `highlight`, and its fill in `text-strong` stands white, though it is no text. The button of a cell of the body row (D-44) takes no background `highlight` under the pointer, since the track of its bar stands in that colour, and its name stands in `text-strong` under the pointer and while its explanation stands open.

The switch of a setting takes roles beside their meanings. While off: frame `control-border`, track `text-disabled`, knob and label `text-secondary`; while on: frame `selected`, track `accent`, knob `on-accent`, label `text-strong`. While unusable, its label is `text-disabled` and its track and knob as while off.

A block over the screen, a hint (D-482) or a rule's or group's window (D-288) among them, stands on `panel`, framed in `accent` at 3:1 or more against what it touches (D-42), and may cast a shadow.

- **Scope:** browser-view

### D-42 — Which accessibility requirements does the browser view keep?

Every screen of the browser view keeps four success criteria of WCAG 2.2, the W3C Recommendation of 12 December 2024 — 1.4.3 Contrast (Minimum), 1.4.11 Non-text Contrast, 2.3.1 Three Flashes or Below Threshold and 2.4.7 Focus Visible — and no other requirement of WCAG, with no date or event set for returning to it. Every role of the kind text but `text-disabled`, the signal colours included, has a contrast ratio of at least 4.5:1 on `page`, `panel`, `highlight`, `rule-winning` and `rule-running`, `accent` has at least 4.5:1 on `page`, `panel` and `highlight`, which holds it there as text, line, frame and fill alike, `on-accent`, the text on the fill of the main button, has at least 4.5:1 on `accent`, and `text-disabled` has no threshold as text, while as the track of the bar of practice of a tree on the screen Postać it has a contrast ratio of at least 2:1 against each of `page`, `panel` and `highlight`, the backgrounds it stands on, pairs of its own and a floor of the product that no criterion of WCAG sets. `control-border`, `focus` and `character` have a contrast ratio of at least 3:1 against the colours they touch, and so have `tile-revealed` against `tile-hidden`, the frame of the plaque of a discovery in the scene, in `discovery`, against `panel`, and the frame of the card on Siedziba of a character not at the camp, in `positive`, against `panel` and `highlight`, the colours it touches; `condition-unmet` has no threshold.

The short labels laid on a darkened picture (D-272) are judged by eye in the game, since no check measures the picture under them.

A switch of a setting (D-40) is identified, for 1.4.11, by its frame, and its state by its knob against its track and, while it is on, by the fill of its track in `accent`: its knob while it is off, in `text-secondary`, has a contrast ratio of at least 3:1 against its track, in `text-disabled`, a pair of its own, while that track alone keeps no threshold against what it stands on. `on-accent` also stands as the knob of a switch of a setting that is on, on its track in `accent`, though the knob is no text, and that knob has a contrast ratio of at least 3:1 against that track.

In the body row (D-337) each fill of a bar, `positive`, `satiety-fill` and `text-strong`, has a contrast ratio of at least 3:1 against its track in `highlight` at full opacity, each zone of the scale of temperature, `chill-zone`, `safe-zone` and `danger`, at least 3:1 against `panel`, the marker, `scale-marker`, at least 3:1 against each zone, and the frame of the temperature cell, `warming-frame` or `chill-zone`, at least 3:1 against `panel`; two zones need no ratio against each other, since a narrow gap in the colour of `panel` stands between them. The alarm's pulse of a fill, from full opacity to 40 % and back in 1.1 s, smoothly and with no end, is exempt from that ratio in its dim phase, the full colour keeping it, and the pulse and the shake and the fading text of a blow in the health cell (D-450) are judged by 2.3.1.

- **Scope:** browser-view

### D-43 — What counts in the browser view as a value written in place of a design token?

In the files of the part browser-view other than its file of design tokens, a value written in place of a design token is a colour in any notation — hexadecimal, functional, a named colour or a system colour — in styles and in TypeScript and, in styles, a size or spacing in `px`, `rem` or `em`, a font name, or a unitless stroke width, dash pattern, opacity or font weight, those four unitless kinds being all. None is `0`, a percentage, a size in `fr`, `vw` or `vh`, a keyword such as `transparent`, `currentColor`, `inherit` or `none`, a screen-width threshold of an `@media` rule, the geometry of the terrain drawing or of the scene computed in TypeScript, the frames and positions of a sprite, the `width` and `height` attributes of an image, a layout dimension — a width or height with its minimum and maximum, or the sizes of the columns of a layout grid — or the content of an icon file in `assets/icons/`, which is drawn as a mask and takes its colour from the text beside it or, where no text stands beside it — in the badge over the mage's head, on the plaque of the icon flying to the mage and in the drawing of the map — from `text-strong`, and so does the icon on each plaque of a discovery in the scene, where no text stands beside it either.

- **Scope:** browser-view

### D-44 — Which controls do the screens of the browser view build on?

The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/` — the button in its kinds (the plain button, the destructive button, the button selected in its group, the secondary action (D-275), the tab (D-276), the main button and the action of a section (D-274) and the button in `positive`), the select list, the number field, the text field and the pick cell — and the destructive buttons (D-507) have their text and their frame in `danger` at rest, in every layout, and the background `highlight` besides under the pointer, and the button in `positive` has its text in `positive` at rest and under the pointer (D-39).

A control awaiting a server response is disabled with text in `text-disabled`, and the fields of the form whose button waits are disabled. A form's server refusal and loss of connection appear as one sentence below the form in `warning`.

Besides the kinds above, the button has the kind of the button of a cell of the body row: it carries the name of a value at its left and its number at its right on one line, a bar under them and a note under the bar, and says whether the explanation of its value stands open (D-450). Its frame stands in `control-border`, as that of the plain button does.

The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it, and buttons of kinds of their own: the dashed button, framed dashed in `control-border` with its text in the middle, taking `highlight` under the pointer, its frame and text unchanged; the item tile, a square with its item's icon and count in a corner, framed in `accent` while its details stand open; and the explanation button, a pill of text that opens an explanation.

The screens build every hint of the tutorial (D-482) from a shared control, the hint frame.

- **Scope:** browser-view

### D-271 — Where do the scene's pictures come from?

The scene's pictures and the picture of the game behind the login card are sprites of the packs Pixel Crawler, LPC Wolf and „[LPC] bears, deer, lions and more”, and the dust of a miss and the cloud of a scuffle are sprites of the pack Smoke & Fire Animated Particle [16x16] recoloured to the scene's colours, all kept in `assets/sprites/` outside the directory the account and save server serves and copied into it when the application is built. The pictures in the picture band at the top of Siedziba, its clearing, fire, chest and characters, and the figure of a character on the screen Postać, are sprites of the pack Pixel Crawler kept there in the same way, the figure being the mage in the frames of its idle sheet, the picture a character of the band stands in, and the chest is one still picture whatever it holds. A sprite file holds pixels alone, the game credits each pack whose licence asks for a credit, the game takes the pack LPC Wolf under its licence CC BY 3.0, the bear's pictures come from the pack „[LPC] bears, deer, lions and more”, which the game takes under its licence CC BY 4.0 and credits, and the character of the scene is the mage of Pixel Crawler.

The picture of each region, which stands on the strip of the region on the screen Mapy and at the top of the page of each of its maps (D-272), is a picture of its own composed of sprites of the pack Pixel Crawler, every pixel of them unchanged, kept in `assets/sprites/` as the other sprites are, so that the regions differ by their pictures, and the picture of Pustkowie stands on dry ground.

CSS may draw in the scene layers, such as the tint of its light, the cold layer of a death of cold and the frost, and specks, and the frost and the specks are squares of one pixel of the scene on its grid in colours of the palettes of the packs, while the colours of the tint layer and of the cold layer have their source in the human's choice; whatever has a drawing — a character, a creature, a thing — comes from a pack, and the colour of an effect stands out from the ground it stands on, the outline or the fill of the frost by at least 3:1 against the snow it lies on.

- **Scope:** browser-view · build-tools · deployment

### D-272 — Where may a picture of the game stand?

A picture of the game stands behind the login card, in a band at the top of Siedziba, as the scene, as the figure of a character in the header card of Postać, among the tiles of its gear (D-445), on its card on Siedziba and on its tile in the card „Wyślij na wyprawę”, on the strip of each region of Mapy and at the top of the page of a map. A figure of a character stands with no clearing under it, on the flat background of its area.

Text stands on a solid background, never on a picture, save short labels: the label under the circle of a map on the strip of its region, the counter „jeszcze {n} →” of that strip, and, at the lower edge of the picture at the top of the page of a map, the map's name, its state tag in `positive` or `accent` (D-327) and the name of its region. The counter stands in light text on a dark pill of its own. Each of the others stands with a dark shadow on a part of the picture that a dark layer darkens, the state tag in its own colour, the opening condition under a padlock in `text-label` (D-149) and every other label in light text.

- **Scope:** browser-view

### D-274 — What do the three levels of a button look like, and which button takes which?

A button of the browser view takes one of three levels: the main button, filled with `accent` with its text in `on-accent`; the action of a section, its text and its frame in `accent` with no fill; and, for every other action, the plain button or the other kind D-44 gives it. The main button stands at the one action that takes the player on from a screen, where the screen has one — „Wybierz mapę →” on the screen Postać, a link to the catalog of maps (D-447), and „Pauza” or „Wznów” in the header of a map run — and at the one main action of a part with a task of its own: „Zapisz w programie” of the unsaved changes of a copy, and the button that sends a form, one to a form. The action of a section stands at an action that works within one section of a screen, such as „Kup” of a branch, „+ reguła” and „+ dodaj grupę” of a program, and „Oceń na 12 ziarnach” and „Puść w pętlę”, also as „Puść mimo to” (D-243), of the card „Wyślij na wyprawę”.

On the page of a map the main button stands at „Wejdź jako {imię} →” of the card „Wyślij na wyprawę” and, in the phone layout, at „Wejdź →” in the bar pinned to the bottom of the screen, which does what that button does (D-329), though neither sends a form. „Wybierz mapę →” stands as that main button both in the header card of the screen Postać and on the card of each character at the camp on Siedziba (D-447), so Siedziba holds one at each such card.

A disabled main button or action of a section takes no `accent` and looks as every disabled button does (D-44), and the frame of an action of a section is a frame at its text (D-279).

- **Scope:** browser-view

### D-276 — What is a tab of the browser view, and which sections stand in tabs?

A tab is a button selected in its group drawn without a frame, the chosen one with its text in `text-strong` and a line in `accent` at its bottom, and under its name a tab may carry a counter in `text-label`, or in `accent` while the counter invites the player to act. A tab keeps the HTML element, `aria-pressed` and keyboard of the button selected in its group — Tab reaches each, Enter or Space switches — with neither arrow keys nor the roles of tabs. The switch of the login card stands as tabs, and the pace buttons of D-130 keep the look of the button selected in its group.

On Siedziba and on the screen Postać the sections the player uses one at a time stand in tabs, one section shown at once, in the computer layout and in the phone layout alike: Drużyna and Skrzynka of Siedziba, and Wyposażenie and Umiejętności of Postać. Krainy, Co daje and Postęp of the screen Mapy stand in tabs in the same way, while sections read together, such as the goal, the terrain and what is here on the page of a map, stand as cards beside or under one another.

The bar of tabs stays at the top of the window while the content under it scrolls. A bar whose tabs do not fit its width scrolls sideways inside its frame, snapping to whole tabs, with no scrollbar, with a fade and a chevron at each edge beyond which tabs remain, and with the chosen tab scrolled into view by itself.

- **Scope:** browser-view

### D-279 — What colour does a frame or a bar that sets a text apart take?

A frame or a bar drawn at a text to set it apart — the frame of an action of a section (D-274), the frame of a destructive button (D-44), the bar of the answer to a request for a password-reset link (D-222), the frame of a field in the colour of its message — takes the colour of that text and is part of it, so the text's role keeps the meaning its decision gives it (D-39, D-40). A line or a frame that marks the one chosen is no frame at a text: it stands in `selected` at a value chosen in a setting and in `accent` at the place the player is at and at what stands open (D-40).

- **Scope:** browser-view

### D-396 — In which browsers and from which window size does the game have to work?

The game works in the current releases of Chrome, Edge and Firefox on a computer and of Chrome on a phone with Android; Safari, on a computer or on a phone, is outside that set. A window whose page area — the area of the page inside the browser's window, not the resolution of the screen — is 1280 px wide or wider shows the computer layout, whose smallest window has a page area of 1280 × 720 px; a narrower window, of a phone or of a computer, shows the phone layout, made for a phone held upright with a page area 360 px wide.

In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch. Nothing in the phone layout scrolls to the side, in a frame either, save a bar of tabs wider than its frame (D-276) and the strip of a region on Mapy (D-331), each scrolling inside its own frame while the page keeps the width of the window.

Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide, a value taken from Android's accessibility guidance, and a control drawn smaller holds it by the area that takes its touch. A link inside a running sentence keeps the size of its text; a link that stands by itself as a control holds the minimum.

A fault of the phone layout is fixed where a window of its width that is taller than it is wide shows it; a fault in a window narrower than 360 px, or one seen only in a window wider than it is tall, such as a phone turned sideways, is not fixed, and a fault of the computer layout in a window lower than 720 px is not fixed where no decision defines how the game looks there.

- **Scope:** browser-view, agent-workflow

### D-499 — What does the accent of the browser view mean?

In the browser view the role `accent`, amber, means that here the player acts or the game leads the player's eye, and it stands only in the uses this decision names. As text it stands on `page`, `panel` and `highlight`, as the text and the frame of an action within a section and as the counter under the name of a tab while it invites the player to act, such as „3 pkt do wydania”; as a fill it stands in the main button (D-274), whose text stands in the role `on-accent`, dark, in the bar of how full the chest is and in the track of a switch of a setting that is on. As text it also stands on a picture where D-272 lets text lie, as the tag „● czeka” of a map that waits to be solved.

As a line or a frame that is no text, `accent` stands under the chosen tab and under the current item of the menu bar, at the left of a section heading, around or at the left of the thing whose details stand open beside its list or over it, such as a tile of the chest or a row of a list, and around each block that lies over the screen beneath it on `panel`, a hint of the tutorial (D-482), the window of a rule or a rule group (D-288), the details of an item and a sheet that slides in from the bottom among them. On the screen Mapy it also stands around the circle of a map that waits to be solved and as its icon or „●”, around the card „Wyślij na wyprawę” of the page of a map, as the dot of the option chosen in the round mark of the pick on the tile of the picked character in that card, and as the line at the top of the bar pinned to the bottom of the screen in the phone layout. Each such line and frame is no line or frame at a text in the sense of D-279 and takes no colour from the text beside it.

Inside the window of a rule or of a rule group the open condition, its choice and the chosen cell take `selected` (D-40).

- **Scope:** browser-view

### D-55 — How many manual map runs go on at a time?

The game holds one manual map run at a time: while one character is in a manual map run, the game sends no other on a manual map run.

- **Scope:** simulation, browser-view

### D-133 — Where does the player see a map run's streak and a map's solving condition?

During a map run the header shows a bar with numbers for the requirements present in the map's solving condition: „Passa {streak}/{required}” for a streak, „Pokonane napaści {count}/{required}” for beaten attacks and „{Przedmiot} w plecaku {count}/{required}” for pieces of an item in the backpack, such as „Kamień w plecaku {count}/{required}”, in that order when more than one is present. A requirement that is met shows its name, its numbers and the fill of its bar in the role `positive`, and the bar stands on the screen after the end of the map run too, on the state of its stopped game minute and with the streak as it stands then, such as „Passa 0/480” after a death of cold. The page of each open map shows the sentence of its solving condition from the map's data in its section „Cel”, under the bars of its requirements (D-327), as „480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu”.

The bar of a requirement has its track in `highlight`; the fill of a met requirement stands in `positive`, a role of the kind text, with a contrast ratio of at least 3:1 against what it stands on, and while the requirement is not met its fill stands in `text`, though it is no text.

- **Scope:** browser-view, simulation

### D-134 — Where does the player see that a map is solved?

From the first completion of a map by any of the player's characters, the screen Mapy shows that map as solved: its circle on the strip of its region by „✓” and its frame in `positive` (D-331), its page by the tag „✓ rozwiązana” in `positive` (D-327), and its row in the lists of the tabs „Co daje” and „Postęp” by its state circle filled (D-325).

- **Scope:** browser-view, simulation

### D-149 — When does the game offer a map opened by another map, and what does the screen Mapy show of it before?

A map whose opening map is still unsolved stands on the strip of its region in the tab „Krainy” as a circle on `panel` framed in `divider`, with a padlock in `text-label` and no name, and under it its opening condition in `text-label`, „? · po: {mapa}”, which names the opening map where that map is open, and „?” alone where it is not opened either; the padlock opens no page, an address that names the map draws none, and a region whose every map stands so shows its strip dimmed. In „Co daje” and „Postęp” such a map has no name and no row, „Postęp” showing an empty place with no name for it, and it counts in the counter of its region (D-325); from the opening map's first completion it stands with its circle and its page for every character. The same availability determined from the game’s solved maps governs sending in the simulation, and a map that requires an unsolved opening map refuses a send.

Such a strip is dimmed by a darker layer on the picture of its region alone: the circles of its padlocks and their conditions stand in their full colours, and the strip takes no opacity.

- **Scope:** simulation · browser-view

### D-466 — Where does a new map stand in the order of the game maps' data?

A new map stands in the order of the game maps' data right after the last map that the map opening it already opens and after the line of rungs (D-465) that grows from that last map, and, where the map opening it opens no map yet, right after the map opening it. The maps that one map opens stand in the order in which they were added, and the line of rungs that grows from a map stands after the maps that map opened before the line began and after their lines of rungs, so a line of rungs may stand apart from the map it grows from: the maps of Las stand as Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV, Las — wyręb, Las — wyręb II, Las — matecznik, Las — jar, Las — jar II, Las — jar III, Las — wataha II and Las — wataha III, the rungs of Las — głębiej standing after Las — wataha, which it opened before them, and those of Las — wataha after Las — jar, the last map that Las — wataha opens, and the maps behind it; and Zbocze, of the region „Zbocze”, which Las — głębiej opens, stands in the data after Pustkowie III and before Las — matecznik. The catalog of the screen Mapy, within the groups each of its views makes and after the place each view gives the solved maps among them (D-325, D-331, and for „Co daje” the rule of the screen Mapy in `guidelines/styleguide-browser-view.md`), and the end-of-run window show the maps in the order of the game maps' data, the buttons „Otwarte: {mapa} →” after a completion included.

- **Scope:** simulation · browser-view

### D-54 — In what order do the characters of the team stand?

The characters of the team stand on its list in the order they were created.

- **Scope:** simulation, browser-view

### D-217 — What does the game show of a character's resurrection?

The screen Postać, in the header card of a character (D-446), and Siedziba, once at the top of the tab „Drużyna” while the team holds a character, show the resurrection of the team as the plaque „♥ Wskrzeszenia {u} z {c}”, its text in `danger` at zero uses and in `text` otherwise, the count {c} coming from the balance data, and the card of a character on Siedziba holds none of it. A click or a touch on the plaque opens beside it, over the screen (D-40), its explanation „Gdy postać zginie, wskrzeszenie drużyny zachowuje jej wprawę i wykupione stopnie. Użycia odnawiają się z czasem.”, followed by „Następne za {g} godz. {m} min czasu realnego.” while the stock is not full, reading „Następne za {m} min czasu realnego.” below one hour, and at zero uses by „Śmierć zabierze wprawę i wykupione stopnie.” in `danger`. The minutes are rounded up to a whole minute before the split into hours and minutes.

After the text of the plaque stands the sign „ⓘ”, which says that the plaque can be clicked and which a reader of the screen skips, beside that text and no part of it. The explanation closes with a second click or touch on the plaque, with a click or a touch outside it and with Escape, and has no „✕”. The plaque is the explanation button (D-44).

The tile of a character in the card „Wyślij na wyprawę” of the page of a map (D-329) shows, from the character's creation, „wskrzeszenia {u} z {c}” after its state, as „W obozie · wskrzeszenia 3 z 3”, in `text-secondary` while a use is left and in `danger` at zero uses. Those two roles hold on a tile that takes a pick; on a tile that takes no pick (D-505) the whole line of where the character is, „wskrzeszenia {u} z {c}” included, stands in `text-disabled`, as every text of that tile does, at zero uses too.

- **Scope:** browser-view

### D-489 — Whose first completion of a map pays practice?

A map opens for the whole account at its first completion by any of the account's characters, and a manual map run pays its practice to its character at that character's first completion of that map, once for each character and each map. A manual map run of a map its character has already completed pays no practice, whichever character completed the map first.

The page of a map shows, for the character picked in its card „Wyślij na wyprawę” (D-329), whether its completion would still pay practice.

- **Scope:** simulation · browser-view

### D-170 — Where does the player pick the program a character enters a map with, and which one stands there first?

The player picks the program a character enters a map with on the select list under the label „Program”, whose options are the names of the player's programs, in the card „Wyślij na wyprawę” of the page of a map, for the character picked there (D-329). The list shows the first program still on the player's list of these: the program picked for that character before it is sent, which stays with the character until it is sent; the program that character used last, the program it was switched to during a map run included; the program with which any character last entered a map; the first program of the player's list.

- **Scope:** browser-view · simulation

### D-180 — Where does the player arrange the trip plan?

The screen Programy shows a section „Plan wyprawy” folded to a line of icons between the program's name and its rules, with the lists „Zabierz” and „Wynieś”. Each position holds an item select list, a number field, „↑”, „↓” and „Usuń”, and „Dodaj przedmiot” stands below each list. The page of a map shows what of the plan enters (D-329).

The collapser of the section (D-500) folds it and unfolds it.

- **Scope:** browser-view

### D-188 — Where does the player learn that a map cuts the trip plan?

On the page of a map, in the card „Wyślij na wyprawę” for the picked character (D-329), „Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej {n} sztuk.” in `warning` stands when its entry cap is below the smaller of the take list's requested total in that character's chosen program and the height of the character's backpack (D-64). The same line stands on the screen of a map run beside „Restart” for the current copy and map; when the backpack's height itself clips the plan and the map does not, this line is absent.

- **Scope:** browser-view

### D-243 — How does the player start an earning loop?

The player starts an earning loop with „Puść w pętlę”, which stands in the card „Wyślij na wyprawę” of the page of a map, beside „Oceń na 12 ziarnach”, while the character picked there may run one (D-490), and takes the program of that character's list „Program”, which its click first judges anew (D-439). For that list the start counts as a send: the program becomes the one the character used last and the one with which a character last entered a map, and the pick of the program for that character clears. A character in an earning loop takes no pick in that card (D-329), and the player stops the earning loop first.

The judging of „Puść w pętlę” takes what the earning loop would take from the chest at that moment, and the earning loop starts at once where it solves all twelve seeds, or where it gives each seed the same line as the result of the button of a judging (D-329) that stands in the card. Otherwise the new result stands in the card in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop.

- **Scope:** browser-view · simulation

### D-244 — What does the player see of an earning loop?

A running earning loop shows on the card and the screen of its character as one line in the role `text`, „Pętla: {mapa} · przejście {n} · minuta {m} · domknięte {k}”, with the button „Zatrzymaj”, while the tile of that character in the card „Wyślij na wyprawę” of the page of a map stands dimmed, takes no pick and says in its line of where the character is that it is in an earning loop on that map (D-329). The game opens no map of an earning loop's map run, so what the map-run view and the program editor show during a map run stands for a manual map run; the firing counts cover a manual map run, and the start of an earning loop leaves the counts a manual map run left as they were.

- **Scope:** browser-view · simulation

### D-490 — On which maps may a character run an earning loop?

A character runs an earning loop only on a map it has completed itself.

„Puść w pętlę” stands in the card „Wyślij na wyprawę” of the page of a map only while such a character is picked there.

- **Scope:** simulation · browser-view

### D-325 — What does the screen Mapy show?

Under `#/mapy` the screen Mapy shows the catalog of the game's maps, with the title „Mapy”, a search beside it and the tabs „Krainy”, „Co daje” and „Postęp”, and under `#/mapy/{map}` the page of that map in place of the catalog, with the link „← Mapy” above it, which leads back to `#/mapy` (D-327, D-329). The tab „Krainy” shows each region of the game's data in the order of the data, with its name as a section heading, a counter of its solved maps over all its maps in the game's data, those not yet opened included, a bar of that share, its fill in `positive` on a track in `highlight`, and under them the strip of the region, on which each map of the region stands as a circle (D-331, D-149). „Co daje” and „Postęp” are lists, „Co daje” of the open maps grouped by the resources they give and „Postęp” of the open maps of each region in the order of the data with an empty place with no name after them for each map not yet opened, a row of either list being a link to `#/mapy/{map}` with the state circle, the name and the short demand of the map.

A row of „Co daje” holds under the name of the map both the line of the facts of the map with its short demand, the same as the row of that map in „Postęp”, and the numbers of the resource of its group, how much of it the map holds and how fast it comes back. A map whose data name a creature for the record shows the number of D-440 in its row. It shows that number on its page too.

The search finds the open maps by a fragment of the name of the map or of a resource: in „Co daje” and „Postęp” the lists keep only the rows it finds, and in „Krainy” each circle it does not find stands dimmed. Standing dimmed, such a circle still opens the page of its map on a click or tap and keeps the colours D-331 gives it, darkened only so far that its frame and its icon keep a contrast ratio of at least 4.5:1 against the background of the circle, while the label under it may fade further.

The tab picked and the text typed live while the screen Mapy stands, under either of its addresses, and the screen opens on „Krainy” with no text typed. A click or tap on a circle opens the page of its map at the top of the window, with the picture of the region and the name of the map in sight, and „← Mapy” brings „Krainy” back scrolled vertically to where the player left it while the screen Mapy stands, while entering the screen Mapy from another screen opens it at the top.

- **Scope:** browser-view

### D-326 — What does the game say before an earning loop that earns nothing?

Where the bring list of the program picked is empty, „Pętla nic nie zarobi do skrzynki” stands in `warning` beside „Puść w pętlę”, and the button still acts.

- **Scope:** browser-view

### D-327 — What does the page of a map hold?

The page of a map opens with the picture of the map's region (D-272), on which stand the name of the map at the size of the title of a screen, beside it the tag of its state, „✓ rozwiązana” in `positive` once solved and „● czeka” in `accent` before, and under it the name of the region. Under the picture the computer layout holds the section „Cel” in a left column with „Teren” and „Co tu jest” side by side under it, and the card „Wyślij na wyprawę” in a right column (D-329), and the phone layout holds them one under the other in that order (D-396). Each number of the page comes from the map's data through the functions of D-333, and a part the map lacks stands nowhere.

„Cel” holds the short sentence of what the map demands, written by hand in its data, under it a bar for each requirement of the solving condition, its track in `highlight`, with its name and „0 / {required}”, in the order and with the names of the bar in the header of a map run (D-133), the streak in hours, or in minutes where it is not a whole number of hours, the pieces of an item with the item's icon and „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”, and under the bars the sentence of the solving condition (D-133). „Teren” holds the grid, the entry, the step, with „— drożej niż zwykle” or „— taniej niż zwykle” beside a step other than the usual one, and the minutes without fire with the temperature of the surroundings (D-333). „Co tu jest” holds each resource with its icon, name, approximate number of tiles that hold it, stock and renewal, or „nie odnawia się” in `warning`, and after them each creature that attacks there with its icon, its name in `danger`, its health and blow, the chance of an attack in a minute, the quiet time and one total number, the mean gap between attacks counted with it, and, at the creature a map's data name for the record, the number of D-440.

On a map with a cap or a skill it suppresses, the section „Odbiera” stands after „Teren” and „Co tu jest”, with the entry cap and the exit cap, each in `warning`. „Odbiera” holds after the caps „gasi: {umiejętność}” in `warning` for each skill the map suppresses, named from the data. In the computer layout „Odbiera” stands under the pair of „Teren” and „Co tu jest”, across the whole width of the left column.

- **Scope:** browser-view · simulation

### D-328 — Does the page of a map show what the player has not discovered?

The page of a map shows all that the map's data holds, whatever the player has discovered, and the Understanding does not change by it: the program editor still offers no action or condition that the player has not discovered.

- **Scope:** browser-view

### D-329 — What does the card „Wyślij na wyprawę” of the page of a map hold, and in what order?

The card „Wyślij na wyprawę”, framed in `accent`, stands in the computer layout in the right column of the page of a map, held in the window while the page scrolls, and holds from the top a tile for each character in the order of D-54, with its picture, its name, the line of where it is and of its resurrection (D-217) and at its right the round mark of the pick, then the list of the program the picked character enters with (D-170), beside it the judging remembered for that program (D-440), „Wejdzie: …” in `text-secondary` always, „Wejdzie: nic” included, the warning of a clipped plan (D-188), the main button „Wejdź jako {imię} →”, and under it the line of the practice of the map in `text-secondary` beside „Oceń na 12 ziarnach” and, at a character that has completed the map, „Puść w pętlę” (D-490), with the warning of an empty list „Wynieś” (D-326) beside it and the warning of seeds left unsolved (D-243) above it. The player picks one character by a click or tap on its tile, which then stands framed in `selected`, while the tile of a character in an earning loop or in the manual map run (D-55) stands dimmed and takes no pick; the card opens with the first character of D-54 that takes a pick, and the pick lives while the screen Mapy stands. „Wejdź jako {imię} →” opens the screen of the map run of the picked character, „Puść w pętlę” leaves the player on the page, and a team with no character has in the card the sentence „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.”

The line of the practice of the map reads „Za pierwsze rozwiązanie tej mapy dostanie wprawę.” at a character that has not completed the map and „Tę mapę już rozwiązała: przejście nie da jej wprawy.” at one that has (D-489).

„Oceń na 12 ziarnach” judges the program of the list on the map of the page for the picked character (D-439) and reads „Oceniam…” while the judging counts. Its result unfolds under the buttons of the card as „Ocena na 12 ziarnach: {n} z 12 rozwiązanych”, twelve lines „Ziarno {i}: …” and „Ocena nic nie kosztuje: nie bierze ze skrzynki, nic nie płaci, a śmierć w niej nie zabiera wprawy ani wskrzeszenia.”, and stands until the player picks another program or another character, judges again or leaves the page.

In the phone layout the card stands last on the page, in its flow, and a bar pinned at the bottom of the screen stands on the page at all times, with the name and the program of the picked character and „Wejdź →” in the main look, which does what „Wejdź jako {imię} →” does.

Where the picked character stops taking a pick, as after „Puść w pętlę”, the pick passes to the first character of D-54 that takes one, with its program and lines. Where no character takes a pick, or the team has none, the card holds no pick, no list of the program and none of the lines of a picked character — „Wejdzie: …”, the line of the practice, „Oceń na 12 ziarnach”, „Puść w pętlę” — and its main button, as „Wejdź →” of the bar of the phone, stands in its place inactive as „Wejdź →”, with no name and no program.

The line of a tile, with the words of D-447 a tile that takes no pick shows (D-505), is no line of what the character does (D-447), so no dot „●” stands before it (D-447).

- **Scope:** browser-view

### D-331 — How do the strip of a region and the circles of its maps look on the screen Mapy?

On the strip of a region in the tab „Krainy” of the screen Mapy the maps of the region stand as circles on a dashed path over the picture of the region (D-272), in the order of the game maps' data (D-466) and placed by the game in a zigzag, one higher and the next lower, with no branch, so that the maps one map opens stand one after another. Each circle stands on `panel`: a solved map's with its frame and its „✓” in `positive`, and the circle of an open map not yet solved, which waits, with its frame and the icon of the creature that attacks on it, or „●” where none does, in `accent`; the name of the map stands under either on the picture, and a click or tap on either opens `#/mapy/{map}`. A map not yet opened stands on the strip as a padlock (D-149).

A strip longer than its area scrolls sideways, by the arrows at the heading of its region in the computer layout and by a drag in the phone layout, with a fade at each edge beyond which circles stand and the counter „jeszcze {n} →” of the circles beyond its right edge, and it opens scrolled to the first map of the region that waits. It opens so when the player enters the screen Mapy from another screen, and while the screen Mapy stands it stays where the player left it, a return by „← Mapy” included; the strip of a region where no map waits opens at the last solved map of the region, and at its start where none of its maps is solved.

`positive` also stands as the frame of the circle of a solved map and as the fill of the bar of the solved maps of a region, on a track in `highlight`, with a contrast ratio of at least 3:1 against what it stands on.

- **Scope:** browser-view

### D-332 — What does {map} name in `#/mapy/{map}`?

In `#/mapy/{map}`, {map} is the identifier of the map in the game's data as it stands, such as `#/mapy/forestDeep`, and the address is built from the map's data.

- **Scope:** browser-view

### D-333 — How are the numbers of the page of a map counted, and where?

The numbers of the page of a map that follow a rule of the game are computed by functions of the simulation, from the map's data and beside the rules they follow, and the view only writes them out. The minutes without fire are the game minutes that a body, from its starting temperature and with no warmth, goes through on that map before the game minute in which it is first chilled, and the item stands only where the map cools the body below the threshold of chill; the tiles that hold a resource are its density times the tiles of the grid, rounded to the nearest whole; the mean gap between attacks is the cooldown of the attack plus the reciprocal of its chance in a game minute, rounded to a whole minute (D-142). The usual step is the step most maps' data give, the first of the data's order on a tie.

- **Scope:** simulation · browser-view

### D-389 — What does the picture band at the top of Siedziba show, and how does it stand and move?

The picture band at the top of Siedziba stands across the content, about 96 px high, under the row of warnings below the menu bar and over the heading „Siedziba”, drawn at twice the pixels of its picture: a snow clearing in full light and with no tint, composed of the pictures of the pack Pixel Crawler from which the forest of the scene is composed, with a burning campfire in the middle, the chest and the characters at the camp, and in the phone layout it is cropped at the sides around the campfire where the window is narrower than the picture, and never scaled down. The characters that stand in it are those at the camp, a character being at the camp where it is neither in a manual map run, going, paused or ended and waiting for „Restart” or „Zakończ”, nor in an earning loop: the first of them in the order of creation that the band holds at the width of the window, the rest standing in the picture nowhere while the tab „Drużyna” lists them all, and a picture band with none at the camp shows the fire and the chest alone. The picture band moves as the scene does, the fire in the frames of its flame and each character in the frames of its idle sheet, at the scene's fixed beat with no loop of drawing, and stands still under the system's setting for reduced motion; its campfire burns always and is no campfire of the game state; and it is a picture, not a control, taking no click and no key, hidden from readers of the screen, with no text on it or over it.

- **Scope:** browser-view

### D-504 — How does the card „Wyślij na wyprawę” stand in the window of the computer layout?

In the computer layout the card „Wyślij na wyprawę” of the page of a map (D-329) stays held in the window while the page scrolls on from the moment the page has scrolled it to the top of the window, whatever the height of the left column of the page, and is never taller than the window. Its upper part — the tiles, the list „Program”, „Wejdzie: …”, „Wejdź jako {imię} →”, the line of the practice, „Oceń na 12 ziarnach” and „Puść w pętlę” — stands whole in the window, and the result of a judging under the buttons takes the rest of the window's height and scrolls in its own area where it is longer; where the upper part alone does not fit the window, the whole card scrolls in itself. The hold and the upper part whole in the window begin at the moment the page has scrolled the card to the top of the window: at the opening of the page the card stands in the flow of the page under the picture of the region (D-327), its upper part reaching below the lower edge of the window where it is taller than the room the window leaves under the picture, and on a page whose scroll ends before the card reaches the top of the window the card is never held, moves with the page and stands whole in the window at the end of the scroll; here this decision prevails over D-329, which holds the card in the window while the page scrolls.

- **Scope:** browser-view

### D-505 — What does the tile of a character that takes no pick show in the card „Wyślij na wyprawę”?

The tile of a character that takes no pick in the card „Wyślij na wyprawę” of the page of a map (D-329) stands dimmed by its roles, with no opacity: its texts and its frame stand in `text-disabled` and the picture of its character darkened. Its line of where the character is holds, before „ · wskrzeszenia {u} z {c}” (D-217), the words of the state of D-447 and D-244 cut down to the map, with no minute and no numbers of the earning loop: „Przejście: {mapa}” while the manual map run of its character goes on or waits in a pause, „Przejście: {mapa} · postać zginęła” or „Przejście: {mapa} · mapa rozwiązana” once that map run has ended and waits for „Restart” or „Zakończ”, and „Pętla: {mapa}” while the character is in an earning loop, {mapa} being the name of the map from the game's data.

- **Scope:** browser-view

### D-506 — Does the page of a map judge a program for a character in an earning loop or in the manual map run?

The page of a map judges a program for the character picked in the card „Wyślij na wyprawę” (D-329) alone, so for no character in an earning loop or in the manual map run, which takes no pick; here this decision prevails over D-439, which lets a program be judged for such a character, and over D-287, which keeps active on the screen Mapy what the simulation allows.

- **Scope:** browser-view

### D-287 — What do Siedziba, the screen Postać and the screen Mapy allow, and say, while a manual map run waits or has ended?

While the game state holds a manual map run that waits in a pause, or that has ended and waits for „Restart” or „Zakończ”, Siedziba, the screen Postać and the screen Mapy keep active what the simulation allows, while „Wejdź jako {imię} →” and „Wejdź →” of the bar of the phone stand inactive and that map run's character takes no pick in the card „Wyślij na wyprawę” of the page of a map (D-329). Under the inactive „Wejdź jako {imię} →” of that card stands „Przejście na mapie {mapa} jest niezakończone. Wróć do niego i je zakończ, żeby wysłać postać.”, and in the tab „Umiejętności” of the screen Postać of that map run's character alone „Przejście na mapie {mapa} jest niezakończone. Kupiony stopień działa, a cofnięty przestaje działać od następnego przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.” Wherever the sentence under „Wejdź jako {imię} →” stands, „Wróć do niego i je zakończ, żeby wysłać postać.” in it is a link to the screen of that manual map run, `#/postac/{n}/przejscie` with {n} the number of the map run's character (D-281).

„{imię}” in „Wejdź jako {imię} →” is the name of the character picked in the card. Where the card holds no picked character while such a map run waits or has ended, as where its character is the only one of the team or each other character is in an earning loop, the same sentence, its link included, stands under the inactive „Wejdź →” of the card (D-329).

At the character of that map run the tiles of its gear cannot be selected, and under the heading „Wyposażenie” stands „Przejście na mapie {mapa} jest niezakończone. Wyposażenie zmienisz po jego zakończeniu.”, while the tiles of the gear of every other character stay selectable.

The name of a tab is the heading of the section that stands in it, and no section heading stands inside the tab, so the sentence that stands under the heading „Wyposażenie” stands at the top of the tab „Wyposażenie”, right under its name, and that of „Umiejętności” at the top of the tab „Umiejętności”.

- **Scope:** browser-view

### D-439 — How does the game judge a program before an earning loop?

The game runs a program on twelve fixed seeds of a map, the same seeds each time, and shows the result seed by seed: solved, a death with its cause and game minute, or undecided where the program has neither solved the map nor died within a cap of game minutes set in the game's data, 4000 to start. Such a judging is no map run of the character: it takes nothing from the chest, pays nothing and settles no death.

A program can be judged on every map open to the player, a map not yet solved included, and for a character in an earning loop or in a manual map run, and the judging changes nothing of either. The character enters each of the twelve runs with the take list of the program cut by what lies in the chest, by the height of the character's backpack (D-64) and by the map's entry cap, all twelve starting with the same equipment, and nothing leaves the chest. A judging discovers nothing: it runs with what the player has discovered, writes nothing into the Understanding and adds no rule to the program.

Each of the twelve runs starts too with the gear the character has at the time of the judging, the gear the game keeps at the character outside a map run, the same for all twelve, and the judging takes nothing of it. Each of the twelve runs starts with the counts of blows the character holds (D-145) as they stand, the same for all twelve, and the judging changes none of them.

- **Scope:** simulation · browser-view

### D-440 — What does the game remember of a judging, and what stands beside the list „Program”?

The game remembers the last judging of each character, program and map in the browser that made it, as D-441 gives: the twelve results of its seeds — solved, a death or undecided — and the equipment it took from what the chest held, while the cause and the game minute of a line stand only in the result shown after the judging (D-329). A judging, the one „Puść w pętlę” runs included (D-243), replaces the judging remembered for its character, program and map.

Beside the list „Program” in the card „Wyślij na wyprawę” stands the judging remembered for the picked character, the program the list shows and the map of the page (D-329): the badge „szczelny: 12 z 12” in `positive` where it solved all twelve seeds, and „{n} z 12” in `text` otherwise. Where the chest holds less of an item than the judging took, the result stays with „oceniono z zapasem, którego dziś nie ma w skrzynce” beside it and the badge goes out, „12 z 12” standing in its place.

A change of the rules, the rule groups or the trip plan of a program erases the judgings remembered for it, and a death that takes a character's practice and bought ranks because no use of the resurrection is left (D-190) erases every judging remembered for that character, on every map. A judging so erased never stands again, since such a save raises the program's content revision (D-442) and such a death the character's generation number, and the judging of a deleted program stands beside no other program (D-165).

A change of a character's gear that the player makes on the screen Postać erases every judging remembered for that character, on every map; a change with which the character comes back from a map run, such as a refill of a slot or a „Załóż”, and the death of a character with no practice that takes its gear (D-190) erase none. A take-back of a rank that the player makes on that screen (D-492) erases them in the same way, and the purchase of a rank erases none.

On a map whose data name a creature for the record, the game remembers in the browser that made it the record of the most health of that creature that any judging took in one fight, a fight the character won giving the creature's whole health, a fight in which the character died counting as any other and a seed with no fight giving 0, and the largest of the twelve seeds of a judging counting. The record stays through a change of the program and the death of a character, a judging that took more raises it, it stands in the row of the map in the lists of the catalog and on its page from the first judging on that map and never before it, and after a change of the numbers of that creature the record made at its former numbers shows nothing (D-441).

- **Scope:** simulation · browser-view

### D-441 — Where does the game keep the last judging of each character, program and map?

The browser keeps the judging each character, program and map last had (D-440) in its lasting storage (`localStorage`), one value under a key of its own for each such triple, the key naming the version of the stored form, the signed-in account by its identifier, the game by the moment it was made (D-04), the character, the program and the map, and the value holding the kind of each of the twelve results, the equipment the judging took, and the content revision of the program (D-442) and the generation number of the character in the game state the judging read. The saved game state holds no judging, and nothing of a remembered judging enters the game state, which is whole without it. The value holds besides a fingerprint of the content of the program it judged, a short text that is the same for two contents the content revision counts as no change (D-442) and another for every change it counts, but for a chance of a collision of at most one in 2^52.

A remembered judging stands beside the list „Program” only while its character is on the team at its generation number and its program is on the player's list at its content revision. A value of another form, one whose results do not number the seeds of a judging in the game's data, or one under a key of another version of the stored form shows nothing, as where nothing is remembered, and a key of another version is neither read, written nor removed. A remembered judging stands there too only while the fingerprint of the content the program holds equals the one stored, so two different contents share a judging only through such a collision, and a value whose fingerprint is no text of the form of a fingerprint is a value of another form.

Where the browser refuses its lasting storage, or refuses to write a value, the judging stands for the open page alone, the stored value of its triple being removed where the browser allows it, and no exception of the storage reaches the screen or the handling of an error no code of the game handled (D-323). When the page opens the remembered judgings of a game, it removes the values of the same account under the moment of another game and those of this game whose content revision or generation number stands above that of its program or character in the loaded game or whose program number or character number is not below the number the loaded game gives to its next program or character, and, where it builds the game after the server refused its save for another browser's (D-209), every value of this game, leaving the values of other accounts. Another device, or a browser whose data were cleared, shows no remembered judging until a judging is made there.

The unsaved game state stays out of the browser's lasting storage as D-211 gives, and the remembered judgings stay there after „Wyloguj”, holding no email address, no name and nothing the game loads.

Beside the judgings the browser keeps the record of D-440 in its lasting storage, one value under a key of its own with its own version for each account, game and map, holding the number and the creature's numbers it was made at. It is read only in that form and version and, on opening and at a refusing storage, treated as the judgings are. A record the storage refuses stays for the open page, and the stored one is left, since the record never falls.

- **Scope:** browser-view · simulation

### D-482 — How does the game teach a new player?

The game teaches with short hints standing at the place they speak of, their text in the game's data, and it leads the player along no path. A hint says what is on the screen and how the game works there — what warms, what the campfire uses up, which button does what — and not what the character is to do or what program rule to write. A change that makes a hint's sentence untrue, or no longer the whole truth about the game, corrects that sentence in the same change.

A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”. A hint that has been shown does not come back in that game on any device unless the player brings the hints back (D-280), the game state holding which hints were shown, once for the game and not for each character. A hint counts as shown only once it has stood on the screen at least once.

A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, and the hint on the campfire, whose band of discovery does not come a second time, once brought back also stands in the window of a program rule at an action of crafting, lighting or feeding the campfire.

A hint lies in a frame over the screen, at the element it speaks of, and moves nothing; it covers a part of what lies under it until its moment passes or the player closes it. While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its „✕” stays in reach, save where a window of a program rule or of a rule group covers that „✕” whole, which takes it out of reach; such a window over the frame leaves everything in the window in reach.

- **Scope:** browser-view · simulation

## Listed by heading alone

