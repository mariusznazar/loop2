# decision_index.py: index of the decisions of the log

Log: foundations/decisions.md
Listed in full: 79. Listed by heading alone: 0.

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

Carried are the characters with their gear, practice, branches and completed maps, the chest, the spent uses of the resurrection, the Understanding, the opened maps, the programs with their trip plans and the characters' picks of them, the hints shown, the pace and the counters of numbers. A bad or unknown value takes with it only the thing it belongs to — a piece, a skill, a program — and not the character that holds it, and a character is lost only where the data lack its archetype, its gear then going to the chest.

The version rises with every change of the shape, and also with a change that leaves the shape as it is but after which an older document describes a game the rules no longer make, in which something new would never come to the player.

The judgings the browser remembers (D-441) are no part of the saved game state: a discarded saved game state takes none of them along, and the game started anew shows none of those remembered for the game discarded. A carried game, made at the moment of its carrying (D-04), shows none of them either.

The server keeps as the previous save (D-399) also the saved game state that the load refused, whatever the reason of the refusal, a saved game state loaded after a conflict (D-209) included, once it accepts the first save after the refusal (D-399); where it refuses that save, as one of a lower version than the stored saved game state (D-210), nothing moves and the refused saved game state stays the current one. The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit — whether the load read a saved game state the server sent or the unsaved game state kept in the page's memory (D-211), and the server knows that save by its mark, not by its version, reading nothing of the game.

- **Scope:** simulation, browser-view, account-server

### D-207 — When does the game save the game state on the server?

The game saves the game state on the server by itself right after each change of it the player makes — among them an edit of a program or of the copy, an act on the list of programs, creating a character, sending one, „Puść w pętlę”, „Zatrzymaj”, „Odbierz”, buying a branch rank, „Restart”, „Zakończ”, „Zamknij” of the report, a pause and a pace — right after a manual map run ends in a completion or in the character's death, right after a reading of the clock or a catch-up whose result ended map runs of earning loops, with one save for that result, every 30 real seconds while a manual map run passes, and once more when the page becomes hidden, closing included, with no guarantee that this last save arrives. The 30-second rhythm and the hidden page send the game state only where it changed since the save last sent, or where the save last sent failed, the save time of a document being no change of it; the browser has at most one save request in flight, each sent with `keepalive`, and a moment of saving during one is sent after its answer, unless that request is the save before a logout that goes on (D-97). A save whose body is larger than 64 KiB is not sent and counts as refused as too large (D-208).

The game also saves the game state right after a hint of the tutorial (D-482) comes to count as shown. It saves at once as well after the carrying of a saved game state (D-206, D-213), a restore (D-544) and a reset of a part of the game (D-402). From the sending of the save that a reset or a restore makes of the present game until that act ends, the game stands still: the clock makes no reading, the game state takes no change, and no moment of saving counts, the 30-second rhythm, the hidden page and a retry of D-208 included.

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

„Postacie” takes the characters with their practice, branches, gear and loops and the manual map run with its backpack, and brings the resurrection back in full; „Skrzynka” empties the chest and leaves worn gear, the map run and the loops; „Mapy” leaves open the maps a new game opens, makes the characters forget which maps they completed and closes the map run and the loops as D-546 gives; „Odkrycia” brings the Understanding back to that of a new game; „Programy” leaves one empty program, the map run and the loops going on with their copies. „Mapy” acts before „Skrzynka”, so with both the backpacks are lost, and with „Mapy” alone what does not fit in the chest is, and the window says so. „Wszystko” gives a new game, its hints from the start, while every other scope keeps the moment the game was made, the hints shown, the pace and the counters of numbers.

After the confirmation the page saves the present game first, the game standing still from then on as D-207 gives, with the control disabled and „Wyloguj” not pressable, and where that save does not succeed, nothing is reset, the game goes on and one sentence says so. A reset of a part then makes the next game from the state just saved, at the revision that save was given, and saves it at once with the mark of D-204, one sentence above it saying that the previous game waits as the previous save. That sentence names as well the program kept from the copy of a map run, and what did not fit in the chest is named in a notice of its own above the game, which stands as D-286 gives (D-546).

For „Wszystko” the page then sends `POST /api/saved-game-reset`, and the server, in one transaction that reads the account's blocked state, its privilege and its saved game state, moves the saved game state to the previous save (D-399) and leaves the account with none, answering 204 also where there was nothing to move. On 204 the page replaces the game with a new one built as for an account with no saved game state, revision 0 and no save sent at once, with one sentence above it that the game starts anew and the previous game waits as the previous save; D-209 is unchanged, so a save of the old game that reaches the server later, based on a revision other than 0, is refused.

Where an error that no code of the game handled came first (D-323), a reset that succeeds closes the game that stood, with its saving, and builds none, so the page shows the waiting screen with the sentence of the failure alone. An outcome of the saver of the game a reset built is not held for the logout of the old game, which may still wait for its answer.

- **Scope:** account-server, browser-view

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

Where the copy of the closed manual map run holds unsaved changes by the game's own measure (D-171, D-168), the game keeps it as a new program at the end of the list, named as D-169 gives, at the content revision 0; its program stays untouched, no character's pick moves to it, and the notice or the sentence above the game names it. A reset with „Mapy” or „Postacie” keeps such a copy too, unless „Programy” goes with it, which takes the copy with the programs, and the window of the reset says which of the two happens where there are unsaved changes. A copy that cannot be read is lost and named (D-96).

- **Scope:** simulation, browser-view

### D-548 — What does the carrying of a saved game state add to what the player and a character know?

Carrying adds to the Understanding of the document what a new game holds from its start and what follows from the held itself, again until nothing new comes: a character skill tree, where the Understanding holds a pair of verb and target that the tree grows and the data give the tree no event of its own, and an entry whose event in the data is itself the discovery of an entry held — a tree discovered, a creature that attacks, an archetype met or an item that lies on a tile. It adds as well the archetype of every carried character and the tree of every skill in which such a character has practice or ranks. Any other event is one of play, which carrying never supposes, so it adds nothing, and what carrying adds counts on the screen Wiedza as not yet seen (D-531).

An attack of any creature (D-128) is such an event of an entry too, and any creature the Understanding holds proves it.

A carried character holds every skill its archetype teaches today, one its document lacks with practice 0, and a skill its archetype no longer teaches is lost and named (D-96).

- **Scope:** simulation

### D-549 — Where does the name of an element that left the game's data stay?

An identifier of an action, a condition, a connective, a place of the gear, an item, a character skill, a branch, a map, a creature or an archetype that leaves the game's data leaves an entry in `src/browser/sim/data/former-names.ts`, in the table of its catalogue, which says either that it was removed, with its former name as the player read it — for an action or a condition its label alone — or which identifier took its place. The reader of D-206 takes an element with such a successor as that successor, following entry after entry to today's data or to a removal, names a removed one by its former name, and names one with no entry by its identifier.

A register in the tests lists every identifier each of those catalogues has held since version 24 of the saved game state, and the tests fail for a listed identifier that stands neither in the data nor in an entry, for an identifier of the data that is not listed, for an entry of an identifier that is still in the data or is not listed, and for a chain of entries that runs in a circle or ends in neither the data nor a removal.

- **Scope:** simulation

### D-563 — What does a player read of the making the mage gives up when a game is carried?

A game carried (D-206) from a version whose data hold „Wytwarzanie prostych narzędzi” loses the practice of that character skill and the branches bought in it, and the notice of D-96 names the skill among the lost things once for each mage that had practice in it, as „Przepadło: umiejętność Wytwarzanie prostych narzędzi (Mag Jan).” The things such a mage made stay.

The last sentence of the notice of such a game, standing only where a program of the player's list holds a rule „Wytwórz” of a thing the craftsman alone makes or a rule „Napraw”, reads „Broń, narzędzia i ubrania robi i naprawia teraz rzemieślnik. Mag pominie te reguły w programach: {nazwy}.” and names every such program.

- **Scope:** browser-view · simulation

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

- **Scope:** simulation

### D-26 — How does a program point at things of the world?

A program points at a thing of the world only as the nearest known one of its kind, counted in game minutes of walking, never by a number of its own. An action of the character that goes to a thing of the world can be carried out where a thing of its kind is known and the character does not stand on one, and nowhere else: there it has nothing to go to. A tile holds at most one campfire, which warms only that tile.

- **Scope:** simulation, browser-view

### D-90 — Where do the program rules of a program belong?

A program holds an ordered list of rule groups, and every program rule belongs to exactly one of those groups; the game has no program rule standing outside a rule group.

- **Scope:** simulation, browser-view

### D-91 — What program does a new game start with?

A new game starts with one empty rule group named „Program”, whose condition is „Zawsze”.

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

### D-376 — What numbers does a condition on the body, the backpack, the campfire and the tile accept?

A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura poniżej” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość poniżej” from 0 to 100 %, with 50; „Zapas poniżej” and „Tu leży mniej niż” from 0 to 50 pieces, with 8 and 1; „Zostało mniej niż — ognisko” from 0 to 120 minutes, with 20; „Energia natury poniżej” from 0 to 100 points, with 30; each of these but the first in steps of 1; the condition of the next paragraph is the exception to holding below the number and holds from the number up. The program check refuses a number that is no finite number, lies outside the range or off the step, and keeps a number on the step as the decimal with as many places as the step has, 36.6 and not 36.60000000000001. „Zdrowie poniżej” and „Przeciwnik ma poniżej” take the numbers D-151 gives.

The condition on the number of pieces of a thing in the backpack that making asks for, „mam co najmniej N sztuk”, holds while the count it reads is at the number or above it, its range and its step standing in its row of the game's data. It is „Mam co najmniej”, from 1 to 50 pieces in steps of 1, with 1 at first.

A number that a stored program already holds is read by the program check as the load of a saved game state reads it (D-213), as any finite number kept as it stands, whether the load reads it or an edit leaves it as it was, an edit leaving a number as it was where the program before the edit holds that number in a condition of the same kind; a number the player writes or changes meets the range and the step above.

- **Scope:** simulation · browser-view

### D-380 — Which reason does a refused action name before another?

Among the reasons of the world and the backpack that refuse the action of a program rule, one about the state of things stands before one about a lack in the backpack. „Napraw” names the hand first, then the wear, then the lack of the rope. „Naostrz” and „Załataj” name the place of the gear first, then the wear, then the lack in the backpack.

„Skrzesaj” names the lack of a flint where „Zapal” names the lack of nature energy, after the lack of the pieces.

„Ucisk” whose thing lies in the backpack, with full pockets, names „kieszenie pełne” and not „brakuje …”. „zdrowie pełne” stands before „kieszenie pełne”. „Załóż” of a second hatchet is refused.

- **Scope:** simulation · browser-view

### D-443 — How does an action name what it acts on?

An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data. An action on the campfire keeps a kind of its own, since the campfire is no item of the data, and so does an action with no target, such as „Eksploruj” and „Kopnij”.

- **Scope:** simulation · browser-view

### D-491 — How does a program rule join several conditions?

The condition of a program rule and of a rule group is one condition of the closed list, or several conditions of the closed list joined by AND and OR, with brackets to any depth. The player builds such a condition from the closed list in the program editor and never types it as text. Conditions are chosen from a closed list, never written as expressions.

A condition of several is a list with one connective, „wszystkie” for AND or „którykolwiek” for OR, each part of which is a condition of the closed list or another such list. A list within a list is a bracket, to any depth, and AND and OR do not mix at one level.

A condition nested so deep that the game does not read it is refused by the program check, as any faulty program is, and the editor makes no such condition. In a program carried from a saved game state a condition, a part of a list or a whole list whose connective the data no longer hold can stand as an element that does not work in this version (D-547), which the editor never offers.

- **Scope:** simulation · browser-view

### D-547 — What becomes of an element of a program that the game no longer has?

An action, a condition or a part of one, a list of conditions whose connective is gone, or an item of the trip plan that the game's data no longer hold stays in its place in a carried program as an element that does not work in this version: it holds its former name alone, in the trip plan with its count, and its place always reads „nie działa w tej wersji: {name}”. The simulation counts it as outside every character's repertoire, so it passes over whole a rule that holds one in its action or anywhere in its condition (D-126) and a rule group that holds one in its own condition, and neither takes nor brings such an item of the trip plan. The rest of the program works, and the program can be sent, put into a loop, copied and edited as any other.

Only the reader of D-206 makes such an element. The player replaces it with an element of today or deletes it, and an edit of another place leaves it as it is, moving its rule or its row included, while the check of a program refuses an edit that adds one, doubles one or changes its name. A later version that brings the thing back does not revive it.

The name is what the player read of the element — its label, its number and its target, a piece the data no longer hold by its former name (D-549) — and is not empty and at most 100 characters long. An element that can be given no such name, and an item of the trip plan with a count that cannot be read, cost their program, which is lost and named (D-96). A trip plan whose list of what comes out holds nothing but such elements earns nothing, so D-326 holds for it as for an empty list.

- **Scope:** simulation · browser-view

### D-288 — How does the player write a program rule?

One program editor stands on Programy and on the screen of a map run. A rule's row reads as a sentence, and a click on it or on the header of a rule group puts the editing of that rule or group in place of the list of rules, in the area of the program on both screens and in both layouts, and where another entry names the rule panel or the window of a rule or of a rule group, it is this editing. The editing of a rule, on `panel` framed in `accent`, holds at its top „← Program” and the breadcrumb „Grupa {n} „{nazwa}” › Reguła {n.m}”, under them the rule as one sentence on `highlight`, „Gdy {warunek}, postać robi: {czynność}.”, then the sections „Kiedy”, holding the condition, and „Co robi”, holding the action, each under a small heading in `accent`, and at its bottom „Usuń regułę” and the main button „Gotowe” (D-306); the editing of a rule group holds its name and its condition in the same form (D-296).

In the section „Kiedy” the condition is a frame on `highlight` with its edge in `divider` holding its list: at its top, over a list of two parts or more, the switch „wszystkie / którykolwiek” with the line „muszą być spełnione naraz” or „wystarczy jeden”, between its rows the word of the connective, „i” or „lub”, under them „+ warunek” and „+ nawias”, and a list within it, a bracket, as a frame set in, on `bracket`, with a dashed edge in `bracket-border` (D-40), its own switch and line and „Usuń nawias”. Under „⋯” of a row of a condition stand its moves one place up and down within its list, „W nawias” and „Usuń warunek”, so that a row, or a list of two parts or more, goes into a new bracket, and a row moves or is deleted, without picking a condition again, and „Usuń nawias” of a bracket holding the whole condition takes off only its parentheses. From the fifth list on, the whole condition counting as the first, the indent grows no more: such a list stands at the indent of the list it is in, with „poziom {n}” at its top.

The open row of a condition and the line at the left of its pick, the chosen name of a group of a pick and the chosen cell stand in `selected`. The frames of the editing, a condition and a bracket set no text apart (D-279).

The row of a rule and the header of a rule group show a condition of several as one sentence that wraps with the width, such as „A i (B lub C)”, the word of the connective, „i” or „lub”, between its parts and a bracket in round brackets in the text, and in the row of a rule the action „→ …” under the condition. The sentence at the top of the editing and the chronicle give it in the same form.

Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group, a line „tu wyląduje” showing where they land: with a mouse a press that moves a few pixels starts the drag and a press with no movement opens the editing, and on a touch screen a hold of the finger of 0.4 s starts it while a plain swipe scrolls. Rows and headers hold no arrow and no deletion in any layout (D-297).

- **Scope:** browser-view

### D-292 — How does the program editor number rule groups and program rules?

In the program editor each rule group bears its number in the program, such as „2”, and each program rule the number of its group and its own number in that group, such as „2.1”.

- **Scope:** browser-view

### D-293 — What time of an action does the program editor show?

Beside a program rule's action, in its row and in the rule panel, stands the time one carrying out of the action takes, such as „10 min”, „tura” for an action of combat, for a movement during a map run the time of a step on that map, and nothing for a movement outside a map run.

The cell „Wytwórz” of the pick of actions shows no time, since the recipe of its target gives the time, and the cell „Opatrz” shows its own; an action whose time its target gives shows that time at each target of the pick of its target, beside the price, such as „Opatrunek (2 mchy)” and „10 min” beside it.

- **Scope:** browser-view

### D-294 — Where does the program editor keep which rule groups are folded?

Which rule groups are folded lasts in the page's memory while the player moves between screens and goes with a reload of the page, after which every rule group stands unfolded; the saved game state does not hold it. Each new copy, made at a send and at a switch of the character to another program, has every rule group unfolded, the foldings of the copy before it passing to it no more.

- **Scope:** browser-view

### D-295 — What does a folded rule group show, and where does a rule dropped on it land?

A folded rule group shows its name, its condition and the number of its program rules, and a program rule dropped on it lands at its end while the group stays folded.

- **Scope:** browser-view

### D-296 — Where does the player change and delete a rule group?

A click with no movement on the header of a rule group opens the editing of the group (D-288) with the group's name and condition, and „Usuń z regułami”, which deletes the group with its rules, stands at the bottom of that editing in every layout. A tap or a click anywhere on the header outside its buttons opens the group, at its centre and on its text as well.

- **Scope:** browser-view

### D-297 — What moves a program rule across the edge of its rule group?

No arrow and no key moves a program rule or a rule group: a rule moves within its group and across its edge only by a drag of its whole row, and a group by a drag of its whole header (D-288). A rule dragged across the edge of its group lands where the line „tu wyląduje” stands, and a rule group left empty, at the edge of the program too, takes the rule dropped on it.

- **Scope:** browser-view

### D-298 — How does the player fold and unfold every rule group at once?

Beside the rule groups of a program that holds more than one rule group stands a plain button, „zwiń wszystkie” or „rozwiń wszystkie”, that folds or unfolds every rule group of the program.

- **Scope:** browser-view

### D-300 — What does the program editor show beside a condition?

In the editing of a rule or rule group of the copy, during a manual map run and on its screen after its end, until „Restart” or „Zakończ”, as the bars of D-308 stand, ✓ in `positive` stands beside each condition of the closed list that holds now and ✗ in `text-label` beside each that does not, as the function of the simulation that picks the rule gives it; beside a saved program, on Programy and in an earning loop no such mark stands. No current value, such as „teraz 3”, stands beside a condition, in the row of a rule or in its editing.

- **Scope:** simulation · browser-view

### D-301 — What does an empty rule group say?

A rule group that holds no program rule shows „Pusta grupa — przepuszcza dalej.”

- **Scope:** browser-view

### D-303 — Does deleting a program rule or a rule group ask first?

A program rule and a rule group are deleted at once, at the click, with no question.

- **Scope:** browser-view

### D-304 — Where does the player add a rule group?

The button that adds a rule group reads „+ grupa” and stands under the rule groups, in the notation of „+ reguła”, at the foot of the list.

- **Scope:** browser-view

### D-305 — Does the program editor mark a program rule that does not fire?

The program editor shows no mark „⊘”, no count „N reguł nie zadziała” and no amber „0×” at a program rule or a rule group.

- **Scope:** browser-view

### D-423 — Which item do the conditions „Zapas poniżej” and „Mam co najmniej” start with in the program editor?

A new condition „Zapas poniżej” starts with the item the game's data names as its default, Patyk, beside its default number 8, where the character knows that item. Where the character does not know it, the condition starts with the first item the character knows, in the order of the game's data. An item put at any place of the game's data, the start included, leaves the item a new condition starts with as it was while the character knows Patyk.

A new condition „Mam co najmniej” starts with Patyk, beside the number 1, where the character knows Patyk, and else with the first item the character knows, in the order of the game's data. Its targets are the items of the backpack that the character knows, as those of „Zapas poniżej”.

- **Scope:** simulation · browser-view

### D-510 — What colours does the state bar of a program rule and of a rule group take in the program editor?

In the program editor (D-288) the roles `positive` and `warning` of the signal colours (D-39) also stand as the state bar of a program rule and of a rule group, which says the state of the rule, is no frame or bar at a text in the sense of D-279 and takes no colour from the text beside it.

- **Scope:** browser-view

### D-516 — Which controls does a list of a condition hold in the editing of a rule, and of which shared controls are they made?

„W nawias” of a list of two parts or more stands in the top line of the frame of that list, after its switch „wszystkie / którykolwiek” and its line, where „Usuń nawias” stands in the frame of a bracket (D-288).

The switch „wszystkie / którykolwiek” of a list of a condition is the shared switch of joined buttons, and „⋯” of a row of a condition is the shared button „⋯” with its menu (D-501).

- **Scope:** browser-view

### D-289 — What does the rule panel show greyed, and with which reason?

The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason: a branch action the character of the map run has not bought, „gałąź niewykupiona”; such an action while the game holds no map run, „wybierzesz w przejściu postaci, która ją kupiła”; „Idź”, „Zbierz”, „Obchód”, „Tu leży mniej niż” and „Zapas poniżej” with no target to point at, „nie znasz jeszcze celu”; a discovered target absent from the map of the map run, „nie ma go na tej mapie”; and an action of a character skill that the map of the map run suppresses (D-120), „wygaszone na tej mapie”, or „gałąź niewykupiona” where it is also a branch action the character of the map run has not bought. While the game holds no map run every discovered target may be picked, the actions of combat may be picked outside combat too, and a rule holding a value outside what may be picked shows it in the panel as picked and greyed, with its reason where one of those above fits and with none otherwise, and the player can change it. „Mam co najmniej” with no target to point at stands greyed with „nie znasz jeszcze celu”, as „Zapas poniżej” does.

A thing that lies on no map, such as the bandage, is no target of „Idź”, „Zbierz”, „Obchód”, „Tu leży mniej niż” or „Wyczuj”, in a map run or outside one. „Wytwórz” and „Opatrz” with no known target stand greyed with „nie znasz jeszcze celu”, as „Idź” and the others above do, and so does „Naostrz” once its branch is bought. An action of a character skill that the map of the map run suppresses and that has no target to point at stands greyed with „nie znasz jeszcze celu”, not with „wygaszone na tej mapie”.

In a map run an action or a target that the archetype of the map run's character does not teach stands greyed with „robi to {archetyp}”, {archetyp} being the word by which the archetype that teaches it stands in the game's sentences, as „robi to mag”, and that reason stands before every other reason of the cell. It names the archetype also where the Understanding does not hold that archetype yet. The cell of an action that takes an item as its target stands greyed so only where the archetype teaches the action with no target of the game's data; where it teaches the action with any, the cell stays open and the single targets it does not teach stand greyed so.

- **Scope:** browser-view

### D-290 — How does the pick of the rule panel group its cells?

The pick of an action sets the actions in six named groups: Ruch — „Eksploruj”, „Wędruj”, „Idź”, „Idź — ognisko”; Zbieranie — „Zbierz”, „Obchód”, „Wyrzuć”; Ogień — „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal”, „Skrzesaj — ognisko”, „Skrzesaj”, „Zasil”; Żywność i walka — „Zjedz”, „Opatrz”, „Uderz”, „Kopnij”, „Odskocz”, „Iskra”, „Podmuch”, „Zawierucha”, „Żar”, „Szron”, „Ucisk”, „Załóż”; Wytwarzanie — „Wytwórz”, „Napraw”, „Naostrz”, „Załataj”; and Czary — „Otul”, „Wyczuj”, „Odnów”. The pick of a condition sets the conditions in four named groups: Ciało — Temperatura, Sytość, Zdrowie, Energia natury, Puste; Plecak — Zapas, Mam co najmniej; Teren — Tu leży, Zostało mniej niż — ognisko, Z dala od — ognisko; and Inne — Zawsze, Przeciwnik ma poniżej. Each pick shows the names of its groups in a row over the cells of one group at a time, the group of the value the rule holds shown when the pick opens, the cells in two columns in the computer layout and in one in the phone layout.

- **Scope:** browser-view

### D-291 — Which icon stands for an action?

Each action has one icon, which stands for it in a program rule's row, in its cell of the pick, over the mage's head, in the rows „Teraz” and „Potem” under the scene and on the screen Wiedza, above its name on a tile and beside its name in its card; an action with a target shows the icon of the action, never one of its target.

- **Scope:** browser-view · simulation

### D-299 — Does the pick of the rule panel hold a search or a row of recent picks?

The pick of the rule panel holds no search field and no row of recent picks.

- **Scope:** browser-view

### D-302 — What does the rule panel of the copy say of the streak?

The rule panel of the copy a map run carries out reads „Zmiana zeruje passę tego przejścia.”, or, on a map whose condition asks for pieces made there (D-136), „Zmiana zeruje passę i licznik zamówienia.”, and it says nothing of the firing counts.

- **Scope:** browser-view

### D-306 — How does the rule panel take the player through a rule?

A click with no movement anywhere on a program rule's row, on its text and on its empty strip alike, opens the editing of the rule (D-288) with no pick open and moves no rule. A click on a row of a condition opens under it the pick of that condition — the groups of conditions, their cells, and the number field and the target where the condition has them — and a click on the row of the action opens under it the pick of the action in two steps, „1 Czynność” and, where the action takes a target, „2” under the question its data give, such as „Co zebrać?”; one pick stands open at a time, and „Gotowe z warunkiem”, „Gotowe z czynnością” or a click on the row it stands under folds it. Each pick changes the rule at once, while a pick of the value already picked changes nothing, Enter or leaving the number field confirms the number, and in the grid of a pick the arrow keys move between the cells, a greyed one included so that its reason can be read, Enter picking and doing nothing on a greyed cell.

„Gotowe”, „← Program” and Escape close the editing and bring back the list of the program, as „Usuń regułę” does once it has deleted the rule, and closing confirms a number typed as leaving its field does.

In the second step of the pick of an action each target that may be picked stands with a note under its name of what the map run holds of it, whether „Objaśnienia” (D-486) is on or off: „leży na tej mapie” at a target the action seeks on the map that the map holds, „{n} w plecaku” at a target the action takes from the backpack that the backpack holds, and „brak w plecaku — reguła poczeka” at one the backpack does not hold. Of the actions that take a target, „Idź”, „Zbierz”, „Obchód” and „Wyczuj” count as seeking theirs on the map and „Wyrzuć”, „Zapal”, „Skrzesaj”, „Zasil”, „Zjedz”, „Opatrz” and „Załóż” as taking theirs from the backpack, while „Uderz”, „Napraw”, „Naostrz”, „Załataj”, „Odnów”, „Ucisk” and „Wytwórz” count as neither, so their targets take no note. While the game holds no map run, and at a target of any other action, a target stands with no note, and a target that may not be picked stands greyed with its reason (D-289).

- **Scope:** browser-view

### D-308 — What state does a program rule show during a map run?

During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, the rule of the copy that wins now stands on the background `rule-winning` and the rule whose action is being carried out, where it is another rule, on the background `rule-running`, and a row under the pointer keeps the background of its state. A rule whose condition holds and whose action cannot be carried out names the reason, such as „tu nie leży mech”, and a bar at each program rule and rule group of the copy, below the winning rule too, is green when the condition holds and it can start, a rule group when one of its rules can, amber when the condition holds and it cannot start, and dark when the condition does not hold, while the bar of the rule whose action is being carried out, where another rule wins now, stands in `running` (D-334) whatever its condition. A rule outside the character's repertoire shows amber with that reason whether or not its condition holds, unless the condition of its rule group does not hold: the bar of a rule counts that condition too, so every rule of such a rule group shows dark, with no reason, and a rule group whose condition lies outside the repertoire counts as one whose condition does not hold.

A rule whose action belongs to a character skill that the map of the map run suppresses (D-120) shows as a rule outside the repertoire, with the reason „wygaszone na tej mapie”.

- **Scope:** simulation, browser-view

### D-309 — What do the signs of a program rule show in the minutes of an attack?

In the minutes of an attack, from the minute of the attack to the resolving of its turns, the signs of the copy show what the first combat turn would choose now, at the health of the mage and of the creature as they stand: the combat rule the turn would choose stands on the background `rule-winning`, no rule stands on `rule-running`, and an ordinary rule whose condition holds is amber with the reason „trwa walka”. Outside those minutes a combat rule whose condition holds is amber with the reason „tylko w walce”. A rule with „Załóż”, which D-140 lets be carried out in combat, is amber with neither reason, in those minutes or outside them, and where the turn would choose it, its row stands on `rule-winning` as that of a combat rule does.

In a later turn of combat, a rule with „Żar” or „Szron” whose effect still lasts on the creature (D-582) has the reason „trwa walka” too, with no words of its own, and the signs of the rules, which read the first turn, do not show it.

- **Scope:** simulation, browser-view

### D-310 — How does a program rule that cannot start name its reason?

A program rule whose condition holds and whose action cannot be carried out names one reason: when there are several, the one of combat comes first, then the world and the backpack, then the nature energy, and a branch the character did not buy after them. The reason names the thing refused as the game writes it, in lower case and without a dot before the name, such as „tu nie leży mech”, „brakuje 4 × patyk”, „brakuje 1 × jagoda” and „brak energii natury: 7 z 10”, and the reason of a rule outside the repertoire is „gałąź niewykupiona”, as of a greyed cell of the rule panel, or „jeszcze nieodkryte: {name}”, or, where the archetype of the map run's character does not teach its action, „robi to {archetyp}” in the words of D-289, or, where its action belongs to a character skill that the map of the map run suppresses (D-120), „wygaszone na tej mapie”. A rule outside the repertoire for more than one of these causes names the first of „jeszcze nieodkryte: {name}”, „robi to {archetyp}”, „gałąź niewykupiona” and „wygaszone na tej mapie”, in that order.

The reason „robi to {archetyp}” names the archetype also where the Understanding does not hold it yet (D-289).

A rule with an element that does not work in this version (D-547) in its action or anywhere in its condition names the reason „nie działa w tej wersji: {name}”, before every other reason of this decision. Where it holds several, the first in reading order, the condition before the action, gives the name.

- **Scope:** simulation, browser-view

### D-350 — How does the editing of a rule meet the folding of the rule group of its rule?

The editing of a rule takes the place of the list whether or not the rule group of its rule is folded, and folding, which stands on the list alone, changes nothing of an open editing. Once the editing closes, the list stands with the rule groups folded as they were when it opened, scrolled so that the row of the rule, or the header of its group where the group is folded, stands in sight.

- **Scope:** browser-view

### D-363 — Where does the player read what an action costs?

The rule panel shows beside an action what it costs, read from the game's data, in brackets after the action's name, in the same text as the name, so that it takes the name's role and dims with a greyed cell — such as „Wytwórz — ognisko (6 patyków)” — at every cell of its pick, a greyed one included, save the cell of an action whose price its target gives, and at the action chosen in the panel, where the time of one execution stands; the row of a program rule shows no price. The pieces an action uses up and the nature energy it takes stand with the names of the things in the form their count takes and the energy by its full name, such as „(2 patyki, 10 energii natury)” and „(1 jagoda)”, so the data of the game's things hold the plural forms of their names, and an action that uses up nothing has no price. During a map run the price follows the character of the map run, as the time does (D-293), so the character with the bought branch „Czysty płomień” reads „Zapal — ognisko (10 energii natury)”, while on the screen Programy and outside a map run the price is the data's, „Zapal — ognisko (2 patyki, 10 energii natury)”.

An action whose price its target gives, „Wytwórz” and „Opatrz” with an item as the target, shows no price at its cell of the pick of actions; the pick of its target shows at each target the price of the action with that target, in brackets after the target's name, and the action chosen in the panel shows the price of its chosen target, such as „Wytwórz — Opatrunek (2 mchy)” and „Opatrz — Opatrunek (1 opatrunek)”. „Ucisk” with an item as the target is such an action too, its cell showing no price and its target and the action chosen showing it, such as „Ucisk — Opatrunek (1 opatrunek)”, and so is „Napraw”, whose price with each target is one rope, such as „Napraw — Tłuk (1 sznur)”. So are „Zjedz”, „Zasil” and „Zapal” with an item as the target, the price of each target being one piece of it, with the nature energy for „Zapal”, such as „Zjedz — Jagoda (1 jagoda)”, „Zasil — Patyk (1 patyk)” and „Zapal — Patyk (1 patyk, 10 energii natury)”.

„Wyrzuć” with an item as the target is an action whose price its target gives too, the price of each target being one piece of it, such as „Wyrzuć — Patyk (1 patyk)”.

The price of „Skrzesaj — ognisko” and of „Skrzesaj — {rzecz}”, which its target gives, holds after the pieces the use of the flint, „1 użycie krzesiwa”, for a character with „Oszczędne krzesanie” too: „Skrzesaj — ognisko (2 patyki, 1 użycie krzesiwa)”, in a map run of a character with „Sucha hubka” „Skrzesaj — ognisko (1 użycie krzesiwa)”, and „Skrzesaj — Patyk (1 patyk, 1 użycie krzesiwa)”. The use of a hatchet at a gathering is no price. The target gives the price of „Naostrz” and „Załataj” too, such as „Naostrz — Toporek (1 kamień)” and „Załataj — Czapka z włókna (2 włókna)”.

- **Scope:** browser-view, simulation

### D-486 — How does the player read what the colours of a program's rules mean and what an action, a condition and an item are before picking one?

The header of the program, on the screen of a map run and on the screen Programy, holds the switch „Objaśnienia”, one setting for both screens, which is on by default and which the browser remembers across reloads of the page. While it is on, the legend of the colours of the rules stands over the list of rules of the program of the screen of a map run, going and coming back with that list, so that it does not stand while the editing of a rule or a rule group takes the place of the list (D-288), and each cell of the pick of an action, a condition and an item in the editing of a rule or a rule group (D-288), an item as the target of an action or of a condition included, shows under its name the description its data give; while it is off, neither the legend nor a description stands, and the notes under the targets of an action (D-306) stand either way.

The legend names, each beside a swatch of its colour, the states a rule's row shows during a map run: the blue of the rule whose action runs now (D-334), the green of a condition that holds together with the background of the rule that wins now, the amber of a rule whose condition holds and which cannot start, and the dark of a condition that does not hold (D-308).

The switch works alike in the computer layout and in the phone layout, so that the player reads a description before a pick, with no pointer over a cell and with no change of the rule.

- **Scope:** browser-view

### D-482 — How does the game teach a new player?

The game teaches along a path and at moments, with hints of the tutorial — steps, windows and the first play of the animation of the pick — whose texts, places and moments stand in the game's data. At the first visit of Siedziba, Postać and Mapy and at the first map run of the game, steps lead over the screen one after another, each lighting up one element on the dimmed screen, with the number of the step, a button that goes on and one that skips the steps of that screen; a window stands in the middle of the screen before the steps of the first map run, at the first bracket of a condition and when a part of the game first opens, such as the skills, with a button that leads into that part; at a later moment, such as a discovery, a chill, the campfire, a change of the copy or a program rule that cannot start, one step stands at the element it speaks of. A text of the tutorial says what is on the screen and how the game works there and may say what the player does next on the way from Siedziba to the first map run, and a change that makes a sentence of it untrue, or no longer the whole truth about the game, corrects that sentence in the same change.

At the first map run the window shows how the character carries out its program again and again: it reads the program from the top, takes the first program rule whose condition holds, does its action and begins again. The steps then go over the scene, „Teraz” and „Potem”, the body row, the solving condition with the streak and the program, and, where the copy holds no program rule, a step offers „Zawsze → Eksploruj”, whose button writes that rule into the copy and its program as D-123 writes its rule; the last step resumes the map run, which waits paused until then. Skipped, these steps write no rule, and D-123 writes its rule at the first chill.

A hint counts as shown once it has stood on the screen, and the steps of a screen together once the player has gone past the last of them or skipped them; a hint shown does not come back in that game on any device unless the player brings the hints back (D-280), the game state holding which hints were shown, once for the game and not for each character. Brought back, the steps of a screen return at its next visit, those of the first map run at the next map run the player starts, and every other hint at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, the step on the campfire, whose band of discovery does not come a second time, also standing in the editing of a program rule at an action of crafting, lighting or feeding the campfire.

A step or a window lies over the screen (D-40) and moves nothing. While a step of a first visit, those of the first map run included, or a window stands, everything under it, the element a step lights up included, is out of the reach of the keyboard and the mouse, save its own buttons and what D-529 excepts. A step of a later moment lights up its element while the map run goes on and everything on the screen stays in reach, and it closes with its button or when its moment ends.

- **Scope:** browser-view · simulation

### D-518 — How does the game show the player how a character picks a program rule?

The animation of the pick lights up the rows of the program of a map run one after another from the top, marking each rule group and program rule it reads with what the pick found for it, up to the rule that wins, each mark taken from the function of the simulation that picks the rule. It plays by itself the first time the copy holds two program rules, that play being a hint of the tutorial (D-482), and again at each click on its button in the header of the program. While it plays the map run stands in the same pause as after „Pauza”, which lasts after it until „Wznów”.

While the animation plays, a click on its button in the header of the program or on „Pokaż jeszcze raz” of its step starts it again from the top, „Rozumiem” stops it and closes its step, „Wznów” ends it, takes its marks off and resumes the map run, and „Restart” and „Zakończ” end it together with the map run.

On a map run that has ended, in a death or a completion, its button stands in the header of the program once the player has closed the end-of-run window, and it plays the marks of the map run's last game minute with no pause and no step, the pause of the first paragraph holding only a map run that still goes on.

- **Scope:** browser-view · simulation

### D-519 — Which map run the player starts begins paused?

The first map run the player starts in a game begins at its first game minute in the same pause as after „Pauza” and passes no game minute until the player clicks „Wznów”, whether the steps of the tutorial stand on it or the player has skipped them, and so does the first map run the player starts after bringing the hints back (D-280), at which the steps of the first map run return (D-482). Every other map run the player starts, a map run restart of the first included, begins running.

A map run that the player's start began in the pause of the first paragraph carries a mark of it, which the saved game keeps, until „Wznów” or a game minute passed takes it out of that pause. After a reload of the page, the window and the steps of the first map run (D-482) stand on a map run that goes on only while it carries that mark, so a map run that comes back paused from the saved game (D-212) without it gets neither. Bringing the hints back (D-280) takes the mark off a map run that carries it, and its pause stays as it is.

- **Scope:** simulation · browser-view

### D-520 — At which visit do the steps of the first visit of Siedziba, Postać and Mapy stand?

The steps of the first visit of Siedziba, Postać and Mapy (D-482) stand at the first visit of that screen, and once the hints are brought back (D-280) at its next visit, at which each of them can stand as the game gives it — on Siedziba and on Mapy where a character is at the camp, on Postać where the character the screen shows is at the camp — and they stand during a visit too, once that comes true; until they stand they do not count as shown.

A visit of Mapy that begins on the page of a map, after a reload of the page in the middle of the steps or at an entry straight at the address of that page, is no visit at which the steps of the first visit of Mapy stand: they wait for a visit of the catalogue and stand from „1 z 3”.

- **Scope:** browser-view

### D-521 — How do the steps of the first visit of Mapy go from the catalogue to the page of a map?

„Dalej” of the first step of the first visit of Mapy opens the page of the first map in the order of the catalogue that waits to be solved, and where none waits, the page of Skraj lasu, the first map of the catalogue, and the second and third steps stand on that page; „Pomiń” on the first step leaves the player on the catalogue. That „Dalej” is none of the three clicks from Siedziba to a first map run that D-330 names, and it changes none of them.

- **Scope:** browser-view

### D-522 — Does the step „Wyposażenie” of the first visit of Postać change the tab the screen shows?

The step „Wyposażenie” of the first visit of Postać, where the tab „Wyposażenie” is not picked, first picks it, and after the steps that tab stays picked: the tutorial does not bring back the tab the player had picked before.

- **Scope:** browser-view

### D-523 — When does the window of the first skills stand?

The window of the first skills, the window of the tutorial that opens the skills (D-482), stands at the first entry to the screen Postać on which the tab „Umiejętności” stands (D-199), together with that tab. Where the window and the steps of the first visit of Postać fall on one entry, the steps stand first, and the window stands after the last step or after „Pomiń”.

- **Scope:** browser-view

### D-524 — When does the window of the first bracket stand?

The window of the first bracket, the window of the tutorial at the first bracket of a condition (D-482), stands when a bracket first stands in the editing of a program rule or of a rule group (D-288), made just now by the player or already in the program, and the map run goes on while the window stands.

- **Scope:** browser-view

### D-525 — What do a step of a later moment and the first play of the animation of the pick do while their element is hidden?

A step of a later moment of the tutorial (D-482) and the first play of the animation of the pick (D-518) stand only while their element is on the screen; while it is hidden, such as the row of a rule under the editing that stands in place of the list (D-288), in a folded rule group or under a tab of the phone layout that is not picked, and for the animation the list of the program, they do not stand and do not count as shown, and they stand once the element comes back, where the moment still lasts: the animation once the list of the program comes back while the copy still holds two program rules, the map run then standing in its pause.

- **Scope:** browser-view

### D-526 — How many hints of the tutorial stand at once?

One hint of the tutorial (D-482) stands at a time: a hint whose moment comes while another step or a window stands waits and stands once that one closes, where its moment still lasts; while it waits it does not count as shown, and hints that wait stand in the order in which their moments began.

- **Scope:** browser-view

### D-527 — Where does the step of the moment of a program rule that cannot start stand?

A program rule whose action is being carried out while another rule wins starts no moment of a program rule that cannot start (D-482): the step of that moment stands only at an amber bar (D-308), and such a rule starts the moment once its action ends and its bar turns amber.

The step of that moment stands at the highest amber bar on the screen and stays at it while that bar is amber; when that bar stops being amber, the step moves to the highest other amber bar on the screen, and the moment lasts while any bar is amber.

- **Scope:** browser-view

### D-528 — When does a hint of the tutorial stand again once the player has brought the hints back?

A moment that lasts when the player brings the hints back (D-280), such as a discovery whose band still stands on the screen, is the next occurrence of that moment (D-482), so its step stands at once.

Brought back, the window of the first skills (D-523) stands at the next entry to the screen Postać on which the tab „Umiejętności” stands, and the window of the first bracket (D-524) at the next editing of a program rule or of a rule group in which a bracket stands: at once where such an editing is open when the hints are brought back, and, while the menu „Konto” with the button that brings them back still stands open (D-285), once the player closes it, where the editing with a bracket is still open.

- **Scope:** browser-view

### D-529 — What stays in the player's reach while a step or a window of the tutorial stands?

While a step of a first visit, a step of the first map run or a window of the tutorial stands (D-482), the menu bar at the top of the page lies dimmed and out of the reach of the keyboard and the mouse, as the rest of the page does, and the row of warnings under it stays light. A sentence of a loss, which stands above every screen until the player closes it (D-286), stands light too, and its „Zamknij” stays in the reach of the mouse, of a touch and of the keyboard and closes that sentence alone; a window of the tutorial stands below it and scrolls inside where the room left there is less than its height. While it stands beside a step of a first visit, a step of the first map run or a window, Tab and Shift+Tab go round the buttons of the step or the window and that „Zamknij” alone.

At a step of a first visit, at a step of the first map run and at a window of the tutorial Escape does nothing, and at a step of a later moment it presses „Rozumiem”; where the menu „⋯” of the header of a map run (D-501) or a block over the screen that the player opened stands beside such a step too, one Escape closes that first and the step only at the next.

While a step or a window of the tutorial stands, the scrolling of the page and of the strip of a region by the wheel, by a finger and by the keys of scrolling — the arrows, Page Up and Page Down, Home and End — stays, and the frame of a step moves with its element; Space and Enter on a button of a step press that button.

- **Scope:** browser-view

### D-530 — In which form does a text of the tutorial take the character's name?

The character's name enters a text of the tutorial (D-482) only in the nominative, and the text holds no word that changes with the sex of the character or of the player, the game declining no name the player types.

- **Scope:** browser-view · simulation

### D-536 — How does a step of the tutorial place its frame beside its element and bring both into the window?

The frame of a step of the tutorial (D-501) stands at the first of these places at which it lies whole in the window and on neither its element nor a zone kept clear: 12 px under its element; in the phone layout (D-396), stuck to the bottom of the window, 8 px above its edge; 12 px above its element; and beside its element, 12 px from it at its right, then at its left, level with the element's top, moved into the window where that top stands out of it, and at least 8 px from every edge of the window. Under its element, above it and stuck to the bottom of the window, the frame stands level with the left edge of its element, moved so that it stands at least 8 px from the left and the right edge of the window, and the zones kept clear are the header of the page, with the menu bar and the row of warnings, each zone marked in that header, such as the open menu „Konto”, and each zone the screen gives the step, such as a bar pinned to the bottom of the window, and each sentence of a loss that stands until the player closes it (D-286). Where none of those places holds it, the frame stands 12 px under its element, else 12 px above it, partly or wholly out of the window, where it lies on neither its element nor a zone kept clear, and where both would lie on a zone, under its element past each zone it would lie on, so that it never covers its element.

When a step of a first visit or of the first map run stands at its element, the page scrolls once, of the scrolls it can make at which that place holds the frame whole in the window, to the one that leaves the least of the element out of the window, then the least of it above the window, then the middle of the element nearest to the middle of the window; where no scroll does so, it scrolls the element's top to the top of the window, below each zone fixed or stuck to the top of the window. A step of a later moment scrolls the page only where less than half of its element stands in the window, or less than half of the window's height for an element taller than the window, or where that place gives its frame no room whole in the window, and then by the scroll a step of a first visit takes, save that of scrolls equal in all else it takes the one nearest to where the page stands. A scroll of the player afterwards is the player's, and the step scrolls the page again only when it stands at another element.

- **Scope:** browser-view

## Listed by heading alone

