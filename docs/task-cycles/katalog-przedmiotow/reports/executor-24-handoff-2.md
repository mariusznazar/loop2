# Handoff 2 — executor of slice 24 of the task katalog-przedmiotow

Your first handoff (`executor-24-handoff.md`) holds, with this addition. Your slice's head is `efe2c184`.

Your report names places outside your *Change* that your slice made stale, and no later slice's *Change* holds their files. Change them now:

1. `src/browser/character-screen.css`, the comment above `.character-gear-wear`.
2. `tests/view/character-gear.test.mjs`, the comments and case names that speak of one line of wear or of no line of blows where a held shield now has a line. Change no assertion; if a case's fixture should hold the new rule more fully, say so in your report instead.

Run the test file you change, `python -B .the-way/elements/common/foundation_check.py` and `npx prettier --check` on the changed files; commit on the task branch, files by path. Name the files in your report as changed outside your *Change*. Write the report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-24-report-2.md` (an input of the cycle's scripts, so a file), with your checks, **Unread material** and **Searches not found or unclear**. Your working directory is `.runs/executor-24/`, by the same rule; remove it before you return. The limits of your first handoff hold.
