import io, subprocess
P = "dist/browser/view/stage-things.js"
orig = io.open(P, encoding="utf-8", newline="").read()
M = [
 ("[1 - down, right]", "[down, 1 - right]"),
 ("mirrored ? 1 - across : across", "across"),
 ("thing === character && glow !== null", "false"),
 ("[glowCard(glow), ...own]", "[...own, glowCard(glow)]"),
 ("figure.sink - figure.height", "-figure.height"),
 ("throwsShadow: true,", "throwsShadow: false,"),
 ("Math.min(stood, SCENE.groundLine)", "Math.min(y, SCENE.groundLine)"),
 ("Math.round(card.x * pixel) / pixel - EDGE_SETTLED + card.inThing.x", "Math.round((card.x + card.inThing.x) * pixel) / pixel - EDGE_SETTLED"),
 ("const y = stood + card.inThing.y;", "const y = Math.round((card.y + card.inThing.y) * pixel) / pixel;"),
 ("turns % 2 === 1", "false"),
]
try:
    for old, new in M:
        if orig.count(old) != 1:
            print("NOMATCH", old); continue
        io.open(P, "w", encoding="utf-8", newline="").write(orig.replace(old, new))
        r = subprocess.run(["node", "--test", "tests/view/scene-stage-figure.test.mjs"], capture_output=True)
        print("caught" if r.returncode else "SURVIVED", old)
finally:
    io.open(P, "w", encoding="utf-8", newline="").write(orig)
