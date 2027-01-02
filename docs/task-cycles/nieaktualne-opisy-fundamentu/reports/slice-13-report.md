# Slice 13 report — the badge over the head of the character

**Status:** done

## Commits

- `2080ee1ed` — `docs: :memo: take the ready words of D-320 into its heading and binding words and the tests that quote it` (base `59ca10056`, branch `task/nieaktualne-opisy-fundamentu`).

## Files changed

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 2 | 2 |
| `tests/view/scene-badge-words.test.mjs` | 2 | 2 |
| `tests/view/scene-picture.test.mjs` | 4 | 4 |
| `tests/view/scene-timeline.test.mjs` | 1 | 1 |
| `tests/view/scene-view.test.mjs` | 2 | 2 |

Total: 11 lines added, 11 removed. Working tree is clean after the commit.

## Change made

- D-320 heading: "What stands over the mage's head?" → "What stands over the character's head?".
- D-320 first binding paragraph: "Over the mage's head stands a badge" → "Over the character's head stands a badge". No other word of the entry changed. The second and third binding paragraphs hold no "mage". The word count is unchanged (one word for one word), so the 600-word limit holds.
- Every `decision: D-320` line that quotes the first sentence now quotes the new one: 2 in `scene-badge-words.test.mjs` (lines 67, 107), 4 in `scene-picture.test.mjs` (468, 542, 553, 614), 1 in `scene-timeline.test.mjs` (478), 2 in `scene-view.test.mjs` (179, 271).

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors" |
| Badge words | `LOOP2_INVARIANT_PROCESSES=2 npm test -- tests/view/scene-badge-words.test.mjs` | 0 | 5 pass, 0 fail |
| Timeline | `npm test -- tests/view/scene-timeline.test.mjs` | 0 | 37 pass, 0 fail |
| View | `npm test -- tests/view/scene-view.test.mjs` | 0 | 10 pass, 0 fail |
| Picture | `npm test -- tests/view/scene-picture.test.mjs` | 0 | 88 pass, 0 fail |
| Quality invariants | `python the shared heavy-run queue script -- npm test -- tests/quality/test_quality_invariants.py` | 0 | Ran 8 tests, OK (53 s) |
| Old sentence search | `git ls-files -z -- ':!.the-way' \| xargs -0 rg -U 'Over\s+the\s+mage.s\s+head\s+stands'` | no match printed | xargs exit 123 is the no-match batch code; no matches printed. A grep -P over the repo also found none. |

Logs are in `.runs/slice-13/` (`badge-words.log`, `scene-timeline.log`, `scene-view.log`, `scene-picture.log`, `quality.log`).

The failing-test-first rule does not apply: this is a wording change with no new test, and each quoted line is checked by the foundation check, which reports 0 errors.

Test-file runs were made one at a time with `LOOP2_INVARIANT_PROCESSES=2`. Disk had about 832 GB free before the runs.

The full gate was not run. The slice's checks did not name it, and the handoff forbids it.

## Other places that state what changed

Search: `Over\s+the\s+mage.s\s+head\s+stands` over all tracked files except `.the-way`, and `mage.s\s+head` over the same files.

- Changed: the four test files and the D-320 entry, all listed in the slice's *Change*.
- Not changed, named only. These mention "mage's head" but are outside D-320's binding sentences and outside the check:
  - `foundations/decisions.md` lines 6641, 9206, 12891, 14180, 14183, 15557 (other decisions; line 9206 and 14180–14183 are long lines found by the search, not read in full).
  - `foundations/decisions.md` line 15541, in D-321's *Verification*: "over the mage's head (D-320)".
  - `foundations/decisions.md` lines 15518–15530, D-320's *Rationale* and *Rejected* ("the mage", "the mage jumps"): these are not binding sentences, so the handoff leaves them.
  - `tests/view/scene-badge-words.test.mjs` line 1 (header comment) and line 5 (comment, "mage stands near its edge"), and line 130 (test title "no words stand over the mage while it waits…"). These are prose and test titles, not decision lines, so I left them.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–778 of 1471. The rest was not read. I change no browser-view product file, only tests and the decision log, so I did not need the rest.
- `plan.md`: not opened. The ready wording came from the handoff's passage (plan lines 388).
- `foundations/decisions.md`: read only the D-320 range 15495–15534 the handoff names.

## Searches not found or unclear

- none

## Working copies

None made. The logs above are this slice's own outputs in its `.runs/slice-13/` directory, not a working copy; nothing needs removal.

## Correction after the coordinator's message (commit 3cc4dc3d0)

Status stays `done`. The coordinator asked for every place in the Change that puts the badge over "the mage's head" to say "the character's head".

Search: `mage.s\s+head` (with `\s+`, case-insensitive) over all tracked files except `.the-way`, and the same phrase read in context.

Changed in this correction (`3cc4dc3d0`, 5 lines added and 5 removed):

- `foundations/decisions.md`, D-321 *Verification*: "over the mage's head (D-320)" → "over the character's head (D-320)".
- `foundations/decisions.md`, D-322 binding sentence: "like the badge over the mage's head (D-320)" → "like the badge over the character's head (D-320)". The rest of the sentence, "the mage too at a discovery and a completion", speaks of the mage itself and stays.
- `tests/view/scene-badge-words.test.mjs` line 1, header comment: "the badge over the mage's head" → "the badge over the character's head".
- `tests/view/scene-badge-words.test.mjs` line 130, test title: "no words stand over the mage while it waits…" → "no words stand over the character while it waits…".
- `tests/view/scene-picture.test.mjs` line 1681, comment: "would stand over the mage's badge" → "would stand over the character's badge".

Left as they are, by the coordinator's rule:

- `foundations/decisions.md` line 6641 (D-133, *Rejected*), 9206 (*Rationale* of the tree bar), 12891 (D-291, *Rejected*), 14180 and 14183 (D-334, *Rationale*). These are the only remaining hits in the repository for the phrase.
- `tests/view/scene-badge-words.test.mjs` line 5 ("mage stands near its edge") and line 192 ("where the mage stands near it"), about where the mage stands, not about the badge's head.
- `tests/view/scene-picture.test.mjs` lines 837, 1818, about the mage's body and the wolf beside the mage.
- D-320's own *Rationale* and *Rejected*, which mention the mage.

Checks after the correction:

| Check | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npm test -- tests/view/scene-badge-words.test.mjs` | 0 | 5 pass |
| `npm test -- tests/view/scene-timeline.test.mjs` | 0 | 37 pass |
| `npm test -- tests/view/scene-view.test.mjs` | 0 | 10 pass |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 | 88 pass |
| `npm test -- tests/quality/test_quality_invariants.py` (heavy queue) | 0 | 8 tests OK |

Logs of the rerun: `.runs/slice-13/*.2.log` and `.runs/slice-13/quality.2.log`.

Commits of the slice now: `2080ee1ed`, then `3cc4dc3d0`. Working tree is clean.
