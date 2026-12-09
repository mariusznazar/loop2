# Report of the return step — task `drobiazgi-czytelnosci-nowego-gracza`

**Status: done.** Head at the start `7dade0a9`; one commit: the pair of D-40 (below). Nothing pushed, nothing uncommitted.

## Foundation compared with the code

Compared: D-39, D-40, D-42, D-121, D-122, D-128, D-280, D-306, D-313 (withdrawn), D-447, D-482 (named by the task), the invariant `design-token-contrast`, the part map of `browser-view` and `simulation`, with the code at `7dade0a9`.
- D-122 and the code: the band and the window hold no button; match. D-313: gone from the log, in the list of withdrawn identifiers with successors `none`; no reference to it outside that list (`foundation_check.py` 0 errors).
- D-121 / D-128: `ACTIONS.craft.revealedBy` is `{ kind: "ingredientCollected" }`, raised for gatherings, patrols and the `taken` list of loot; the entries say that; match.
- D-40 / D-39 / D-42 / invariant / test: `--hint` is the sixth background in `tokens.css`, `styles.css` and the contrast test; match. D-482 is unchanged and still true (the hint lies in a frame over the screen and moves nothing; the stack stands after the name field, which the styleguide holds).
- D-447 / D-280: the link is the last child of the frame, only where `inCamp` holds; `statusLine` reads the same `inCamp`; match.
- Part map: no file added to a part outside its globs; `discovery-rule.ts` and two test files removed; `foundation_check.py` reports no file claimed by no part.

## One correction made (commit below)

D-40's pair of examples: the complies example "a hint of the tutorial lying over the screen on `hint` with its frame in `window-frame`" is now held by a test (the stylesheet case in `tests/view/shared-controls.test.mjs`, named in the clause `tests:` of D-40's *Verification*), so `return_step.md` removes it from the pair. The pair keeps the part no test holds: complies "a hint of the tutorial on `hint`, whose hue no signal colour has."; violates (unchanged) "a hint of the tutorial on `panel` or on a signal colour, or in the hue of one of them;". Commit: `docs: the pair of D-40 keeps only the part no test holds, the hue of the background hint`. The entry stays marked `the cycle's` for that pair (word for word above, for the description). D-40 stays within 600 words (`foundation_check.py`).

## Search of the foundation (one, by the names and words the code adds and removes)

Names and words: `hint` as a background role, `--hint`, `ingredientCollected`, `usedByARecipe`, `inCamp`, `character-screen-maps-link`, "Wybierz mapę →"; removed: "Dodaj regułę z tym", `ADD_RULE_REASON`, `discovery-rule`, `discoveryRule`, `D-313`; also hints near `panel` and `text-secondary`, "first gathered moss", `discovery-band`. Run with `rg -U` over the files git lists, `.the-way` left out, and over the tests. Result: every place that states what holds today agrees with the code. Left as they are by rule: D-122's *Rejected* (names the old button as a way not chosen), D-121's *Rejected* (the moss way), D-280's *Rejected* ("a second way to the maps, a button „Wybierz mapę”", a rejected button), D-330 (a button at a character in Siedziba; the link is in the frame of the screen Postać, not on Siedziba), D-313's line in the list of withdrawn identifiers, the quotations of old text in decisions. Unrelated matches: `rule-panel.tsx` (a prop named `hint`), `react-text-field.tsx` (a placeholder `hint`), the menu note under „Pokaż podpowiedzi od nowa”.

## Settlements to record, row by row (confirmed written as the row says)

| Row | Where it went | Mark |
|---|---|---|
| 1 — the button removed from band and window, with the reason | a sentence of D-122 (band with „Wznów” alone, window with no button; *Rejected* holds the button, the button with the player's place, the fixed sentence); D-313 withdrawn | `row 1` |
| 2 — a background of its own for the hint, a hue outside the signal colours, lighter text | a sentence of D-40 (`hint`, text in `text`); with D-39, D-42, the invariant and its test following | `row 2` for D-40; the pair of examples, D-39, D-42, the invariant: `the cycle's` |
| 3 — the link in the frame of a character in the camp | a sentence of D-447 (with a clause in its *Rejected*); D-280 | `row 3` for D-447's sentence; D-280 and the *Rejected* clause: `the cycle's` |
| 4 — "Wytwórz" with the first piece of any ingredient, loot included | a sentence of D-121; D-128's *Verification* | `row 4` for D-121; D-128's words: `the cycle's` |

Other entries written by the change: D-306 (a reference to a withdrawn number taken out of its *Rejected*): `the cycle's`. No new decision, invariant, glossary term, environment fact or part-map entry was written.

## Decisions, invariants, environment facts, glossary, part map, projected entries

- **Decisions:** as in the table; none new. **Invariants:** `design-token-contrast` edited (six backgrounds), `the cycle's`; no new one — the task sets none.
- **Environment facts:** the palette of Tailwind CSS (version 4.3.3, read in the repository `loop`) is not held as a fact, and none is written: it is the source of a value of a token, which the file `tokens.css` cites in the comment `Source:` as it does for the earlier values read from the same palette (`--satiety-fill`, `--chill-zone`), and no decision rests on it (D-40's *Based on* is `none`); the contrast of that value is held by the invariant, from the WCAG facts the foundation already holds.
- **Glossary:** checked for the words "hint" and "camp". "Hint" has no entry and is no term WAY-95 gives one; "at the camp" has one, and `inCamp` and "W obozie" use it in its meaning (in no manual map run, going, paused or ended, and in no earning loop). No entry written, no use against an entry.
- **Part map:** no change. **Projected entries and rows:** none projected; rows 1–4 as above.

## Checks (command, exit code)

`python -B .the-way/elements/common/foundation_check.py` 0 (0 errors); `python -B .the-way/instruction-files/check_instructions.py` 0 (0 error, 0 warn, 123 info). The change is a sentence of a decision: no code or test file changed, so no test ran.

## Own-work check

The correction most likely to break something: a `decision:` quotation of D-40 that a test holds. The check shows it does not: `foundation_check.py` reports no quotation outside the binding sentences; the pair is no binding sentence.

## Unread material

None beyond the earlier reports: I did not reread the review reports (not named in my handoff).

## Searches not found or unclear

None.

## Other places that state what changed

The search above found none beyond the pair of D-40; the places that name the old things (the *Rejected* lists, the list of withdrawn identifiers) stay by rule.

## Defects left uncorrected

None met.

## Working copies

`.runs/author/` (the search scripts, a commit message) removed by its full path before returning.
