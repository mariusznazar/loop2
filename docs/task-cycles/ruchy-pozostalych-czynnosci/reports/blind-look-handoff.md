# Handoff: a look without names at the movements of a game character

You judge whether a player can tell what a small pixel character is doing, from its movement and the thing in its hands alone.

## What you may read

Only the pictures under `.runs/author-frames/`, and nothing else: no code, no documents, no git history, no other report or file of the repository. Knowing them would spoil the look.

- `a/` shows one character, `b/` another, each with its own order of labels.
- `<label>-strip.png` holds 13 consecutive frames 200 ms apart, read left to right and top to bottom, each at the size of a phone's scene. `<label>/` holds the same frames one by one, if you need them. Do not enlarge: judge at the size given.

## Step 1 — now

For all 21 labels of `a/`, then all 21 of `b/`, say in your own words, in Polish, what the character is doing and what it holds, with your confidence (high, medium, low). Say also which pairs look alike to you, and any picture where a hand or thing hides the face the whole time, or where something looks broken or odd.

Write this to `.runs/task-cycles/ruchy-pozostalych-czynnosci/reports/blind-look-report.md` (the input of the cycle's script, so write the file), and return only its path and one line.

Step 2 comes in a later message. Do not guess at it now, and do not change step 1 after it.

You write nothing else.
