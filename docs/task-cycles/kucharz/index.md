# decision_index.py: index of the decisions of the log

Log: foundations/decisions.md
Listed in full: 207. Listed by heading alone: 325.

## Listed in full

### D-203 — What happens to unsaved progress when a session expires?

If a player's session expires while the game runs, the browser keeps the unsaved game state. After the player signs in again to the same account, the game retries saving that state.

- **Scope:** browser-view

### D-204 — How does the browser exchange saved game states with the server?

The browser loads and sends whole saved game states through HTTPS request-response endpoints, using JSON and the browser's `fetch()` API. It loads its account's saved game state with `GET /api/saved-game`, whose success answers either that saved game state with the version of its shape and its revision or that the account has none, and replaces it with `PUT /api/saved-game`, whose body holds the version of the shape, the revision the browser last saw and the game. The body of the first save after a refused load, after the carrying that follows one (D-206, D-213), after a restore (D-544) and after a reset of a part of the game (D-402) holds as well the field `afterRefusedLoad` with the value `true`, and the server takes a body of the three fields alone or of the three and `afterRefusedLoad`, refuses one whose `afterRefusedLoad` is no boolean as an invalid request, and reads a missing `afterRefusedLoad` as `false`.

- **Scope:** browser-view, account-server

### D-205 — Where are player accounts and saved game states stored?

The account and save server stores player accounts and each player's complete saved game state in a SQLite database file on persistent local storage outside the replaceable application container layer.

- **Scope:** account-server, deployment

### D-206 — What happens to a saved game state of another version?

A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one. A saved game state of an older version, from 24 up, is carried into the game in parts, for every player: a reader of its own, beside the load, puts what it understands into a new game, passes over the rest and names to the player what was lost (D-96). The game discards a saved game state of any other version, or one whose version or whose game cannot be read, loading none of it as a game, and starts the player anew; the server keeps the document that a save of a higher version replaces as the previous save (D-399), which an account with the previous-save privilege can restore (D-544).

Carried are the characters with their gear, practice, branches and completed maps, the chest, the spent uses of the resurrection, the Understanding, the opened maps, the programs with their kinds and trip plans, the programs assigned to the characters, the hints shown, the pace, the counters of numbers and, of the camp, the minutes its campfire still burns, how many pieces of each item it leaves in the chest and the satiety and nature energy of each character. A bad or unknown value takes with it only the thing it belongs to — a piece, a skill, a program — and not the character that holds it, and a character is lost only where the data lack its archetype, its gear then going to the chest. In a saved game state from before the kinds of programs (D-991) every program is a map program, and the program picked for a character, or else the one it used last, is the map program assigned to it, and where no map program can be kept the game adds one empty one.

The version rises with every change of the shape, and also with a change that leaves the shape as it is but after which an older document describes a game the rules no longer make, in which something new would never come to the player.

The judgings the browser remembers (D-441) are no part of the saved game state: a discarded saved game state takes none of them along, and the game started anew shows none of those remembered for the game discarded. A carried game, made at the moment of its carrying (D-04), shows none of them either.

The server keeps as the previous save (D-399) also the saved game state that the load refused, whatever the reason of the refusal, a saved game state loaded after a conflict (D-209) included, once it accepts the first save after the refusal (D-399); where it refuses that save, as one of a lower version than the stored saved game state (D-210), nothing moves and the refused saved game state stays the current one. The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit — whether the load read a saved game state the server sent or the unsaved game state kept in the page's memory (D-211), and the server knows that save by its mark, not by its version, reading nothing of the game.

- **Scope:** simulation, browser-view, account-server

### D-207 — When does the game save the game state on the server?

The game saves the game state on the server by itself right after each change of it the player makes — among them an edit of a program or of the copy, an act on the list of programs, creating a character, sending one, „Puść w pętlę”, „Zatrzymaj”, „Odbierz”, buying a branch rank, „Restart”, „Zakończ”, „Zamknij” of the report, a pause and a pace — right after a manual map run ends in a completion or in the character's death, right after a reading of the clock or a catch-up whose result ended map runs of earning loops, with one save for that result, every 30 real seconds while a manual map run passes, and once more when the page becomes hidden, closing included, with no guarantee that this last save arrives. The 30-second rhythm and the hidden page send the game state only where it changed since the save last sent, or where the save last sent failed, the save time of a document being no change of it; the browser has at most one save request in flight, each sent with `keepalive`, and a moment of saving during one is sent after its answer, unless that request is the save before a logout that goes on (D-97). A save whose body is larger than 64 KiB is not sent and counts as refused as too large (D-208).

The game also saves the game state right after a hint of the tutorial (D-482) comes to count as shown. It saves at once as well after the carrying of a saved game state (D-206, D-213), a restore (D-544) and a reset of a part of the game (D-402). From the sending of the save that a reset or a restore makes of the present game until that act ends, the game stands still: the clock makes no reading, the game state takes no change, and no moment of saving counts, the 30-second rhythm, the hidden page and a retry of D-208 included.

The open game also saves every 5 real minutes where the work at the camp (D-1004) changed the game state.

- **Scope:** browser-view

### D-208 — What does the player see of saving the game state?

A save of the game state that succeeds shows nothing. When one fails, the header line under the menu bar shows „Nie udało się zapisać postępu. Gra spróbuje ponownie.” in `warning`, or, once the save before a logout has failed, the sentence D-97 gives for that failure, and the game retries the save after 5, 10 and 20 real seconds and then every 30 real seconds, each time with the game state of that moment and at once at a moment of saving of D-207, until a save succeeds and the sentence goes. When the server refuses a save as larger than its limit of D-104, the game does not retry that save but tries again at its next moment of saving, and the same line reads „Nie udało się zapisać postępu: stan gry jest za duży. Zatrzymaj pętle albo usuń niepotrzebne programy.” in `warning` until a save succeeds; the game sets no limit on the number of earning loops, and the limits of a save stay as D-104 and D-207 give them.

A save whose code throws before its request leaves, and a save whose client's promise is rejected, count as a failed save for the line, the sentence and the retries above, and the error itself goes on to D-323. A save refused for another revision counts as a failed save too when the game does not know the outcome of an earlier one and cannot fetch the server's saved game state to compare (D-209), except where the answer to that fetch is that there is no session, and so does a save on whose answer the saving code throws, its error going on to D-323. The game's own save found on the server ends neither the sentence nor the rhythm of the retries, which last until the current game state is saved.

- **Scope:** browser-view

### D-209 — Which browser's save of the game state does the server accept?

The server gives each save of the game state it accepts a revision one higher than the one before, starting at 1, and accepts a save only when it names as its basis the revision of the saved game state the server holds, or 0 where the account has none, refusing every other. The browser whose save it refuses so drops its unsaved game state, loads the server's saved game state — a manual map run that went on coming back paused (D-212) — shows „Gra została zapisana w innej przeglądarce. Wczytano ten zapis.” in `warning` on the header line of D-208 until its first successful save, and plays on from the loaded state, saving as D-207 gives, except where the next paragraph lets its game go on.

Where the game does not know the outcome of a save it sent since the last revision it learned, because no answer came or the answer does not say what became of the save, it first fetches the server's saved game state, and when the save time of that state (D-248) is that of one of those saves, the state is its own save: the game takes over its revision and at once sends the current game state, with no sentence of another browser, nothing taken back and a map run going on, and the save found counts as accepted, also for the mark of D-204. The game remembers each such save, however many, until it learns a revision from the server. Another browser's save of the same millisecond is taken for the game's own and overwritten, which is accepted.

- **Scope:** browser-view, account-server

### D-210 — What does the server do with a save of the game state whose version differs from the one it holds?

The server refuses a save of the game state whose version of the shape is lower than the version of the saved game state it holds, comparing that number before the basis of D-209 and reading nothing of the game. The tab whose save it refuses so shows „Gra została zaktualizowana. Odśwież stronę.” in `warning` on the header line of D-208 and saves nothing more, while the game stays on its screen. A save it accepts whose version is higher than that of the saved game state it holds moves that saved game state to the previous save (D-399) in the transaction that writes the save, the server comparing the two numbers and reading nothing of the game.

- **Scope:** browser-view, account-server

### D-211 — What does the player see when a save of the game state finds no session?

When the server answers a save of the game state that there is no session, whatever ended it — an expiry, a block of the account (D-137) or a password reset (D-138) — the game leaves the screen and its time stops, the account forms return with „Sesja wygasła. Zaloguj się ponownie, aby zapisać postęp.” in `warning` above them, and the unsaved game state stays in the page's memory only, never in the browser's lasting storage, so a reload or a closing of the page before signing in loses it. After a sign-in to the same account the game sends that state and goes on from it, a manual map run in it coming back as D-96 and D-212 give; after a sign-in to another account the state is dropped and the game loads that account's saved game state.

The memory of the saves whose outcome the game does not know (D-209) stays and goes with that state: after a sign-in to the same account the game still finds its own save on the server, and after a sign-in to another account the memory is dropped. It is dropped as well when the kept state does not load whole, so that the new or the carried game takes no save on the server for its own and the server's saved game state wins. An answer that there is no session to the fetch D-209 makes to compare is taken as that answer to the save.

- **Scope:** browser-view

### D-212 — How does a manual map run come back from a loaded saved game state?

A manual map run of a loaded saved game state that goes on comes back at the game minute of the save, paused, with the pace of the save, and the player resumes it with „Wznów”; one that ended in a completion or in the character's death comes back with its screen after its end, with „Restart”, „Zakończ” and the copy open to editing as D-62, D-132 and D-173 give, and with the end-of-run window (D-368) open again, holding all it held but „Ostatnie minuty”, which stand only where the chronicle holds the entries (D-339), and the screen the page opens on is the one D-96 gives. No time that passed between the save and the load advances it, the computing of time away included.

- **Scope:** simulation, browser-view

### D-386 — Which game states does the load of a saved game state admit?

The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards. The one exception is a game state with a death not yet settled, which the functions that pass game time give and the load refuses, and which is settled before the browser view holds or saves it (D-221). A moment of real time that the game state stores, the save time and the moment the next spent use of the account's resurrection returns, is a safe integer of milliseconds of any sign, which the load takes without comparing it with any clock; the function that stamps a save time, the function that settles a death and the function that settles the first completion of a map refuse a moment that is no safe integer with a RangeError, and the last two read no moment where there is nothing to settle.

The moment the game was made (D-04) is a moment the game state stores too, which the load takes as a safe integer of milliseconds of any sign without comparing it with any clock, and the load takes the content revision of each program (D-442) as any safe integer from 0, comparing it with nothing, and the function that makes a new game refuses a moment that is no safe integer with a RangeError.

A saved game state holds the uses of the account's resurrection as the count spent and not yet returned at the moment of the save, with the moment the next one returns, and the settlement of a death that spent a use holds the uses spent after that death. Uses spent above the number of uses in the balance data, in the team or in the settlement of a death, leave none to spend and make no refusal of the load, so a saved game state stays loadable whatever the number of uses the data give.

The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted.

- **Scope:** simulation

### D-399 — Which saved game state does the server keep beside the current one?

The server keeps for every account, with the previous-save privilege (D-400) or without it, at most one previous save: the saved game state that an accepted save of a higher version (D-210), an accepted save marked as one that replaces the stored game by another game (D-204) or a reset of the whole game (D-402) replaced, a later move replacing the previous save an earlier one left. The previous save is a saved game state of the same form as the current one, with the version, the revision and the game as the server stored them, held to the limit of D-104 and removed only with its account, and the server computes nothing of it (D-07). No other act writes it — not an unmarked save of the same version as the stored one, a first save, a save the server refuses, the blocking or unblocking of the account, the granting or revoking of the privilege or a load — and the load of the game never reads it, so the game loads the saved game state of D-204 alone.

An accepted save so marked — the first after a refused load, a carried game included (D-206, D-213), after a restore (D-544) or after a reset of a part of the game (D-402) — moves the stored saved game state into the previous save whatever the version of either, in the transaction that writes the save, the server knowing the save by its mark alone and reading nothing of the game.

- **Scope:** account-server, simulation

### D-400 — What is the previous-save privilege and who gives it?

The previous-save privilege is a flag on the player account, off when the account is created, which the operator grants and revokes, naming the account by its email address normalized as at login, with the command `account-previous-save` run in the `loop2` container as D-137 gives for the block — the command reports that the privilege was granted or revoked, that the account already was in the state asked for, or that no account has that address, and changes nothing when it refuses — and only a human runs it on the server. One flag covers restoring the previous save (D-544) and „Zacznij od nowa” (D-402), and the server reads it in the request: `GET /api/previous-saved-game` and `POST /api/saved-game-reset` answer JSON 403 with the code `previous-save-forbidden` to a signed-in account without it, whatever its previous save holds. The answers that carry the account — `GET /api/account`, the login and the registration — hold the flag as the boolean `previousSaveAllowed` and nothing of the previous save, so the page shows no control for the privilege and sends no request for the previous save or the reset where the flag is false.

An account with the owner role (D-410) also grants and revokes the privilege of any account, an account with the owner role included, from the owner panel, by `POST /api/owner/grant-previous-save` and `POST /api/owner/revoke-previous-save` with the account's email address in the body, which the server answers only to a valid session of such an account, with the answers `granted`, `already-granted`, `revoked` or `not-granted` and JSON 404 with the code `unknown-account` where no account has that address, and which change nothing when they refuse; a grant or a revoke through the panel, like through the command, ends no session and stops no link, and the command stays beside the panel. The address in the body of those routes is normalized as at login, and an address written as no address is the address of no account.

The carrying of a saved game state (D-206, D-213) needs no privilege and serves every player. In the browser one function of the account answers whether „Zacznij od nowa” and „Przywróć poprzedni zapis” are offered, and on the server one function answers it from the flag, so that opening both to every account changes one place on each side. The save of a restored game and that of a reset of a part of the game reach the server as marked saves (D-399), which it takes from any account for that account alone.

- **Scope:** account-server, browser-view, deployment, agent-workflow

### D-402 — How does an account with the privilege start the game anew, in whole or in part?

An account with the previous-save privilege has on the screen Programy the control „Zacznij od nowa”, which opens a window with the fields „Postacie”, „Skrzynka”, „Mapy”, „Odkrycia” and „Programy” and the shortcut „Wszystko”, which ticks all five and which all five ticked by hand equal; „Odkrycia” ticks and locks „Postacie”, and the window says why. The window says before the confirmation what vanishes, that the present game goes to the place of the previous save, from which it can be restored (D-544), and that a previous save already there is replaced. The click that opens the window changes nothing, with no field ticked the window cannot be confirmed, and an account without the privilege has no such control.

„Postacie” takes the characters with their practice, branches, gear and loops and the manual map run with its backpack, and brings the resurrection back in full; „Skrzynka” empties the chest and leaves worn gear, the map run and the loops; „Mapy” leaves open the maps a new game opens, makes the characters forget which maps they completed and closes the map run and the loops as D-546 gives; „Odkrycia” brings the Understanding back to that of a new game; „Programy” leaves one empty map program, the map run and the loops going on with their copies. „Mapy” acts before „Skrzynka”, so with both the backpacks are lost, and with „Mapy” alone what does not fit in the chest is, and the window says so. „Wszystko” gives a new game, its hints from the start, while every other scope keeps the moment the game was made, the hints shown, the pace and the counters of numbers.

After the confirmation the page saves the present game first, the game standing still from then on as D-207 gives, with the control disabled and „Wyloguj” not pressable, and where that save does not succeed, nothing is reset, the game goes on and one sentence says so. A reset of a part then makes the next game from the state just saved, at the revision that save was given, and saves it at once with the mark of D-204, one sentence above it saying that the previous game waits as the previous save. That sentence names as well the program kept from the copy of a map run, and what did not fit in the chest is named in a notice of its own above the game, which stands as D-286 gives (D-546).

For „Wszystko” the page then sends `POST /api/saved-game-reset`, and the server, in one transaction that reads the account's blocked state, its privilege and its saved game state, moves the saved game state to the previous save (D-399) and leaves the account with none, answering 204 also where there was nothing to move. On 204 the page replaces the game with a new one built as for an account with no saved game state, revision 0 and no save sent at once, with one sentence above it that the game starts anew and the previous game waits as the previous save; D-209 is unchanged, so a save of the old game that reaches the server later, based on a revision other than 0, is refused.

Where an error that no code of the game handled came first (D-323), a reset that succeeds closes the game that stood, with its saving, and builds none, so the page shows the waiting screen with the sentence of the failure alone. An outcome of the saver of the game a reset built is not held for the logout of the old game, which may still wait for its answer.

- **Scope:** account-server, browser-view

### D-1011 — What does a reset of the game do to the camp?

Of the camp, „Skrzynka” of a reset (D-402) takes every „Zostaw co najmniej” (D-1008), „Postacie” the work of the characters there with its report (D-1009), and „Mapy” that report alone. The campfire of the camp burns on through every scope but „Wszystko”.

- **Scope:** simulation

### D-544 — How does an account with the privilege bring its previous save back?

„Przywróć poprzedni zapis” on the screen Programy, which stands always for an account with the previous-save privilege (D-400) and for no other, swaps the present game and the previous save: the previous save becomes the game and the present game the previous save. It asks first „Obecna gra i poprzedni zapis zamienią się miejscami. Jeśli poprzedni zapis jest ze starszej wersji, jego wyprawy i pętle się zakończą.”, and nothing is sent before the player confirms. Every reset (D-402) puts the present game in the place of the previous save, so a restore takes the reset back.

After the confirmation the page saves the present game, which stands still from then on as D-207 gives, with „Wyloguj” not pressable, fetches the previous save with `GET /api/previous-saved-game` and opens it as any saved game state is opened: by the load, or, where the load refuses it, by the reader of D-206. It then saves the opened game at once, at the revision the first save was given and with the mark of D-204, so that the server puts the game before the restore in the place of the previous save (D-399). The restored game takes the moment of the restore as the moment it was made (D-04), stands under the notice of D-96 where it was carried and under none where the load took it, and then goes on as every loaded game does.

Where the first save does not succeed, there is no previous save, it cannot be fetched, or it is one that D-206 discards whole, nothing changes, the game goes on and one sentence says which it was, for the last that this version of the game cannot read it. An error of the code while the previous save is opened leaves the present game standing too, sends nothing, writes the line of a load failure to the console and says that the previous save could not be loaded.

- **Scope:** browser-view, simulation, account-server

### D-545 — When does a carried character lose the branches it bought?

The tree of a skill of a carried character (D-206) comes back empty, its points given back, only where today's data no longer allow every rank the character bought in it: a bought branch is not in the data or belongs to another skill, holds more ranks than the data give it, or belongs to a tier the character's practice does not reach, or all the ranks bought in the tree cost more points than that practice has earned. The practice is counted with what the carrying pays (D-546), a branch that only took another identifier stays bought (D-549), and the notice names each emptied tree with its character (D-96). In every other case, a change of a number of the tree or a new branch among them, the tree stays bought whole.

- **Scope:** simulation

### D-546 — What becomes of the map run and the loops of a game that is carried or reset?

The manual map run and the earning loops of a carried game (D-206) end: every character gets its gear back as at the end of a map run, the contents of each backpack go to the chest as far as it has room, whatever the trip plan and the map's exit cap give, and each loop pays the practice waiting in it, that of its map run going on included, while the practice of a manual map run going on and the loops' time since the last save are lost. A manual map run that had already ended in a completion or a death gives nothing back a second time, and a completion or a death not yet settled is settled first, at the moment of the carrying. „Mapy” of a reset (D-402) closes the map run and the loops in the same way.

The chest takes first the gear that finds no place on a character, then the backpack of the manual map run, then those of the loops in the order of the characters; what does not fit is lost and named, and a chest over its capacity takes nothing and loses nothing (D-386). An outing of a character that was itself lost gives its gear and its backpack to the chest and pays no practice, and an outing whose own data cannot be read gives what can be read of it and ends. A manual map run whose end cannot be read is the exception: it gives nothing back, since it may have ended, and what it held that no character wears is named as lost.

Where the copy of the closed manual map run holds unsaved changes by the game's own measure (D-171, D-168), the game keeps it as a new program at the end of the list, named as D-169 gives, at the content revision 0; its program stays untouched, it is assigned to no character, and the notice or the sentence above the game names it. A reset with „Mapy” or „Postacie” keeps such a copy too, unless „Programy” goes with it, which takes the copy with the programs, and the window of the reset says which of the two happens where there are unsaved changes. A copy that cannot be read is lost and named (D-96).

- **Scope:** simulation, browser-view

### D-548 — What does the carrying of a saved game state add to what the player and a character know?

Carrying adds to the Understanding of the document what a new game holds from its start and what follows from the held itself, again until nothing new comes: a character skill tree, where the Understanding holds a pair of verb and target that the tree grows and the data give the tree no event of its own, and an entry whose event in the data is itself the discovery of an entry held — a tree discovered, a creature that attacks, an archetype met or an item that lies on a tile. It adds as well the archetype of every carried character and the tree of every skill in which such a character has practice or ranks. Any other event is one of play, which carrying never supposes, so it adds nothing, and what carrying adds counts on the screen Wiedza as not yet seen (D-531).

An attack of any creature (D-128) is such an event of an entry too, and any creature the Understanding holds proves it. Where the data give an entry more than one revealing event (D-128), one of them that is such an event is enough for carrying to add the entry.

The crafting of one named item is such an event of an entry too: an action held that the data reveal by that crafting proves that the player crafted the item, so carrying adds also what the same crafting reveals, as a held „Odnów” proves a crafted club and brings „Zaklnij płomykiem” (D-121). An action that the data reveal by the crafting of any item of a list proves no item of it, and an item held proves no crafting.

A carried character holds every skill its archetype teaches today, one its document lacks with practice 0, and a skill its archetype no longer teaches is lost and named (D-96).

- **Scope:** simulation

### D-549 — Where does the name of an element that left the game's data stay?

An identifier of an action, a condition, a connective, a place of the gear, an item, a character skill, a branch, a map, a creature or an archetype that leaves the game's data leaves an entry in `src/browser/sim/data/former-names.ts`, in the table of its catalogue, which says either that it was removed, with its former name as the player read it — for an action or a condition its label alone — or which identifier took its place. The reader of D-206 takes an element with such a successor as that successor, following entry after entry to today's data or to a removal, names a removed one by its former name, and names one with no entry by its identifier. A successor of a condition may name a direction beside the identifier that took its place, and the reader then takes the element as that condition in that direction.

A register in the tests lists every identifier each of those catalogues has held since version 24 of the saved game state, and the tests fail for a listed identifier that stands neither in the data nor in an entry, for an identifier of the data that is not listed, for an entry of an identifier that is still in the data or is not listed, and for a chain of entries that runs in a circle or ends in neither the data nor a removal.

- **Scope:** simulation

### D-563 — What does a player read of the making the mage gives up when a game is carried?

A game carried (D-206) from a version whose data hold „Wytwarzanie prostych narzędzi” loses the practice of that character skill and the branches bought in it, and the notice of D-96 names the skill among the lost things once for each mage that had practice in it, as „Przepadło: umiejętność Wytwarzanie prostych narzędzi (Mag Jan).” The things such a mage made stay.

The last sentence of the notice of such a game, standing only where a program of the player's list holds a rule „Wytwórz” of a thing the craftsman alone makes or a rule „Napraw”, reads „Broń, narzędzia i ubrania robi i naprawia teraz rzemieślnik. Mag pominie te reguły w programach: {nazwy}.” and names every such program.

- **Scope:** browser-view · simulation

### D-27 — Where do the game's icons come from?

The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose, kept in `assets/icons/` outside the directory the account and save server serves and copied into that directory when the application is built. An icon file holds nothing that runs and refers to nothing outside itself. A section of credits, folded and opened with one click, stands on the login card as its last part, and the same section opens on Siedziba in a window over the screen (D-40) from the link „Autorzy grafiki”, the last thing of that screen; it credits each icon from game-icons.net with its title as game-icons.net gives it, its author, its page on game-icons.net and its licence, and says how the icon file differs from its source, and an own drawing has no credit.

On the login card the section of credits stands folded under the row of its collapser (D-500), whose caption reads „Autorzy grafiki”. The window of the credits stands in the middle of the screen in the computer layout, its list scrolling in it where the list is longer than the window, and in the phone layout it is a sheet that slides in from the bottom of the screen, as the details of an item of the chest are (D-503); it closes with „✕”, with a click outside it and with Escape.

- **Scope:** browser-view, build-tools, simulation

### D-271 — Where do the scene's pictures come from?

The game's own drawings are the source of its pictures: the characters, what they wear, the creatures, the plants and the things, drawn in the spirit of the pictures of the pack Pixel Crawler and traced from no picture of a pack. A picture of the one pack the game still uses, Pixel Crawler, stays until the human chooses the own drawing that takes its place from variants shown in motion beside it, and no further pack comes in.

Every picture is kept in `assets/sprites/` outside the directory the account and save server serves and copied into it when the application is built. A sprite file holds pixels alone. The game credits each pack whose licence asks for a credit as long as a picture of that pack, or one altered from it, stands in the game.

The picture of each region on the screen Mapy and at the top of the page of a map, the clearing of Siedziba with its chest, one still picture whatever it holds, and the picture behind the login card stay as they are, composed of the pictures of Pixel Crawler, save the campfire behind the login card, which is the one the scene draws in full flame, dimmed with the rest of the picture, the regions differing by their pictures and Pustkowie standing on dry ground.

The landscapes of the scene, that of the forest (D-314) aside, are the game's own drawings, drawn in the spirit of the pictures of the pack Pixel Crawler and traced from no picture of a pack, and kept in `assets/sprites/` as the other sprites are. The landscape of the forest is composed of trees and a tile of snow that the predecessor game, loop, cut from Pixel Crawler, until the human chooses the own drawings that take their place (D-415).

The view may draw without a picture file only what has no drawing of its own — light, weather, the sky in one flat colour, specks and the frost — while a character, a creature or a thing comes from a file. The colour of an effect stands out from the ground it stands on, the outline or the fill of the frost by at least 3:1 against the ground it lies on.

- **Scope:** browser-view · build-tools · deployment

### D-601 — Where do the variants of a drawing wait, and when do they go?

Until the human chooses, the variants of a drawing stand in `assets/sprite-variants/`, outside `assets/sprites/`, and the present drawing stays in the game.

The change that brings the chosen variant into the game removes the variants not chosen from the repository. Where none convinces the human, the present drawing stays, and the variants go once the human says none is wanted.

The variants `a`, `b` and `c` of the forest are the exception: the map Las keeps its present forest, and the three stay in `assets/sprite-variants/` for future maps.

- **Scope:** browser-view · build-tools

### D-438 — May the progression require the player's absence?

The progression never requires the player's absence: time away gives progress and additional things, and each next map can be solved with what the maps before it gave — practice, items, a better program — with no wait for an earning loop to gather more.

The maps before a map are those that stand before it in the order of the rows of the game maps' data, whether they open it or not. The character that the balance instrument builds for a map from what those maps gave also holds the passive branches, those that open no action, that its reference program names, bought from its practice as far as the practice goes. That character wears the gear the program names, put on from the stock brought out of those maps, with no piece added that the stock lacks.

In one measurement of the balance instrument in its mode `progression`, a map can be solved where its best reference program, played with the character built from what the maps before it gave, solves at least one of the seeds 1 to 500. A map's best reference program is the one that solves the largest share of the map runs measured among the reference programs written for that map or for a map that stands before it in the order of the rows of the game maps' data, the map a program is written for being the one the file of the reference programs names beside it, the first map in the order of the data that the program was written or needed for (D-427).

What the maps before a map gave holds also the pieces that a character of an archetype met on one of those maps makes from what they gave, so the balance instrument measures a map with such pieces in its stock beside what those maps brought out. Where it measures a map with a character of that archetype itself, the pieces that character makes from what the maps before gave count there too, though the archetype is met on that map or on a later one; and where no map before the measured one lays stone, that character enters it with one stone for its flint.

The character that measures a map has its practice only from those maps before it that were measured with a character of the same archetype. The stock of a map measured only with characters of other archetypes than the mage does not count for a map measured with the mage, save a material that the game's data mark as taken by extraction alone and the pieces made from it, directly or through other pieces. These count on every map measured with the mage save those whose data say that they do not: Las — wataha, Las — matecznik, Las — jar, Martwa strefa and every rung that grows from them say so, and no other map does.

- **Scope:** simulation · balance-tools

### D-51 — What team does a new game start with?

A new game starts with an empty team, and the player creates the first character in the headquarters before sending any character to a game map.

- **Scope:** simulation, browser-view

### D-52 — What name and what archetype does the player give a character?

A character has a name, which the player types when creating it; a name that is empty, also once the white space at its start and end is trimmed, creates no character, and two characters may bear the same name.

The player picks the archetype of a new character among those the Understanding holds (D-541). Where it holds more than one, the open tile „+ nowa postać” (D-502) holds a pick with one cell for each, with its icon and its name, in the order in which they entered the Understanding, the first of them picked each time the tile opens; where it holds one, the tile shows the icon and the name of that archetype with no pick.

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

Food that a character with „Ciepły posiłek” finishes eating on a tile whose campfire burns at that moment slows the cooling of its body by 50 % for 60 game minutes, wherever it goes, and those 50 percent add to the insulation of the worn clothing under the same cap. Another such meal sets the 60 minutes anew and adds nothing more, and the meal ends with the map run.

Worn clothing enchanted with „ciepło” (D-791) warms the body by 0.1 °C in each game minute outside combat among the first 60 of the map run, 90 where the mage that enchanted it held „Dłuższe ciepło” (D-793), counted from the start of the map run, so that taking the piece off and putting it on again renews nothing. The warmth of two such pieces is not added together, the one that lasts longer giving it, and is not added to that of Otulina, whose minutes pass as they do without it.

A burning furnace warms the character on its tile by 0.5 °C in each game minute outside combat, together with a campfire that burns there, and its embers warm nothing (D-995). „Ciepły posiłek” works at a burning campfire alone and not at a furnace.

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

After a character's death the screen stays on the state of the game minute of death and time stands still for that map run, the end-of-run window D-368 gives opens of itself over the screen, its header included and the menu bar not, and the player has „Restart”, which starts the map run again with the same seed from game minute zero, and „Zakończ”, which returns to the screen D-53 gives, in the window and, with the window closed, in the header. After a character's death the switch of the pace is gone together with „Pauza”.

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

After the text of the plaque stands the sign „ⓘ”, which says that the plaque can be clicked and which a reader of the screen skips, beside that text and no part of it. The explanation closes with a second click or touch on the plaque, with a click or a touch outside it and with Escape, and has no „✕”. The plaque is the explanation button (D-44).

The tile of a character in the card „Wyślij na wyprawę” of the page of a map (D-329) shows, from the character's creation, „wskrzeszenia {u} z {c}” after its state, as „W obozie · wskrzeszenia 3 z 3”, in `text-secondary` while a use is left and in `danger` at zero uses. Those two roles hold on a tile that takes a pick; on a tile that takes no pick (D-505) the whole line of where the character is, „wskrzeszenia {u} z {c}” included, stands in `text-disabled`, as every text of that tile does, at zero uses too.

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

That cooling is the one of a body with no warm meal either (D-58).

- **Scope:** simulation

### D-1005 — In what state of body does a character enter a map run?

A character enters every map run with full satiety, body temperature and health, whatever its state at the camp was.

- **Scope:** simulation

### D-1010 — With what satiety and nature energy does a character come back to the camp?

A character comes back from a manual map run that is closed as completed, by „Zakończ”, a reset (D-402) or a carried game (D-206) of a saved game state that holds a camp, with the satiety and nature energy at the end of that run, and from an earning loop with those at the end of its last completed map run. Where it has no such end, as after a death or „Zakończ” before the end of a map run, it comes back with those it left the camp with. A game carried from a saved game state with no camp, of a version before it, starts every character at the camp full.

- **Scope:** simulation

### D-63 — How does a character light a campfire or a thing to light?

A mage lights a campfire and a thing to light, such as a stick, with the spell Płomyk: the actions „Zapal — ognisko” and „Zapal — {rzecz}”, whose targets are the things to light of the game's data, ordinary actions of the character carried out outside combat, whose price is the pieces they use, the sticks of a campfire or the piece of the target, and nature energy. The pieces and the nature energy leave together when the lighting finishes, and a lighting an attack interrupts takes neither. With the bought branch „Czysty płomień”, „Zapal — ognisko” requires and consumes no sticks and costs the nature energy of ordinary lighting.

- **Scope:** simulation

### D-64 — What does the backpack's cap count, and what sets its height?

The backpack's cap counts the pieces of all items together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn. Carrying capacity is 15 pieces, and the character skill trees have no branch that raises it.

- **Scope:** simulation, browser-view

### D-65 — What does a full backpack do to gathering?

A character carries out a gathering while its backpack holds fewer pieces than its cap; with the backpack full, the program passes over a program rule that gathers and picks a later one, as for any action of the character not feasible then.

- **Scope:** simulation

### D-66 — What does a missed gathering do?

A gathering may miss, and a missed gathering leaves the tile's stock as it was and puts no piece into the backpack.

- **Scope:** simulation

### D-67 — How does a tile's stock renew?

A tile holding fewer pieces of a resource than its starting stock gains one piece of it in each game minute of the map run that is a whole multiple of the resource's time to renew one piece, given in the game map's data and counted from the map run's game minute zero, up to its starting stock.

- **Scope:** simulation

### D-68 — What becomes of a campfire that burns out?

A campfire that burns out stays on its tile, extinguished, and can be lit again.

It stays so until the character takes it apart: „Rozbierz — ognisko”, which the bought branch „Rozbiórka” opens, takes from the tile of the character a campfire that does not burn, burnt out or not yet lit, in 10 game minutes and using nothing up. The campfire is then gone and 3 sticks come into the backpack, those with no room being lost with no entry of the chronicle.

- **Scope:** simulation

### D-69 — How much does feeding add to a burning campfire?

Each feeding of a campfire burning at the feeding's start adds, at the feeding's end, its minutes of burning to those the campfire has left then, however many those are, zero included, so a campfire that burnt out during the feeding burns again.

- **Scope:** simulation

### D-70 — How does the browser view show a campfire?

A campfire shows on the drawing of the game map as an icon on its tile, one icon for a burning campfire and one for an extinguished one, and its minutes left stand in the tile's row of the list of revealed tiles.

- **Scope:** browser-view

### D-72 — Where does a character craft a campfire and light a thing to light?

A character crafts a campfire and lights a stick on a revealed tile, as it gathers; on a tile not yet revealed, the program passes over a program rule that crafts a campfire or lights a stick. Every thing to light is lit on a revealed tile alone, as the stick is: on a tile not yet revealed, the program passes over a program rule with „Zapal — {rzecz}” or „Skrzesaj — {rzecz}”.

- **Scope:** simulation

### D-373 — How does the flame of the campfire show how long the fire has left?

A burning campfire in the scene shows its full flame while it has more than 20 minutes of burning left and a smaller flame in its last 20 minutes: the same flame on the same stones, made from the frames of the full flame in its colours, in the same number of frames and at the same beat, from a sprite file of its own, while the file and the 20 minutes stand in the scene's data. An extinguished campfire stays as D-316 gives it.

- **Scope:** browser-view · simulation

### D-444 — How do the game's data tell an item from a resource?

Every item of the game has a row in the items' data, which holds its properties and its words — its name, the gender of its name (masculine, feminine, neuter or plural), the accusative and the instrumental of its name, the plural forms of its name, its icon, the title of its icon and its description — and a resource is an item that some game map holds on its tiles: the resources' data hold one row for each such item, under the item's identifier, and none for an item no game map holds, such as the bandage. An item that is a resource takes its words from its resource row, so that no word stands twice, and gathering a resource gives pieces of the item of the same identifier. A thing's description is one of its words, so an item that is a resource takes its description from its resource row, as it takes its name, the forms of its name and its icon.

- **Scope:** simulation · browser-view

### D-484 — What does „Wyrzuć — {rzecz}” do?

„Wyrzuć — {rzecz}” is an ordinary action of the character, carried out outside combat, that takes 1 game minute and takes one piece of its item out of the backpack, never out of the gear. The piece is lost: it is left on no tile and goes into no chest. Where the backpack holds no piece of the item, the program passes over a rule with „Wyrzuć — {rzecz}” and picks a later one.

On a map that asks for pieces made or extracted there (D-136), „Wyrzuć — {rzecz}” takes a piece that does not count before one that counts (D-474). Of a counted item, such as the cord or the ore, it and every other action that takes pieces of that item out of the backpack there take those that do not count first.

- **Scope:** simulation

### D-560 — How does a character with no nature energy light a fire?

A character whose archetype has no nature energy lights a campfire and a thing to light with a flint from its backpack, which the craftsman makes, in place of the nature energy the mage's lighting takes (D-63), and the mage lights with nature energy as before. Making a campfire, feeding it and the other actions of the campfire stay open to every archetype whose predispositions hold the skill of the campfire.

The lighting with a flint is two actions of the group „Ogień” (D-290), „Skrzesaj — ognisko” and „Skrzesaj — {rzecz}”, whose targets are the things to light of the game's data. Both grow „Krzesanie ognia”, the fourth character skill of the craftsman, which has a tree of its own.

Both are carried out outside combat, on the tile of the character, and last 5 game minutes, less what the branches of the tree (D-562) and the flint (D-469) take off. Each uses up the pieces that „Zapal” with the same target uses up and one use of the flint; the pieces and the use leave together when the lighting finishes, and a lighting an attack interrupts takes neither. With no flint in the backpack neither is carried out.

„Rozpal — piec” (D-994) is a third action with the flint: it takes one use of it from the backpack, and the minutes of the flint shorten it as they shorten „Skrzesaj — ognisko”. No branch of „Krzesanie ognia” acts on it, and it does not grow that skill (D-479).

The campfire of the camp is lit only by a character that has a skill of lighting it and what the lighting takes, the flint being there one of the chest in place of the backpack. Every character may feed that campfire, the practice going to one that has the skill „Wytwarzanie ogniska”.

- **Scope:** simulation · browser-view

### D-953 — How does the character take ore from the rock, and what does it cost?

The row of a material in the game's data may carry the mark of extraction, which holds everything that taking it asks: the game minutes, the chance to hit, the uses one attempt takes from the pickaxe, the pieces „Rozłup” brings and the fewest uses the pickaxe has left for it. A material with the mark, the ore, is taken by extraction alone: it is a target of „Odłup — {rzecz}” and „Rozłup — {rzecz}” and no target of „Zbierz” or „Obchód”, while the actions and conditions that only seek or count what lies on a tile take it as any other material. The numbers of this decision stand in that mark and are starting values (D-18).

„Odłup — Ruda” is an ordinary action outside combat, carried out on a tile that holds ore with a pickaxe in the main hand and a free place in the backpack. It lasts 15 game minutes, hits with a chance of 70 in 100, drawn from a random generator of its own (D-22), and a hit brings one ore into the backpack. „Rozłup — Ruda” is a second such action, which a branch opens (D-954).

Each finished „Odłup”, a hit or a miss, takes 10 uses from the pickaxe of the main hand; with fewer uses left the attempt goes as any other and the pickaxe breaks after it, leaving the hand. „Rozłup” always breaks the pickaxe. An extraction that an attack interrupts takes no use, brings no ore and draws nothing.

„Odłup” and „Rozłup” grow „Wydobycie”, a character skill among the predispositions of the craftsman alone: a hit and a „Rozłup” add one practice each, whatever the number of pieces, and a miss adds none. No branch of „Zbieranie małych przedmiotów” acts on either.

The pickaxe is a tool kept piece by piece (D-469), made of two stones, one stick and one rope in 40 game minutes, with 30 uses in the data, which chance, the level of its maker and „Wytrzymałe narzędzia” change as they change those of a hatchet. It shortens no action, so its data give no such number. It is held in the main hand and is no weapon (D-456), and neither extraction takes one from the backpack (D-457).

- **Scope:** simulation

### D-994 — How is a furnace lit and kept, and what does work at it ask for?

A furnace stands cold until the craftsman lights it and burns on only while it is fed, and a thing whose recipe names the furnace is made only on the tile of a burning furnace that has at least as many minutes left as the work lasts. The ore goes straight into such a thing, with no iron made of it first. In any other case the work does not start, uses nothing up and names the reason (D-380).

„Rozpal — piec” gives a furnace that does not burn 60 minutes of burning, lasts 5 game minutes and uses up 2 sticks and one use of the flint (D-560). „Dołóż do pieca — {opał}” puts one piece of any fuel of „Zasil” into a burning furnace, lasts as long as „Zasil” and adds the minutes that piece adds to a campfire, with no bound on their sum. A furnace whose minutes run out stands cold on its tile and can be lit again.

No branch of „Krzesanie ognia” or of „Wytwarzanie ogniska” acts at a furnace, and the descriptions of „Rozpal — piec” and of „Dołóż do pieca” tell the player so. A campfire can be made, lit and fed on the tile of a furnace. These numbers stand in the game's data and are starting values (D-18).

The condition „Czas palenia pieca” reads from any tile the minutes of burning the furnace of the map has left, 0 for a cold one, for embers (D-995) and for a map with none, and takes the numbers of „Czas palenia ogniska” (D-376). „Piec tutaj” reads whether the furnace stands on the tile of the character.

- **Scope:** simulation · browser-view

### D-175 — What does a mage pay for spells with?

Each spell costs the mage nature energy, which comes back by itself only while the mage is well fed; empty nature energy closes the spells and takes no health. A character without nature energy has no spells and pays nothing for them, and in its map run the condition „Energia natury” never holds, whatever number it asks for, while the condition stays in its repertoire.

- **Scope:** simulation

### D-176 — With how much nature energy does a mage start a map run?

A mage starts every map run, a new one and one started by „Restart”, with its nature energy at the cap.

- **Scope:** simulation

### D-177 — What does too little nature energy do to a spell?

A mage carries out a spell while its nature energy reaches the spell's price in the game's data, and the energy leaves when the spell takes place; with less, the program passes over a program rule with that spell and picks a later one, as for any action of the character not feasible then, and the rule stays in the program, naming „brak energii natury: {ma} z {trzeba}”.

- **Scope:** simulation

### D-178 — What does the body row show of a mage's nature energy?

The body row ends with „Energia natury {n}”, the mage's nature energy cut down to a whole number, from game minute zero, in the role `text-strong` at every value of the energy, zero included. Its cell stands as the other cells of the body row do (D-337): the name „Energia natury” at its left and the number at its right, under them a white bar, full at the cap of the energy (D-40), and on a click the explanation of the energy (D-450). The cell stands only for a character whose archetype has nature energy, as the archetype's data say, and the body row of any other character ends without it.

- **Scope:** browser-view

### D-191 — How does a character skill grow?

A character skill grows by practice, which counts only its actions that ended in effect, and is never bought. A character skill has one practice counter and one curve, and what is saved of it is its practice and the ranks of branches bought, its level, free points and every effect being computed from these two. Each level gives points that buy ranks of branches of its own tree, at prices that differ from branch to branch, and each next level needs more practice than the one before.

- **Scope:** simulation · browser-view

### D-192 — What describes a character?

A character is described by traits, character skills and the predispositions of its archetype. A number that acts in one action only belongs to the tree of that action's character skill, never to a trait.

- **Scope:** simulation · browser-view

### D-193 — When and how much practice does an action add?

An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles. Eating has its effect when the food is eaten, even at full satiety; a dodge has its effect when it removes some damage from an enemy strike, counted in the turn of that strike.

- **Scope:** simulation

### D-194 — When does a manual map run pay its practice to its character?

A manual map run holds the practice it gathers separately by character skill and pays all of it once to the character making the run in the game minute of that character's first completion of its map (D-489), while a manual run of a map that character has already completed keeps its practice with the run. A run cut short by „Restart” or „Zakończ” before completion leaves the character’s practice and bought ranks as they were.

- **Scope:** simulation

### D-195 — When does a character skill tree become known?

A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens, and a tree whose first action the Understanding holds from the start enters with the first finished action of that skill. The band of a discovery names the tree beside the action, as „Odkryto: Zbierz, drzewo umiejętności Zbieranie małych przedmiotów.”, followed by the sentence naming newly discovered conditions when the same game minute reveals one. In a game carried from a saved game state (D-206) a tree enters also as D-548 gives, with no band of a discovery.

A condition that a branch of a tree opens enters the Understanding with the tree, as such an action does.

- **Scope:** simulation · browser-view

### D-196 — Which branch actions does the program editor offer outside a map run?

Outside a map run the program editor offers the repertoire computed from the Understanding through the predispositions of every archetype the Understanding holds, all of them together; bought branches contribute no actions to that editor's offer. During a map run, a manual map run that waits in a pause and one that has ended and waits for „Restart” or „Zakończ” included, both the copy editor and the saved-program editor of Programy use the repertoire of the map run's character, including the branches it had bought at the start of that map run.

The same holds of a condition that a branch opens.

- **Scope:** simulation · browser-view

### D-197 — What does the gathering branch Obchód do?

The gathering tree has the branch „Obchód”, which opens „Obchód — {zasób}”: a guaranteed batch of the chosen resource from the current tile, up to the amount in the data, the tile’s remaining stock and the backpack’s remaining capacity. „Pełna garść” likewise takes no more pieces than remain on the tile or fit in the backpack.

- **Scope:** simulation

### D-198 — What does the exploration branch Zwiad do?

With the bought branch „Zwiad”, exploration reveals the current tile and its neighbours together, while still requiring the current tile to be unrevealed. Items on all tiles revealed in that game minute enter the Understanding together in its discovery pause.

- **Scope:** simulation · browser-view

### D-199 — What does the screen Postać show of character skills?

The screen Postać shows the tab „Umiejętności” after a tree is known, with „{k} pkt do wydania” under its name in `accent` while the character has points to spend and the number of its known trees otherwise, as „4 drzewa”, and before the first known tree the tab is absent. Each known tree stands as a row in columns: its name, „poziom {p}”, a bar of its practice up to its next threshold with „{wprawa} / {próg}”, or after its last threshold a full bar with „najwyższy”, and „{k} pkt” only where it has points to spend; right after the name, in the role `text`, stands „+{n} pkt czeka w pętli” where the practice waiting in the character's earning loop, the practice „Odbierz” would pay at that moment, gives the tree {n} new points to spend. The trees stand folded, a click on the row of a tree or the keyboard opens it, and each entering of the screen starts with the trees folded; the row of a tree starts with its collapser (D-500), at which the keyboard stops.

In the phone layout the row of a tree leaves out the level, the numbers of the practice and the points, and sets the bar under the name.

The branches of an open tree stand as tiles in tiers, one tier after another from the lowest, each under the heading „od poziomu {n}” with the level of the tier (D-496), and a tier that the character's level of the skill does not reach is greyed with that heading as its reason, the „Kup” of its branches disabled (D-494). Within a tier the tiles stand side by side, as many as the area holds, and one under another in the phone layout, and a tile gives the branch's name, its ranks bought and not bought as dots, such as ●●○, its description from data, „teraz → po kupnie” at a numerical branch, its price, „Kup”, disabled also where points are insufficient, all ranks are bought or the game refuses a purchase (D-200), and „Cofnij”. „Cofnij”, which takes back the last bought rank of the branch (D-492), is an ordinary button beside „Kup”, standing at every branch and disabled at a branch with no bought rank and wherever the game refuses a purchase (D-200).

A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values. A fully bought branch keeps its present value if numerical and omits the next value and price. A unit after a number that inflects takes its Polish form by the value shown, „1 cios”, „4 ciosy”, „6 ciosów”, „3 obrażenia”, „5 obrażeń”, the forms standing in the data of the branch, and a unit that does not inflect, such as „min” or „energii natury”, stays one form.

The preview of „Szybki posiłek” and of „Wprawne krzesanie” writes „do ” before a value above 0, as „do 3 min skrócenia”, and the value with no rank bought as „0 min skrócenia”.

„Długi krok”, „Wprawny krok”, „Mocniejszy cios” and „Dłuższa otulina” preview the change alone, as „teraz 0 obrażeń więcej → po kupnie 2 obrażenia więcej”, since the final number depends on the map, the weapon or another branch.

With „Druga skóra” bought, the tiles of „Dłuższa otulina” and „Trwała otulina” give at every rank „Nic nie dodaje przy „Drugiej skórze”” in place of „teraz → po kupnie”.

„Kup” is the action of its section (D-274).

- **Scope:** browser-view

### D-200 — Where does the player buy a branch rank, and when does it act?

The player buys a branch rank with „Kup” on the screen Postać, at a character in an earning loop too, and the rank acts from that character's next map run, the next map run of that earning loop included, while the map run going on keeps the skills of its start. The player buys so also while a manual map run waits in a pause, or has ended and waits for „Restart” or „Zakończ”, and „Restart” then starts with the skills of the map run it replaces, or, after a death that took the character's practice and ranks, with what the character was left with, so not with a rank bought in that wait; while a manual map run goes on, neither paused nor ended, the game refuses a purchase. The game has no purchase in the map-run view.

- **Scope:** simulation · browser-view

### D-201 — What does the map-run view show of its practice?

Below the body row the map-run view shows a line in the role `text`, „Wprawa w tym przejściu: {umiejętność} +{n} · …”, listing the skills with positive practice gathered in that run. On a manual run of a map its character has already completed, which pays no practice (D-489), the line reads „Wprawa zebrana w tym przejściu, która nie wejdzie do umiejętności: {umiejętność} +{n} · …” in the role `text-secondary` instead. Zero-valued skills and the line at zero are absent, and the positive line remains after death and completion until „Restart” or „Zakończ”.

- **Scope:** browser-view

### D-374 — How short can an action shortened by bought branches or a tool be?

An action shortened by bought branches or by a tool lasts at least one game minute.

- **Scope:** simulation

### D-377 — How fast does a mage's nature energy come back?

In a game minute outside combat in which the mage's satiety, taken after its fall in that minute, is at least 60, the mage's nature energy comes back by 0.5, up to its cap; in a game minute in which satiety after the fall is below 60 it comes back by nothing.

- **Scope:** simulation

### D-378 — Can a program of the closed lists solve Las?

On Las a program built of the closed lists of conditions and actions solves the map, paying nature energy for its lightings, on at least one seed that a test of the simulation names, and the empty program dies there.

- **Scope:** simulation

### D-379 — What are the effects and prices of the branches of the character skills, apart from those that D-497, D-498, D-562, D-581, D-772, D-793 and D-995 give?

Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Wprawne oko” +5 percentage points of the chance of a gathering, prices 1, 1, 1; „Pełna garść” 2 pieces in place of 1 from a successful gathering, price 3; „Obchód” 40 minutes and 12 pieces, price 3; „Oszczędne dorzucanie” +5 minutes of burning from a piece fed to a campfire, prices 1, 1, 2; „Zgrabna konstrukcja” −5 minutes of making a campfire, prices 1, 2, 2; „Szybka ręka” −1 minute of „Zapal — ognisko” and of every „Zapal — {rzecz}”, prices 1, 1, 1; „Czysty płomień”, price 3; „Wprawny krok” −3 minutes of exploring, prices 1, 1, 1; „Długi krok” −2 minutes of each step between tiles, prices 1, 2; „Zwiad”, price 3; „Mocniejszy cios” +2 damage of a blow with any weapon, prices 1, 1, 1, 1; „Cięższy kop” +1 damage of a kick, prices 1, 1; „Zwinny odskok” 1 more taken from a blow by a dodge, price 2; „Szybki posiłek” −1 minute of „Zjedz” with every food, prices 1, 1, 1; „Dłuższa otulina” +20 minutes of Otulina, prices 1, 1; „Tańsza otulina” −5 nature energy of „Otul”, prices 1, 1; „Mocniejsza iskra” +2 damage of „Iskra”, prices 1, 1, 1; „Dalsze wyczucie” +1 step of the radius, prices 1, 2; „Szersze wyczucie” +1 tile revealed at once, prices 1, 2; „Głębsza odnowa” +2 blows given back, prices 1, 1, 1; „Druga skóra”, „Rozbłysk” and „Zawierucha”, price 3 each. These numbers stand in the data of the character skills (D-18).

Each of the branches below gives the effect named too, and its ranks cost the points listed, in order: „Czujny krok” −4 minutes of exploring, price 1; „Zwinne palce” −2 minutes of „Zbierz”, prices 1, 1; „Szybkie dorzucanie” −2 minutes of „Zasil”, prices 1, 1; „Pożywny posiłek” +5 satiety from every food eaten, prices 2, 2; „Trwała otulina” +30 minutes of Otulina, which adds nothing under „Druga skóra”, price 2; „Szybka odnowa” −3 minutes of „Odnów”, prices 2, 3.

Each rank of a branch of „Opatrywanie małych ran” gives the effect below, and the ranks of a branch cost the points listed, in order: „Mocniejszy zwój” +5 health from every item that heals, prices 1, 1, 2; „Wprawna dłoń” −2 minutes of „Opatrz”, prices 1, 1, 2; „Szybkie gojenie” +0.05 health regained by itself in a game minute, prices 2, 3; „Ucisk”, price 1.

- **Scope:** simulation

### D-479 — Which character skill do the making and the use of an item grow?

The making and the use of an item grow the character skill of its kind — food „Jedzenie”, healing „Opatrywanie małych ran”, fuel „Wytwarzanie ogniska” and the use of a weapon „Walka bronią jednoręczną” — and the making of weapons, of tools and of clothing grows three character skills, one for each of these kinds, which stand among the predispositions of the craftsman and not of the mage. The making of the rope, the making of the item that raises the backpack's height (D-64) and the repair of a weapon with a rope grow one of those three skills, as the game's data give, while the mage's spell „Odnów” stays a spell of the mage (D-145).

A skill that grows by an action whatever its target, as „Rzucanie czaru Płomyk” does by a lighting and „Zbieranie małych przedmiotów” by a gathering, grows by it with every item.

The taking apart of a campfire, „Rozbierz — ognisko”, grows „Wytwarzanie ogniska” too.

The making of the pickaxe and of the whetstone and the sharpening of the pickaxe grow „Wytwarzanie narzędzi”, and „Odłup” and „Rozłup” grow „Wydobycie”, a skill among the predispositions of the craftsman and not of the mage (D-953).

Everything done at a furnace — the lighting, the feeding, the making of the sword and the actions the branches of its tree open — grows „Praca przy piecu” alone, a skill among the predispositions of the craftsman and not of the mage (D-995), so the making of the sword, though it is a weapon, does not grow „Wytwarzanie broni”. The use of the sword in a fight grows „Walka bronią jednoręczną”, as that of every weapon does.

- **Scope:** simulation

### D-489 — Whose first completion of a map pays practice?

A map opens for the whole account at its first completion by any of the account's characters, and a manual map run pays its practice to its character at that character's first completion of that map, once for each character and each map. A manual map run of a map its character has already completed pays no practice, whichever character completed the map first.

The page of a map shows, for the character picked in its card „Wyślij na wyprawę” (D-329), whether its completion would still pay practice.

- **Scope:** simulation · browser-view

### D-492 — Can the player take back a bought rank of a branch?

The player takes back the last bought rank of a branch with a control at that branch on the screen Postać, at any moment the game allows the purchase of a rank (D-200), and the character gets back the points that rank cost, at no other cost. A rank taken back stops acting from the character's next map run, as a bought rank starts acting from it.

- **Scope:** simulation · browser-view

### D-493 — Do the points of a character skill buy its whole tree?

The points that all the levels of a character skill give buy less than its whole tree: a character specialises in the branches its player picks, so that two characters of one archetype differ by the branches they bought. The aim is that those points buy about two thirds of the tree.

- **Scope:** simulation

### D-494 — Which branches of its tree may a character buy?

A character buys a rank of a branch only while its level of the branch's character skill reaches the level of the branch's tier, which D-496 gives, and below that level the game refuses the rank as it refuses one that the points do not pay. The level comes from practice and never from the points spent, a skill whose first threshold the practice has not reached standing at level 1, so taking back a rank closes no other branch. A branch that acts on the action of another branch of its tree, as „Tańsza zawierucha” on „Zawierucha”, is bought without that branch and gives nothing until the character holds it.

- **Scope:** simulation · browser-view

### D-495 — What are the curves of practice of the character skills?

The twenty-two character skills give a level and a point at each of these amounts of practice: „Zbieranie małych przedmiotów” at 30, 80, 160, 280, 450, 680 and 980; „Wytwarzanie ogniska” at 20, 55, 110, 190, 300, 450 and 650; „Rzucanie czaru Płomyk” at 2, 6, 14, 30 and 60; „Eksploracja” at 15, 45, 100, 200, 340, 540 and 820; „Walka bronią jednoręczną” at 15, 40, 100, 300, 550 and 870; „Kopanie” at 10, 30, 60 and 105; „Unik przed ciosem” at 4, 15, 35 and 65; „Jedzenie” at 15, 40, 80, 140 and 230; „Opatrywanie małych ran” at 10, 28, 60, 110, 180, 275, 400, 560 and 760; „Wytwarzanie broni” at 3, 8, 15, 25, 40, 60, 85 and 115; „Wytwarzanie narzędzi” at 5, 12, 22, 35, 55, 80, 110, 145 and 185; „Wytwarzanie ubrań” at 3, 8, 15, 25, 40, 60, 85, 115, 150 and 190; „Krzesanie ognia” at 2, 6, 14, 30 and 60; „Rzucanie czaru Otulina” at 5, 15, 35, 80, 140 and 220; „Rzucanie czaru Odnowa” at 5, 15, 35, 80 and 140; „Rzucanie czaru Iskra” at 10, 30, 70, 130 and 220; „Rzucanie czaru Wyczucie” at 10, 30, 70, 130, 220 and 340; „Rzucanie czaru Podmuch”, „Rzucanie czaru Żar” and „Rzucanie czaru Szron” at 5, 15, 30, 55 and 90; „Zaklinanie przedmiotów” at 1, 3, 6, 10, 16 and 24; and „Wydobycie” at 4, 10, 20, 32, 50, 72, 100, 132 and 170. These numbers stand in the data of the character skills (D-18).

„Wytwarzanie broni”, „Wytwarzanie narzędzi” and „Wytwarzanie ubrań” are the three skills of making of the craftsman (D-479), and no other character skill grows by the making of a weapon, a tool or clothing, save „Praca przy piecu” by that of the sword. The making of the rope, of the hide carrier, of the pickaxe and of the whetstone grows „Wytwarzanie narzędzi”, the repair of a weapon „Wytwarzanie broni” and the making of the hide shield „Wytwarzanie ubrań”.

Seven of these skills give a level and a point at two amounts more, in the same data: „Wytwarzanie ogniska” at 900 and 1200; „Jedzenie” at 360 and 540; „Walka bronią jednoręczną” at 1270 and 1760; „Kopanie” at 170 and 260; „Unik przed ciosem” at 110 and 175; „Rzucanie czaru Wyczucie” at 500 and 710; and „Rzucanie czaru Odnowa” at 220 and 325.

A twenty-third character skill, „Praca przy piecu” (D-995), gives a level and a point at 4, 10, 20, 32, 50, 72, 100, 132 and 170, in the same data.

- **Scope:** simulation

### D-496 — At which level of its skill does the tier of each branch open?

Each branch stands in the tier of the level of its character skill given after its name: „Eksploracja” holds „Wprawny krok” 1, „Długi krok” 2, „Zwiad” 5 and „Czujny krok” 7; „Zbieranie małych przedmiotów” „Wprawne oko” 1, „Pełna garść” 4, „Obchód” 4 and „Zwinne palce” 6; „Wytwarzanie ogniska” „Oszczędne dorzucanie” 1, „Zgrabna konstrukcja” 2 and „Szybkie dorzucanie” 6; „Jedzenie” „Szybki posiłek” 1 and „Pożywny posiłek” 4; „Rzucanie czaru Płomyk” „Szybka ręka” 1, „Czysty płomień” 4 and „Tańszy płomyk” 5; „Walka bronią jednoręczną” „Mocniejszy cios” 1 and „Parowanie” 5; „Kopanie” „Cięższy kop” 1 and „Podcięcie” 4; „Unik przed ciosem” „Zwinny odskok” 1 and „Kontra” 4; „Opatrywanie małych ran” „Mocniejszy zwój” 1, „Wprawna dłoń” 1, „Ucisk” 2 and „Szybkie gojenie” 4; „Rzucanie czaru Otulina” „Dłuższa otulina” 1, „Tańsza otulina” 2, „Druga skóra” 4 and „Trwała otulina” 6; „Rzucanie czaru Iskra” „Mocniejsza iskra” 1, „Tańsza iskra” 4 and „Rozbłysk” 5; „Rzucanie czaru Podmuch” „Tańszy podmuch” 1, „Zawierucha” 5 and „Tańsza zawierucha” 6; „Rzucanie czaru Wyczucie” „Dalsze wyczucie” 1, „Szersze wyczucie” 3 and „Tańsze wyczucie” 6; „Rzucanie czaru Odnowa” „Głębsza odnowa” 1 and „Szybka odnowa” 5; „Wytwarzanie broni” „Mocne wiązanie” 1, „Sprawne ręce” 1, „Naprawa” 4 and „Ostra krawędź” 6; „Wytwarzanie narzędzi” „Sprawne ręce” 1, „Wytrzymałe narzędzia” 3, „Ostrzenie” 4 and „Ostrzejsze narzędzia” 5; „Wytwarzanie ubrań” „Sprawne ręce” 1, „Ciepły splot” 2, „Trwałe szwy” 4, „Łatanie” 5 and „Mocna tarcza” 6; „Krzesanie ognia” „Wprawne krzesanie” 1, „Oszczędne krzesanie” 3 and „Sucha hubka” 5; „Rzucanie czaru Żar” „Mocniejszy żar” 1, „Dłuższy żar” 2 and „Podsycenie” 5; and „Rzucanie czaru Szron” „Tańszy szron” 1, „Dłuższy szron” 2 and „Kruchy lód” 5. These levels stand in the data of the character skills (D-18).

Each of the seven branches of D-772 stands in the tier of level 4 of its skill: „Rozbiórka”, „Ciepły posiłek”, „Rzut bronią”, „Kop w łapę”, „Czujność”, „Przywołanie” and „Wielka odnowa”.

„Zaklinanie przedmiotów” holds „Mocniejszy płomyk” 1, „Dłuższe ciepło” 2, „Żar w broni” 3, „Szron w broni” 4 and „Tańsze zaklinanie” 5, in the same data.

„Wydobycie” holds „Pewny cios” 1, „Szybki cios” 1, „Lekka ręka” 3, „Rozłupanie” 4 and „Bogata żyła” 6, in the same data.

„Praca przy piecu” holds „Wprawne kucie” 1, „Oszczędny ogień” 1, „Żar pod popiołem” 3, „Hartowanie” 4 and „Przekucie” 5, in the same data.

- **Scope:** simulation

### D-497 — What do the branches that make Płomyk, Iskra, Podmuch, Zawierucha, Wyczucie, Szron and enchanting cheaper give, and at what prices?

Each rank of a branch below lowers the nature energy of the spell named, never below 0, and the ranks of a branch cost the points listed, in order: „Tańszy płomyk” −3 for „Zapal — ognisko” and for every „Zapal — {rzecz}”, prices 1, 1; „Tańsza iskra” −3 for „Iskra”, prices 1, 1; „Tańszy podmuch” −5 for „Podmuch”, prices 1, 1; „Tańsza zawierucha” −5 for „Zawierucha”, prices 1, 2; „Tańsze wyczucie” −3 for „Wyczuj”, prices 1, 2; „Tańszy szron” −5 for „Szron”, prices 1, 1. „Tańszy płomyk” lowers the price of „Zapal — ognisko” for a character with „Czysty płomień” too, which pays the nature energy of ordinary lighting (D-63), and „Zapal” with no target costs no nature energy. These numbers stand in the data of the character skills (D-18).

„Tańsze zaklinanie” lowers in the same way, by 5 for each rank, the nature energy of each of the four actions „Zaklnij” (D-792), prices 1, 1.

- **Scope:** simulation

### D-498 — What do „Parowanie”, „Podcięcie” and „Kontra” give, and at what prices?

Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Parowanie” −2 damage of the creature's blow that a strike with „Uderz” weakens, prices 2, 3; „Podcięcie” −2 damage of the creature's blow that „Kopnij” weakens, prices 2, 2; „Kontra” +2 damage to the creature at each „Odskocz”, prices 2, 2. These numbers stand in the data of the character skills (D-18), and D-144 gives when the blow is weakened and when a dodge hurts.

- **Scope:** simulation

### D-513 — How does the bar of the practice of a tree on the screen Postać apply the roles of the browser view?

The bar of the practice of a tree on the screen Postać has a darker track and a light fill with no green, as the bar of a requirement that is not met has, its track in `text-disabled`, with a contrast ratio of at least 2:1 against each of `page`, `panel` and `highlight`, the backgrounds it stands on, pairs of its own and a floor of the product that no criterion of WCAG sets, and its fill in `text`, though neither is text, and the points of that tree to spend stand beside it in `text-strong`.

- **Scope:** browser-view

### D-562 — What do the branches of the craftsman's trees of making and of lighting give, and at what prices?

Each rank of a branch of „Wytwarzanie broni” gives the effect below, and the ranks of a branch cost the points listed, in order: „Mocne wiązanie” +5 blows that a weapon the game's data mark for binding withstands, prices 1, 1, 2; „Naprawa”, which opens „Napraw — {rzecz}” (D-145), price 3; „Ostra krawędź” +2 damage of every weapon made save the sword, price 2. No branch of this tree does anything to the sword, whose branches stand in the tree „Praca przy piecu” (D-995, D-996).

„Sprawne ręce” stands in each of the trees of weapons, of tools and of clothing and takes 2 minutes off the making of an item whose making the game's data count to that tree, prices 1, 2.

Each rank of a branch of „Wytwarzanie narzędzi” gives: „Wytrzymałe narzędzia” +5 uses that a hatchet, a flint or a pickaxe withstands, prices 1, 1, 2; „Ostrzenie”, which opens „Naostrz — {narzędzie}” (D-561), price 3; „Ostrzejsze narzędzia” +1 minute by which a hatchet or a flint shortens its action, prices 2, 2. „Ostrzejsze narzędzia” does nothing to a pickaxe, which shortens no action, and none of these branches changes the sharpenings of a whetstone (D-955).

Each rank of a branch of „Wytwarzanie ubrań” gives: „Ciepły splot” +2 percentage points of the insulation of a piece of clothing, prices 1, 1, 2; „Trwałe szwy” +120 minutes that a piece of clothing is worn before it breaks, prices 1, 2; „Łatanie”, which opens „Załataj — {ubranie}” (D-561), price 3; „Mocna tarcza” +5 blows that a shield withstands, price 2.

Each rank of a branch of „Krzesanie ognia” gives: „Wprawne krzesanie” −1 minute of „Skrzesaj — ognisko” and of every „Skrzesaj — {rzecz}”, never below one game minute, prices 1, 1, 1; „Oszczędne krzesanie” +25 percentage points of the chance that a finished „Skrzesaj” takes no use of the flint (D-561), prices 1, 1; „Sucha hubka”, with which „Skrzesaj — ognisko” uses up no sticks, price 3.

„Mocne wiązanie” and „Sprawne ręce” take their targets from the game's data — the mark of binding of an item and the pairs of an action and a target that grow the tree — and not from names of items in the code, so a later item of these trees gets them by a row of data. „Mocne wiązanie” adds its blows to a piece at its making (D-473), and so does every other branch here that raises a number of a piece. These numbers stand in the data of the character skills (D-18).

- **Scope:** simulation

### D-581 — What do the branches of „Rzucanie czaru Żar” and „Rzucanie czaru Szron” give, and at what prices, apart from „Tańszy szron”?

Each rank of a branch below gives the effect named, and the ranks of a branch cost the points listed, in order: „Mocniejszy żar” +1 damage of the burning a turn, prices 1, 1; „Dłuższy żar” +1 turn of the burning, prices 1, 2; „Dłuższy szron” +2 turns of the slowing, prices 1, 2. „Podsycenie” and „Kruchy lód” cost 3 each and give no number: with „Podsycenie”, each „Iskra” that hits a burning creature and does not beat it adds one turn to the burning, with no limit, and with „Kruchy lód”, an „Iskra” that hits a slowed creature deals it 3 more damage, added to the damage of „Iskra” with the bought „Mocniejsza iskra”. These numbers stand in the data of the character skills (D-18).

- **Scope:** simulation

### D-770 — Does every tree of a character skill have a branch that is no number?

Every tree of a character skill has at least one branch that is no number, one that the screen Postać shows with no „teraz → po kupnie” (D-199), after which a program is written otherwise and not only better.

- **Scope:** simulation

### D-772 — What do the branches that are no number give in the seven trees, and at what prices?

Each branch below is no number, has one rank at the price of 3 points and gives what follows its name: „Rozbiórka” of „Wytwarzanie ogniska” opens „Rozbierz — ognisko” (D-68); „Ciepły posiłek” of „Jedzenie” has food eaten at a burning campfire slow the cooling of the body (D-58); „Kop w łapę” of „Kopanie” opens „Kopnij w łapę” (D-771); „Czujność” of „Unik przed ciosem” opens the condition „Czas do możliwej napaści” (D-376); „Rzut bronią” of „Walka bronią jednoręczną” opens „Rzuć — {broń}” (D-774); „Przywołanie” of „Rzucanie czaru Wyczucie” opens „Przywołaj — {jedzenie}” (D-775); and „Wielka odnowa” of „Rzucanie czaru Odnowa” opens the action of the same name (D-773). These prices stand in the data of the character skills (D-18).

- **Scope:** simulation

### D-773 — What does „Wielka odnowa” mend, and at what price?

„Wielka odnowa”, a spell with no target that the bought branch of the same name opens, mends outside combat, in 40 game minutes and for 30 nature energy, both the weapon kept piece by piece in the main hand and the shield in the second hand. Each of the two that has borne more than half of the blows its own piece withstands ends with half of them borne, rounded down, a piece that has borne half or less stays as it is, and one of the two worn by more than half is enough for the spell to be carried out. It mends no clothing, no tool, no stick and no piece that lies in the backpack, in a pocket of the belt or in the chest.

The whole effect comes in the last game minute, and the nature energy leaves with it, so an attack that interrupts the action loses the work done and takes no energy (D-71, D-177). „Głębsza odnowa” and „Szybka odnowa” do not change it. One finished „Wielka odnowa” gives one practice of „Rzucanie czaru Odnowa”, also where it mended both pieces.

„Wielka odnowa” and the enchanting of a piece have each a limit of its own that acts on a map with no attacks too, for „Wielka odnowa” the half of the wear. The time of such an action, or its interruption by an attack, is no such limit.

- **Scope:** simulation

### D-775 — What does „Przywołaj” bring, from where and at what price?

„Przywołaj — {jedzenie}”, a spell outside combat that the bought branch „Przywołanie” opens, brings into the backpack one piece of a food that lies on the map, the berry or the mushroom, and never a stick, a stone or another thing that is no food. It takes the piece from the nearest revealed tile that holds the thing within the radius of „Wyczuj” (D-25), the bought ranks of „Dalsze wyczucie” and the tile of the character included, and of tiles equally near from the one earlier in the list of the map's tiles. It always brings the piece, where a gathering may miss (D-66), and the stock of the tile falls and renews as after a gathering (D-67).

It lasts 5 game minutes and costs 35 nature energy, which leaves when the piece comes, so an attack that interrupts it takes neither energy nor a piece, and „Tańsze wyczucie” does not lower the price. The price stands clearly above the nature energy that one berry gives back, with every rank of „Pożywny posiłek” bought too.

One finished „Przywołaj” gives one practice of „Rzucanie czaru Wyczucie” and none of „Zbieranie małych przedmiotów”.

- **Scope:** simulation

### D-790 — Who enchants a piece of an item?

Enchanting is a character skill among the predispositions of the mage: the mage enchants a piece of an item that the craftsman made, and what the enchantment gives stays with that piece.

- **Scope:** simulation · browser-view

### D-793 — What do the branches of „Zaklinanie przedmiotów” give, and at what prices, apart from „Tańsze zaklinanie”?

Each rank of a branch below gives the effect named, and the ranks of a branch cost the points listed, in order: „Mocniejszy płomyk” 1 more damage that „płomyk” takes off the creature's blow, prices 1, 1; „Dłuższe ciepło” 30 more minutes of the warmth of clothing, price 1. „Żar w broni” and „Szron w broni” cost 2 each and give no number: the first opens „Zaklnij żarem — {broń}” and the second „Zaklnij szronem — {broń}”. These numbers stand in the data of the character skills (D-18).

The mage puts a power into a piece whether or not it can cast the spell of the same name.

- **Scope:** simulation

### D-954 — What do the branches of „Wydobycie” give, at what prices, and what does „Rozłup” do?

„Wydobycie” has a tree of its own, whose levels D-495 gives and whose tiers D-496 gives. Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Pewny cios” +5 percentage points of the chance that „Odłup” hits, prices 1, 1, 2; „Szybki cios” −2 minutes of „Odłup” and of „Rozłup”, prices 1, 1; „Lekka ręka” −2 uses that one „Odłup” takes from the pickaxe, prices 1, 2; „Rozłupanie”, which opens „Rozłup — {rzecz}”, price 2; „Bogata żyła” one piece more from an „Odłup” that hits, price 3. These numbers stand in the data of the character skills (D-18).

„Rozłup — Ruda” lasts as long as „Odłup — Ruda”, draws nothing, always brings two ores into the backpack and always breaks the pickaxe of the main hand. It is carried out only with a pickaxe that has at least 20 uses left, on a tile that holds at least two ores and with at least two free places in the backpack, so that no pickaxe breaks for less. „Pewny cios” and „Bogata żyła” do nothing to it.

Where the tile holds one ore or the backpack has one free place, an „Odłup” that hits brings one ore with „Bogata żyła” too, as „Pełna garść” does at a gathering (D-197).

- **Scope:** simulation

### D-995 — What does the tree „Praca przy piecu” give, and at what prices?

„Praca przy piecu”, a character skill among the predispositions of the craftsman alone that grows as D-479 gives, has a tree of its own, whose levels D-495 gives and whose tiers D-496 gives. Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Wprawne kucie” −4 minutes of the making of the sword and of „Przekuj — miecz”, prices 1, 1, 2; „Oszczędny ogień” +5 minutes of burning from each piece of fuel put into a furnace, the 60 minutes of a lighting staying as they are, prices 1, 1; „Żar pod popiołem”, which opens „Rozdmuchaj — piec”, price 2; „Hartowanie” +5 blows that a sword withstands, added at its making (D-473), prices 1, 2; „Przekucie”, which opens „Przekuj — miecz”, price 3. These numbers stand in the data of the character skills and are starting values (D-18).

A furnace that goes out keeps embers for 60 game minutes, which warm nothing and are 0 minutes of burning. While they last, „Rozdmuchaj — piec” gives the furnace 60 minutes of burning in 5 game minutes for 2 sticks and no flint, and one begun in time is carried through. „Rozpal — piec” works at embers as at a cold furnace.

„Przekuj — miecz” turns a sword of the backpack that has lost at least half of its blows into 3 ores in 20 game minutes, at a burning furnace with enough minutes left for the work (D-994). It takes the first such sword of the backpack, one brought into the map run too, its enchantment is lost, and the action does not start where the backpack, with the sword gone from it, has no room for all the ore. The ore counts as brought in and never as extracted there (D-136).

- **Scope:** simulation

### D-118 — When does the player learn what the world holds?

The condition „Zawsze”, the action „Eksploruj” and the archetype of the mage are in the Understanding from the start of a new game; every other action, item, condition, creature, archetype and branch enters the Understanding only when discovered in play, each by the need, action, item, encounter or revealed tile that reveals it, or by the first entry onto a map with a furnace (D-998). When something is discovered, game time stops by itself. The one exception is the carrying of a saved game state (D-206), which adds to the Understanding, outside play and with no stop of game time, what D-548 gives.

- **Scope:** simulation, browser-view

### D-119 — Whose is the knowledge of the world, and what may a character use of it?

The Understanding belongs to the player and is one for all characters, and what any character discovers enters it for every character. A character's repertoire is computed from the Understanding through its archetype's predispositions and the branches the character has bought, and is never saved; an action or item of a bought branch is open only to the character that bought it. That one computation is at once what the program editor offers and what the simulation lets the character carry out.

A condition that a branch opens is open only to the character that bought the branch, as such an action is.

- **Scope:** simulation, browser-view

### D-120 — What does an archetype open to a character?

An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype and, for an action opened by a branch, the character has bought that branch. An action that no character skill grows, such as a move onto a neighbouring tile, is open to every character, and an archetype never filters items.

On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126).

A branch may open a condition of the program. For a character that has not bought the branch, and on a map that suppresses its skill, a program rule or a rule group that holds the condition, also as a part of a joined one, behaves and shows as one with an action of such a branch: it is passed over and stays in the program (D-126, D-127), its reason is the one D-310 gives, and the sign beside the condition is ✗ (D-300).

Where the map suppresses „Zaklinanie przedmiotów”, the power in an enchanted piece (D-791) does not act there either, in a weapon or in clothing, whichever character uses the piece, and the piece keeps its enchantment, whose power acts again on another map.

- **Scope:** simulation

### D-121 — What brings each action, item and condition of the first maps into the Understanding?

The Understanding of a new game holds the action „Eksploruj”. The first game minute in which a character is chilled brings „Wędruj” and the condition „Temperatura”, and the first finished exploration brings „Idź”, „Zbierz”, the conditions „Tu leży” and „Zapas” and the items lying on the tile it reveals, each tile revealed later adding the items lying on it, moss, fibre and stone included. The first gathered stick brings „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal” and the campfire, the first crafted campfire brings „Idź — ognisko” and the conditions „Czas palenia ogniska” and „Ognisko tutaj”, the first finished „Zapal”, of a campfire or of a thing to light, brings „Zasil” and the condition „Energia natury”, and the first gathered berry brings „Zjedz” and the condition „Sytość”, the first gathered moss brings the bandage and the condition „Zdrowie” (D-143), and the first piece of the bandage crafted brings „Opatrz”.

The first gathered fibre brings the rope, the first gathered stone brings the club, and the first attack of the fox brings the fox; „Napraw” enters the Understanding together with its tree, „Wytwarzanie broni” (D-195), „Naostrz” with „Wytwarzanie narzędzi” and „Załataj” with „Wytwarzanie ubrań”, as „Ucisk” enters with its own. The first attack of the bear brings the bear and the spells „Żar” and „Szron”, beside what the first attack of any creature brings (D-143).

The first game minute in which a character is chilled brings „Otul” too, the first finished exploration „Wyczuj” and the first club crafted „Odnów”; „Zawierucha” enters the Understanding together with its tree, „Rzucanie czaru Podmuch” (D-195), as „Napraw” and „Ucisk” enter with theirs.

The mushroom and the herb come with each revealed tile that holds them; the first gathered berry brings the dried berry, the first gathered stick the firewood, the first gathered fibre the torch, the fibre cap, the fibre tunic and the fibre leggings, the first gathered herb the poultice, and the first gathered stone the stone knife and the spear. The first beaten attack of a wolf (D-128) brings the wolf's skin and fang, the fang knife, the leather tunic and the hide shield, and the first beaten attack of a bear the bear's fur and the fur tunic. The first gathered stone also brings the hatchet, the flint and the pickaxe.

The first beaten attack of a wolf (D-128) brings the hide carrier too, and the first game minute in which a character's backpack is full brings „Wyrzuć” and the condition „Wolne miejsca w plecaku”.

The first flint crafted brings „Skrzesaj — ognisko” and „Skrzesaj”, and with them their tree, „Krzesanie ognia” (D-195). The first finished „Skrzesaj”, of a campfire or of a thing to light, brings „Zasil” and not the condition „Energia natury”. What extraction brings, D-958 gives.

„Wytwórz” comes with the first piece of any item that some recipe uses to enter a character's backpack, by „Zbierz”, by „Obchód” or as the loot of a beaten creature, and loot lost for want of room (D-480) brings nothing.

A piece that „Przywołaj” brings (D-775) brings into the Understanding what the same thing gathered brings, „Wytwórz” included. „Rozbierz — ognisko”, „Przywołaj” and „Wielka odnowa” enter with their trees (D-195).

The first piece crafted of a weapon that can be enchanted (D-792), the club, the stone knife, the spear or the fang knife, brings „Zaklnij płomykiem”, and the first piece of clothing crafted brings „Zaklnij ciepłem”. Whichever of the two comes first brings their tree, „Zaklinanie przedmiotów” (D-195), and with the tree come „Zaklnij żarem” and „Zaklnij szronem”. The sword is such a weapon too.

What a furnace brings, D-998 gives.

- **Scope:** simulation

### D-122 — What does a map run do, and what does the player see, when something is discovered?

When something is discovered in a map run the player starts, the map run stops in the same pause as after „Pauza”: the clock in the header reads „Minuta {game minute} (pauza)”, and the player goes on with „Wznów”. A band in the role `discovery` above the program names what was discovered and the program rule the game wrote, the discoveries of one game minute in one band, with „Wznów”, whose „Wznów” goes on as the „Wznów” of the header does, and it stands until the player goes on, the scene keeping its colours, and what it named enters the chronicle. Where the map run ends in a completion or a character's death in the game minute of a discovery, the end-of-run window (D-368) takes the place of the pause and names that discovery in its part about what happened, with the text of the band in the role `discovery` and with no button, until „Restart” or „Zakończ”, and the band does not stand.

At the discovery of an archetype (D-541) the band says „Poznano: {archetyp}.”, {archetyp} being the word by which that archetype stands in the game's sentences, such as „Poznano: rzemieślnik.”. Where the same game minute discovered other things too, that sentence stands after „Odkryto: …” and before „W regułach można teraz sprawdzić: …”, each of them closed with a full stop.

- **Scope:** simulation, browser-view

### D-123 — What does the game write into the program at a discovery?

A program rule the game writes at a discovery goes into the first rule group of the copy the map run carries out and into the first rule group of the program the copy belongs to, while that program is on the player's list, and where either holds no rule group, the game adds a rule group with the condition „Zawsze”, named „Grupa” with its number as „+ grupa” names one, and writes the rule into it; the other programs of the list stay as they were. The game writes one such rule, „Zawsze → Eksploruj”, at the first chill, and only where the copy holds no rule with the action „Eksploruj”. The rule so written counts neither as an unsaved change of the copy nor as a change of the program that a save of the copy announces.

- **Scope:** simulation

### D-124 — What does „+ reguła” do?

„+ reguła” adds a program rule at the end of its rule group and opens the editing of the rule (D-288) with the pick of its condition open, „Zawsze → Eksploruj” standing there until the player picks otherwise or a condition the player picks suggests another action (D-988), and it is never disabled.

- **Scope:** browser-view, simulation

### D-125 — What do the body row, the backpack, the list of revealed tiles and the drawing of the game map show of what is not yet discovered?

The body row, the backpack, the list of revealed tiles and the drawing of the game map show what the game state holds, whatever the Understanding holds: the body row shows satiety before the condition „Sytość” is discovered, and the backpack, the list of revealed tiles and the drawing of the game map show every item they hold.

- **Scope:** browser-view

### D-128 — Where does what reveals an action, an item, a condition or a creature stand?

What reveals each action, item, condition and creature of the game stands in the data files beside that action, item, condition or creature, as one of the kinds of revealing event the simulation handles, such as the first chill, the first gathered piece of an item or an attack naming its creature, and a condition or an action the Understanding holds from the start of a new game has none there. An action, an item, a condition or a creature revealed by a kind of revealing event the simulation already handles is added, or what reveals it is changed, by a change of data alone. The first beaten attack of a creature is such a kind too, read in the game minute in which the turns of its encounter resolve, whether or not the backpack had room for what the attack leaves (D-480).

An attack of any creature, which names no creature, is a kind of revealing event too.

One thing may be revealed by more than one such event, and the first of them that happens reveals it.

What reveals an archetype stands in the data of the game map that places its figure (D-541), and an archetype the Understanding holds from the start of a new game stands on no map. Such a figure is placed on a map, or moved to another, by a change of data alone.

- **Scope:** simulation

### D-312 — How does the band of a discovery name the program rule the game wrote?

Where a band names the discovery at which the game wrote a program rule (D-123), the band says „Gra dopisała regułę w grupie „{nazwa grupy}”: Zawsze → Eksploruj.”, {nazwa grupy} being the name of the first rule group of the copy, in the order of the program editor, that holds a program rule „Zawsze → Eksploruj”, and it gives the rule no number. Where no rule group of the copy holds such a rule, or where the record of the map run holds a minute of exploring, which a rule „Eksploruj” of the player's own has been carried out to give (D-123), the band leaves that sentence out.

- **Scope:** browser-view, simulation

### D-487 — What does the description of a thing say, and from what does the game tell where an item comes from?

Each action, item, creature and condition of the game and the campfire hold in their own rows of the game's data a description, one short sentence of what the thing is and what it is for, which holds no number and no origin that another field of the data holds. Where an item comes from — gathered from the tiles of maps by „Zbierz”, or taken from them by „Odłup” and „Rozłup” where it is a material of extraction alone (D-953), made by „Wytwórz” from the pieces of its recipe, left as the loot of a beaten attack by a creature — and what the campfire is made of by „Wytwórz — ognisko”, the game computes from the game's data, never from the text of a description.

The line of where a thing comes from names the actions, items and creatures the data give whether or not the player has discovered them, and the Understanding does not change by it, as the page of a map does not change it (D-328).

The furnace holds such a description in its own row too, and its lighting, its minutes and its warmth the game computes from the data as well (D-994).

- **Scope:** simulation · browser-view

### D-541 — How does an archetype come into the game?

The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands, on a map whose data place the figure there; the map run stops as at every discovery (D-122). From then on the player picks, when creating a character, any archetype the Understanding holds, for the whole account (D-52).

The band of that discovery reads „Poznano: {archetyp}” (D-122).

- **Scope:** simulation · browser-view

### D-542 — Where does the player meet an archetype?

An archetype whose work is the thing a wall asks for is met on a map that stands before that wall in the order of the rows of the game maps' data.

- **Scope:** simulation

### D-543 — What does the tile on which an archetype's figure stands show on the drawing of the map?

In the map run in which the player meets an archetype (D-541), the revealed tile on which its figure stands shows on the drawing of the game map the icon of that archetype, the same that stands before the archetype's name on the screen Postać (D-446), as it shows the icons of the items that lie there. The icon stays to the end of that map run, also after a load.

In a map run that starts with the archetype already in the Understanding the tile shows no such icon, and nothing happens on it.

- **Scope:** browser-view · simulation

### D-958 — What brings the ore, extraction and its things into the Understanding?

The ore comes into the Understanding with the revealed tile that holds it, as every material of a tile does (D-121), and in the same game minute come „Odłup” and with it the tree „Wydobycie” and „Rozłup” (D-195), whether an exploration or „Wyczuj” reveals the tile and whichever character does.

The first gathered stone brings the pickaxe, as it brings the hatchet, and the first ore that enters a character's backpack, by „Odłup” or by „Rozłup”, brings the whetstone. An ore that enters the backpack counts for the Understanding as a thing gathered, so it brings „Wytwórz” too where the player does not know it yet, while „Zapas”, the condition on how many pieces of a thing the backpack holds, is known from the first finished exploration (D-121).

- **Scope:** simulation

### D-1006 — When does the player learn a recipe of a dish?

Work at the camp discovers nothing.

- **Scope:** simulation

### D-998 — What does a furnace bring into the Understanding?

The first game minute passed on a map whose data place a furnace brings the furnace, „Idź — piec”, „Rozpal — piec” and the conditions „Czas palenia pieca” and „Piec tutaj”, whichever character passes it, and with „Rozpal — piec” come its tree, „Praca przy piecu”, and the actions of the branches of that tree, „Rozdmuchaj — piec” and „Przekuj” (D-195). The first finished lighting of a furnace, by „Rozpal — piec” or by „Rozdmuchaj — piec”, brings „Dołóż do pieca” and the sword.

- **Scope:** simulation

### D-20 — What interrupts the character's action in progress?

An attack interrupts the character's action still in progress, and that action is lost; a change of the program or the condition of another program rule leaves that action running. The program chooses again at the next free game minute, and before the character's action in each combat turn.

- **Scope:** simulation

### D-23 — How does a character act by its program?

A character acts only by its program: in each free game minute and immediately before its action in each combat turn it carries out the first program rule whose condition holds and whose action of the character can be carried out then, taking rule groups in order, each only while its condition holds, and a rule group whose condition holds but which holds nothing that can be carried out passes on. Rule groups stand one level deep, and the player has no way to carry out a character's action by hand. Which piece of an item an action uses — which of the sticks of the backpack goes into a campfire — the simulation chooses, not the program, and an action that uses an item from the gear uses the piece the gear holds (D-451).

Where the simulation picks among pieces of one kind, it takes the one that came first to the backpack or to the chest (D-474). Of several hatchets in the pockets of the belt, „Zbierz — Patyk” takes instead the one of the first pocket that holds one, in the order in which „Załóż — {rzecz}” fills the pockets (D-458), also where a newer hatchet went into a pocket before that of an older one, and the others wait as spares, the next in that order serving with no rule of the program once it breaks. On a map that asks for pieces made there (D-136), „Wyrzuć — {rzecz}” picks among pieces of one kind otherwise, as D-474 gives.

- **Scope:** simulation, browser-view

### D-25 — How does a character move?

A move onto a neighbouring tile is an ordinary action of the character, after which the program picks a program rule anew, as after any action of the character. Exploring reveals the tile the character stands on, cannot be repeated on a revealed tile and brings no item, and gathering takes only from a revealed tile, as much as lies on it.

„Wyczuj — {rzecz}” reveals the nearest unrevealed tile within 2 steps of the character, the tile it stands on included, on which the thing lies, with the discoveries of an exploration. It is carried out where any unrevealed tile lies within those 2 steps, and one that found nothing takes the energy and gives no practice. Of tiles equally near it reveals the one earlier in the list of the map's tiles.

„Przywołaj — {jedzenie}” reaches over the same radius, and what it brings from a revealed tile D-775 gives.

- **Scope:** simulation

### D-26 — How does a program point at things of the world?

A program points at a thing of the world only as the nearest known one of its kind, counted in game minutes of walking, never by a number of its own. An action of the character that goes to a thing of the world can be carried out where a thing of its kind is known and the character does not stand on one, and nowhere else: there it has nothing to go to. A tile holds at most one campfire, which warms only that tile.

- **Scope:** simulation, browser-view

### D-90 — Where do the program rules of a program belong?

A program holds an ordered list of rule groups, and every program rule belongs to exactly one of those groups; the game has no program rule standing outside a rule group.

- **Scope:** simulation, browser-view

### D-91 — What program does a new game start with?

A new game starts with one empty rule group named „Grupa 1”, whose condition is „Zawsze”. A rule group of a saved program keeps the name it has, „Program” included.

- **Scope:** simulation, browser-view

### D-92 — What counts as one firing of a program rule?

One firing of a program rule is the start of its action, so an action lasting many game minutes counts once, and in combat each turn in which the program rule starts a combat action adds one firing to that rule's count.

- **Scope:** simulation, browser-view

### D-93 — What does a program rule show the player?

On Programy and on the screen of a map run the list of rules stands under the line „sprawdzany od góry — wygrywa pierwsza grupa i pierwsza reguła w niej, których warunek jest spełniony”, and during a manual map run every program rule of the copy the map run carries out shows how many times it fired in that map run, written as „Wykonano {n}×”, such as „Wykonano 3×”, wherever rules show counts the header of their rule group shows their sum in the same form, such as „Wykonano 21×”, and the rules of a saved program the program editor shows then show no count. The count starts from zero at the start of each manual map run, a map run restart included, at a switch of the character to another program, and when the program rule's condition or action changes; it survives reordering the rule, moving it to another rule group, changing its group's condition or name, and a save of the copy. Before the game's first manual map run the rules show no counts; after a manual map run ends in death or in a completion its counts remain beside the copy's rules, and after „Zakończ” beside the rules of the program the copy belongs to, each rule there showing the count of the same rule of the copy where the two have the same condition and action and „Wykonano 0×” otherwise, and beside the rules of no other program, until the next send or map run restart, subject to the same reset on a change of a rule's content.

- **Scope:** simulation, browser-view

### D-126 — What does the simulation do with a program rule outside the character's repertoire?

The simulation passes over a program rule whose condition, action or the target of either lies outside the character's repertoire to the next program rule, as over a program rule whose action cannot be carried out in that game minute, and the program rule stays in the program. A program rule of which any part of the condition, or the target of that part, lies outside the character's repertoire is passed over whole, as one whose condition lies outside it.

- **Scope:** simulation

### D-127 — What does the simulation do with a rule group whose condition lies outside the character's repertoire?

The simulation passes over a rule group whose condition, or the target of that condition, lies outside the character's repertoire, together with every program rule it holds, as over a rule group whose condition does not hold, and the rule group stays in the program. A rule group of which any part of the condition, or the target of that part, lies outside the character's repertoire is passed over with every program rule it holds, as one whose condition lies outside it.

- **Scope:** simulation

### D-375 — Where does „Wędruj” go, and how does it draw?

„Wędruj” takes the character onto a neighbouring tile of the map: onto one of the neighbours not yet revealed where the character's tile has any, and onto any neighbour otherwise. Choosing the tile takes one draw of the generator of wandering (D-22). „Wędruj” can be carried out while the character's tile has a neighbour on the map, and finding that out draws nothing.

- **Scope:** simulation

### D-376 — What numbers does a condition on the body, the backpack, the campfire, the furnace, the tile and the next attack accept?

A condition that takes a number holds in one of two directions, „poniżej” below the number or „co najmniej” from the number up. A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1; „Czas palenia ogniska” from 0 to 120 minutes, with 20; „Energia natury” from 0 to 100 points, with 30; „Wolne miejsca w plecaku” from 0 to 50 places, with 1; each of these but the first in steps of 1; holding below is the direction „poniżej”, „mniej niż” at „Tu leży”, and in „co najmniej” each condition with a number holds from the number up, with the same range, step and first number. The program check refuses a number that is no finite number, lies outside the range or off the step, and keeps a number on the step as the decimal with as many places as the step has, 36.6 and not 36.60000000000001.

„Zdrowie” and „Zdrowie przeciwnika” take the numbers D-151 gives.

A number that a stored program already holds is read by the program check as the load of a saved game state reads it (D-213), as any finite number kept as it stands, whether the load reads it or an edit leaves it as it was, an edit leaving a number as it was where the program before the edit holds that number in a condition of the same kind; a number the player writes or changes meets the range and the step above.

„Czas do możliwej napaści” takes from 1 to 240 game minutes in steps of 1, with 40 at first, and reads the game minutes left to the first minute in which the map can draw an attack (D-142), the fewest among the creatures of the map: it says when an attack becomes possible and never when one comes. It goes on holding from then until an encounter, and it holds neither in combat nor on a map with no attacks; that is its direction „poniżej”, and in „co najmniej” it holds on a map with no attacks at any number and does not hold in combat.

Where there is nothing to ask about, both directions of a condition are false: the opponent's health outside combat, the nature energy of a character that has none, and the time to a possible attack during a fight. No burning campfire is 0 minutes of burning, so „Czas palenia ogniska” then holds „poniżej” every number above 0 and „co najmniej” no number above 0.

„Czas palenia pieca” takes the range, the step and the first number of „Czas palenia ogniska”, and a furnace that does not burn, or a map with none, is 0 minutes of burning for it (D-994).

„Wolne miejsca w plecaku” reads how many more pieces the backpack takes under its cap, which what the character wears on the back raises (D-64), and never reads below 0. A full backpack is written as „Wolne miejsca w plecaku poniżej 1”, and no condition asks for a full backpack alone.

- **Scope:** simulation · browser-view

### D-380 — Which reason does a refused action name before another?

Among the reasons of the world and the backpack that refuse the action of a program rule, one about the state of things stands before one about a lack in the backpack. „Napraw” names the hand first, then the wear, then the lack of the rope. „Naostrz” and „Załataj” name the place of the gear first, then the wear, then the lack in the backpack.

The four actions „Zaklnij” (D-792) name first the thing to enchant, where the main hand does not hold the weapon or the character does not wear the clothing, then the enchantment the piece already carries, then the lack of the fang.

„Skrzesaj” names the lack of a flint where „Zapal” names the lack of nature energy, after the lack of the pieces.

„Ucisk” whose thing lies in the backpack, with full pockets, names „kieszenie pełne” and not „brakuje …”. „zdrowie pełne” stands before „kieszenie pełne”. „Załóż” of a second hatchet is refused.

At „Rozbierz — ognisko” and at „Przywołaj” a reason about the place, the campfire on the tile or where the thing lies, stands before „plecak pełny”.

„Odłup” names the hand first, „w ręku: nic” or „w ręku: tłuk”, then „tu nie leży ruda”, then „plecak pełny”. „Rozłup” names the hand, then „za mało użyć: {n} z {m}”, then „tu nie leży ruda” or, at one ore, „za mało rudy”, then „plecak pełny” or, at one free place, „za mało miejsca w plecaku: 1 z 2”. „Naostrz — Kilof” names the hand as they do, in place of the pocket, then the wear, „za małe zużycie: {n} z {m} użyć”, then the lack of the stone, and never the lack of a whetstone.

At a furnace the reasons of the furnace stand first, and „nie ma tu pieca” before every other: then „piec już się pali” at „Rozpal — piec” and at „Rozdmuchaj — piec”, followed at the latter by „piec nie trzyma żaru”, and „piec jest zimny” at „Dołóż do pieca”, at the making of a thing of the furnace and at „Przekuj”, followed at the last two by „piec zgaśnie za wcześnie”. A lack in the backpack comes after them, at „Rozpal — piec” that of the sticks before that of the flint.

„Przekuj — miecz” names after the furnace „brakuje 1 × miecz”, then „za małe zużycie: {n} z {m} ciosów” of the most worn sword of the backpack, then „za mało miejsca w plecaku: {n} z 3”.

- **Scope:** simulation · browser-view

### D-443 — How does an action name what it acts on?

An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data. An action on the campfire keeps a kind of its own, since the campfire is no item of the data, and so does an action with no target, such as „Eksploruj” and „Kopnij”.

The furnace is no item of the data either, so „Idź — piec”, „Rozpal — piec” and „Rozdmuchaj — piec” keep kinds of their own, while „Dołóż do pieca” and „Przekuj” take their targets from the properties of the items.

- **Scope:** simulation · browser-view

### D-491 — How does a program rule join several conditions?

The condition of a program rule and of a rule group is one condition of the closed list, or several conditions of the closed list joined by AND and OR, with brackets to any depth. The player builds such a condition from the closed list in the program editor and never types it as text. Conditions are chosen from a closed list, never written as expressions.

A condition of several is a list with one connective, „wszystkie” for AND or „którykolwiek” for OR, each part of which is a condition of the closed list or another such list. A list within a list is a bracket, to any depth, and AND and OR do not mix at one level.

A single condition of the closed list that has two directions is reversed by the choice of its other direction, and it is then a part of a condition as any other; a list of conditions, a bracket included, is not reversed.

A condition nested so deep that the game does not read it is refused by the program check, as any faulty program is, and the editor makes no such condition. In a program carried from a saved game state a condition, a part of a list or a whole list whose connective the data no longer hold can stand as an element that does not work in this version (D-547), which the editor never offers.

- **Scope:** simulation · browser-view

### D-547 — What becomes of an element of a program that the game no longer has?

An action, a condition or a part of one, a list of conditions whose connective is gone, or an item of the trip plan that the game's data no longer hold stays in its place in a carried program as an element that does not work in this version: it holds its former name alone, in the trip plan with its count, and its place always reads „nie działa w tej wersji: {name}”. The simulation counts it as outside every character's repertoire, so it passes over whole a rule that holds one in its action or anywhere in its condition (D-126) and a rule group that holds one in its own condition, and neither takes nor brings such an item of the trip plan. The rest of the program works, and the program can be sent, put into a loop, copied and edited as any other.

Only the reader of D-206 makes such an element. The player replaces it with an element of today or deletes it, and an edit of another place leaves it as it is, moving its rule or its row included, while the check of a program refuses an edit that adds one, doubles one or changes its name, so a rule or a rule group that holds one is not copied: its copying button (D-987) stands disabled, with a sentence that the element is first to be replaced or deleted. A later version that brings the thing back does not revive it.

The name is what the player read of the element — its label, its number and its target, a piece the data no longer hold by its former name (D-549) — and is not empty and at most 100 characters long. An element that can be given no such name, and an item of the trip plan with a count that cannot be read, cost their program, which is lost and named (D-96). A trip plan whose list of what comes out holds nothing but such elements earns nothing, so D-326 holds for it as for an empty list.

The name of a condition to which the data give two directions holds the word of its direction too, after its label.

- **Scope:** simulation · browser-view

### D-992 — Which actions and conditions does a camp program hold?

A camp program (D-991) holds only the actions „Zjedz”, „Zapal — ognisko”, „Skrzesaj — ognisko”, „Zasil” and „Wytwórz”, that one with every thing that needs no furnace, and only the conditions „Zawsze”, „Sytość”, „Energia natury”, the stock and „Czas palenia ogniska”, with their directions and joined as in a map program; the program check refuses every other. Of these the player picks what the player has discovered, a map run going on narrowing nothing of it, in the groups of the pick (D-290) that hold any of them, and the rest of the game's actions and conditions does not stand in the pick, greyed or otherwise. „+ reguła” writes „Zawsze” with the first discovered of these actions in the order above, standing inactive where none is discovered, and a condition suggests (D-988) only these actions.

The stock of a camp program is the one of the chest: the condition reads „Zapas w skrzynce”, stands in the group „Skrzynka” and takes numbers from 0 to 60, which is as many pieces as the chest holds. „Czas palenia ogniska” reads the campfire of the camp and takes from 0 to 1440 game minutes.

The load of a saved game state refuses, whole, a document with a camp program that holds an action or a condition outside these lists, though the game's data hold it (D-213). The reader of D-206 keeps such an element in its place as one that does not work in this version (D-547), under its name, though it works in a map program.

- **Scope:** simulation · browser-view

### D-239 — How fast does the earning loop go?

An earning loop goes one game minute per real minute, and the speed control does not reach it, while a manual map run may be fast-forwarded. Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on. The completion that lets a character run an earning loop on a map (D-490) does not certify that the chosen program survives every seed.

- **Scope:** simulation · browser-view

### D-240 — When and how is the time away computed?

The catch-up takes place when the player returns and advances the missed game minutes of all the characters together, one game minute after another, within each game minute the characters in the order of the player's list, as in the open game (D-242). Each character finds in the chest and at the campfire of the camp what the game minutes before and the characters earlier on the list left there. Of two deaths for the last use of the resurrection the earlier in real time takes it, and in one game minute that of the character earlier on the list.

A catch-up that takes longer than half a second shows „Przeliczam zdarzenia”, which then stands at least half a second. Until a catch-up ends, the game shows no result of it and takes no act of the player.

- **Scope:** simulation · browser-view

### D-241 — How does the game state hold earning loops?

The game state holds its earning loops beside the one manual map run, by character number, so a character has at most one, each with the content of the program taken at its start, its map run going on, the number of that map run, the count of its completions and the practice gathered from those completions since the player last took the practice waiting with „Odbierz”. Each earning loop also holds, from its start, the number of its map runs completed in a row with no death between them, which a death that does not stop the earning loop sets back to zero, and the largest such number, its loop record. In every game state the browser view holds or a saved game state admits, the map run of an earning loop is going on: the function that reaches its end deals with that end at once.

- **Scope:** simulation

### D-242 — Which clock drives an earning loop?

Earning loops go by the browser's date, on one loop clock of the browser view: a date apart from the game state up to which their whole game minutes have been counted, each game minute as long as the balance data gives, and a reading before it passes zero game minutes and sets it to that reading. Each game minute has its own real moment, the loop clock's value plus the real time up to and including that game minute, and a death in it is settled at that moment, in the open game as in the catch-up. In the open game a reading passes its game minutes one after another, within each game minute the characters in the team's order, however many game minutes it brings; the death and the first completion of the manual map run that the reading brings are settled after those game minutes, at the reading, so that of two deaths for the account's last use of the resurrection in the open game the earlier in real time takes it, and the clock of the returns runs from the moment of the death that started it.

The open game and the catch-up pass the game minutes of earning loops through one shared computation.

The loop clock runs also while no character is in an earning loop.

- **Scope:** browser-view · simulation

### D-243 — How does the player start an earning loop?

The player starts an earning loop with „Puść w pętlę”, which stands in the card „Wyślij na wyprawę” of the page of a map, beside „Oceń na 12 ziarnach”, while the character picked there may run one (D-490), and takes the program of that character's list „Program”, which its click first judges anew (D-439). For that list the start counts as a send: the program becomes the map program assigned to the character (D-170) and the one with which a character last entered a map. A character in an earning loop takes no pick in that card (D-329), and the player stops the earning loop first.

The judging of „Puść w pętlę” takes what the earning loop would take from the chest at that moment, and the earning loop starts at once where it solves all twelve seeds, or where it gives each seed the same line as the result of the button of a judging (D-329) that stands in the card. Otherwise the new result stands in the card in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop.

- **Scope:** browser-view · simulation

### D-244 — What does the player see of an earning loop?

A running earning loop shows on the card and the screen of its character as one line in the role `text`, „Pętla: {mapa} · przejście {n} · minuta {m} · domknięte {k}”, with the button „Zatrzymaj”, while the tile of that character in the card „Wyślij na wyprawę” of the page of a map stands dimmed, takes no pick and says in its line of where the character is that it is in an earning loop on that map (D-329). The game opens no map of an earning loop's map run, so what the map-run view and the program editor show during a map run stands for a manual map run; the firing counts cover a manual map run, and the start of an earning loop leaves the counts a manual map run left as they were.

- **Scope:** browser-view · simulation

### D-245 — What does „Zatrzymaj” do?

„Zatrzymaj” is a destructive button that acts at once on the click: the items carried in the map run going on are lost, its loot stays out of the chest, the practice D-189 gives enters the character skills, and the character returns to its ordinary state. On the character's card and screen, until the next send or start of that character and after a load of the saved game state too, stands in the role `text-secondary` „Pętla zatrzymana · wprawa: {umiejętność} +{n}, …”, or „Pętla zatrzymana” where the earning loop gathered no practice.

- **Scope:** browser-view · simulation

### D-246 — What does the player read after being away?

After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie {n}.”, and the others in `text`, „{m} min · skrzynka: {przedmiot} +{n}, {przedmiot} −{n} · wprawa do odebrania: {umiejętność} +{n}”, with „Odbierz” in `positive` where practice waits, a button that opens no screen, with what is empty left out, with „ · wskrzeszenie zużyte” where a resurrection covered a death, {m} in both lines being the game minutes the catch-up passed. The practice waiting in a line is read from that character's earning loop whenever the report is drawn, so it always equals what „Odbierz” would pay at that moment, and after „Odbierz” it and the button are gone until the earning loop gathers more; the rest of the report lies in the game state, so it survives a reload, and a further return before „Zamknij” adds to it; the report shows from one whole game minute of the catch-up, and an earning loop a death stopped opens it at any number of game minutes.

While the report holds a line, one row above the tabs of Siedziba holds a sentence that counts its lines of earning loops, each line of an earning loop a death stopped as a loop that stopped and every other such line as a loop that went on, in `danger` where a loop stopped and in `positive` otherwise, then „Skrzynka jest pełna.” in `warning` where the chest is full, and one button „Zamknij” that closes the whole report. The sentence reads „Bez ciebie {s} pętla stanęła, {k} chodziła bez przeszkód.” with each count declined — „1 pętla stanęła”, „2 pętle stanęły”, „5 pętli stanęło”, then „1 chodziła”, „2 chodziły”, „5 chodziło” — and a part of zero left out, the part of the loops that went on then reading „{k} pętla chodziła bez przeszkód”, „2 pętle chodziły”, „5 pętli chodziło”; „Bez ciebie” opens it only where every line is a line of a return, and otherwise the sentence opens with its first count.

An earning loop a death stops in the open game enters the same report, as the one kind of line that is no line of a return, „pętla stanęła — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie {n}.”, and a player returning to a manual map run reads the report on reaching Siedziba.

At the end of the line of a character whose earning loop goes on stands the loop record of that earning loop (D-241) as plain text, with no mark and no comparison with anything, „ · najdłużej bez śmierci: {n} przejść z rzędu”, declined as „1 przejście”, „3 przejścia”, „5 przejść”. It is read from the earning loop whenever the report is drawn, as the practice waiting is, and stands nowhere where it is zero.

- **Scope:** browser-view · simulation

### D-247 — When is time away computed, and how much?

The catch-up computes all the missed game minutes, and the game sets no upper bound on them. It runs on its own after each load of a game state, the unsaved game state kept in the page's memory (D-211) included: after a sign-in, after a reload of the page, after a save lost to another browser's (D-209) and after a sign-in to the same account with that unsaved game state.

The catch-up of 12 characters over 30 days takes at most 5 seconds on the computer of the product's owner, in Node, and work that does not fit in that returns to the human with the measurement and a question instead of raising the limit by itself.

- **Scope:** simulation · browser-view

### D-248 — What is the save time?

The save time comes from the browser's clock and lies in the game state: a saved document carries the moment it was saved, written on its way to the document, and the game state the browser view holds stays the value it was. A game that came from no save holds none, and a game from a save holds the moment of that save.

A document saved while a catch-up goes on (D-240) carries instead the save time the game came with, so that no missed game minute is lost.

- **Scope:** simulation · browser-view

### D-249 — What does a map run of an earning loop discover?

A map run of an earning loop discovers nothing: the Understanding and the program stay as they stand, game time goes on, and the game writes no program rule at a discovery, and the player discovers what the character met in a manual map run.

- **Scope:** simulation

### D-250 — What does a pause or an end screen hold?

A pause of a manual map run, its stop at a discovery and the screen after its end hold that map run, and the earning loops of other characters and the work at the camp go on through them.

- **Scope:** simulation · browser-view

### D-409 — Where does an act of the player that depends on time catch up the time?

An act of the player that depends on the passing of time goes through the store of the game state, which reads the clock and passes the time elapsed to the simulation before the act runs, so no act reads the clock itself before it calls the simulation. A new character, the purchase of a branch rank and the take-back of a rank (D-492) do not catch up time.

- **Scope:** browser-view

### D-490 — On which maps may a character run an earning loop?

A character runs an earning loop only on a map it has completed itself.

„Puść w pętlę” stands in the card „Wyślij na wyprawę” of the page of a map only while such a character is picked there.

- **Scope:** simulation · browser-view

### D-1002 — How fast does time pass at the camp?

At the camp one game minute passes in one real minute, as in an earning loop (D-239), also while the game is closed, and the pace the player picks for a manual map run does not reach it.

- **Scope:** simulation · browser-view

### D-1003 — Does work at the camp pay practice?

An action that ends in effect at the camp adds its practice (D-193) to its character at once, with no completion of a map and nothing to collect.

- **Scope:** simulation

### D-1004 — What does a character at the camp do, and what stops its work?

A character at the camp works by a camp program of its own, and its satiety falls there as on a map while it eats from the chest. Where it has nothing to eat, or the common campfire of the camp does not burn, its work stops until there is food and fire again, save the work that brings them back: lighting and feeding the campfire. No character dies at the camp.

A character with a camp program eats by the rule of that program, and one with none eats by itself.

The ingredients of a thing made at the camp leave the chest only when the making ends, and a making starts only where its result fits in the chest. Neither hunger nor an extinguished campfire breaks off an action under way: the character only starts no next one.

- **Scope:** simulation · browser-view

### D-1007 — How long does fuel burn in the campfire of the camp, and when does nature energy come back there?

Fuel fed to the campfire of the camp burns 12 times longer than on a map, and a lighting of that campfire gives it 8 hours of burning.

Nature energy comes back at the camp as on a map, from 60 satiety (D-377), and where its lack stops the work, that lack is named as the reason of the stop (D-447, D-1009).

- **Scope:** simulation · browser-view

### D-1008 — What may work at the camp take from the chest?

Work at the camp takes what it needs from the chest with no reserve, until the player sets at an item „Zostaw co najmniej” (D-503): the camp then leaves at least that many of the item in the chest. That number binds the camp alone, and map runs and earning loops take from the chest without it.

- **Scope:** simulation · browser-view

### D-1009 — What does the report after being away say of the work at the camp?

Each character with a camp program (D-991) that spent at least one game minute at the camp in the absence has in the report (D-246) one line of the camp, under the line of its earning loop where it has one, which says what it made, the practice it got, and how long and why its work stood, as „W obozie: zrobione suszone jagody ×12, wprawa Jedzenie +12; praca stała 3 godz.: brak jedzenia”, with no „Odbierz”. A further return before „Zamknij” adds to that line, and the work of the open game does not enter it.

Where the report holds lines of the camp alone, the sentence above the tabs of Siedziba reads „Obóz pracował bez ciebie.”, or „Praca w obozie stała.” where the work of each of those characters stood the whole time.

- **Scope:** browser-view · simulation

### D-290 — How does the pick of the rule panel group its cells?

The pick of an action sets the actions in seven named groups: Ruch — „Eksploruj”, „Wędruj”, „Idź”, „Idź — ognisko”; Zbieranie — „Zbierz”, „Obchód”, „Odłup”, „Rozłup”, „Wyrzuć”; Ogień — „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal”, „Skrzesaj — ognisko”, „Skrzesaj”, „Zasil”; Żywność — „Zjedz”; Walka — „Uderz”, „Kopnij”, „Odskocz”, „Iskra”, „Podmuch”, „Zawierucha”, „Żar”, „Szron”, „Ucisk”, „Opatrz”, „Załóż”; Wytwarzanie — „Wytwórz”, „Napraw”, „Naostrz”, „Załataj”; and Czary — „Otul”, „Wyczuj”, „Odnów”, „Zaklnij płomykiem”, „Zaklnij żarem”, „Zaklnij szronem”, „Zaklnij ciepłem”. The pick of a condition sets the conditions in four named groups: Ciało — Temperatura, Sytość, Zdrowie, Energia natury, Miejsce wyposażenia; Plecak — Zapas, Wolne miejsca w plecaku; Teren — Tu leży, Czas palenia ogniska, Ognisko tutaj; and Inne — Zawsze, Zdrowie przeciwnika. Each pick shows the names of its groups in a row over the cells of one group at a time, the group of the value the rule holds shown when the pick opens, save where a condition of a rule just added opens another (D-988), the cells in two columns in the computer layout and in one in the phone layout.

„Rozbierz — ognisko” stands last in Ogień, „Rzuć” right after „Uderz” and „Kopnij w łapę” right after „Kopnij” in Walka, „Przywołaj” right after „Wyczuj” and „Wielka odnowa” right after „Odnów” in Czary, and the condition „Czas do możliwej napaści” last in Inne.

„Idź — piec” stands right after „Idź — ognisko” in Ruch, „Rozpal — piec”, „Dołóż do pieca” and „Rozdmuchaj — piec” in this order right after „Zasil” in Ogień, „Przekuj” in Wytwarzanie, and the conditions „Czas palenia pieca” and „Piec tutaj” right after those of the campfire in Teren.

- **Scope:** browser-view

### D-310 — How does a program rule that cannot start name its reason?

A program rule whose condition holds and whose action cannot be carried out names one reason: when there are several, the one of combat comes first, then the world and the backpack, then the nature energy, and a branch the character did not buy after them. The reason names the thing refused as the game writes it, in lower case and without a dot before the name, such as „tu nie leży mech”, „brakuje 4 × patyk”, „brakuje 1 × jagoda” and „brak energii natury: 7 z 10”, and the reason of a rule outside the repertoire is „gałąź niewykupiona”, as of a greyed cell of the rule panel, or „jeszcze nieodkryte: {name}”, or, where the archetype of the map run's character does not teach its action, „robi to {archetyp}” in the words of D-289, or, where its action belongs to a character skill that the map of the map run suppresses (D-120), „wygaszone na tej mapie”. A rule outside the repertoire for more than one of these causes names the first of „jeszcze nieodkryte: {name}”, „robi to {archetyp}”, „gałąź niewykupiona” and „wygaszone na tej mapie”, in that order.

The reason „robi to {archetyp}” names the archetype also where the Understanding does not hold it yet (D-289).

A rule with an element that does not work in this version (D-547) in its action or anywhere in its condition names the reason „nie działa w tej wersji: {name}”, before every other reason of this decision. Where it holds several, the first in reading order, the condition before the action, gives the name.

A condition that a branch opens gives its rule the same reasons as such an action does, „gałąź niewykupiona” and „wygaszone na tej mapie” (D-120).

- **Scope:** simulation, browser-view

### D-314 — What does the background of the scene show?

The background of the scene shows the landscape of the kind of place the map is, one of twelve: the edge of the forest, the forest, the deeper forest, the pack's ground, the clearcut, the lair, the ravine, Pustkowie, the den, Martwa strefa, Zbocze and the ridge. The game's data give each map its kind, and maps of one kind share its landscape in a layout of their own.

- **Scope:** browser-view · simulation

### D-315 — Where does the tint of the scene's light stand?

The light and the warmth of the scene fall on everything the scene draws and stand in no picture's file. The badge over the character's head, the plaques of a discovery and the icon that flies to the character after a gathering, on its plaque, stay outside them on their solid `panel` background (D-320, D-322, D-365), and so do the specks of light after a completion and the frost on the edges of the frame, which keep their own colours; the cold layer after a death of cold (D-322) lies over the light, under the frost.

- **Scope:** browser-view

### D-316 — What does the scene show, and from what does it draw?

The scene draws the character, its campfire, what attacks it and the moment of the map run from the game state, its previous reading, the events and the turns of a fight the simulation returned, and it holds no state of the game, the picture of each resource, creature and archetype it shows standing in the game's data. The props of the resources the map holds, and no others, always stand in the scene, and the campfire only while it stands on the character's tile, burning with a fire that moves or extinguished, the same picture in `grayscale(1) brightness(0.55)` and without motion.

What attacks the character stands on the right of the character, facing it, or on its left where its frame does not fit inside the scene on the right, and it runs in from the edge of the frame on the side it stands on, the character turning toward it. A defeated creature falls where it stood and is gone, and where a discovery or a completion comes in that game minute it lies on the last image of the moment and is gone when the moment ends; a creature that departs runs off to the edge of the frame on the side it stands on, or is blown off to it where a spell drove it away, and stands on no such image; after a death of the character, or the solving of the map before the fight is resolved, the creature stays beside the character, standing still. The fall of a defeated creature ends before the effect of a discovery or of a completion begins, and where the fight left no time for the fall, the creature lies there at once.

While a defeated creature lies on the last image of a moment, the character faces it, also where its next action would turn it the other way. At a discovery it also stands ready beside that creature, as before a blow of a fight, in place of the movement of its next action, and takes that movement up at „Wznów”.

The scene is drawn anew frame by frame while time goes on, its movements at a beat of their own that does not follow the pace, those of a fight apart, whose turns divide its time, and it stands still where D-322 says.

While Otulina lasts the scene draws its lasting effect around the mage from the game state.

The figure of an archetype the player meets (D-541) stands at the stop of that discovery beside the place where the scene draws the character, on its right or, where the figure does not fit in the frame there, on its left, the two facing each other, and at „Wznów” it runs off to the right edge of the frame. Where a creature attacks the character in the same game minute, the creature stands where it stands at every attack and the figure on the other side of the character or, where it does not fit in the frame there, behind the creature, no figure standing on another.

The scene shows the furnace of the map only while the character stands on its tile, at a place of its own, so that a campfire may stand there with it: in its burning picture while it has minutes of burning left, and in its cold one otherwise, embers included. A burning furnace casts a light of its own.

- **Scope:** browser-view · simulation

### D-317 — How long do the scene's effects last?

An effect of an ordinary event is a short sign of one event at the character or in a part of the scene — the flight of an icon, a cloud of dust, the run of a wolf, the outcome of a combat — and lasts at most 300 ms and shows no text at 8× and 16×, and an effect overdue when its turn comes is dropped. What the character does through an action, such as the movement of a gathering or a turn of a fight, and a state of the whole scene, such as the light, the cold layer and the frost, are no effect: the first lasts as long as the action, and the second changes at the rate set for it. The three moments in which time stands still — a discovery, a death and the solving of a map — have no such limit: the effect of each plays once, and then the scene stands on its last image until the moment ends with „Wznów”, „Restart” or „Zakończ”, and a scene drawn again on the same moment shows that image at once.

The run of a creature to the character it attacks shortens with the pace of the game: it lasts 300 ms divided by the pace.

The effect that Otulina shows around the mage is no effect of an ordinary event: it lasts as long as Otulina lasts.

The scene follows the system's setting for reduced motion: the frames stand still, the movements of the actions stand still as pictures, every move from place to place and every change of its state shows its end at once, a short effect of an ordinary event appears still at its place for at most 300 ms and goes, and the effect of a moment shows its last image at once. The description of each movement (D-710) names the image the movement stands on under that setting.

The scene shows no flash of its whole area.

Weather is a state of the whole scene and brings no flash, so no lightning lights it, and under the setting for reduced motion the weather stands still as a picture. The blows and spells of a fight flash at most three times in a second, and under that setting the movements of a fight stand still as pictures.

- **Scope:** browser-view

### D-318 — Where does the character go for each action?

The character walks to the place its current action leads it to: with „Zbierz”, „Obchód”, „Odłup” and „Rozłup” to the prop of the resource the target names, with „Wytwórz — ognisko”, „Zapal — ognisko”, „Skrzesaj — ognisko” and „Zasil” with every fuel to the place of the campfire, with „Eksploruj”, „Wędruj”, „Idź” and „Idź — ognisko” to the right edge of the scene, and while it waits, no program rule fitting, to the middle of the clearing. At every other action, and in a fight, it stays where it stands.

With „Rozbierz — ognisko” it goes to the place of the campfire too.

At „Rozpal — piec”, „Dołóż do pieca”, „Rozdmuchaj — piec”, „Przekuj” and the making of a thing of the furnace it goes to the furnace, and with „Idź — piec” to the right edge of the scene.

- **Scope:** browser-view

### D-319 — How does the mage walk to its place?

The walk of the mage to its place lasts 640 ms and the frames of its sprite change every 160 ms, at every pace, as a movement of the character and no effect of an ordinary event. A target that changes on the way turns the mage from the place it has reached. At the start of a map run, after „Restart”, after a load and under the system's setting for reduced motion the mage stands at its place at once, and under that setting the frames stand still.

- **Scope:** browser-view

### D-320 — What stands over the mage's head?

Over the mage's head stands a badge on a solid `panel` background, never an icon, a word or a bar straight on the picture of the landscape, holding the icon of the current action (D-291), beside it the action and its target, such as „Zbierz · patyk”, or the action alone where it has no target, such as „Eksploruj”, both in `text-strong`, and beside them the progress bar of that action with its fill in `positive` on a track in `highlight`. While the character waits no icon, no words and no bar stand there, and in combat neither an icon nor words do. Under the system's setting for reduced motion the bar jumps at the readings of the clock instead of filling smoothly between them.

While the camera of the scene goes back from a fight (D-349) no badge stands over the head, and it appears where the camera has come back.

The fill of the bar, in `positive`, a role of the kind text, though it is no text, has a contrast ratio of at least 3:1 against what it stands on.

- **Scope:** browser-view

### D-321 — Does a click on the scene do anything?

The scene is a picture, not a control: a click on it does nothing and no pause sign stands on it.

- **Scope:** browser-view

### D-322 — What does the scene show while time stands still?

While the player's pause holds a map run, or the same pause in which the first map run of a game begins or the animation of the pick holds it, the scene is greyed with `grayscale(1) brightness(0.5)` and all its motion, the fire and the mage together, stands still.

In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once and then stands on its last image until the moment ends with „Wznów”, „Restart” or „Zakończ”, and nothing but the effect, and a camera going back from a fight, moves while it plays, the fire standing as at every stop, and the mage too at a discovery and a completion: at a discovery the scene keeps its colours (D-122) and the icon of each thing discovered that the game's data gives an icon, each icon once, comes out of the landscape on a plaque on `panel` with a frame in `discovery`, like the badge over the mage's head (D-320), and stands over the clearing, „Wznów” cutting the effect short; after a death no badge stands over the head, the mage falls in its frames of dying, toward the middle of the frame so that it lies inside the picture, and lies grey in what it wears with `grayscale(1) brightness(0.55)`, and after a death of cold a blue layer lies over the whole scene, above the light and under the frost (D-315), which after a death of hunger or in a fight stands nowhere; after a completion no badge stands there, the mage stands in colour and specks of light rise over the clearing and go out, in the full gold of the light. At the stop at a discovery that the first attack makes, the creature already stands beside the mage, with no run in, and the turns of the fight begin, and the camera comes closer, at „Wznów”.

Where one of these moments finds the camera still closer from a fight, the one it ends included, the camera goes back to its usual distance (D-349) together with the effect, and the last image stands at that distance.

At the discovery of an archetype (D-541) the icon of the archetype comes out on a plaque as the icon of every other thing discovered does, and the figure of the archetype already stands beside the character in its starting clothes and in the frames of standing, as D-316 places it, with no run in. Where the map run ends in that game minute, the scene shows no such figure.

Where the map run ends in the game minute of a discovery the scene shows the effect of the end alone, and a moment has just begun where the events of the simulation call that returned the state carry it (D-04), so a scene drawn again on the same moment, after a return to the screen, a reload or a load, shows the last image of the effect at once (D-317, D-319). A scene under the system's setting for reduced motion shows the last image at once too (D-317).

The frame of the plaque of a discovery stands in `discovery`, a role of the kind text, though it is no text, with a contrast ratio of at least 3:1 against `panel`, the solid background of the plaque, and the icon on the plaque stands in `text-strong`, a role of the kind text, though it is no text and no text stands beside it (D-43).

- **Scope:** browser-view

### D-364 — How does the character show a gathering?

While the character gathers, with „Zbierz” or „Obchód”, it repeats the movement of the resource the target names, from the moment it stands at the prop to the end of the action, at a beat that does not follow the pace, facing the prop, and with „Obchód” it walks between the repeats to another spot around the prop. The movement is a continuing occupation of the character and no effect of an ordinary event, so the limit of D-317 does not bind it.

With „Obchód” the character crosses to the other side of the prop after each repeat, and there it may cover a neighbouring prop or the campfire for a while.

- **Scope:** browser-view · simulation

### D-365 — What flies when something is gathered?

When a gathering ends with a piece more in the backpack, the icon of the gathered resource, the one the game's data gives it and the drawing of the map shows, flies in an arc from the prop of the resource to the mage on a small plaque on a solid `panel` background, and vanishes at the mage. „Obchód” sends one icon for its whole result.

The icon on its plaque stands in `text-strong`, a role of the kind text, though it is no text and no text stands beside it, the role the icon in the badge over the mage's head takes too (D-320).

At the end of „Przywołaj” the icon of the thing it brings flies to the mage in the same way, from where it flies at a gathering of that thing.

At the end of „Odłup” and of „Rozłup” the icon of the ore flies in the same way from its prop, one icon for the whole result.

- **Scope:** browser-view

### D-366 — Where does the dust of a miss stand?

When „Zbierz” or „Odłup” ends with no piece more in the backpack, a cloud of dust stands at the prop of the resource.

- **Scope:** browser-view

### D-367 — Which readings of the game show an effect of the end of a gathering?

The scene shows an effect of the end of a gathering, D-365 or D-366, only in a reading of a map run that goes on, drawn from a previous reading of the same map run, in which exactly one gathering ended and no action that takes pieces out of the backpack ended, and which a map run started does not accompany; it places the effect at the place the mage stands or walks to at the previous reading, or, with „Obchód”, which walks between the two sides of its prop (D-364), at the place the character has reached, and the icon of D-365 goes on with a character whose „Obchód” goes on. Any other reading starts none, so that an effect overdue when its turn comes, one at a stop or in a reading that carries several ends, is dropped; an effect already running finishes, standing still while the scene does, unless the map run is left, the scene is hidden — by leaving the screen of the run or by the end-of-run window that stands in its place (D-370) — or a new map run starts, and an effect of a gathering that comes while another still runs takes its place, while the effects of the wolf (D-316), which belong to another part of the scene, are neither taken by it nor take it.

„Przywołaj”, „Odłup” and „Rozłup” count here as gatherings, and „Rozbierz — ognisko”, which puts sticks into the backpack, shuts the effect out as an action that takes pieces out of the backpack does.

- **Scope:** browser-view

### D-372 — What does the frost on the edges of the scene's frame show?

The scene shows frost on the edges of its frame, never over its whole area (D-317), that follows the temperature of the character's body: none at 37 °C, growing in thickness as the body cools to 35 °C, at 36 °C half of its full thickness, 16 pixels of the scene at its deepest while the character is chilled, whatever the size of the scene on the screen, and taken back as the character warms at a fire. Its inner edge is ragged, so its thickness is the depth of its deepest teeth, and where there is any frost it starts at two pixels of thickness, the outline together with the fill. The frost lies over the light of the scene (D-315).

- **Scope:** browser-view · simulation

### D-415 — Who picks the colours and the drawings of the scene, and who judges whether an effect is seen?

The maker of a change to the scene picks the colours of its light, its weather, its effects and its frost, and judges, from the numbers and the picture the request of the change shows, whether the colour of an effect stands out from the prop it stands at and whether another element of the scene covers it; the merge does not wait for the human, who may have any of it changed afterwards. No threshold decides either, and a threshold binds only where a decision gives it, as D-271 gives the outline or the fill of the frost 3:1 against the ground it lies on. The cold layer after a death of cold (D-322) keeps the colour the human chose for it, and only the human changes it.

A picture of a pack — of a character, a creature, a thing or the forest — gives way only to a drawing the human chose (D-271). A drawing the human chose is not changed without the human, also where it is hardly seen by night. A thing with no picture in the scene, such as the prop of a new action or a new resource, the maker draws, and the merge does not wait for the human, who may have the drawing changed afterwards.

The landscapes of the other eleven kinds of place (D-314) the maker draws from the accepted description of what each of them shows, and the merge does not wait for the human, who may have any of them changed afterwards.

A movement drawn for a character or a creature whose drawing the human chose enters the game without asking the human again; the request of the change shows it in motion, and the human may have it changed.

- **Scope:** browser-view

### D-540 — Which figure does the scene show?

The scene shows the character of the map run by the frames of its archetype, which the game's data name for each archetype. What the decisions of the foundation give the mage as the figure of the scene, of the picture band of Siedziba and of the screen Postać — where it goes for an action, how it walks, what stands over its head, where it stands in the frame — holds for the figure of every archetype.

Once its own drawing is chosen (D-271), the figure wears, in the scene and in every picture of a player's character that D-272 places, save the one in a window of the tutorial, what the character has on its gear: a hat, a coat, leggings, a shield, a pack on the back and a weapon in the hand, each seen from the moment it is put on until it is taken off or worn out. A weapon is in the hand that strikes in every movement that leaves that hand free, as the game's data say of each movement, and is not seen while that hand gathers, works or holds another thing. The pickaxe is in that hand as a weapon is, though it is none (D-953).

The clothes an archetype starts in are a part of its figure and no item: they take no slot and give no warmth, and a worn item covers them. Outside the scene the figure wears what the tiles of its gear show, in the scene what the character has in that map run and in a fight what the turn shown leaves on it (D-830).

The sword is held in the hand by its hilt, with a grip and an angle of its own in every movement that shows it, so that it never looks as if it hung in front of the figure.

- **Scope:** browser-view · simulation

### D-551 — What does the player see where the browser cannot draw the scene?

Where the browser cannot draw the scene, or stops being able to during a map run, the map run goes on, and in the place of the scene stands a still picture of the landscape of the map's kind of place, one file for each kind, with nothing laid over it, and under it, on a solid background, a sentence that the animation cannot be shown now and that the game still works. Once the browser can draw the scene again, the scene comes back by itself at the current moment of the map run. The game keeps no second, simpler scene.

The still picture shows the layout of the first map of its kind in the order of the game's data, so on every other map of the kind the things of the landscape may stand in other places in it than in the scene.

An error in the scene's own code ends the same way and leaves the rest of the screen working, and the scene is tried again only at the next entry to the screen of a map run.

- **Scope:** browser-view

### D-552 — What stands in the place of the scene until its pictures have loaded?

Until the pictures the scene needs for the map have loaded, the still picture of the map's kind of place, one of the twelve that D-551 gives, stands in the place of the scene, with no sentence under it. It comes with the code of the game itself, so the place of the scene is never empty. When the scene takes its place, nothing of the landscape moves on the first map of a kind, while on the other maps of the kind, and on those alone, the things of the landscape may change place, since the picture shows the layout of the first (D-551).

Where some of the scene's pictures do not load, the game asks once more for the missing ones, and no sentence stands meanwhile. Where that fails too, the player sees the still picture with the sentence, as D-551 gives, and the game tries to load the pictures again at the next entry to the screen of a map run.

- **Scope:** browser-view · build-tools

### D-553 — Where do the colours and strengths of the scene's light stand?

The colours and the strengths of the scene's light and of its weather stand in the file of design tokens of the browser view, and the scene reads them from there. The data of a map name its time of day and its weather by a word alone, and the game's data name no colour of the light or of the weather.

- **Scope:** browser-view · simulation

### D-555 — When does the scene draw no frames?

Where time stands and nothing in the scene changes, and where the scene is out of sight, the scene draws no further frames. At each change of what is to be seen, in the player's pause too, it draws one frame all the same, such as after its pictures have loaded, after a change of its size, after „Restart” and after a load.

- **Scope:** browser-view

### D-620 — What gives the scene its light and its weather?

The light and the weather of the scene come from the map: the game's data give each map one time of day and one weather, which stay the same through the map run and change no rule of the game. Over that light the streak lays a slight warmth that grows evenly to the streak the map's condition asks for, and full warm gold comes only at a completion. A loss of the streak takes the warmth back over 2 s, and in the player's pause and at a discovery the return waits until the scene goes on; at a death, at a completion, at the start of a map run, after „Restart” and after a load the light stands at once where it belongs.

No light and no weather of a map greys the scene as the pause does or lays blue over it as a death of cold does (D-322). The warmth and the gold change the hue of the picture and leave its brightness as it is, so a completion at night stands in gold and stays dark.

- **Scope:** browser-view · simulation

### D-621 — May two maps have the same time of day together with the same weather?

Two maps of one kind of place (D-314) never have the same time of day together with the same weather (D-620), while maps of different kinds may.

- **Scope:** simulation

### D-622 — How does a landscape stand in the game's data, and what does a layout keep clear?

The game's data give each kind of place (D-314) its pictures, its tile of the ground and the edges of the frame by which a picture of it may leave the frame, and each map a layout of its own: a list of placed elements — far strips at the horizon, marks on the ground, standing things, side walls and the line where the ground ends — whose places are the same in every map run. An element names its picture and its place and holds no size, since the one place in the code that gives the scene its perspective (D-349) gives every size, and a landscape stays whole where that place gives all its things one scale. A layout belongs to one kind and to one map, and no two maps of one kind have the same elements in the same places.

No standing thing, wall or far strip of a layout covers a character, a creature, the campfire or a prop at any place where the scene puts one, or the paths of the specks of light after a completion (D-322). Beside the campfire each layout leaves room for eight props, one for each resource, none over another and none farther away than the berry bush, of which at most six are taken on a map at once, and only marks lying flat on the ground enter that room. A landscape that cannot hold eight without losing what its kind of place shows is not drawn anew for them: its layout is named beside the check of the layouts with the part of the room it takes and the number of props it still holds, and it keeps every other rule.

Each layout gives one point on the left and one on the right of the clearing, each on a standing thing, a wall or a far strip, out of which the plaques of a discovery come (D-322), and nothing in a landscape looks like a prop to gather.

The layout of a map whose data place a furnace also keeps clear the place where the scene draws it, which lies over no prop and not over the campfire, and no other layout has to. A far strip, drawn behind everything that stands, may reach into that place.

- **Scope:** simulation · browser-view

### D-640 — How are the game's own characters and animals drawn?

The own mage and the own craftsman are composed of parts that movement shifts, and clothing is drawn on those parts once, in a few arrangements. A worn item takes the place of the starting clothes of its gear place and of no other.

The own wolf, bear and fox have ready frames, and a pose they lack is drawn in.

- **Scope:** browser-view · build-tools

### D-710 — How is a character's movement described?

A character's movement is described in the game's data apart from any drawing, so one description moves every character, and a new character takes it with no movement written anew. The gathering of each resource is described so and uses no sheet, while the movements that the sheets of an archetype hold — standing, running and dying — stay on those sheets.

The description gives the rhythm of the movement, whether it repeats, when it plays — on the way, at the place or both, and at the place where it says nothing — what each hand holds, and the image the movement stands on under the system's setting for reduced motion (D-317). The data that give an action its movement may put another thing into a hand than the description names.

Given less time than its length, the whole movement goes faster, and given more it goes no slower; one that does not repeat stands on its last image for as long as what the character does goes on. A described movement keeps the rhythm of its description, on the way too, in place of the beat of 160 ms (D-319), and that rhythm follows no pace, except that a described movement that does not repeat fits into a shorter time of what the character does; there this decision prevails over D-316 and D-319.

- **Scope:** simulation · browser-view

### D-711 — How does the scene draw a described movement?

The scene puts the figure of a described movement (D-710) together from the part drawings of its archetype, moved by whole pixels and turned by quarter turns alone, and the figure is one for its shadow, for the glow of Otulina and for the badge over its head. A held thing is a picture of its own, held by its grip at the hand.

An animal moves by a description of its own, made of its own frames (D-834). A figure that lacks a drawing the movement needs looks as it does with no movement, never half drawn.

The part drawings and the pictures of the held things other than the weapons and the pickaxe are among the pictures the scene loads (D-552) only while the game's data play a described movement; the pictures of the weapons and of the pickaxe are among them together with the layers of the figure.

- **Scope:** browser-view · simulation

### D-720 — How does the scene show what the character does?

The scene shows every action of a fight by a movement of its own and, where the action uses a thing, by that thing held in the hand (D-832), and an action of a fight that uses no thing, as „Kopnij” and „Odskocz”, by a movement alone, so that a player who reads no word tells one action from another at 1×. The game's data name the movement of each action of a fight, a movement for each thing a creature does, a picture of each weapon and a picture of each item worn on the head, the torso, the legs, in the second hand or on the back, and each of these enters the game together with them.

One action a fight holds departs from this: at „Załóż” the character draws a belt round its waist and buckles it, in a fight as outside it, and that movement and the belt in its hands are the same whatever it puts on.

The scene shows „Zbierz” and „Obchód” by the movement and the prop of the resource they gather, where „Obchód” also walks between spots around the prop and „Zbierz” stays at it, so that a player who reads no word tells one action from another at 1×. The game's data name the movement and the prop of each resource, the prop being the thing it is gathered from in the scene, and both enter the game together with the resource. Resources may share a movement, since the character goes to the prop of the very resource it gathers.

Outside a fight the scene shows every action but „Zbierz” and „Obchód” by a movement, which the game's data name and which enters the game together with the action. These actions may share a movement and a thing held in the hand, with one another and with a gathering. At „Idź” and „Idź — ognisko” the character goes in its ordinary step, with no prop in its hands.

„Odłup” and „Rozłup” are such actions, done at the prop of their material, which the character faces and works at with the pickaxe of its main hand. The two may share a movement, with each other and with „Wytwórz”.

Where one of these actions has a prop, the prop is held in the hand and does not tell which item is its target; only at „Opatrz” and „Naostrz” does it differ with the item. The weapon the character wields is no prop of an action: D-540 says when it is in the hand. At an action done at the campfire the character faces the campfire, and at „Eksploruj”, „Wędruj”, „Idź” and „Idź — ognisko” it faces right once it stands at the right edge, where at the last three it walks on in place for as long as the action lasts.

Outside a fight a movement that repeats keeps its own beat at every pace, so at a faster pace it may be cut short, show as a glimpse or not show at all.

At „Rozpal — piec”, „Dołóż do pieca”, „Rozdmuchaj — piec”, „Przekuj” and the making of a thing of the furnace the character goes to the furnace, faces it and works there, in a movement and with a thing in the hand that it may share with other actions, such as those of „Wytwórz”. „Idź — piec” is shown as „Idź — ognisko” is.

- **Scope:** browser-view · simulation

### D-830 — What does the scene show of a fight?

Through the minutes of a fight the scene shows its real turns one after another: each strike, kick, dodge, spell and other action the character's program picked and each action of the creature, in the order the encounter gives them and with their outcome. It reads them from a function of the simulation that gives, at the attack, the turns the fight resolves to with the program as it stands, computed anew after every change of the program, and it invents no blow; the turns take effect when D-141 says.

An attack whose end lies farther ahead than a fight lasts, which only a saved game state changed by hand holds (D-386), gets no turns from that function.

The turns divide the time of the fight among them, so here a movement is played faster the more turns there are, and a turn too short to show is passed over. When time goes on after a change of the program in a fight, the scene goes back to the first turn that changed and shows the rest from it, or goes on without going back where that turn's time has not yet begun, and the turns still to be shown divide the time that is left. After a load in a fight, or a return to the screen of the map run, the turns divide its whole time as usual.

- **Scope:** browser-view · simulation

### D-831 — How does the scene give a turn of a fight its time?

In a turn of a fight the scene plays the action of each side together with the other side's answer to it, in the order the fight took them, and no movement goes slower than its own length. A turn longer than its movements begins with the threat of both sides, the creature swaying with its head down and its teeth bared and the character standing ready, and ends with the movements; in a shorter one all the movements go faster by one share and no threat stands before them. After the last turn its last image stands until the outcome of the fight comes.

A creature that loses its turn does not threaten in it: the whole turn shows that it loses it, and only the character stands ready. Where the character acts first and its spell takes the turn of the creature away in that same turn, the creature stands still until the spell and shows the loss from the spell on. Where the power of its weapon takes that turn away (D-791), the creature stands still until the blow, is hit by it and shows the loss once the blow is over.

The answer of a creature to a blow, a kick and a throw begins when they hit, and the length of the turn stays the same for it. The time the answer needs comes first from the threat at the start of the turn; where that is not enough the answer is shorter, and where that is not enough either, it begins together with that movement.

Where no blow falls because the map is solved before the fight is resolved, both sides threaten each other until then. A turn too short for a player to tell its actions is passed over and never made up for, the last one too, and through its time both sides threaten each other, also where the creature loses that turn.

A change of the pace takes back no turn and plays none twice: a movement that has begun ends at the new pace, no slower than its own length, and only the free time before the movements still to come changes. A turn counts as changed by a change of the program (D-830) where what the scene shows of it has changed, and not where only the number of a rule or an amount of health has.

Under the system's setting for reduced motion (D-317) a turn shows one still picture for each of its actions, in their order, with no threat before them and no flash, and the still picture of the threat stands only where no turn is shown.

- **Scope:** browser-view · simulation

### D-832 — What does the character hold in a blow or while it dresses a wound?

While it strikes with „Uderz” the character holds in its hand the very weapon it strikes with, and while it dresses its wounds with „Ucisk” in a fight it holds, for the time of the action, the very bandage or compress it uses. A thing of „Ucisk” whose picture the game's data do not hold leaves the hand empty, and the movement plays all the same. At „Załóż” in a fight the character holds no weapon, whatever it puts on.

A hand that casts a spell in a fight holds no other thing and counts as free, so the weapon stays in it (D-540).

A weapon that breaks in the blow falls apart at the end of the blow into two pieces of its own picture, which drop, and the hand stays empty until another weapon comes into it.

At „Rzuć” the character holds the very weapon it throws until the hand lets it go; the weapon then flies whole to the creature, and the hand stays empty until another weapon comes into it. Under reduced motion the one still picture shows the weapon in the hand drawn back.

Neither the hand nor the thing in it covers the face of the character.

- **Scope:** browser-view · simulation

### D-833 — How is one blow or spell of a fight told from another?

Blows, kicks and bites bring no flash and are read from the movement of both sides, and only the spells of a fight flash. Each spell has besides its flash a movement and a picture that does not flash, by which it is known also where its flash is left out (D-317). At „Podmuch” the creature loses its balance in the turn, which looks different from its running off.

A creature's bite that takes no health looks different in the scene from one that takes health, and the character has one movement for a blow it takes and another for a blow that takes it no health.

An effect that lasts over turns (D-140) stands as a sign of its own on the creature for as long as it lasts, the lost turns of „Zawierucha”, the fire of „Żar” and the slowing of „Szron” each with another, and every sign goes with the end of the fight. Health that the fire takes is shown by that sign and by no hit, and a creature the fire beats falls from it, after the character's action where that action comes in the same turn. A reduction that waits for the next blow, as after „Odskocz”, has no sign of its own.

The cut of the creature's blows that „Kopnij w łapę” leaves (D-771) has its own sign too, at a fore paw, from the kick to the end of the fight.

An effect the power of a weapon leaves (D-791) stands as the same sign as after the spell, from the moment the blow or the throw lands, and it brings no picture of a spell and no flash. „Płomyk”, whose weakening no sign of a spell means, shows the fire of „Żar” from then to the end of that turn alone, and on a creature that already burns it shows nothing more.

- **Scope:** browser-view · simulation

### D-834 — In what form do the data hold an animal's movements?

The game's data give each creature a description of its own for each thing it does or meets in a fight: a bite that takes health, a bite held off, a dodge, a hit, a lost turn, a threat, a loss of balance, a fall, running in, running off and being blown off, also for one that no fight of the game brings that creature today. Such a description shares with that of a character's movement (D-710) the rhythm, whether the movement repeats and the image it stands on under the system's setting for reduced motion, and each of its images is a frame of that animal's own sheets moved by whole pixels, with no parts, no turning and nothing held in a hand.

A pose the sheets of an animal lack is drawn from the drawing of that same animal.

- **Scope:** simulation · browser-view

### D-835 — How does the camera of the scene come closer?

The camera comes closer by showing a smaller part of the frame, enlarged to the whole picture, so everything in the scene, near or far, grows by the same share. The lower edge of that part lies on the lower edge of the frame and its middle at the middle between the two sides of the fight, moved no farther than the edges of the frame allow.

The camera stands closer while a fight is under way and time goes on or the player's pause holds it, and at its usual distance otherwise, so at a stop in the middle of a fight it goes back and at „Wznów” it comes closer again. Each of its moves begins from what is seen at that moment, so a fight that ends before the camera has come close makes no jump. After a load in a fight, or a return to the screen of the map run, it stands closer at once.

The icon that flies to the character after a gathering (D-365) keeps its size and flies between the places where the prop and the character are seen, while the plaques of a discovery (D-322) and the specks of light after a completion keep their places in the frame.

- **Scope:** browser-view

### D-477 — How does the balance instrument bring out the stock of a program's list „Zabierz”?

In its mode `progression` the balance instrument brings out the stock of a program's list „Zabierz” by manual runs of solved candidate maps through the game's own functions: for each candidate, runs of its map by its best reference program from an empty chest until the chest holds the list or the bound of stock runs is reached, the stock being the attempt that holds the whole list with the fewest runs, the earliest on a tie. Only where no such attempt holds the whole list does a candidate get one fed attempt too, where its map lays, at a density above 0, an item of the list that the attempt holding the most pieces of the list holds fewer of than the list asks, or its best program brings out such an item of the list that no map lays at a density above 0, its own item, and its own best program took its stock from a map, its supplier. The stock is then the best of all the attempts, one that holds the whole list first, then fewer runs, else more pieces of the list, the attempts from an empty chest standing first, so a fed attempt is taken only where it is strictly better.

A fed attempt runs in one game state with one chest that starts empty: while the chest holds fewer of an own item of the candidate than the list asks, runs of the supplier by its best program fill the chest up to what the candidate's own stock held of each item its best program takes, and a run of the candidate by its best program follows, and after them a closing fill by the supplier brings each other item of the measured list up to the count the list asks. The runs of the candidate, each fill and the closing fill each stay within the bound of stock runs, a fill that does not reach its target ends the runs of the candidate, and the runs of a supplier are never fed themselves, so a fed attempt is one level deep. An item of the list that no map of the game's data lays, at a density above 0, and that the list „Wynieś” of a candidate's best program names is an own item of that candidate too, so that a fed attempt brings out what the candidate's runs make of what its supplier brings, as the bandages that the runs of a map make of the moss its supplier brings.

The candidate maps of a measured map are the maps that stand before it in the order of the rows of the game maps' data and that can be solved (D-438), save those D-982 leaves out. Where a reference program names gear (D-438), the list that its stock brings out holds, besides its list „Zabierz”, one piece of each item of that gear. The best reference program of a candidate, and that of its supplier, is the one D-438 gives for its map.

Where a program names in its gear or its list „Zabierz” a thing that the craftsman alone makes, the stock brings out its ingredients in its place, by the recipes, down to things of another make, and the instrument makes it from them, none where one lacks; its piece takes the middle of each interval of its kind (D-472), with no branch and no chance.

How the instrument enchants a named thing, D-794 gives; whose runs give the stock and what leaves a program, D-982; and how ore comes into a stock of the mage, D-956.

- **Scope:** balance-tools

### D-982 — From which maps, and by whose runs, does the balance instrument take the stock of a measured map?

A map measured only with characters of other archetypes than the mage is neither a candidate map nor a supplier for a map measured with the mage (D-438), save that such a map gives the mage the materials taken by extraction alone, as D-956 gives. A candidate or a supplier measured with the archetype of the measured map's character runs with a character of that archetype and the best program for it, and any other with the archetype it is measured with.

In a measurement with the mage, on the map where the craftsman is met and on those before it, a thing that the craftsman alone makes leaves the gear and the list of a program, and in a measurement with the craftsman it stays in both there too (D-438).

On a map whose data say that things of ore do not count on it (D-438), whatever archetype measures it, every material taken by extraction alone and every thing made from one, directly or through other things, leaves the gear and the list of a program, with its enchantment and before any ingredient takes its place, and it leaves the chest that the stock brought out, so that no map of the mage before it brings such a thing round. Where the instrument compares a map with the map that opens it (D-448) and either of the two says so, these things leave the program and the chest on both, and the stock is not brought out anew.

- **Scope:** balance-tools

### D-451 — Where does an action take the piece it uses from?

A character has gear apart from its backpack: what it wears, what it wields and what it has at hand. An action that uses a piece of a kind kept piece by piece uses the piece the gear holds. „Odnów — {rzecz}” renews the piece the main hand holds, and no club that lies in the backpack or the chest.

„Skrzesaj” takes the piece it uses, the flint, from the backpack, where the flint lies, and none from the gear (D-560). „Naostrz” sharpens the tool the gear holds, a hatchet in a pocket or a pickaxe in the main hand, and where it uses up no stone it takes the use of a whetstone from the backpack (D-955). No other action uses such a piece of the backpack.

„Wielka odnowa” mends the weapon of the main hand and the shield of the second hand, and no piece of the backpack or the chest (D-773).

Two actions at a furnace take a piece from the backpack as well: „Rozpal — piec” the flint, as „Skrzesaj” does (D-560), and „Przekuj — miecz” the sword it turns into ore, never the one in the main hand (D-995).

- **Scope:** simulation · browser-view

### D-467 — Where does the player read the wear of a piece of the gear and of a flint?

The player reads how many blows the weapon in the main hand of a character has left out of the limit its data give, in the form „{Przedmiot} — {n}/{limit} ciosów”, such as „Tłuk — 14/20 ciosów”. On the screen of a map run it stands in the badge of the piece of the main hand in the gear (D-311); on the screen Postać it stands in a line beside the tiles of the gear in the computer layout and under them in the phone layout and in the header of the pick of the main hand, and the tile of the main hand keeps its icon alone and carries it in the name a screen reader reads for the tile. Where the weapon is kept piece by piece, the blows left and the limit read are those of the piece in the main hand, its own wear and its own limit (D-471), and the words of that piece give its damage beside its wear, as one number, „{Przedmiot} — {n}/{limit} ciosów, {d} obrażeń”, such as „Tłuk — 16/22 ciosów, 14 obrażeń”, wherever they stand, the badge of a map run fitting a page area 360 px wide.

Of a hatchet in a pocket of the belt the player reads how many uses it has left out of the uses its piece withstands (D-471), in the form „{Przedmiot} — {n}/{limit} użyć”. On the screen of a map run each such hatchet stands in a badge of its own in the gear, in the order of the pockets, as „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)”, such as „toporek pod ręką (Toporek — 24/30 użyć)”, with no minutes. Elsewhere the words of the hatchet give the minutes by which it shortens beside its wear, „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej”: on the screen Postać in a line beside the tiles of the gear in the computer layout and under them in the phone layout for each pocket that holds a hatchet, after that of „Nogi” and in the order of the pockets, in the name a screen reader reads for the tile of that pocket, which keeps its icon alone, in the cells of the pick of a slot and above the pick of a held one (D-461), and in the name and the details of its tile in the chest of Siedziba (D-475).

Of a piece of clothing the player reads „{Przedmiot} — {n}/{limit} min, −{p} % chłodu” and of a shield „{Przedmiot} — {n}/{limit} ciosów, zdejmuje {r} obrażeń”, in the same places of the screen Postać and of the chest. A flint, which lies in the backpack, gives „Krzesiwo — {n}/{limit} użyć” in the name and the details of its tile in the chest, and „, {m} min szybciej” after it only where its piece shortens something; the backpack of a map run gives the number of flints alone. The words of a pickaxe and of a whetstone, D-957 gives.

The words of an enchanted piece give its enchantment after its numbers in each of these places, as „Tłuk — 16/22 ciosów, 14 obrażeń, płomyk 4”, „żar 5 na turę” or „szron” there, and „Kaftan ze skóry — 480/900 min, −26 % chłodu, ciepło 60 min”, the whole time of the warmth. On a map that suppresses „Zaklinanie przedmiotów” (D-120) the badge of the main hand in a map run gives „tu nie działa” after it, as „szron tu nie działa”, which Postać and the chest do not.

- **Scope:** browser-view

### D-469 — Which items are single pieces with numbers of their own?

The game's data say of each kind of item whether it is counted or kept piece by piece. A piece of a kind kept piece by piece carries numbers of its own, so that two swords are two different swords; a counted item, such as a stick or a berry, is a count of pieces alike, beside which a map run on a map that asks for pieces of that item made there, or of that material extracted there, keeps how many of them were made or extracted there (D-136). Clothing, shields and the tools — the hatchet, the flint, the pickaxe and the whetstone — are kept piece by piece, as the club is, and loot, food, fuel, poultices and ore are counted.

The numbers the data give a kind kept piece by piece are those of a weapon, of a piece of clothing, of a shield or of a tool, those of a tool being the minutes by which it shortens the action it serves and the uses it withstands before it breaks. The pickaxe and the whetstone shorten no action, so their data give the uses alone (D-953, D-955).

The flint is a tool kept piece by piece as the hatchet is: its making grows „Wytwarzanie narzędzi”, and its data give the uses it withstands and the minutes by which it shortens both „Skrzesaj” (D-560), „Skrzesaj — ognisko” with no item as its target included. Those minutes are 0 in the data, with no width and no bonus of a level, so that a branch alone raises them (D-562), and a „Skrzesaj” reads them from the flint of the backpack it takes.

The data mark for binding (D-562) only a weapon kept piece by piece. They mark for sharpening only a tool kept piece by piece, the hatchet and the pickaxe and neither the flint nor the whetstone, each with the uses one sharpening gives it back, and for patching only clothing, each piece of it and not the shield (D-561). The sword is kept piece by piece too, and the data mark it neither for repair nor for binding, sharpening or patching (D-996).

- **Scope:** simulation · browser-view

### D-470 — Where do the numbers of an item's piece come from?

The numbers of a piece come from its maker — the character skills and the branches the character holds at the moment the piece is made — and from chance at the moment it is made or won.

The numbers of a piece's enchantment (D-791) come from the branches that the mage enchanting it holds at the moment of the enchanting, never from chance, and no chance makes an enchanting fail. The piece keeps them, and a rank bought later changes no enchanted piece.

- **Scope:** simulation

### D-471 — Which numbers does a piece of a kind kept piece by piece carry?

Every number the game's data give a kind kept piece by piece is a number of the piece, drawn at its making or winning from its maker and chance (D-470), such as the damage of a blow and the blows a weapon withstands. The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece.

A piece may also carry an enchantment (D-791), which is drawn at no making and no winning.

- **Scope:** simulation

### D-472 — How do the maker's skill and chance set a number of a piece at its making?

The number the game's data give a kind kept piece by piece is the centre of an interval, and chance draws the number of the piece within it, the width of the interval standing in the game's data. Each level above the first, up to the fourth, of the character skill that the making of the item grows moves the interval up by a bonus that stands in the game's data, and no higher level moves it, so that a maker at the first level draws around the number of the kind.

A number that the data mark as fixed, as the sharpenings of the whetstone are (D-955), is the one exception: no chance draws it, and neither the level of the maker nor a branch moves it. Of a tool to which the data give no shortening, as the pickaxe, none is drawn.

- **Scope:** simulation

### D-473 — When does a branch of the tree that the making grows act on a piece?

A branch of the tree of the skill that the making of an item grows, which raises a number of that item, acts at the making of the piece, from the ranks its maker holds at that moment: the piece keeps it for good, a rank bought later changes no piece already made, and a character that uses a piece another made gets the branch of the maker, not its own. A branch of combat acts at the blow, from the character that strikes (D-144).

- **Scope:** simulation

### D-474 — In what order do the chest and the backpack keep pieces, and which piece does the game take where it picks?

The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place, and where the game itself picks a piece of such a kind it takes the first: at „Zabierz” (D-179), at the refill of an empty slot of the gear (D-457), at „Załóż — {rzecz}” (D-458) and at „Wyrzuć — {rzecz}” (D-484). At „Wynieś” the pieces that came first to the backpack go to the chest and the newer pieces beyond them are lost (D-179, D-183). The pick of a slot on the screen Postać and the chest of Siedziba show the pieces of one kind in that order (D-461, D-475).

On a map that asks for pieces made or extracted there (D-136), „Wyrzuć — {rzecz}” takes a piece that does not count before one that counts, and among those the one that came first.

- **Scope:** simulation · browser-view

### D-475 — How do the chest of Siedziba, the end-of-run window and the lists of the trip plan show pieces?

The chest of Siedziba shows each piece of a kind kept piece by piece as a tile of its own with no count, its numbers standing in its name under the pointer and in its details, the pieces of one kind in the order they came into the chest, and a counted item as one tile of its kind with its count. The end-of-run window (D-185) and the lists of the trip plan (D-181) count the pieces of a kind kept piece by piece by kind, as they count counted items, such as „tłuk 2”.

- **Scope:** browser-view

### D-476 — Does the game give a piece of a kind kept piece by piece in a way other than making it?

The game gives a piece of a kind kept piece by piece by its making alone and has no way of winning one. The numbers of a made piece and of a won piece are drawn by one mechanism of chance, so that a way of winning that a later change brings gives its pieces numbers by the mechanism the making uses (D-470, D-22).

- **Scope:** simulation

### D-561 — How does a flint wear, and how do „Naostrz” and „Załataj” give wear back?

Each finished „Skrzesaj” takes one use from the flint of the backpack that it takes, the first of them to come there (D-23), and a flint whose borne uses reach the uses it withstands breaks and leaves the backpack. With the branch „Oszczędne krzesanie” bought, chance decides whether a finished „Skrzesaj” takes no use, by the chance its ranks give (D-562), from a random generator of its own (D-22).

The bought branch „Ostrzenie” of „Wytwarzanie narzędzi” opens „Naostrz — {narzędzie}”, whose targets are the items the game's data mark for sharpening, the hatchet and the pickaxe. Outside combat it sharpens the hatchet of the pockets of the belt that „Zbierz — Patyk” takes (D-145), or the pickaxe of the main hand, uses up one stone from the backpack, lasts 10 game minutes and gives back the uses of wear the data of that tool name, 10 to a hatchet and 20 to a pickaxe, and it is not carried out until that tool has lost at least as many uses, nor where no such tool stands in its place. Where the backpack holds no stone, one use of a whetstone takes the place of the stone (D-955).

The bought branch „Łatanie” of „Wytwarzanie ubrań” opens „Załataj — {ubranie}”, whose targets are the items the game's data mark for patching, each piece of clothing and not the shield. Outside combat it patches the piece the character wears in the place of that clothing, uses up two fibres from the backpack, lasts 10 game minutes and gives back 120 minutes of wear, and it is not carried out until that piece has lost at least 120 minutes, nor where the character does not wear it. Where the piece breaks while it is patched, the action ends with no effect: the fibres stay in the backpack and the practice does not grow.

„Naostrz” grows „Wytwarzanie narzędzi” and „Załataj” grows „Wytwarzanie ubrań”.

- **Scope:** simulation

### D-791 — What does the enchantment of a piece of an item give?

An enchantment puts the power of a spell into a weapon kept piece by piece, „płomyk”, „żar” or „szron”, or into a piece of clothing, „ciepło”, and the power acts by itself in the hands of any character: in a weapon once an encounter, in clothing in the first minutes of a map run that D-58 gives. A map that suppresses enchanting silences the power (D-120). A shield, a tool and a counted item take no enchantment.

A piece carries one enchantment for good: „płomyk” alone gives way, to „żar” or „szron”, and the power a piece carries is not put into it again, also where the mage has bought a branch since. „Odnów”, „Wielka odnowa”, „Napraw” and „Załataj” leave the enchantment as it was.

The power of a weapon acts at the first blow of „Uderz” or throw of „Rzuć” with it at which nothing makes the power wait, after the damage of the blow and while the creature lives, also where the weapon breaks at that blow or is lost by the throw (D-774). One power acts in an encounter, and only a power that acted counts, so where the power of one weapon only waited, that of another acts. The acting of a power gives no practice.

„Płomyk” takes 4 damage off the creature's nearest blow and acts at the blow that carries it, so it spends the one power of the encounter at once, while the weakening waits for the creature's blow, goes with it and is lost at the end of the encounter. It stands beside the waiting reduction of D-144, neither replacing the other, and is taken off after that reduction and before the shield. By itself it never brings a blow to zero: a blow that takes at least 1 after the waiting reduction takes at least 1 after „płomyk” too.

„Żar” and „szron” are the effects over turns of D-140 with numbers of their own, a burning of 5 damage a turn for 4 of the creature's turns and a slowing for 1, which the branches of the spells „Żar” and „Szron” do not change, while „Podsycenie” acts on that burning too. „Żar” waits while the creature burns and „szron” while the creature is slowed or stunned, and a power that waits is not spent and acts at the first blow with the same weapon after the last turn of that effect. While such an effect of a weapon lasts, the spell of the same effect is not carried out, as while its own lasts (D-582).

The numbers of the powers stand in the game's data (D-18).

- **Scope:** simulation

### D-792 — How does a mage enchant a piece of an item, and what does it cost?

The mage enchants on a map run, by a program rule and outside combat, with one action for each power: „Zaklnij płomykiem — {broń}”, „Zaklnij żarem — {broń}”, „Zaklnij szronem — {broń}” and „Zaklnij ciepłem — {ubranie}”. The targets of the first three are the weapons the game's data mark for it, each weapon kept piece by piece, and those of the last each piece of clothing. The mage enchants the weapon its main hand holds or the clothing it wears, and takes neither from the backpack.

Each enchanting uses up 1 wolf's fang from the backpack and takes 40 nature energy and 60 game minutes, the same for every power and every target, also where „żar” or „szron” takes the place of „płomyk”. The fang and the energy leave in its last minute, together with the effect, so an enchanting that an attack interrupts is lost (D-20) and costs time alone. The same holds where the clothing breaks while it is enchanted: the action ends with no effect and the practice does not grow.

Each finished enchanting, one that takes the place of „płomyk” included, adds one practice to „Zaklinanie przedmiotów” (D-193). These numbers stand in the game's data (D-18), and „Tańsze zaklinanie” lowers the energy (D-497).

- **Scope:** simulation · browser-view

### D-955 — What is the whetstone, and when does „Naostrz” use it?

The whetstone is the first thing made of ore: the craftsman makes it of two ores in 20 game minutes, which grows „Wytwarzanie narzędzi”, and it is kept piece by piece, lies in the backpack and fits no slot. It stands in for the stone that „Naostrz” uses up, for the hatchet and for the pickaxe alike, and gives back as many uses in the same time.

„Naostrz” uses up a stone from the backpack where the backpack holds one, and only where it holds none does it take one use from the whetstone, of several from the one that came first to the backpack. A whetstone at its last use breaks and leaves the backpack.

The whetstone holds 6 sharpenings, a number its data mark as fixed (D-472): neither chance, nor the level of its maker, nor „Wytrzymałe narzędzia” or „Ostrzejsze narzędzia” changes it, while „Sprawne ręce” shortens its making. The number is a starting value in the data (D-18).

- **Scope:** simulation

### D-957 — Where does the player read the wear of a pickaxe and of a whetstone?

Of a pickaxe the player reads „Kilof — {n}/{limit} użyć”, such as „Kilof — 24/30 użyć”, with no minutes, since it shortens no action. The words stand where those of a weapon of the main hand stand (D-467) — in the badge of the gear on the screen of a map run, in the line by the tiles of the gear, in the header of the pick and in the name of the tile on the screen Postać — and in the name and the details of its tile in the chest of Siedziba.

Of a whetstone, which lies in the backpack, the player reads „Osełka — {n}/{limit} użyć” in the name and the details of its tile in the chest of Siedziba. The backpack of a map run gives the number of whetstones alone.

- **Scope:** browser-view

### D-478 — What do the items for food, fire, healing, fighting and wearing give over what their roles have without them?

Each of these items gives a gain over what the game gives in its role without it: the dried berry more satiety for a piece of the backpack than the berry, the mushroom fewer minutes of eating than the berry, the firewood more minutes of burning for a piece of the backpack than the stick, the torch more minutes of burning and more warmth than the stick, and the poultice more healing than the bandage.

The stone knife wears more slowly than the club, the spear deals more damage than the club, and the fang knife is better in its numbers than the stone knife. Each piece of clothing makes the body cool more slowly than it does without it, the leather tunic more slowly than the fibre tunic too and the fur tunic more slowly than the leather one, and the hide shield makes the damage of a blow lower than with a second hand without it.

Beyond these comparisons the numbers of these items are no requirement of the game.

- **Scope:** simulation

### D-996 — What is the sword, and what acts on it?

The sword, „miecz”, is a weapon kept piece by piece (D-469) that either archetype holds in the main hand (D-456), made of 6 ores and one rope in 40 game minutes at a burning furnace alone (D-994). Its data give the damage 18, with an interval 4 wide and a bonus of 1, and 40 blows, with an interval 6 wide and a bonus of 2, both drawn as D-472 gives by the level of „Praca przy piecu”. These numbers are starting values (D-18).

„Uderz”, „Załóż”, „Rzuć”, „Wielka odnowa” and the enchantings of a weapon (D-792) act on the sword as on every other weapon. „Napraw”, „Odnów” and the branches of „Wytwarzanie broni”, „Mocne wiązanie”, „Ostra krawędź” and „Sprawne ręce” included, do nothing to it.

- **Scope:** simulation

## Listed by heading alone

- D-03 — How is the browser view built?
- D-04 — What is the game built with?
- D-06 — How are the browser and server built together?
- D-07 — How is the work of the game split between the server and the browser?
- D-18 — Where does the game's content live?
- D-263 — Which tool bundles the browser's code?
- D-266 — Where does the output of the browser's compilation stand?
- D-532 — Which memories outside the game state does the browser view draw the game from?
- D-550 — What draws the scene of a map run?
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
- D-554 — How is the scene checked?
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
- D-272 — Where may a picture of the game stand?
- D-273 — How are the files of `assets/sprites/` checked when a build takes them?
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
- D-514 — What do the buttons of the forms, of „Wyślij ponownie” and of the controls of the saved game read while they wait for the server?
- D-535 — What is the tile of a thing of the browser view?
- D-539 — Where do the layers of a joined sprite lie, and what joins them?
- D-600 — What is the drawings page, and what does it show?
- D-931 — How long may the styleguide of the browser view be?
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
- D-448 — How may a map differ from the map that opens it?
- D-449 — Which numbers of a map are requirements of the game?
- D-464 — How does a rung stand in the game's data?
- D-465 — What is a rung named?
- D-466 — Where does a new map stand in the order of the game maps' data?
- D-485 — How many rungs does a line of rungs have that grows from a wall or from a map with a new rule?
- D-993 — Where does a furnace stand on a map, and when does the player see it?
- D-997 — Does a map with a furnace ask for more than the thing made at it?
- D-140 — How does combat go?
- D-141 — When do combat turns take effect?
- D-142 — When can a creature attack a map run?
- D-143 — What does the first attack of a creature reveal?
- D-144 — What actions does a character use in combat?
- D-145 — How do the wear of a weapon and of a tool and wound dressing work today?
- D-146 — What ends an encounter?
- D-147 — What record of an encounter does the player read?
- D-148 — Where is an attacking creature pictured today?
- D-150 — Which character skills open the current combat actions?
- D-151 — Whose health do combat conditions compare?
- D-480 — What does a beaten attack leave to the character, and where does it go?
- D-580 — How do the offensive spells of the mage differ?
- D-582 — What do the spells „Żar” and „Szron” do in combat, and when can a spell whose effect lasts be cast again?
- D-771 — What does „Kopnij w łapę” do in combat?
- D-774 — What does „Rzuć” do with a weapon?
- D-164 — Who owns a program?
- D-165 — How does the game state tell one program from another?
- D-166 — Where does the player see the player's programs and pick the one to edit?
- D-167 — What can the player do with the list of programs?
- D-168 — What becomes of a map run whose copy's program the player deletes?
- D-169 — How is a program named?
- D-170 — Which programs are assigned to a character, and where does the player assign them?
- D-171 — How does the program panel show the copy and its unsaved changes?
- D-172 — How does the game announce a save of the copy over a program that changed?
- D-173 — What can the player do with the copy after a map run ends?
- D-174 — How does the player switch the character to another program during a map run?
- D-384 — Which program does the program panel show when the one it showed is gone?
- D-442 — How does the game state count the changes of a program's content?
- D-990 — Which resources that the map of the map run lacks may an edit of the copy name?
- D-991 — What kinds of programs are there, and what does the player use each for?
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
- D-983 — How does the player throw counted items out of the chest of Siedziba?
- D-984 — How does the player throw a piece with numbers of its own out of the chest of Siedziba?
- D-985 — When may the player throw things out of the chest?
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
- D-423 — Which item and number does the condition „Zapas” start with in the program editor?
- D-510 — What colours does the state bar of a program rule and of a rule group take in the program editor?
- D-516 — Which controls does a list of a condition hold in the editing of a rule, and of which shared controls are they made?
- D-811 — How does the program editor set apart the two rules an explanation of the mark speaks of?
- D-987 — How does the player copy a program rule or a rule group?
- D-289 — What does the rule panel show greyed, and with which reason?
- D-291 — Which icon stands for an action?
- D-299 — Does the pick of the rule panel hold a search or a row of recent picks?
- D-302 — What does the rule panel of the copy say of the streak?
- D-306 — How does the rule panel take the player through a rule?
- D-308 — What state does a program rule show during a map run?
- D-309 — What do the signs of a program rule show in the minutes of an attack?
- D-350 — How does the editing of a rule meet the folding of the rule group of its rule?
- D-363 — Where does the player read what an action costs?
- D-486 — How does the player read what the colours of a program's rules mean and what an action, a condition and an item are before picking one?
- D-988 — When does a condition suggest the action of a program rule?
- D-989 — Which actions may a condition write into a rule by itself?
- D-999 — What price do the actions at a furnace show?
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
- D-986 — What does the page of a map say of a figure the player has not met?
- D-1000 — What does the page of a map say of a furnace?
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
- D-930 — What does the gear on the screen of a map run name?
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
- D-427 — Where do the reference programs stand?
- D-959 — What must sharpening give on a map with ore?
- D-439 — How does the game judge a program before an earning loop?
- D-440 — What does the game remember of a judging, and what stands beside the list „Program”?
- D-441 — Where does the game keep the last judging of each character, program and map?
- D-452 — Whose is the gear, and where does the player put it on from?
- D-453 — When may the player change a character's gear?
- D-454 — Does the screen Postać show a slot of the gear that nothing fits?
- D-455 — Is the gear a backpack?
- D-456 — Which slots does the gear have, and which item fits which?
- D-457 — When does an empty slot of the gear take a piece from the backpack?
- D-458 — Which action puts a piece on the gear, and what does it do?
- D-459 — What does the condition „Miejsce wyposażenia” ask?
- D-460 — How is the gear of a character in an earning loop merged at the end of a map run?
- D-461 — How does the player change the gear on the screen Postać?
- D-462 — What do the tiles of a character in an earning loop show?
- D-463 — How does the game state count the player's acts that erase a character's judgings?
- D-481 — How do clothing and a shield wear?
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
- D-810 — When does the game advise writing a common condition of program rules in a rule group?
- D-660 — How does the browser keep the files of the game?
- D-661 — What does the game do when the outcome of a reset of the whole game is unknown?
