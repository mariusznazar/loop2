# Report of the executor of slice 14 — the login card, the list of accounts and the waiting screens

**Status:** done

**Commit:** `ddae9b06` (on `task/wyglad-wspolny`, base `9a287e699707674517a9f3296a3d8fbd55e28707`)

## Files changed

| File | Added / removed lines |
|---|---|
| `src/browser/view/account-card.tsx` | +4 / -4 (class `card` on the card and on the failure card; two comments) |
| `src/browser/account-card.css` | +8 / -9 |
| `src/browser/view/accounts-screen.tsx` | +5 / -4 |
| `src/browser/accounts-screen.css` | +9 / -5 |
| `src/browser/kitchen-sink/card-samples.tsx` (new) | +27 |
| `src/browser/kitchen-sink/kitchen-sink.tsx` | +3 / -1 |
| `src/browser/kitchen-sink/kitchen-sink.css` | +9 |
| `src/browser/kitchen-sink/control-samples.tsx` | +3 / -3 |
| `tests/view/accounts-screen.test.mjs` | +196 / -1 |

`src/browser/waiting-screen.css` is unchanged (see Choices).

## What was made

- Login card: `account-card` and the failure card (`account-card-failure`) carry the shared class `card`; the
  card's own rule keeps only its width, the background, frame, corners and padding come from `.card` (20 px, 14 px
  on the phone). The sentence about the game is 13 px (`--font-size-detail`) in `text-secondary`; the heading
  of a form (`.account-form h2`) is `--font-size-title` (24 px) in `text-strong`, no belt. Fields, the main button
  (40 px, 16 px sides), the tabs (52 px) and the secondary actions (look unchanged) take the shared rules with
  no variant class.
- List of accounts: the screen is `screen accounts-screen card-stack`; „Panel właściciela” (24 px, `text-strong`, no
  belt, margin 0, set apart by the gap of the cards) stands over one card, the area (`screen-area card
  accounts-area`), which holds the sentence, the line of the read, the retry, the empty sentence and the list.
  The labels of a row („Blokada:”, …) are 13 px (`--font-size-label`).
- Kitchen-sink page: new `CardsSection` (`card-samples.tsx`) with a card of a section, its section heading and a group
  with its heading and count, drawn with `card`, `section-heading`, `group-heading` and `group-heading-count`; the
  sample „Przycisk oceny” is now `kind: "action"` and its comment says so.

## Tests (written first)

All cases are in `tests/view/accounts-screen.test.mjs`, with a helper `styled` (copy of the reader of declared
values the screens Wiedza and Mapy use) and the import of `createAccountCard`:

1. the title is 24 px, `text-strong`, no belt, no `section-heading`, stands over the one `.card`, which holds the list;
   labels in the size and colour of a label;
2. the card stands in every phase of the read (reading, empty, failed with its retry);
3. the login card is a card with the sentence about the game 13 px, fields and submit button `--control-height` with
   `2px 16px`, tabs `--tab-height`, label 13 px;
4. the heading of a form is 24 px with no belt, and the secondary actions keep their look.

Failing runs before the code (command `npm test -- tests/view/accounts-screen.test.mjs`, exit 1, 4 failed of 26): the
title "expected `var(--font-size-title)`, got `var(--font-size-heading)`"; the card "reading: expected 1, got 0";
the login card "the card of a section: expected a true value, got false"; the fourth case failed first on `"0"` against jsdom's `"0px"` — a fault of my assertion, corrected to `/^0(px)?$/` before the code. Before the code that case was not
run again; it asserts the same 24 px heading as case 1, which failed for it.
Passing after the code: exit 0, 26 passed.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/accounts-screen.test.mjs` | 0 (26 passed) |
| `npm test -- tests/view/account-screen.test.mjs` | 0 (135 passed) |
| `npm test -- tests/view/login-card-focus.test.mjs` | 0 (6 passed) |
| `npm test -- tests/view/uncaught-failure.test.mjs` (the failure card; beyond the slice's checks) | 0 (19 passed) |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` (beyond the slice's checks) | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `node node_modules/prettier/bin/prettier.cjs --check` on the 9 changed files | 0 |
| `node node_modules/eslint/bin/eslint.js` on the changed `.tsx` and `.mjs` files | 0 |
| `npm run kitchen-sink -- --build-only` (beyond the slice's checks) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 — two errors, both in files no slice-14 change touches: `tests/view/account-screen.test.mjs:2885` and `tests/view/end-question.test.mjs:259`, "the quotation stands in no binding sentence of `D-44`" (quotations of D-44 for the last slice, as the plan says); none in my files |

The full gate was not run (handoff). The invariant test `browser-view-token-values` was not changed, and I added no
token value: no use of "seen failing once".

## Own-work check

Requirement most likely unmet: task 14 / To do 4 — "karta logowania … lista kont i ekrany oczekiwania … jak ekrany Siedziba, Postać, Mapy i Wiedza: pola 40 px,
zakładki karty logowania 52 px, boczny odstęp przycisku 16 px". Check: the test case 3 asserts the declared values, and the walk
measured them in the browser: at 1280 px the input and the main button 358 x 40 with padding `2px 16px`, the tabs 105 x 52;
at 360 px the same controls 48 high (phone rule), 16 px sides; „Spróbuj ponownie” 157 x 40 and 157 x 48. It showed them as required.

## Walk (`walkthrough.md`)

The change alters what a user sees. Where: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at
`https://127.0.0.1:60877` (a start made for this walk, stopped afterwards), at 1280 x 720 without touch and at 360 x 740
with touch (`.playwright/cli.phone.config.json`); the kitchen-sink page at `http://127.0.0.1:49353/`. The values below are read by
`getComputedStyle` and `getBoundingClientRect` in `run-code`; screenshots were looked at and none is shown to the human
(none pushed).

| Case | By what | Verdict |
|---|---|---|
| Login card „Zaloguj się”, 1280 px: card is a card (20 px padding, 4 px corners, `panel`, `divider` frame), „Loop” 17 px, sentence 13 px `text-secondary`, fields/button 40 px with 16 px sides, tabs 52 px, secondary action unchanged | browser, computed styles and screenshot | right |
| „Załóż konto” state, 1280 and 360 px | browser, computed styles, screenshot | right |
| „Nie pamiętam hasła” state: heading 24 px, `text-strong`, no belt; „Wróć do logowania” underlined `text-secondary`, no side padding | browser, computed styles and screenshot, both layouts | right |
| Phone layout of the card: nothing scrolls to the side, no text beyond its frame, no control under 48 px | the measurement of `loop2-play` at 360 px | right (`scrollsToTheSide` false, both lists empty, `controlsSmallerThan48` empty) |
| Waiting screens: „Sprawdzanie logowania…” (15 px `text-secondary`) and the warning with „Spróbuj ponownie” (button 40 px; 48 px on the phone), both layouts, the header shown and no card | browser, the request `/api/account` delayed then aborted with `page.route` | right |
| List of accounts, account with the owner role, 1280 px: the title 24 px, no belt, 16 px over one card, the rows, labels 13 px, buttons 40 px; the confirmation of „Zablokuj” in the card | browser, computed styles, screenshot | right |
| List of accounts, 360 px: the same, the title 12 px over the card (the gap of the cards on the phone), no scroll to the side, no control under 48 px | browser, computed styles, screenshot and the phone measurement | right |
| Kitchen-sink page: the card of a section with its heading (belt) and a group heading with a grey count; the judging sample is `button action` | browser, screenshot, class read | right |
| Side observation | — | nothing noticed beyond the task |

**What I did not check:** the failure card (`account-card-failure`) when React takes the card down — it takes a fault in
the card's own code, which the running game does not offer; I read that it carries `card` in the code and `uncaught-failure.test.mjs`
passes, but I did not see it rendered. The waiting screen after a sign-in and after the way out of the reset form, and the
form „Ustaw nowe hasło” of a reset link (needs a mail, which this start does not send): not rendered; they use the same
card and form components as the states walked. The list of accounts while loading and after a failed read: rendered only in
jsdom (case 2). Firefox, Edge, a real phone: not checked (the styleguide leaves them to a person).
Requirements left to a later slice: none from this slice's Goal.

## Choices

- **The waiting screens are not cards, and `waiting-screen.css` is unchanged.** Rejected: a card around „Sprawdzanie
  logowania…”, which would flash a card at every reload of a signed-in player; D-262 keeps them outside the card and
  the closed list of To do 5 does not name them. Their text is 15 px `text-secondary`, the button the plain 40 px one, which are the
  sizes asked for. Cost if wrong: one class on one element.
- **The list of accounts is one card with the title above it, not inside it.** The title is a screen title (24 px, no belt),
  the one section is the card. Rejected: the title inside the card as a section heading with a belt — it is outside the
  closed list of section headings and „Panel właściciela” is named a title in the styleguide. Cost: a class and one rule.
- **The sentence about the game on the login card is 13 px (`--font-size-detail`); the labels of a row are 13 px
  (`--font-size-label`).** The handoff says "labels, sentences ... in the new text sizes" without naming the sizes; the
  token comments name descriptions and labels as 13 px. Rejected: leaving both at 15 px. Cost: a change of one declaration each.
- **The cases for the login card stand in `tests/view/accounts-screen.test.mjs`**, the one test file of my *Change*, not
  in `account-screen.test.mjs`, which the slice's checks only run. Cost: the file now holds two screens' looks; a move.
- **`.account-card` loses its own padding (24 px), background, colour and border** and takes `.card` (20 px): the login card is 4 px
  narrower in its content than before, as the shared card asks.

## Reach beyond the dispatch

None. I read `src/browser/styles.css` (the shared card, headings, controls), `src/browser/tokens.css` by grep, the styleguide rules
"Section headings, group headings and cards", "Main button, secondary action and tab" and "The kitchen-sink page" (all by
ranges found by their headings, to know what the shared classes give), `tests/view/knowledge-screen.test.mjs` and
`headquarters-screen.test.mjs` and `tests/view/game-stylesheets.mjs` as patterns, and `.the-way/task-cycle/change/{slice,walkthrough,ui_check}.md`. They
are inside the paragraph "Where you need something the dispatch does not name" of the method; named here.

## Other places that state what changed

Searched the repository (outside `.the-way`) for the login card called a panel or with its padding, for a „panel of the failure",
for `accounts-area`, `accounts-heading`, `account-card-failure`, and for the kitchen-sink judging sample as "plain". Found and
changed: the comments of `account-card.tsx`, `account-card.css`, `accounts-screen.tsx`, `accounts-screen.css`,
`control-samples.tsx` and the header of `kitchen-sink.tsx`. Named, not changed: none. The styleguide's rule "The list of accounts" says the title
stands over the list "jak „Siedziba” na swoim ekranie" — still true; the rule does not say the list is a card, but "Section headings,
group headings and cards" does (lists the list of accounts), so nothing is left saying the old.

## Unread material

The styleguide was read by the ranges the handoff names (lines 799–911 and 2804–2855, whose headings are "Nothing scrolls to the side…" to "A change is
checked in both layouts" and "The list of accounts") and, beyond them, by heading, "Section headings, group headings and cards" (1197–1243),
"Main button, secondary action and tab" (912–1037) and "The kitchen-sink page" (682–722). `guidelines/testing.md` was read lines 1–165 and 166–225 (the table of boundaries read in
part: its trust-boundary rows are about files of other parts), 251–370; lines 371–511 (recipes, "Not tested on purpose", examples) were not read. The ranges of the handoff
for the styleguide differ from the plan's lines and I used the handoff's. Everything else the dispatch names was read whole.

## Searches not found or unclear

none

## Working copies

My directory `.runs/executor-14/` held logs, screenshots and scripts of the probes; it was removed before returning (`.playwright-cli/` too). No worktree
or clone was made. The local start and the kitchen-sink server were stopped.

## Errors outside the task's scope

- `foundation_check.py` reports the two broken quotations of D-44 named above, in test files my slice does not change (the plan
  leaves such quotations to the last slice); I did not run the check on the base.
