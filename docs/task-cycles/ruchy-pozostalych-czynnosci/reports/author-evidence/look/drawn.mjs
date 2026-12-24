export const drawn = async ({ grid, join, bar }) => {
  const at = (x, y) => ({ x, y });
  const flame = `
...r....
..rR....
..RoR...
.RooRr..
.RoOoR..
RoOHOoR.
RoOHHOoR
RoOHHOoR
.RoOOoR.
..RRRR..`;
  const bigFlame = `
....r....
...rR....
.r.RoR...
.RRooRr..
.RoOooR..
RoOHOooR.
RoOHHOoR.
RoOHHHOoR
.RoOHHOR.
..RoOOR..
...RRR...`;
  return {
    spyglass: { file: "held-spyglass.png", seen: 1, straight: grid(`
..........ggggg
.....mmmmmgyyyg
ggggmnSSNmgYYYS
gYYgmnNNnmgGYYS
gGGgmnnnnmgGGGg
.....mmmmmgGGGg
..........ggggg`, 1, 4) },
    staff: { file: "held-staff.png", straight: join(at(4, 17),
      [bar("kWk", 24, false, { 7: "kLk", 8: "kwk", 14: "kLk", 17: "kwk", 19: "kLk" }), 3, 4],
      [grid(`
..kkkk..
.kLWWwk.
kLWkkWwk
kWk..kWk
.k..kWk.
...kWk..`, 0, 0), 0, 0]),
      slanted: join(at(9, 10), [bar("kWk", 19, true), 0, 0], [grid(`
.kkk.
kLWWk
kWkWk
.k.kk`, 0, 0), -3, -2]) },
    basket: { file: "held-basket.png", straight: grid(`
....kkkk....
..kkLWWLkk..
.kLk....kWk.
kkkkkkkkkkkk
kLDkwwwwkDWk
kWkLkkkkLkwk
.kLWkDWkWDk.
.kWkLWkDWkk.
..kkDWkLWk..
...kkkkkk...`, 5, 1) },
    brushwood: { file: "held-brushwood.png", straight: grid(`
......kk......kk.........
...kkkWWkk..kkLWkkkkkkk..
.kkWWLLWWWkkCCLWWWLLWWWkk
kLLWwwkkwwWWDCWwwkkwwWWLk
.kkkWWLLWWWkDDkWWWWLLwkk.
kkWWLLWWkkwwDCwwkkWWWWWkk
kLWwwkkwwWWWCDWWLLWwwkwLk
.kkWWWLLWWkkDCkkWWWWLLkk.
...kkwwkkWWLDDLWwwkkwwWWk
..kLWkk..kkkCCkkkk..kkkk.
...kk.......kk...........`, 14, 8) },
    sack: { file: "held-sack.png", straight: grid(`
...cccccc...
..cEDDDDDc..
.cEEDDDDDCc.
cEEDDDDDDCCc
cEDDDDCDDCCc
cEDDDDCDDCCc
cDDDDCDDCCCc
.cDDDCDDCCc.
..cIIIIIIc..
..cDDCCDCc..
.cDDCCCCCCc.
.cmmmmmmmmc.
..cccccccc..`, 5, 0),
      slanted: grid(`
..ccccc...........
.cEDDDDcc.........
cEEDDDDDDc........
cEDDDDDDDCc.......
cEDDDDCDDDCc......
.cDDDDDCDDCCc.....
..cDDDDDCDCCCc....
...cDDDDDCCCIc....
....ccDDDCIIDCc...
......ccIIDDCCmc..
........cDDCmmmc..
.........ccmmmc...
...........ccc.kk.
...............kW.
............kk....
............LW.tt.
................T.
.............kk...`, 3, 0) },
    hearthStone: { file: "held-hearth-stone.png", straight: grid(`
...sssssss...
..sTUUUTTts..
.sTUUTTTTtts.
sTUUTTTTTttts
sTUTTTtTTttts
sTTTTttTttttm
.sTttttttttm.
..sttttttmm..
...mmmmmmm...`, 6, 1) },
    hearthRing: { file: "held-hearth-ring.png", straight: grid(`
...sssss............
..sTUUTts...........
.sTUTTTtts..........
.sTTTTttts..........
..mmmmmmm...........
.sTUTtsssss.........
sTUTTtmTUTts........
sTTTttmTTtts........
.mmmmmmmmmm.........`, 3, 1),
      slanted: grid(`
...sssss...sssss....
..sTUUTts.sTUUTts...
.sTUTTTttsTUTTTtts..
.sTTTTtttsTTTTttts..
..mmmmmmm.mmmmmmm...
.sTUTtsssss..sTUTts.
sTUTTtmTUTtsssTUTTts
sTTTttmTTttsTTTTttts
.mmmmmmmmmm.mmmmmmm.`, 3, 1) },
    palmFlame: { file: "held-palm-flame.png", seen: 2, straight: join(at(0, 10), [grid(bigFlame, 0, 0), 3, 0],
        [grid("H", 0, 0), 0, 10]),
      slantedSeen: 1, slanted: join(at(0, 9), [grid(`
.....r...
...r.Rr..
..RrroRr.
.rRoOoRr.
.RoOOOoR.
RoOHHOoR.
RoOHHHOoR
.RoOHHOR.
..RoOoR..
...RRR...`, 0, 0), 3, 0], [grid("H", 0, 0), 0, 9]) },
    fireSteel: { file: "held-fire-steel.png", straight: grid(`
.mmmmmmm.
mSSNNNNnm
mNnmmmnnm
mnm...mnm
.m.sss.m.
..sUUTs..
.sUUTTts.
.sTTttts.
..sssss..`, 4, 1),
      slanted: grid(`
.............R.....
.mmmmmmm...R..o..R.
mSSNNNNnm...oRO.o..
mNnmmmnnm.RoOoOR..R
mnm...mnmRoHHOoR...
.m.sss.m.OHHHHOo.R.
..sUUTs.RoHHHOoR...
.sUUTTtsR.oOOo..R..
.sTTttts..Ro.oR....
..sssss..R..R...R..`, 4, 2) },
    dryGrass: { file: "held-dry-grass.png", straight: grid(`
...uu...
..uVVu..
..uVvu..
..uIIu..
.uVvVVu.
.uVVvVu.
uVvVVvVu
uVVvVVvu
uvVVuVVu
VuvVuVvV
u.Vu.VuV
V.u..V.u`, 3, 1),
      slanted: grid(`
.uu.........
uVVu........
uVvIuu......
.uIIVVuuVV..
..uVVvVVVuV.
..uVvVVvVVu.
...uVVvVVvVV
...uVVVvVuu.
...VuVVVuVV.
....VuVuV.u.
....V.V.u...`, 1, 1) },
    splitLog: { file: "held-split-log.png", straight: join(at(2, 4), [bar("kLDEwk", 17, false, { 4: "kLDEWk", 5: "kDDEwk", 9: "kLEDwk", 10: "kLDDwk", 13: "kDDEwk" }), 0, 0]),
      slanted: join(at(4, 4), [bar("kDEwk", 13, true), 0, 0]) },
    burningBranch: { file: "held-burning-branch.png", seen: 2,
      straight: join(at(4, 15), [bar("kWk", 14, false, { 3: "kWkk", 6: "kLk", 10: "kLk" }), 3, 9], [grid(bigFlame, 0, 0), 0, 0]),
      slantedSeen: 1, slanted: grid(`
.........kkk
........kLEk
.......kLWkk
......kLWwk.
.....kLWwk..
..kkkLWwk...
.kLkLWwk....
..kLWwk.....
.kLWwk......
kLWwk.......
kWwk........
kkk.........`, 2, 9) },
    tinderBranch: { file: "held-tinder-branch.png", seen: 1, straight: grid(`
.............kkkk..
......k.....kWLLWk.
.kkkkkWkkkkkWwwwwWk
kWLWWWLWWWLkWLLWLLk
kwwwwwwwwwwkWwwwwWk
.kkkkkkkkkkkWLLWLWk
............kwwwwk.
.............kkkk..`, 5, 3) },
    bowl: { file: "held-bowl.png", straight: grid(`
...IIqIII...
.IIEIIIIEII.
kkkkkkkkkkkk
kLLDLLWWWWwk
kLLWWWWWWwwk
.kLWWWWWwwk.
..kkWWwwkk..
....kkkk....`, 6, 6) },
    berryBite: { file: "held-berry-bite.png", seen: 2, straight: grid(`
..iii..
.iIIIi.
iIEIIIi
iIIIIIi
iIIIIIi
.iIIIi.
..iii..`, 3, 6) },
    bandage: { file: "held-bandage.png", straight: grid(`
..ccccc.
.cEEEEEc
cEEcccEc
cEcEEcEc
cEcEccEc
cEEccEEc
.cEEEEEc
..cccEEc
....cEDc
....cEEc
...cDEc.
...cEEc.
...cEDc.
....cc..`, 4, 3) },
    poultice: { file: "held-poultice.png", straight: grid(`
.cc.....cc.
cEEcccccEEc
cEEEDEEDEEc
.cpppppppc.
.cpPPqPPpc.
.cpqPPPqpc.
.cpPPqPPpc.
.cpPqPPPpc.
.cpppppppc.
cEEDEEEDEEc
cEEcccccEEc
.cc.....cc.`, 5, 1) },
    belt: { file: "held-belt.png", seen: 1, straight: grid(`
.gggggg.................
gyyYYYYg................
gyg..gYgkkkkkkkkkkkkkkk.
gYg..gYLLDLLLDLLLyLLyLLk
gYYYYyyWWWWWWWWWWmWWmWWk
gYg..gYwWwwwWwwwwwwwwwwk
gYg..gGgkkkkkkkkkkkkkkk.
gYYGGGGg................
.gggggg.................`, 7, 4),
      slanted: grid(`
..........yyyyy
...kkkkkkkyGGGy
k..WLLWLLWygkgy
...wWwwWwwygkgy
...kkkkkkkyGGGy
..........yyyyy`, 0, 2) },
    hammer: { file: "held-hammer.png", straight: join(at(4, 1), [bar("kLk", 12), 3, 0], [grid(`
mmmmmmmmmm
mSSSNNNNnm
mSNNNNnnnm
mNNNnnnnnm
mmmmmmmmmm`, 0, 0), 0, 10]),
      slanted: join(at(2, 2), [bar("kLk", 10, true), 0, 0], [grid(`
......mm..
.....mNSm.
....mNNSSm
...mNNNSm.
..mnNNSm..
.mnnNNm...
mnnnNm....
.mnnm.....
..mm......`, 0, 0), 5, 6]) },
    woodBlock: { file: "held-wood-block.png", straight: grid(`
.kkkkkkkkkkk..
kWwWWwWwWkLDk.
kwLWwLWwkLEDLk
kWWLWWwWkDkDDk
kwWwLWWwkDDkLk
kWLWwWwWkLEDLk
kwWWLWWwWkLDk.
.kkkkkkkkkkk..`, 5, 6),
      slanted: grid(`
.W....L......W.
W..LW....L.WL..
..L...W.W....W.
.kkkkkk.kkkkk..
kWwWWwkkwWkLDk.
kwLWwLWkkkLEDLk
kWWLWWwWWkDkDDk
kwWwLWWwwkDDkLk
kWLWwWwWWkLEDLk
kwWWLWWwWwkLDk.
.kkkkkkkkkkkk..`, 5, 9) },
    cordedHandle: { file: "held-corded-handle.png", seen: 2, straight: join(at(3, 21), [bar("kWwk", 26, false, { 2: "kLwk", 24: "kLwk" }), 2, 0], [grid(`
..cccc..
.cEEDDc.
cEDDDCCc
.cccccc.
cEEDDDCc
.cccccc.
cEEDDDCc
.cccccc.
cEEDDDCc
..cccc..`, 0, 0), 0, 4]),
      slantedSeen: 1, slanted: join(at(4, 14), [grid(`
................kkk
...............kLWk
..............kLWwk
...........cckLWwk.
..........cEDcWwk..
.........cEDCEcc...
.......ccDCEDCDc...
......cEDcEDCccc...
.....cEDCEDCc......
......cCEDCc.......
.....kLcCcc........
....kLWwcc.........
...kLWwk...........
..kLWwk............
.kLWwk.............
kLWwk..............
kWwk...............
kkk................`, 0, 0), 0, 0]) },
    cordBall: { file: "held-cord-ball.png", seen: 1, straight: grid(`
..cccc.......
.cEDEDc......
cEDEDECc.....
cDEDEDCcccc..
cEDEDCDcDEDcc
cDECDCDc.ccED
.cDCDCc....cc
..cccc.......`, 2, 3) },
    hatchet: { file: "held-hatchet.png", seen: 1, straight: grid(`
...........mmm...
kkkkkkkkkkkmNNm..
WLWWLWWLWWWnNNm..
wwwwwwwwwwwnnNm..
kkkkkkkkkkkmNNNm.
..........mnNNNSm
.........mnNNNNSm
.........mNNNSSSm
.........mSSSSSm.
..........mmmmm..`, 1, 2) },
    whetstone: { file: "held-whetstone.png", straight: grid(`
.ssssssssssss.
sUUUUUUTTTTTTs
sTTTTTTTTtttts
sttttttttttsss
.sssssssssss..`, 1, 2) },
    needle: { file: "held-needle.png", straight: grid(`
...m...
..mSm..
..mSm..
..mSm..
..mSm..
..mNm..
..mNm..
..mSm..
..mmI..
....I..
.....I.
.....I.
....I..
...I...
..I....
..I....
...I...`, 3, 5),
      slanted: grid(`
...II......
..I..I.....
.I..mm.....
I..mSNm....
I...mSNm...
.I...mSNm..
..I...mSNm.
...I...mSSm
..I.....mSm
.I.......m.`, 4, 3) },
    clothPiece: { file: "held-cloth-piece.png", straight: grid(`
.....cc....cc.....
..cccDEc..cEDccc..
.cEEEDEDccDEDEEDc.
cEDDDEDDEEDDEDDDCc
cDDCcEDEDDEDDcCDCc
cDCccDDDDDDDDccCCc
.cc.cEDppppDCc.cc.
....cDDpPqpDCc....
....cEDpqPpDCc....
....cDDppppDCc....
....cEDDDDDDCc....
....cDDDDDDCCc....
.....cccccccc.....`, 8, 3) },
    lightRibbon: { file: "held-light-ribbon.png", straight: grid(`
..aaa...
.aBbAa..
.aBBbAa.
..aBBbAa
...aBBAa
...abBAa
..abBbAa
.abBbAa.
abBBAa..
aBBbAa..
aBBbAa..
.aBBbAa.
..aBBbAa
...aBBAa
...abBAa
..abBAa.
..aBAa..
...aa...`, 3, 1),
      slanted: grid(`
..aaaaa.........
.aBBbbAaa.......
aBBBBbbAAa......
aAbBBBBbbAa.....
.aaAbBBBBbAa....
...aaAbBBBbAa...
.....aabBBBbAa..
......aAbBBBbAa.
.......aAbBBBbAa
........aAbBBBAa
.........aAbBBAa
..........aAbAa.
...........aaa..`, 2, 1) },
    dowsingRod: { file: "held-dowsing-rod.png", seen: 1, straight: grid(`
............kkk
..........kkLWk
........kkLWkk.
kkkkkkkkWLWk...
WLWWLWWWLk.....
wwwwwwwwWk.....
kkkkkkkkwWWk...
........kkwWkk.
..........kkwWk
............kkk`, 1, 4),
      slanted: grid(`
.kk..............
kLWk.............
kWLWk............
.kWLWkk..........
..kWLWWkkkkkkkkk.
...kWLWWWLWWLWWLk
....kWLWwkkkkkkk.
....kWWwk........
....kLwk.........
....kWWk.........
....kWwk.........
....kLwk.........
....kWWk.........
....kWwk.........
....kLWk.........
.....kk..........`, 1, 2) },
    lightOrb: { file: "held-light-orb.png", straight: grid(`
....ddd....
..ddeeedd..
.deefffeed.
.defFFffed.
defFFFFfeed
defFFFFfeed
defFFFffeed
.deffffeed.
.deeffeeed.
..ddeeedd..
....ddd....`, 5, 1) },
    plainHandle: { file: "held-plain-handle.png", seen: 2, straight: join(at(3, 12), [bar("kLwk", 26, false, { 6: "kWwk", 12: "kDwk", 18: "kWwk" }), 1, 0], [grid(`
.gggg.
gyYYGg
gYYGGg
.gggg.`, 0, 0), 0, 0], [grid(`
.gggg.
gyYYGg
.gggg.`, 0, 0), 0, 24]) },
  };
};
