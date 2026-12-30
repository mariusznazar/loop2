# Walk: the counts of a use of a function with a variable

Head 4002faf0b, branch task/zmienne-w-funkcjach. No tracked file changed, nothing committed.

Where: Windows 11, `npm run build` then `npm run local` (https://127.0.0.1:62353, 49 GB free on the disk, 14 GB of memory free), Playwright CLI headless, computer layout 1280 x 720, no other browser running at the start. The game and the browser are stopped.

Setup: a made-up account at `example.test`, the state of `compose-state.mjs` (character „Agent”), map „Skraj lasu”, program „Program”. Group 1: „Zapas poniżej 8 szt. · Patyk → Zbierz — Patyk”. Group 2: „Eksploruj”, „Wędruj”. Group 1 was made into a function with „Patyk” as the variable „rzecz”.

Behaviour a user sees is what the walk checks; it corrects nothing.

## Verdicts

| Case | By what | Verdict and what was seen |
|---|---|---|
| 1. A group with a gathering rule becomes a function with the thing as a variable; the function's row counts | screen of the map run | **Pass.** The row read „Grupa 1 — Patyk · funkcja · 1 reguła”. Run at 8×: „Wykonano 2×” on the row and on the header of Grupa 1, „Passa 32/480”, minute 32. |
| 2. Another value under „Zmienne” starts the row's count and the progress from zero | rule editing, then the list | **Pass.** „rzecz: Patyk” changed to „Jagoda”: row and group header „Wykonano 0×”, „Passa 0/480”, minute still 32. Chronicle: „Passa 32 przerwana: zmiana programu”. The counts of the rules of Grupa 2 stayed (1×), as they are no part of this use. |
| 3. „Porzuć zmiany” brings the old value back | screen of the map run | **Pass.** Before it, the value was set back to „Patyk” and saved with „Zapisz w programie” (see below), and the run went on to „Wykonano 1×”, „Passa 10/480”. „Jagoda” picked: 0× and passa 0. „Porzuć zmiany” acted at once: the row read „Grupa 1 — Patyk”, „rzecz: Patyk” in the editing, „Niezapisane zmiany.” gone, chronicle „Porzucono niezapisane zmiany”. The row's count stayed 0× and the passa 0, which is right: the discard changes the value once more (D-93, D-131). |
| 4. „+ zmienna” keeps the count and the progress | unfolded function on the screen of the map run | **Pass.** After the count grew again: row „Wykonano 1×”, „Passa 11/480”, minute 53. „+ zmienna”, „8 szt.”, „Dodaj zmienne”: row „Grupa 1 — rzecz: Patyk · liczba: 8 szt.”, still „Wykonano 1×”, „Passa 11/480”, the same counts on every other row, no new chronicle entry about the passa, „Niezapisane zmiany.” now stands. „+ zmienna” then stood off with „Nie dodasz: w regułach nie ma rzeczy ani liczby do wybrania.” |
| Side observation | - | No error and no warning in the console. The values of the use in the unfolded rules have a solid underline, which `program-functions.css` gives on purpose (D-1147), not the dashed `variable-place`. |

## A departure from the handoff's order

Step 3 as written would not have shown an old value: the program had never been saved after the function was made, so „Porzuć zmiany” would have discarded the whole function with the rules. So the program was saved with „Patyk” first, and the change of step 2 was made a second time before the discard (it reset the row and the passa the same way).

## What I did not check

- The phone layout; the walk was in the computer layout only.
- A variable that is a number changed under „Zmienne” (only a thing was changed), and a change of a variable no rule holds.
- Other progress of a map run than the passa: „Skraj lasu” shows no beaten attacks, made pieces or minutes of the fed.
- Whether the count goes on growing after „+ zmienna”: the run stayed paused from the moment before it.
- The counts after a reload, a death or a completion.

Console and chronicle: `.runs/checks/walk-counts-console.txt`, `.runs/checks/walk-counts-chronicle.txt`. No screenshot is shown to the human.
