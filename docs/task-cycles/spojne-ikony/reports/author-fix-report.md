# Report of the fix — spojne-ikony

**Status:** done. Commit `163f941c8` on `task/spojne-ikony`, on top of the reviewed `f7a6c301d`, not pushed: 19 files, +102 -68. No product code changed: tests, foundation, styleguide and skill alone.

## Findings

| # | Result | How, and the check |
|---|---|---|
| 1 | fixed | New test in `tests/view/terrain-picture.test.mjs`, "an icon whose place holds 16 px takes the largest multiple of 16 px, its corner on a whole pixel": places of 16.8, 16, 31.9, 32 and 15.9 px; it and the older test of the branch "none fits" cite D-512. On trial in `dist/`: `whole = false` fails it, and dropping the rounding of the corners fails it. |
| 2 | fixed | *Verification* of D-1060 names the reserved pictures given in words as unchecked. |
| 3 | fixed | Both copies of `reserved_icons.md` say that the shield of cover is a drawing of its own and that the shield of hide keeps its icon. |
| 4 | fixed | The example of D-331: the wolf's head in its own colours, outlined in `accent`, and the frame in `accent`. |
| 5 | fixed | Five pairs, `discovery` at 3:1 against each plate of a kind, in D-42, D-322, the invariant `design-token-contrast` and its test, with a control. On trial, a lighter `plate-move` fails the test at 2.405:1. |
| 6 | fixed | The *Bad* example speaks of an unavailable action; the sentence on signs of the interface is gone, as D-27 and D-43 state it; "Each role in its meaning" names D-291 and D-325. Its list lacked other decisions before the change; those stay as they were. |
| 7 | fixed | The test of twelve pinned values is gone. In its place: each kind's plate takes the role of its kind and no two of the six share a colour, with a line `decision: D-40`. The test of the one module now names the styleguide's rule as the source of that part, and D-291 for the plate alone. |
| 8 | fixed | The seven places reworded. The same wording found in two more places is changed too: the helper `maskIcons` of `tests/view/map-page-setup.mjs`, now `iconFiles`, with its two users, and a variable in `tests/view/character-gear.test.mjs`. |

None contested.

## Checks

| Command | Exit |
|---|---|
| `node scripts/build.mjs` | 0 |
| `node --test --test-concurrency=2` over the 11 changed test files that hold tests, `icons.test.mjs` and the files of the map page | 0, 438 pass |
| `npm test -- <file>` for each `tests/quality/test_*.py`, the test of the skill `loop2-scene-art` and `test_design_token_contrast.py` | 0 each |
| `npx eslint` on the changed test files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 error, 0 warn |

Failing on purpose, each restored: the three trials of findings 1 and 5. Not run: the full `npm test`, which CI on the request runs, and the rest of `tests/view`, whose code did not change. The walk is not repeated, as the method says. Nothing ran over 15 minutes.

## Foundation entries

| Entry | Mark | Meaning | Znaczenie |
|---|---|---|---|
| D-42, D-322 | the cycle's | The frame of the plaque of a discovery keeps at least 3:1 against the plate of every kind of action. | Ramka plakietki odkrycia ma co najmniej 3:1 wobec pola każdego rodzaju czynności. |
| Invariant design-token-contrast | the cycle's | The same five pairs are computed from the file of tokens. | Te same pięć par liczy się z pliku tokenów. |
| D-1060, *Verification* | none, no meaning changed | Names the reserved signs given in words as unchecked. | Nazywa niesprawdzone zarezerwowane znaki opisane słowami. |
| D-331, example | none, no meaning changed | The example says what the binding sentence already says. | Przykład mówi to, co zdanie wiążące. |

Added to D-42, word for word: "and so has `discovery`, as the frame of the plaque of a discovery (D-322), against each of the five plates of a kind of action (D-40)". Added to D-322: "and against the plate of every kind of action".

**Changed invariant test:** `tests/invariants/test_design_token_contrast.py`, five pairs and one control added, none loosened.

**Other places that state what changed:** searched for `mask`, `game-icons`, `maskIcons` and the changed sentences of D-42 and D-322 over the repository; the places found are those above.

**Unread material:** none. **Searches not found or unclear:** none. **Reaches beyond the dispatch:** none.

**Working copies removed:** `.runs/author/` in the root of the worktree.
