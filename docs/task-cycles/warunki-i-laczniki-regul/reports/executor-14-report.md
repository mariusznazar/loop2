# Report: executor-14, slice 14 — the styleguide's rule of the program editor and the screenshots before and after

**Status:** done with concerns

The concern is one stale comment outside the slice's *Change*: `src/browser/view/rule-list.tsx` still gives the widths measured before Slice 13 (see "Problems observed").

## Commits and files

Base `618a8b8dbbcb7bc0f0436675ca5380793b70c6ab`.

- `de129b92e4f614befe8e6192cc26b3d38579d0d7` docs: :memo: say in the styleguide's rule of the program editor what the rows and headers of the list show

| File | Added | Removed |
|---|---|---|
| `guidelines/styleguide-browser-view.md` | 89 | 49 |

Not pushed. No other file of the repository changed.

### What the rule "Program editor" says now

- A row is the number in a column of its own, the condition in lines, and „→” with the action on the last line. A rule of one condition takes two lines too.
- A condition is in `text`, in rows and headers. The words „i”, „lub”, „→” and the number are in `text-label`. The action is in `text-strong` at `--font-weight-emphasis`. The time and the count follow the action in `text-label` at `--font-size-label`, parted by „·”.
- A new bullet gives the lines of a condition: a column per list, the bracket's line in `text-label`, „(” and „)”, and the four-column limit.
- A header: number and name at `--font-size-heading`, the number of rules and the sum beside the name, the condition under them.
- Rules stand set in under their header (`--space-m`, `--space-s` on the phone), with their bars. A line in `divider` parts rules in both layouts, and groups are spaced by `--space-l` and `--space-m`.
- In the computer layout the buttons stand at the right end of the first line.
- „Good” and „Bad” stand on the editor after the change.
- The **Decision** line is unchanged. D-288, which says the row and header show a condition of several in lines, was already there.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`, and again after the commit) | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` (before the commit, with the change staged) | 0 | 0 error, 0 warn, 126 info |
| `gh api repos/mariusznazar/screenshots/branches/loop2/warunki-i-laczniki-regul --jq '.name + " " + .commit.sha'` | 0 | the branch answers, head `2e87ce0497982d6dd5d986488eec02b11172f765` |
| `curl -s -L` on each of the 26 links of slice 14 with `?raw=true`, then `cmp` with the file pushed | 0 | each 200 `image/png`, bytes the same |
| `curl -s -L` on the 4 comparison links of Slice 12 | 0 | each 200 `image/png` |
| `npx prettier --check guidelines/styleguide-browser-view.md` (before the edit) | 1 | the file was not Prettier-formatted before my change; the format test's patterns do not take it, so no check applies |

Not run:
- the full `npm test`, which the handoff forbids (the whole gate is the cycle's);
- single test files, since the commit changes one guideline and no code or test;
- the full `progression` measurement.

No command ran longer than 15 minutes.

## Screenshots for the request

All are in `mariusznazar/screenshots`, branch `loop2/warunki-i-laczniki-regul`, commit `2e87ce0497982d6dd5d986488eec02b11172f765`, beside those of Slices 9 to 13. I looked at every one before the push: no address, name or note of a person; the corner shows only „Konto”, and the character is the made-up „Agent”.

- **Before** is the code of `2db16d16`. **After** is the code of `de129b92`.
- **Computer** is a window of 1600 × 1000, full page.
- **Phone** is a page area 360 × 740 with touch. Its list on Programy is the full page; every other phone picture is the program's area alone.
- **State of the pairs:** the same program on both sides (the mockup's `zrodlo/stan-przed.mjs`: three groups, eight rules, one condition each), composed in each tree. The map run is at minute 0, paused.

### Pairs, before and after

| Screen, layout, state | Before (`2db16d16`) | After (`de129b92`) |
|---|---|---|
| Programy, computer, the list | ![Programy before, 1600 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-before-programy-1600.png?raw=true) | ![Programy after, 1600 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-programy-1600.png?raw=true) |
| Screen of a map run, computer, with the signs | ![Map run before, 1600 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-before-przejscie-1600.png?raw=true) | ![Map run after, 1600 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-przejscie-1600.png?raw=true) |
| Programy, computer, window of rule 1.2 open | ![Window before, 1600 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-before-okno-1600.png?raw=true) | ![Window after, 1600 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-okno-1600.png?raw=true) |
| Programy, 360 px, the list | ![Programy before, 360 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-before-programy-360.png?raw=true) | ![Programy after, 360 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-programy-360.png?raw=true) |
| Screen of a map run, 360 px, with the signs | ![Map run before, 360 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-before-przejscie-360.png?raw=true) | ![Map run after, 360 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-przejscie-360.png?raw=true) |
| Programy, 360 px, window of rule 1.2 open | ![Window before, 360 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-before-okno-360.png?raw=true) | ![Window after, 360 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-okno-360.png?raw=true) |

### After only: joined conditions

State: the mockup's program with joined conditions plus group 4 „Głęboko” (`executor-12-state-lines.mjs`). Rule 4.1 is three brackets deep and rule 4.2 five. The code is `de129b92`.

| Screen and state | Computer | Phone 360 px |
|---|---|---|
| Programy: a group and rules with a joined condition, a bracket among the parts, three and five brackets deep | ![Joined, Programy, 1600 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-zlozone-programy-1600.png?raw=true) | ![Joined, Programy, 360 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-zlozone-programy-360.png?raw=true) |
| Screen of a map run, the same with the signs (rule 2.3 as composed below) | ![Joined, map run, 1600 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-zlozone-przejscie-1600.png?raw=true) | ![Joined, map run, 360 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-zlozone-przejscie-360.png?raw=true) |
| Controls at work, 1: window of rule 2.3, first row open with „↑”, „↓”, „W nawias”, „Usuń warunek”, and the list's „W nawias” | ![Controls, 1600 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-kontrolki-1600.png?raw=true) | ![Controls, 360 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-kontrolki-360.png?raw=true) |
| Controls at work, 2: after the list's „W nawias” the whole condition is a bracket | ![After W nawias, 1600 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-w-nawias-1600.png?raw=true) | ![After W nawias, 360 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-w-nawias-360.png?raw=true) |
| The window while the condition is composed: „+ warunek”, „Mam co najmniej”, „Szczapa” beside the bracket under „którykolwiek” | ![Composing, 1600 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-skladanie-1600.png?raw=true) | ![Composing, 360 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-skladanie-360.png?raw=true) |
| Controls at work, 3: after the row's „↑” the new row stands over the bracket | ![After arrow, 1600 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-strzalka-1600.png?raw=true) | ![After arrow, 360 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-strzalka-360.png?raw=true) |

Three brackets deep at 360 px:

- The list, group 4 (rule 4.1, and 4.2 five deep): ![Three brackets deep, list, 360 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-glebia-360.png?raw=true)
- The window of rule 4.1: ![Three brackets deep, window, 360 px](https://github.com/mariusznazar/screenshots/blob/2e87ce0497982d6dd5d986488eec02b11172f765/loop2/warunki-i-laczniki-regul/slice14-after-glebia-okno-360.png?raw=true)

### One condition on one line or two (To do 11, hint 1)

These are Slice 12's, on one program, at commit `1e76a4e4b657c0a54d178c09fb07e77241434b58`. They were taken before Slice 13 restyled the list, so only the number of lines is to be compared in them.

| Layout | One line | Two lines (chosen) |
|---|---|---|
| Computer | ![One line, 1600 px](https://github.com/mariusznazar/screenshots/blob/1e76a4e4b657c0a54d178c09fb07e77241434b58/loop2/warunki-i-laczniki-regul/slice12-programy-1600-one-line.png?raw=true) | ![Two lines, 1600 px](https://github.com/mariusznazar/screenshots/blob/1e76a4e4b657c0a54d178c09fb07e77241434b58/loop2/warunki-i-laczniki-regul/slice12-programy-1600-two-lines.png?raw=true) |
| 360 px | ![One line, 360 px](https://github.com/mariusznazar/screenshots/blob/1e76a4e4b657c0a54d178c09fb07e77241434b58/loop2/warunki-i-laczniki-regul/slice12-programy-360-one-line.png?raw=true) | ![Two lines, 360 px](https://github.com/mariusznazar/screenshots/blob/1e76a4e4b657c0a54d178c09fb07e77241434b58/loop2/warunki-i-laczniki-regul/slice12-programy-360-two-lines.png?raw=true) |

The departures from the mockup, which the description gives beside the pictures, stand in the "Departures" parts of `executor-9-report.md` to `executor-13-report.md`. I met no new one.

## Walk

The commit of this slice alters nothing a user sees, since it changes one guideline file. The handoff asks for a walk, and the screenshots of To do 11 take it through the running game, so the cases are the states To do 10 and 11 name.

Where: Windows 11, Chromium of Playwright CLI 0.1.22, local starts of both trees (`https://127.0.0.1:64835` the base, `https://127.0.0.1:64843` the head), the made-up account `agent@example.test` of each start, the states sent by the save request.

| Case | By what | Verdict |
|---|---|---|
| To do 10: the rule says what the rows and headers show, both layouts | computed styles read in the page at 1600 and 360 px against the tokens | pass: condition `text` in rows and headers; connective words, „→”, number, time and count `text-label`; „(” `text`; action `text-strong`, weight 500; time and count and the header's meta `--font-size-label`; number and name of a group `--font-size-heading`; number's min-width 24 px = `--space-xl`; indent 12 px computer, 8 px phone; group padding 12 and 16 px; lines 1 px `divider`; bracket line 2 px `text-label`; the condition text of header and rule starts at one x (593 and 111) |
| To do 11: the same states before and after | screenshots of Programy, the map run and a window, both layouts | pass |
| To do 11: a joined condition in a rule and a group, a bracket, the window while composing, „W nawias” and a row's arrow | screens and clicks or taps in the head | pass |
| To do 11 and 7: three brackets deep at 360 px | screenshot and the skill's measurement on Programy, the window of 4.2 and the map run | pass: Programy and window have no scroll to the side, no text over its frame, no control under 48 px; the map run screen lists only the scene's picture (`div.world-area`, `div.scene`, `div.scene-sheet`, one `img`), as Slices 12 and 13 reported |
| Side observation | — | see "Problems observed". The console held no `uncaught` or `saved-game-load` line |

What I did not check: Firefox and Edge (D-396, by hand); the keyboard focus ring; drag by mouse; the scene's entries of the measurement on the base.

## Own-work check

- **Requirement most likely unmet:** To do 10 — the rule "Program editor" says what the editor shows after the change. A rule written from CSS and earlier reports could state a role or a size the screen does not draw.
- **Check:** read in the running page the computed colour, size, weight, indent, padding and line of each part the rule names, and compare each with its token, in both layouts.
- **Result:** every claim read held; the values stand in the first row of the walk's table. What the check does not cover is the wording of „Good” and „Bad” itself, which review judges.

## Choices

- **Pairs on one program with single conditions.** The base cannot hold a joined condition, so a like-for-like pair is only possible without one; the joined states stand apart, after only. Rejected: pairing the base's single conditions with the head's joined program, which would compare two programs. Cost if wrong: further pictures.
- **Phone pictures other than Programy's list are the program's area alone.** The whole map run page at 360 px would bury the editor under the world and the chronicle. Before and after are cut the same way. Cost if wrong: retake six pictures.
- **No new pictures of one line against two.** Slice 12's stand; a one-line layout would need a temporary change of code. Cost if wrong: one temporary change and four pictures.
- **No px widths of the columns in the styleguide**, only the limit of four lists and its reason, since the widths moved with Slice 13. Cost: none to behaviour.

## Reach beyond the dispatch

- `.runs/task-cycles/warunki-i-laczniki-regul/task.md` lines 30–58, for To do 10, which my *Goal* names and the handoff does not copy, and its neighbours.
- `executor-12-report.md` and `executor-13-report.md` whole, and `executor-12-state-lines.mjs`: the state, the earlier pictures and what the list draws.
- The "Departures" parts of `executor-9-report.md`, `executor-10-report.md` and `executor-11-report.md`, to point the description at them.
- `src/browser/program-panel.css`, whole, and parts of `src/browser/view/rule-sentence.ts`, `condition-field.tsx`, `program-editor.ts`: what the rule must say.
- `foundations/decisions.md`: D-288 (its first lines) and D-491 (its first lines), to judge the **Decision** line.
- The mockup's `notatka.md`, whole.
- `.the-way/task-cycle/change/walkthrough.md` and `slice.md`, as the method asks.

## Working copies

All stood under `.runs/executor-14/` of the worktree, and the directory is removed:
- `base/`, a worktree of `2db16d16` with `.the-way` populated and `npm ci` run: removed with `git worktree remove --force` and `git worktree prune`;
- `screenshots/`, the clone of the screenshots repository;
- the state documents, browser scripts, screenshots and logs.

`.playwright-cli/` of the worktree is removed. Both browser sessions are closed and both local starts stopped. No server, test or watch is running.

Left on purpose: `.runs/checks/slice14-console.txt`, `slice14-console-files.txt` and `slice14-chronicle.txt` until the cycle's end; the head start's database under `.runs/local-start/`. Kept beside this report: `executor-14-widths-probe.js`.

## Other places that state what changed

What the commit alters: what the rule "Program editor" says of the roles, lines, sizes, indent and lines between rules of the list.

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U -i` for:
- `(warunek|warunku|condition)\s+(w|in)\s+`text-secondary``, and `text-secondary` near „warunek” or `condition`;
- `wiersze\s+reguł\s+rozdziela`, `liczba\s+reguł\s+i\s+suma`, `rozdziela\s+je\s+cienka`, `line\s+(between|parting)\s+(the\s+)?(rows|rules)`;
- `styleguide-browser-view`, and „Program editor” by name.

Found: no other place states the old text. The references by name (`styleguide-browser-view.md`, rules "Everything is done by touch…" and "A line at a text…"; two comments of `program-panel.css`) stay true. `src/browser/run-screen.css` has „line between rows” of another list. `foundations/decisions.md` has a section heading „Program editor”. Nothing changed outside my *Change*.

## Problems observed

- **A stale comment, outside my *Change*:** `src/browser/view/rule-list.tsx:283-290` says the text of the fourth list keeps 148 px at a page area 360 px wide and a fifth would keep 120 px. At `de129b92` the fourth list keeps 140 px (columns 1 to 4 keep 224, 196, 168, 140 px), on Programy and on the map run screen. Evidence: `executor-14-widths-probe.js`, run with `playwright-cli run-code --filename` on the page with the state of `executor-12-state-lines.mjs`. The cause is Slice 13's indent and padding (a guess: I did not measure before Slice 13). The limit of four itself still holds: 140 px is above the 133 px of „Przeciwnik ma poniżej”, the second widest name Slice 12 measured.
- **An observation, not judged:** in the window of a rule with one condition, the one row stands set in by the width of the empty column of connective words (`slice14-after-okno-1600.png`, `-360.png`), while „+ warunek” starts at the left edge.

## Unread material

none. What the dispatch names I read whole or in the ranges it gives, the styleguide whole. Reading I took on my own was partial in places: `executor-9-report.md` to `executor-11-report.md` (the "Departures" parts and the lines after them), `task.md` lines 30–58, and of the mockup only `notatka.md` and `zrodlo/stan-przed.mjs`.

## Searches not found or unclear

- The handoff says the slice changes what a user sees; its one commit changes a guideline only. I read that line as asking for the walk behind the screenshots, and made it.
