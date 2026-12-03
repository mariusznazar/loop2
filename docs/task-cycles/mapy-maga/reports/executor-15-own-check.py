"""Own-work check of slice 15: the starts of the tiles check really reach the two new maps, and the
added solved map changes no tile of the other maps and is needed for the last new map."""

import os
import sys

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.abspath("tests/invariants"))
import test_map_run_tiles as check  # noqa: E402

NEW_MAPS = ("wasteland", "deadZone")


def run(driver, maps):
    check._result.clear()
    check.DRIVER = driver
    check.MAP_RESOURCES = maps
    return check.starts()["starts"]


record = "tiles: JSON.parse(JSON.stringify(state.run.tiles)) });"
solved = "'forestDeep3', 'forestRavine'] };"
original = check.DRIVER
every = dict(check.MAP_RESOURCES)
assert original.count(record) == 1 and original.count(solved) == 1

driver = original.replace(record, "runMapId: state.run.mapId, " + record)
after = run(driver, every)
for map_id in NEW_MAPS:
    mine = [s for s in after if s["mapId"] == map_id]
    print(map_id, "starts", len(mine))
    print(" runs on the map", sum(s["runMapId"] == map_id for s in mine))
    print(" tile counts", sorted({len(s["tiles"]) for s in mine}))
    for resource in every[map_id]:
        held = sum(
            t["stock"].get(resource["id"]) == resource["stock"] for s in mine for t in s["tiles"]
        )
        print(" ", resource["id"], "tiles with the written stock", held)

old = driver.replace(solved, "'forestDeep3'] };")
others = {m: r for m, r in every.items() if m != "deadZone"}
before = run(old, others)
same = before == [s for s in after if s["mapId"] != "deadZone"]
print("other maps: starts", len(before), "identical without the added solved map:", same)

try:
    run(old, every)
    print("deadZone without the added solved map: the driver ran")
except AssertionError as error:
    with open(".runs/executor-15/own_check-refused.log", "w", encoding="utf-8") as handle:
        handle.write(str(error))
    print("deadZone without the added solved map: the driver failed")
