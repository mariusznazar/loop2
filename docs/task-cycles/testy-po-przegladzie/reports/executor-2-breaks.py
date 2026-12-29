def sim(*names):
    return [f"tests/sim/{n}.test.mjs" for n in names]


def view(*names):
    return [f"tests/view/{n}.test.mjs" for n in names]


RENAMES = sim("carried-programs", "carried-team", "carried-save", "carried-versions", "carried-trees", "carried-outings")
WAIT = sim("carried-outings", "carried-save", "carried-waiting-loop", "carried-versions")
TRIP = sim("carried-programs", "carried-save", "carried-versions", "carried-outings")
CONFLICT = view("page-saved-game", "refused-load-mark", "own-save-page", "page-screens-by-address", "reset-unknown", "game-saver")

P = "sim/carried-programs.ts"
S = "sim/carried-save.ts"
C = "sim/carried-closing.ts"
O = "sim/carried-outings.ts"
T = "sim/carried-team.ts"


def b(label, file, old, new, tests):
    return (label, file, old, new, tests)


BREAKS = [
    # conflict
    b("X1 conflict sentence only without a notice", "view/app.ts",
      'memory.afterConflict && start.notice?.role !== "refused-load"',
      "memory.afterConflict && start.notice === null", CONFLICT),
    b("X2 carried game after a conflict loses its notice", "view/app.ts",
      "if (start.notice !== null) notices.push(start.notice);",
      'if (start.notice !== null && !(conflict && start.notice.role === "carried"))\n    notices.push(start.notice);', CONFLICT),
    b("X3 carried game after a conflict not saved at once", "view/app.ts",
      "if (saveAtOnce || start.afterRefusedLoad === true) view.saveNow();",
      "if (saveAtOnce || (start.afterRefusedLoad === true && !conflict))\n    view.saveNow();", CONFLICT),
    b("X4 carried start not marked", "view/app.ts",
      'sentences: opened.sentences },\n        afterRefusedLoad: true,',
      'sentences: opened.sentences },', CONFLICT),
    # positions of the trip plan
    b("T1 position rename source", P, 'textOf(ownField(entry, "item")),\n    source,', 'textOf(ownField(entry, "item")),', TRIP),
    b("T2 counts of one item overwritten", P, "count: addedUpTo(held, count)", "count: addedUpTo(0, count)", TRIP),
    b("T3 gone key without prefix", P, "`gone ${thing.gone}`", "thing.gone", TRIP),
    b("T4 bring read from take", P, 'bring: carriedTripList(ownField(plan, "bring"), source)', 'bring: carriedTripList(ownField(plan, "take"), source)', TRIP),
    b("T5 take read from bring", P, 'take: carriedTripList(ownField(plan, "take"), source)', 'take: carriedTripList(ownField(plan, "bring"), source)', TRIP),
    b("T6 positions reversed", P, "return [...merged.values()];", "return [...merged.values()].reverse();", TRIP),
    b("T7 stored gone position not passed", P, 'if (isPlainObject(entry) && ownData(entry, "gone"))', 'if (isPlainObject(entry) && ownData(entry, "no-such-key"))', TRIP),
    # waiting practice
    b("W1 waiting not read", O, 'practiceOf(ownField(value, "practice"), source)', "practiceOf(undefined, source)", WAIT),
    b("W2 waiting loop practice dropped", C, "practice: loop.practice,\n        run: null,", "practice: {},\n        run: null,", WAIT),
    b("W3 running loop practice dropped", C, "practice: loop.practice,\n      run: { character", "practice: {},\n      run: { character", WAIT),
    b("W4 closing pays no waiting", "sim/closed-outings.ts", "practice[id as SkillId] ?? 0,", "0,", WAIT),
    b("W5 waiting loop skipped by closing", "sim/closed-outings.ts", "if (!loop) continue;", "if (!loop || runOfLoop(loop) === null) continue;", WAIT),
    b("W6 two keys of one skill not summed", O, "practice[skill] = addedUpTo(practice[skill] ?? 0, amount);", "practice[skill] = amount;", WAIT),
    b("W7 waiting and run practice not summed", O, "sum[skill as SkillId] ?? 0,", "0,", WAIT),
    # renamed names: programs
    b("R1 target rename", P, "formerIdentifier(TARGET_CATALOGUES[field], id, source)", "formerIdentifier(TARGET_CATALOGUES[field], id)", RENAMES),
    b("R2 kind rename", P, "formerIdentifier(catalogue, kind, source)", "formerIdentifier(catalogue, kind)", RENAMES),
    b("R3 connective rename", P, 'formerIdentifier("connectives", connective, reading.source)', 'formerIdentifier("connectives", connective)', RENAMES),
    # carried-save call sites
    b("S1 programs source", S, 'field("nextProgramId"),\n    source,', 'field("nextProgramId"),', RENAMES),
    b("S2 team source", S, "    nowMs,\n    source,\n  );\n  const outings", "    nowMs,\n  );\n  const outings", RENAMES),
    b("S3 beside outings source", S, 'field("loops"), source),', 'field("loops")),', RENAMES),
    b("S4 outings source", S, "readOutings(game, team, programs, nowMs, source)", "readOutings(game, team, programs, nowMs)", RENAMES),
    b("S5 understanding source", S, 'field("knowledgeSeen"),\n    version,\n    source,', 'field("knowledgeSeen"),\n    version,', RENAMES),
    b("S6 opened maps source", S, 'openedMaps(field("solvedMaps"), closing.team, source)', 'openedMaps(field("solvedMaps"), closing.team)', RENAMES),
    b("S7 camp source", S, 'carriedCamp(field("camp"), team, nowMs, source)', 'carriedCamp(field("camp"), team, nowMs)', RENAMES),
    b("S8 trees source", S, "former: source }", "former: undefined }", RENAMES),
    # closing and outings
    b("C1 owner place source", C, "ownerPlace(characters, key, source)", "ownerPlace(characters, key)", RENAMES),
    b("C2 closing reader source", C, "carriedOutings(one, many, team, programs, source)", "carriedOutings(one, many, team, programs)", RENAMES),
    b("O1 outing gear source", O, "    0,\n    source,\n  );", "    0,\n  );", RENAMES),
    b("O2 waiting practice source", O, 'practiceOf(ownField(value, "practice"), source)', 'practiceOf(ownField(value, "practice"))', RENAMES),
    b("O3 run practice source", O, 'going ? ownField(run, "practice") : undefined,\n    source,', 'going ? ownField(run, "practice") : undefined,', RENAMES),
    b("O4 copy program source", O, 'program: programOf(ownField(value, "program"), source)', 'program: programOf(ownField(value, "program"))', RENAMES),
    b("O5 copy base source", O, 'base: programOf(ownField(value, "base"), source)', 'base: programOf(ownField(value, "base"))', RENAMES),
    b("O6 loop gear source", O, 'readOuting(ownField(run, "character"), docId, team, source)', 'readOuting(ownField(run, "character"), docId, team)', RENAMES),
    b("O7 manual gear source", O, "    team,\n    source,\n  );\n  const end", "    team,\n  );\n  const end", RENAMES),
    # team
    b("M1 archetype rename", T, 'held("archetypes", ownField(raw, "archetypeId"), source)', 'held("archetypes", ownField(raw, "archetypeId"))', RENAMES),
    b("M2 skill key rename", T, 'held("skills", key, source)', 'held("skills", key)', RENAMES),
    b("M3 branch key rename", T, 'formerIdentifier("branches", key, source)', 'formerIdentifier("branches", key)', RENAMES),
    b("M4 completed map rename", T, 'held("maps", item, source)', 'held("maps", item)', RENAMES),
    b("M5 piece kind rename", T, 'held("items", ownField(raw, "kind"), source)', 'held("items", ownField(raw, "kind"))', RENAMES),
    b("M6 gear item rename", T, 'held("items", rawItem, source)', 'held("items", rawItem)', RENAMES),
    b("M7 chest count rename", T, 'held("items", key, source)', 'held("items", key)', RENAMES),
    b("M8 chest piece source", T, "carriedPiece(item, source)", "carriedPiece(item)", RENAMES),
    b("M9 gear piece source", T, "carriedPiece(rawPiece, source)", "carriedPiece(rawPiece)", RENAMES),
]
BREAKS += [
    b("M10 lost character gear source", T, "gearOfLost(raw, source)", "gearOfLost(raw)", RENAMES),
    b("O8 program reader source in outings", O, "    undefined,\n    source,\n  );\n  return read.lost.length", "    undefined,\n  );\n  return read.lost.length", RENAMES),
    b("R4 trip plan source", P, "carriedTripPlan(plan, reading.source)", "carriedTripPlan(plan, undefined)", RENAMES),
    b("W8 summed loop practice keys", "sim/closed-outings.ts", "going[id as SkillId] ?? 0,", "0,", WAIT),
]

# A second look at the survivors of the first run, against the other files that could hold them.
import os

if os.environ.get("OTHERS"):
    other_view = view("judging-cache-page", "page-reset-scope", "page-restore", "previous-save", "page-session-and-forms", "page-earning-loops")
    other_sim = sim("carried-fields", "former-names", "carried-decisions", "carried-combat-set", "carried-waiting-loop")
    BREAKS = [(l, f, o, n, other_view if l.startswith("X") else other_sim) for l, f, o, n, _ in BREAKS]
