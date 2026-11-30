done with concerns

# Report of the executor of slice 1 — `przedmioty-jako-egzemplarze`

Concerns (details below): the slice's description change of „Mocne wiązanie” breaks a literal in a view test outside the slice's *Change*, which I updated; `data.test.mjs` is a *Check* but not in *Change*, and I updated it; the list of files in `guidelines/coding-simulation-module.md` does not name the new `src/browser/sim/pieces.ts` (not mine to edit).

## Commit

- `34472dad` — `feat: :sparkles: mark each kind of item as counted or kept piece by piece, and draw the numbers of a piece from the maker's skill and chance (D-469, D-470, D-472, D-473, D-476)` (one commit; range `3c608252..34472dad`, with the foundation commit `a3512c15` before it).

## Files changed (added / removed lines)

| File | + / − |
|---|---|
| `src/browser/sim/pieces.ts` (new) | 103 / 0 |
| `src/browser/sim/data/items.ts` | 47 / 0 |
| `src/browser/sim/data/skills.ts` | 4 / 2 |
| `src/browser/sim/random.ts` | 3 / 1 |
| `tests/sim/pieces.test.mjs` (new) | 324 / 0 |
| `tests/sim/random.test.mjs` | 36 / 0 |
| `tests/sim/data.test.mjs` | 39 / 1 |
| `tests/view/character-skills.test.mjs` | 4 / 4 |

## Names and values I chose (the slice left them to me)

- Mark of keeping, on every row of `ITEM_ROWS` / `ItemDef`: `keeping: "counted" | "piece-by-piece"`. Club: `"piece-by-piece"`; stone, rope, stick, berry, moss, fiber, bandage: `"counted"`.
- Draw data on the club's row, `drawn: { damage: { width, bonus }, blows: { width, bonus } }` (type `NumberDraw = { width; bonus }`, keys `PieceNumberName = "damage" | "blows"`, the names of the numbers of `weapon`). `width` is the distance from the low end to the high end of the interval, an **even** whole number (so the centre is a whole number and the interval is `centre − width/2 … centre + width/2`, each whole number of it equally likely); `bonus` is the move up for each level above the first. The data test holds: width even and ≥ 0, bonus whole ≥ 0, and the low end ≥ 1.
- **Starting values (for the request's description, *To do* 4):** club damage `width 4, bonus 1` (a maker at level 1 draws 10 to 14 around 12; level 2 draws 11 to 15; level 3 draws 12 to 16); club blows `width 6, bonus 2` (level 1 draws 17 to 23 around 20; level 2 draws 19 to 25; level 3 draws 21 to 27); „Mocne wiązanie” adds 5 blows per rank after the draw. Chosen by my own reckoning (about ±15 % of the number of the kind for the width, about 8–10 % of it per level for the bonus); no measurement was made, and the task has the cycle tune them at the progression measure.
- New type in `data/items.ts`: `PieceKind` (the ids whose row is marked `"piece-by-piece"`, as `WeaponId` is read from `weapon`).
- `src/browser/sim/random.ts`: `Stream` gains `"piece"`, constant `0x50494543` ("PIEC"); the five earlier states are unchanged.
- `src/browser/sim/pieces.ts` exports: `type PieceNumbers = Record<"damage" | "blows", number>`; `type Piece = { kind: PieceKind; numbers: PieceNumbers; wear: number }` (`wear` = the blows the piece has lost); `keptPieceByPiece(item: ItemId): item is PieceKind` (reads only `ITEMS[item].keeping`); `pieceOfKind(item: ItemId): Piece` (the kind's numbers, wear 0); `drawPiece(item: ItemId, maker: CharacterSkills | null, state: number): { piece: Piece; state: number }`. `maker === null` is the won piece (first level, no ranks); a made piece passes the maker's skills at the moment of making. Both functions throw for an item that is not marked, or has no `weapon` or `drawn`.
- The draw: two steps of the generator of the stream, always two whatever the maker holds, in the fixed order damage then blows (`NUMBER_ORDER`, a contract commented in the file); each number = `centre + (level − 1) × bonus − width/2 + floor(value × (width + 1))`; the maker's level is that of the first skill of the data whose pairs cover `craft` with the kind (`skillsGrowing("craft", kind)[0]`, as `practiced` takes it), level 1 where none grows it; then `bindingBlowsOf(maker, kind)` is added to the blows (from the mark of binding, the branch of the tree, not a name).
- „Mocne wiązanie” description in `data/skills.ts`: `"Wiązana broń znosi więcej ciosów — stopień dodaje je przy wytworzeniu"` (the comment of the branch names D-473 as well).

## Checks (command, exit code)

Failing first (before the code: stub `pieces.ts` returning wrong values, data with no mark, no stream `piece`):
- `npm test -- tests/sim/pieces.test.mjs` — exit 1, 11 of 11 failing at their assertions (output kept: `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/executor-1-pieces-red.txt`).
- `npm test -- tests/sim/random.test.mjs` — exit 1, 1 failing (the state of the sixth stream; the output is `.../reports/executor-1-random-red.txt`); the other two new random tests (earlier states unchanged; deterministic and differs with the seed) passed before the stream existed, as guards.

After the code, on the committed tree:
- `npm test -- tests/sim/pieces.test.mjs` — exit 0 (11 pass)
- `npm test -- tests/sim/random.test.mjs` — exit 0 (15 pass)
- `npm test -- tests/sim/data.test.mjs` — exit 0 (61 pass)
- `npm test -- tests/sim/skills.test.mjs` — exit 0 (26 pass)
- `npm test -- tests/invariants/test_simulation_randomness.py` — exit 0 (6 pass)
- `npm run typecheck` — exit 0
- `python -B .the-way/elements/common/foundation_check.py` — exit 0 (0 errors). (A first run found 3 errors, quotations in my own `decision:` lines that began mid-sentence; I corrected them to whole sentences and it passed.)

Other focused checks I ran (all exit 0): `npm test -- tests/view/character-skills.test.mjs` (9 pass), `tests/sim/rules.test.mjs` (6), `tests/sim/saved-game.test.mjs` (57), `tests/sim/actions.test.mjs` (35), `tests/sim/action-targets.test.mjs` (15), `tests/sim/craft-and-tend.test.mjs` (35), `tests/sim/gear-state.test.mjs` (12), `tests/sim/weapon-wear.test.mjs` (12), `tests/sim/tree-entry.test.mjs` (5), `tests/balance/overlay.test.mjs` (6), `tests/view/icons.test.mjs` (47), `tests/view/item-verb-panel.test.mjs` (6), `tests/invariants/test_content_identifiers.py`, `test_simulation_isolation.py`, `test_simulation_inputs.py`, `tests/quality/test_function_and_file_size.py`, `tests/quality/test_source_tool_scope.py`; `npx eslint` and `npx prettier --check` on every file I changed (clean). I did not run the full gate (`npm test` with no file belongs to the orchestrator), nor the quality-format Python tests whole, nor `check_instructions.py`.

No failing test of the slice's *Checks* fails on the base: nothing was measured on the base.

## Own-work check

The requirement my work most likely misses: *a maker at level 1 draws around the kind's number, each level above the first moves the interval by exactly the bonus, and the same function draws a won piece*. Checks: (1) over 600 generator states the values of each number at levels 1 to 4 fill exactly the whole numbers of `centre + (level−1)×bonus ± width/2`, with the interval's middle at level 1 equal to the row's number; (2) from one state, each level above the first adds exactly the bonus to each number and leaves the returned state alone; (3) the ranks of „Mocne wiązanie” 1–3 add exactly 5 × rank to the blows after the same draw and nothing to the damage; the other branch adds nothing; (4) the state after a piece is exactly two steps of the generator whatever the maker (so a binding rank moves no later piece); (5) `drawPiece(kind, null, s)` equals the draw of a level-1 maker with no ranks and with `{}`, for five seeds and 600 states; (6) a kind laid in the data by a row alone (with the mark, `weapon`, `drawn` and a pair in the tree) is drawn by its row, and a kind no tree grows is drawn at the first level whatever the maker's level. All passed. Mutations considered in my head and caught: `round` for `floor` (the maximum would exceed the high end), `level` for `level − 1`, the bonus swapped between numbers, binding added to the damage or to a won piece, a step of the generator skipped for a maker without ranks, the mark read from a name (the test flips the marks of the club and the stick). Unprotected by a test: the thrown fault for a marked kind with no `weapon` or `drawn` (a data fault; the data test holds the shape of the club's row instead).

## Walkthrough

The change alters no behaviour a user sees in the running product: no state of the game changes and no caller uses `pieces.ts`; the only visible change is the description line of „Mocne wiązanie” on the screen Postać (below), which a view test holds.

## Adaptations and changes outside the slice's *Change* list

- `tests/sim/data.test.mjs` (a *Check* of the slice, not in its *Change*): the literals of the rows gained `keeping`; the club's `drawn` is taken out by shape like `recipe`; one new case holds the shape of `drawn` and that no counted row has one. The cause is the requirement (every row carries the mark).
- `tests/view/character-skills.test.mjs` (neither a *Check* nor in the *Change*): four literals held the old description „Wiązana broń znosi więcej ciosów ·”; the slice's own *Goal* changes that description (D-379), so I changed the four literals to the new text. The orchestrator may want the view slice to know the screen line is longer now (`… — stopień dodaje je przy wytworzeniu · teraz 0 dodatkowych ciosów → …`); I did not check how it wraps at 360 px.

## Reach beyond the handoff

- `.the-way/task-cycle/change/SKILL.md` and `slice.md`: named.
- Task passages read: `task.md:20-27` (the part before *To do* line 27, for the Context of the task; not named) and `task.md:99-138` was not read except as a side effect of reading 20-120 whole (questions „Ściana poprawia wynik”, „Mapy w grze”, „Tłuk w pomiarze jaru”, which the section's *Read* does not name); I read them in the one page I opened, they did not change my work.
- `foundations/decisions.md:13200-13324` (D-469 to D-476, whole): the handoff named them by number, not by range; I read them for the wording of my `decision:` lines.
- `tests/sim/data.test.mjs:795-1004`, `tests/sim/skills.test.mjs:855-924`, `tests/sim/random.test.mjs`, `tests/invariants/test_simulation_randomness.py:1-150`, `scripts/test.py:1-80`, `src/browser/sim/types.ts` (grep only): to learn the tests that hold the rows and the stream, and how a single file runs.
- `tests/view/character-skills.test.mjs` and a grep of `Wiązana broń` / `bindingBlows` across `src tests balance guidelines foundations .claude`: to find who reads the description.
- `guidelines/testing.md` lines 1-195, 196-510 (whole), and `guidelines/coding.md` whole: named.
- `a note in the author's private notes` and `git.md`: personal rules the session hook required before a script and a commit.

## Unread material

- `foundations/decisions.md:319-344` D-18 and `:7614-7637` D-200: not read as ranges (I used D-18 and D-200 through the sentences quoted in the task's *Decisions in play*, `task.md:195-242`, which I read in part: lines 195-226 and 228-242 of the *Settlements* table; the *Questions to settle* of `task.md:53-98`, `139-155` and *Context* `171-184` were read whole).
- `foundations/invariants.md`: only lines 160-247 read of the named 165-186 and 214-247 (whole ranges read).
- `foundations/part_map.md:34-65` read (30-70).
- `src/browser/sim/skills.ts:24-215` read whole to line 230; `src/browser/sim/wear.ts` read whole.
- `guidelines/coding-simulation-module.md` and `guidelines/coding-content-data.md`: read whole.

## Searches not found or unclear

- The table of files in `guidelines/coding-simulation-module.md` lists the files of `src/browser/sim/` by kind; the new `src/browser/sim/pieces.ts` is not in it, and no test or foundation check demands that it be. Writing it belongs to `the-way-maintain-coding-guidelines`, not to this slice; I left it. (For the orchestrator's decision.)
- The task says the width and the bonus are "shown in the request's description"; nothing in the handoff says in what shape. The starting values are above.
- Whether „width” should be the full span (my choice, so an even whole number) or the half-span; D-472 says only "the width of the interval". If the cycle wants odd widths later, only `pieces.ts` (`width / 2`) and the data test change.

## Working copies

My directory `.runs/executor-1/` held only scripts and run outputs (no worktree or clone); I removed it. The two red-run outputs are kept in `reports/executor-1-pieces-red.txt` and `reports/executor-1-random-red.txt`.
