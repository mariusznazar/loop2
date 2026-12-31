import re
def edit(path, fn):
    s = open(path, encoding="utf-8", newline="").read()
    t = fn(s)
    assert t != s
    open(path, "w", encoding="utf-8", newline="").write(t)

def maps(s):
    for old, new in [("0.048, cooldownMinutes: 33", "0.028, cooldownMinutes: 54"),
                     ("0.049, cooldownMinutes: 32", "0.03, cooldownMinutes: 50"),
                     ("0.05, cooldownMinutes: 30 ", "0.032, cooldownMinutes: 47 "),
                     ("0.052, cooldownMinutes: 30", "0.033, cooldownMinutes: 46")]:
        old = '"fox", chancePerMinute: ' + old.strip()
        new = '"fox", chancePerMinute: ' + new.strip()
        assert s.count(old) == 1, old
        s = s.replace(old, new)
    return s

def creatures(s):
    head, fox = s.split("  fox: {\n") if "\r\n" not in s else s.split("  fox: {\r\n")
    fox = fox.replace("health: 24", "health: 30").replace("strikeDamage: 8", "strikeDamage: 10")
    fox = fox.replace("damage: 3,", "damage: 4,").replace("damage: 8,", "damage: 10,")
    return head + ("  fox: {\r\n" if "\r\n" in s else "  fox: {\n") + fox

edit("tuned/src/browser/sim/data/maps.ts", maps)
edit("tuned/src/browser/sim/data/creatures.ts", creatures)
