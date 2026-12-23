# Return step, phase 1

**Status:** done. No foundation entry written or changed. One guideline corrected.

- Head before: `7fc95db4`. Head after: `c0fab29e833e7cd9205ab99c311894b59f5d8e6c`, not pushed.
- Range compared: `git diff 2b5ba7a0..7fc95db4`, without the commits that the merge `977b3bb6` brought in.

## Settlements written and where each went

- Foundation entries: none.
- Glossary terms: none. The change uses "variant", "kaftan" and "materials" in no meaning that needs an entry.
- Part-map changes: none. Row 1 (`build-tools`, written by slice 1, reconciled at the merge) matches the code: `craftsman-variants.mjs` joins the craftsman's parts into the frames of its variants, and `tests/craftsman-variants.test.mjs` stands in *Files*.
- Environment facts: none. The change rests on no new source outside the product (own drawings, no pack, no library).
- Projected entries: none.
- Rows of *Settlements to record*: none. All five belong to phase 2, after the human's choice (plan rows 2 to 6).
- Choices that bind after the merge: none found beyond those rows. Nothing of phase 1 merges before the choice.
- Invariants: none.

## Corrected

- `guidelines/coding-node-script.md`, section "Kod, który pliki rodzaju powtarzają celowo": one sentence added. `scripts/craftsman-variants.mjs` and `scripts/mage-sprites.mjs` hold the same `readArguments` of a command with no argument and the same closing block, and the part did not list them (`change/SKILL.md`, section 1).

## Compared with the code and left as it is

- D-539: still true. It speaks of hand-drawn layers *for a sprite file*; the craftsman's `craftsman-<label>/` materials make variants only, and no build reads them. Its wording names `craftsman/` and `mage/` and not `craftsman-<label>/`. Row 2 of the plan (phase 2) changes this entry.
- D-271: its craftsman paragraph still describes the figure in the game. Row 3, phase 2.
- D-640: speaks of the mage and the wolf only; the craftsman of parts and the ready frames of bear and fox do not contradict it. Row 5, phase 2.
- D-415, D-540, D-600, D-601: hold. The variants stand in `assets/sprite-variants/`, and the game draws today's figures.
- Invariant `sprite-file-content`: its sentence covers the new pictures.
- Part map, `browser-view`: `assets/sprite-sources/**` and `assets/sprite-variants/**` cover the new directories.

## Other places that state what changed

Searched with `rg` over the tracked files without `.the-way` and `assets`: `craftsman-variants|craftsman-<|sprite-sources|sprite-variants|mage-materials|mage-sprites`. Searched in `foundations/`: `kaftan|craftsman|drawings page|sprite-variants|sprite-sources` by entry, and `variant|materials` in the glossary, invariants and environment facts.

- `README.md`, `guidelines/testing.md`, `guidelines/coding-node-script.md` (table), `foundations/part_map.md`, the opening comment of `scripts/mage-materials.mjs`: already say what the change does.
- Left, still true: `.claude/skills/loop2-scene-art/SKILL.md:162` and its copy under `.agents/`, and `guidelines/styleguide-browser-view.md:1571`, which speak of the mage's materials only.

## Repeats named, not merged

- `FRAME = 64` and `REPOSITORY`: single constants in both scripts, no function or block.
- `tests/craftsman-variants.test.mjs` and `tests/mage-sprites.test.mjs`: the constants `PARTS`, `POINTS`, `CELL` and the idiom of asserting a `Refusal`. The fixtures differ on purpose (one pixel per part against a colour and points per part), and the two cases on committed files check different things (frames joined in memory against the command's output). Judged similar and deliberately different; left.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npx prettier --check guidelines/coding-node-script.md` | 0 | passes |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 137 info |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

Not run: any test (no code or test changed); the full `npm test`, which is the cycle's.

- **Walk:** the step alters no behaviour a user sees.
- **Reaches beyond the dispatch:** the reports of executor 1, the whole-change review, its fix and the fix's review, and `cycle.md`, for what was judged earlier.
- **Working copies:** none made.
- **Unread material:** `guidelines/testing.md` and `foundations/part_map.md` read in the passages named here, not whole; the decisions read were D-271, D-415, D-539, D-540, D-600, D-601 and D-640 (of D-271, D-415, D-540 and D-640 the text up to *Rationale*).
- **Searches not found or unclear:** none.
