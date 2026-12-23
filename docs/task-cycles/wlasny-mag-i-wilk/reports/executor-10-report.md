# Report — executor of slice 2 of plan-2.md

**Status:** done

Base 2b5ba7a0 (the other agent's style-guide commit), head e1ea397b. Not pushed.

## Commits and files

`e1ea397b docs: :card_file_box: record that the game's own drawings are the source of its pictures` — 8 files, +89 -75:
`foundations/decisions.md` (136 lines changed), `foundations/environment_facts.md` (7), `foundations/invariants.md` (4), `foundations/part_map.md` (3), `tests/craftsman-sprites.test.mjs` (2), `tests/view/camp-picture.test.mjs` (2), `tests/view/character-screen.test.mjs` (2), `tests/view/icons.test.mjs` (8). In the four test files only `decision:` lines changed.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: first run exit 1 (`tests/craftsman-sprites.test.mjs:106: the quotation stands in no binding sentence of D-271`; the new sentence goes on after the quoted words, so I removed the quotation's final period). Then exit 0, 0 errors; run again after the last wording edit, exit 0.
- `git ls-files -z -- 'foundations/*' | xargs -0 rg -Un 'LPC\s+Wolf|lpc-wolf|\[LPC\]\s+Wolf'`: prints only `foundations/environment_facts.md`, the row of the withdrawn identifier.
- `npm test -- tests/view/camp-picture.test.mjs`: exit 0, 7 of 7.
- `node --test --test-concurrency=2 tests/view/icons.test.mjs tests/view/character-screen.test.mjs tests/craftsman-sprites.test.mjs` (after that build): exit 0, 116 of 116.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0.
- `npx prettier --check` on the four test files: passed.
- Not run: the full `npm test` and any browser (handoff). No check ran over 15 minutes.

## Own-work check

Requirement most likely missed: *Verification* and *Rationale* of D-271 lose what stopped being true. Check: searched the D-271 entry for „LPC Wolf”, „four named”, „bending mage”, „mage of Pixel Crawler”, „keeps its own sprites”, „pack's mage”, „fire and mage” — no hit (grep exit 1). *Rejected* of D-271 still holds ways about the wolf's pack and licence; kept as records, by the change method.

## Walk

No behaviour a user sees changes: foundation text and test comments only.

## Entries

| Entry | Mark | Plan | Meaning (EN) | Znaczenie (PL) |
|---|---|---|---|---|
| D-640 (new, end of section Scene) | the cycle's (row 1 plus the sentence on the worn item from the spec and plan) | Foundation entries, row 1 | The own mage is of parts that movement shifts, clothed once in a few arrangements; a worn item replaces the starting clothes of its gear place only; the own wolf has ready frames and a missing pose is drawn in. | Własny mag jest z części, które ruch przesuwa, ubranie rysuje się raz w kilku ułożeniach; założona rzecz zastępuje strój początkowy tylko swojego miejsca; własny wilk ma gotowe klatki, a brakującą pozę się dorysowuje. |
| D-271 (changed) | the cycle's (projected paragraphs cut down; row 3) | Foundation entries, row 3 | The game's own drawings are the source of its pictures; pack pictures stay until the human chooses; the craftsman's outfit is the one exception. | Źródłem obrazków są własne rysunki gry; obrazki z paczek zostają do wyboru Mariusza; strój rzemieślnika jest jedynym wyjątkiem. |
| D-415 (changed) | row 4 (with the pair and rationale sentences below) | Foundation entries, row 4 | A movement drawn for an already chosen figure enters without asking; the request shows it in motion and the human may have it changed. | Ruch dorysowany wybranej postaci wchodzi bez pytania; prośba pokazuje go w ruchu, a Mariusz może kazać go zmienić. |
| D-539 (changed) | the cycle's | Foundation entries, row 5 | The mage's parts and kaftan lie in `mage/`, and a second script joins the parts into finished files. | Części maga i kaftan leżą w `mage/`, a drugi skrypt skleja części w gotowe pliki. |
| lpc-wolf-licence (withdrawn); partner row removed from the part map | the cycle's | Foundation entries, row 6 | The game no longer relies on the LPC Wolf pack. | Gra nie opiera się już na paczce LPC Wolf. |
| sprite-credits (changed) | the cycle's | Foundation entries, row 7 | It no longer rests on the wolf's fact, and names a pack only for files that have one. | Nie opiera się już na fakcie o wilku i mówi o paczce tylko tam, gdzie plik ją ma. |
| Part map `build-tools`; D-315 *Rationale* | the cycle's | Foundation entries, row 8 | The mage's parts are joined into the game's sprite files; the mage's robe in the rationale is red. | Części maga skleja się w pliki gry; szata maga w uzasadnieniu jest czerwona. |
| D-550 *Verification* (not a plan row) | the cycle's | — | A test now holds that Postać draws the figure from the same sheet as the band. | Test trzyma teraz, że ekran Postać rysuje postać z tego samego arkusza co pasek. |

No approval of these words is recorded as the human's.

## Pairs of examples added, word for word

D-640:
- complies: a new movement of the mage made by shifting its parts; a kaftan drawn in a few arrangements and laid on the parts; a worn cap drawn in place of the mage's starting hat while its starting robe stays; a pose of the wolf that its frames lack drawn into them
- violates: a frame of the mage drawn whole by hand; a garment drawn anew for every frame of the mage; a worn cap that hides the starting robe; a movement of the wolf composed of shifted parts

D-415, added to the existing pair:
- complies: a pose of dodging drawn for the wolf the human chose, merged with no further question, its request showing it in motion
- violates: a change that holds its merge until the human approves a movement drawn for the mage they chose; a request that brings a new movement of the chosen wolf and does not show it in motion

D-539, added to the existing pair:
- complies: the parts of the mage and its kaftan in `assets/sprite-sources/mage/`, its finished files in `assets/sprites/` joined from them by the second script
- violates: a part of the mage in `assets/sprites/`; a finished file of the mage drawn by hand and not joined from its parts

The pairs of D-640 and D-539 on joining and on the worn item are to be trimmed once Slice 3's tests hold those sentences (return step).

## Choices (way rejected; cost if wrong)

- Quote on the figure of Postać moved to D-550 „Siedziba, the screen Postać and the scene show a figure from the same picture files.”, since D-271 no longer says it; D-550's *Verification* gained the `tests:` part. Rejected: quoting a D-271 sentence about the craftsman or regions, which the test does not hold. Cost: one line and one field.
- D-271's first paragraph drops „what they wear”, „the things”, „the landscapes” and the clause on a missing movement. I read „no own drawings of things” as the word „the things” in the list. Cost if wrong: one word to restore.
- D-640 stands at the end of section Scene, not in „Look of the browser view” beside D-271. Cost: a move.
- D-271 *Rationale* rewritten where it spoke of the pack's mage and wolf; the reason for own drawings is taken from the task's *Need* (a worn thing not visible on a pack figure; several authors give a mixed look). „The free pack” became „The free pack of Pixel Crawler” after its antecedent went. The comparison of the base character with the pack mage („slimmer than the mage…”) is removed. The risk that the base character stands otherwise than the mage is kept.
- D-415 *Rejected* takes Q11's not-chosen way with „no cost to the product known”, its kept cost being a step of the process.
- D-640, D-539, D-271 *Rejected*: the added sentences with no row source say `unknown`; the spec's rejected ways are not copied.

## Reach beyond the dispatch

- `plan-2.md` lines 17-28, the *Foundation entries* table: the handoff carried rows 1 and 3 only, while the slice names rows 1 and 3 to 8.
- `task.md` lines 1-160 and 225-298: Q1's not-chosen ways (D-640 *Rejected*), the *Need* (D-271 *Rationale*).
- `.the-way/elements/decisions/template.md`, `decide_entry.md`, `elements/common/way_of_working.md`, `task-cycle/skill/foundation_step.md`, `task-cycle/change/slice.md`: method of writing entries.
- D-555 tail and section heads of `decisions.md`: where the new entry goes.

## Other places that state what changed

Searched tracked files for `LPC\s+Wolf|lpc-wolf|\[LPC\]\s+Wolf`, `violet\s+robe|mage\s+of\s+Pixel\s+Crawler|pack.s\s+(mage|wolf)|finished\s+frames|four\s+packs|packs\s+of\s+pictures|four\s+named|mage.s\s+death\s+sheet`, and the `decision:` lines of D-271, D-415, D-539. Changed: the places in the files of my *Change*. Only named, all outside my *Change*, left to later slices:

- `README.md:32` — four packs, the pack's mage and wolf, the bending mage made from the pack's mage.
- `src/browser/view/credits.ts:68-72` — the LPC Wolf credit line.
- `src/browser/sim/data/scene.ts:70` and `:107` — the mage of Pixel Crawler; the wolf as LPC Wolf's views (D-271).
- `guidelines/testing.md:435` — the mage test compares the variants of the mage.
- `.claude/skills/loop2-scene-art/SKILL.md:80` and its `.agents` copy named `lpc-wolf-licence` on my first search; the other agent's commit 2b5ba7a0 is theirs to hold, and a later `rg` of the `.claude` copy showed no such line.
- `tests/view/icons.test.mjs` (in my *Change*, but only quoted lines may change): the wolf's credit line near lines 338-347, `PACK_OF_SPRITE` and `[LPC] Wolf Animation` near 718-767, the test names „four packs”/„of the wolf” and the comment „three credited packs” near 846 — Slice 4.

For two commits the foundation runs ahead of the files, as the slice's *Goal* says.

## Working copies

`.runs/executor-10/` (edit script, check outputs, extract of D-271) — removed.

## Unread material

Read in part: `tests/view/icons.test.mjs:676-684` and `805-850`, `tests/view/character-screen.test.mjs:1108-1118` and `tests/craftsman-sprites.test.mjs:103-136` — the `decision:` lines and the lines around them in search output and in the diff, not the ranges whole. Everything else the *Read* names was read.

## Searches not found or unclear

- The handoff's table of *Foundation entries* lacked rows 4 to 8, which the slice's *Goal* names.
