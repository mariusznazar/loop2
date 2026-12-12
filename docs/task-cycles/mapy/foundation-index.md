# decision_index.py: index of the decisions of the log

Log: foundations/decisions.md
Listed in full: 115. Listed by heading alone: 230.

## Listed in full

### D-99 — How are player email addresses compared and checked?

The account server normalizes email with ECMAScript trim and lowercase, stores the normalized address uniquely, and accepts its form when exactly one `@` has nonempty text on both sides. It imposes no dot, DNS or ASCII restriction; confirmation establishes whether the address is real.

- **Scope:** account-server, browser-view

### D-265 — What form does a shared control of the browser view have?

Each shared control in `src/browser/view/controls/` has one form, a React component, and `src/browser/styles.css` stays the one place of the look of the controls. A new screen is never written after the pattern of a module that builds its DOM elements through the DOM APIs, though it may import that module's pure functions.

The panel that stands in place of a card React took down is built outside React (D-323), and it takes the tag, the classes and the role of its warning sentence from one constant that the React component of that sentence reads too.

- **Scope:** browser-view

### D-267 — What keeps the rules of hooks and of effects in the browser view's code?

No tool guards the rules of hooks and of effects: `guidelines/coding-browser-module.md` holds them, review keeps them, and they are that a Hook is called only at the top level of a function component or of a custom Hook, before any early return and never inside a loop, a condition, a nested function or a `try`/`catch`/`finally` block; that every reactive value an Effect's code uses is declared as a dependency; that an Effect connecting to a system outside React returns a cleanup function that disconnects from it; and that an Effect serves to synchronize with such a system, never to transform data for rendering or to handle a user event. A defect of these rules that passes tests and review reopens D-29 for the human.

- **Scope:** browser-view · build-tools

### D-269 — Does the kitchen-sink page hold React?

The kitchen-sink page holds React: it shows each shared control in its React form, and `scripts/kitchen-sink.mjs` bundles it in its build step as the game's browser code is bundled, the compiler emitting the page's modules and esbuild joining them into the one file the page loads (D-263, D-266). A change of how the page is built is made in that build step and never in the script's lines that serve files.

- **Scope:** browser-view · build-tools

### D-270 — Which libraries built on React may the browser view take?

A library built on React — a package other than `react` and `react-dom` whose entry in `package-lock.json` declares a peer dependency on `react` — counts as another UI framework under D-03, whether it draws anything or not, so none stands in the browser view's code or its runtime dependencies. A task that needs one names it in this decision and lets it through the check of browser-view-framework in the same change.

- **Scope:** browser-view · build-tools

### D-280 — Which screens does the game have, and how does the player move between them?

The game has the screens Siedziba, Postać, Mapy, Programy, Wiedza and Przejście, all of one content width under one menu bar, in the computer layout and in the phone layout (D-396): at most 1344 px, and the width of the window less the page's side padding where that is narrower.

The menu bar holds at its left the game's name, which stands alone on the waiting screens (D-262), and over the game the items Siedziba, Mapy, Programy and Wiedza, with no icons, and the menu „Konto” with the address and „Wyloguj”, and outside the screen of a manual map run that goes on, or that has ended and waits for „Restart” or „Zakończ”, it also holds „Wróć do przejścia · {mapa} · minuta {m}”, which leads to the screen of that map run, its minute being the map run's game minute as the clock in the header of that screen writes it. The card of a character on Siedziba is, whole, a link named by the character's name to the screen Postać of that character, on which the menu bar marks Siedziba, on the screen Mapy under each of its addresses the menu bar marks Mapy, and on the screen of a map run the menu bar marks no item; „Zatrzymaj” and „Odbierz” on that card are buttons of their own and open no screen. A player reaches a first map run from Siedziba in at most three clicks: the item „Mapy” of the menu bar, the map's row and „Wejdź”.

The character's name at the start of the header of the screen of a map run is the link „← {imię postaci}” to the screen Postać of that map run's character, and the link „← Siedziba” at the top of the screen Postać leads to Siedziba, both in the computer layout and in the phone layout, where each, a link that stands by itself as a control, holds the touch target of D-396. „Wybierz mapę →”, the main button (D-274) of the header card of a character at the camp on the screen Postać and of its card on Siedziba (D-447), is a link to `#/mapy` that picks no map and no character. „Podejrzyj wyprawę” on the card on Siedziba of the character of a manual map run (D-447) leads to the screen of that map run, and it and „Wybierz mapę →” on that card are controls of their own beside the link of the card, as „Zatrzymaj” and „Odbierz” are.

An account with the owner role (D-410) has one more screen, the list of accounts (D-411), of the same content width, which is no item of the bar: the menu „Konto” of such an account holds, after the address and before its buttons, the link „Panel właściciela” to `#/konta` (D-281). The items of the bar and the bar itself are the same for a player and for an account with the owner role, and the menu „Konto” of a player holds no such link.

The menu „Konto” of every account holds the button „Pokaż podpowiedzi od nowa” too, after „Wyślij ponownie” where that button stands and right above „Wyloguj”, which stays last, and the button brings back every hint of the tutorial (D-482).

- **Scope:** browser-view

### D-281 — How does an address name a screen?

An address names a screen in the fragment after `#`: `#/`, `#/postac/{n}`, `#/mapy`, `#/mapy/{map}`, `#/programy`, `#/programy/{n}`, `#/wiedza` and `#/postac/{n}/przejscie`, {n} being the number of a character (D-56) or of a program (D-165), {map} the identifier of a map (D-332) and the last address naming a map run by the number of its character, and an address that leads to no existing screen silently opens the nearest one: `#/postac/{n}/przejscie` with no map run the screen Postać of that character, `#/programy/{n}` with no such program `#/programy`, and any other Siedziba, the address of a map that is not on the list of open maps included. The screen of a map run takes its map run as a parameter and reads no map run of the game state by itself. The fragments of emailed links (D-156, D-224) stand apart from these, and after them the page opens Siedziba.

`#/konta` names the screen of the list of accounts (D-411) for an account with the owner role; for any other account it leads to no existing screen, falls under „any other” and opens Siedziba.

- **Scope:** browser-view

### D-282 — What do the screens leave room for from the start?

Each column of a screen is an area of its own that a narrower layout can rearrange, Siedziba holds the team in a tab of its own, „Drużyna”, beside which a further section of Siedziba takes a tab of its own, and the rule panel offers its pick in steps, the action first and its target after it. The narrower layout is the phone layout (D-396).

- **Scope:** browser-view

### D-285 — How does the menu „Konto” open and close?

The menu „Konto” opens on a click and from the keyboard, and closes on Escape, on a click outside it and on a second click on „Konto”; after Escape and after a second click on „Konto” focus returns to „Konto”, after a click outside it focus stays where the player clicked, and where that place takes no focus it returns to „Konto”. It stays open while „Wyloguj” or „Wyślij ponownie” waits for the server, and after the answer until the player closes it, so the sentence of the outcome can be read.

After a click on „Pokaż podpowiedzi od nowa” (D-280) the menu stays open too, and „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” stands under that button in `text-secondary` until the player closes the menu; the button is never disabled.

- **Scope:** browser-view

### D-286 — How long does the page's sentence stand above the game?

A sentence the page puts above the game, such as „Adres e-mail potwierdzony.” or the sentence of a discarded saved game state, stands above the first screen the game opens on and leaves at the first change of screen.

- **Scope:** browser-view

### D-323 — What does the game do, and what does the player read, after an error that no code of the game handled?

After an error that no code of the game handled, an exception or a rejected promise, the game state held in the page changes no more until the page is reloaded, and saving goes on as D-207, D-208 and D-97 give it, sending the last whole game state from before the error, which it reads without a new reading of the clock; the page builds no game until it is reloaded, so a sign-in, whatever load or kept game state it leads to, stays at the waiting screen with the sentence, and the catch-up of D-247 and the send of the state kept by D-211 do not run. Until the page is reloaded the sentence „Coś w grze się zepsuło — odśwież stronę.” stands once, in `warning`: on a screen with the header, a game screen or a waiting screen, in the row under the menu bar beside the sentence of a failed save, on the screen of the login card in the card under the form, and, where React takes the card down, alone in the card's place (D-262), and at the waiting screen where a sign-in after the error stays it stands alone, with no „Sprawdzanie logowania…” beside it. The page writes the line of the error as D-253 gives it.

After an error that no code of the game handled, every decision about the game that goes on gives way to this one.

After an error that no code of the game handled, whether the end-of-run window is open stays a memory of the page as D-371 gives it: the window opens of itself once the scene's effect of a death or a completion has played (D-311), at every entering of the screen of an ended map run, and at „Koniec przejścia”. „✕” and Escape of the window close nothing after the error, and the question „Zapisać, odrzucić, wrócić?” is neither asked nor closed after it, „Koniec przejścia” included, so a window once open stays open until the page is reloaded, standing while the player is on the screen of the map run and no question stands.

- **Scope:** browser-view

### D-395 — What does a shared control of the browser view know of the screens that use it?

A shared control in `src/browser/view/controls/` imports no module of a screen that uses it, and a rule that belongs to one screen, such as the rule of the numbers a field takes, the control receives from that screen.

- **Scope:** browser-view

### D-407 — Does the browser view keep a React root for each screen, and where does its state live?

The browser view keeps React roots of its own for each screen, for the menu bar and for each place of the page that shows something besides the game — the waiting screen and the rows of sentences — none shared, and no single root over the whole view. The game state lives in a store outside React and the state of the screen Przejście, which is the question „Zapisać, odrzucić, wrócić?” and the end-of-run window, in a module of its own outside React; memory several screens share is a memory of the page, given to the factories of the screens and read through `useSyncExternalStore`, and the state of one screen lives in the component of that screen. The screen Przejście and its program panel read the question and the window from the state of the screen Przejście, and the game view calls no method of either to show them.

The rows of sentences are three roots, the row of the failure, the row of saving and the sentences above the game, and the row of the failure holds nothing else, is drawn when the page starts and is shown by the page at the error without a render, so that an error in the drawing of another root cannot take down the sentence of D-323.

- **Scope:** browser-view

### D-408 — What does a new screen of the game add, and where?

A new screen of the game is added as a module of its own, one entry in the registry of screens, its address and its position on the menu bar. No function the game view shares between its screens names the new screen, and its entry is one line of the table the registry is made from. A new screen also adds its stylesheet, a file of its own directly in `src/browser/`, and the `<link>` of its own in `src/browser/index.html` that gives the file to the player (D-421).

- **Scope:** browser-view

### D-411 — What does the screen of the list of accounts show, and how does it run the four operations?

The screen of the list of accounts, at `#/konta` for an account with the owner role (D-281), shows every account sorted by its email address, and for each account its address, its blocked state, its previous-save privilege and its role — the fields of `GET /api/owner/accounts`, `"email"`, `"role"`, `"blocked"` and `"previousSaveAllowed"`, and nothing more of an account. Each account has four buttons: „Zablokuj” and „Odblokuj”, which block and unblock it as D-137 gives, and „Nadaj uprawnienie do poprzedniego zapisu” and „Odbierz uprawnienie do poprzedniego zapisu”, which grant and revoke the privilege as D-400 gives; an account with the owner role has no „Zablokuj”. „Zablokuj” is a destructive button and opens a confirmation that says that the block ends the player's sessions in every browser and makes the links from emails useless, and that unblocking restores neither, and the other three operations act at once, with no confirmation.

- **Scope:** browser-view, account-server

### D-416 — What does the screen Wiedza show?

The screen Wiedza shows the actions, items and creatures in the Understanding and the skill trees to read, with no level of a character and no buying. Its left area is as in the predecessor game, loop: the heading „Zrozumienie” with the counter „{n} poznanych rzeczy”, three groups „Czynności · {n}”, „Przedmioty · {n}” and „Stworzenia · {n}”, each in the order of discovery with the newest thing last, a group with no thing standing nowhere, the campfire standing among the items, and no sentence for an empty area. Each thing of the Understanding on the screen stands with its icon from the game's data and its name, and a creature has its icon in the data, the wolf the icon `wolf-head` from game-icons.net, as in loop.

Under the name of each thing of the left area stands, always and with no click, its description from the game's data, and under the description of an item and of the campfire stands where it comes from (D-487). Under that an item and the campfire show their base values: each number the game's data hold for the thing that the player feels in the game, computed from those data, with no practice or skill counted in, which the line says.

Its right area has the heading „Umiejętności” with the counter „{n} drzew”, the trees the player knows in the order of the data, each a folded row across the width of the area with its name and „{n} gałęzi”, which a click anywhere on the row opens and folds again, and the keyboard through the collapser (D-500) at the start of the row, as the row of a tree on the screen Postać; each entering of the screen starts with the trees folded, and before the first known tree the area stands nowhere. An open tree shows each branch with its name, „{n} stopni”, its description from the data and the prices of all its steps in turn, and under the description, in the computer layout and in the phone layout alike, the line of its steps: the value with no step of the branch bought and then each step in turn with the value it gives and its price, taken from the same data of the game from which the screen Postać writes „teraz → po kupnie”. A branch whose data give no number, as „Obchód”, „Czysty płomień”, „Zwiad”, „Ucisk”, „Druga skóra”, „Rozbłysk”, „Zawierucha” and „Naprawa”, shows its description and its prices with no line of steps.

A branch of a tier above the first (D-496) also gives „od poziomu {n}”, the level of its tier from the game's data and not of the character.

The counter „{n} poznanych rzeczy” counts the actions, items and creatures together, with no condition and no tree. The counters of the screen decline by the number, as in loop: „1 poznana rzecz”, „3 poznane rzeczy”, „13 poznanych rzeczy”, „1 drzewo”, „3 drzewa”, „8 drzew”, „1 gałąź”, „3 gałęzie”, „1 stopień”, „3 stopnie”. The unit of each value of the line of steps declines by that value as on the screen Postać (D-199).

The line of steps of „Szybki posiłek” writes „do ” before each value above 0, as the screen Postać does (D-199).

- **Scope:** browser-view

### D-421 — Which stylesheets does the browser view have, and what does each hold?

`src/browser/styles.css` stays the shared stylesheet of the game, the game's stylesheet of D-47 and D-265 that keeps the one `:focus-visible` rule: it holds the base rules, that rule, the menu bar, the rows of sentences, the card of a section (`.card`, `.card-stack`, `.dense-place`) and the headings of sections and groups (`.section-heading`, `.group-heading`, `.group-heading-count`), which the elements of several screens take, the shared controls — the button with its kinds and variants of size, the collapser, the switch of a setting and the bar of tabs — and the rules of what the kitchen-sink page draws besides the controls — the drawing of the map (`terrain-drawing`), the table of tiles (`tile-list`), the form (`form`) and the block of the account menu (`account-menu-block`).

It holds also the common layout of the screens — the place of the screens (`.app-main`, `.screen`, `.screen-area`) and the columns of Programy, Mapy and Wiedza with their `@media` — and each rule that the elements of several screens need, that cannot be divided without changing its text and that belongs to no part with a stylesheet of its own, as the rules of the credits that name the login card and Siedziba belong to `credits.css`: a rule whose selector list names classes of more than one screen, or the rule of a sentence that several screens draw, which today are, besides those columns, the sentence `trip-warning` and the animation of the frames of the sprites of the scene and of the picture band. Each screen and every other part that several screens use has a stylesheet of its own, a `.css` file directly in `src/browser/`, which a `<link>` of its own in `src/browser/index.html` gives to the player and which the build copies as it copies the other files of that kind, with no change of the build; the kitchen-sink page links the file of design tokens, `src/browser/styles.css` and its own stylesheet alone.

- **Scope:** browser-view

### D-445 — How does the figure of a character stand on the screen Postać?

In the tab „Wyposażenie” of the screen Postać (D-446), in the middle of the tiles of the slots of the gear (D-461), stands the figure of the character: the same picture as that character in the picture band of Siedziba (D-389), at twice its size, moving in the frames of its idle sheet at the scene's fixed beat with no loop of drawing and standing still under the system's setting for reduced motion. It stands whatever the character does — in the camp, in a manual map run going, paused or ended, and in an earning loop — always in the same pose, with no clearing under it, on the flat background of its area. It is a picture, not a control, taking no click and no key, hidden from readers of the screen, with no text on it or over it.

- **Scope:** browser-view

### D-446 — What does the screen Postać show of a character in its header card, and what stands under that card?

At the top of the screen Postać, under „← Siedziba”, stands across the content the header card of the character: the character's picture, cut from the frames of its figure (D-445), beside it the character's name as the heading of the screen, under the name one line with „pokolenie {n}” from generation number 2 up (D-218), the icon of the character's archetype, the archetype's name and what the character does (D-447), under that line the plaque of the resurrection (D-217), and at the right of the card, under the facts in the phone layout, the button of D-447. The icon of an archetype is an icon of game-icons.net (D-27) whose file the archetype's data names, and it stands before the archetype's name, drawn as a mask in the colour of that name. The same picture of the character stands at the left of its name and archetype on its card on Siedziba, with no icon of the archetype, which stands in the header card alone.

Under the header card stand the tabs „Wyposażenie”, with „{n} z {m} miejsc” under its name, {n} being the slots of the gear that hold something and {m} all its slots (D-461), and, from the first known tree, „Umiejętności” (D-199); each entering of the screen opens the tab „Wyposażenie”.

The picture of the character stands still, the same part of a frame of its idle sheet in both places, in a field of 56 px at the scale 1.3125 on its card on Siedziba and in a field of 96 px at the scale 2.25 in the header card. On its card on Siedziba the field of the picture stands on `panel`, framed in `divider`, and stays on `panel` while the card under the pointer takes `highlight`.

- **Scope:** browser-view · simulation

### D-447 — What does the screen Postać say of what the character does now?

In the header card of the screen Postać (D-446), after the archetype's name, stands always one line in the role `text` that says what the character does: „W obozie” where the character is neither the character of a manual map run nor in an earning loop; „Przejście: {mapa} · minuta {m}” while its manual map run goes on or waits in a pause, that line followed by „ · postać zginęła” or „ · mapa rozwiązana” once the map run has ended and waits for „Restart” or „Zakończ”, {m} being the minute the clock in the header of that map run writes; and the line of its earning loop (D-244) while it is in one, with „Zatrzymaj” at the right of the card. After a stop of its earning loop the line reads „W obozie” with the line of the stop under it (D-245). The card shows no current action of the character and holds no button but „Zatrzymaj”, „Wybierz mapę →” and the plaque of the resurrection (D-217).

The card of a character on Siedziba shows that same line, always, under the character's name and archetype: „W obozie”, „Przejście: {mapa} · minuta {m}” with its ending, or the line of its earning loop with „Zatrzymaj”, and after a stop of its earning loop „W obozie” with the line of the stop under it (D-245).

While the character is at the camp, the main button of the screen Postać (D-274), „Wybierz mapę →”, stands at the right of its header card, under the facts in the phone layout, and the same main button stands at the foot of its card on Siedziba; each leads to `#/mapy` (D-280). In a manual map run and in an earning loop neither stands, and the card on Siedziba of the character of a manual map run holds at its foot the plain button „Podejrzyj wyprawę”, which leads to the screen of that map run (D-280).

- **Scope:** browser-view

### D-27 — Where do the game's icons come from?

The game's icons are SVG files from game-icons.net, kept in `assets/icons/` outside the directory the account and save server serves and copied into that directory when the application is built. An icon file holds nothing that runs and refers to nothing outside itself. A section of credits, folded and opened with one click, stands on the login card as its last part, and the same section opens on Siedziba in a window over the screen (D-40) from the link „Autorzy grafiki”, the last thing of that screen; it credits each icon with its title as game-icons.net gives it, its author, its page on game-icons.net and its licence, and says how the icon file differs from its source.

On the login card the section of credits stands folded under the row of its collapser (D-500), whose caption reads „Autorzy grafiki”. The window of the credits stands in the middle of the screen in the computer layout, its list scrolling in it where the list is longer than the window, and in the phone layout it is a sheet that slides in from the bottom of the screen, as the details of an item of the chest are (D-503); it closes with „✕”, with a click outside it and with Escape.

- **Scope:** browser-view, build-tools, simulation

### D-38 — Which styleguide discipline does loop2 adopt for the browser view?

Loop2 adopts the styleguide template of its pinned the-way, with no departure, for the user interface the part browser-view draws: its styleguide holds every rule and example the template requires, in the template's order, and drops none.

- **Scope:** browser-view, agent-workflow

### D-39 — What do the signal colours of the browser view mean?

In the browser view the role `positive` means that something works, is in order or is active now; `warning` means caution, that something is not carried out or is not saved, a wrong value typed into a field included; `danger` means that a character, progress or data may be lost; `discovery` means that something new was discovered; and `player-change` means that the player did it. Each of the five is a role of the kind text and stands as text on the backgrounds `page`, `panel`, `highlight`, `rule-winning` and `rule-running`.

`positive` and `warning` also stand as the state bar of a program rule and of a rule group, which says the state of the rule, is no frame or bar at a text in the sense of D-279 and takes no colour from the text beside it.

`positive` also stands as the fill of the progress bar over the mage's head, on a track in `highlight` in a badge on `panel`, with a contrast ratio of at least 3:1 against what it stands on; `warning` stands in no progress bar. `positive` also stands as the fill of the bar of a met requirement of the solving condition in the header, on a track in `highlight`, with a contrast ratio of at least 3:1 against what it stands on. `positive` also stands as the text of the button „Odbierz”, which pays the practice waiting at an earning loop, at rest and under the pointer.

`positive` also stands as the bar at the left of the picked row of the catalog of maps on the screen Mapy, whose card is the one open now, as the predecessor game marks it (D-331); that bar is no bar at a text in the sense of D-279 and takes no colour from the text beside it.

`discovery` also stands as the frame of the plaque of a discovery in the scene, which is a solid `panel` like the badge over the mage's head, with a contrast ratio of at least 3:1 against `panel`.

`positive` also stands as the frame of a character's card on Siedziba and as the dot „●” before the line of what it does, wherever that line stands, while it is not at the camp, the dot in `text-secondary` at the camp; that frame is no frame at a text (D-279) and takes no colour from the text beside it.

`positive` also stands as the fill of the bar of health in the body row (D-337), on a track in `highlight`, with a contrast ratio of at least 3:1 against it at full opacity, and `warning` stands in no bar of the body row either: the orange fill of the bar of satiety takes the role `satiety-fill`, which means how much satiety the character has, on the same track and with the same ratio. `danger` also stands as the number of a value of the body row below its threshold, health below 35 included, and as the zone of overheating on the scale of temperature, with a contrast ratio of at least 3:1 against `panel`.

The frame of the button of the temperature cell takes the role `warming-frame`, amber, which means that something warms the character, while something burns on the character's tile or Otulina lasts, and the role `chill-zone` (D-40) while nothing warms the character and its map is colder than its body, each with a contrast ratio of at least 3:1 against `panel`; that frame says what acts on the character, is no frame at a text in the sense of D-279 and takes no colour from the text inside it.

- **Scope:** browser-view

### D-40 — What do the neutral roles of the browser view mean?

The background `page` means that here is the game, `panel` a block set apart, `highlight` that this row or track is marked, this control under the pointer or, always, this thing set apart on its card, framed in `divider` or none where it takes no click, `rule-winning` that this program rule wins now, and `rule-running` that this rule's action runs now; `divider` means that one section ends and the next begins, `control-border` that something can be clicked or typed into, `selected` the value chosen in a setting, while the player's tab and what stands open take `accent`, and `condition-unmet` that this program rule's or rule group's condition does not hold. Of the text roles, `text-strong` means a name, heading or value looked at first, `text` content to read, `text-secondary` a description, explanation or note, `text-label` the name of a field, a date, or a word joining conditions, or a condition to an action, „i”, „lub” or „→”, and the lines of a bracket of a condition, and `text-disabled` that this cannot be used now. Each of the five stands as text on the backgrounds `page`, `panel`, `highlight`, `rule-winning` and `rule-running`.

The badge over the mage's head stands on `panel` and the track of its progress bar in `highlight`, and the icon in the badge stands in `text-strong`, though it is no text and no text stands beside it; so does the icon flying to the mage, on its plaque in `panel`, and so do the icons of the drawing of the map, on `tile-revealed`. The bar of a requirement of the solving condition in the header has its track in `highlight` and, while the requirement is not met, its fill in `text`, though it is no text. The bar of the practice of a tree on the screen Postać has a darker track and a light fill with no green, as the bar of a requirement that is not met has, its track in `text-disabled`, at 2:1 or more against `page`, `panel` and `highlight` (D-42), and its fill in `text`, though neither is text, and the points of that tree to spend stand beside it in `text-strong`.

The bars of satiety, health and nature energy in the body row (D-337) have their track in `highlight`, as the bar of a requirement in the header has, and the fill of the bar of nature energy stands in `text-strong`, white, though it is no text. On the scale of temperature the chill zone stands in the role `chill-zone`, which means that the body is chilled at that temperature, the safe zone in the role `safe-zone`, a neutral grey, which means that the body is safe at that temperature, and the marker of the temperature now in the role `scale-marker`, dark, which means where the value stands on its scale, on both sides of a light core in `text-strong`. The button of a cell of the body row (D-44) takes no background `highlight` under the pointer, since the track of its bar stands in that colour, and its name stands in `text-strong` under the pointer and while its explanation stands open.

The switch of a setting takes roles beside their meanings. While off: frame `control-border`, track `text-disabled`, knob and label `text-secondary`; while on: frame `selected`, track `accent`, knob `on-accent`, label `text-strong`. While unusable, its label is `text-disabled` and its track and knob as while off.

A block over the screen, a hint (D-482) or a rule's or group's window (D-288) among them, stands on `panel`, framed in `accent` at 3:1 or more against what it touches (D-42), and may cast a shadow.

- **Scope:** browser-view

### D-41 — What do the roles of the terrain grid and of keyboard focus mean?

In the browser view `character` means that here is the character and here it is going, the target of its current move told from its place by shape, a thin dashed line in place of a thick solid one, never by colour; `tile-hidden` means a place not yet known, `tile-revealed` a place known, whose icons say what lies there, and `tile-edge` the border between tiles of either kind. `link-highlight` means that this tile and this row of the list of revealed tiles are the same place, `depleted` that what was here is gone, and `focus` that here is where the player is, using the game by keyboard.

- **Scope:** browser-view

### D-42 — Which accessibility requirements does the browser view keep?

Every screen of the browser view keeps four success criteria of WCAG 2.2, the W3C Recommendation of 12 December 2024 — 1.4.3 Contrast (Minimum), 1.4.11 Non-text Contrast, 2.3.1 Three Flashes or Below Threshold and 2.4.7 Focus Visible — and no other requirement of WCAG, with no date or event set for returning to it. Every role of the kind text but `text-disabled`, the signal colours included, has a contrast ratio of at least 4.5:1 on `page`, `panel`, `highlight`, `rule-winning` and `rule-running`, `accent` has at least 4.5:1 on `page`, `panel` and `highlight`, which holds it there as text, line, frame and fill alike, `on-accent`, the text on the fill of the main button, has at least 4.5:1 on `accent`, and `text-disabled` has no threshold as text, while as the track of the bar of practice of a tree on the screen Postać it has a contrast ratio of at least 2:1 against each of `page`, `panel` and `highlight`, the backgrounds it stands on, pairs of its own and a floor of the product that no criterion of WCAG sets. `control-border`, `focus` and `character` have a contrast ratio of at least 3:1 against the colours they touch, and so have `tile-revealed` against `tile-hidden`, the frame of the plaque of a discovery in the scene, in `discovery`, against `panel`, and the frame of the card on Siedziba of a character not at the camp, in `positive`, against `panel` and `highlight`, the colours it touches; `condition-unmet` has no threshold.

A switch of a setting (D-40) is identified, for 1.4.11, by its frame, and its state by its knob against its track and, while it is on, by the fill of its track in `accent`: its knob while it is off, in `text-secondary`, has a contrast ratio of at least 3:1 against its track, in `text-disabled`, a pair of its own, while that track alone keeps no threshold against what it stands on. `on-accent` also stands as the knob of a switch of a setting that is on, on its track in `accent`, though the knob is no text, and that knob has a contrast ratio of at least 3:1 against that track.

In the body row (D-337) each fill of a bar, `positive`, `satiety-fill` and `text-strong`, has a contrast ratio of at least 3:1 against its track in `highlight` at full opacity, each zone of the scale of temperature, `chill-zone`, `safe-zone` and `danger`, at least 3:1 against `panel`, the marker, `scale-marker`, at least 3:1 against each zone, and the frame of the temperature cell, `warming-frame` or `chill-zone`, at least 3:1 against `panel`; two zones need no ratio against each other, since a narrow gap in the colour of `panel` stands between them. The alarm's pulse of a fill, from full opacity to 40 % and back in 1.1 s, smoothly and with no end, is exempt from that ratio in its dim phase, the full colour keeping it, and the pulse and the shake and the fading text of a blow in the health cell (D-450) are judged by 2.3.1.

- **Scope:** browser-view

### D-43 — What counts in the browser view as a value written in place of a design token?

In the files of the part browser-view other than its file of design tokens, a value written in place of a design token is a colour in any notation — hexadecimal, functional, a named colour or a system colour — in styles and in TypeScript and, in styles, a size or spacing in `px`, `rem` or `em`, a font name, or a unitless stroke width, dash pattern, opacity or font weight, those four unitless kinds being all. None is `0`, a percentage, a size in `fr`, `vw` or `vh`, a keyword such as `transparent`, `currentColor`, `inherit` or `none`, a screen-width threshold of an `@media` rule, the geometry of the terrain drawing or of the scene computed in TypeScript, the frames and positions of a sprite, the `width` and `height` attributes of an image, a layout dimension — a width or height with its minimum and maximum, or the sizes of the columns of a layout grid — or the content of an icon file in `assets/icons/`, which is drawn as a mask and takes its colour from the text beside it or, where no text stands beside it — in the badge over the mage's head, on the plaque of the icon flying to the mage and in the drawing of the map — from `text-strong`, and so does the icon on each plaque of a discovery in the scene, where no text stands beside it either.

- **Scope:** browser-view

### D-44 — Which controls do the screens of the browser view build on?

The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/` — the button in its kinds (the plain button, the destructive button, the button selected in its group, the secondary action (D-275), the tab (D-276), the main button and the action of a section (D-274) and the button in `positive`), the select list, the number field, the text field and the pick cell — and the buttons „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj” and „Zacznij od zera” (D-402), and „Odrzuć” of the question „Zapisać, odrzucić, wrócić?” (D-173), are destructive buttons, with their text and their frame in `danger` at rest, in every layout, and the background `highlight` besides under the pointer, and „Odbierz” is the plain button with its text in `positive` at rest and under the pointer (D-39). „Usuń z regułami”, which deletes a rule group with its rules from the window of the group in the phone layout (D-296), is a destructive button as well. So are „Usuń warunek” and „Usuń nawias” (D-288).

A control awaiting a server response is disabled with text in `text-disabled`, „Zacznij od zera” while its reset waits for the server among them; the button that sends a form then reads „Logowanie…”, „Zakładanie konta…”, „Wysyłanie…” or „Ustawianie…” for the corresponding form — „Zaloguj się”, „Załóż konto”, „Nie pamiętam hasła” or „Ustaw nowe hasło” — and that form's fields are disabled, and the button „Wyślij ponownie” then reads „Wysyłanie…”, as the button „Wciągnij programy z poprzedniego zapisu” reads „Wciąganie…” while its pull waits (D-401). A form's server refusal and loss of connection appear as one sentence below the form in `warning`, the answer to a request for a password-reset link (D-222) appears in that place in `text`, with a bar on its left in its own colour (D-279) and never in `positive`, and the kitchen-sink page shows the waiting and refusal states of every form, and the form „Nie pamiętam hasła” with that answer.

Besides the kinds above, the button has the kind of the button of a cell of the body row, of which the cells of temperature, satiety and nature energy are built (D-337): it carries the name of a value at its left and its number at its right on one line, a bar under them and a note under the bar, and says whether the explanation of its value stands open (D-450). Its frame stands in `control-border`, as that of the plain button does. The health cell is of that kind too (D-337).

The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it, and buttons of kinds of their own: the closed „+ nowa postać” after the cards of the team on Siedziba, the dashed button, framed dashed in `control-border` with its text in the middle, taking `highlight` under the pointer, its frame and text unchanged; the tile of an item in the chest of Siedziba (D-503), the item tile, a square with its item's icon and count in a corner, framed in `accent` while its details stand open; and the plaque of the resurrection (D-217), the explanation button, a pill of text that opens an explanation.

The screens build every hint of the tutorial (D-482) from a shared control, the hint frame.

- **Scope:** browser-view

### D-45 — Where does the browser view's kitchen-sink page stand?

The kitchen-sink page of the browser view is built from `src/browser/kitchen-sink/` and opened on the developer's machine by its own command, `npm run kitchen-sink`, and nothing `npm run build` writes, which is what reaches the test server, holds it. The page shows every shared control in each of its states or the reason a state does not apply, every role, and samples of tiles in each state drawn with the roles, never a drawing of the game from a game state.

- **Scope:** browser-view, build-tools

### D-46 — Which fonts does the browser view use, and where do they come from?

The fonts of the browser view are Geist and Geist Mono, whose web-font files and licence file are taken from a release of github.com/vercel/geist-font into `assets/fonts/`, outside the directory the account and save server serves, and copied into that directory when the application is built. The game loads fonts only from those files, never from another server, and sets the chronicle, its entries in the end-of-run window included, and the clock of the map run in Geist Mono and every other text in Geist.

- **Scope:** browser-view, build-tools, deployment

### D-47 — Which elements of the browser view are controls, and how does their focus show?

A control of the browser view is every HTML element the browser lets the keyboard reach, links included, and the code marks none. One `:focus-visible` rule of the game's stylesheet draws the focus of every control from the role `focus`, and no other style or code of the part browser-view sets `outline` or an `outline-*` property, except that the kitchen-sink page's stylesheet repeats that rule with one more selector, for its sample of the focused state.

- **Scope:** browser-view

### D-48 — How are the design tokens of the browser view named?

In the file of design tokens of the browser view, each role of its styleguide's table of roles is the custom property `--<role>`, under the role's own name, and every other value of appearance is a custom property named by what it is for, never by its colour or by its number alone.

- **Scope:** browser-view

### D-271 — Where do the scene's pictures come from?

The scene's pictures and the picture of the game behind the login card are sprites of the packs Pixel Crawler, LPC Wolf and „[LPC] bears, deer, lions and more”, and the dust of a miss and the cloud of a scuffle are sprites of the pack Smoke & Fire Animated Particle [16x16] recoloured to the scene's colours, all kept in `assets/sprites/` outside the directory the account and save server serves and copied into it when the application is built. The pictures in the picture band at the top of Siedziba, its clearing, fire, chest and characters, and the figure of a character on the screen Postać, are sprites of the pack Pixel Crawler kept there in the same way, the figure being the mage in the frames of its idle sheet, the picture a character of the band stands in, and the chest is one still picture whatever it holds. A sprite file holds pixels alone, the game credits each pack whose licence asks for a credit, the game takes the pack LPC Wolf under its licence CC BY 3.0, the bear's pictures come from the pack „[LPC] bears, deer, lions and more”, which the game takes under its licence CC BY 4.0 and credits, and the character of the scene is the mage of Pixel Crawler.

CSS may draw in the scene layers, such as the tint of its light, the cold layer of a death of cold and the frost, and specks, and the frost and the specks are squares of one pixel of the scene on its grid in colours of the palettes of the packs, while the colours of the tint layer and of the cold layer have their source in the human's choice; whatever has a drawing — a character, a creature, a thing — comes from a pack, and the colour of an effect stands out from the ground it stands on, the outline or the fill of the frost by at least 3:1 against the snow it lies on.

- **Scope:** browser-view · build-tools · deployment

### D-272 — Where may a picture of the game stand?

A picture of the game stands behind the login card, in a band at the top of Siedziba, as the scene, and as the figure of a character in the header card of Postać, among the tiles of its gear (D-445) and on its card on Siedziba (D-446), and text stands on a solid background, never on a picture. A figure of a character stands with no clearing under it, on the flat background of its area.

- **Scope:** browser-view

### D-273 — When do the files of `assets/sprites/` gain a refusal test?

A permanent refusal test for the files the build copies from `assets/sprites/` is deferred until the first task changing that boundary, which introduces its refusal test and changes the method of sprite-file-content to test; what changes the boundary is read as D-76 reads it, so a further PNG file does not. Until then, review checks that the build copies from `assets/sprites/` only PNG files holding pixels alone, and only into what `npm run build` writes.

- **Scope:** browser-view · build-tools

### D-274 — What do the three levels of a button look like, and which button takes which?

A button of the browser view takes one of three levels: the main button, filled with `accent` with its text in `on-accent`; the action of a section, its text and its frame in `accent` with no fill; and, for every other action, the plain button or the other kind D-44 gives it. The main button stands at the one action that takes the player on from a screen, where the screen has one — „Wybierz mapę →” on the screen Postać, a link to the catalog of maps (D-447), and „Pauza” or „Wznów” in the header of a map run — and at the one main action of a part with a task of its own: „Zapisz w programie” of the unsaved changes of a copy, and the button that sends a form, one to a form. The action of a section stands at an action that works within one section of a screen, such as „Kup” of a branch, „+ reguła” and „+ dodaj grupę” of a program, and „Oceń na 12 ziarnach” and „Puść w pętlę”, also as „Puść mimo to” (D-243), of the card of a map.

„Wejdź” at each character in the section „Kto idzie” of the card of a map has the same main look though it sends no form. „Wybierz mapę →” stands as that main button both in the header card of the screen Postać and on the card of each character at the camp on Siedziba (D-447), so Siedziba holds one at each such card.

A disabled main button or action of a section takes no `accent` and looks as every disabled button does (D-44), and the frame of an action of a section is a frame at its text (D-279).

- **Scope:** browser-view

### D-275 — Which actions of the browser view stand as text rather than as buttons?

An action that opens or leaves a state of a form and stands under that form — „Nie pamiętam hasła”, „Wróć do logowania” and „Anuluj” of the login card — is a secondary action: underlined text in `text-secondary` without a frame, and a button still, since it changes the state of the screen and has no address. The link „Autorzy grafiki”, which stands alone as the last thing of Siedziba and opens the window of the credits over the screen (D-27), is a secondary action as well, its text at the small size. Every other action of the browser view keeps the button D-44 gives it.

- **Scope:** browser-view

### D-276 — What is a tab of the browser view, and which sections stand in tabs?

A tab is a button selected in its group drawn without a frame, the chosen one with its text in `text-strong` and a line in `accent` at its bottom, and under its name a tab may carry a counter in `text-label`, or in `accent` while the counter invites the player to act. A tab keeps the HTML element, `aria-pressed` and keyboard of the button selected in its group — Tab reaches each, Enter or Space switches — with neither arrow keys nor the roles of tabs. The switch of the login card stands as tabs, and the pace buttons of D-130 keep the look of the button selected in its group.

On Siedziba and on the screen Postać the sections the player uses one at a time stand in tabs, one section shown at once, in the computer layout and in the phone layout alike: Drużyna and Skrzynka of Siedziba, and Wyposażenie and Umiejętności of Postać.

The bar of tabs stays at the top of the window while the content under it scrolls. A bar whose tabs do not fit its width scrolls sideways inside its frame, snapping to whole tabs, with no scrollbar, with a fade and a chevron at each edge beyond which tabs remain, and with the chosen tab scrolled into view by itself.

- **Scope:** browser-view

### D-277 — How does the menu bar show where the player is?

The menu bar marks the place the player is at as the chosen tab is marked (D-276): its text in `text-strong` and the same line in `accent` at its bottom.

- **Scope:** browser-view

### D-279 — What colour does a frame or a bar that sets a text apart take?

A frame or a bar drawn at a text to set it apart — the frame of an action of a section (D-274), the frame of a destructive button (D-44), the bar of the answer to a request for a password-reset link (D-44), the frame of a field in the colour of its message — takes the colour of that text and is part of it, so the text's role keeps the meaning its decision gives it (D-39, D-40). A line or a frame that marks the one chosen is no frame at a text: it stands in `selected` at a value chosen in a setting and in `accent` at the place the player is at and at what stands open (D-40), save the bar of the picked row of the catalog of maps, which stands in `positive` (D-39, D-331).

- **Scope:** browser-view

### D-396 — In which browsers and from which window size does the game have to work?

The game works in the current releases of Chrome, Edge and Firefox on a computer and of Chrome on a phone with Android; Safari, on a computer or on a phone, is outside that set. A window whose page area — the area of the page inside the browser's window, not the resolution of the screen — is 1280 px wide or wider shows the computer layout, whose smallest window has a page area of 1280 × 720 px; a narrower window, of a phone or of a computer, shows the phone layout, made for a phone held upright with a page area 360 px wide.

In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch. Nothing in the phone layout scrolls to the side, in a frame either, save a bar of tabs wider than its frame (D-276), which scrolls inside its own frame while the page keeps the width of the window.

Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide, a value taken from Android's accessibility guidance, and a control drawn smaller holds it by the area that takes its touch. A link inside a running sentence keeps the size of its text; a link that stands by itself as a control holds the minimum.

A fault of the phone layout is fixed where a window of its width that is taller than it is wide shows it; a fault in a window narrower than 360 px, or one seen only in a window wider than it is tall, such as a phone turned sideways, is not fixed, and a fault of the computer layout in a window lower than 720 px is not fixed where no decision defines how the game looks there.

- **Scope:** browser-view, agent-workflow

### D-499 — What does the accent of the browser view mean?

In the browser view the role `accent`, amber, means that here the player acts or the game leads the player's eye, and it stands only in the uses this decision names. As text it stands on `page`, `panel` and `highlight`, as the text and the frame of an action within a section and as the counter under the name of a tab while it invites the player to act, such as „3 pkt do wydania”; as a fill it stands in the main button (D-274), whose text stands in the role `on-accent`, dark, in the bar of how full the chest is and in the track of a switch of a setting that is on.

As a line or a frame that is no text, `accent` stands under the chosen tab and under the current item of the menu bar, at the left of a section heading, around or at the left of the thing whose details stand open beside its list or over it, such as a tile of the chest or a row of a list, and around each block that lies over the screen beneath it on `panel`, a hint of the tutorial (D-482), the window of a rule or a rule group (D-288), the details of an item and a sheet that slides in from the bottom among them. Each such line and frame is no line or frame at a text in the sense of D-279 and takes no colour from the text beside it.

Inside the window of a rule or of a rule group the open condition, its choice and the chosen cell take `selected` (D-40).

- **Scope:** browser-view

### D-500 — What folds and unfolds a part of a screen of the browser view?

Every tree, rule group, section or list of the browser view that folds is folded and unfolded by one kind of the shared button (D-44), the collapser: a square button framed in `control-border`, at the start of the row it folds, with a thick chevron that points to the right while what it folds is folded and turns a quarter, downwards, while it stands open. The whole row of a collapser takes `highlight` under the pointer and folds or unfolds as the collapser does on a click or a touch, while the keyboard stops at the collapser alone, which says by `aria-expanded` whether what it folds stands open; in the header of a rule group only the collapser folds and unfolds the group, and a click elsewhere on the header opens the group (D-296). No fold of a tree, a rule group, a section or a list stands as a bare sign „▸” or „▾” or as the marker of a `details` element, while a pick or a select that opens its choices keeps its sign.

In the phone layout the collapser is larger than in the computer layout, and its touch target, the row it stands in included, keeps the size D-396 gives every control.

- **Scope:** browser-view

### D-501 — Which shared controls besides the button, the fields and the pick cell do the screens build on?

The screens build from the shared controls as well the switch of a setting, whose track fills with `accent` while it is on, such as „Opisy” (D-486).

- **Scope:** browser-view

### D-21 — How does time pass in a map run the player starts?

A map run the player starts passes at one game minute per real second times the pace the player picks of 1×, 2×, 4×, 8× and 16×, and the player can pause and resume it. Picking a pace while the map run is paused, the pause at a discovery included, changes the pace and leaves the map run paused until „Wznów”.

- **Scope:** simulation, browser-view

### D-22 — Where does the simulation's randomness come from?

Every random draw of the simulation comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw — attacks, gathering, the map's layout and wandering among them — and the map run draws its map's layout at its start, before the first game minute, in a fixed order. A restart of a map run keeps its seed, any other map run outside an earning loop takes a new seed, and each map run of an earning loop takes its seed from a draw of the map run before it. The first map run of an earning loop, with none before it, takes a new seed, as a send of a character does.

The draw of the numbers of a piece of an item kept piece by piece, at its making or winning (D-470), is a kind of draw of its own, with a generator of its own seeded by the seed of the map run, so that two map runs of one seed give the same pieces and a piece made or won moves no draw of another kind.

A judging of a program (D-439) runs on the twelve fixed seeds of a judging, the same on every map and at each judging, and takes no new seed, each of its twelve runs drawing from its own seed as a map run does.

- **Scope:** simulation

### D-24 — What is a game map made of?

A map is a grid of hexagonal tiles whose dimensions, entrance — fixed, or drawn by the map run —, cost of a move, attacking creatures with how often they attack, and resources stand in the map's data, each resource with its density, stock per tile and time to renew one piece, no time meaning a resource that does not renew. What is not on the map's list of resources cannot be gathered or revealed there. Which tile gets what is drawn by the map run from its seed, within the bounds the map sets.

The region a map belongs to stands in the map's data, and the catalog of the screen Mapy groups the maps by it (D-325).

- **Scope:** simulation

### D-55 — How many manual map runs go on at a time?

The game holds one manual map run at a time: while one character is in a manual map run, the game sends no other on a manual map run.

- **Scope:** simulation, browser-view

### D-71 — In what order does a game minute of a map run take effect?

Outside combat a game minute takes effect in this order: the character's body cools by the map's ambient temperature and warms by what burns on its tile and by Otulina wherever the character stands, a minute of Otulina with no „Druga skóra” passing in that step, satiety falls, the nature energy of a well-fed mage comes back, up to its cap, health changes for cold and hunger or recovers, and the streak follows D-136; health at zero ends the map run in death at that point, otherwise burning loses a minute, tiles renew, the ending action takes effect, completion is checked, and a continuing run tries an eligible attack before the ordinary program pick, with an attack replacing that pick and interrupting any action still running. An „Otul” that lands in a game minute warms from the next one, as a campfire lit in it does.

In each game minute of combat the body, the return of nature energy and Otulina stand still, the streak grows, burning loses a minute and tiles renew, then in the last combat minute all combat turns resolve and take the nature energy of the combat spells they carry out, the creature's blows counting against Otulina with „Druga skóra”, their result and cooldown are recorded, a creature defeated in those turns adds a beaten attack and death ends the run before completion is checked; completion is checked in the earlier combat minutes too and ends the encounter with its attack description and no turns or outcome, while a continuing run after the final combat minute picks its next ordinary action in that same minute.

Discoveries of a manual map run enter the Understanding where their cause occurs — body, ending action or attack — and the following effects and picks read that updated Understanding and program, a rule written by a discovery included, with discoveries collected once for the whole minute and the pause taken after that minute has finished.

- **Scope:** simulation

### D-129 — How long does the pace the player picks stay?

The pace the player picks stays until the player picks another, through a pause, the pause at a discovery included, „Restart”, „Zakończ” and the next send of a character, and a new game starts at 1×.

- **Scope:** simulation, browser-view

### D-130 — Where does the player pick the pace, and with which control?

The player picks the pace with five buttons „1×”, „2×”, „4×”, „8×” and „16×” beside „Pauza” in the header of the screen of a map run, and the button of the pace in force is a button selected in its group.

- **Scope:** browser-view

### D-131 — Which changes of the program a map run carries out reset its solving progress?

Of the edits of the copy a map run carries out, an edit after which the copy's rules or rule groups differ from those before it, the discard of the copy's unsaved changes included, sets the streak and the number of beaten attacks of the map run in progress to zero — adding, deleting or reordering a program rule, changing its condition or action, and changing a rule group — also while the map run is paused; an act of the program editor after which the copy is the same as before it, an edit or discard changing the trip plan alone, a save of the copy and an edit of a saved program leave the streak as it stands, together with the number of beaten attacks. Every switch of the character to another program sets the streak and the number of beaten attacks of the map run to zero, also where that program holds the same rules. A map run starts with zero beaten attacks, and a game minute with health lost to cold or hunger leaves their count as it stands.

- **Scope:** simulation, browser-view

### D-132 — What does the screen show, and what can the player do, after a completion?

After a completion the screen stays on the state of the game minute of the completion and time stands still for that map run, and „Teraz” reads the map's completion text, in Las „Las rozwiązany” and in Las — głębiej „Las — głębiej rozwiązany”, in the role `positive`, the clock in the header standing at that game minute, such as „Minuta 480”, and the end-of-run window (D-368) opens of itself over the screen, its header included and the menu bar not, under the same completion text as its title, in the role `positive`, and the light of the scene stands in full gold (D-315), under the window while it stands and in sight again when „✕” uncovers the screen. „Pauza” and the pace buttons are gone, and the player has „Restart” and „Zakończ” as after a character's death, and, after a completion of a map that opens another, „Otwarte: {mapa} →” in the window, the way to the map it opened (D-53, D-173).

- **Scope:** browser-view, simulation

### D-133 — Where does the player see a map run's streak and a map's solving condition?

During a map run the header shows a bar with numbers for the requirements present in the map's solving condition: „Passa {streak}/{required}” for a streak, „Pokonane napaści {count}/{required}” for beaten attacks and „{Przedmiot} w plecaku {count}/{required}” for pieces of an item in the backpack, such as „Kamień w plecaku {count}/{required}”, in that order when more than one is present. A requirement that is met shows its name, its numbers and the fill of its bar in the role `positive`, and the bar stands on the screen after the end of the map run too, on the state of its stopped game minute and with the streak as it stands then, such as „Passa 0/480” after a death of cold. The card of each open map shows the sentence of its solving condition from the map's data in its part „Żąda”, under the table, as „480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu”.

- **Scope:** browser-view, simulation

### D-134 — Where does the player see that a map is solved?

From the first completion of a map by any of the player's characters, the list and the card on the screen Mapy show that map as „rozwiązana”: the card by that word in the role `positive`, the row of the list by its state circle filled (D-331).

- **Scope:** browser-view, simulation

### D-135 — Does the game show the longest streak of a map run?

A manual map run keeps the longest streak it reached, and the end-of-run window (D-368) shows it against the map's condition, as „najdłuższa passa {longest}/{required}” with its bar in the form of the bar of the solving condition in the header (D-133).

- **Scope:** simulation, browser-view

### D-136 — How is a map solved, and what opens the next one?

The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, alone or together — and a map opens when the map its data names as its opener is solved. A streak counts the successive game minutes in which the character loses no health to cold or hunger: a game minute with such a loss sets it to zero, wounds taken in combat do not, and every change, in a map run that has not ended, of the program rules or rule groups the map run carries out, and every switch of the character to another program during that map run, sets it to zero, on every map, while a change of the trip plan alone leaves it.

- **Scope:** simulation

### D-149 — When does the game offer a map opened by another map?

A map whose opening map is still unsolved is absent from the screen Mapy, and from the opening map’s first completion it stands there with its card for every character. Before that the catalog shows no name and no row of the map: an empty place with no name stands for it in the view „Postęp”, and it counts in the counter of its region (D-325). The same availability determined from the game’s solved maps governs sending in the simulation, and a map that requires an unsolved opening map refuses a send.

- **Scope:** simulation · browser-view

### D-214 — By which moment's state is a manual map run judged for what it pays and returns?

A manual map run is judged by the state when it starts, both whether its character has completed its map, which decides whether it pays practice (D-489), and whether the map is solved, which decides whether its completion returns a use of the resurrection (D-190), and it stays so to its end, on the screen after its end and after a load. A map run restart after the completion by which its character first completed the map is a run of a map its character has completed: it takes its equipment from the chest and pays no practice.

- **Scope:** simulation

### D-215 — Where does the player read that a manual run of a map its character completed pays no practice?

On the screen of a manual run of a map its character has already completed, from game minute zero until „Restart” or „Zakończ”, below the body row and the backpack and above the line of the practice of the run (D-201), the line „Ta postać już rozwiązała tę mapę: to przejście nie płaci wprawy; zapas bierze ze skrzynki i wynosi do niej jak każde inne.” stands in `text-secondary`.

- **Scope:** browser-view

### D-388 — What numbers do the maps Las and Las — głębiej have?

Las is a grid of 4 × 4 tiles with its entrance fixed at column 1, row 1, an ambient temperature of 25 °C and 5 game minutes to enter a tile, and it is solved by a streak of 480 game minutes (D-136); Las — głębiej is a grid of 5 × 5 tiles with its entrance drawn by the map run (D-24), an ambient temperature of 7 °C, 5 game minutes to enter a tile and the resources of Las, a wolf that attacks as D-142 gives, and it opens when Las is solved and is solved by a streak of 540 game minutes together with two beaten attacks. The resources of both maps, each with its density, its stock per tile and the game minutes to renew one piece, are: sticks 0.7, 12 and 30; berries 0.5, 8 and 40; moss 0.4, 6 and 60; fiber 0.4, 6 and 60. These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect.

- **Scope:** simulation

### D-397 — Which map does a new game open on?

A new game opens the map Skraj lasu, and solving it opens Las.

- **Scope:** simulation

### D-398 — What numbers does the map Skraj lasu have?

Skraj lasu is a grid of 4 × 4 tiles with its entrance fixed at column 1, row 1, an ambient temperature of 25 °C and 5 game minutes to enter a tile, with no attacking creature and no cap on what is carried in or out, and it is solved by a streak of 480 game minutes (D-136). Its resources are sticks, with density 1, a stock of 12 per tile and one piece renewed in 30 game minutes, and berries, with density 1, a stock of 8 per tile and one piece renewed in 40 game minutes, and it has no moss and no fiber. These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect.

- **Scope:** simulation

### D-404 — What does the first pass of a new account on Skraj lasu have to reach?

With the program of 21 rules in 5 groups that its test names, from the entrance of a game of an account with nothing discovered, the map Skraj lasu is solved on at least 289 of the 300 seeds that the test names; the figure is the measurement the human accepted on 2026-11-14 and is to be revised when the balance is worked on.

- **Scope:** simulation

### D-438 — May the progression require the player's absence?

The progression never requires the player's absence: time away gives progress and additional things, and each next map can be solved with what the maps before it gave — practice, items, a better program — with no wait for an earning loop to gather more.

The maps before a map are those that stand before it in the order of the rows of the game maps' data, whether they open it or not. The character that the balance instrument builds for a map from what those maps gave also holds the passive branches, those that open no action, that its reference program names, bought from its practice as far as the practice goes. That character wears the gear the program names, put on from the stock brought out of those maps, with no piece added that the stock lacks.

In one measurement of the balance instrument in its mode `progression`, a map can be solved where its best reference program, played with the character built from what the maps before it gave, solves at least one of the seeds 1 to 500. A map's best reference program is the one that solves the largest share of the map runs measured among the reference programs written for that map or for a map that stands before it in the order of the rows of the game maps' data, the map a program is written for being the one the file of the reference programs names beside it, the first map in the order of the data that the program was written or needed for (D-427).

- **Scope:** simulation · balance-tools

### D-448 — How may a map differ from the map that opens it?

A map may differ from the map that opens it by its numbers alone, and it gives the next stage of the progression. Only a wall asks for something new that improves the result; a map may also bring a new rule into its solving condition, which every player meets — combat, or a number of pieces of an item in the backpack — and such a map is neither a wall nor a map that differs by its numbers alone.

A map is harder than the map that opens it: measured with one character on both maps — the one the balance instrument's mode `progression` builds for the map that opens it, from what the maps before that one gave — the best reference program solves a smaller share of its map runs than of those of the map that opens it. A wall never refuses to be entered or solved for the lack of the thing it asks for. The maps before that one are those that stand before it in the order of the rows of the game maps' data, whether they open it or not.

The best reference program of a map and that of the map that opens it are each the best of the programs written for that map or for a map before it, as D-438 gives, so a program written for the map counts on it and not on the map that opens it.

- **Scope:** simulation · balance-tools

### D-449 — Which numbers of a map are requirements of the game?

A number of a map is a requirement of the game only where a decision or an invariant of the foundation names it, for that map or for every map, the order of maps that the decision on how a map may differ from the map that opens it gives and the solving that D-438 gives included. Beyond those, the share of a map's runs that is solved, with the thing a wall asks for or without it, and what its earning loop takes from the chest and puts into it are no requirement of the game. A map already in the game keeps its numbers when a new map overturns the check of D-438 or D-448 for it: the new map is retuned or, where it stands in a line of rungs, that line is shortened.

- **Scope:** simulation · balance-tools

### D-464 — How does a rung stand in the game's data?

A rung stands in the game maps' data as a row of its own that names the map that opens it and gives only those numbers of the map's data in which the rung differs from that map — the grid, the entrance, the ambient temperature, the game minutes to enter a tile, the density, stock and renewal of a resource, the chance and cooldown of an attacker, the solving condition and the caps of what is carried in and out — and takes all the rest from that map; it changes no creature, whose data stay as they stand. A rung has the same resources in the same order, the same attackers and the same kinds of solving condition as the map that opens it, which its row matches by identifier and by kind and changes in their numbers alone, and a resource the rung is not to give takes the density 0, so that no map run places it. Its sentence of the solving condition (D-133), its one short sentence of what it demands (D-327) and its completion text (D-132) are written by hand in its row, the completion text naming the rung by the name the game composes (D-465), as „Las — głębiej II rozwiązany”.

The card of a map and the view „Co daje” of the catalog of the screen Mapy show every resource of the map's data, and the search of the catalog finds the map by each of them, a resource of density 0 included, which the card gives as „≈ 0 z {kafelki} kafelków” (D-327, D-325), so the change that brings the first rung whose row gives a resource the density 0 makes the view leave that resource out of the card, „Co daje” and the search.

- **Scope:** simulation · browser-view

### D-465 — What is a rung named?

The game composes the name of a rung in the code of the game maps' data (`src/browser/sim/data/maps.ts`), so that it stands in the maps' data as the name of every map does, and no row of the data writes it: the name of the first map of the rung's line of rungs that is no rung, a space and the Roman numeral of the rung's place in that line, the first rung taking II and each next one the numeral after that of the rung that opens it. A line of rungs is a map that is no rung together with the rung it opens and each rung that a rung of the line opens, so the rung that Las — głębiej opens is „Las — głębiej II”, the rung that one opens „Las — głębiej III” and the next „Las — głębiej IV”, never „Las — głębiej II II”.

- **Scope:** simulation

### D-466 — Where does a new map stand in the order of the game maps' data?

A new map stands in the order of the game maps' data right after the last map that the map opening it already opens and after the line of rungs (D-465) that grows from that last map, and, where the map opening it opens no map yet, right after the map opening it. The maps that one map opens stand in the order in which they were added, and the line of rungs that grows from a map stands after the maps that map opened before the line began and after their lines of rungs, so a line of rungs may stand apart from the map it grows from: the maps of Las stand as Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV, Las — wyręb, Las — wyręb II, Las — matecznik, Las — jar, Las — jar II, Las — jar III, Las — wataha II and Las — wataha III, the rungs of Las — głębiej standing after Las — wataha, which it opened before them, and those of Las — wataha after Las — jar, the last map that Las — wataha opens, and the maps behind it; and Zbocze, of the region „Zbocze”, which Las — głębiej opens, stands in the data after Pustkowie III and before Las — matecznik. The catalog of the screen Mapy, within the groups each of its views makes and after the place each view gives the solved maps among them (D-325, D-331, and for „Co daje” the rule of the screen Mapy in `guidelines/styleguide-browser-view.md`), and the end-of-run window show the maps in the order of the game maps' data, the buttons „Otwarte: {mapa} →” after a completion included.

- **Scope:** simulation · browser-view

### D-485 — How many rungs does a line of rungs have that grows from a wall or from a map with a new rule?

A line of rungs (D-465) that grows from a wall, or from a map that brings a new rule into its solving condition (D-448), has from one to three rungs.

- **Scope:** simulation

### D-51 — What team does a new game start with?

A new game starts with an empty team, and the player creates the first character in the headquarters before sending any character to a game map.

- **Scope:** simulation, browser-view

### D-52 — How is a character named?

A character has a name, which the player types when creating it; a name that is empty, also once the white space at its start and end is trimmed, creates no character, and two characters may bear the same name.

- **Scope:** simulation, browser-view

### D-54 — In what order do the characters of the team stand?

The characters of the team stand on its list in the order they were created.

- **Scope:** simulation, browser-view

### D-56 — How does the game state tell one character from another?

Each character carries a number the game gives it when the character is created, 1 for the first character of a game and one more than the number the game state gave last for each later one, so the numbers of two characters of one game differ. A map run names the team's character it carries by that number.

- **Scope:** simulation, browser-view

### D-57 — In what unit does a character's warmth stand?

A character's warmth is its body temperature in degrees Celsius, counted with tenths and written with a decimal comma, as „36,5 °C”.

- **Scope:** simulation, browser-view

### D-58 — What cools a character's body?

A character's body cools in each game minute outside combat by more, the further the game map's ambient temperature lies below the body's starting temperature, and the ambient temperature stands in the game map's data.

Worn clothing slows the cooling of the body: the insulation of each worn piece, a whole percent of the cooling it takes away, adds to that of the other worn pieces up to a cap in the body's data, and the body cools by that cooling times 100 less the sum, divided by 100.

While Otulina lasts, the body gains 0.1 °C in each game minute, wherever the character stands. „Otul” gives 60 minutes of Otulina, which ends with the map run, and with „Druga skóra” bought Otulina does not pass with time but breaks after 3 blows.

- **Scope:** simulation

### D-59 — How far do warming and eating raise a character's warmth and satiety?

Warming raises a character's body temperature up to its starting body temperature, and eating raises its satiety up to its starting satiety.

- **Scope:** simulation

### D-60 — When does a character lose and regain health?

Outside combat, a character loses health in each game minute in which it is chilled — its body temperature below the threshold of chill — and loses it again, apart, in each game minute in which it is starving — its satiety below the threshold of hunger; in a game minute in which it is neither, its health comes back by itself, up to full health. During the game minutes of combat the character's needs and health stand still until the combat actions change its health.

- **Scope:** simulation

### D-61 — When does a character die, and of what?

A character dies in the game minute in which its health reaches zero, also during the character's action in progress, and the map run then ends in death with its cause. For a death of cold or hunger, the cause is cold where the character's body is chilled in that game minute, and hunger otherwise. A character whose health reaches zero through combat dies with the cause combat in the game minute of the combat turns.

- **Scope:** simulation

### D-62 — What does the screen show, and what can the player do, after a character's death?

After a character's death the screen stays on the state of the game minute of death and time stands still for that map run, the end-of-run window D-368 gives opens of itself over the screen, its header included and the menu bar not, and the player has „Restart”, which starts the map run again with the same seed from game minute zero, and „Zakończ”, which returns to the screen D-53 gives, in the window and, with the window closed, in the header. After a character's death the pace buttons are gone together with „Pauza”.

- **Scope:** browser-view, simulation

### D-190 — What does a character's death take?

A character's death takes what it carried and pays nothing of its map run; when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged, except that the death of a character with no practice yet — none in any skill, no rank of branch bought and none gathered at its earning loop — takes nothing besides what it carried, leaves the generation number as it was, uses up no use of the resurrection, whether one is left or not, and does not stop its earning loop. The programs, the chest, the Understanding and the solved maps survive every death; the map run kept on the screen stays as it was, and a „Restart” after a death with no use of the resurrection left starts from the character as that death left it.

The gear of a character, which is no part of what it carried (D-183), is taken by a death when the resurrection has no use left to spend on it, and by no other: a death that uses up the last use takes none of it, and the death of a character with no practice yet, which uses up no use, takes it when no use is left, though it takes nothing else besides what it carried.

The account has one resurrection, shared by all its characters, held as numbers of the account, no item of any backpack, equipment or chest: a number of uses and the span of real time after which one used use returns, both set in the balance data, 3 uses and 4 hours to start. The death of a character with practice uses up one use while any is left, and a death of a character with practice with none left stops its earning loop.

The used uses return one at a time on one clock: a death that uses up a use of a full stock starts the clock, a death while the clock runs leaves it as it runs, a use returns after the span from the moment the clock started and each next one after the span from the return of the one before it, and the clock stops when the stock is full. The first completion of a map the account has not solved yet returns one use at once while the stock is not full, once for each map, the clock running on as it was, and a full stock stays full.

- **Scope:** simulation

### D-216 — Where does the player read what a death took and what a completion returned?

After a character's death, in the section of the end-of-run window (D-368) saying what it cost, until „Restart” or „Zakończ” and after a load too, a line stands: „Zużyte jedno użycie wskrzeszenia drużyny: wprawa z tego przejścia przepada, wcześniejsza i wykupione stopnie zostają. Po tej śmierci zostały użycia {u} z {c}; zużyte wracają po kolei, jedno {r} czasu realnego, a jedno od razu przy pierwszym rozwiązaniu mapy, której żadna postać drużyny jeszcze nie rozwiązała.” in `text-secondary` when the death used up a use of the resurrection, the count {c} and the span {r} coming from the balance data and the uses left {u} being that count less the uses spent that the settlement of the death holds, read when the window is drawn, „Wskrzeszenie drużyny nie miało żadnego użycia: postać straciła całą wprawę i wykupione stopnie. Teraz to pokolenie {n}.” in `danger` when no use was left, and „Postać nie miała jeszcze wprawy, więc śmierć nie zabrała drużynie żadnego użycia wskrzeszenia.” in `text-secondary` when the character had no practice yet, in place of the two lines above. The span {r} reads „co godzinę”, „co 2 godziny” or „co 5 godzin” where it is a whole number of hours, declined by the number as the other counters of the game are, and otherwise „co {g} godz. {m} min”, below one hour „co {m} min”, in the form of the time reading of D-217.

After the first completion of a map that returned a use of the resurrection, in the section saying what the end gave, below the line of D-185, until „Restart” or „Zakończ” and after a load too, the line „Wróciło jedno użycie wskrzeszenia drużyny: pierwsze rozwiązanie tej mapy.” stands in `text-secondary`; a completion that finds the stock of uses full shows none.

- **Scope:** browser-view

### D-217 — What does the game show of a character's resurrection?

The screen Postać, in the header card of a character (D-446), and Siedziba, once at the top of the tab „Drużyna” while the team holds a character, show the resurrection of the team as the plaque „♥ Wskrzeszenia {u} z {c}”, its text in `danger` at zero uses and in `text` otherwise, the count {c} coming from the balance data, and the card of a character on Siedziba holds none of it. A click or a touch on the plaque opens beside it, over the screen (D-40), its explanation „Gdy postać zginie, wskrzeszenie drużyny zachowuje jej wprawę i wykupione stopnie. Użycia odnawiają się z czasem.”, followed by „Następne za {g} godz. {m} min czasu realnego.” while the stock is not full, reading „Następne za {m} min czasu realnego.” below one hour, and at zero uses by „Śmierć zabierze wprawę i wykupione stopnie.” in `danger`. The minutes are rounded up to a whole minute before the split into hours and minutes.

After the text of the plaque stands the sign „ⓘ”, which says that the plaque can be clicked and which a reader of the screen skips, beside that text and no part of it. The explanation closes with a second click or touch on the plaque, with a click or a touch outside it and with Escape, and has no „✕”.

A character in the section „Kto idzie” of the card of a map shows, from its creation, „Wskrzeszenie drużyny: użycia {u} z {c}” in `text-secondary` while the stock of uses is full, „Wskrzeszenie drużyny: użycia {u} z {c}, następne za {g} godz. {m} min czasu realnego” in `text-secondary` while the stock is not full and a use is left, and „Wskrzeszenie drużyny: użycia 0 z {c}, następne za {g} godz. {m} min czasu realnego — śmierć zabierze wprawę i wykupione stopnie” in `danger` at zero uses, the count {c} coming from the balance data and the time reading „następne za {m} min czasu realnego” below one hour, its minutes rounded up as those of the explanation are.

- **Scope:** browser-view

### D-218 — How does the headquarters show a character's generation number?

The headquarters and the screen Postać show „pokolenie {n}” beside a character's name from generation number 2 up, in `text-secondary`.

- **Scope:** browser-view

### D-219 — Whose clock counts the renewal of a resurrection?

The browser's clock counts the renewal of a resurrection, so the renewal runs in real time at every pace of a map run and while the game is closed.

- **Scope:** simulation · browser-view

### D-220 — What generation number and resurrection does a new character have?

A new character has generation number 1 and brings no resurrection of its own; a new game has the account's resurrection with its full number of uses.

- **Scope:** simulation

### D-221 — When is a character's death settled?

A character's death is settled by a function of the simulation apart from the functions that pass game time, which leave the death unsettled and take no real moment. Whoever passes game time gives the result to that function at once, with a moment of the browser's clock, so the game state the browser view holds, draws and saves holds a settled death. A load refuses a saved game state that holds a death unsettled.

- **Scope:** simulation · browser-view

### D-387 — What numbers do the body, the gathering, the campfire and eating have?

These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect: the body starts at 37.0 °C, 100 satiety and 100 health, which are also its caps; in a game minute outside combat it cools, with no clothing worn (D-58), by 0.002 °C for each degree its map's ambient temperature lies below 37.0, loses 0.6 satiety, is chilled below 35.0 °C and starving below 30 satiety, loses 0.35 health for being chilled and another 0.35 for starving, and regains 0.05 health in a game minute in which it is neither, which is the number of a body with no bought rank of „Szybkie gojenie”, each rank adding 0.05 to it. A gathering lasts 10 game minutes and succeeds with the chance 0.7. Making a campfire lasts 20 game minutes and uses 6 sticks; lighting it lasts 5 game minutes, uses 2 sticks (besides the nature energy of D-63) and gives it 60 minutes of burning; feeding it with a stick lasts 5 game minutes, uses the stick and adds 20 minutes of burning; a burning campfire warms the character on its tile by 0.5 °C a game minute; lighting a stick lasts 5 game minutes and uses the stick, which burns 3 minutes and warms the character on its tile by 0.15 °C a game minute; eating a berry lasts 5 game minutes, uses the berry and gives 25 satiety.

„Zbierz — Patyk” with a hatchet in a pocket of the belt lasts shorter by the minutes of that hatchet (D-23), while its chance, the pieces it brings and the effects of „Wprawne oko” and „Pełna garść” stay as they are. A hatchet leaves „Obchód — Patyk” and the gathering of other resources as they are. Every hatchet shortens it by at least one game minute: the interval from which a maker of the first level (D-472) draws the minutes of a hatchet, around a preliminary centre of 4 minutes, reaches no lower than 1 minute, and a tuning of the numbers of the hatchet keeps it so.

- **Scope:** simulation

### D-64 — What does the backpack's cap count, and what sets its height?

The backpack's cap counts the pieces of all items together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn. Carrying capacity is 15 pieces, and the character skill trees have no branch that raises it.

- **Scope:** simulation, browser-view

### D-489 — Whose first completion of a map pays practice?

A map opens for the whole account at its first completion by any of the account's characters, and a manual map run pays its practice to its character at that character's first completion of that map, once for each character and each map. A manual map run of a map its character has already completed pays no practice, whichever character completed the map first.

The card of a map shows at each character whether its completion would still pay practice.

- **Scope:** simulation · browser-view

### D-487 — What does the description of a thing say, and from what does the game tell where an item comes from?

Each action, item, creature and condition of the game and the campfire hold in their own rows of the game's data a description, one short sentence of what the thing is and what it is for, which holds no number and no origin that another field of the data holds. Where an item comes from — gathered from the tiles of maps by „Zbierz”, made by „Wytwórz” from the pieces of its recipe, left as the loot of a beaten attack by a creature — and what the campfire is made of by „Wytwórz — ognisko”, the game computes from the game's data, never from the text of a description.

The line of where a thing comes from names the actions, items and creatures the data give whether or not the player has discovered them, and the Understanding does not change by it, as the card of a map does not change it (D-328).

- **Scope:** simulation · browser-view

### D-170 — Where does the player pick the program a character enters a map with, and which one stands there first?

The player picks the program a character enters a map with on the select list beside the label „Program:”, whose options are the names of the player's programs, at that character in the section „Kto idzie” of the card of a map. The list shows the first program still on the player's list of these: the program picked for that character before it is sent, which stays with the character until it is sent; the program that character used last, the program it was switched to during a map run included; the program with which any character last entered a map; the first program of the player's list.

- **Scope:** browser-view · simulation

### D-179 — How do items go into a map run and out of it?

The trip plan is a field of the program, both its lists are bound at the start of a map run — the list of what comes out as a frozen snapshot — and at a completion only what that list names goes to the chest. Reality cuts the trip plan down and never up: what the chest lacks does not go into the backpack, what the backpack lacks does not come back, and where items compete for one budget — the backpack, the map's cap, the free room in the chest — as many go in from the top of the list as fit. The backpack is the cap on both sides, a map may add a stricter cap of its own down to zero, and a trip plan over the map's cap does not keep the character from entering the map: it goes in cut, and the player is told so beforehand.

Of the pieces of a kind kept piece by piece that a list names, „Zabierz” takes from the chest the pieces that came first to it, and „Wynieś” brings to the chest the pieces that came first to the backpack, the newer pieces beyond the count of the list being lost (D-183, D-474).

- **Scope:** simulation · browser-view

### D-180 — Where does the player arrange the trip plan?

The screen Programy shows a section „Plan wyprawy” folded to a line of icons between the program's name and its rules, with the lists „Zabierz” and „Wynieś”. Each position holds an item select list, a number field, „↑”, „↓” and „Usuń”, and „Dodaj przedmiot” stands below each list. The card of a map shows what of the plan enters.

The collapser of the section (D-500) folds it and unfolds it.

- **Scope:** browser-view

### D-188 — Where does the player learn that a map cuts the trip plan?

On the card of a map, at a character, „Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej {n} sztuk.” in `warning` stands when its entry cap is below the smaller of the take list's requested total in that character's chosen program and the height of the character's backpack (D-64). The same line stands on the screen of a map run beside „Restart” for the current copy and map; when the backpack's height itself clips the plan and the map does not, this line is absent.

- **Scope:** browser-view

### D-243 — How does the player start an earning loop?

The player starts an earning loop with „Puść w pętlę”, which stands beside „Wejdź” at a character in the section „Kto idzie” of the card of a map where that character may run one (D-490), and takes the program of that character's list „Program:”, which its click first judges anew (D-439). For that list the start counts as a send: the program becomes the one the character used last and the one with which a character last entered a map, and the pick clears. At a character in an earning loop „Wejdź” and „Puść w pętlę” are inactive, and the player stops the earning loop first.

The judging of „Puść w pętlę” takes what the earning loop would take from the chest at that moment, and the earning loop starts at once where it solves all twelve seeds, or where it gives each seed the same line as the result of the button of a judging (D-329) that stands under the character. Otherwise the new result stands under the character in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop.

- **Scope:** browser-view · simulation

### D-244 — What does the player see of an earning loop?

A running earning loop shows on the card and the screen of its character, and at that character in the section „Kto idzie” of the card of a map, as one line in the role `text`, „Pętla: {mapa} · przejście {n} · minuta {m} · domknięte {k}”, with the button „Zatrzymaj”. The game opens no map of an earning loop's map run, so what the map-run view and the program editor show during a map run stands for a manual map run; the firing counts cover a manual map run, and the start of an earning loop leaves the counts a manual map run left as they were.

- **Scope:** browser-view · simulation

### D-245 — What does „Zatrzymaj” do?

„Zatrzymaj” is a destructive button that acts at once on the click: the items carried in the map run going on are lost, its loot stays out of the chest, the practice D-189 gives enters the character skills, and the character returns to its ordinary state. On the character's card and screen, until the next send or start of that character and after a load of the saved game state too, stands in the role `text-secondary` „Pętla zatrzymana · wprawa: {umiejętność} +{n}, …”, or „Pętla zatrzymana” where the earning loop gathered no practice.

- **Scope:** browser-view · simulation

### D-490 — On which maps may a character run an earning loop?

A character runs an earning loop only on a map it has completed itself.

„Puść w pętlę” stands in the section „Kto idzie” of the card of a map only at such a character.

- **Scope:** simulation · browser-view

### D-53 — Where does the player send a character from, and where do the buttons that end a map run lead?

The player sends a character to a game map from the card of the map on the screen Mapy, and „Zakończ” returns to the screen Postać of that character. „Otwarte: {mapa} →” of the end-of-run window (D-368), which stands after a completion of a map that opens another, leads to the screen Mapy with the card of the map it opened.

- **Scope:** browser-view

### D-325 — What does the screen Mapy show?

The screen Mapy holds on the left the catalog of the game's maps, and on the right a card of the picked map with what it asks, its terrain, what lies there, what lurks there and what it takes, and a section „Kto idzie” with the characters, their program, what enters from the trip plan, „Wejdź”, „Puść w pętlę” and the judging of their program (D-439), the card standing under the catalog in the phone layout (D-282, D-396).

The catalog groups the maps by their region, each region with a header and a counter of its solved maps over all its maps in the game's data, those not yet opened included, and offers a search that finds the open maps by a fragment of the name of the map or of a resource, and three views of one list, „Dokąd”, „Co daje” and „Postęp”, in the last of which a map not yet opened stands as an empty place with no name. A map whose data name a creature for the record shows the number of D-440 in its row. The view picked, the text typed and the regions unfolded in the catalog end with the screen, which opens on „Dokąd” with no text typed.

- **Scope:** browser-view

### D-326 — What does the game say before an earning loop that earns nothing?

Where the bring list of the program picked is empty, „Pętla nic nie zarobi do skrzynki” stands in `warning` beside „Puść w pętlę”, and the button still acts.

- **Scope:** browser-view

### D-327 — What does the card of a map hold?

The card of a map follows the card of the predecessor game, loop, with its numbers taken from the map's data, and a part the map lacks stands nowhere: the heading names the map in `text-strong` at the size and weight of the predecessor's card title, beside it the tag „rozwiązana” in `positive` once solved and „otwarta” in `text-secondary` before, and for a map another map opens „odsłania ją {mapa}” in `text-secondary`; under it one short sentence of what the map demands, written by hand in its data, and under that „Żąda” and „Teren” as tables of a label and a value in a left column and „Czyha”, „Leży tu” and „Odbiera” in a right one, one under the other in the phone layout (D-396). „Żąda” holds the streak in hours, or in minutes where it is not a whole number of hours, the attacks to beat with the icon of the attacking creature, and a row „{n} × {przedmiot} w plecaku” with the item's icon over „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”, and under them the sentence of the solving condition (D-133); „Teren” holds the grid, the entry, the step, with „— drożej niż zwykle” or „— taniej niż zwykle” beside a step other than the usual one, and the minutes without fire with the temperature of the surroundings (D-333); „Leży tu” holds each resource with its icon, name, approximate number of tiles that hold it, stock and renewal, or „nie odnawia się” in `warning`; „Czyha” holds the creature with its icon, health and blow, the chance of an attack in a minute, the quiet time and one total number, the mean gap between attacks counted with it; „Odbiera” the entry cap and the exit cap, each in `warning`.

„Odbiera” holds after the caps „gasi: {umiejętność}” in `warning` for each skill the map suppresses, named from the data.

Beside the name and the tag of its state the heading holds the small icon of each creature that attacks on the map, and a map without an attacker has none there. It departs from the card of the predecessor game, beyond its words and the roles of its parts, in five things only in both layouts and in one more in the phone layout: the line of an attack gives that one total number in place of the quiet time and the mean gap after it, „Teren” has no line of the minutes without fire where the map does not cool the body (D-333), „Żąda” stands as a table of a label and a value and closes with the sentence of the solving condition, „Czyha” of a map whose data name a creature for the record holds at that creature the number of D-440, and „Wejdź — wybierz postać” stands in the bar below and takes the player to „Kto idzie” in place of opening a character picker; and in the phone layout the tag of the state and „odsłania ją {mapa}” stay in the heading, beside the name or on the line under it, where the predecessor's card on a phone puts them in a bar above the card.

The heading holds no button. „Wejdź — wybierz postać” stands in a bar pinned at the bottom of the screen, in every layout and every window, only while no part of the section „Kto idzie” lies in the window; its click or tap brings the heading of „Kto idzie” into sight and gives it the focus, and the bar comes and goes without moving anything of the screen.

- **Scope:** browser-view · simulation

### D-329 — What stands at each character in the section „Kto idzie”, and in what order?

At each character in the section „Kto idzie” stand, from the top, the name as a link to the screen Postać, the line of the resurrection and, at a character in an earning loop, the line of the earning loop, „Program:” with its list and, beside it, the judging remembered for the program it shows (D-440), „Wejdzie: …” in `text-secondary` always, „Wejdzie: nic” included, the warning of a clipped plan, the line of the practice of the map, „Wejdź” and „Puść w pętlę”, the latter only at a character that has completed the map (D-490), with the warning of an empty list „Wynieś” beside „Puść w pętlę” (D-326) and the warning of seeds left unsolved above it (D-243), with the button of a judging beside them, and under them the result of a judging while it stands, the characters standing in the order of D-54. „Wejdź” opens the screen of the map run and „Puść w pętlę” leaves the player on the card. A team with no character has in the section the sentence „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.”

On the card of every open map, at each character, whether it has completed the map or not, the line of the practice of the map stands in `text-secondary` right above „Wejdź”, below „Wejdzie: …” and the warning of a clipped plan: „Za pierwsze rozwiązanie tej mapy dostanie wprawę.” at a character that has not completed the map, and „Tę mapę już rozwiązała: przejście nie da jej wprawy.” at one that has (D-489).

The button of a judging, „Oceń na 12 ziarnach”, judges the program of the character's list „Program:” on the map of the card (D-439) and reads „Oceniam…” while the judging counts. Its result unfolds under the character as „Ocena na 12 ziarnach: {n} z 12 rozwiązanych”, twelve lines „Ziarno {i}: …” and „Ocena nic nie kosztuje: nie bierze ze skrzynki, nic nie płaci, a śmierć w niej nie zabiera wprawy ani wskrzeszenia.”, and stands until the player picks another program on that list, judges again or leaves the card.

- **Scope:** browser-view

### D-330 — What is the first of the three clicks from Siedziba to the first map run?

The first of the three clicks from Siedziba to a first map run (D-280) is the main button „Wybierz mapę →” on the card of a character at the camp, or the item „Mapy” of the menu bar, and the row of the map and „Wejdź” follow it. „Wybierz mapę →” picks no map and no character.

- **Scope:** browser-view

### D-331 — What does the screen Mapy show before a map is picked, and how does a row of the list look?

Under `#/mapy`, before the player picks a map, „Wybierz mapę z listy.” stands on the right, under the list in the phone layout (D-282, D-396), in `text-secondary`. A row of the list is a link to `#/mapy/{map}` with the name of the map, the state circle of the map at its left, filled at a solved map and empty at an open one, and the short demand of the map, and the picked row stands filled with `highlight`, its text in `text-strong` and a bar in `positive` at its left, as the picked row of the predecessor game does. The picked row is not hidden by a fold: where the solved maps of its region stand folded, it stands above the row that folds them, which the player folds and unfolds at any time, a search typed included.

- **Scope:** browser-view

### D-332 — What does {map} name in `#/mapy/{map}`?

In `#/mapy/{map}`, {map} is the identifier of the map in the game's data as it stands, such as `#/mapy/forestDeep`, and the address is built from the map's data.

- **Scope:** browser-view

### D-333 — How are the numbers of the card of a map counted, and where?

The numbers of the card of a map that follow a rule of the game are computed by functions of the simulation, from the map's data and beside the rules they follow, and the view only writes them out. The minutes without fire are the game minutes that a body, from its starting temperature and with no warmth, goes through on that map before the game minute in which it is first chilled, and the item stands only where the map cools the body below the threshold of chill; the tiles that hold a resource are its density times the tiles of the grid, rounded to the nearest whole; the mean gap between attacks is the cooldown of the attack plus the reciprocal of its chance in a game minute, rounded to a whole minute (D-142). The usual step is the step most maps' data give, the first of the data's order on a tie.

- **Scope:** simulation · browser-view

### D-389 — What does the picture band at the top of Siedziba show, and how does it stand and move?

The picture band at the top of Siedziba stands across the content, about 96 px high, under the row of warnings below the menu bar and over the heading „Siedziba”, drawn at twice the pixels of its picture: a snow clearing in full light and with no tint, composed of the pictures of the pack Pixel Crawler from which the forest of the scene is composed, with a burning campfire in the middle, the chest and the characters at the camp, and in the phone layout it is cropped at the sides around the campfire where the window is narrower than the picture, and never scaled down. The characters that stand in it are those at the camp, a character being at the camp where it is neither in a manual map run, going, paused or ended and waiting for „Restart” or „Zakończ”, nor in an earning loop: the first of them in the order of creation that the band holds at the width of the window, the rest standing in the picture nowhere while the tab „Drużyna” lists them all, and a picture band with none at the camp shows the fire and the chest alone. The picture band moves as the scene does, the fire in the frames of its flame and each character in the frames of its idle sheet, at the scene's fixed beat with no loop of drawing, and stands still under the system's setting for reduced motion; its campfire burns always and is no campfire of the game state; and it is a picture, not a control, taking no click and no key, hidden from readers of the screen, with no text on it or over it.

- **Scope:** browser-view

### D-287 — What do Siedziba, the screen Postać and the screen Mapy allow, and say, while a manual map run waits or has ended?

While the game state holds a manual map run that waits in a pause, or that has ended and waits for „Restart” or „Zakończ”, Siedziba, the screen Postać and the screen Mapy keep active what the simulation allows, while „Wejdź” and, at that map run's character, „Puść w pętlę” stand inactive. Under the inactive buttons of each character in the section „Kto idzie” of the card of a map stands „Przejście na mapie {mapa} jest niezakończone. Wróć do niego i je zakończ, żeby wysłać postać.”, and at the section „Umiejętności” of the screen Postać of that map run's character alone „Przejście na mapie {mapa} jest niezakończone. Kupiony stopień działa, a cofnięty przestaje działać od następnego przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.” Wherever the sentence under the buttons of a character stands, „Wróć do niego i je zakończ, żeby wysłać postać.” in it is a link to the screen of that manual map run, `#/postac/{n}/przejscie` with {n} the number of the map run's character (D-281).

At the character of that map run the tiles of its gear cannot be selected, and under the heading „Wyposażenie” stands „Przejście na mapie {mapa} jest niezakończone. Wyposażenie zmienisz po jego zakończeniu.”, while the tiles of the gear of every other character stay selectable.

The name of a tab is the heading of the section that stands in it, and no section heading stands inside the tab, so the sentence that stands under the heading „Wyposażenie” stands at the top of the tab „Wyposażenie”, right under its name, and that of „Umiejętności” at the top of the tab „Umiejętności”.

- **Scope:** browser-view

### D-349 — What size is the scene on the screen of a map run?

The scene has two sizes, one and two times its picture of 336 × 152 px: 672 × 304 px in the computer layout, and in the phone layout the larger of the two that the place of the scene holds, a classic scrollbar counted in the width of the window, so 336 × 152 px at a page area 360 px wide; the game keeps no fractional scale of it. Where a few pixels of the width are missing for the whole picture, the sides of the scene are cropped slightly, and the crop hides nothing the player acts with, such as a creature or an item.

Whatever the scene draws is drawn for these two sizes, and its small elements, such as the icon on the plaque of a discovery and the badge over the mage's head, stay readable at either, drawn at a size of their own, independent of the scale of the scene, where shrunk with it they are not.

- **Scope:** browser-view

### D-439 — How does the game judge a program before an earning loop?

The game runs a program on twelve fixed seeds of a map, the same seeds each time, and shows the result seed by seed: solved, a death with its cause and game minute, or undecided where the program has neither solved the map nor died within a cap of game minutes set in the game's data, 4000 to start. Such a judging is no map run of the character: it takes nothing from the chest, pays nothing and settles no death.

A program can be judged on every map open to the player, a map not yet solved included, and for a character in an earning loop or in a manual map run, and the judging changes nothing of either. The character enters each of the twelve runs with the take list of the program cut by what lies in the chest, by the height of the character's backpack (D-64) and by the map's entry cap, all twelve starting with the same equipment, and nothing leaves the chest. A judging discovers nothing: it runs with what the player has discovered, writes nothing into the Understanding and adds no rule to the program.

Each of the twelve runs starts too with the gear the character has at the time of the judging, the gear the game keeps at the character outside a map run, the same for all twelve, and the judging takes nothing of it. Each of the twelve runs starts with the counts of blows the character holds (D-145) as they stand, the same for all twelve, and the judging changes none of them.

- **Scope:** simulation · browser-view

### D-440 — What does the game remember of a judging, and what stands beside the list „Program:”?

The game remembers the last judging of each character, program and map in the browser that made it, as D-441 gives: the twelve results of its seeds — solved, a death or undecided — and the equipment it took from what the chest held, while the cause and the game minute of a line stand only in the result shown after the judging (D-329). A judging, the one „Puść w pętlę” runs included (D-243), replaces the judging remembered for its character, program and map.

Beside the list „Program:” of a character in „Kto idzie” stands the judging remembered for that character, the program the list shows and the map of the card: the badge „szczelny: 12 z 12” in `positive` where it solved all twelve seeds, and „{n} z 12” in `text` otherwise. Where the chest holds less of an item than the judging took, the result stays with „oceniono z zapasem, którego dziś nie ma w skrzynce” beside it and the badge goes out, „12 z 12” standing in its place.

A change of the rules, the rule groups or the trip plan of a program erases the judgings remembered for it, and a death that takes a character's practice and bought ranks because no use of the resurrection is left (D-190) erases every judging remembered for that character, on every map. A judging so erased never stands again, since such a save raises the program's content revision (D-442) and such a death the character's generation number, and the judging of a deleted program stands beside no other program (D-165).

A change of a character's gear that the player makes on the screen Postać erases every judging remembered for that character, on every map; a change with which the character comes back from a map run, such as a refill of a slot or a „Załóż”, and the death of a character with no practice that takes its gear (D-190) erase none. A take-back of a rank that the player makes on that screen (D-492) erases them in the same way, and the purchase of a rank erases none.

On a map whose data name a creature for the record, the game remembers in the browser that made it the record of the most health of that creature that any judging took in one fight, a fight the character won giving the creature's whole health, a fight in which the character died counting as any other and a seed with no fight giving 0, and the largest of the twelve seeds of a judging counting. The record stays through a change of the program and the death of a character, a judging that took more raises it, it stands in the row of the map in the catalog and on its card from the first judging on that map and never before it, and after a change of the numbers of that creature the record made at its former numbers shows nothing (D-441).

- **Scope:** simulation · browser-view

### D-482 — How does the game teach a new player?

The game teaches with short hints standing at the place they speak of, their text in the game's data, and it leads the player along no path. A hint says what is on the screen and how the game works there — what warms, what the campfire uses up, which button does what — and not what the character is to do or what program rule to write. A change that makes a hint's sentence untrue, or no longer the whole truth about the game, corrects that sentence in the same change.

A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”. A hint that has been shown does not come back in that game on any device unless the player brings the hints back (D-280), the game state holding which hints were shown, once for the game and not for each character. A hint counts as shown only once it has stood on the screen at least once.

A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, and the hint on the campfire, whose band of discovery does not come a second time, once brought back also stands in the window of a program rule at an action of crafting, lighting or feeding the campfire.

A hint lies in a frame over the screen, at the element it speaks of, and moves nothing; it covers a part of what lies under it until its moment passes or the player closes it. While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its „✕” stays in reach, save where a window of a program rule or of a rule group covers that „✕” whole, which takes it out of reach; such a window over the frame leaves everything in the window in reach.

- **Scope:** browser-view · simulation

## Listed by heading alone

- D-03 — How is the browser view built?
- D-04 — What is the game built with?
- D-06 — How are the browser and server built together?
- D-07 — How is the work of the game split between the server and the browser?
- D-18 — Where does the game's content live?
- D-263 — Which tool bundles the browser's code?
- D-266 — Where does the output of the browser's compilation stand?
- D-28 — Which coding-guideline discipline does loop2 adopt?
- D-29 — Which rules check TypeScript and JavaScript?
- D-30 — Which Python rules block a change?
- D-31 — Which Bash rules block a change?
- D-32 — How is web code formatted?
- D-36 — Which file is the exemplar for browser modules?
- D-117 — Which file is the exemplar for a browser API client?
- D-213 — Which file is the exemplar for saved-game code?
- D-351 — How does loop2 keep the imports of its parts within the dependencies its part map allows?
- D-362 — How does loop2 point to places outside the repository that its readers cannot reach?
- D-425 — How large may a function and a file of the code be?
- D-433 — How is Python formatted?
- D-434 — How are the Bash scripts formatted?
- D-73 — Which testing discipline does loop2 adopt?
- D-74 — When are tests on generated inputs considered?
- D-75 — When are complete player journeys tested in a real browser?
- D-76 — When do fonts and the preview server gain refusal tests?
- D-77 — How are tests selected and limited as a whole?
- D-78 — How is one test case shaped?
- D-79 — How is the npm registry response contract checked?
- D-81 — At which levels do loop2 tests stand?
- D-82 — Which product documents supply test expectations?
- D-83 — Where are tests written and how do they enter the gate?
- D-84 — Which real mechanisms do new or changed tests exercise?
- D-85 — Which cases are the exemplars of the test levels?
- D-87 — When are whole-screen pixel comparisons used?
- D-88 — How are real browser events, focus and SVG checked?
- D-89 — Who revisits a deliberate testing exclusion?
- D-432 — Where does the knowledge of a test that fails at random with no cause found stand?
- D-94 — Where does loop2 use a mutation testing tool?
- D-264 — What does a test of a screen built with React run on?
- D-268 — What keeps a test on a document imitation from taking the machine's memory?
- D-417 — How does an agent operate the game as a player does?
- D-252 — How does loop2 write its failures to its logs, and what does it log?
- D-253 — Which processes of loop2 have a last-resort handler of their own?
- D-347 — How does an agent learn what went wrong in the game running in the browser?
- D-356 — How does the operator learn that the running game failed?
- D-101 — How long do independent browser sessions last?
- D-102 — How are account attempts limited?
- D-104 — Which request origin and body may change account state?
- D-108 — What public address do the game and account server share?
- D-109 — What identity authorizes an account request?
- D-138 — How is a player's login kept between requests?
- D-139 — What does the login of a blocked account tell the player?
- D-160 — What does an emailed link of a blocked account do?
- D-202 — Who can create and use a player account?
- D-410 — What is the role of an account, who gives it and where does the server read it?
- D-96 — What does a player see before and after signing in?
- D-97 — What does the player's logout do?
- D-98 — Which player passwords are accepted?
- D-100 — What do duplicate registration and failed login tell the player?
- D-259 — Which state does the login card open on, and what stands above its fields in each state?
- D-260 — What does the switch of the login card do to what the visitor typed?
- D-261 — Where does the page's one sentence stand on the login card?
- D-262 — What stands on the screen of the login card, and where do the waiting screens stand?
- D-278 — Where does the login card stand in the height of the window?
- D-381 — How does the page open, focus and close the login card, and what does the card do while a form waits?
- D-152 — How does a player sign in and reset a forgotten password?
- D-156 — How does an emailed link confirm a player's email address?
- D-157 — What does a signed-in player see of an unconfirmed address, and who may ask for another confirmation message?
- D-159 — Can an account's email address change?
- D-222 — What does a request for a password-reset link answer?
- D-224 — What form does a password-reset link take?
- D-225 — What does the form „Ustaw nowe hasło” hold, and how does it end?
- D-352 — What does a page whose game is open do when the fragment of an emailed link appears in its address?
- D-203 — What happens to unsaved progress when a session expires?
- D-204 — How does the browser exchange saved game states with the server?
- D-206 — What happens to a saved game state of another version?
- D-207 — When does the game save the game state on the server?
- D-208 — What does the player see of saving the game state?
- D-209 — Which browser's save of the game state does the server accept?
- D-210 — What does the server do with a save of the game state whose version differs from the one it holds?
- D-211 — What does the player see when a save of the game state finds no session?
- D-212 — How does a manual map run come back from a loaded saved game state?
- D-400 — What is the previous-save privilege and who gives it?
- D-401 — How does an account with the privilege pull the programs of its previous save?
- D-402 — How does an account with the privilege start the game from zero?
- D-70 — How does the browser view show a campfire?
- D-373 — How does the flame of the campfire show how long the fire has left?
- D-444 — How do the game's data tell an item from a resource?
- D-141 — When do combat turns take effect?
- D-143 — What does the first wolf attack reveal?
- D-147 — What record of an encounter does the player read?
- D-148 — Where is an attacking creature pictured today?
- D-151 — Whose health do combat conditions compare?
- D-480 — What does a beaten attack leave to the character, and where does it go?
- D-178 — What does the body row show of a mage's nature energy?
- D-191 — How does a character skill grow?
- D-192 — What describes a character?
- D-195 — When does a character skill tree become known?
- D-196 — Which branch actions does the program editor offer outside a map run?
- D-198 — What does the exploration branch Zwiad do?
- D-199 — What does the screen Postać show of character skills?
- D-200 — Where does the player buy a branch rank, and when does it act?
- D-201 — What does the map-run view show of its practice?
- D-492 — Can the player take back a bought rank of a branch?
- D-494 — Which branches of its tree may a character buy?
- D-118 — When does the player learn what the world holds?
- D-119 — Whose is the knowledge of the world, and what may a character use of it?
- D-122 — What does a map run do, and what does the player see, when something is discovered?
- D-124 — What does „+ reguła” do?
- D-125 — What do the body row, the backpack, the list of revealed tiles and the drawing of the game map show of what is not yet discovered?
- D-312 — How does the band of a discovery name the program rule the game wrote?
- D-23 — How does a character act by its program?
- D-26 — How does a program point at things of the world?
- D-90 — Where do the program rules of a program belong?
- D-91 — What program does a new game start with?
- D-92 — What counts as one firing of a program rule?
- D-93 — What does a program rule show the player?
- D-376 — What numbers does a condition on the body, the backpack, the campfire and the tile accept?
- D-380 — Which words name each refusal of an action?
- D-443 — How does an action name what it acts on?
- D-491 — How does a program rule join several conditions?
- D-164 — Who owns a program?
- D-165 — How does the game state tell one program from another?
- D-166 — Where does the player see the player's programs and pick the one to edit?
- D-167 — What can the player do with the list of programs?
- D-168 — What becomes of a map run whose copy's program the player deletes?
- D-169 — How is a program named?
- D-171 — How does the program panel show the copy and its unsaved changes?
- D-172 — How does the game announce a save of the copy over a program that changed?
- D-173 — What can the player do with the copy after a map run ends?
- D-174 — How does the player switch the character to another program during a map run?
- D-384 — Which program does the program panel show when the one it showed is gone?
- D-50 — Whose is the chest?
- D-181 — Which entries does a trip list accept?
- D-182 — What trip plan does a new program hold?
- D-184 — How does the headquarters show the chest's capacity?
- D-185 — Where does the player read what completion deposited?
- D-186 — What does the running map show of the frozen bring plan?
- D-307 — What does the line of an empty trip plan say?
- D-239 — How fast does the earning loop go?
- D-240 — When and how is the time away computed?
- D-242 — Which clock drives an earning loop?
- D-246 — What does the player read after being away?
- D-247 — When is time away computed, and how much?
- D-248 — What is the save time?
- D-250 — What does a pause or an end screen hold?
- D-409 — Where does an act of the player that depends on time catch up the time?
- D-288 — How does the player write a program rule?
- D-292 — How does the program editor number rule groups and program rules?
- D-293 — What time of an action does the program editor show?
- D-294 — Where does the program editor keep which rule groups are folded?
- D-295 — What does a folded rule group show, and where does a rule dropped on it land?
- D-296 — Where does the player change and delete a rule group?
- D-297 — Where does an arrow move a program rule at the edge of its rule group?
- D-298 — How does the player fold and unfold every rule group at once?
- D-300 — Does a condition show its current value in the program editor?
- D-301 — What does an empty rule group say?
- D-303 — Does deleting a program rule or a rule group ask first?
- D-304 — Where does the player add a rule group?
- D-305 — Does the program editor mark a program rule that does not fire?
- D-423 — Which item do the conditions „Zapas poniżej” and „Mam co najmniej” start with in the program editor?
- D-289 — What does the rule panel show greyed, and with which reason?
- D-290 — How does the pick of the rule panel group its cells?
- D-291 — Which icon stands for an action?
- D-299 — Does the pick of the rule panel hold a search or a row of recent picks?
- D-302 — What does the rule panel of the copy say of the streak?
- D-306 — How does the rule panel take the player through a rule?
- D-308 — What state does a program rule show during a map run?
- D-309 — What do the signs of a program rule show in the minutes of an attack?
- D-310 — How does a program rule that cannot start name its reason?
- D-350 — Where does the rule panel stand while the rule group of its rule is folded?
- D-363 — Where does the player read what an action costs?
- D-486 — How does the player read what an action, a condition and an item are before picking one in the window of a rule?
- D-328 — Does the card of a map show what the player has not discovered?
- D-502 — What stands on Siedziba, and in what order?
- D-503 — How does Siedziba show the items of the chest?
- D-19 — How does the player interact with the drawing of the game map?
- D-283 — What happens to a manual map run when the player leaves its screen?
- D-284 — Does a return to the screen of a manual map run resume it?
- D-311 — How is the screen of a map run laid out?
- D-324 — What does the map run do, and what stands on the screen, while the question of „Zakończ” stands?
- D-334 — What does „Teraz” say on the screen of a map run?
- D-335 — What does „Potem” say on the screen of a map run?
- D-336 — What does a click on „Teraz” or „Potem” do?
- D-337 — What does the body row show of each value of the body, and of how long each need lasts?
- D-346 — How long does the pick of „Kronika” or „Teren” hold on the screen of a map run?
- D-368 — What does the end-of-run window say, and how does it open and close?
- D-370 — How does the end-of-run window cover the screen of a map run, and where does the keyboard go?
- D-371 — Who remembers whether the end-of-run window is open, and where does „Koniec przejścia” stand?
- D-385 — How does the list of revealed tiles show an item that burns on a tile?
- D-450 — What do the cells of the body row show on a click and at a creature's blow?
- D-338 — What does the chronicle of a map run hold?
- D-339 — Where does the chronicle of a map run live, and what of it stands after a load?
- D-340 — Which actions of the character give an entry of the chronicle, and how does it read?
- D-341 — When does a loss of the streak give an entry of the chronicle, and how does it read?
- D-342 — Which changes of the program give an entry of the chronicle, and how does it read?
- D-343 — How does the chronicle stand in the area with the tabs, and how does the player filter it?
- D-344 — What does the kind „Świat” of the chronicle hold, and how do its entries read?
- D-345 — What does the entry of a discovery say in the chronicle?
- D-348 — From what does the chronicle learn what happened in a game minute and what the player changed in the copy?
- D-382 — How does the list of the chronicle draw a chronicle that grows through a long map run?
- D-383 — How long does the pick of a filter of the chronicle hold on the screen of a map run?
- D-314 — What does the background of the scene show?
- D-315 — Where does the tint of the scene's light stand?
- D-316 — What does the scene show, and from what does it draw?
- D-317 — How long do the scene's effects last?
- D-318 — Where does the mage go for each action?
- D-319 — How does the mage walk to its place?
- D-320 — What stands over the mage's head?
- D-321 — Does a click on the scene do anything?
- D-322 — What does the scene show while time stands still?
- D-364 — How does the mage show a gathering?
- D-365 — What flies when something is gathered?
- D-366 — Where does the dust of a miss stand?
- D-367 — Which readings of the game show an effect of the end of a gathering?
- D-372 — What does the frost on the edges of the scene's frame show?
- D-415 — Who judges the colour of an effect against the prop it stands at, and whether another element of the scene covers it?
- D-441 — Where does the game keep the last judging of each character, program and map?
- D-451 — Where does an action take the piece it uses from?
- D-453 — When may the player change a character's gear?
- D-454 — Does the screen Postać show a slot of the gear that nothing fits?
- D-455 — Is the gear a backpack?
- D-459 — What does the condition „Puste — {miejsce}” ask?
- D-461 — How does the player change the gear on the screen Postać?
- D-462 — What do the tiles of a character in an earning loop show?
- D-463 — How does the game state count the player's acts that erase a character's judgings?
- D-467 — Where does the player read the wear of the weapon in the main hand and of a hatchet in a pocket?
- D-481 — How do clothing and a shield wear?
- D-469 — Which items are single pieces with numbers of their own?
- D-474 — In what order do the chest and the backpack keep pieces, and which piece does the game take where it picks?
- D-475 — How do the chest of Siedziba, the end-of-run window and the lists of the trip plan show pieces?
