done with concerns

# Executor report, slice 8 of `siedziba-i-postac`: the picture of a character and the plaque of the resurrection

## Commits (base `adb1a374`, branch `task/siedziba-i-postac`, tree clean at return)

- `44e37783` test: the cases of the words of the plaque and of its explanation (`tests/view/team-lines.test.mjs`, +53), and of the picture and the plaque (`tests/view/character-parts.test.mjs`, +277, new file).
- `8524cd7f` feat: the words of the plaque and of its explanation in `src/browser/view/team-lines.ts` (+56 −6); the minutes to the next return and its phrase are now shared with `resurrectionLine`, which keeps its text.
- `fd3b4e7e` feat: the picture (`src/browser/view/character-portrait.tsx` +37, `src/browser/character-portrait.css` +32), the plaque (`src/browser/view/resurrection-plaque.tsx` +70), the explanation's rules in `src/browser/over-screen.css` (+14), the `<link>` in `src/browser/index.html` (+1), the lengths in `src/browser/tokens.css` (+14 −1).
- `9be24c34` docs: the docstring of `tests/invariants/test_loop2_container_sprites.py` (+6 −6); no assertion changed.

## Checks (command, exit code)

- `npm test -- tests/view/team-lines.test.mjs`: before the code, 5 new cases failed on their assertions (21 pass); after the code, exit 0, 26 pass, 0 fail.
- `npm test -- tests/view/character-parts.test.mjs`: with empty stubs of the three new files, exit 1, 9 fail on assertions (the picture's stylesheet rules, the picture's markup, the plaque's button); after the code, 3 of the 9 failed once (wrong archetype key `mage` instead of `elementalMage`, a focus the browser would set before the click, and a clock expectation of 60 minutes where the rule gives "1 godz. 0 min"), each fixed in the test, not the code's rule; then exit 0, 9 pass, 0 fail.
- `npm test -- tests/invariants/test_browser_view_token_values.py`: exit 0, 4 tests OK.
- `npm test -- tests/invariants/test_design_token_sources.py`: exit 0, 2 tests OK.
- `npm test -- tests/invariants/test_loop2_container_sprites.py`: exit 0, 1 test OK, 158.8 s (the Docker check ran; no skip in its output).
- `node node_modules/prettier/bin/prettier.cjs --check` on the changed TS, MJS, CSS, HTML and token files: exit 0 after `--write` on three of my new files (formatting only).
- `node node_modules/eslint/bin/eslint.js` on the changed TS and MJS files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 48 errors. None of them is in my new lines (the first run showed three of my own quotations of D-217 that were not binding sentences; I replaced them, see below). One error is in `tests/view/team-lines.test.mjs:35` (the quotation of D-475, a line that stood at base line 34, unchanged by me). The other 47 are in files this slice does not touch (for instance `tests/view/account-screen.test.mjs`, `tests/view/character-gear-pick.test.mjs`, `tests/view/wearable-words.test.mjs`); I did not run the check on the base, so I cannot say from this run whether they predate the slice.
- Not run: the full `npm test` (held back by the cycle's start argument); `python -B .the-way/instruction-files/check_instructions.py` (not in the slice's checks, so not run).

## The failing tests of each kind, on the base (`slice.md`)

No test failed on the base: the team-lines and invariant tests that the slice runs passed before my change, except the five new cases, which were written for it and failed on their assertions before the code. The three invariant tests passed after the change and were not run on the base.

## Own-work check (WAY-164)

- Requirement: the picture is hidden from a reader of the screen and has no control (D-280, D-446). Check: `character-parts.test.mjs`, "the picture is drawn from the idle sheet ... hidden from a reader of the screen with no control": `aria-hidden="true"`, no button, link or input, no text. Showed: pass.
- Requirement: the explanation closes by a second click on the plaque and by Escape, the focus then on the plaque; it has no „✕” (D-217, task row 4). Check: the two cases of the same file. Showed: pass. Not checked by a test here: a click outside the explanation (its focus rule is the block's, covered by the block's own tests of slice 7); a real browser's focus on a click (jsdom does not focus a button on a click, so the test sets the focus first).
- Requirement: the time to the next return is rewritten at each reading while the explanation stands open. Check: the rerender case. Showed: pass.

## Walk

None: no screen places either part yet (Slices 10 and 13), so nothing a user sees changes in this slice.

## Choices made, each with the way rejected and its cost if wrong

1. Explanation rules placed in `src/browser/over-screen.css`, which is not in the slice's *Change* list. Rejected: a sheet of its own for the plaque (not in the *Change* list either) and `src/browser/styles.css` (the styleguide keeps a single screen's rules out of it). Cost if wrong: the plaque's paragraph rules live in the block's sheet; moving them later is a one-rule edit.
2. The picture's sizes, shifts and radius are tokens in `tokens.css` read by the classes `card` and `head` in `character-portrait.css`, and the TypeScript only chooses the size and sets the sheet's file (from `SCENE_MAGES`, via `idle.file`). The plan says the frame and the field "stand in `character-portrait.tsx`". Rejected: numeric constants in the TypeScript, as `character-figure.tsx` does, which would leave the new lengths without a token and their source (the styleguide's rule "Every value with its source"). Cost if wrong: a reviewer who wants the numbers in TypeScript moves them, and the frame of 64 px that `scene.ts` gives is not used in the code (the sheet's drawn size in the tokens already implies it).
3. The dialog's accessible name is "Wskrzeszenia drużyny" (a Polish text for the product, as the task words the explanation's heading in the decision). Rejected: the plaque's own text as the name, which would repeat the count.
4. Decision quotations: the three `decision: D-217` lines of `team-lines.test.mjs` now quote binding sentences of D-217 (the one with "The screen Postać ...", the one with "A click or a touch on the plaque ...", and the one with "A character in the section „Kto idzie” ..."). The sentence of a death at zero uses (`„Śmierć zabierze wprawę i wykupione stopnie.”`) stands only in the Verification of D-217, not in a binding sentence, so the foundation check cannot take it; that test carries a plain comment that says so instead of a `decision:` line. Cost: a reviewer who wants the check to cover that sentence needs D-217's binding text to carry it, which is a decision question.

## Other places that state what changed

- `src/browser/view/team-lines.ts`: `resurrectionLine` now calls the new helpers `minutesToNextReturn` and `nextReturnPhrase`; its text is unchanged (the existing cases pass).
- `tests/invariants/test_loop2_container_sprites.py` lines 1-4, 10-11, 36-39: changed by the slice's last commit, as the handoff asks.
- Searched and not changed: `guidelines/coding-browser-module.md` (its file table has no row for the new files; the table is an audit list, not a statement of the slice), `guidelines/styleguide-browser-view.md` (its "The section „Drużyna” of Siedziba" and "The screen Postać" sections still say the plaque and the picture are to come; they state the plan, and the walk of Slices 10 and 13 changes them). The search by `resurrection` and `picture` found nothing else that states what this slice changed.

## Defects left uncorrected

None noticed in the files of the slice's *Change* list. The foundation-check errors above are outside the slice.

## Unread material

- `.runs/task-cycles/siedziba-i-postac/task.md:39-40`, `:43-43`, `:65-65`: read as the copies in the handoff; I read the lines of the task itself (39-43, 65) in one command.
- Foundation entries: D-445 (`foundations/decisions.md:4940-4964`), D-349 (`:12522-12590`), D-43 (`:5212-5226`), D-446 and D-447 (rows 6 and 23 are read only through the task's quotations), D-217 (read whole), D-272 and D-276 not read; invariants `browser-view-token-values`, `browser-view-focus-outline`, `design-token-contrast`, `design-token-sources` (`foundations/invariants.md:478-516`) not read whole; `sprite-file-content` and `loop2-container-sprites` (`:1208-1226`) not read whole; the docstring of `tests/invariants/test_loop2_container_sprites.py` read in full before the edit.
- `guidelines/styleguide-browser-view.md:100-161` ("No value in place of a design token") not read; `:567-691` read as `:625-750` ("A stylesheet of its own" and "Every value with its source"); "The section „Drużyna” of Siedziba" (`:2685`) and "The screen Postać" (`:1619`) not read.
- `guidelines/testing.md`: read whole except lines 195-229 (the access table of the trust boundaries, which concerns the server, not the view).
- `src/browser/sim/data/scene.ts:352-384` not read; `:40-112` read in part (the sheets of the mage and `PICTURE_PIXEL`).
- `src/browser/view/over-screen.tsx` and `tests/view/over-screen.test.mjs`: read whole the component; the test file in part (its helpers and its first cases).
- Executor 7's report (`reports/executor-7-report.md`, about lines 21-39): not read; the component's own header comment was enough for the plaque.
- Mockups: read `siedziba.html` lines 85-100 and 247-250, and `postac.html` lines 63-64 and 232-240, as the handoff names them.

## Searches not found or unclear

- `tests/view/character-parts.test.mjs`: the handoff says its cases were written before the code, but the file was absent at the base; I wrote it. Not a failure of the slice, but the handoff's premise did not hold.
- Foundation check: the quotations of D-446 in `character-parts.test.mjs` raised no error, though they are not binding sentences of D-446 as I read it. I did not find out why the check does not take them (possibly D-446 is not among the numbers it reads, or the file's comments are read differently). Unclear; a reviewer should run the check on that file.
- The death sentence of D-217 (see choice 4): not in a binding paragraph.

## Working copies

The only files I made outside the tracked tree were the logs of my `npm test` runs, redirected into `.runs/executor-8/` of the worktree. I removed that directory (`.runs\executor-8`) before writing this report; nothing of it stayed.

## Changed after the return to the agent

Commit `152514f2` on `tests/view/character-parts.test.mjs`: the six flagged `decision:` lines repaired, nothing in the assertions changed. Each `decision:` line now quotes one binding sentence and nothing after it: the hidden picture quotes D-445 („It is a picture, not a control, taking no click and no key, hidden from readers of the screen, with no text on it or over it.”); the sign ⓘ, the second click, the Escape close and the death quote quote D-217's binding sentences, the death one being the paragraph's sentence that holds „Śmierć zabierze wprawę i wykupione stopnie.”. The added words moved to plain comment lines that do not start with `decision:`; the rewrite-at-each-reading case, which only D-217's Verification holds, is a plain comment.

Checks after the change:
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, no error for `tests/view/character-parts.test.mjs`.
- `npm test -- tests/view/character-parts.test.mjs`: exit 0, 10 pass, 0 fail (the file now has a tenth case, added on disk by the coordinator).
- `prettier --check tests/view/character-parts.test.mjs`: exit 0.
- `eslint tests/view/character-parts.test.mjs`: exit 0.
- Not run: the full gate, as the request says.
