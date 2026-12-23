# executor-2.1, slice 1 of phase 2: the foundation says what the chosen drawings make true

- **Status:** done with concerns
- **Commit:** 7e9c75d6 `docs: :memo: let the foundation speak of the own craftsman, bear and fox` (on b5696dd8)

## Files (added / removed)

- `foundations/decisions.md` 96 / 110: D-271, D-539, D-415, D-640
- `foundations/environment_facts.md` 2 / 19: `cc-by-4-credit` and `lpc-bears-deer-lions-licence` withdrawn
- `foundations/invariants.md` 1 / 1: `sprite-credits` *Rests on*
- `foundations/part_map.md` 0 / 1: the bears pack's line of *External context*
- `tests/craftsman-sprites.test.mjs` 0 / 3: the three `decision:` lines

## Concerns

1. D-539 keeps the mage's sentence word for word ("A second script, ... joins the parts of the mage ..."), since two lines `decision:` of `tests/mage-sprites.test.mjs` quote it and the slice changes no such line. The craftsman's script therefore stands before it as "A script, ...". The sentence on the craftsman's script, and "Both scripts join with the picture code", are true in the code only from slice 2 on (today `scripts/craftsman-variants.mjs` joins variant frames).
2. D-539 *Verification*: the clause `tests:` names the mage's script alone. The craftsman's join into `assets/sprites/` has no test until slice 2, so the pair of examples holds that part for now. The return step (or slice 2) should add it to `tests:` once the test stands.
3. D-271 *Rejected* keeps "for the bear's pictures: a new creature with the bear's numbers ... made of reworked pictures of the wolf" and the ways on the wolf's licence, as records of ways weighed (method, section 1). The slice asked to remove what *Rejected* says of the craftsman of a pack, which is done.
4. The D-539 question in the heading ("Where do the layers of a joined sprite lie, and what joins them?") is unchanged, though its sentences now speak of parts.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors" (before the edit, after it, and after the commit).
- `node --test --test-concurrency=3 tests/craftsman-sprites.test.mjs` (in place of `npm test -- tests/craftsman-sprites.test.mjs`, as the handoff's note allows: `package.json` runs `scripts/test.py`, and I did not check how it takes a file): exit 0, 18 pass, 0 fail.
- `git grep -n -E "lpc-bears|cc-by-4-credit|bears, deer" -- foundations`: prints only the two lines of withdrawn identifiers.
- `git diff --stat`: the five files of *Change* only.
- Not run: the product's gate (the handoff forbids it). No new test was written (prose of the foundation).

## Own-work check

Requirement most likely missed: "D-271 no longer names the pack among the pictures in use, nor the craftsman of a pack anywhere". Check: search of the D-271 entry for `craftsman|bear|outfit|LPC|CC BY 4`. It shows only "the craftsman" in the list of own drawings, "CC BY 4.0" in the *Rejected* on the wolf's licence, and the *Rejected* on the bear's pictures (concern 3).

## Walk

No behaviour a user sees changes: only foundation prose and comment lines of a test.

## Choices (way rejected; cost if wrong)

- D-539: the craftsman and the mage each have a sentence on their script (rejected: one sentence for both, which would break the two quoted lines of the mage's test). Cost: a small rewrite at review.
- D-539 *Rejected* gains the way of Q4 ("they stay in the repository — a script to keep up for a drawing nobody sees") and loses the way on the body strips, whose part is gone; its last words now read "for the parts of the mage and of the craftsman and their scripts: unknown". D-539 *Based on* is `none`.
- D-415: the new sentence stands in the paragraph on pictures of a pack (rejected: a paragraph of its own). *Verification* gains one violating example, and *Rejected* "for the change of a chosen drawing: unknown", since the row's source keeps only a way of the process. *Rationale* says which words the human confirmed and which are the adviser's, and gives no further reason, as the source gives none.
- D-640: nothing added to *Rejected* (the way of Q14 is a way of recording, not of the product). The heading now reads "How are the game's own characters and animals drawn?". "both of parts" in *Rejected* stays as written.
- D-271 *Rationale*: "The pack's terms" became "The terms of Pixel Crawler", because the sentences that gave "the pack" its referent are gone.
- D-271: paragraphs I touched are wrapped again from the first changed line; D-539, D-415 and D-640 keep one line per paragraph, so their diffs are long lines.

## Other places that state what changed

Searched over the tracked files outside `.the-way` and `assets/`, whitespace-tolerant: `bears,\s+deer`, `lpc-bears`, `cc-by-4`, `D-539`, `D-640`, `mage and wolf drawn`, `until the human chooses`, `pixel-crawler-terms`; and `outfit`, `craftsman-sprites` in `README.md`, `AGENTS.md`, `guidelines`, `.claude`, `src`, `scripts`. All outside my *Change*, only named, for slices 2 to 4:

- `README.md:32` (packs of `assets/sprites/`)
- `src/browser/view/credits.ts:68-71` (the bears pack's credit)
- `tests/view/icons.test.mjs:338-346, 709-750, 848` (credit line, assignment table, `lpc-bears-deer-lions-licence` named in a comment)
- `src/browser/sim/data/scene.ts:74` (the craftsman's outfit, D-539)
- `scripts/craftsman-sprites.mjs` (the join of body and outfit, D-539 in its header), `scripts/craftsman-variants.mjs:10`
- `guidelines/coding-node-script.md:22`, `guidelines/testing.md:555` (the script and test of the old craftsman)
- `foundations/part_map.md` `build-tools` (row 8 of *Foundation entries*, which slice 2 writes)

`.claude/skills/loop2-scene-art/SKILL.md:78` and its copy state the general rule of packs and stay true.

## Reaches beyond the dispatch

- `tests/mage-sprites.test.mjs` `decision:` lines (search): to keep D-539's quoted sentence.
- `smoke-fire-particle-licence` in `foundations/environment_facts.md`: to confirm it is CC BY 3.0, so nothing else rests on `cc-by-4-credit`.
- `foundations/decisions.md` around line 5204 (search hit on the craftsman's picture): no change needed.
- `a note in the author's private notes` and `git.md`, served by the user's hook.

## Working copies

One: `.runs/executor-2.1/` (the edit script) under the worktree; removed.

## Unread material

- `guidelines/testing.md`: only its first 60 lines; no test was written or changed beyond three comment lines.
- `foundations/part_map.md`: `browser-view`, `build-tools` and *External context* to the end were read; no other part was.
- Element skills: the decisions' `SKILL.md` came truncated (its opening seen as a preview, the rest read from section 3 on). The environment-facts, invariants and part-map files the slice names were read whole after the commit; nothing in them called for a change. Files beside them that the slice does not name (`read.md`, `draft.md`, `projected*.md`) were not read.

## Searches not found or unclear

none
