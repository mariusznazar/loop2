# decision_index.py: index of the decisions of the log

Log: foundations/decisions.md
Listed in full: 112. Listed by heading alone: 313.

## Listed in full

### D-04 — What is the game built with?

The game is written in TypeScript and runs in the browser. Its simulation is a set of pure functions, of which those that pass game time take a game state and a span of game minutes and return the next game state together with the events it produced, and real time enters the simulation only as an argument.

The browser view draws the game only from the game state, the game's content data, the moment of the browser's clock, which it reads and passes to the simulation, the address of the page for the screen it shows (D-281), the system's setting for reduced motion for the scene (D-317), the saver's sentence for the row of saving (D-208, D-407), and, for the scene and the chronicle, its previous reading of the game state and the events the simulation returned, for the chronicle also the player's acts on the copy with the copy before each act and after it (D-348), and for the scene the place the browser gives for the mage while it walks, and, for the mark beside the list „Program” and the number of a creature's record, the judgings and the record the browser remembers in its lasting storage for the signed-in account and the game (D-441), and from the memories of the page, none of them in the game state or the save: the folding of rule groups (D-294), the chronicle with the tab and the filter the player picks over it (D-339, D-346, D-383), the question „Zapisać, odrzucić, wrócić?” (D-324), whether the end-of-run window is open (D-371), the pull of the previous save and the reset control of Programy, which draw their buttons from the previous-save privilege the page keeps from the account's answer (D-400, D-401, D-402) and, for what one screen alone shows, the state of that screen's own component (D-407); it changes the game state only through functions of the simulation, to which it passes the player's choices, the passing of real time and a saved game state the browser downloaded from the server or the unsaved game state it kept in the page's memory after a save found no session (D-211).

For the blow marker of the health cell of the body row (D-450) the browser view also draws from the events the simulation returned, as it does for the scene, and which explanation of the body row stands open is the state of the own component of the screen of a map run (D-407). For the hints of the tutorial (D-482) the browser view also draws from a memory of the page, in neither the game state nor the save, of which hints have stood on the screen without yet counting as shown and of which moments of hints, once begun, still last, and it passes a hint that comes to count as shown to a function of the simulation.

The game state stores the moment of the browser's clock at which the page made the game, which the page passes to the function that makes a new game, every save and load keeps, and which tells one game of an account from another (D-441).

- **Scope:** browser-view, build-tools, simulation

### D-203 — What happens to unsaved progress when a session expires?

If a player's session expires while the game runs, the browser keeps the unsaved game state. After the player signs in again to the same account, the game retries saving that state.

- **Scope:** browser-view

### D-204 — How does the browser exchange saved game states with the server?

The browser loads and sends whole saved game states through HTTPS request-response endpoints, using JSON and the browser's `fetch()` API. It loads its account's saved game state with `GET /api/saved-game`, whose success answers either that saved game state with the version of its shape and its revision or that the account has none, and replaces it with `PUT /api/saved-game`, whose body holds the version of the shape, the revision the browser last saw and the game.

- **Scope:** browser-view, account-server

### D-205 — Where are player accounts and saved game states stored?

The account and save server stores player accounts and each player's complete saved game state in a SQLite database file on persistent local storage outside the replaceable application container layer.

- **Scope:** account-server, deployment

### D-206 — What happens to a saved game state of another version?

A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one. The game discards a saved game state of any other version, loading none of it as a game, and starts the player anew; the server keeps the document that a save of a higher version replaces as the previous save (D-399), and an account with the previous-save privilege (D-400) can append its programs one by one (D-401). A saved game state whose character names an archetype missing from the data is also discarded whole.

The judgings the browser remembers (D-441) are no part of the saved game state: a discarded saved game state takes none of them along, and the game started anew shows none of those remembered for the game discarded.

- **Scope:** simulation, browser-view

### D-207 — When does the game save the game state on the server?

The game saves the game state on the server by itself right after each change of it the player makes — among them an edit of a program or of the copy, an act on the list of programs, creating a character, sending one, „Puść w pętlę”, „Zatrzymaj”, „Odbierz”, buying a branch rank, „Restart”, „Zakończ”, „Zamknij” of the report, a pause and a pace — right after a manual map run ends in a completion or in the character's death, right after a reading of the clock or a catch-up whose result ended map runs of earning loops, with one save for that result, every 30 real seconds while a manual map run passes, and once more when the page becomes hidden, closing included, with no guarantee that this last save arrives. The 30-second rhythm and the hidden page send the game state only where it changed since the save last sent, or where the save last sent failed, the save time of a document being no change of it; the browser has at most one save request in flight, each sent with `keepalive`, and a moment of saving during one is sent after its answer, unless that request is the save before a logout that goes on (D-97). A save whose body is larger than 64 KiB is not sent and counts as refused as too large (D-208).

The game also saves the game state right after a hint of the tutorial (D-482) comes to count as shown.

- **Scope:** browser-view

### D-208 — What does the player see of saving the game state?

A save of the game state that succeeds shows nothing. When one fails, the header line under the menu bar shows „Nie udało się zapisać postępu. Gra spróbuje ponownie.” in `warning`, or, once the save before a logout has failed, the sentence D-97 gives for that failure, and the game retries the save after 5, 10 and 20 real seconds and then every 30 real seconds, each time with the game state of that moment and at once at a moment of saving of D-207, until a save succeeds and the sentence goes. When the server refuses a save as larger than its limit of D-104, the game does not retry that save but tries again at its next moment of saving, and the same line reads „Nie udało się zapisać postępu: stan gry jest za duży. Zatrzymaj pętle albo usuń niepotrzebne programy.” in `warning` until a save succeeds; the game sets no limit on the number of earning loops, and the limits of a save stay as D-104 and D-207 give them.

A save whose code throws before its request leaves, and a save whose client's promise is rejected, count as a failed save for the line, the sentence and the retries above, and the error itself goes on to D-323.

- **Scope:** browser-view

### D-209 — Which browser's save of the game state does the server accept?

The server gives each save of the game state it accepts a revision one higher than the one before, starting at 1, and accepts a save only when it names as its basis the revision of the saved game state the server holds, or 0 where the account has none, refusing every other. The browser whose save it refuses so drops its unsaved game state, loads the server's saved game state — a manual map run that went on coming back paused (D-212) — shows „Gra została zapisana w innej przeglądarce. Wczytano ten zapis.” in `warning` on the header line of D-208 until its first successful save, and plays on from the loaded state, saving as D-207 gives.

- **Scope:** browser-view, account-server

### D-210 — What does the server do with a save of the game state whose version differs from the one it holds?

The server refuses a save of the game state whose version of the shape is lower than the version of the saved game state it holds, comparing that number before the basis of D-209 and reading nothing of the game. The tab whose save it refuses so shows „Gra została zaktualizowana. Odśwież stronę.” in `warning` on the header line of D-208 and saves nothing more, while the game stays on its screen. A save it accepts whose version is higher than that of the saved game state it holds moves that saved game state to the previous save (D-399) in the transaction that writes the save, the server comparing the two numbers and reading nothing of the game.

- **Scope:** browser-view, account-server

### D-211 — What does the player see when a save of the game state finds no session?

When the server answers a save of the game state that there is no session, whatever ended it — an expiry, a block of the account (D-137) or a password reset (D-138) — the game leaves the screen and its time stops, the account forms return with „Sesja wygasła. Zaloguj się ponownie, aby zapisać postęp.” in `warning` above them, and the unsaved game state stays in the page's memory only, never in the browser's lasting storage, so a reload or a closing of the page before signing in loses it. After a sign-in to the same account the game sends that state and goes on from it, a manual map run in it coming back as D-96 and D-212 give; after a sign-in to another account the state is dropped and the game loads that account's saved game state.

- **Scope:** browser-view

### D-212 — How does a manual map run come back from a loaded saved game state?

A manual map run of a loaded saved game state that goes on comes back at the game minute of the save, paused, with the pace of the save, and the player resumes it with „Wznów”; one that ended in a completion or in the character's death comes back with its screen after its end, with „Restart”, „Zakończ” and the copy open to editing as D-62, D-132 and D-173 give, and with the end-of-run window (D-368) open again, holding all it held but „Ostatnie minuty”, which stand only where the chronicle holds the entries (D-339), and the screen the page opens on is the one D-96 gives. No time that passed between the save and the load advances it, the computing of time away included.

- **Scope:** simulation, browser-view

### D-386 — Which game states does the load of a saved game state admit?

The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards. A moment of real time that the game state stores, the save time and the moment the next spent use of the account's resurrection returns, is a safe integer of milliseconds of any sign, which the load takes without comparing it with any clock; the function that stamps a save time, the function that settles a death and the function that settles the first completion of a map refuse a moment that is no safe integer with a RangeError, and the last two read no moment where there is nothing to settle.

The moment the game was made (D-04) is a moment the game state stores too, which the load takes as a safe integer of milliseconds of any sign without comparing it with any clock, and the load takes the content revision of each program (D-442) as any safe integer from 0, comparing it with nothing, and the function that makes a new game refuses a moment that is no safe integer with a RangeError.

A saved game state holds the uses of the account's resurrection as the count spent and not yet returned at the moment of the save, with the moment the next one returns, and the settlement of a death that spent a use holds the uses spent after that death. Lowering the number of uses in the balance data makes the load refuse a saved game state only where more uses are spent than the new number, in the team or in the settlement of a death, so a saved game state with an end-of-run window open after a death stays loadable.

- **Scope:** simulation

### D-399 — Which saved game state does the server keep beside the current one?

The server keeps for every account, with the previous-save privilege (D-400) or without it, at most one previous save: the saved game state that an accepted save of a higher version (D-210) or a reset (D-402) replaced, a later move replacing the previous save an earlier one left. The previous save is a saved game state of the same form as the current one, with the version, the revision and the game as the server stored them, held to the limit of D-104 and removed only with its account, and the server computes nothing of it (D-07). No other act writes it — not a save of the same version as the stored one, a first save, a refused save, the blocking or unblocking of the account, the granting or revoking of the privilege or a load — and the load of the game never reads it, so the game loads the saved game state of D-204 alone.

- **Scope:** account-server, simulation

### D-400 — What is the previous-save privilege and who gives it?

The previous-save privilege is a flag on the player account, off when the account is created, which the operator grants and revokes, naming the account by its email address normalized as at login, with the command `account-previous-save` run in the `loop2` container as D-137 gives for the block — the command reports that the privilege was granted or revoked, that the account already was in the state asked for, or that no account has that address, and changes nothing when it refuses — and only a human runs it on the server. One flag covers pulling the programs of the previous save (D-401) and the reset (D-402), and the server reads it in the request: `GET /api/previous-saved-game` and `POST /api/saved-game-reset` answer JSON 403 with the code `previous-save-forbidden` to a signed-in account without it, whatever its previous save holds. The answers that carry the account — `GET /api/account`, the login and the registration — hold the flag as the boolean `previousSaveAllowed` and nothing of the previous save, so the page shows no control for the privilege and sends no request for the previous save or the reset where the flag is false.

An account with the owner role (D-410) also grants and revokes the privilege of any account, an account with the owner role included, from the owner panel, by `POST /api/owner/grant-previous-save` and `POST /api/owner/revoke-previous-save` with the account's email address in the body, which the server answers only to a valid session of such an account, with the answers `granted`, `already-granted`, `revoked` or `not-granted` and JSON 404 with the code `unknown-account` where no account has that address, and which change nothing when they refuse; a grant or a revoke through the panel, like through the command, ends no session and stops no link, and the command stays beside the panel. The address in the body of those routes is normalized as at login, and an address written as no address is the address of no account.

- **Scope:** account-server, browser-view, deployment, agent-workflow

### D-401 — How does an account with the privilege pull the programs of its previous save?

An account with the previous-save privilege has on the screen Programy, at any time that screen is shown while its previous save exists, the button „Wciągnij programy z poprzedniego zapisu”, which fetches the previous save again and appends its programs to the end of the player's list; an account without the privilege, or with no previous save, has no such button. The programs are read by a reader of their own, `src/browser/sim/previous-programs.ts`, apart from the load of D-206 and D-213, which reads from the document only its version, from 1 up to the game's current one, the list of programs of its game and the items of that list, takes an item only when its keys are exactly `id`, `name`, `program` and the content revision (D-442) in a document of version 9 or above, or exactly `id`, `name` and `program` in one of an earlier version, and its name is not empty after trimming, accepts the program of an item only through the check the program editor uses, skips every other item and goes on, and throws for no value a document can hold. Each program appended takes the next program number (D-165) and its trimmed name, or, where that name is taken, the name, a space and „(n)” as D-169 gives, nothing else of the game state changes and the game saves at once (D-207); one sentence beside the button then tells how many programs were appended and names every program skipped, or that the previous save holds no program this version of the game can read, that there is no previous save, or that it could not be fetched.

Each program appended starts at the content revision 0, and the content revision an item holds, like its `id`, is neither read nor checked.

Before that check, the reader translates in a program each kind of action that a change of the game rewrote into the action that took its place, with the same item as its target — „Uderz — patyk” into „Uderz — Patyk”, „Zjedz — jagoda” into „Zjedz — Jagoda”, „Zasil — ognisko” into „Zasil — Patyk” and „Zapal — patyk” into „Zapal — Patyk” — and changes nothing else of the program, which is still accepted only through the check the program editor uses.

- **Scope:** simulation, browser-view

### D-402 — How does an account with the privilege start the game from zero?

An account with the previous-save privilege has in the game the control „Zacznij od zera”, which opens a confirmation saying that the present game goes to the place of the previous save, that a previous save already there is replaced and its programs can no longer be pulled, and that the game starts from zero; the click that opens the confirmation changes nothing, and an account without the privilege has no such control. After the confirmation the page sends no save of its own and sends `POST /api/saved-game-reset`, holding while it waits the outcomes of the old game's saver, which it acts on only if the reset fails, with the control disabled and „Wyloguj” not pressable, and the server, in one transaction that reads the account's blocked state, its privilege and its saved game state, moves the saved game state to the previous save (D-399) and leaves the account with none, answering 204 also where there was nothing to move. On 204 the page replaces the game with a new one built as for an account with no saved game state, revision 0 and no save sent at once, with one sentence above it that the game starts anew and the previous game waits as the previous save; D-209 is unchanged, so a save of the old game that reaches the server later, based on a revision other than 0, is refused.

Where an error that no code of the game handled came first (D-323), a reset that succeeds closes the game that stood, with its saving, and builds none, so the page shows the waiting screen with the sentence of the failure alone. An outcome of the saver of the game a reset built is not held for the logout of the old game, which may still wait for its answer.

- **Scope:** account-server, browser-view

### D-403 — What does the load do with a saved game state whose Understanding lacks „Eksploruj”?

The load refuses a saved game state whose Understanding does not hold the condition „Zawsze” and the action „Eksploruj”, as a saved game state of a shape the game does not admit: the game discards it whole and starts the player anew, above which stands „Zapis był uszkodzony i nie dał się wczytać. Zaczynasz od nowa.” (D-96), and the version number of the shape stays as it is.

- **Scope:** simulation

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

The menu bar holds at its left the game's name, which stands alone on the waiting screens (D-262), and over the game the items Siedziba, Mapy, Programy and Wiedza, with no icons, and the menu „Konto” with the address and „Wyloguj”, and outside the screen of a manual map run that goes on, or that has ended and waits for „Restart” or „Zakończ”, it also holds „Wróć do przejścia · {mapa} · minuta {m}”, which leads to the screen of that map run, its minute being the map run's game minute as the clock in the header of that screen writes it. The card of a character on Siedziba is, whole, a link named by the character's name to the screen Postać of that character, on which the menu bar marks Siedziba, on the screen Mapy under each of its addresses the menu bar marks Mapy, and on the screen of a map run the menu bar marks no item; „Zatrzymaj” and „Odbierz” on that card are buttons of their own and open no screen. A player reaches a first map run from Siedziba in at most three clicks: „Wybierz mapę →” on the card of a character at the camp or the item „Mapy” of the menu bar, the circle of the map on the screen Mapy, and „Wejdź jako {imię} →” in the card „Wyślij na wyprawę” of the page of that map.

The character's name at the start of the header of the screen of a map run is the link „← {imię postaci}” to the screen Postać of that map run's character, and the link „← Siedziba” at the top of the screen Postać leads to Siedziba, both in the computer layout and in the phone layout, where each, a link that stands by itself as a control, holds the touch target of D-396.

„Wybierz mapę →”, the main button (D-274) of the header card of a character at the camp on the screen Postać and of its card on Siedziba (D-447), is a link to `#/mapy` that picks no map and no character. The page of the map the player opens picks the first character that can be picked (D-329), whichever card the player came from. „Podejrzyj wyprawę” on the card on Siedziba of the character of a manual map run (D-447) leads to the screen of that map run, and it and „Wybierz mapę →” on that card are controls of their own beside the link of the card, as „Zatrzymaj” and „Odbierz” are.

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

It holds also the common layout of the screens — the place of the screens (`.app-main`, `.screen`, `.screen-area`) and the columns of Programy and Wiedza with their `@media` — and each rule that the elements of several screens need, that cannot be divided without changing its text and that belongs to no part with a stylesheet of its own, as the rules of the credits that name the login card and Siedziba belong to `credits.css`: a rule whose selector list names classes of more than one screen, or the rule of a sentence that several screens draw, which today are, besides those columns, the sentence `trip-warning` and the animation of the frames of the sprites of the scene and of the picture band. Each screen and every other part that several screens use has a stylesheet of its own, a `.css` file directly in `src/browser/`, which a `<link>` of its own in `src/browser/index.html` gives to the player and which the build copies as it copies the other files of that kind, with no change of the build; the kitchen-sink page links the file of design tokens, `src/browser/styles.css` and its own stylesheet alone.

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

`positive` also stands as the frame of a character's card on Siedziba and as the dot „●” before the line of what it does, wherever that line stands, while it is not at the camp, the dot in `text-secondary` at the camp; that frame is no frame at a text (D-279) and takes no colour from the text beside it.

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

`warning` stands in no progress bar.

`positive` also stands as a fill of the bar of the button of a cell of the body row (D-44), on a track in `highlight`, with a contrast ratio of at least 3:1 against it at full opacity, and `warning` stands in no such bar: its orange fill takes the role `satiety-fill`, which means how much satiety the character has, on the same track and with the same ratio.

- **Scope:** browser-view

### D-40 — What do the neutral roles of the browser view mean?

The background `page` means that here is the game, `panel` a block set apart, `highlight` that this row or track is marked, this control under the pointer or, always, this thing set apart on its card, framed in `divider` or none where it takes no click, `rule-winning` that this program rule wins now, and `rule-running` that this rule's action runs now; `divider` means that one section ends and the next begins, `control-border` that something can be clicked or typed into, `selected` the value chosen in a setting, such as a button of the switch of the pace or a cell of a picker, while the player's tab and what stands open take `accent`, and `condition-unmet` that this program rule's or rule group's condition does not hold. Of the text roles, `text-strong` means a name, heading or value looked at first, `text` content to read, `text-secondary` a description, explanation or note, `text-label` the name of a field, a date, or a word joining conditions, or a condition to an action, „i”, „lub” or „→”, and `text-disabled` that this cannot be used now. Each of the five stands as text on the backgrounds `page`, `panel`, `highlight`, `rule-winning` and `rule-running`.

The bar of the button of a cell of the body row (D-44) has its track in `highlight`, and its fill in `text-strong` stands white, though it is no text. The button of a cell of the body row (D-44) takes no background `highlight` under the pointer, since the track of its bar stands in that colour, and its name stands in `text-strong` under the pointer and while its explanation stands open.

The switch of a setting takes roles beside their meanings. While off: frame `control-border`, track `text-disabled`, knob and label `text-secondary`; while on: frame `selected`, track `accent`, knob `on-accent`, label `text-strong`. While unusable, its label is `text-disabled` and its track and knob as while off.

The button in force of a switch of joined buttons is filled with `selected`, and its text on that fill stands in `on-accent`, a use of that role beside its meaning, as the knob of a switch of a setting that is on.

A bracket of a condition in the editing of a rule or a rule group (D-288), a bracket in a bracket included, takes two roles of its own. Its background, lighter than the background `highlight` of the frame of the whole condition, means that this list is a bracket set into the condition.

The frame of a bracket means, within a bracket, what `control-border` means elsewhere, that something can be clicked or typed into: what would stand in `control-border` outside a bracket stands in it inside one, and the dashed edge of the bracket stands in it too. A control in a bracket takes `highlight` under the pointer, as every control does, and so stands darker there than the bracket around it.

A block over the screen, a hint (D-482) among them, stands on `panel`, framed in `accent` at 3:1 or more against what it touches (D-42), and may cast a shadow.

- **Scope:** browser-view

### D-41 — What do the roles of the terrain grid and of keyboard focus mean?

In the browser view `character` means that here is the character and here it is going, the target of its current move told from its place by shape, a thin dashed line in place of a thick solid one, never by colour; `tile-hidden` means a place not yet known, `tile-revealed` a place known, whose icons say what lies there, and `tile-edge` the border between tiles of either kind. `link-highlight` means that this tile and this row of the list of revealed tiles are the same place, `depleted` that what was here is gone, and `focus` that here is where the player is, using the game by keyboard.

- **Scope:** browser-view

### D-42 — Which accessibility requirements does the browser view keep?

Every screen of the browser view keeps four success criteria of WCAG 2.2, the W3C Recommendation of 12 December 2024 — 1.4.3 Contrast (Minimum), 1.4.11 Non-text Contrast, 2.3.1 Three Flashes or Below Threshold and 2.4.7 Focus Visible — and no other requirement of WCAG, with no date or event set for returning to it. Every role of the kind text but `text-disabled`, the signal colours included, has a contrast ratio of at least 4.5:1 on `page`, `panel`, `highlight`, `rule-winning` and `rule-running` and on the background of a bracket of a condition (D-40), `accent` has at least 4.5:1 on `page`, `panel` and `highlight`, which holds it there as text, line, frame and fill alike, `on-accent`, the text on the fill of the main button, has at least 4.5:1 on `accent` and, as the text of the button in force of a switch of joined buttons (D-40), on `selected`, and `text-disabled` has no threshold as text, while as the track of the bar of practice of a tree on the screen Postać it has a contrast ratio of at least 2:1 against each of `page`, `panel` and `highlight`, the backgrounds it stands on, pairs of its own and a floor of the product that no criterion of WCAG sets. `control-border`, the frame of a bracket of a condition (D-40), `focus` and `character` have a contrast ratio of at least 3:1 against the colours they touch, and so have `tile-revealed` against `tile-hidden`, the frame of the plaque of a discovery in the scene, in `discovery`, against `panel`, and the frame of the card on Siedziba of a character not at the camp, in `positive`, against `panel` and `highlight`, the colours it touches; `condition-unmet` has no threshold.

The short labels laid on a darkened picture (D-272) are judged by eye in the game, since no check measures the picture under them.

A switch of a setting (D-40) is identified, for 1.4.11, by its frame, and its state by its knob against its track and, while it is on, by the fill of its track in `accent`: its knob while it is off, in `text-secondary`, has a contrast ratio of at least 3:1 against its track, in `text-disabled`, a pair of its own, while that track alone keeps no threshold against what it stands on. `on-accent` also stands as the knob of a switch of a setting that is on, on its track in `accent`, though the knob is no text, and that knob has a contrast ratio of at least 3:1 against that track.

In the body row (D-337) each fill of a bar, `positive`, `satiety-fill` and `text-strong`, has a contrast ratio of at least 3:1 against its track in `highlight` at full opacity, each zone of the scale of temperature, `chill-zone`, `safe-zone` and `danger`, at least 3:1 against `panel`, the marker, `scale-marker`, at least 3:1 against each zone, and the frame of the temperature cell, `warming-frame` or `chill-zone`, at least 3:1 against `panel`; two zones need no ratio against each other, since a narrow gap in the colour of `panel` stands between them. The alarm's pulse of a fill, from full opacity to 40 % and back in 1.1 s, smoothly and with no end, is exempt from that ratio in its dim phase, the full colour keeping it, and the pulse and the shake and the fading text of a blow in the health cell (D-450) are judged by 2.3.1.

- **Scope:** browser-view

### D-43 — What counts in the browser view as a value written in place of a design token?

In the files of the part browser-view other than its file of design tokens, a value written in place of a design token is a colour in any notation — hexadecimal, functional, a named colour or a system colour — in styles and in TypeScript and, in styles, a size or spacing in `px`, `rem` or `em`, a font name, or a unitless stroke width, dash pattern, opacity or font weight, those four unitless kinds being all. None is `0`, a percentage, a size in `fr`, `vw` or `vh`, a keyword such as `transparent`, `currentColor`, `inherit` or `none`, a screen-width threshold of an `@media` rule, the geometry of the terrain drawing or of the scene computed in TypeScript, the frames and positions of a sprite, the `width` and `height` attributes of an image, a layout dimension — a width or height with its minimum and maximum, or the sizes of the columns of a layout grid — or the content of an icon file in `assets/icons/`, which is drawn as a mask and takes its colour from the text beside it or, where no text stands beside it — on the plaque of the icon flying to the mage and in the drawing of the map among them — from `text-strong`.

- **Scope:** browser-view

### D-44 — Which controls do the screens of the browser view build on?

The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/` — the button in its kinds (the plain button, the destructive button, the button selected in its group, the secondary action (D-275), the tab (D-276), the main button and the action of a section (D-274) and the button in `positive`), the select list, the number field, the text field and the pick cell — and the destructive buttons (D-507) have their text and their frame in `danger` at rest, in every layout, and the background `highlight` besides under the pointer, and the button in `positive` has its text in `positive` at rest and under the pointer (D-39) and is the plain button in all else.

A control awaiting a server response is disabled with text in `text-disabled`, and the fields of the form whose button waits are disabled. A form's server refusal and loss of connection appear as one sentence below the form in `warning`.

Besides the kinds above, the button has the kind of the button of a cell of the body row: it carries the name of a value at its left and its number at its right on one line, a bar under them and a note under the bar, and says whether the explanation of its value stands open (D-450). Its frame stands in `control-border`, as that of the plain button does.

The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it, and buttons of kinds of their own: the dashed button, framed dashed in `control-border` with its text in the middle, taking `highlight` under the pointer, its frame and text unchanged; the item tile, a square with its item's icon and count in a corner, framed in `accent` while its details stand open; and the explanation button, a pill of text that opens an explanation.

The screens build every hint of the tutorial (D-482) from a shared control, the hint frame.

- **Scope:** browser-view

### D-45 — Where does the browser view's kitchen-sink page stand?

The kitchen-sink page of the browser view is built from `src/browser/kitchen-sink/` and opened on the developer's machine by its own command, `npm run kitchen-sink`, and nothing `npm run build` writes, which is what reaches the test server, holds it. The page shows every shared control in each of its states or the reason a state does not apply, every role, and samples of tiles in each state drawn with the roles, never a drawing of the game from a game state. The page shows the waiting and refusal states of every form, and the form „Nie pamiętam hasła” with the answer to a request for a password-reset link (D-222).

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

The picture of each region, which stands on the strip of the region on the screen Mapy and at the top of the page of each of its maps (D-272), is a picture of its own composed of sprites of the pack Pixel Crawler, every pixel of them unchanged, kept in `assets/sprites/` as the other sprites are, so that the regions differ by their pictures, and the picture of Pustkowie stands on dry ground.

CSS may draw in the scene layers, such as the tint of its light, the cold layer of a death of cold and the frost, and specks, and the frost and the specks are squares of one pixel of the scene on its grid in colours of the palettes of the packs, while the colours of the tint layer and of the cold layer have their source in the human's choice; whatever has a drawing — a character, a creature, a thing — comes from a pack, and the colour of an effect stands out from the ground it stands on, the outline or the fill of the frost by at least 3:1 against the snow it lies on.

- **Scope:** browser-view · build-tools · deployment

### D-272 — Where may a picture of the game stand?

A picture of the game stands behind the login card, in a band at the top of Siedziba, as the scene, as the figure of a character in the header card of Postać, among the tiles of its gear (D-445), on its card on Siedziba and on its tile in the card „Wyślij na wyprawę”, on the strip of each region of Mapy and at the top of the page of a map. A figure of a character stands with no clearing under it, on the flat background of its area.

Text stands on a solid background, never on a picture, save short labels: the label under the circle of a map on the strip of its region, the counter „jeszcze {n} →” of that strip, and, at the lower edge of the picture at the top of the page of a map, the map's name, its state tag in `positive` or `accent` (D-327) and the name of its region. The counter stands in light text on a dark pill of its own. Each of the others stands with a dark shadow on a part of the picture that a dark layer darkens, the state tag in its own colour, the opening condition under a padlock in `text-label` (D-149) and every other label in light text.

- **Scope:** browser-view

### D-273 — When do the files of `assets/sprites/` gain a refusal test?

A permanent refusal test for the files the build copies from `assets/sprites/` is deferred until the first task changing that boundary, which introduces its refusal test and changes the method of sprite-file-content to test; what changes the boundary is read as D-76 reads it, so a further PNG file does not. Until then, review checks that the build copies from `assets/sprites/` only PNG files holding pixels alone, and only into what `npm run build` writes.

- **Scope:** browser-view · build-tools

### D-274 — What do the three levels of a button look like, and which button takes which?

A button of the browser view takes one of three levels: the main button, filled with `accent` with its text in `on-accent`; the action of a section, its text and its frame in `accent` with no fill; and, for every other action, the plain button or the other kind D-44 gives it. The main button stands at the one action that takes the player on from a screen, where the screen has one — „Wybierz mapę →” on the screen Postać, a link to the catalog of maps (D-447), and „Pauza” or „Wznów” in the header of a map run — and at the one main action of a part with a task of its own: „Gotowe” of the editing of a rule, „Zapisz w programie” of the unsaved changes of a copy, and the button that sends a form, one to a form. The action of a section stands at an action that works within one section of a screen, such as „Kup” of a branch, „+ reguła” and „+ grupa” (D-304) of a program, and „Oceń na 12 ziarnach” and „Puść w pętlę”, also as „Puść mimo to” (D-243), of the card „Wyślij na wyprawę”.

On the page of a map the main button stands at „Wejdź jako {imię} →” of the card „Wyślij na wyprawę” and, in the phone layout, at „Wejdź →” in the bar pinned to the bottom of the screen, which does what that button does (D-329), though neither sends a form. „Wybierz mapę →” stands as that main button both in the header card of the screen Postać and on the card of each character at the camp on Siedziba (D-447), so Siedziba holds one at each such card.

A disabled main button or action of a section takes no `accent` and looks as every disabled button does (D-44), and the frame of an action of a section is a frame at its text (D-279).

- **Scope:** browser-view

### D-275 — Which actions of the browser view stand as text rather than as buttons?

An action that opens or leaves a state of a form and stands under that form — „Nie pamiętam hasła”, „Wróć do logowania” and „Anuluj” of the login card — is a secondary action: underlined text in `text-secondary` without a frame, and a button still, since it changes the state of the screen and has no address. The link „Autorzy grafiki”, which stands alone as the last thing of Siedziba and opens the window of the credits over the screen (D-27), is a secondary action as well, its text at the small size. Every other action of the browser view keeps the button D-44 gives it.

- **Scope:** browser-view

### D-276 — What is a tab of the browser view, and which sections stand in tabs?

A tab is a button selected in its group drawn without a frame, the chosen one with its text in `text-strong` and a line in `accent` at its bottom, and under its name a tab may carry a counter in `text-label`, or in `accent` while the counter invites the player to act, and a description in `text-secondary`. A tab keeps the HTML element, `aria-pressed` and keyboard of the button selected in its group — Tab reaches each, Enter or Space switches — with neither arrow keys nor the roles of tabs. The switch of the login card stands as tabs, and the switch of the pace (D-130) keeps the look of joined buttons, the one in force selected in its group.

On Siedziba and on the screen Postać the sections the player uses one at a time stand in tabs, one section shown at once, in the computer layout and in the phone layout alike: Drużyna and Skrzynka of Siedziba, and Wyposażenie and Umiejętności of Postać. Krainy, Co daje and Postęp of the screen Mapy, Kronika and Teren under the world of a map run and, in the phone layout, Program, Kronika and Plecak of a map run stand in tabs in the same way, while sections read together, such as the goal, the terrain and what is here on the page of a map, stand as cards beside or under one another.

The bar of tabs stays at the top of the window while the content under it scrolls. A bar whose tabs do not fit its width scrolls sideways inside its frame, snapping to whole tabs, with no scrollbar, with a fade and a chevron at each edge beyond which tabs remain, and with the chosen tab scrolled into view by itself.

- **Scope:** browser-view

### D-277 — How does the menu bar show where the player is?

The menu bar marks the place the player is at as the chosen tab is marked (D-276): its text in `text-strong` and the same line in `accent` at its bottom.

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

As a line or a frame that is no text, `accent` stands under the chosen tab and under the current item of the menu bar, at the left of a section heading, around or at the left of the thing whose details stand open beside its list or over it, such as a tile of the chest or a row of a list, and around each block that lies over the screen beneath it on `panel`, a hint of the tutorial (D-482), the details of an item and a sheet that slides in from the bottom among them. On the screen Mapy it also stands around the circle of a map that waits to be solved and as its icon or „●”, around the card „Wyślij na wyprawę” of the page of a map, as the dot of the option chosen in the round mark of the pick on the tile of the picked character in that card, and as the line at the top of the bar pinned to the bottom of the screen in the phone layout. Each such line and frame is no line or frame at a text in the sense of D-279 and takes no colour from the text beside it.

- **Scope:** browser-view

### D-500 — What folds and unfolds a part of a screen of the browser view?

Every tree, rule group, section or list of the browser view that folds is folded and unfolded by one kind of the shared button (D-44), the collapser: a square button framed in `control-border`, at the start of the row it folds, with a thick chevron that points to the right while what it folds is folded and turns a quarter, downwards, while it stands open. The whole row of a collapser takes `highlight` under the pointer and folds or unfolds as the collapser does on a click or a touch, while the keyboard stops at the collapser alone, which says by `aria-expanded` whether what it folds stands open; in the header of a rule group only the collapser folds and unfolds the group, and a click elsewhere on the header opens the group (D-296). No fold of a tree, a rule group, a section or a list stands as a bare sign „▸” or „▾” or as the marker of a `details` element, while a pick or a select that opens its choices keeps its sign.

In the phone layout the collapser is larger than in the computer layout, and its touch target, the row it stands in included, keeps the size D-396 gives every control.

- **Scope:** browser-view

### D-501 — Which shared controls besides the button, the fields and the pick cell do the screens build on?

The screens build from the shared controls as well the switch of a setting, whose track fills with `accent` while it is on, such as „Objaśnienia” (D-486); the switch of joined buttons, whose button in force is selected in its group, such as the switch of the pace (D-130); the button „⋯”, which opens a menu of actions; and the badge of an item, which carries the icon of an item with its name and what the screen says of it, such as its count in the backpack or its place and wear in the gear (D-311).

The button „⋯” opens its menu on a click and from the keyboard, and closes it on Escape, on a click outside it, on a second click on „⋯” and on the pick of an action whose result stands outside the menu. Focus returns as from the menu „Konto” (D-285), and after the pick of an action that leaves the player on the same screen, such as „Restart”, it returns to „⋯”, unless the result of the action takes the focus itself, as the question of D-173 after „Zakończ” does.

- **Scope:** browser-view

### D-507 — Which buttons of the browser view are destructive?

The buttons „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj” and „Zacznij od zera” (D-402), and „Odrzuć” of the question „Zapisać, odrzucić, wrócić?” (D-173), are destructive buttons (D-44). „Usuń regułę” and „Usuń z regułami”, which delete a rule and a rule group with its rules from their editing (D-288), are destructive buttons as well. So are „Usuń warunek” and „Usuń nawias” (D-288).

„Zablokuj” of the list of accounts (D-411), which opens a confirmation, is a destructive button as well.

- **Scope:** browser-view

### D-508 — Which sentences about a shared control of the browser view stay in a decision for the whole browser view, and which stand in the decision of one place?

A sentence of a decision whose question holds for the whole browser view that speaks of a shared control of `src/browser/view/controls/` — of its kind, its look or its roles — stays in that decision also where one place alone uses that control today; only the naming of that place leaves it, and the decision of that place says that the place uses the control. A sentence about what one place draws itself, and the assignment of values to the roles of a shared control that one place makes, are applications of the answer and stand in the decision of that place.

- **Scope:** browser-view

### D-514 — What do the buttons of the forms, of „Wyślij ponownie” and of the pull of the previous programs read while they wait for the server?

The button that sends a form reads „Logowanie…”, „Zakładanie konta…”, „Wysyłanie…” or „Ustawianie…” while the form waits for the server, for the corresponding form — „Zaloguj się”, „Załóż konto”, „Nie pamiętam hasła” or „Ustaw nowe hasło”. The button „Wyślij ponownie” reads „Wysyłanie…” while it waits, and the button „Wciągnij programy z poprzedniego zapisu” reads „Wciąganie…” while its pull waits (D-401).

- **Scope:** browser-view

### D-21 — How does time pass in a map run the player starts?

A map run the player starts passes at one game minute per real second times the pace the player picks of 1×, 2×, 4×, 8× and 16×, and the player can pause and resume it. Picking a pace while the map run is paused, the pause at a discovery included, changes the pace and leaves the map run paused until „Wznów”.

- **Scope:** simulation, browser-view

### D-51 — What team does a new game start with?

A new game starts with an empty team, and the player creates the first character in the headquarters before sending any character to a game map.

- **Scope:** simulation, browser-view

### D-199 — What does the screen Postać show of character skills?

The screen Postać shows the tab „Umiejętności” after a tree is known, with „{k} pkt do wydania” under its name in `accent` while the character has points to spend and the number of its known trees otherwise, as „4 drzewa”, and before the first known tree the tab is absent. Each known tree stands as a row in columns: its name, „poziom {p}”, a bar of its practice up to its next threshold with „{wprawa} / {próg}”, or after its last threshold a full bar with „najwyższy”, and „{k} pkt” only where it has points to spend; right after the name, in the role `text`, stands „+{n} pkt czeka w pętli” where the practice waiting in the character's earning loop, the practice „Odbierz” would pay at that moment, gives the tree {n} new points to spend. The trees stand folded, a click on the row of a tree or the keyboard opens it, and each entering of the screen starts with the trees folded; the row of a tree starts with its collapser (D-500), at which the keyboard stops.

In the phone layout the row of a tree leaves out the level, the numbers of the practice and the points, and sets the bar under the name.

The branches of an open tree stand as tiles in tiers, one tier after another from the lowest, each under the heading „od poziomu {n}” with the level of the tier (D-496), and a tier that the character's level of the skill does not reach is greyed with that heading as its reason, the „Kup” of its branches disabled (D-494). Within a tier the tiles stand side by side, as many as the area holds, and one under another in the phone layout, and a tile gives the branch's name, its ranks bought and not bought as dots, such as ●●○, its description from data, „teraz → po kupnie” at a numerical branch, its price, „Kup”, disabled also where points are insufficient, all ranks are bought or the game refuses a purchase (D-200), and „Cofnij”. „Cofnij”, which takes back the last bought rank of the branch (D-492), is an ordinary button beside „Kup”, standing at every branch and disabled at a branch with no bought rank and wherever the game refuses a purchase (D-200).

A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while „Obchód”, „Czysty płomień”, „Zwiad”, „Druga skóra”, „Rozbłysk” and „Zawierucha” give the price and omit numerical before-and-after values, as do „Ucisk” and „Naprawa”. A fully bought branch keeps its present value if numerical and omits the next value and price. A unit after a number that inflects takes its Polish form by the value shown, „1 cios”, „4 ciosy”, „6 ciosów”, „3 obrażenia”, „5 obrażeń”, the forms standing in the data of the branch, and a unit that does not inflect, such as „min” or „energii natury”, stays one form.

The preview of „Szybki posiłek” writes „do ” before a value above 0, as „do 3 min skrócenia”, and its value with no rank bought as „0 min skrócenia”.

„Kup” is the action of its section (D-274).

- **Scope:** browser-view

### D-513 — How does the bar of the practice of a tree on the screen Postać apply the roles of the browser view?

The bar of the practice of a tree on the screen Postać has a darker track and a light fill with no green, as the bar of a requirement that is not met has, its track in `text-disabled`, at 2:1 or more against `page`, `panel` and `highlight` (D-42), and its fill in `text`, though neither is text, and the points of that tree to spend stand beside it in `text-strong`.

- **Scope:** browser-view

### D-122 — What does a map run do, and what does the player see, when something is discovered?

When something is discovered in a map run the player starts, the map run stops in the same pause as after „Pauza”: the clock in the header reads „Minuta {game minute} (pauza)”, and the player goes on with „Wznów”. A band in the role `discovery` above the program names what was discovered and the program rule the game wrote, the discoveries of one game minute in one band, with „Wznów”, whose „Wznów” goes on as the „Wznów” of the header does, and it stands until the player goes on, the scene keeping its colours, and what it named enters the chronicle. Where the map run ends in a completion or a character's death in the game minute of a discovery, the end-of-run window (D-368) takes the place of the pause and names that discovery in its part about what happened, with the text of the band in the role `discovery` and with no button, until „Restart” or „Zakończ”, and the band does not stand.

- **Scope:** simulation, browser-view

### D-123 — What does the game write into the program at a discovery?

A program rule the game writes at a discovery goes into the first rule group of the copy the map run carries out and into the first rule group of the program the copy belongs to, while that program is on the player's list, and where either holds no rule group, the game adds the rule group „Program” with the condition „Zawsze” and writes the rule into it; the other programs of the list stay as they were. The game writes one such rule, „Zawsze → Eksploruj”, at the first chill, and only where the copy holds no rule with the action „Eksploruj”. The rule so written counts neither as an unsaved change of the copy nor as a change of the program that a save of the copy announces.

- **Scope:** simulation

### D-442 — How does the game state count the changes of a program's content?

Each program of the player's list carries a content revision, a whole number kept with its number, its name and its content: 0 when the program is made — the first program of a new game, a program created, a program „Kopiuj” appends (D-167), a copy saved as a new program and a program pulled from a previous save (D-401) — and one higher at each save into the program after which its rules, its rule groups with their order or its trip plan differ from what they were, the rule the game writes at the first chill (D-123) included. A rename, a save after which none of the three differs, though the counters that number new rules and groups may have changed, and every other act leave the content revision as it is, so it never goes down.

The copy of a map run and the program of an earning loop hold content alone and carry no content revision, and a copy saved into its program raises that program's content revision only where the content differs. The content revision is no revision of a save (D-209): it belongs to one program, and the server neither gives it nor reads it.

- **Scope:** simulation

### D-288 — How does the player write a program rule?

One program editor stands on Programy and on the screen of a map run. A rule's row reads as a sentence, and a click on it or on the header of a rule group puts the editing of that rule or group in place of the list of rules, in the area of the program on both screens and in both layouts, and where another entry names the rule panel or the window of a rule or of a rule group, it is this editing. The editing of a rule, on `panel` framed in `accent`, holds at its top „← Program” and the breadcrumb „Grupa {n} „{nazwa}” › Reguła {n.m}”, under them the rule as one sentence on `highlight`, „Gdy {warunek}, postać robi: {czynność}.”, then the sections „Kiedy”, holding the condition, and „Co robi”, holding the action, each under a small heading in `accent`, and at its bottom „Usuń regułę” and the main button „Gotowe” (D-306); the editing of a rule group holds its name and its condition in the same form (D-296).

In the section „Kiedy” the condition is a frame on `highlight` with its edge in `divider` holding its list: at its top, over a list of two parts or more, the switch „wszystkie / którykolwiek” with the line „muszą być spełnione naraz” or „wystarczy jeden”, between its rows the word of the connective, „i” or „lub”, under them „+ warunek” and „+ nawias”, and a list within it, a bracket, as a frame set in, on `bracket`, with a dashed edge in `bracket-border` (D-40), its own switch and line and „Usuń nawias”. Under „⋯” of a row of a condition stand its moves one place up and down within its list, „W nawias” and „Usuń warunek”, so that a row, or a list of two parts or more, goes into a new bracket, and a row moves or is deleted, without picking a condition again, and „Usuń nawias” of a bracket holding the whole condition takes off only its parentheses. From the fifth list on, the whole condition counting as the first, the indent grows no more: such a list stands at the indent of the list it is in, with „poziom {n}” at its top.

The open row of a condition and the line at the left of its pick, the chosen name of a group of a pick and the chosen cell stand in `selected`. The frames of the editing, a condition and a bracket set no text apart (D-279).

The row of a rule and the header of a rule group show a condition of several as one sentence that wraps with the width, such as „A i (B lub C)”, the word of the connective, „i” or „lub”, between its parts and a bracket in round brackets in the text, and in the row of a rule the action „→ …” under the condition. The sentence at the top of the editing and the chronicle give it in the same form.

Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group, a line „tu wyląduje” showing where they land: with a mouse a press that moves a few pixels starts the drag and a press with no movement opens the editing, and on a touch screen a hold of the finger of 0.4 s starts it while a plain swipe scrolls. Rows and headers hold no arrow and no deletion in any layout (D-297).

- **Scope:** browser-view

### D-308 — What state does a program rule show during a map run?

During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, the rule of the copy that wins now stands on the background `rule-winning` and the rule whose action is being carried out, where it is another rule, on the background `rule-running`, and a row under the pointer keeps the background of its state. A rule whose condition holds and whose action cannot be carried out names the reason, such as „tu nie leży mech”, and a bar at each program rule and rule group of the copy, below the winning rule too, is green when the condition holds and it can start, a rule group when one of its rules can, amber when the condition holds and it cannot start, and dark when the condition does not hold, while the bar of the rule whose action is being carried out, where another rule wins now, stands in `running` (D-334) whatever its condition. A rule outside the character's repertoire shows amber with that reason whether or not its condition holds, unless the condition of its rule group does not hold: the bar of a rule counts that condition too, so every rule of such a rule group shows dark, with no reason, and a rule group whose condition lies outside the repertoire counts as one whose condition does not hold.

A rule whose action belongs to a character skill that the map of the map run suppresses (D-120) shows as a rule outside the repertoire, with the reason „wygaszone na tej mapie”.

- **Scope:** simulation, browser-view

### D-53 — Where does the player send a character from, and where do the buttons that end a map run lead?

The player sends a character to a game map from the card „Wyślij na wyprawę” of the page of that map on the screen Mapy (D-329), and „Zakończ” returns to the screen Postać of that character. „Otwarte: {mapa} →” of the end-of-run window (D-368), which stands after a completion of a map that opens another, leads to the page of the map it opened on the screen Mapy.

- **Scope:** browser-view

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

### D-330 — What is the first of the three clicks from Siedziba to the first map run?

The first of the three clicks from Siedziba to a first map run (D-280) is the main button „Wybierz mapę →” on the card of a character at the camp, or the item „Mapy” of the menu bar, and the circle of the map on the screen Mapy and „Wejdź jako {imię} →” in the card „Wyślij na wyprawę” of the page of that map follow it. „Wybierz mapę →” picks no map and no character. The page of the map picks the first character that can be picked (D-329).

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

### D-502 — What stands on Siedziba, and in what order?

Siedziba shows from the top the picture band of the camp (D-389), the heading „Siedziba” with one sentence under it in `text-secondary` that says what the place is, the row of the report from absence while it stands (D-246), the tabs „Drużyna” and „Skrzynka”, the content of the chosen tab, and the link „Autorzy grafiki” (D-27) as the last thing of the screen. The tab „Drużyna” has under its name the number of the characters of the team, as „1 postać”, „2 postacie” or „5 postaci”, and holds at its top the plaque of the resurrection (D-217) and under it the cards of the characters (D-447) with the closed „+ nowa postać”, the dashed button (D-44), after them; the tab „Skrzynka” has under its name the count of the chest's capacity (D-184) and holds the chest. Each entering of Siedziba opens the tab „Drużyna”.

- **Scope:** browser-view

### D-503 — How does Siedziba show the items of the chest?

The tab „Skrzynka” of Siedziba shows the chest as a grid of square tiles, each with the icon of its item (D-27): one tile for each counted item the chest holds, with its count in its corner, and one for each piece of a kind kept piece by piece (D-475), in the order of the game's data and the pieces of one kind in the order they came into the chest. A tile is a button that gives the name of its item under the pointer and opens its details at a click or a touch, in a window beside the tile in the computer layout and in a sheet that slides in from the bottom of the screen in the phone layout (D-396), each lying over the screen (D-40), and the tile stands framed in `accent` while its details stand open. The details hold the icon and the name of the item, how many of it the chest holds, its description, where it comes from and its base values as the screen Wiedza gives them for that item (D-416), and of a piece its numbers in the words of its kind (D-471), and they close with „✕”, with a click outside them and with Escape.

The details give how many of the item the chest holds as „w skrzynce: {n}”, {n} counting the pieces of that item in the chest, in the details of a piece too, so that the details of each of two clubs read „w skrzynce: 2”.

Each tile is the item tile (D-44).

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

### D-19 — How does the player interact with the drawing of the game map?

The drawing of the game map is a picture, not a control: its only interactions are hovering a tile and tapping it, each of which marks the tile's row in the list of revealed tiles, and the numbers of stock stand in that list and in the line under the drawing, which shows the hovered or the tapped tile or else the character's tile, never on the drawing. A tap with a finger on a tile keeps its row marked until a tap elsewhere takes the mark off, hovering with the pointer on a computer stays as it is, and a click of a mouse on a tile changes nothing.

- **Scope:** browser-view

### D-283 — What happens to a manual map run when the player leaves its screen?

Leaving the screen of a manual map run pauses it as „Pauza” does.

- **Scope:** browser-view

### D-284 — Does a return to the screen of a manual map run resume it?

A return to the screen of a manual map run that waits in a pause leaves it in that pause until the player presses „Wznów”, whether or not it went on before the player left.

- **Scope:** browser-view

### D-287 — What do Siedziba, the screen Postać and the screen Mapy allow, and say, while a manual map run waits or has ended?

While the game state holds a manual map run that waits in a pause, or that has ended and waits for „Restart” or „Zakończ”, Siedziba, the screen Postać and the screen Mapy keep active what the simulation allows, while „Wejdź jako {imię} →” and „Wejdź →” of the bar of the phone stand inactive and that map run's character takes no pick in the card „Wyślij na wyprawę” of the page of a map (D-329). Under the inactive „Wejdź jako {imię} →” of that card stands „Przejście na mapie {mapa} jest niezakończone. Wróć do niego i je zakończ, żeby wysłać postać.”, and in the tab „Umiejętności” of the screen Postać of that map run's character alone „Przejście na mapie {mapa} jest niezakończone. Kupiony stopień działa, a cofnięty przestaje działać od następnego przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.” Wherever the sentence under „Wejdź jako {imię} →” stands, „Wróć do niego i je zakończ, żeby wysłać postać.” in it is a link to the screen of that manual map run, `#/postac/{n}/przejscie` with {n} the number of the map run's character (D-281).

„{imię}” in „Wejdź jako {imię} →” is the name of the character picked in the card. Where the card holds no picked character while such a map run waits or has ended, as where its character is the only one of the team or each other character is in an earning loop, the same sentence, its link included, stands under the inactive „Wejdź →” of the card (D-329).

At the character of that map run the tiles of its gear cannot be selected, and under the heading „Wyposażenie” stands „Przejście na mapie {mapa} jest niezakończone. Wyposażenie zmienisz po jego zakończeniu.”, while the tiles of the gear of every other character stay selectable.

The name of a tab is the heading of the section that stands in it, and no section heading stands inside the tab, so the sentence that stands under the heading „Wyposażenie” stands at the top of the tab „Wyposażenie”, right under its name, and that of „Umiejętności” at the top of the tab „Umiejętności”.

- **Scope:** browser-view

### D-311 — How is the screen of a map run laid out?

In the computer layout (D-396) the screen of a map run has two columns under one header: on the left the world and, under it, an area with the tabs „Kronika” and „Teren” holding one content at a time, the chronicle or the table of revealed tiles, as the player picks, „Kronika” picked when the character is sent to the map; on the right the program, whose list of rules the editing of a rule or a rule group replaces in that column while it stands (D-288), the world staying in sight and the map run going on. The world shows all its parts at once, from the top: the scene with the frame „Teraz / Potem” under it in one block (D-334, D-335), the body row as four cards, each with the bar of its value and the minutes its need lasts (D-337), the explanation of a value right under the cards while the player has one open (D-450), and under them the backpack and the gear beside the drawing of the map, with the line of a tile under the drawing.

The header holds at its start the link „← {imię postaci}” to the screen Postać of that character (D-280), then the map's name, the clock, the bar of the solving condition with its numbers (D-133), „Pauza” or „Wznów” as the main button of the screen (D-274), the switch of the pace (D-130), and after the end of the map run „Koniec przejścia”, which opens the end-of-run window, then „Restart” as a plain button, the warning of a cut trip plan and „Zakończ” with its text and its frame in `danger`.

The backpack stands under its heading „Plecak {pieces}/{cap}” as badges, one for each kind it holds, each with the icon of the item, its name and its count, and the gear under the heading „Wyposażenie” as badges with the icons of their items, the main hand first and the pockets after it, each naming its piece and its place, such as „tłuk w ręku” or „2 × opatrunek pod ręką”, with „nic” under the heading where the character holds nothing. The badge of a piece kept piece by piece gives its damage beside its wear (D-467), while the backpack counts by kind, and the lines below the backpack (D-186) stand under the badges of the gear.

The editing of a rule or a rule group belongs to the area of the program: it is not seen while the end-of-run window stands and stands again as it was once that window closes, and it closes when the question „Zapisać, odrzucić, wrócić?” of D-173 appears, so that the question is seen and takes the focus.

After a character's death or a completion that window (D-368) stands in place of this screen, its header included (D-370), under the menu bar and the row of warnings below it, and holds the lines of the end (D-185, D-216), which the world area does not; „✕” in it and Escape pressed in it (D-370) close it and uncover the screen, it opens again at every entry on the screen of an ended map run, and it closes when the question „Zapisać, odrzucić, wrócić?” of D-173 stands. It opens of itself at the end of the map run once the scene's effect of the death or the completion has played, so that the effect is seen, and at once where the scene shows the last image of that effect at once (D-322): at an entry on the screen, after a reload or a load, and under the system's setting for reduced motion.

- **Scope:** browser-view

### D-324 — What does the map run do, and what stands on the screen, while the question of „Zakończ” stands?

While the question „Zapisać, odrzucić, wrócić?” of D-173 stands, the map run is paused as „Pauza” pauses it, and „Wróć” puts it back as it was before „Zakończ”: a map run that went on goes on, and a paused one, the stop at a discovery included, stays paused. The rest of the screen works as usual, so editing the copy, the switch of the pace, a second „Zakończ” and the buttons of the panel of the copy act and leave the question standing, except that it goes, with the map run left paused, when the copy no longer holds unsaved changes — after „Zapisz w programie”, „Zapisz jako nowy program”, „Porzuć zmiany”, „Przełącz postać na ten program” or an edit after which the copy no longer differs from its program as D-171 gives — and „Wznów”, in the header or in the band of a discovery, „Restart” and, after the end of the map run, „Koniec przejścia” of the header close it as „Wróć” does and then do what they do without it, „Koniec przejścia” opening the end-of-run window (D-368, D-311). Leaving the screen of the map run closes the question as „Wróć” does, the map run standing paused as D-283 gives, and the question lives in the memory of the page alone, so after a reload it is gone and the map run comes back as D-212 gives.

- **Scope:** browser-view

### D-334 — What does „Teraz” say on the screen of a map run?

Under the scene of the screen of a map run, in one block with it, the frame „Teraz / Potem” holds the row „Teraz” over the row „Potem” (D-335), and the row „Teraz” begins with the word „Teraz” in the role `running`, blue, which means that this action runs now, and keeps one height whatever it holds. While the character carries out an action the row holds the icon of the action and the action as the row of its program rule writes it, such as „Zbierz — Patyk”, at its right the number of the program rule the action comes from and the minutes of the action, such as „reguła 2.1 · zostało 3 z 5 min”, and under them a progress bar of the action, its fill in `running` on a track in `highlight`, growing as the minutes of the action pass, smoothly between the readings of the clock and, under the system's setting for reduced motion, by a jump at each reading. While the character waits the row reads „Czeka — żadna reguła nie pasuje”, with no rule, no minutes and no bar.

In the minutes of an attack the row holds „Walczy z wilkiem” alone, or „Walczy z” and the name of another creature, as D-147 gives, with no icon, no number of a rule, no minutes and no bar. After the end of the map run it holds no bar either: after a completion it reads the completion text D-132 gives, and after a character's death the cause of the death in the role `text`, „Mag zamarzł”, „Mag umarł z głodu” or „Mag zginął w walce”, while the clock in the header stands at the game minute of the death, such as „Minuta 312”.

In the program of the screen of a map run, while the row „Teraz” names a rule, the row of that rule carries the plaque „teraz”, its word and its frame in `running`, and no other row carries it. While that rule lies in a folded rule group the plaque „teraz” stands nowhere, since the heading of the group is another row, and it stands at the row of the rule once the group is unfolded.

`running` is a role of the kind text, which stands as text on the backgrounds `page`, `panel`, `highlight`, `rule-winning` and `rule-running`, and also as the fill of the progress bar of „Teraz” and as the bar of the running rule (D-308), with a contrast ratio of at least 3:1 against what it stands on.

- **Scope:** browser-view · simulation

### D-335 — What does „Potem” say on the screen of a map run?

Under „Teraz”, in the frame „Teraz / Potem” (D-334), the row „Potem” holds the word „Potem” in the role `positive`, the icon and the action of the program rule that the game picks when the action under way ends, and at its right its number, such as „reguła 2.1”. Where no rule is picked, the row reads „żadna reguła nie pasuje — postać stanie” in the role `warning`.

The rule is counted on a copy of the state rewound to the minute the action ends, with the generators the state holds, and the state itself does not change. Where an attack, a discovery, the death of the character or the completion of the map falls in the minutes up to that end, the end minute included, the row names the rule that wins now, as the background `rule-winning` shows it (D-308).

In the minutes of an attack the row names the combat rule the turn would choose, as D-309 gives. In the minute an attack resolves, where „Teraz” still reads the fight, the row names the rule of the action that the game started in that minute.

The row says what comes after the action in progress, so it may name another rule than the background `rule-winning` of D-308 marks at the current game minute. On the screen after the end of a map run it names the rule that wins at the stopped game minute, as the background `rule-winning` does (D-308).

In the program of the screen of a map run, while the row „Potem” names a rule, the row of that rule carries the plaque „potem”, its word and its frame in `positive`, and no other row carries it, though the background `rule-winning` may stand on another row (D-308). While that rule lies in a folded rule group the plaque „potem” stands nowhere, since the heading of the group is another row, and it stands at the row of the rule once the group is unfolded.

- **Scope:** browser-view · simulation

### D-336 — What does a click on „Teraz” or „Potem” do?

A click on the row „Teraz” or „Potem”, with the mouse or from the keyboard, scrolls the program once so that the program rule the row names stands in its middle, or, for a rule in a folded rule group, the header of that group, after which the program does not follow that rule by itself; a row that names no rule scrolls nothing. While the program panel shows a saved program in place of the copy, however it came to be shown — picked on its list (D-174) or made with „Nowy program” (D-167) — the click scrolls nothing and the saved program stays shown. While the editing of a rule or a rule group stands in place of the list of rules (D-288), the click scrolls nothing and the editing stays open.

- **Scope:** browser-view

### D-337 — What does the body row show of each value of the body, and of how long each need lasts?

The body row holds each of its values in a cell of its own, and under temperature and under satiety a note in smaller grey text, health and nature energy standing with no note. The note under temperature reads the first of these that holds: „marznie” in red below 35 °C, „przy ogniu” while something burns on the character's tile, „nie stygnie” on a map that does not cool the body, „otulina {n} min” under Otulina, „otulina, {n} ciosów” with „Druga skóra”, and „bez ognia {n} min”; the note under satiety reads „głoduje” in red below 30 and „bez jedzenia {n} min” otherwise. {n} is the whole game minutes, rounded down, left until the character starts to be chilled or to starve, for Otulina those left after the game minute just ended and with „Druga skóra” its blows left, and the notes stand from game minute zero and on the screen after the end of a map run, on the state of its stopped game minute.

Each of the four values — temperature, satiety, health and nature energy — stands in its cell as in loop: its name at the left and its number at the right on one line, a bar under them and its note under the bar, while the backpack stays a line with no bar. The bar of satiety is empty at 0 and full at 100, that of health full at the starting health and that of nature energy full at its cap, both from the game's data, each of them empty at 0. Temperature stands on a linear scale from 30 °C at its left end to 41 °C at its right, whose track is three zones — chill from 30 to 35 °C, safe from 35 to 39 °C, with 37.0 °C inside it, and overheating from 39 to 41 °C, drawn though the game knows no overheating — and on which a short upright marker the height of the bar stands at the temperature now, at the left end below 30 °C.

Below its threshold — temperature below 35 °C and satiety below 30, as the game's data give them, and health below 35, a threshold of the look alone that the game does not know — the number of a value stands in red and its fill pulses in its own colour, on the scale the marker together with the zone it stands in, still under the system's setting for reduced motion; no fill takes the colour of the alarm, and nature energy has no alarm. The pulse goes on while game time stands — in the player's pause, at the moments of a discovery, a death and a completion, and on the screen after the end of a map run — though the motion of the scene then stands (D-322). The frame of the button of the temperature cell says what acts on the character: amber while something burns on the character's tile or Otulina lasts, also at 37.0 °C, bluish while nothing warms the character and its map is colder than its body, and the plain frame on a map that does not cool it, with no pulse, changing only when what acts on the character changes.

The cells of temperature, satiety and nature energy are buttons that open the explanation of their value, and so is the health cell, which also shows a creature's blow, as D-450 gives; the cell whose explanation stands open and the cell under the pointer show the name of their value in `text-strong`, their background unchanged.

- **Scope:** browser-view · simulation

### D-346 — How long does the pick of „Kronika” or „Teren” hold on the screen of a map run?

The tab „Kronika” or „Teren” the player picks in the area under the world on the screen of a map run stays picked through the whole map run, through leaving its screen and coming back, and through „Restart”, and a rule panel opened or closed in the program leaves it as it was; a reload of the page does not keep the pick, and „Kronika” stands picked again. The phone layout keeps a pick of its own among its tabs (D-515), and a change of the width of the browser window across the threshold of the phone layout (D-396) during a map run changes neither pick: after it the pick of the layout in force stands, „Kronika” in the computer layout and „Program” in the phone layout where the player has picked nothing in it yet, and the counter of new entries of the chronicle counts while the chronicle is not shown in the layout in force.

- **Scope:** browser-view

### D-349 — What size is the scene on the screen of a map run?

The scene has two sizes, one and two times its picture of 336 × 152 px: 672 × 304 px in the computer layout, and in the phone layout the larger of the two that the place of the scene holds, a classic scrollbar counted in the width of the window, so 336 × 152 px at a page area 360 px wide; the game keeps no fractional scale of it. Where a few pixels of the width are missing for the whole picture, the sides of the scene are cropped slightly, and the crop hides nothing the player acts with, such as a creature or an item.

Whatever the scene draws is drawn for these two sizes, and its small elements, such as the icon on the plaque of a discovery and the badge over the mage's head, stay readable at either, drawn at a size of their own, independent of the scale of the scene, where shrunk with it they are not.

- **Scope:** browser-view

### D-368 — What does the end-of-run window say, and how does it open and close?

When a manual map run ends in a character's death or a completion, the end-of-run window opens of itself over the screen of the map run, covering it with its header but not the menu bar nor the row of warnings under it, and under „Koniec przejścia” it answers in this order what happened, what it cost or gave, why and what next: the cause as a title — after a death „Mag zamarzł”, „Mag umarł z głodu” or „Mag zginął w walce”, after a completion the completion text of the map from its data, such as „Las rozwiązany”, in the role `positive` — with the longest streak the map run reached against the map's condition as „najdłuższa passa 116/480” with its bar in the form of the bar of the header (D-135, D-133), the discovery of that game minute where there is one (D-122), the line of what the end gave or cost (D-185, D-216), the sections of why and the buttons of what next.

Each section of why stands only where it has content: „Ostatnie minuty” only after a death, the four last entries of the chronicle other than the paragraph of the last encounter, ending with the entry of the death, each with its game minute as in the chronicle; the paragraph of the last encounter, in the words of the chronicle, in a section of its own (D-147); „Nie zadziałały ani razu”, the rules of the copy with the counter „Wykonano 0×” (D-93), each with its number, such as „2.2”, and the sentence of its row; „Na co poszedł czas”, one bar with a legend and percentages, with a piece of its own for each action of at least 8 % of the time, at most five, the rest in „reszta”, where „Idź”, „Idź — ognisko” and „Wędruj” join as „W drodze”, waiting stands as „Czeka” and combat as „Walka”; and „Wyprawa i teren”, with the lines „weszła z …” or „pustym plecakiem”, „odsłonięto {n} z {m} kafelków” and „w drodze {n} min”, and no line „odłożyła”. The bar „Na co poszedł czas” has its track in `highlight` and its pieces in `text`, a role of the kind text, though they are no text.

The window scrolls in itself while its buttons — „Restart” with the warning of a cut trip plan (D-188), „Zakończ” and, after a completion of a map that opens another, „Otwarte: {mapa} →” (D-132) — stay fixed at its bottom; „✕” in the window and the key Escape pressed in it (D-370) close it and uncover the screen of the map run, whose header then holds „Koniec przejścia”, which opens it again, and the window opens again at every entry on the screen of an ended map run, after leaving by the menu bar and after a reload too.

- **Scope:** simulation, browser-view

### D-369 — What does a manual map run keep of itself for the end-of-run window, and how does a load read it?

A manual map run keeps, in the map run of the game state and so in the saved game state, and not in the plain map run that earning loops share, three things for the end-of-run window (D-368): the longest streak, the greatest value its streak held at the end of a game minute; the game minutes it passed by what the character was doing, each game minute counted once, to what the character was doing at its start, as a count for every kind of a closed list — the kinds of the data's ordinary actions, a wait and a fight — so that the counts sum to the game minute; and the items the character entered with, the entries of the backpack the send gave it, in the order of the data's items. The record begins at the start of the map run and again at „Restart”, and the load of a saved game state refuses a record whose longest streak lies below the streak going on or above the game minute, whose counts are not exactly those of the closed list or do not sum to the game minute, or whose items are out of the order of the data's items or add up to more pieces than the character carries.

- **Scope:** simulation

### D-370 — How does the end-of-run window cover the screen of a map run, and where does the keyboard go?

While the end-of-run window (D-368) stands, the header and the three areas of the screen of a map run are not shown, though they stay in the page with their state, and the window stands in their place under the menu bar and the row of warnings, as wide as the content column of the screens (D-280), in the computer layout and in the phone layout, and as tall as its content up to a part of the height of the browser window, with no backdrop; its heading with „✕” and its buttons stay fixed while its middle part scrolls, and the page is at its top when the window opens, so the menu bar stands above it in sight. The window takes the focus when it opens, Escape is read in the window and not on the document, and nothing traps the focus, so the menu bar above the window stays within the keyboard's reach; „✕” and Escape move the focus to „Koniec przejścia” in the header. A menu „⋯” of the header (D-501) that stands open when the window opens closes, so after „✕” the header stands with „⋯” closed and the focus on „Koniec przejścia”.

- **Scope:** browser-view

### D-371 — Who remembers whether the end-of-run window is open, and where does „Koniec przejścia” stand?

Whether the end-of-run window (D-368) is open is a memory of the page, kept by the game view and never written into the game state or the save: it is open when a map run ends and when the game is built on an ended map run, it becomes open again at every entering of the screen of an ended map run, and „✕”, Escape and the question „Zapisać, odrzucić, wrócić?” (D-173) close it, and the window stands only while it is open, the player is on that screen and no question stands. „Koniec przejścia” stands in the header before „Restart”, only while the map run has ended and the window does not stand, which includes the wait of the window for the scene's effect of the end (D-322), when it opens the window at once.

- **Scope:** browser-view

### D-385 — How does the list of revealed tiles show an item that burns on a tile?

An item burning on a revealed tile, such as a lit stick, stands in that tile's row of the list of revealed tiles after the text of the tile's campfire, as „patyk — płonie, zostało 3 min” with its minutes of burning left, for as long as it burns; it has no icon on the drawing of the game map, and its name comes from the game's data (D-18).

- **Scope:** browser-view

### D-450 — What do the cells of the body row show on a click and at a creature's blow?

A click on the cell of temperature, satiety or nature energy (D-337) opens, right under the four cells and above the backpack, the explanation of its value — its threshold, what happens to the character below it and how fast the value changes, with the numbers of the game's data — and moves down what stands under it, and a click on the health cell opens the explanation of health in the same way; a second click on a cell closes its explanation, and a click on another of the four cells switches to that cell's explanation, so that at most one explanation stands open. The explanation of health says what lowers health and how fast, and how fast health comes back, with the numbers of the game's data, the rate at which it comes back being that of the map run's character (D-387).

At a creature's blow the health cell shakes and shows the fading „−{n} · {stworzenie}”, read from the events the simulation returned (D-04) and never at a first draw of the screen, after a reload or after a load: one marker for a combat, {n} being the sum of the creature's blows in it, where that sum is at least 2, a killing blow included before the end-of-run window opens, and a new blow replacing the marker of the one before. The marker shows at the paces 1×, 2× and 4× and at no other, as the scene shows no text of its effects at 8× and 16× (D-317), and a blow at 8× or 16× is dropped, not kept for a slower pace. While game time stands — in the player's pause, at the moments of a discovery, a death and a completion, and on the screen after the end of a map run — the shake and the text stand where they reached, a marker that comes while it stands, as that of a killing blow does, standing at its first frame, and they go on when time goes on; under the system's setting for reduced motion the cell does not shake and the text stands still and goes.

- **Scope:** browser-view

### D-509 — How does the body row of a map run apply the roles of the browser view?

On the scale of temperature the chill zone stands in the role `chill-zone`, which means that the body is chilled at that temperature, the safe zone in the role `safe-zone`, a neutral grey, which means that the body is safe at that temperature, and the marker of the temperature now in the role `scale-marker`, dark, which means where the value stands on its scale, on both sides of a light core in `text-strong`. `danger` also stands as the number of a value of the body row below its threshold, health below 35 included, and as the zone of overheating on the scale of temperature, with a contrast ratio of at least 3:1 against `panel`.

The frame of the button of the temperature cell takes the role `warming-frame`, amber, which means that something warms the character, while something burns on the character's tile or Otulina lasts, and the role `chill-zone` while nothing warms the character and its map is colder than its body, each with a contrast ratio of at least 3:1 against `panel`; that frame says what acts on the character, is no frame at a text in the sense of D-279 and takes no colour from the text inside it.

The cells of temperature, satiety, health and nature energy are buttons of the kind of a cell of the body row (D-44). The fill of the bar of health stands in `positive`, that of satiety in `satiety-fill` and that of nature energy in `text-strong`, roles of the fill of the bar of that button (D-39, D-40).

The zones of the scale in `chill-zone` and `safe-zone` have a contrast ratio of at least 3:1 against `panel`, as the zone in `danger` has, and the marker, `scale-marker`, at least 3:1 against each zone; two zones need no ratio against each other, since a narrow gap in the colour of `panel` stands between them. The alarm's pulse of a fill, from full opacity to 40 % and back in 1.1 s, smoothly and with no end, is exempt from the ratio of the fill against its track in its dim phase, the full colour keeping it (D-42), and the pulse and the shake and the fading text of a blow in the health cell (D-450) are judged by 2.3.1.

- **Scope:** browser-view

### D-512 — Which role do the icons of the drawing of the game map take?

The icons of the drawing of the game map (D-19), which stand on `tile-revealed` (D-41), stand in `text-strong`, a role of the kind text, though they are no text and no text stands beside them.

- **Scope:** browser-view

### D-515 — How is the screen of a map run laid out in the phone layout?

In the phone layout (D-396) the screen of a map run has one column, in which the header, the scene with the frame „Teraz / Potem” under it, the body row and the explanation of a value open under it (D-450) stand above the tabs „Program”, „Kronika” and „Plecak”, whichever tab is picked. The tabs hold one content at a time: „Program” the program, whose list of rules the editing of a rule or a rule group replaces while it stands (D-288), „Kronika” the chronicle, and „Plecak” the backpack, the gear and the lines below them (D-186), the drawing of the map with the line of a tile and the table of revealed tiles under it. „Program” stands picked when the character is sent to the map and after a reload of the page, and a pick holds through the whole map run, through leaving its screen and coming back and through „Restart”.

Under the name of each tab stands its counter: the number of rule groups of the copy under „Program”, the number of entries the chronicle gained while its tab was not shown under „Kronika”, and the pieces and the cap of the backpack under „Plecak”, as its heading gives them. The counter of „Kronika” is a part of the chronicle and lives with its entries in the memory of the page (D-339), neither in the game state, nor in the save, nor in the storage of the browser: a new entry while its tab is not shown raises it, showing the tab clears it, a send of the character and „Restart” clear it with the entries, it starts from zero after a reload of the page, and while it stands at zero nothing stands under the name of the tab.

The header holds the link „← {imię postaci}”, the map's name, the clock and the bar of the solving condition as in the computer layout (D-311), „Pauza” or „Wznów” as the main button drawn by its sign alone, with its name for a screen reader, the switch of the pace (D-130), and the button „⋯”, which opens a menu holding „Restart”, the warning of a cut trip plan and „Zakończ”. After the end of the map run „Koniec przejścia” stands in the header itself.

The band of a discovery (D-122) stands above the tabs, under the body row, whichever tab is picked, and „Zakończ” with the question of D-173 and a click on „Teraz” or „Potem” that names a rule (D-336) pick „Program” first, so that the question and the rule the click scrolls to stand in sight.

- **Scope:** browser-view

### D-322 — What does the scene show while time stands still?

While the player's pause holds a map run, the scene is greyed with `grayscale(1) brightness(0.5)` and all its motion, the fire and the mage together, stands still.

In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once and then stands on its last image until the moment ends with „Wznów”, „Restart” or „Zakończ”, and nothing but the effect moves while it plays, the fire standing as at every stop, and the mage too at a discovery and a completion: at a discovery the scene keeps its colours (D-122) and the icon of each thing discovered that the game's data gives an icon, each icon once, comes out of the forest on a plaque on `panel` with a frame in `discovery`, like the badge over the mage's head (D-320), and stands over the clearing, „Wznów” cutting the effect short; after a death no badge stands over the head, the mage falls in the six frames of its death sheet, toward the middle of the frame so that it lies inside the picture, and lies grey with `grayscale(1) brightness(0.55)`, and after a death of cold a blue layer lies over the whole scene, above the tint of the light and under the frost (D-315), which after a death of hunger or in a fight stands nowhere; after a completion no badge stands there, the mage stands in colour and specks of light rise over the clearing and go out, over the full gold of the tint. At the stop at a discovery that the first attack makes, the creature already stands beside the mage, with no run in, and the scuffle begins at „Wznów”.

Where the map run ends in the game minute of a discovery the scene shows the effect of the end alone, and a moment has just begun where the events of the simulation call that returned the state carry it (D-04), so a scene drawn again on the same moment, after a return to the screen, a reload or a load, shows the last image of the effect at once (D-317, D-319). A scene under the system's setting for reduced motion shows the last image at once too (D-317).

The frame of the plaque of a discovery stands in `discovery`, a role of the kind text, though it is no text, with a contrast ratio of at least 3:1 against `panel`, the solid background of the plaque, and the icon on the plaque stands in `text-strong`, a role of the kind text, though it is no text and no text stands beside it (D-43).

- **Scope:** browser-view

### D-440 — What does the game remember of a judging, and what stands beside the list „Program”?

The game remembers the last judging of each character, program and map in the browser that made it, as D-441 gives: the twelve results of its seeds — solved, a death or undecided — and the equipment it took from what the chest held, while the cause and the game minute of a line stand only in the result shown after the judging (D-329). A judging, the one „Puść w pętlę” runs included (D-243), replaces the judging remembered for its character, program and map.

Beside the list „Program” in the card „Wyślij na wyprawę” stands the judging remembered for the picked character, the program the list shows and the map of the page (D-329): the badge „szczelny: 12 z 12” in `positive` where it solved all twelve seeds, and „{n} z 12” in `text` otherwise. Where the chest holds less of an item than the judging took, the result stays with „oceniono z zapasem, którego dziś nie ma w skrzynce” beside it and the badge goes out, „12 z 12” standing in its place.

A change of the rules, the rule groups or the trip plan of a program erases the judgings remembered for it, and a death that takes a character's practice and bought ranks because no use of the resurrection is left (D-190) erases every judging remembered for that character, on every map. A judging so erased never stands again, since such a save raises the program's content revision (D-442) and such a death the character's generation number, and the judging of a deleted program stands beside no other program (D-165).

A change of a character's gear that the player makes on the screen Postać erases every judging remembered for that character, on every map; a change with which the character comes back from a map run, such as a refill of a slot or a „Załóż”, and the death of a character with no practice that takes its gear (D-190) erase none. A take-back of a rank that the player makes on that screen (D-492) erases them in the same way, and the purchase of a rank erases none.

On a map whose data name a creature for the record, the game remembers in the browser that made it the record of the most health of that creature that any judging took in one fight, a fight the character won giving the creature's whole health, a fight in which the character died counting as any other and a seed with no fight giving 0, and the largest of the twelve seeds of a judging counting. The record stays through a change of the program and the death of a character, a judging that took more raises it, it stands in the row of the map in the lists of the catalog and on its page from the first judging on that map and never before it, and after a change of the numbers of that creature the record made at its former numbers shows nothing (D-441).

- **Scope:** simulation · browser-view

### D-482 — How does the game teach a new player?

The game teaches with short hints standing at the place they speak of, their text in the game's data, and it leads the player along no path. A hint says what is on the screen and how the game works there — what warms, what the campfire uses up, which button does what — and not what the character is to do or what program rule to write. A change that makes a hint's sentence untrue, or no longer the whole truth about the game, corrects that sentence in the same change.

A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”. A hint that has been shown does not come back in that game on any device unless the player brings the hints back (D-280), the game state holding which hints were shown, once for the game and not for each character. A hint counts as shown only once it has stood on the screen at least once.

A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, and the hint on the campfire, whose band of discovery does not come a second time, once brought back also stands in the window of a program rule at an action of crafting, lighting or feeding the campfire.

A hint lies in a frame over the screen, at the element it speaks of, and moves nothing; it covers a part of what lies under it until its moment passes or the player closes it. While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its „✕” stays in reach, save where a window of a program rule or of a rule group covers that „✕” whole, which takes it out of reach; such a window over the frame leaves everything in the window in reach.

- **Scope:** browser-view · simulation

## Listed by heading alone

- D-03 — How is the browser view built?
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
- D-34 — Which file is the exemplar for content data?
- D-35 — Which file is the exemplar for simulation modules?
- D-36 — Which file is the exemplar for browser modules?
- D-117 — Which file is the exemplar for a browser API client?
- D-213 — Which file is the exemplar for saved-game code?
- D-351 — How does loop2 keep the imports of its parts within the dependencies its part map allows?
- D-362 — How does loop2 point to places outside the repository that its readers cannot reach?
- D-393 — What keeps the simulation from using names outside the JavaScript language?
- D-394 — Does the simulation keep `actionFeasible`, which the game does not call?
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
- D-95 — When is the mutation testing tool removed?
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
- D-99 — How are player email addresses compared and checked?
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
- D-22 — Where does the simulation's randomness come from?
- D-24 — What is a game map made of?
- D-55 — How many manual map runs go on at a time?
- D-71 — In what order does a game minute of a map run take effect?
- D-129 — How long does the pace the player picks stay?
- D-130 — Where does the player pick the pace, and with which control?
- D-131 — Which changes of the program a map run carries out reset its solving progress?
- D-132 — What does the screen show, and what can the player do, after a completion?
- D-133 — Where does the player see a map run's streak and a map's solving condition?
- D-134 — Where does the player see that a map is solved?
- D-135 — Does the game show the longest streak of a map run?
- D-136 — How is a map solved, and what opens the next one?
- D-149 — When does the game offer a map opened by another map, and what does the screen Mapy show of it before?
- D-214 — By which moment's state is a manual map run judged for what it pays and returns?
- D-215 — Where does the player read that a manual run of a map its character completed pays no practice?
- D-388 — What numbers do the maps Las and Las — głębiej have?
- D-397 — Which map does a new game open on?
- D-398 — What numbers does the map Skraj lasu have?
- D-404 — What does the first pass of a new account on Skraj lasu have to reach?
- D-438 — May the progression require the player's absence?
- D-448 — How may a map differ from the map that opens it?
- D-449 — Which numbers of a map are requirements of the game?
- D-464 — How does a rung stand in the game's data?
- D-465 — What is a rung named?
- D-466 — Where does a new map stand in the order of the game maps' data?
- D-485 — How many rungs does a line of rungs have that grows from a wall or from a map with a new rule?
- D-52 — How is a character named?
- D-54 — In what order do the characters of the team stand?
- D-56 — How does the game state tell one character from another?
- D-57 — In what unit does a character's warmth stand?
- D-58 — What cools a character's body?
- D-59 — How far do warming and eating raise a character's warmth and satiety?
- D-60 — When does a character lose and regain health?
- D-61 — When does a character die, and of what?
- D-62 — What does the screen show, and what can the player do, after a character's death?
- D-190 — What does a character's death take?
- D-216 — Where does the player read what a death took and what a completion returned?
- D-217 — What does the game show of a character's resurrection?
- D-218 — How does the headquarters show a character's generation number?
- D-219 — Whose clock counts the renewal of a resurrection?
- D-220 — What generation number and resurrection does a new character have?
- D-221 — When is a character's death settled?
- D-387 — What numbers do the body, the gathering, the campfire and eating have?
- D-63 — How does a character light a campfire or a thing to light?
- D-64 — What does the backpack's cap count, and what sets its height?
- D-65 — What does a full backpack do to gathering?
- D-66 — What does a missed gathering do?
- D-67 — How does a tile's stock renew?
- D-68 — What becomes of a campfire that burns out?
- D-69 — How much does feeding add to a burning campfire?
- D-70 — How does the browser view show a campfire?
- D-72 — Where does a character craft a campfire and light a thing to light?
- D-373 — How does the flame of the campfire show how long the fire has left?
- D-444 — How do the game's data tell an item from a resource?
- D-484 — What does „Wyrzuć — {rzecz}” do?
- D-140 — How does combat go?
- D-141 — When do combat turns take effect?
- D-142 — When can a creature attack a map run?
- D-143 — What does the first wolf attack reveal?
- D-144 — What actions does a character use in combat?
- D-145 — How do the wear of a weapon and of a tool and wound dressing work today?
- D-146 — What ends an encounter?
- D-147 — What record of an encounter does the player read?
- D-148 — Where is an attacking creature pictured today?
- D-150 — Which character skills open the current combat actions?
- D-151 — Whose health do combat conditions compare?
- D-480 — What does a beaten attack leave to the character, and where does it go?
- D-175 — What does a mage pay for spells with?
- D-176 — With how much nature energy does a mage start a map run?
- D-177 — What does too little nature energy do to a spell?
- D-178 — What does the body row show of a mage's nature energy?
- D-191 — How does a character skill grow?
- D-192 — What describes a character?
- D-193 — When and how much practice does an action add?
- D-194 — When does a manual map run pay its practice to its character?
- D-195 — When does a character skill tree become known?
- D-196 — Which branch actions does the program editor offer outside a map run?
- D-197 — What does the gathering branch Obchód do?
- D-198 — What does the exploration branch Zwiad do?
- D-200 — Where does the player buy a branch rank, and when does it act?
- D-201 — What does the map-run view show of its practice?
- D-374 — How short can an action shortened by bought branches or a tool be?
- D-377 — How fast does a mage's nature energy come back?
- D-378 — Can a program of the closed lists solve Las?
- D-379 — What are the effects and prices of the branches of the character skills, apart from those that D-497 and D-498 give?
- D-479 — Which character skill do the making and the use of an item grow?
- D-489 — Whose first completion of a map pays practice?
- D-492 — Can the player take back a bought rank of a branch?
- D-493 — Do the points of a character skill buy its whole tree?
- D-494 — Which branches of its tree may a character buy?
- D-495 — What are the curves of practice of the fifteen character skills?
- D-496 — At which level of its skill does the tier of each branch open?
- D-497 — What do the branches that make Płomyk, Iskra, Podmuch, Zawierucha and Wyczucie cheaper give, and at what prices?
- D-498 — What do „Parowanie”, „Podcięcie” and „Kontra” give, and at what prices?
- D-118 — When does the player learn what the world holds?
- D-119 — Whose is the knowledge of the world, and what may a character use of it?
- D-120 — What does an archetype open to a character?
- D-121 — What brings each action, item and condition of the first maps into the Understanding?
- D-124 — What does „+ reguła” do?
- D-125 — What do the body row, the backpack, the list of revealed tiles and the drawing of the game map show of what is not yet discovered?
- D-128 — Where does what reveals an action, an item, a condition or a creature stand?
- D-312 — How does the band of a discovery name the program rule the game wrote?
- D-487 — What does the description of a thing say, and from what does the game tell where an item comes from?
- D-20 — What interrupts the character's action in progress?
- D-23 — How does a character act by its program?
- D-25 — How does a character move?
- D-26 — How does a program point at things of the world?
- D-90 — Where do the program rules of a program belong?
- D-91 — What program does a new game start with?
- D-92 — What counts as one firing of a program rule?
- D-93 — What does a program rule show the player?
- D-126 — What does the simulation do with a program rule outside the character's repertoire?
- D-127 — What does the simulation do with a rule group whose condition lies outside the character's repertoire?
- D-375 — Where does „Wędruj” go, and how does it draw?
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
- D-170 — Where does the player pick the program a character enters a map with, and which one stands there first?
- D-171 — How does the program panel show the copy and its unsaved changes?
- D-172 — How does the game announce a save of the copy over a program that changed?
- D-173 — What can the player do with the copy after a map run ends?
- D-174 — How does the player switch the character to another program during a map run?
- D-384 — Which program does the program panel show when the one it showed is gone?
- D-50 — Whose is the chest?
- D-179 — How do items go into a map run and out of it?
- D-180 — Where does the player arrange the trip plan?
- D-181 — Which entries does a trip list accept?
- D-182 — What trip plan does a new program hold?
- D-183 — What happens to carried items when the player stops a run or completes with items outside its plan?
- D-184 — How does the headquarters show the chest's capacity?
- D-185 — Where does the player read what completion deposited?
- D-186 — What does the running map show of the frozen bring plan?
- D-187 — How does a map cap equipment and loot?
- D-188 — Where does the player learn that a map cuts the trip plan?
- D-189 — What pays, and what takes from the chest?
- D-307 — What does the line of an empty trip plan say?
- D-239 — How fast does the earning loop go?
- D-240 — When and how is the time away computed?
- D-241 — How does the game state hold earning loops?
- D-242 — Which clock drives an earning loop?
- D-243 — How does the player start an earning loop?
- D-244 — What does the player see of an earning loop?
- D-245 — What does „Zatrzymaj” do?
- D-246 — What does the player read after being away?
- D-247 — When is time away computed, and how much?
- D-248 — What is the save time?
- D-249 — What does a map run of an earning loop discover?
- D-250 — What does a pause or an end screen hold?
- D-409 — Where does an act of the player that depends on time catch up the time?
- D-490 — On which maps may a character run an earning loop?
- D-292 — How does the program editor number rule groups and program rules?
- D-293 — What time of an action does the program editor show?
- D-294 — Where does the program editor keep which rule groups are folded?
- D-295 — What does a folded rule group show, and where does a rule dropped on it land?
- D-296 — Where does the player change and delete a rule group?
- D-297 — What moves a program rule across the edge of its rule group?
- D-298 — How does the player fold and unfold every rule group at once?
- D-300 — What does the program editor show beside a condition?
- D-301 — What does an empty rule group say?
- D-303 — Does deleting a program rule or a rule group ask first?
- D-304 — Where does the player add a rule group?
- D-305 — Does the program editor mark a program rule that does not fire?
- D-423 — Which item do the conditions „Zapas poniżej” and „Mam co najmniej” start with in the program editor?
- D-510 — What colours does the state bar of a program rule and of a rule group take in the program editor?
- D-516 — Which controls does a list of a condition hold in the editing of a rule, and of which shared controls are they made?
- D-517 — What do the hints of the tutorial whose place is the column of the program do while the editing of a rule or a rule group stands?
- D-289 — What does the rule panel show greyed, and with which reason?
- D-290 — How does the pick of the rule panel group its cells?
- D-291 — Which icon stands for an action?
- D-299 — Does the pick of the rule panel hold a search or a row of recent picks?
- D-302 — What does the rule panel of the copy say of the streak?
- D-306 — How does the rule panel take the player through a rule?
- D-309 — What do the signs of a program rule show in the minutes of an attack?
- D-310 — How does a program rule that cannot start name its reason?
- D-350 — How does the editing of a rule meet the folding of the rule group of its rule?
- D-363 — Where does the player read what an action costs?
- D-486 — How does the player read what the colours of a program's rules mean and what an action, a condition and an item are before picking one?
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
- D-364 — How does the mage show a gathering?
- D-365 — What flies when something is gathered?
- D-366 — Where does the dust of a miss stand?
- D-367 — Which readings of the game show an effect of the end of a gathering?
- D-372 — What does the frost on the edges of the scene's frame show?
- D-415 — Who judges the colour of an effect against the prop it stands at, and whether another element of the scene covers it?
- D-427 — Where do the reference programs stand?
- D-439 — How does the game judge a program before an earning loop?
- D-441 — Where does the game keep the last judging of each character, program and map?
- D-451 — Where does an action take the piece it uses from?
- D-452 — Whose is the gear, and where does the player put it on from?
- D-453 — When may the player change a character's gear?
- D-454 — Does the screen Postać show a slot of the gear that nothing fits?
- D-455 — Is the gear a backpack?
- D-456 — Which slots does the gear have, and which item fits which?
- D-457 — When does an empty slot of the gear take a piece from the backpack?
- D-458 — Which action puts a piece on the gear, and what does it do?
- D-459 — What does the condition „Puste — {miejsce}” ask?
- D-460 — How is the gear of a character in an earning loop merged at the end of a map run?
- D-461 — How does the player change the gear on the screen Postać?
- D-462 — What do the tiles of a character in an earning loop show?
- D-463 — How does the game state count the player's acts that erase a character's judgings?
- D-467 — Where does the player read the wear of the weapon in the main hand and of a hatchet in a pocket?
- D-481 — How do clothing and a shield wear?
- D-469 — Which items are single pieces with numbers of their own?
- D-470 — Where do the numbers of an item's piece come from?
- D-471 — Which numbers does a piece of a kind kept piece by piece carry?
- D-472 — How do the maker's skill and chance set a number of a piece at its making?
- D-473 — When does a branch of the tree that the making grows act on a piece?
- D-474 — In what order do the chest and the backpack keep pieces, and which piece does the game take where it picks?
- D-475 — How do the chest of Siedziba, the end-of-run window and the lists of the trip plan show pieces?
- D-476 — Does the game give a piece of a kind kept piece by piece in a way other than making it?
- D-478 — What do the items for food, fire, healing, fighting and wearing give over what their roles have without them?
