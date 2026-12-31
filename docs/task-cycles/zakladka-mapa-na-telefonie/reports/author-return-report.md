# Report of the return step — zakladka-mapa-na-telefonie

## Status

done

## Commits

- `49a205176` docs: keep the examples of D-276 to what no test holds (range of the change now `fb2698582..49a205176`; not pushed)

## What was compared and corrected

Compared with the code: D-1420, D-515, D-276, D-282 (changed by the change); D-19, D-311, D-346, D-396, D-1100 (named by the task); the part map of the touched parts; the glossary; other places found by a search for the names and words the code adds.

- D-276, *Verification*: the pair of examples lost the parts a test holds (Drużyna and Skrzynka as two tabs, the four tabs of a map run on a phone, the line of the chosen tab); the example of a bar wrapping now names the tabs of Wiedza, which stay unchecked.
- D-515, *Rationale*: „the counters say from under each tab” no longer matched, since „Teren” has no counter.
- `tests/view/world-goods.test.mjs`: the test of what each of the two cards holds got its line `decision:` of D-1420, the only test that reads the lines below the backpack inside the card of „Plecak”.

D-1420, D-282, D-19, D-311, D-346, D-396, D-1100, the part map and the glossary needed no change.

## Where each settlement went

- Settlement row 1: the decision log, D-1420, with the changes of D-515 and D-276 (written in `4e42b2917`).
- Nothing else was written: no environment fact (no new outside source), no glossary term (no word in a new meaning), no invariant, no further entry. The one constant holding the tab's name is a single text, which the decisions template places in the code with its test.

## Parts and their checks:

D-1420:
- the drawing with the line of a tile stands in „Teren”: test „each tab of the phone shows its content alone…” (`tests/view/run-screen-phone.test.mjs`)
- the table of revealed tiles stands under it in „Teren”: test „each tab shows its content after the bar in the order of the document…” (`run-screen-phone-look.test.mjs`)
- „Plecak” holds only the backpack, the gear and the lines below them, no drawing and no table: the first test above; the content of the card, `tests/view/world-goods.test.mjs` „the first card holds the backpack, the gear and then the lines below…”

D-515, altered parts:
- four tabs „Program”, „Kronika”, „Plecak”, „Teren” under the parts above the bar: `run-screen-phone.test.mjs` „in the phone layout the band of a discovery stands above the bar of the tabs…”
- „Plecak” and „Teren” hold what D-1420 gives: the tests of D-1420
- the counters under „Program”, „Kronika” and „Plecak”, nothing under „Teren”: `run-screen-phone.test.mjs` „under „Program” stands the number of rule groups…” and „under „Kronika” stands „+{n}”…”
- unchanged and still unchecked, named in *Verification*: a pick holding through leaving the screen of the map run and coming back

D-276, altered part:
- „Program”, „Kronika”, „Plecak” and „Teren” of a map run stand in tabs in the phone layout: `run-screen-phone.test.mjs` „each tab of the phone shows its content alone…”

D-282: its binding sentences are unchanged; only an example of *Verification* names the fourth tab. No part.

## Checks

- `node --test tests/view/world-goods.test.mjs`: exit 0, 7/7.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 error, 0 warn.
- `npx prettier --check tests/view/world-goods.test.mjs`: exit 0.
- Not run: the whole gate and the browser tests, left to CI. No build was needed: no product code changed.

## Working copies

`.runs/author/` (an edit script): removed.

## Other places that state what changed

Searched tracked tests, code, guidelines and skills for „two cards”, „three tabs”, „tabs of the phone”, „zakładki telefonu”, and „Plecak” or „backpack” near „tab” or „zakładka”. Nothing found that still states the old layout; the „two cards” of the goods in `run-screen.css` and `world-area.tsx` and the order of the tree in the styleguide still hold, and the „three tabs” are those of the map catalogue.

## Unread material

none

## Searches not found or unclear

none
