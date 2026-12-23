# decision_index.py: index of the decisions of the log

Log: foundations/decisions.md
Listed in full: 16. Listed by heading alone: 472.

## Listed in full

### D-203 — What happens to unsaved progress when a session expires?

If a player's session expires while the game runs, the browser keeps the unsaved game state. After the player signs in again to the same account, the game retries saving that state.

- **Scope:** browser-view

### D-204 — How does the browser exchange saved game states with the server?

The browser loads and sends whole saved game states through HTTPS request-response endpoints, using JSON and the browser's `fetch()` API. It loads its account's saved game state with `GET /api/saved-game`, whose success answers either that saved game state with the version of its shape and its revision or that the account has none, and replaces it with `PUT /api/saved-game`, whose body holds the version of the shape, the revision the browser last saw and the game. The body of the first save after a refused load (D-206) holds as well the field `afterRefusedLoad` with the value `true`, and the server takes a body of the three fields alone or of the three and `afterRefusedLoad`, refuses one whose `afterRefusedLoad` is no boolean as an invalid request, and reads a missing `afterRefusedLoad` as `false`.

- **Scope:** browser-view, account-server

### D-205 — Where are player accounts and saved game states stored?

The account and save server stores player accounts and each player's complete saved game state in a SQLite database file on persistent local storage outside the replaceable application container layer.

- **Scope:** account-server, deployment

### D-206 — What happens to a saved game state of another version?

A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one. The game discards a saved game state of any other version, loading none of it as a game, and starts the player anew; the server keeps the document that a save of a higher version replaces as the previous save (D-399), and an account with the previous-save privilege (D-400) can append its programs one by one (D-401). A saved game state whose character names an archetype missing from the data is also discarded whole.

The judgings the browser remembers (D-441) are no part of the saved game state: a discarded saved game state takes none of them along, and the game started anew shows none of those remembered for the game discarded.

The server keeps as the previous save (D-399) also the saved game state that the load refused, whatever the reason of the refusal, a saved game state loaded after a conflict (D-209) included, once it accepts the first save after the refusal (D-399); where it refuses that save, as one of a lower version than the stored saved game state (D-210), nothing moves and the refused saved game state stays the current one. The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit — whether the load read a saved game state the server sent or the unsaved game state kept in the page's memory (D-211), and the server knows that save by its mark, not by its version, reading nothing of the game.

- **Scope:** simulation, browser-view, account-server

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

A saved game state holds the uses of the account's resurrection as the count spent and not yet returned at the moment of the save, with the moment the next one returns, and the settlement of a death that spent a use holds the uses spent after that death. Uses spent above the number of uses in the balance data, in the team or in the settlement of a death, leave none to spend and make no refusal of the load, so a saved game state stays loadable whatever the number of uses the data give.

The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted.

- **Scope:** simulation

### D-399 — Which saved game state does the server keep beside the current one?

The server keeps for every account, with the previous-save privilege (D-400) or without it, at most one previous save: the saved game state that an accepted save of a higher version (D-210), an accepted save marked as the first after a refused load (D-206) or a reset (D-402) replaced, a later move replacing the previous save an earlier one left. The previous save is a saved game state of the same form as the current one, with the version, the revision and the game as the server stored them, held to the limit of D-104 and removed only with its account, and the server computes nothing of it (D-07). No other act writes it — not an unmarked save of the same version as the stored one, a first save, a save the server refuses, the blocking or unblocking of the account, the granting or revoking of the privilege or a load — and the load of the game never reads it, so the game loads the saved game state of D-204 alone.

An accepted save marked as the first after a refused load moves the stored saved game state into the previous save whatever the version of either, in the transaction that writes the save, the server knowing the save by its mark alone and reading nothing of the game.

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

## Listed by heading alone

- D-01 — What runs the account and save server?
- D-02 — How does the account and save server handle HTTP requests?
- D-03 — How is the browser view built?
- D-04 — What is the game built with?
- D-05 — What serves the built game and account requests in the container?
- D-06 — How are the browser and server built together?
- D-07 — How is the work of the game split between the server and the browser?
- D-18 — Where does the game's content live?
- D-229 — How does the account and save server access SQLite?
- D-237 — How is a Node.js release checked before it is deployed?
- D-263 — Which tool bundles the browser's code?
- D-266 — Where does the output of the browser's compilation stand?
- D-532 — Which memories outside the game state does the browser view draw the game from?
- D-28 — Which coding-guideline discipline does loop2 adopt?
- D-29 — Which rules check TypeScript and JavaScript?
- D-30 — Which Python rules block a change?
- D-31 — Which Bash rules block a change?
- D-32 — How is web code formatted?
- D-34 — Which file is the exemplar for content data?
- D-35 — Which file is the exemplar for simulation modules?
- D-36 — Which file is the exemplar for browser modules?
- D-37 — Which file is the exemplar for the HTTP application?
- D-113 — Which file is the exemplar for password hashing?
- D-114 — Which file is the exemplar for database access?
- D-115 — Which file is the exemplar for the session Store?
- D-116 — Which file is the exemplar for account policy?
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
- D-422 — How is the guard that keeps a failed renewal from destroying an answer that has ended tested?
- D-432 — Where does the knowledge of a test that fails at random with no cause found stand?
- D-49 — Which port does a loop2 test give the server it starts?
- D-94 — Where does loop2 use a mutation testing tool?
- D-95 — When is the mutation testing tool removed?
- D-264 — What does a test of a screen built with React run on?
- D-268 — What keeps a test on a document imitation from taking the machine's memory?
- D-417 — How does an agent operate the game as a player does?
- D-252 — How does loop2 write its failures to its logs, and what does it log?
- D-253 — Which processes of loop2 have a last-resort handler of their own?
- D-347 — How does an agent learn what went wrong in the game running in the browser?
- D-353 — Which refusals of the account server are an expected course and leave no failure line?
- D-354 — Is the sentence by which a service command answers the operator a log line?
- D-355 — Where does the log of the running game on the server lie, how long does it live and how does an agent read it?
- D-356 — How does the operator learn that the running game failed?
- D-228 — Which failure does the database backup survive?
- D-231 — Where does the database backup run?
- D-236 — How is the consistent database backup made?
- D-86 — Which files may a visitor obtain from the public server?
- D-101 — How long do independent browser sessions last?
- D-102 — How are account attempts limited?
- D-103 — Where are attempt counters kept and how is password work bounded?
- D-104 — Which request origin and body may change account state?
- D-106 — How are player passwords hashed and checked?
- D-107 — Which library maintains player sessions?
- D-108 — What public address do the game and account server share?
- D-109 — What identity authorizes an account request?
- D-110 — Which proxy information identifies an account request?
- D-111 — When is account configuration sufficient to start the server?
- D-112 — How does the account database open and preserve its schema?
- D-137 — How is a player account blocked and unblocked?
- D-138 — How is a player's login kept between requests?
- D-139 — What does the login of a blocked account tell the player?
- D-160 — What does an emailed link of a blocked account do?
- D-202 — Who can create and use a player account?
- D-410 — What is the role of an account, who gives it and where does the server read it?
- D-430 — What do the commands that the operator runs on the server say when they cannot open or change the account database?
- D-435 — What does each write to the account database read and change in its transaction, and what becomes of expired sessions and emailed links?
- D-436 — What does a command of the operator do with a file in which the server has set up no account database?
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
- D-105 — How is sending account email limited?
- D-152 — How does a player sign in and reset a forgotten password?
- D-153 — Which service delivers account emails?
- D-154 — How does the account server send email through Outsider?
- D-155 — How long and how often does an emailed link work?
- D-156 — How does an emailed link confirm a player's email address?
- D-157 — What does a signed-in player see of an unconfirmed address, and who may ask for another confirmation message?
- D-158 — From whom does the email confirmation message come, and what does it say?
- D-159 — Can an account's email address change?
- D-161 — How does the account server count account messages against the limits of D-105?
- D-162 — Which file is the exemplar for mail sending?
- D-163 — How is the code that talks to Mikrus Outsider's SMTP service tested?
- D-222 — What does a request for a password-reset link answer?
- D-223 — Does a request for a password-reset link have a limit of its own per client address?
- D-224 — What form does a password-reset link take?
- D-225 — What does the form „Ustaw nowe hasło” hold, and how does it end?
- D-226 — How does the route that sets a password by a link check its request and bound its password work?
- D-227 — Which messages does a password reset send, and what do they say?
- D-352 — What does a page whose game is open do when the fragment of an emailed link appears in its address?
- D-265 — What form does a shared control of the browser view have?
- D-267 — What keeps the rules of hooks and of effects in the browser view's code?
- D-269 — Does the kitchen-sink page hold React?
- D-270 — Which libraries built on React may the browser view take?
- D-280 — Which screens does the game have, and how does the player move between them?
- D-281 — How does an address name a screen?
- D-282 — What do the screens leave room for from the start?
- D-285 — How does the menu „Konto” open and close?
- D-286 — How long does the page's sentence stand above the game?
- D-323 — What does the game do, and what does the player read, after an error that no code of the game handled?
- D-395 — What does a shared control of the browser view know of the screens that use it?
- D-407 — Does the browser view keep a React root for each screen, and where does its state live?
- D-408 — What does a new screen of the game add, and where?
- D-411 — What does the screen of the list of accounts show, and how does it run the four operations?
- D-416 — What does the screen Wiedza show?
- D-421 — Which stylesheets does the browser view have, and what does each hold?
- D-445 — How does the figure of a character stand on the screen Postać?
- D-446 — What does the screen Postać show of a character in its header card, and what stands under that card?
- D-447 — What does the screen Postać say of what the character does now?
- D-531 — How does the game tell what is new on the screen Wiedza?
- D-534 — How does the screen Wiedza show a skill tree and a card that is new, and which tab does it open on?
- D-27 — Where do the game's icons come from?
- D-38 — Which styleguide discipline does loop2 adopt for the browser view?
- D-39 — What do the signal colours of the browser view mean?
- D-40 — What do the neutral roles of the browser view mean?
- D-41 — What do the roles of the terrain grid and of keyboard focus mean?
- D-42 — Which accessibility requirements does the browser view keep?
- D-43 — What counts in the browser view as a value written in place of a design token?
- D-44 — Which controls do the screens of the browser view build on?
- D-45 — Where does the browser view's kitchen-sink page stand?
- D-46 — Which fonts does the browser view use, and where do they come from?
- D-47 — Which elements of the browser view are controls, and how does their focus show?
- D-48 — How are the design tokens of the browser view named?
- D-271 — Where do the scene's pictures come from?
- D-272 — Where may a picture of the game stand?
- D-273 — When do the files of `assets/sprites/` gain a refusal test?
- D-274 — What do the three levels of a button look like, and which button takes which?
- D-275 — Which actions of the browser view stand as text rather than as buttons?
- D-276 — What is a tab of the browser view, and which sections stand in tabs?
- D-277 — How does the menu bar show where the player is?
- D-279 — What colour does a frame or a bar that sets a text apart take?
- D-396 — In which browsers and from which window size does the game have to work?
- D-499 — What does the accent of the browser view mean?
- D-500 — What folds and unfolds a part of a screen of the browser view?
- D-501 — Which shared controls besides the button, the fields and the pick cell do the screens build on?
- D-507 — Which buttons of the browser view are destructive?
- D-508 — Which sentences about a shared control of the browser view stay in a decision for the whole browser view, and which stand in the decision of one place?
- D-514 — What do the buttons of the forms, of „Wyślij ponownie” and of the pull of the previous programs read while they wait for the server?
- D-535 — What is the tile of a thing of the browser view?
- D-539 — Where do the layers of a joined sprite lie, and what joins them?
- D-21 — How does time pass in a map run the player starts?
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
- D-51 — What team does a new game start with?
- D-52 — What name and what archetype does the player give a character?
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
- D-199 — What does the screen Postać show of character skills?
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
- D-513 — How does the bar of the practice of a tree on the screen Postać apply the roles of the browser view?
- D-118 — When does the player learn what the world holds?
- D-119 — Whose is the knowledge of the world, and what may a character use of it?
- D-120 — What does an archetype open to a character?
- D-121 — What brings each action, item and condition of the first maps into the Understanding?
- D-122 — What does a map run do, and what does the player see, when something is discovered?
- D-123 — What does the game write into the program at a discovery?
- D-124 — What does „+ reguła” do?
- D-125 — What do the body row, the backpack, the list of revealed tiles and the drawing of the game map show of what is not yet discovered?
- D-128 — Where does what reveals an action, an item, a condition or a creature stand?
- D-312 — How does the band of a discovery name the program rule the game wrote?
- D-487 — What does the description of a thing say, and from what does the game tell where an item comes from?
- D-541 — How does an archetype come into the game?
- D-542 — Where does the player meet an archetype?
- D-543 — What does the tile on which an archetype's figure stands show on the drawing of the map?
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
- D-442 — How does the game state count the changes of a program's content?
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
- D-288 — How does the player write a program rule?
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
- D-289 — What does the rule panel show greyed, and with which reason?
- D-290 — How does the pick of the rule panel group its cells?
- D-291 — Which icon stands for an action?
- D-299 — Does the pick of the rule panel hold a search or a row of recent picks?
- D-302 — What does the rule panel of the copy say of the streak?
- D-306 — How does the rule panel take the player through a rule?
- D-308 — What state does a program rule show during a map run?
- D-309 — What do the signs of a program rule show in the minutes of an attack?
- D-310 — How does a program rule that cannot start name its reason?
- D-350 — How does the editing of a rule meet the folding of the rule group of its rule?
- D-363 — Where does the player read what an action costs?
- D-486 — How does the player read what the colours of a program's rules mean and what an action, a condition and an item are before picking one?
- D-53 — Where does the player send a character from, and where do the buttons that end a map run lead?
- D-325 — What does the screen Mapy show?
- D-326 — What does the game say before an earning loop that earns nothing?
- D-327 — What does the page of a map hold?
- D-328 — Does the page of a map show what the player has not discovered?
- D-329 — What does the card „Wyślij na wyprawę” of the page of a map hold, and in what order?
- D-330 — What is the first of the three clicks from Siedziba to the first map run?
- D-331 — How do the strip of a region and the circles of its maps look on the screen Mapy?
- D-332 — What does {map} name in `#/mapy/{map}`?
- D-333 — How are the numbers of the page of a map counted, and where?
- D-389 — What does the picture band at the top of Siedziba show, and how does it stand and move?
- D-502 — What stands on Siedziba, and in what order?
- D-503 — How does Siedziba show the items of the chest?
- D-504 — How does the card „Wyślij na wyprawę” stand in the window of the computer layout?
- D-505 — What does the tile of a character that takes no pick show in the card „Wyślij na wyprawę”?
- D-506 — Does the page of a map judge a program for a character in an earning loop or in the manual map run?
- D-533 — What takes the accent in the bar of the phone on the page of a map?
- D-19 — How does the player interact with the drawing of the game map?
- D-283 — What happens to a manual map run when the player leaves its screen?
- D-284 — Does a return to the screen of a manual map run resume it?
- D-287 — What do Siedziba, the screen Postać and the screen Mapy allow, and say, while a manual map run waits or has ended?
- D-311 — How is the screen of a map run laid out?
- D-324 — What does the map run do, and what stands on the screen, while the question of „Zakończ” stands?
- D-334 — What does „Teraz” say on the screen of a map run?
- D-335 — What does „Potem” say on the screen of a map run?
- D-336 — What does a click on „Teraz” or „Potem” do?
- D-337 — What does the body row show of each value of the body, and of how long each need lasts?
- D-346 — How long does the pick of „Kronika” or „Teren” hold on the screen of a map run?
- D-349 — What size is the scene on the screen of a map run?
- D-368 — What does the end-of-run window say, and how does it open and close?
- D-369 — What does a manual map run keep of itself for the end-of-run window, and how does a load read it?
- D-370 — How does the end-of-run window cover the screen of a map run, and where does the keyboard go?
- D-371 — Who remembers whether the end-of-run window is open, and where does „Koniec przejścia” stand?
- D-385 — How does the list of revealed tiles show an item that burns on a tile?
- D-450 — What do the cells of the body row show on a click and at a creature's blow?
- D-509 — How does the body row of a map run apply the roles of the browser view?
- D-512 — Which role do the icons of the drawing of the game map take?
- D-515 — How is the screen of a map run laid out in the phone layout?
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
- D-540 — Which figure does the scene show?
- D-427 — Where do the reference programs stand?
- D-439 — How does the game judge a program before an earning loop?
- D-440 — What does the game remember of a judging, and what stands beside the list „Program”?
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
- D-482 — How does the game teach a new player?
- D-518 — How does the game show the player how a character picks a program rule?
- D-519 — Which map run the player starts begins paused?
- D-520 — At which visit do the steps of the first visit of Siedziba, Postać and Mapy stand?
- D-521 — How do the steps of the first visit of Mapy go from the catalogue to the page of a map?
- D-522 — Does the step „Wyposażenie” of the first visit of Postać change the tab the screen shows?
- D-523 — When does the window of the first skills stand?
- D-524 — When does the window of the first bracket stand?
- D-525 — What do a step of a later moment and the first play of the animation of the pick do while their element is hidden?
- D-526 — How many hints of the tutorial stand at once?
- D-527 — Where does the step of the moment of a program rule that cannot start stand?
- D-528 — When does a hint of the tutorial stand again once the player has brought the hints back?
- D-529 — What stays in the player's reach while a step or a window of the tutorial stands?
- D-530 — In which form does a text of the tutorial take the character's name?
- D-536 — How does a step of the tutorial place its frame beside its element and bring both into the window?
