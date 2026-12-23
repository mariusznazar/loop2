// writes the craftsman's cells as text grids of the skill, from rows drawn over cuts of its idle, run and bend frames
import { writeFileSync } from "node:fs";
const PAL={A:'#000000',B:'#2d1f1a',C:'#422b19',D:'#08483d',E:'#42312b',F:'#0b5940',G:'#5a3d23',H:'#0b694c',I:'#5a453e',J:'#763d2b',K:'#7b5536',L:'#a26543',M:'#9e6b41',N:'#4cb528',O:'#a7acae',P:'#d9a066',Q:'#fffcfc'};
const rows=t=>t.trim().split('\n').map(l=>{const [y,s]=l.trim().split(' ');return [+y,s]});
const HEAD=`34 ........AAAAAAA
35 .......AMMMMMMMA
36 ......AMMMMMMMMMA
37 .....AKMMMMMMMMMMA
38 .....ALLPPPPPPPPPA
39 .....ALLLPPPPPPPPA
40 .....ALLLPPPPPPPPA
41 .....ALLLAAPPPPPPA
42 .....ALLLAPPPAAAPA
43 ......ALLAPPPPOAPA
44 .......ALLAPPPQNPA
45 ........ALLPPPPPPA
46 .........ALLPPPPA`;
const CHEST=`47 ........AAAAAAAAA
48 .......AFHHHFFFHA
49 .......AHHHHHHHFHA
50 .......AHHHHHHHHHA
51 .......AFHHHHHHHHA
52 ........AFHHHHHFHA
53 ........ADDDFFFFA`;
const BENT_CHEST=CHEST.replace('49 .......AHHHHHHHFHA','49 .......AHHHHHHFHA').replace('50 .......AHHHHHHHHHA','50 .......AHHHHHHHHA').replace('51 .......AFHHHHHHHHA','51 .......AFHHHHHHHA');
const STAND=`54 ........AADFFFFAA
55 ........AHHHFHHDA
56 ........AHHHFHHDA
57 ........ACCCAACCA
58 ........AKKKAAGGA
59 ........AKKAAGGA
60 .......AKKA.AGGA
61 .......AKKA.AGAA
62 .......AEA..ABEEA
63 ......AIIA..AAAA`;
const STOOP=`42 ..............AAAAAAA
43 .............AMMMMMMMA
44 ............AMMMMMMMMMA
45 ...........AKMMMMMMMMMMA
46 ...........ALLPPPPPPPPPA
47 ...........ALLLPPPPPPPPA
48 ...........ALLLPPPPPPPPA
49 ...........ALLLAAPPPPPPA
50 ...........ALLLAPPPAAAPA
51 ............ALLAPPPPOAPA
52 ........AAAAAALLAPPPQNPA
53 .......AHHHHHHALLPPPPPPA
54 .....AAHHHHHHHFALLPPPPA
55 ....AFHHHHHHHHHAAAAAAA
56 ...AFHHHHHHHHHHHFA
57 ...AFFHHHHHHHHFFA
58 ...ACCCFFHHFFFFA
59 ...AKKKKCAAAAAA
60 ....AKKKKACCA
61 .....AAKKACCA
62 .....AEEAABBA
63 .....AEIIABBBA`;
const HEM=`54 ........AADFFFFAA
55 ........AHHHFHHDA
56 ........AHHHFHHDA`;
const WALK=[`56 .......AAHHHFHHDA
57 .......BCAACCKKKA
58 .......BAAAAKKKKA
59 .......AA...AKKKA
60 .............AKKA.AA
61 ..............AKKAIA
62 ...............AEEIA
63 ................AEA`,`57 ........AKKKCCCCCA
58 ........AKKKACCCCA
59 .........AKKAAACCA
60 .........AKKA.ACCA
61 .........AKA..ABBBA
62 .........AEA...AAA
63 .........AIIA`,`57 ........AAKKKCCCA
58 .....AAAAKKKACCCA
59 .....IEKKKKA.ACCCA
60 .....IAAAAA...ACCA.AA
61 .....AA........ACCABA
62 ................ABBBA
63 .................ABA`,`57 ........ACCAKKKKKA
58 ........ACCCAKKKKA
59 .........ACCAAAKKA
60 .........ACCA.AKKA
61 .........ACA..AEEIA
62 .........ABA...AAA
63 .........ABBA`];
const ARMS={straight:`26 ...FFF
27 ..FHHHF
28 ..AHHHA
29 ..AHHHA
30 ..AFHHA
31 ..AFHHA
32 ..AFHHA
33 ..ADFFA
34 ..APPPA
35 ..APLPA
36 ..APPPA
37 ...AAA`,slanted:`26 ...FFF
27 ..FHHHF
28 ..AHHHHA
29 ..AFHHHHA
30 ...AFHHHHA
31 ....AFHHFAA
32 .....AFFDPPA
33 ......ADPLPA
34 .......APPPA
35 ........AAA`,bent:`26 ...FFF
27 ..FHHHF
28 ..AHHHA
29 ..AHHHA
30 ..AFHHAAAAAA
31 ..AFHHHHFPPPA
32 ..AFFHHHFPLPA
33 ...AFFFFDPPPA
34 ....AAAAAAAA`,folded:`26 ...FFF..AAA
27 ..FHHHFAPPPA
28 ..AHHHAAPLPA
29 ..AHHHAAPPPA
30 ..AFHHAFFDA
31 ..AFHHHHFA
32 ...AFHHFA
33 ....AAAA`};
const cell=(left,...parts)=>{const g=Array.from({length:64},()=>'.'.repeat(64));for(const [t,sh] of parts)for(const [y,s] of rows(t)){const d=typeof sh==='function'?sh(y):sh;g[y]=('.'.repeat(left+d)+s).padEnd(64,'.');if(g[y].length!==64)throw Error(y+s)}return g};
const lean=y=>y<=49?3:y<=51?2:y<=53?1:0;
const far=t=>rows(t).map(([y,s])=>`${y} `+(y===26||y===27?s.replace(/F(?=FF|H)|FFF|F$/g,m=>'A'.repeat(m.length)).replace(F / g,'A'):s).replace(/[HFDPL]/g,c=>({H:'F',F:'D',D:'D',P:'L',L:'J'})[c])).join('\n');
const sheets={bodies:[cell(20,[HEAD,0],[CHEST,0],[STAND,0]),cell(20,[HEAD,lean],[BENT_CHEST,lean],[STAND,0]),cell(24,[STOOP,0]),...WALK.map(w=>cell(20,[HEAD,lean],[BENT_CHEST,lean],[HEM,0],[w,0]))],
arms:[...Object.values(ARMS).map(t=>cell(26,[t,0])),...Object.values(ARMS).map(t=>cell(26,[far(t),0]))]};
for(const [f,cells] of Object.entries(sheets)){const r=Array.from({length:64},(_,y)=>cells.map(c=>c[y]).join(''));const u=new Set(r.join(''));writeFileSync(new URL(f+'.grid.txt',import.meta.url),[...Object.entries(PAL).filter(([k])=>u.has(k)).map(([k,v])=>`${k} ${v}`),'---',...r].join('\n')+'\n')}
