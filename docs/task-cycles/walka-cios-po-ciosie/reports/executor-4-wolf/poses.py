from lib import *
idle = load("idle", 0); b1 = load("bite", 1); b2 = load("bite", 2); b3 = load("bite", 3)
d0 = load("death", 0); d1 = load("death", 1); d2 = load("death", 2); r0 = load("run", 0); r2 = load("run", 2)

# --- threat: the front low, the rump high, the teeth bared, the hackles up
def threat(drop, head_right, tail):
    legs = over(rect(b3, 42, 26, 56, 31), move(rect(b3, 11, 25, 22, 31), 2, 0))
    trunk = without(b3, (42, 26, 56, 31), (11, 28, 22, 31), (23, 26, 25, 31))
    trunk = put(trunk, 0, 17, """
AASKSKLU
ASVUUUUVVU
MUWUWUWUWUBUUUU
.ZWaWaWaWaBBUUUUTQ
..baWaWaWaaQUUTUVVV
..UWUWUWUWQTTUQUUUU
..MUTTTTTTTTTUUUTUUU
...MMMMMMMMMTTUUTUU""")
    trunk = put(trunk, 18, 3, """
......D....D
..D..DDD..DD.D
.DD.DDRDDDRDDD
DDRDDRRRDRRNDD""")
    trunk = {p: c for p, c in trunk.items() if not (12 < p[0] < 24 and p[1] > 23) and not (p[0] == 13 and p[1] > 22)}
    trunk = warp(trunk, ramp((20, drop), (38, 0), (50, 0), (53, tail)))
    return trunk, legs
def threat_a():
    t, legs = threat(2, 0, 0); return edge(close(over(legs, t)))
def threat_b():
    t, legs = threat(4, 0, 2); return edge(close(over(legs, t)))

# --- the bite held off: the forelegs braced ahead, the head knocked up, the weight on the haunches
FORE_BRACED = """
....MUUUQ
...MUUUQ
..MUUUM
.MUUUM
MUUUMM
MUUUTM
MMMMMM"""
FORE_BRACED_DARK = """
.....EEEE
....CEEEC
...CEEEC
..CEEEC
CCEHEC
CHEHEC
CCCCCC"""
SHUT = """
MVVVVUUUUV
MUUUTUUUUUU
.FFFFFFFFUUU
.MUTTTTTTTTT"""
def held(slope, rump):
    trunk = without(b2, (9, 22, 14, 26), (16, 24, 26, 31), (43, 25, 58, 31))
    trunk = rect(trunk, 0, 0, 63, 24)
    dy = lambda x: ramp((0, 4 - 20 * slope), (20, 4), (30, 4), (46, rump), (63, rump))(x)
    return warp(trunk, dy)
def held_a():
    t = held(0.5, 5)
    hind = over(move(rect(b2, 43, 27, 50, 31), -3, 0), move(rect(b2, 51, 27, 57, 31), -1, 0))
    return edge(close(over(stamp(17, 25, FORE_BRACED_DARK), hind, t, stamp(9, 25, FORE_BRACED))))

def held_b():
    """Thrown back from what held it off: the jaws shut, the eyes shut, the head high over the haunches."""
    t = without(d0, (12, 23, 21, 27), (22, 24, 30, 31), (40, 25, 58, 31), (30, 24, 36, 31), (36, 22, 46, 24))
    t = put(t, 4, 9, """
.MUUVVVVOOOOSOO
.MUUUUUUUOOVVOO
.FFFFFFFUUUUUU
..MUUTTTQQUUUUU""")
    t = warp(t, ramp((4, -3), (20, 2), (30, 3), (44, 6), (50, 6), (63, 2)))
    hind = over(move(rect(d0, 41, 27, 46, 31), -5, 0), move(rect(d0, 46, 28, 53, 31), -3, 0))
    return edge(close(over(stamp(18, 25, FORE_BRACED_DARK), hind, t, stamp(11, 24, """
......TTTT
.....UUUTT
....UUUTT
...UUUTT
..UUUT
.UUUT
UUUUTT
MMMMMM"""))))

# --- dodge: a crouch on the haunches, then the leap with the legs drawn up
def dodge_a():
    t = without(b1, (15, 24, 29, 31), (43, 25, 55, 31), (41, 24, 44, 25))
    t = put(t, 2, 17, SHUT)
    t = {p: c for p, c in t.items() if not (30 <= p[0] <= 44 and p[1] > 24)}
    t = warp(t, ramp((0, 1), (18, 6), (30, 6), (40, 5), (48, 3), (63, -2)))
    legs = over(rect(b1, 16, 29, 22, 31), rect(b1, 22, 29, 27, 31), rect(b1, 40, 29, 51, 31))
    legs = over(move(rect(b1, 16, 28, 27, 31), -3, 0), move(rect(b1, 40, 28, 51, 31), -4, 0))
    return edge(close(over(legs, t)))
def dodge_b():
    t = without(r2, (6, 19, 13, 31), (11, 23, 17, 31), (43, 21, 58, 31), (21, 22, 30, 23))
    t = warp(t, ramp((0, 3), (20, 0), (36, 0), (50, 4), (63, 7)))
    fore = stamp(7, 21, """
......MUUUTT
....MUUVUTQ
..MUUUUTQM
MUVUTQM
MUUMM
MMM""")
    dark = stamp(12, 22, """
......CEEEEE
....CEEEHEC
...CEHEEC
..CHEEC
.CHHC
.CCC""")
    hind = stamp(35, 24, """
.......GOSSOLLLLL
.....GOSSOLLLLL
...MUVUOLLLL
.MUVUQM
MUUTM
MUUM
MMMM""")
    hind_dark = stamp(41, 25, """
....EEEEEE
...CEEEEEC
..CEEEEC
.CEHEC
CHHEC
CHHC
CCCC""")
    return edge(close(over(dark, hind_dark, t, fore, hind)))

# --- hurt: the head tucked in and down with the eye shut, the back arched, the tail between the legs
def hurt():
    t = without(b1, (0, 0, 11, 31), (12, 0, 17, 14), (15, 26, 29, 31), (43, 26, 55, 31), (51, 0, 63, 31))
    t = warp(t, ramp((12, 1), (22, -1), (30, -4), (38, -5), (46, -2), (50, 2)))
    head = {p: c for p, c in rect(d1, 2, 14, 21, 25).items() if p[0] + (25 - p[1]) * 0.3 < 21}
    head = put(head, 2, 21, """
AAASSOLLOOVUUUU
AASVVUUUUVUU
.ZVUWUUUUUU
.baaaaaQQQQ
..MUTTTTQQ""")
    head = warp(head, ramp((2, 4), (20, -1)))
    legs = over(stamp(22, 21, """
......EEEE
......EEEC
.....CEHE
.....CEHC
.....CEHC
....CEHEC
...CEHEC
..CCHHEC
..CHEHEC
..CCCCCC"""), stamp(17, 23, """
....UUUU
....UUUT
...UUUT
...UUUT
..UUUT
.UUUUT
.UUUTT
.MMMMM"""), stamp(38, 23, """
....EEEEE
....CEEEE
...CEEEE
...CEHE
...CEHC
..CCHEC
.CHHEEC
.CCCCCC"""), stamp(44, 23, """
LLLLLL
OLLLLL
.OOOLL
..UOOL
..UUTT
.MUUTT
MUUTTM
MMMMMM"""))
    tail = stamp(43, 14, """
......DDDD
....SOOOOLG
....OOOOOOLG
....LOOOOOLG
.....LOOOOLG
.....GLOOOLG
......GOOOLG
......LOOLIG
.....LOLLIID
....GOLLIID
...DIIIIID
...DIIKID
....DDDD""")
    return edge(close(move(over(tail, legs, t, move(head, 6, 0)), 0, 1)))

# --- a lost turn: sitting on the ground, the head hanging, the eye shut
def lost(nose):
    t = without(b1, (15, 26, 29, 31), (41, 24, 63, 31), (51, 0, 63, 31), (52, 0, 63, 31))
    t = put(t, 2, 17, SHUT)
    t = put(t, 10, 13, "OOOO")
    t = put(t, 9, 14, "OBBBO")
    t = warp(t, ramp((0, nose), (18, 0), (25, -4), (30, -3), (44, 6), (50, 8)))
    legs = over(stamp(23, 20, """
.EEEEE
.EHEEC
.EHEEC
.EHEC
.CHEC
.CHEC
.CHEC
.CHEC
CCHEEC
CHHEEC
CHEHEC
CCCCCC"""), stamp(18, 20, """
.UUUUU
.UUUUT
.UUUUT
.UUUT
.UUUT
.UUUT
.UUUT
.UUUT
UUUUT
UUUUTT
UUUTTT
MMMMMM"""))
    t = {p: c for p, c in t.items() if not (p[0] < 30 and p[1] > 23 and p[0] > 16)}
    tail = rect(d2, 50, 17, 63, 31)
    haunch = stamp(34, 22, """
......LLLLLLL
....OSOOOLLLLL
...OSSOOOOOLLLL
...OSSSOOOOOLLLL
...LOSSOOOOOLLLL
...LLOOOOOOLLLLL
..MUUOOOOOLLLLLL
MUVUUUOOOLLLLLL
MUUUUTTTQLLLLLL
MMMMMMMMMMGGGGG""")
    return edge(close(over(legs, tail, t, haunch)))

# --- the balance lost: thrown up on the haunches, both forelegs in the air
def balance():
    t = without(b2, (9, 22, 14, 26), (14, 24, 26, 31), (43, 25, 58, 31))
    t = rect(t, 0, 0, 63, 24)
    t = put(t, 8, 7, "BBBBS")
    t = put(t, 8, 8, "SOOOO")
    t = warp(t, ramp((0, -4), (12, -1), (20, 0), (30, 2), (46, 8), (63, 6)))
    fore = stamp(2, 20, """
MMMM
MUUUMMM
.MUUUUUUUUUTTTT
..MMMUUUUUUUTTTT
.....MMMMUUUTTTT""")
    dark = stamp(8, 24, """
........EEEEEE
...CCEEEEHEEC
.CCEHEEEEECC
CHHEECCCCC
CHEC
CCC""")
    hind = over(stamp(36, 27, """
...EEEE
CCEEECE
CHHEEEE
CHHEEEE
CCCCCCC"""), stamp(42, 27, """
...OLLLL
.UUOOLLL
UUUUOLLL
UUUTTTLL
MMMMMMMM"""))
    return edge(close(over(dark, t, hind, fore)))
def tumble():
    """The other end of the same turn: down on the chin, the haunches thrown up, the hind legs off the ground."""
    t = without(b3, (9, 26, 28, 31), (41, 25, 57, 31), (0, 23, 9, 23), (43, 0, 63, 9), (54, 0, 63, 14))
    t = {p: c for p, c in t.items() if not (p[0] < 30 and p[1] > 24)}
    t = put(t, 1, 19, """
MUUUUUUUUUUU
.FFFFFFFFUU
..MUTTTTTTT""")
    t = put(t, 8, 14, "BBBBO")
    t = put(t, 8, 15, "OOOOO")
    t = warp(t, ramp((0, 9), (10, 8), (24, 7), (38, 0), (48, -5), (63, -5)))
    fore = over(stamp(19, 28, """
EEEEEE
CHEHEEE
CHHEHEE
CCCCCCC"""), stamp(12, 29, """
.UUUTTT
UUUUTTT
MMMMMMM"""))
    dark = stamp(44, 17, """
EEEEEEE
.EEEHEEEE
...CEEHEEEEC
......CCEHEEC
.........CHHEC
..........CHHC
..........CCCC""")
    near = stamp(45, 12, """
OOOOOLLLL
OOOOOOOLLLL
LOOOOOOOOLLLL
.LLOOOOOOUUTTM
....LLLOOUUUUUT
........MMMTUUUT
...........MUUUM
...........MMMM""")
    tail = stamp(49, 2, """
........GGG
.....GGOOOLG
...GOOOOOLLIG
..GOOOOOOLIID
.GOOOOOLLIID
GOOOOLLLIDD
OOOLLLLDD
OOOLLDD""")
    return edge(close(over(fore, dark, tail, t, near)))

def clear(f, *boxes): return edge(without(f, *boxes))
frames = [("threat a", clear(threat_a(), (25, 28, 29, 31))), ("threat b", clear(threat_b(), (25, 28, 29, 31))),
          ("held a", clear(held_a(), (46, 28, 48, 31))), ("held b", clear(held_b(), (41, 29, 42, 31))),
          ("dodge a", dodge_a()), ("dodge b", dodge_b()), ("hurt", hurt()), ("lost a", lost(8)), ("lost b", lost(4)),
          ("balance", balance()), ("tumble", put(clear(tumble(), (26, 9, 30, 12), (29, 28, 33, 31)), 2, 30, "Q"))]
def pieces(f):
    left, out = set(f), []
    while left:
        todo, n = [left.pop()], 1
        while todo:
            x, y = todo.pop()
            for p in ((x + a, y + b) for a in (-1, 0, 1) for b in (-1, 0, 1)):
                if p in left: left.remove(p); todo.append(p); n += 1; at = p
        out.append((n, at if n > 1 else (x, y)))
    return sorted(out)[:-1]
if __name__ == "__main__":
    for name, f in frames: print(name, pieces(f)) if pieces(f) else None
    sheet(frames, ".runs/executor-4/wolf-poses.png")
    for n in range(11):
        run(SK + "preview.mjs", "--scene", ".runs/executor-4/wolf-poses.png", "--crop", f"{n * 64},0,64,32", "--scale", "12", "--out", f".runs/executor-4/z{n}.png")
    for n in range(0, 11, 2):
        run(SK + "preview.mjs", "--scene", ".runs/executor-4/wolf-poses.png", "--crop", f"{n * 64},0,{min(128, 704 - n * 64)},32", "--scale", "12", "--out", f".runs/executor-4/p{n}.png")
    for n in (0, 1, 2):
        run(SK + "preview.mjs", "--scene", ".runs/executor-4/wolf-poses.png", "--crop", f"{n * 256},0,{min(256, 704 - n * 256)},32", "--scale", "7", "--out", f".runs/executor-4/look{n}.png")
