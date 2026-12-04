# Report 2 — foundation entries of the task katalog-przedmiotow

## Status

**done**. Commit `c8bbbed1` on `task/katalog-przedmiotow`, the head. The foundation check passes on it with 0 errors.

The icon of the fibre tunic (`fiberTunic`, „kaftan z włókna”) is **`delapouite/poncho`** ("Poncho icon", Delapouite, CC BY 3.0), in place of `lucasms/shirt`. The orchestrator changes the file name in Choice C5 and in the slices of the plan that name it. `lorc/paw` stands for the fur of the bear, as taken. No icon of the plan is Lucas's any more.

## Files changed

| File | Added | Removed |
|---|---|---|
| `foundations/environment_facts.md` | 6 | 6 |
| `foundations/invariants.md` | 1 | 1 |

## Entries: sentences and marks

| Entry | Change | Mark | Sentence (English) | Znaczenie (po polsku) |
|---|---|---|---|---|
| `game-icons-poncho-title` | new, in the place of `game-icons-shirt-title` | the cycle's | The page of Delapouite's icon `poncho` on game-icons.net names the icon "Poncho icon". | Strona ikony `poncho` autora Delapouite nazywa ją „Poncho icon”. |
| `game-icons-shirt-title` | removed; it never reached the main branch, so it takes no line among the withdrawn identifiers | — | — | — |
| `game-icons-licence` | back as at the base `81bfa931`, sentence, source and date read | no change on the request | The game-icons/icons repository provides the icons of its contributors Delapouite, Lorc, Felbrigg and Skoll under Creative Commons 3.0 BY. | Bez zmiany wobec stanu przed zadaniem. |
| `icon-credits` | *Rests on* names `game-icons-poncho-title` in place of `game-icons-shirt-title` | the cycle's | The sentence of the invariant is unchanged. | Zdanie niezmiennika bez zmiany. |

Source of the new fact: https://game-icons.net/1x1/delapouite/poncho.html, archived https://web.archive.org/web/20250720000813/https://game-icons.net/1x1/delapouite/poncho.html (2025-07-20), heading "Poncho icon", read 2026-12-03.

## What this changes in report 1

- Concern 2 of report 1 (the test of `icon-credits` refusing a credit of `lucasms/shirt`) no longer applies; no change of that test is needed for any of the 18 icons.
- The row of `game-icons-licence` among its entries, and the names `shirt` and Lucas, no longer stand. The 18 title facts are those of: berries-bowl, mushrooms, log, primitive-torch, herbs-bundle, arm-bandage, animal-hide, saber-tooth, paw, plain-dagger, stone-spear, bone-knife, winter-hat, poncho, leather-vest, fur-shirt, trousers, tribal-shield.
- The decisions, the pairs of examples and the quotation lines of the tests are untouched.

## Checks

| Command (from the worktree root) | Exit | Result |
|---|---|---|
| `python -B .runs/task-cycles/katalog-przedmiotow/reports/foundation-2-probe-icons.py` (first run from the working directory, before the commit; again from `reports/` after it) | 0 | "18 icons, 0 refusals": the comparison of `tests/invariants/test_icon_credits.py` refuses no made-up credit of any of the 18 icons that names the heading of its fact, the author's folder name, its page, CC BY 3.0 and a statement of change |
| a filter of the diff of `foundations/environment_facts.md` against the base for removed lines | — | none: the licence fact stands as at the base |
| a count of "Lucas", "lucasms" and `game-icons-shirt-title` in the facts, the invariants and the decisions | — | 0 in each |
| `python -B .the-way/elements/common/foundation_check.py` before the commit and on `c8bbbed1` | 0 | 0 errors |

Not run: `npm test` with no file (the limit of the cycle); `tests/invariants/test_icon_credits.py` itself, since no icon file or credit changes before the slices, which it reads from the built game — the probe above runs its comparison on made-up credits, with no title or author list of its own for the new icons, which the slices add to the test.

## Own-work check

Requirement most likely missed: the new icon differing at a glance from `lorc/leather-vest` and `delapouite/fur-shirt`. Check: the candidates drawn beside the two at 184 px and at 32 px (a sheet of the candidates for the torso icon, kept in the working record alone). `poncho` has a pointed lower edge with fringes and a woven zigzag, which neither of the two has.

## Walk

The change alters no behaviour a user sees: it writes foundation entries alone.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| `delapouite/poncho`: a garment pulled over the torso whose pattern reads as woven, distinct at both sizes. Its weak point: it is a poncho with fringes and no sleeves, not a sleeved „kaftan” | `delapouite/t-shirt`, the plainest garment: a modern cut, and at 32 px its outline is close to that of `delapouite/fur-shirt`; `polo-shirt` and `sleeveless-jacket`: a modern collar or pockets; `tank-top`: a modern undershirt; `delapouite/roman-toga`: a whole figure; `lorc/robe`: a hooded robe of the whole body | One fact, one name in *Rests on*, and the file name in the plan |

## Other places that state what changed

Searched the facts, the invariants and the decisions for "Lucas", "lucasms" and `game-icons-shirt-title`: after the commit none stands. The plan's file names are the orchestrator's.

## Reaches beyond the dispatch

Read outside the repository, with a generic client name and pauses: the tree listing and the source files of seven candidate icons, and of `lorc/leather-vest`, `delapouite/fur-shirt` and `lucasms/shirt` for comparison, at https://github.com/game-icons/icons commit `82d948812bfe3f269ef8f731dcdb07b08160edc4`; the page of `delapouite/poncho` on game-icons.net; the Internet Archive's CDX index and one copy. The source files were checked to hold only `svg` and `path` elements and were drawn through `img` in a headless browser.

## Working copies

All stood in `.runs/foundation/`: my scripts, the downloaded files, the contact sheet, the profile of the headless browser. The directory was removed; no remainder. Kept beside this report: a sheet of the candidates for the torso icon, kept in the working record alone, `foundation-2-probe-icons.py`.

## Unread material

none

## Searches not found or unclear

none
