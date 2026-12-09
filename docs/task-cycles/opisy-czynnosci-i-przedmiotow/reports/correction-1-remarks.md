Uwagi doradcy dnia w imieniu Mariusza

**Fix or let through**

1. The game looked at only in Chromium, not on a real phone, Firefox or Edge: **let through**, no task — the touch size and the stored value are checked, and the layout is the one the other cells already use.
2. The picture of the scene in a map run is wider than its frame on a phone (339 against 336 px): **fix it in this request**, though it is outside the task — the picture must fit its frame at every width the game supports, the phone width of 360 px included, with no horizontal scroll and no clipped edge that the player would notice. Add a check that fails at 360 px without the fix (a measured width in the walk or a test, whichever the guidelines ask for).
3. The eight decisions the review read only by their binding sentences: **let through**, no task — the altered cases only leave the new description out of a comparison of rows, and the next task in the queue does not touch those rows.

**You accept by merging** 4–9: accepted.

