# Report of the return step

**Status:** done

**Commits**, over `0a71ef73`:

- `c76f3254` docs: :memo: record which resources an edit of the copy may name and call a copied rule a duplicate
- `ed7ad687` test: :white_check_mark: hold the parts of the new decisions no test held

## What was compared and what changed

Compared with the code: every entry the change writes or alters, those the task names, those my search found, and the part map of `browser-view` and `simulation`. The search went over the names and words the change adds: the copying, the suggestion, the groups of actions, „Grupa 1”, „Program” as a group, and the check of a program by the resources of the map.

- **D-990 (new), mark `the cycle's`.** Source: the added point of `fix-handoff.md`, asked by the day advisor in the human's name and not confirmed by the human; the entry says so. It stands at the end of the section "Programs: ownership, names and the copy".
  - English: while the game holds a map run, an edit of the copy keeps a resource the map lacks only in a kind of condition or action that named it already, so such a rule survives edits and can be copied.
  - Polish: dopóki trwa przejście, zmiana kopii zachowuje zasób, którego mapa nie ma, tylko w takim rodzaju warunku albo czynności, w jakim już stał, więc taka reguła przetrwa zmiany i da się ją skopiować.
- **D-987, a word corrected.** The glossary gives "copy" to the program a map run carries out, and „the counts „Wykonano” of the copy” read with that meaning. The entry says "duplicate" now for a copied rule or group; the meaning is unchanged.
- **D-988, one part added:** the deletion of a condition leaves also the thing an action clicked then starts from. That was a choice of `author-report.md`. *Rejected* says that what was weighed for it is unknown.
- **Comments** in `src/browser/sim/program-check.ts` and `src/browser/sim/game.ts` name D-990. No behaviour of the code changed.
- **Part map:** the new files fall under the globs of `browser-view` and `simulation`, and the two sentences of the parts still hold. No change.
- **Glossary:** no new entry. "Duplicate" and "suggest" are used as a reader takes them.
- **Environment facts and invariants:** none; the change rests on no new source outside the product, and tests hold the sentences.

## Marks corrected

`author-report.md` marked some entries wrongly. These marks hold:

| Entry | Mark | Why |
|---|---|---|
| D-288 | row 1 | |
| D-987 | the cycle's | carries row 2; the counts from zero, a later change of one side and the group with no name are not in the row |
| D-988 | the cycle's | carries row 3; the group that opens in place of an action that may not be picked, what a deletion leaves, and the pick that does not unfold by itself are not in the row |
| D-989 | row 4 | |
| `src/browser/sim/data/conditions.ts` | row 5 | |
| D-306 | row 6 | |
| D-290 | the cycle's | carries row 7; the exception for the group a condition opens is not in the row |
| D-91 | row 8 | |
| D-547 | the cycle's | carries row 9; the disabled button and its sentence are not in the row |
| D-167, D-123, D-124, D-296 | the cycle's | no row carries them; the task names them as decisions in play. No projected entry exists |
| D-169 | none | *Rationale* only, no binding sentence changed |
| D-990 | the cycle's | |

No pair of examples was added in the change as it stands. D-123's existing pair now names „Grupa 1” and „Grupa 2”:

> complies: a first chill in a copy whose rule groups the player has all deleted, while its program on the list keeps its rule group „Grupa 1”, adding to the copy the rule group „Grupa 2” with the condition „Zawsze” and the rule, and the rule at the end of the program's first rule group
>
> violates: a rule group added to the copy only where its program holds no rule group either

## Where each settlement went

| Settlement | Place |
|---|---|
| rows 1 to 9 | D-288, D-987, D-988, D-989, `src/browser/sim/data/conditions.ts`, D-306, D-290, D-91, D-547 |
| which absent resource an edit of the copy keeps | D-990 |
| the thing of a deleted condition stays | D-988 |
| a click on the action already held starts from the condition's thing | D-306 (row 6) |
| a group with no name copies with none | D-987 |
| the sentence of the disabled button stands above the buttons | `guidelines/styleguide-browser-view.md`, since it is a rule of the look alone |
| „Opatrz” after „Ucisk” in the data, so in the credits too | data, `src/browser/sim/data/actions.ts`; D-290 gives the order of the pick |
| flint and whetstone „co najmniej” open „Wytwarzanie”; „Tu leży co najmniej” of a thing not gathered from a tile suggests nothing | data, `src/browser/sim/data/conditions.ts` |
| `justAdded` is held by the open editing and not saved | no entry: D-988 says "while its editing stays open" |
| a returned-to row, header or copied group stands under the tabs of the phone layout | no entry: D-350 and D-987 say "in sight" |

**Parts and their checks:**

Test files are in `tests/view/` where no directory stands.

| Part | Held by |
|---|---|
| D-288: „Kopiuj regułę” at the bottom of a rule's editing | `program-copy.test.mjs`, both screens |
| D-987: a rule's duplicate right under it, its editing open | `program-copy.test.mjs` |
| D-987: a group's duplicate right under it, rules in order | `program-copy.test.mjs` |
| D-987: the list back, the duplicate unfolded and in sight | `program-copy.test.mjs`; in the drawn phone layout `tests/browser/screen-acts.test.mjs` |
| D-987: a later change of one leaves the other | `program-copy.test.mjs` |
| D-987: counts from zero, the original's stay | `program-copy.test.mjs`, a rule and, added in this step, a group |
| D-987: the name with „(n)”, letter case ignored, no name gives none | `program-copy.test.mjs` |
| D-988: only a rule just added; kind, direction or thing; one edit | `action-suggestion.test.mjs`, both screens |
| D-988: what each condition and direction give | `tests/sim/data.test.mjs` pins the data; `action-suggestion.test.mjs` reads it |
| D-988: the condition changed last decides | `action-suggestion.test.mjs` |
| D-988: an action that may not be picked opens its group | `action-suggestion.test.mjs` |
| D-988: nothing suggested, or a deletion, leaves the action and the group | `action-suggestion.test.mjs` |
| D-988: a deletion leaves the thing | `action-suggestion.test.mjs`, added in this step |
| D-988: the pick unfolds only at the player's click | `action-suggestion.test.mjs` |
| D-988: the player's pick ends it, the one held included | `action-suggestion.test.mjs` |
| D-988: a rule opened again, old, moved, copied, and a group's condition | `action-suggestion.test.mjs`; the moved rule added in this step, moved by the edit a drag hands the game |
| D-989: only „Zbierz”, „Odłup”, „Idź”, on the thing named; otherwise the group | `action-suggestion.test.mjs`, item by item; `tests/sim/data.test.mjs` |
| D-306: a clicked action starts from the condition's thing, the one held included, also after another was picked | `action-suggestion.test.mjs` |
| D-306: until the editing closes | `action-suggestion.test.mjs`, added in this step |
| D-290: seven groups in their order, „Opatrz” between „Ucisk” and „Załóż” | `rule-pick-view.test.mjs`, `spells-pick.test.mjs`, `pressure-pick.test.mjs` |
| D-290: the group shown, save where a condition opens another | `rule-pick-view.test.mjs`, `action-suggestion.test.mjs` |
| D-91: „Grupa 1” under „Zawsze” | `tests/sim/program.test.mjs`, `tests/sim/flow.test.mjs` |
| D-91: a saved group keeps its name | `tests/sim/carried-programs.test.mjs` |
| D-547: a rule or group with a gone element not copied, the button disabled, the sentence | `program-copy.test.mjs` |
| D-167: a new program holds „Grupa 1” | `tests/sim/program-list.test.mjs` |
| D-167: the four buttons | `program-list.test.mjs` |
| D-123: the added group named „Grupa” with its number | `tests/sim/discovery.test.mjs`, `tests/sim/tutorial.test.mjs` |
| D-123: the copy or its program alone holding no group | unchecked, named in *Verification* as before the change |
| D-124: „Zawsze → Eksploruj” until the player picks or a condition suggests | `program-panel.test.mjs`, `action-suggestion.test.mjs` |
| D-296: „Kopiuj z regułami” beside „Usuń z regułami” | `program-copy.test.mjs` |
| D-296: the phone layout and a real tap on the header | unchecked, named in *Verification* as before the change |
| D-990: an absent resource taken only in a kind that named it already, refused elsewhere | `tests/sim/absent-resource-edit.test.mjs` |
| D-990: the resource stays through an edit of another place, of the order and of the rest of the rule | `tests/sim/absent-resource-edit.test.mjs` |
| D-990: a rule and a group that name it can be copied | `tests/sim/absent-resource-edit.test.mjs`; a rule on the screen of a map run in `program-copy.test.mjs` |

The change took no invariant from any part.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run typecheck` | 0 | |
| `npx eslint` and `npx prettier --check` on the changed code and test files | 0 | |
| `node --test tests/sim/*.test.mjs tests/view/*.test.mjs tests/balance/*.test.mjs` | 0 | 7721 pass, 0 fail |
| `node --test tests/browser/screen-acts.test.mjs` | 0 | 6 pass |
| `python -B -m unittest discover -s tests/quality -p test_function_and_file_size.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |

After the full run I added only three `decision:` lines, comments, to `action-suggestion.test.mjs`; that file and the foundation check ran again and pass. The new checks of this step passed at once, since the code already did what they ask; I did not run them against broken code. The full gate was not run; CI runs it.

## The rest

- **Other places that state what changed:** none found beyond those above.
- **Unread material:** none. The files `read.md` and `decide_entry.md` of `record-decision` I read after the entries were written; nothing in them asks for a change.
- **Searches not found or unclear:** no entry stated that an edit of the copy is refused for a resource the map lacks, before D-990.
- **Questions for the human:** none.
- **Working copies:** `.runs/author/` in the worktree, removed.
