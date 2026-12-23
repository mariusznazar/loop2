import subprocess
p="dist/browser/view/scene-figure.js"
o=open(p,encoding="utf-8",newline="").read()
M=[("- figure.sink - 1","- 1"),("- lowest - up","- lowest + up"),('mirrored ? width - 1 - pixel.x : pixel.x','pixel.x'),
("mirrored !== facesLeft","mirrored"),("facesLeft ? quarterTurns(-turns) : turns","turns"),("turns % 2 === 0 ? width : height","width"),
("thing.turns, false","thing.turns, drawnLeft"),("cell.legs && samePosture(cell.legs, legs)","false"),("turns - (torso.turns ?? 0)","turns"),
("- (x + forward) : x + forward","- (x - forward) : x + forward"),("image.order ?? USUAL_ORDER","USUAL_ORDER"),
("at({ x: box.left, y: box.top }).y","-99"),("at({ x: box.right, y: box.bottom }).y","-99"),
("bodies.length > 0","true"),('=== undefined || figure.parts[arm] === null','=== undefined'),("bodies.find((cell) => !cell.legs)","bodies[0]"),
("return [setCell(thing.cell, \"grip\", hand, thing.turns, false), cell]","return [cell, setCell(thing.cell, \"grip\", hand, thing.turns, false)]"),
("asked.lacked.length > 0 ||","")]
for a,b in M:
    if o.count(a)!=1: print("MISSING",o.count(a),a); continue
    open(p,"w",encoding="utf-8",newline="").write(o.replace(a,b))
    r=subprocess.run(["node","--test","tests/view/scene-figure.test.mjs"],capture_output=True)
    print("killed" if r.returncode else "SURVIVED",a)
open(p,"w",encoding="utf-8",newline="").write(o)
