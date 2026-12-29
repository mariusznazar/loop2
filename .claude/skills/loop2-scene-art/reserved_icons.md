# Icons reserved for planned things

A picture here is taken: no icon of the game shows it for another meaning. The section "Icons" of
`SKILL.md` gives the rules. `tests/view/icons.test.mjs` reads the drawings below and compares each with
the icons of the game.

## The signs of a fight

They have no drawing here and stand on no plate. The same sign over the head of the animal and at the
condition „Przeciwnik szykuje…” counts as one meaning.

- An exclamation mark: an ordinary blow.
- Two exclamation marks: a strong blow.
- A shield: cover. It is a drawing of its own: the shield of hide stays the icon of that thing, and
  neither stands for the other.

## The drawings of things

Each drawing is 16 lines of 16 characters: `.` is transparent, every other character is the colour the
line above the drawing gives it.

### The carcass of the wolf

Colours: `B` `#6b4121`, `D` `#565f70`, `S` `#8d98a8`, `b` `#a86c38`, `k` `#241a16`, `s` `#d3dbe4`, `t` `#c4ad82`

```text
bbbbbbbbbbbbbbbb
BBtBtBBBBBtBtBBB
..t.t.....t.t...
..S.D.....S.D...
..S.D.....S.D...
..SSDSSSSSSDSS..
.DSSSSSSSSSSSSS.
.DSSsSsSsSSSSSS.
.DDSsSsSsSSSSSS.
..DDDDDDDDDSSSS.
.DD.......DDSSSD
.DD........DSSDD
.D..........SkS.
............SSS.
............DSS.
.............k..
```

### The carcass of the bear

Colours: `B` `#6b4121`, `F` `#38241a`, `b` `#a86c38`, `e` `#d9a066`, `f` `#5a3a28`, `k` `#241a16`, `t` `#c4ad82`

```text
bbbbbbbbbbbbbbbb
BtBtBBBBBBtBtBBB
.t.t......t.t...
.fff......fff...
.fff......fff...
.ffffffffffff...
Fffffffffffffff.
Fffbffbffbfffff.
Ffffffffffffffff
Ffffffffffffffff
FFfffffffffFffff
.FFffffffFFfffff
..FFFFFFFFfffkfF
.........FFffff.
..........Feeee.
...........ekk..
```

### Meat

Colours: `P` `#8c2f30`, `p` `#c4524a`, `r` `#d8405c`, `t` `#c4ad82`, `w` `#f0e6cc`

```text
................
..wwwww.........
.wwwwwwww.......
wwpprrpwwww.....
wwprrrrppwwww...
wwprwrrrrppwwww.
wwprrwrrwrrppwww
wwprrrtttrrrrpww
twpprrttrrwrrrpw
twwprrtrrrrwrrpP
.twpprtrwrrrrpPP
.ttwpptrrrrppPP.
..ttPPPppppPPP..
...tPPPPPPPP....
.....PPPPP......
................
```

### Dried meat

Colours: `O` `#d8461b`, `P` `#8c2f30`, `T` `#8c7450`, `p` `#c4524a`, `t` `#c4ad82`

```text
T..............T
tT............Tt
.tttTTTTTTTTttt.
..OO..pp...OO...
..Ppp.Ppp..Ppp..
..Ppp.Ppp..PpP..
..PpP.PpP..PpP..
..Ppp.PpP..Ppp..
..PpP..Ppp.Ppp..
..Ppp..Ppp.PpP..
...Pp..PpP..Pp..
...PP..Ppp..PP..
........Pp......
........PP......
................
................
```
