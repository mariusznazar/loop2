import { make, show, r, st, A, NE, OH, HB, HAS } from "./lib.mjs";
const w=(n,o)=>console.log(show(n,make(n,{...o,write:true})));
w("solved2",{rules:[r(NE(90),"kick"),r(A,"spark")],patch:()=>({defeatedAttacks:2,minute:700,streak:536,longestStreak:536})});
w("edit2",{rules:[r(NE(90),"kick"),r(A,"spark")]});
w("edit3",{map:"forestRavine",rules:[r(OH(30),"kick"),r(A,"spark")]});
w("few",{map:"forestDeep",rules:[r(NE(100),st("club")),r(A,st("spear"))]});
