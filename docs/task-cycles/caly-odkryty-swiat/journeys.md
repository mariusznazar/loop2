# decision_index.py: index of the decisions of the log

Log: foundations/decisions.md
Listed in full: 22. Listed by heading alone: 0.

## Listed in full

### D-1160 — What world does a journey go through?

The world of a journey is made of hexagonal tiles as a game map is, has no bounds and comes into being as the character goes, by rules the player can foresee and with chances of what lies there that change on the way. Every start of a journey draws a new world, a „Restart” included.

- **Scope:** simulation

### D-1161 — Whose are the lands of a journey?

A land is a pattern in the game's data: the bounds of the ambient temperature, of the chance, the stock and the time of renewal of each resource, together with the skills it suppresses. A tile of a journey draws its numbers within the bounds of its land, and the numbers of each game map of a land keep within them, so a change of the land holds for the maps and the journeys alike.

The lands of a journey are Las, in which it starts, Pustkowie and Martwa strefa, and they alternate on the way.

- **Scope:** simulation

### D-1162 — What grows harder with the distance from the camp?

The farther from the camp, the nearer to the hard end of the bounds of its land the numbers of a tile are drawn, while the rules of the land stay the same.

- **Scope:** simulation

### D-1163 — Which lands lie beside each other in the world of a journey?

Two touching tiles of different patches of a journey's world are always of different lands, and the camp lies in the middle of a patch of Las.

- **Scope:** simulation

### D-1164 — What of a game map keeps within the bounds of its land, and what renews on a journey?

A game map of a land keeps within the bounds of the land in the numbers it gives alone, so a resource that does not renew on a map is allowed there, while on a journey every resource renews.

- **Scope:** simulation

### D-1340 — Which skills does a game map of a land suppress?

A game map of a land suppresses every character skill its land suppresses, and it may suppress others of its own, which neither its land nor a journey takes over.

- **Scope:** simulation

### D-1165 — From which part of its land's bounds does a tile of a journey draw its numbers?

A tile of a journey draws each of its numbers from a half of the bounds of its land that moves evenly with the distance from the camp, from the easier half at the camp to the harder half at 40 tiles and beyond, and no number ever leaves the bounds.

- **Scope:** simulation

### D-1166 — How are distance and the way counted in the world of a journey?

The distance between two tiles of a journey's world is the fewest steps between them, and a way on a journey leads over unrevealed tiles too.

The way of „Idź” and of „Idź — ognisko” on a journey passes the tile of the camp by over its whole length where a way as short does so, and where every shortest way leads through the camp, the character enters it and the journey ends. Of equally near goals the character takes the one it can reach without entering the camp, and only then the one of the smaller row and, in one row, of the smaller column. The same order of rows and columns settles which of equally near tiles „Wyczuj” reveals and „Przywołaj” takes from, since a journey has no list of tiles.

- **Scope:** simulation

### D-1167 — What lies on the camp tile of a journey?

Nothing to gather lies on the camp tile of a journey.

- **Scope:** simulation

### D-1168 — What does the saved form of a journey's world hold?

The saved form of a journey's world holds its seed, its revealed tiles and the state of those alone from which something is missing, and the rest is made again from the seed.

- **Scope:** simulation

### D-1169 — Where do the lands lie from one world of a journey to another?

The patches of a journey's world are turned around the camp by an angle drawn from its seed, one of many more than the six that turn their lattice onto itself, so that the lands lie elsewhere from one world to another.

- **Scope:** simulation

### D-1220 — Where does the list of rules stand in the window once the editing of a rule or a rule group closes?

Once the player closes an editing, the list stands in the window where the player last saw it, that is, where it stood as the editing opened, and after „Kopiuj regułę”, which opens the editing of the copy at once, where it stood as the first of these editings opened. Where the row or the header that takes the focus, or the place of a deleted rule or rule group, does not stand there whole under the bars held at the top of the window, the list scrolls so that it stands in the middle of the window, the part those bars cover left out. It is so at every way the player closes the editing, a deletion, „Kopiuj z regułami”, „Zrób z tego funkcję” and „Rozwiń na reguły” among them, on Programy and on the screen of a map run, in the rules of a function and in both layouts.

- **Scope:** browser-view

### D-1221 — How does the list of rules show what the editing has just changed?

As the player closes an editing, the rule or the rule group created or changed in it has for about a second a frame in `accent` inside its edge, two pixels thick, which fades, moves nothing in the list and leaves the background and the bar of the state in sight. The frame stands in the row of a rule and in the header of a rule group, and for a rule in a folded group in the header of that group. A rule added, a copy and a group made a function have it with no other change too, the original of a copy only where it was changed, and after „Rozwiń na reguły” every rule that took the place of the one unfolded.

Where the player deleted the rule or the rule group in its editing, a line of the same colour, thickness and time stands in its place, thicker than the line between two rows, at the start and the end of the list too, above „Pusta grupa — przepuszcza dalej.” in a group left empty and under the header of a folded group, and the rows beside it have no frame.

An editing that closes with the rule or the group as it was as it opened marks nothing, one with a change made and undone among them. Under the system's setting for reduced motion the frame and the line stand as long and go at once, with no fading.

- **Scope:** browser-view

### D-1450 — What does the notice above a carried game say of a journey?

Where a journey went on, the notice of D-96 holds „Podróż zakończyła się bezpiecznym powrotem do obozu.”, right after the place of „Trwające wyprawy i pętle zostały zakończone.”, which stands only where a map run or an earning loop went on. The program kept from the copy of a journey (D-546) has a sentence of its own, „Niezapisane zmiany z podróży zapisano jako program „{name}”.”, after that of the program kept from a map run.

- **Scope:** browser-view

### D-1451 — What does a reset do with a journey, and what does it say of it?

„Mapy” of a reset (D-402) closes a journey as D-546 gives, „Postacie” takes it with its character and backpack, and „Skrzynka” and „Programy” alone leave it going on, after „Programy” with its own copy of the program. „Wszystko” gives a new game with no journey.

Where „Mapy” or „Postacie” is ticked and a journey goes on, the window says „Trwająca podróż się zakończy.”, and of the unsaved changes of its copy, one that ended included, it says what it says of those of a map run, with „podróży” in place of „wyprawy”. The sentence above the game after the reset names the program kept from a journey, „Poprzednia gra czeka jako poprzedni zapis, a niezapisane zmiany z podróży zapisano jako program „{name}”.”, and where one is kept from a map run too, both: „Poprzednia gra czeka jako poprzedni zapis, a niezapisane zmiany zapisano jako programy „{name}” i „{name}”.”, that of the map run first.

- **Scope:** simulation · browser-view

### D-1470 — From where does the player send a character on a journey, and what does the card leave out?

Once the journeys are open (D-1471), the strip „Podróż” with the pictures of the three lands stands above the regions of the screen Mapy and leads to the page of a journey with the card „Wyślij w podróż”, and while there is a journey, to its screen.

The card holds no judging of a program, no earning loop, no line of the practice and no list of the rules the character will not carry out.

- **Scope:** browser-view

### D-1471 — When can a character go on a journey, and which lands stand in it?

A character can go on a journey once the map „Las — głębiej” is solved, and every land stands in the world from the first journey, a land whose map the player has not solved included. The character may take along all that its backpack holds, and the trip plan works as on a game map.

- **Scope:** simulation · browser-view

### D-1472 — How does the player get back to a journey, and what does the line of its character say?

Outside the screen of a journey the menu bar holds a link of the journey's own to that screen, beside the link to a map run (D-280).

The line that says what a character does (D-447) names, for a character on a journey, the land it is in and the minute of the journey.

- **Scope:** browser-view

### D-1473 — How is the screen of a journey laid out?

The screen of a journey is laid out as the screen of a map run (D-311), and in the place of the bar of the solving condition stand the land of the character's tile and the distance of that tile from the camp.

- **Scope:** browser-view

### D-1474 — Which screen opens after signing in when the saved game state holds a journey?

Where D-96 leads after signing in, and after a reload at an address with no fragment, to Siedziba or to a manual map run, a saved game state that holds a journey and no manual map run leads to the screen of the journey.

- **Scope:** browser-view

### D-1475 — Which rules of a journey does the program editor mark as not going to fire?

In a journey the program editor marks a program rule that surely will not start as it does in a map run (D-305), but for two reasons alone: the conditions of the rule and of its rule group can never hold together, or a rule „Wędruj” above it always wins.

The marks of a journey are kept with the journey, apart from those of a map run, and go with it at „Zakończ”. None of them stands on the screen Programy.

- **Scope:** simulation · browser-view

### D-1476 — What does the drawing of the map of a journey show?

The drawing of the map of a journey holds the revealed tiles, one ring of unrevealed tiles around them and the tile the character is on, however far from those. That tile stays unrevealed, and the drawing is as large as holds every tile it draws, that of the camp among them.

- **Scope:** browser-view

## Listed by heading alone

