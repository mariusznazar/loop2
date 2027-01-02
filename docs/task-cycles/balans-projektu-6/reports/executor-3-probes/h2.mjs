import * as R from "../../tests/sim/reference-programs.mjs";
const { program, always, all, any, feed, cook, eat, eatItem, itemAtLeast, itemBelow, satietyBelow, fedSatietyBelow, temperatureBelow, fireLeftBelow, awayFromFire, walkToWanderers, walkToFire, gather, walkTo, explore, wander, hereBelow, craftFire, lanternFire, healthBelow } = R;
const not = (c) => ({ ...c, opposite: true });
const H = fedSatietyBelow(30), soon = all(not(H), fedSatietyBelow(45));
const MB = "mushroomsWithBerries", S = "berrySoup";
export const BASE = { sticks: 10, S: 4, M: 3, coldAt: 35.9, first: 2, keepSticks: 4, mush: 4, berry: 5, eatAt: 70, selfSoup: 40, rawBerry: 40, pick: 0, place: "both", emT: 0, emH: 0, goSticks: 0, goSat: 0, goTemp: 0, order: "smb", move: 0, campPick: 0, emM: 0, emMT: 0, soupFirst: 0, warmGather: 0, walkSticks: 2, feed60: 60, exploreAll: 1 };
export const SPACE = { sticks: [10, 12, 13], S: [4, 5], M: [2, 3, 4], coldAt: [35.4, 35.6, 35.9, 36.2], first: [2, 4, 6], keepSticks: [2, 4, 6, 8], mush: [2, 3, 4, 5, 6], berry: [3, 5, 6, 8], eatAt: [45, 55, 65, 70, 80, 85], selfSoup: [0, 32, 40, 50], rawBerry: [0, 32, 40, 55], pick: [0, 40, 50, 60], place: ["both", "two", "mush", "mb", "berry", "bs"], emT: [0, 34, 34.7, 35.2, 35.5], emH: [0, 50, 65, 80, 90], goSticks: [0, 2, 4], goSat: [0, 50, 60], goTemp: [0, 36.3], order: ["smb", "sbm", "bsm"], move: [0, 1], campPick: [0, 45, 60, 75], emM: [0, 70, 85, 95, 99], emMT: [0, 34, 35, 35.6], soupFirst: [0, 1], warmGather: [0, 36], walkSticks: [1, 2, 4], feed60: [50, 60, 75], exploreAll: [0, 1] };
export function hut(o = {}) {
  const p = { ...BASE, ...o };
  const noB = hereBelow("berry", 1), noS = hereBelow("stick", 1), noM = hereBelow("mushroom", 1);
  const place = { both: [ [noB, wander], [all(noS, noM), wander] ], two: [ [any(noS, noM), wander] ], mush: [ [noM, wander] ], mb: [ [any(noB, noM), wander] ], berry: [ [noB, wander] ], bs: [ [any(noB, noS), wander] ] }[p.place];
  const wants = { s: [itemBelow("stick", p.walkSticks), walkTo("stick")], m: [itemBelow("mushroom", 2), walkTo("mushroom")], b: [itemBelow("berry", 3), walkTo("berry")] };
  const go = [H, itemAtLeast(S, p.S), itemAtLeast(MB, p.M), ...(p.goSticks ? [itemAtLeast("stick", p.goSticks)] : []), ...(p.goSat ? [not(satietyBelow(p.goSat))] : []), ...(p.goTemp ? [not(temperatureBelow(p.goTemp))] : [])];
  const dishes = [ [itemBelow(MB, p.M), cook(MB)], [itemBelow(S, p.S), cook(S)] ];
  return program({ take: [ ["lantern", 2], ["stick", p.sticks] ], groups: [
    { name: "Podopieczni", rules: [
      [all(H, itemAtLeast(MB, 1), itemAtLeast(S, p.S - 1)), feed(MB)],
      [any(all(H, itemAtLeast(S, p.S - 2)), fedSatietyBelow(p.feed60)), feed(S)],
      [all(...go), walkToWanderers],
      [all(soon, itemAtLeast(S, 2)), walkToWanderers] ] },
    { name: "Jedzenie", rules: [ [satietyBelow(p.eatAt), eatItem("mushroom")],
      ...(p.pick ? [ [all(satietyBelow(p.pick), itemBelow("mushroom", 1)), gather("mushroom")] ] : []),
      ...(p.selfSoup ? [ [satietyBelow(p.selfSoup), eatItem(S)] ] : []), ...(p.rawBerry ? [ [satietyBelow(p.rawBerry), eat] ] : [])] },
    { name: "Zimno", when: temperatureBelow(p.coldAt), rules: [ [always, lanternFire], [itemBelow("stick", 2), gather("stick")], [temperatureBelow(p.coldAt - 0.1), walkToFire] ] },
    { name: "Miejsce na ognisko", when: all(awayFromFire, fireLeftBelow(1), itemAtLeast("stick", 8)), rules: [
      ...(p.move ? [ [all(not(noB), any(not(noM), not(noS))), craftFire] ] : []),
      [always, walkToFire],
      ...(p.emM ? [ [all(healthBelow(p.emM), not(noM)), craftFire] ] : []), ...(p.emMT ? [ [all(temperatureBelow(p.emMT), not(noM), not(noS)), craftFire] ] : []),
      ...(p.campPick ? [ [all(satietyBelow(p.campPick), itemBelow("mushroom", 1)), gather("mushroom")] ] : []),
      ...(p.emH ? [ [healthBelow(p.emH), craftFire] ] : []), ...(p.emT ? [ [temperatureBelow(p.emT), craftFire] ] : []),
      [always, explore], ...place, [always, craftFire] ] },
    { name: "Dwie potrawy", rules: p.soupFirst ? [dishes[1], dishes[0] ] : dishes },
    { name: "Zapasy", rules: [ [itemBelow("stick", p.first), gather("stick")],
      ...(p.order === "bsm" || p.order === "sbm" ? [ [itemBelow("berry", p.berry), gather("berry")], [itemBelow("mushroom", p.mush), gather("mushroom")] ] : [ [itemBelow("mushroom", p.mush), gather("mushroom")], [itemBelow("berry", p.berry), gather("berry")] ]),
      [itemBelow("stick", p.keepSticks), gather("stick")] ] },
    { name: "Droga", rules: [...(p.exploreAll ? [ [always, explore] ] : [ [any(itemBelow("mushroom", 2), itemBelow("berry", 3), itemBelow("stick", 2)), explore] ]),
      ...[...p.order].map((k) => wants[k]),
      [any(itemBelow("stick", 2), itemBelow("mushroom", 2), itemBelow("berry", 3)), wander], [always, walkToFire] ] },
  ] });
}
