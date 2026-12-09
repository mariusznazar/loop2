PASS 7dade0a9994432c94ef3229f9844cafb64df4230

# Review of the fix — Minor findings 1–7 of the review of the whole change

Range `f34b0d7a24d930e2a95f276449a7ea535359ee7a..7dade0a9994432c94ef3229f9844cafb64df4230`
(`bd62ba37`, `5ec5741f`, `7dade0a9`); `git rev-parse HEAD` in the reviewed worktree is
`7dade0a9994432c94ef3229f9844cafb64df4230`, `git status --short` empty. Method:
`.the-way/task-cycle/review/SKILL.md` and `fix.md`. Bound: `reports/fix-findings.md` (Minor findings
alone, so only a new Critical or Important finding fails this review, WAY-162). Read: the findings
file, `reports/author-fix-report.md`, the diff of the range, the corrected table and paragraph of
`reports/author-report.md`.

New findings in the fix: none Critical, none Important, none Minor.

## The findings

1. **Fixed.** `tests/sim/discovery.test.mjs:701-741` lays an item `splint` whose recipe uses a mushroom
   and a stick, and asserts that a gathered mushroom brings „craft” through `discover`; it takes the row
   off in `finally` and checks first that no such item exists. Under `.every` the mushroom is used by no
   recipe whose every ingredient it is, so the case fails; StrykerJS on
   `src/browser/sim/understanding.ts:418-422` now kills all 9 mutants, the `some` → `every` one among
   them (command below). The case quotes D-121's sentence word for word.
2. **Fixed.** `src/browser/view/character-status.ts:28-32`: `statusLine` returns „W obozie” through
   `inCamp`, so the condition stands once. The `if (run === null) return null;` after it cannot be
   reached (with no loop and no run `inCamp` holds) and is there for the type, as its comment says;
   behaviour is unchanged in every state (frame test of `tests/view/character-screen.test.mjs` and
   `tests/view/headquarters-screen.test.mjs` pass).
3. **Fixed.** `tests/view/character-screen.test.mjs:453-454` now describes the link test (D-447, D-280),
   and the comment of „← Siedziba” stands above its own test again (`:476-477`).
4. **Fixed.** D-447 *Rejected* now refuses „a button that picks a map in the frame, as against the link
   to the catalogue of maps that the frame holds”, and D-280 *Rationale* reads „no button leading to the
   maps stands at a character on Siedziba, …, and the link „Wybierz mapę →” of the frame there leads to
   the catalogue and picks no map”. Neither can now be read as refusing the link; the binding sentences
   of both are untouched, and the two clauses say what those sentences give (D-330 keeps Siedziba
   without such a button).
5. **Fixed.** `guidelines/styleguide-browser-view.md:1626` reads „tekst w `text`.”; the reason stays in
   D-40's *Rationale*. The rule keeps the meaning of D-40's binding sentence (`hint` background, text in
   `text`, frame in `window-frame`).
6. **Fixed.** D-40's complies example reads „a hint of the tutorial lying over the screen on `hint` with
   its frame in `window-frame`”, true for any value within the bound; D-40 keeps its binding sentence
   and stays within 600 words (`foundation_check.py` 0 errors). D-40's *Rationale* still names „a deep
   fuchsia” as the reason of the choice; that is a reason, not an example the value must keep, and
   outside this finding — no finding.
7. **Fixed** (in `reports/author-report.md`, not committed). The *Before* column now says, for fibre,
   stone and the wolf's loot, „at the later of the first moss and the first …”, and for the herb that
   the tending tree came at the first moss with „Ucisk”, the herb alone bringing the poultice. Checked
   against `src/browser/sim/data/skills.ts` (the poultice and the bandage both grow `tending`, so that
   tree came with the moss in either order; rope, club, fang knife and the garments grow `toolmaking`)
   and against `author-probe_effect.out` (base Las: „7x [Napraw, rope]”, „56x [Ucisk, Wytwórz, Napraw,
   bandage]”). The added sentence of the paragraph for the request, „Dotąd drzewa wytwarzania
   przychodziły z późniejszym z dwóch odkryć: pierwszego mchu i pierwszej sztuki własnego przedmiotu
   (opatrywanie — zawsze z pierwszym mchem).”, agrees with both; the figures are unchanged and right.

## Declined to judge

none

## Checks

| Check | Command | Result |
|---|---|---|
| Build | `npm run build` | exit 0 |
| Types | `npm run typecheck` | exit 0 |
| Changed test files | `node --test tests/sim/discovery.test.mjs tests/view/character-screen.test.mjs tests/view/headquarters-screen.test.mjs` | exit 0, 124 pass, 0 fail |
| ESLint | `npx eslint src/browser/view/character-status.ts tests/sim/discovery.test.mjs tests/view/character-screen.test.mjs` | exit 0 |
| Prettier | `npx prettier --check` on the same three files | exit 0 |
| Mutation check | `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/understanding.ts:418-422"` | exit 0, 9 killed, 0 survived, 1 min 44 s |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |

Not run: the full `npm test` (the handoff leaves it to CI on the request) and every test file the fix
does not touch. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-fix/` (the
output of StrykerJS and an extract of the author's paragraph), removed before returning; nothing kept
in `reports/`, since no finding rests on it. `dist/` and `.runs/stryker/` are written by the product's
own build and tool.

## Unread material

none

## Searches not found or unclear

none
