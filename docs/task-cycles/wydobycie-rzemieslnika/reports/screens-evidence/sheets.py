import base64, io, pathlib
from PIL import Image
S = pathlib.Path('.runs/screens/shots')
def uri(im):
    b = io.BytesIO(); im.save(b, 'PNG'); return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()
def img(im, k):
    return f'<img src="{uri(im)}" width="{im.width*k}" height="{im.height*k}">'
def crop(name, box):
    return Image.open(S / name).convert('RGBA').crop(box)
def sprite(p):
    return Image.open(p).convert('RGBA')
CSS = '<style>body{margin:0;background:#171411;color:#f4f4f5;font:16px "Segoe UI",sans-serif}#s{display:inline-block;padding:20px}h1{font-size:22px;margin:0 0 4px}p{margin:0 0 14px;color:#c9c4bd;max-width:900px}table{border-collapse:separate;border-spacing:10px}th{font-size:18px;text-align:center}td{text-align:center;vertical-align:middle}td.l{text-align:left;color:#c9c4bd;font-size:15px;max-width:170px}img{image-rendering:pixelated;display:inline-block}.g{background:#b9bdd9;padding:10px;border-radius:6px}.d{background:#26211c;padding:10px;border-radius:6px}</style>'
def page(name, body):
    pathlib.Path(f'.runs/screens/{name}.html').write_text(f'<!doctype html><meta charset="utf-8">{CSS}<div id="s">{body}</div>', encoding='utf-8')

# (a) held pickaxe
a = sprite('assets/sprites/held-pickaxe.png'); b = sprite('assets/sprite-variants/things/held-pickaxe/B/picture.png')
rows = f'<tr><td class="l">obrazek, powiększony 10 razy (dwie klatki: prosta i ukośna)</td><td><span class="g" style="display:inline-block">{img(a,10)}</span></td><td><span class="g" style="display:inline-block">{img(b,10)}</span></td></tr>'
for lab, f, box in [('w ręce, postój', 'e-idle', (130,270,205,340)), ('w ręce, „Odłup” i „Rozłup” (dwie klatki ruchu)', 'e-chip', (70,268,250,335))]:
    rows += f'<tr><td class="l">{lab}</td><td>{img(crop(f+"-A.png",box),3 if f=="e-chip" else 4)}</td><td>{img(crop(f+"-B.png",box),3 if f=="e-chip" else 4)}</td></tr>'
page('sheet-pickaxe', f'<h1>Kilof w ręce</h1><p>Do wyboru: rysunek zastępczy, który stoi w grze, i druga propozycja.</p><table><tr><th></th><th>w grze</th><th>druga propozycja</th></tr>{rows}</table>')

# (b) ore
ps = ['assets/sprites/ore.png', 'assets/sprite-variants/things/ore/A/picture.png', 'assets/sprite-variants/things/ore/B/picture.png']
r1 = ''.join(f'<td><span class="g" style="display:inline-block">{img(sprite(p),14)}</span></td>' for p in ps)
r2 = ''.join(f'<td>{img(crop("e-ore-A.png",(100+dx,285,170+dx,335)),4)}</td>' for dx in (0,336,672))
page('sheet-ore', f'<h1>Skała z rudą na scenie</h1><p>Do wyboru: rysunek zastępczy, który stoi w grze, i dwie inne propozycje (na stronie przeglądu rysunków: A i B).</p><table><tr><th></th><th>w grze</th><th>druga propozycja</th><th>trzecia propozycja</th></tr><tr><td class="l">obrazek, powiększony 14 razy</td>{r1}</tr><tr><td class="l">na scenie żlebu</td>{r2}</tr></table>')

# (c) icons
def svg(p):
    return 'data:image/svg+xml;base64,' + base64.b64encode(pathlib.Path(p).read_bytes()).decode()
R = '.runs/task-cycles/wydobycie-rzemieslnika/icons/'
rows = ''
for lab, cur, ct, alt, at in [
    ('ruda', 'ore', 'Ore icon, Faithtoken', 'stone-pile', 'Delapouite'),
    ('kilof', 'mining', 'Mining icon, Lorc', 'stone-crafting', 'Lorc'),
    ('osełka', 'stone-block', 'Stone block icon, Lorc', 'stone-wheel', 'Delapouite'),
    ('„Odłup”', 'chisel', 'Chisel icon, Delapouite', 'edge-crack', 'Lorc'),
    ('„Rozłup”', 'hammer-break', 'Hammer break icon, Delapouite', 'hammer-drop', 'Lorc')]:
    cells = ''
    for p, note in [(f'assets/icons/{cur}.svg', f'{cur} · {ct}'), (R+alt+'.svg', f'{alt} · {at}')]:
        u = svg(p)
        cells += f'<td><span class="d" style="display:inline-block;min-width:240px"><img style="image-rendering:auto" src="{u}" width="96" height="96"> &nbsp; <img style="image-rendering:auto" src="{u}" width="24" height="24"><br><small>{note}</small></span></td>'
    rows += f'<tr><td class="l">{lab}</td>{cells}</tr>'
page('sheet-icons', f'<h1>Ikony</h1><p>Każda ikona duża (96 px) i w wielkości z gry (24 px). Wszystkie z game-icons.net.</p><table><tr><th></th><th>w grze</th><th>druga propozycja</th></tr>{rows}</table>')
