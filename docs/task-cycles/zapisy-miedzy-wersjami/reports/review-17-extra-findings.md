# Findings of the extra round of slice 17, cut word for word from review-17-report.md

## New defect

### 5. Important — the gear of an unreadable end is dropped with no name

- Place: `carried-outings.ts` `endOf` (`unreadable`), and `holding.onCharacter` / `holding.pile` for that run.
- What is wrong: a run whose end cannot be read gives nothing back, so its gear and pieces are never returned. The fix trades a doubled return for a silent loss, and the loss is not named. Probe: both end keys absent, `mainHand: "nosuchitem"` on the run's own character → `end` unreadable and `onCharacter` gear `null` on the run's side, with no entry in `lost`. The player's gear leaves the game with no line in the notice.
- Why it matters: the naming rule in this slice's spec (what cannot be kept is named in "Przepadło") is the same rule finding 2 enforced. A swallowed loss of gear on a trust-boundary reader is the defect class that blocked finding 2. The gear can be the player's own; a corrupted or crafted document is the only way to reach it, but the player gets no sign.
- Fix options for the author: name the gear and backpack of an unreadable end in `lost` (for example `{name, of: character name}` per item) so the notice says what was not returned; or return it where the closing can tell it was not settled. The first is the smaller change and stays inside this slice's file.
- Contradiction: no (the spec does not settle an unreadable end; it names the unreadable case and says the outing "ends").
