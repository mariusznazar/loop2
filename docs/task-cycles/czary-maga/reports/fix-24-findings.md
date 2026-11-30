# Findings of the review of slice 24 (FAIL 988e0286) — blocking findings, in the reviewer's words

Source: reports/review-24-report.md, lines 11-26.

### Important

**I1. The hand-written document of the current version no longer fills every optional branch: a turn with no action of the creature and an order with the character first stand in no frozen document.**

- Place: `tests/sim/saved-game.test.mjs:138-144` (header comment), `tests/sim/saved-game.test.mjs:1578` (`LAST_COMBAT_15.result.characterFirst: false`), `tests/sim/saved-game.test.mjs:1607` (`OLA_FLIGHT.result.characterFirst: false`).
- What is wrong: the slice adds two branches to the saved shape: `CombatExchange.creatureAction` may be `null` (`src/browser/sim/types.ts:219`), and `CombatResult.characterFirst` may be `true` only with „Rozbłysk” (`src/browser/sim/saved-game.ts:1030-1061`). The version-15 document of `tests/sim/saved-game.test.mjs` gets only `characterFirst: false` at both results, and its comment says the null branch "stands in the documents of `tests/sim/saved-game-spells.test.mjs`". Two lines later the same comment still says "The document fills every optional branch of the game state", which is now untrue.
- Why it matters: the rule "Wersja podnoszona razem z kształtem" of `guidelines/coding-saved-game.md:104-110` (invariant `save-version`, D-206) binds this change. It says: "Test zapisanego dokumentu bieżącej wersji (`tests/sim/saved-game.test.mjs`) wypełnia każdą gałąź opcjonalną … Zmiana kształtu każe ścisłemu wczytaniu odmówić temu dokumentowi, więc test czerwienieje."
  - That guard works only because the document is written by hand and frozen.
  - The documents of `tests/sim/saved-game-spells.test.mjs` are no substitute. `documentWithFlare` (`tests/sim/saved-game-spells.test.mjs:710-741`) is built by today's `resolveCombat` and `savedGame`, so it follows any later change of the writer and the reader together.
  - Example: a later change that writes a turn with no action of the creature by leaving the key out instead of `null`, made in both the writer and the reader without a version raise, turns no test red. That is the very failure the rule exists to catch.
  - This task made the same kind of branch earlier, and it went into the frozen document. The comment at `tests/sim/saved-game.test.mjs:157` lists "a flight and a lost turn in a combat record", from slice 5. So the departure is not forced by the form of the document.
- Evidence: the file's own comment (lines 138-144) and the two values at 1578 and 1607. The executor names this way as its own choice 5 in `reports/executor-24-report.md` ("a reviewer may ask for it there"). It gives the hand work as the reason: skills, Understanding trees and turns. Per the method, a stated cost does not lower the grade.
- Fix the reviewer would accept: give one encounter of the version-15 document the character-first order. The flight of Ola (`OLA_FLIGHT`) is the natural place: Ola's run character with `sparkSpell: { practice: 70, ranks: { firstBlow: 1 } }`, the Understanding holding the tree of „Rzucanie czaru Iskra” if it does not yet, `characterFirst: true`, and the last turn a „Podmuch” with `creatureAction: null`. Then the comment says so again, and "fills every optional branch" is true.

Contradiction: no

