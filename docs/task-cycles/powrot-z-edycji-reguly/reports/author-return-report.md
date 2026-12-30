# Author's report of the return step — powrot-z-edycji-reguly

**Status:** done

**Commit:** `b17b63f2a`, on `db41ba21d`, not pushed.

| File | + | - |
|---|---|---|
| foundations/decisions.md | 2 | 2 |
| guidelines/styleguide-browser-view.md | 1 | 1 |
| tests/view/rule-return.test.mjs | 23 | 4 |

No product code changed. No new decision number was used.

## What no longer matched, corrected

**D-1221** said "As an editing closes, …". The code marks nothing where the question „Zapisać, odrzucić, wrócić?” or another program shown closes the editing, which the task puts out of scope, nor where it closes on a hidden screen, the choice of the fix. It now says "As the player closes an editing, …", the words of D-1220, and "Where the player deleted the rule or the rule group in its editing, a line …". The meaning of row 2 stays: it speaks of what the player created, changed or deleted in the editing. The bullet of the styleguide and the quotations in the tests follow.

One thing stays a matter of reading: D-1220 and D-1221 do not say in so many words that a press that shows another program is no closing of the editing by the player. The task says so; I added no sentence for it, since no row carries one.

## Entries

- **D-1220**, `row 1`, not changed in this step. English: once the player closes an editing, the list of rules stands where the player last saw it, and what would not be seen whole there goes to the middle of the window. Polski: gdy gracz zamknie edycję, lista reguł stoi tam, gdzie ostatnio ją widział, a czego nie byłoby tam widać w całości, staje na środku okna.
- **D-1221**, `row 2`, reworded. English: as the player closes an editing, an amber frame for about a second shows what was created or changed in it, an amber line shows where something was deleted, and an editing with no change shows nothing. Polski: gdy gracz zamknie edycję, bursztynowa ramka przez około sekundę pokazuje to, co w niej utworzył lub zmienił, bursztynowa linia miejsce po usuniętym, a edycja bez zmiany nie pokazuje nic.
- **D-350** and **D-499**, as *Decisions in play* commands, not changed in this step.

**Where each settlement went:** row 1 to D-1220, row 2 to D-1221.

**The fix's choice, no frame and no line after an editing that closes on a hidden screen:** no entry. The player sees nothing of it, no decision or row sets it, and it stands in the code with a comment and now with a test. The same holds for the mark of a rule in a folded function at the row of its use. Both stay rows of the questions table.

## Parts and their checks

Tests are in `tests/view/rule-return.test.mjs` unless another file is named.

| Part | Held by |
|---|---|
| D-1220: the list stands where it stood as the editing opened | "however the editing closes, …" |
| D-1220: after „Kopiuj regułę” the place of the first editing | "after „Kopiuj regułę” the list stands as before the first editing, …" |
| D-1220: what is not whole under the bars goes to the middle, the place of a deletion too | "a row that does not stand whole …" |
| D-1220: every way of closing, both screens | "every other way of closing …", on both screens |
| D-1220: the rules of a function | "a rule of an unfolded function …", "a function opened on its own …" |
| D-1220: both layouts | the bar of tabs in "a row that does not stand whole …"; for the phone in a browser, "a group copied in a map run …" of `tests/browser/screen-acts.test.mjs` |
| D-1221: frame in `accent`, inside the edge, two pixels, moving nothing | "the frame and the line stand in accent, …" |
| D-1221: it fades | the same test, which until now held only the name of the animation; the fading itself is added |
| D-1221: about a second, the frame | "a mark goes after a second …" |
| D-1221: about a second, the line | the same test, added now |
| D-1221: the background and the bar of the state in sight | unchecked, named in *Verification*; seen in the walk |
| D-1221: in the row, in the header, in the header of a folded group | "the header of a group has the frame …" |
| D-1221: a rule added, a copy, a group made a function, the original only if changed | "a rule just added …", "after „Kopiuj regułę” …", "the header of a group …" |
| D-1221: every rule after „Rozwiń na reguły” | "after „Rozwiń na reguły” …" |
| D-1221: the line's place, the ends of the list, the empty and the folded group, no frame beside it | "a deletion leaves one line …"; for a folded group "what stands in a folded function …" |
| D-1221: the line's colour, thickness, thicker than the line between rows | "the frame and the line stand in accent, …" |
| D-1221: no change, or a change undone, marks nothing | "an editing with no change, …" |
| D-1221: reduced motion, as long and with no fading | "the frame and the line stand in accent, …"; the time does not depend on the setting |
| D-350, second sentence: the groups folded as they were | two tests in `tests/view/program-panel.test.mjs`, one in `tests/view/rule-editing-place.test.mjs` |
| D-499, the use added | "the frame and the line stand in accent, …" |

## Searched, and found to match

- Entries read against the code: the neighbours the task names (D-288, D-295, D-296, D-303, D-306, D-811, D-987, D-1142, D-1143), D-336, the glossary's "editing of a rule", and the part map's `browser-view`, whose patterns take in the three new files and whose dependencies stay.
- Words searched in the foundation, the guidelines, the source, the tests and the skills: "in sight", "into sight", "scrolled so", "editing closes", "comes back", `scrollIntoView`, `open-rule`, `useOpenRule`, `stuckBarBottom`, "As an editing closes", "Where a rule or a rule group was deleted".
- No environment fact: the change rests on no source outside the product. No glossary term: "frame", "line" and "mark" are used in their plain meaning.

## Checks

| Command | Exit | Result |
|---|---|---|
| `node --test --test-concurrency=2 tests/view/rule-return.test.mjs`, first run | 1 | 25 pass, 1 fail: my new assertion expected `to`, and jsdom writes `100%` |
| the same, final | 0 | 26 pass |
| the fading broken in the stylesheet, only its test | not kept | fails, `90%` in place of `0%` |
| the end of the marks broken in the built code, only its test | not kept | fails, at the frame, so the new assertion on the line was not reached |
| ESLint on the test, Prettier on the test and the styleguide | 0 | clean |
| `foundation_check.py` | 0 | 0 errors |
| `check_instructions.py` | not kept | 0 error, 0 warn |
| `tests/quality/test_styleguide_length.py` | not kept | OK |

Not run: the full gate and the rest of `tests/quality`. The timeout of `test_node_test_selection` in my first report still waits for CI.

## Other

- **Other places that state what changed:** the styleguide's bullet and the quotations in `rule-return.test.mjs`, changed; none left.
- **Reaches beyond the dispatch:** `.the-way/elements/decisions/template.md` and its `SKILL.md`, in the parts on where an entry goes and on *Verification*.
- **Unread material:** none of the two files named.
- **Searches not found or unclear:** none.
- **Defects left uncorrected:** none.
- **Working copies:** `.runs/author/` (logs and copies of two files), removed.
