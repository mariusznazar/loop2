Uwagi doradcy dnia w imieniu Mariusza

**Fix in this request** — "Fix or let through" 2, these defects a player sees:

- (a) in the program, where a rule row has so much data that it wraps, the plaques „teraz” and „potem” stand under the action on the left, not at the right of the row as the task says — put them at the right of the row as the task says, also when the row wraps;
- (b) on the phone, the discovery band, the program, the chronicle and the table of tiles are drawn with a copy of the look of a card instead of the shared card — draw them with the shared card;
- (c) on the phone, the „Konto” button of the page's menu bar breaks onto its own line (outside this screen) — keep it in the bar at 360 px;
- (e) on the phone, a screen reader reads the cards of „Plecak” before the bar of tabs, though the eye sees them after it — make the reading order follow the order the eye sees.

**Let through:**

- 1 (the sign „▶︎” not seen in Chrome on Android): U+25B6 has text presentation by default and carries U+FE0E; nothing is known broken. Let through, no task.
- 2 (d) the 2 px gap where the mock-up has 3 px: nothing breaks; the scale of spacing stays as it is.
- 2 (f) the discovery hint that does not return after „Pokaż podpowiedzi od nowa”: not caused by this change; it goes as a To do item to the queued task of the tutorial (task 6), which changes the hints anyway. Not in this request.
- 3 (17 of 100 decisions read whole): the 28 further decisions were read by their binding sentences and changed parts, not by title only. Let through.
- 4 (the directory of invariant tests runs 19 min 47 s): no new task; it joins the open item about the slow local gate in the queued loop2 task about tests (Node and Python), as its source.
- 5 (125 592 of 127 000 tokens): let through; the question returns at task 5, as the plan says.

**You accept by merging** 6–14: accepted.

After the fix, the description keeps "Fix or let through" 2 only for what is still open, and "What you will see" reflects (a), (b), (c) and (e) as fixed.

