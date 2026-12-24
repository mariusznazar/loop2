# Report — the plan's *Foundation entries*, rows 1 to 3

- **Status:** done with concerns
- **Commits:** a1dcdc21 (D-980), e7cceff4 (esbuild-metafile-inputs and D-981), on base f25affc4
- **Files changed:** `foundations/decisions.md` +34 −0; `foundations/environment_facts.md` +6 −0

## Entries

### D-980 — Which map runs does the balance instrument's mode `progression` count?

- Place: `foundations/decisions.md:15265-15283`, end of the section "Balance measurement". Foundation entries, row 1.
- Mark: `the cycle's` (it carries row 1 whole and adds to it, below).
- English: the quick measurement, the default, stops a program only when it can no longer match the best and shows the best program of each map alone, so its answers are those of the full one, which counts everything and touches no saved result.
- Polski: szybki pomiar, domyślny, przestaje liczyć program dopiero, gdy nie może on już dorównać najlepszemu, i pokazuje tylko najlepszy program każdej mapy, więc jego odpowiedzi są takie jak w pełnym, który liczy wszystko i nie dotyka zapisów.
- Added beyond row 1:
  1. The quick measurement is the default ("unless its command asks for a full one") — from *To do* 1 and 4 of the task. The plan's Slice 5 names D-980 as the changed requirement behind the tests that now ask for `--full`, which needs this sentence.
  2. "The comparison of a map with the map that opens it (D-448) needs a best share and not the program that has it, so in both measurements it may stop a program once that program can no longer solve a larger share than the best." See *Problems*.
  3. In the comparison of a wall the program with the thing plays too, and "the best of the programs it is chosen among" covers the two contests of spec section 9.
- Pair of examples, kept only until tests of Slices 4 and 5 hold the sentences:
  - complies: a quick measurement in which a program that can still draw with the best plays on, and one that would stay below the best with every seed left solved stops and has no row in the first table; the command asked for the full measurement printing a row for every program on every map, with every seed counted
  - violates: a quick measurement that tries every program on the first 50 seeds and plays only the few best of them on; a row of the first table with the part of the seeds a stopped program was counted on; a full measurement that takes a result from the directory of saved results or writes one into it

### esbuild-metafile-inputs

- Place: `foundations/environment_facts.md:1440-1445`, last entry. Foundation entries, row 3.
- Mark: `the cycle's` (no row of *Settlements to record* carries it; the spec names it).
- English: esbuild's metafile lists under `inputs` every file a bundle reaches by the imports esbuild resolves to a file, except sources esbuild makes itself.
- Polski: metafile esbuilda wymienia w `inputs` każdy plik, do którego paczka dochodzi przez importy rozwiązane do pliku, poza źródłami, które esbuild tworzy sam.
- Source: the code of tag v0.28.2 at its commit; that is the version `package.json` pins.

### D-981 — When may the balance instrument take a saved result in place of counting?

- Place: `foundations/decisions.md:15284-15298`, after D-980. Foundation entries, row 2.
- Mark: `row 2`.
- English: a saved result is taken only where the fingerprint of everything it was counted from is the same; what the fingerprint does not cover is counted anew.
- Polski: zapisany wynik wolno wziąć tylko przy zgodnym odcisku wszystkiego, z czego powstał; czego odcisk nie obejmuje, liczy się od nowa.
- Pair of examples, kept only until tests of Slices 2 to 5 hold the sentences:
  - complies: after a change of one number of a map, the results counted on that map, and those of the later maps whose starting character changed with it, counted anew, while the results that used neither are taken; every result counted anew after a change of a file of the game's code that a map run loads; a result counted anew where a value it starts from cannot be put into the fingerprint
  - violates: a saved result taken because its author marked the change as one that leaves the game as it was, because of its date or because of its commit; a result whose fingerprint could not be made in whole taken with a warning

*Rejected* of both decisions holds the ways the task keeps under questions 1, 2, 3 and 6; for additions 1 and 2 of D-980 it reads `unknown`.

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` after D-980: exit 0, 0 errors; after all three entries: exit 0, 0 errors.
- Each passage quoted in the fact searched for word for word, whitespace collapsed, in the file fetched from the cited address: all 12 found.
- `git diff --check f25affc4 HEAD`: nothing.
- Not run: the full suite (CI is the gate); the foundation check without the switch (the handoff asks for it with the switch).

**Own-work check.** The requirement most likely missed was that the fact is true of the esbuild used here, not only read from its code. Bundling three small files that import one another, with a fourth not imported and an import of `node:fs`, with esbuild 0.28.2 and `metafile: true`, listed the three files, one of them imported but unused, not the fourth, and gave `node:fs` only as an import marked `external: true`. Slice 2 can use that: an external import does not stand among the inputs, so it has to be looked for in `imports`.

**Walk:** none; two foundation files alter no behaviour of the running product.

## Problems

- **Row 1 against the code:** the row says the full measurement counts everything. Today's comparison with the map that opens a map already stops programs, by a stricter rule that also drops one that could only draw (`balance/best-share.mjs`, `reachOf(contender, total) > most`), and the spec keeps this in both kinds ("counts as today", section 9). Written as the row reads, D-980 would be broken by code the task leaves as it is. I did not return it as a question, since the task's *Context* describes this stopping and *To do* 4 speaks of tables "jak dziś"; the third paragraph of D-980 states it, and the mark `the cycle's` puts it before the human at the merge.
- D-981 speaks of the fingerprint as covering the seeds too, as row 2 does; the spec instead keeps each result under its own seed (section 3). The effect is the same; a reviewer who reads it by the letter may ask.
- Spec section 6 names four things no check at run time sees. D-981 keeps the row's sentence "what the fingerprint does not cover is counted anew", and its *Rationale* says a saved result is only as sound as the fingerprint, with the full measurement behind it.

## Choices

- Two new entries, not sentences of D-438 or D-429: neither answers these questions. Cost if wrong: a move of text.
- D-980 leaves out the flags' names and the refusal of both together, which the code and its tests hold. Cost if wrong: one sentence.
- The fact names version 0.28.2, as `three-js-webgl-requirement` does. Cost if wrong: a word to drop at an upgrade.

## Other places that state what changed

Searched, over the files git lists without `.the-way`: `every program on every`, `first table`, `full measurement`; and in `foundations/`: `saved result`, `fingerprint`, `two tables`, `every program`. Changed none; named:

- `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md`, lines 281, 310, 315, 391, 464, `AGENTS.md:19`, `guidelines/coding-simulation-module.md:17` — outside my *Change*; Slice 6.
- `balance/progression.mjs`, the comment at the head of the file (lines 34-35) and that of `measureProgression` (712) — outside my *Change*; Slices 1 and 4.
- `foundations/decisions.md`, *Rationale* of D-483 ("a full measurement of `progression` on one core") and D-488 ("shows only in a full measurement, not in the gate") — reasons of the time, left as they are. The binding sentences of D-429, D-438, D-448, D-468, D-483, D-488 and D-794 need no change.

No code was taken over.

## Reaches beyond the handoff

- D-425 and D-465 in the index of decisions, for what the spec's *Constraints* cite.
- `balance/best-share.mjs`, whole, to see by which rule the comparison with the opener stops a program.
- The code of esbuild at the commit of v0.28.2 (`internal/bundler/bundler.go`, `lib/shared/types.ts`) and the documentation page of the metafile, for the source of the fact.
- `foundations/glossary.md`, headings and a few entries: no term needed; D-981 explains "fingerprint" where it stands.
- WAY-03 and the first facts of the-way's own foundation, as the elements' examples.

## Working copies

`.runs/foundation/` of the worktree held the index of decisions, the fetched code of esbuild, the drafts and the small esbuild probe; it was removed whole.

## Unread material

- `.the-way/project-level/technology/reserved_choices.md` was not opened: no reserved choice came up.
- `guidelines/coding.md`: read but for part of the table of kinds of code and about one screen after "Checking a document from outside", which the output cut; these entries change no code.

## Searches not found or unclear

none
