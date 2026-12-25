import shutil, pathlib
for who in ("mage", "craftsman"):
    d = pathlib.Path("assets/sprite-sources") / who
    shutil.copyfile(d / "fiber-cap.png", d / "probe-cap.png")
    p = d / "parts.json"
    text = p.read_bytes()
    old = b'"fiber-cap"'
    assert text.count(old) == 1
    p.write_bytes(text.replace(old, b'"probe-cap", "fiber-cap"'))
js = pathlib.Path("dist/browser/sim/data/worn-things.js")
text = js.read_bytes()
old = b'fiberCap: layer("fiber-cap"),'
assert text.count(old) == 1
js.write_bytes(text.replace(old, old + b' probeCap: layer("probe-cap"),'))
