# one sheet of every map: left the computer layout (halved), right the phone layout (as it is)
import json,subprocess
from PIL import Image,ImageDraw,ImageFont
D='.runs/executor-26/'
m=json.loads(subprocess.run(['node','-e','import("./dist/browser/sim/data/maps.js").then(({MAPS})=>console.log(JSON.stringify(Object.entries(MAPS).map(([i,m])=>[i,m.name,m.time,m.weather]))))'],capture_output=True,encoding='utf8').stdout)
T=dict(dawn='świt',morning='ranek',noon='południe',afternoon='popołudnie',sunset='zachód',dusk='zmierzch',night='noc')
W=dict(clear='pogodnie',overcast='pochmurno',fog='mgła',lightSnow='prószy śnieg',heavySnow='gęsty śnieg',blizzard='zawieja',dust='pył na wietrze',heat='drżące powietrze')
f=ImageFont.truetype('arial.ttf',15); C=2; w=672+336+12; h=304+24; R=-(-len(m)//C)
o=Image.new('RGB',(C*w,R*h),'#14110e'); d=ImageDraw.Draw(o)
for k,(i,n,t,we) in enumerate(m):
    x,y=k%C*w,k//C*h
    d.text((x+4,y+4),f'{n} · {T[t]} · {W[we]}',fill='white',font=f)
    o.paste(Image.open(D+f'shots/pc-{i}-fight-1700.png').convert('RGB'),(x,y+24)); o.paste(Image.open(D+f'shots/phone-{i}-fight-1700.png').convert('RGB'),(x+676,y+24))
o.save(D+'slice-26-maps.png'); print(o.size)
