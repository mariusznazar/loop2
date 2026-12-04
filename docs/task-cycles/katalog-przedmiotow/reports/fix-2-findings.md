# Findings of the review of slice 2

From `.runs/task-cycles/katalog-przedmiotow/reports/review-2-report.md`, in the reviewer's words.

### Important

**1. The documents of the earlier versions in `tests/sim/saved-game.test.mjs` were rewritten. The
document of version 15 now loads as a game of version 16, so no test shows that the shape of version 15
is refused.**

Place: `tests/sim/saved-game.test.mjs:247` (`COPY_BASE`, rule 3, `strikeWithStick` → `{ kind:
"strike", item: "stick" }`) and `tests/sim/saved-game.test.mjs:276` (`COPY_PROGRAM`, rule 4,
`{ kind: "lightItem" }` → `{ kind: "lightItem", item: "stick" }`). These two constants are not the
current document's own. `DOCUMENT_V1` holds them (`:534`, `:537`). `COPY_BASE_10` and
`COPY_PROGRAM_10` (`:882-887`) are built from them, and those two are in the copy of `DOCUMENT_V10`
(`:989-990`) and therefore of V11 through V15 and the current document. The edit therefore rewrites
the documents of versions 1 to 15. They now hold „Uderz — Patyk” (from version 13 on, in the game) and
„Zapal — Patyk” with a target (from version 16 on), which those versions never wrote.

What is wrong, and why it matters:

- **The version-15 document is no longer a version-15 document.** Its only one of the three verbs is
  the copy's rule `{ kind: "lightItem", item: "stick" }`. Its game, held under the current version,
  loads: `loadSavedGame({ ...DOCUMENT_V15, version: SAVED_GAME_VERSION })` returns `{ ok: true }`
  (probe `reports/review-2-probes/v15-under-16.appended-case.mjs`, output
  `reports/review-2-probes/v15-under-16.log`: `PROBE result {"ok":true}`, `PROBE verbs in V15
  {"kind":"lightItem","item":"stick"}`).
- **The new case's comment is false of its own fixture.** The case „the document of version 15 is
  refused as version, whatever its game holds” (`:2396-2414`) says above it: "its verbs of a program
  had no target (D-443)". The fixture it refuses has a target.
- **The new case lacks the third assertion the cases before it have.** The cases of versions 10, 12
  and 13 (`:2318-2322`, `:2364-2368`, `:2389-2393`) assert that „the game of version N held under the
  current version” is refused as `shape`. The version-15 case does not, and with this fixture it
  could not: the assertion would fail. So nothing in the tests shows the load refusing what the raise
  is for — a game whose program, copy or activity holds one of the three verbs with no target.
- **The guideline the review must check is not met.** `guidelines/coding-saved-game.md:104-110`
  (rule „Wersja podnoszona razem z kształtem”, invariant `save-version`): "Dokument w teście przepisz
  tylko razem z podniesieniem wersji; poprzednie dokumenty zostają w teście i każdy jest odrzucany
  jako inna wersja. Przegląd sprawdza tę parę." The current document was written anew with the raise,
  as allowed. The previous documents did not stay as they were.
- **The strike change was not needed.** The executor's report (choice 2) gives this reason for
  rewriting `COPY_BASE`: "keeping the former kind, which the current load refuses as shape". That is
  false. The current document already gets its strike through `struckWithStick` (`:1432-1433`). A copy
  of the test file at the head, with only `COPY_BASE` rule 3 put back to `{ kind: "strikeWithStick" }`,
  passes all 61 cases (`node --test`, exit 0;
  `reports/review-2-probes/strike-kept.log-tail.txt`). As the code stands, `struckWithStick` does
  nothing to the copy. The comment at `:103-104` ("Its strikes are the former kind
  `strikeWithStick`") is now false for version 12's copy and base.

Fix in the slice's own files:

1. Put `COPY_BASE` rule 3 and `COPY_PROGRAM` rule 4 back as they were.
2. Give the current `DOCUMENT` its copy with „Zapal — Patyk” when it is derived from version 15, the
   way `struckWithStick` gives version 13 its strike.
3. Add to the version-15 case the assertion that the game of version 15 held under the current
   version is refused as `shape`.

`Contradiction: no`
