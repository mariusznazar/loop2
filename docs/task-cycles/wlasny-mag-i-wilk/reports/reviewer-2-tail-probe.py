# Run in the root of the worktree: python -B <this file>
# For each frame of the three own wolves: rows of the figure standing on the last column of the frame, and the colours there.
from PIL import Image
for v in '123':
    for m in ('idle', 'run', 'bite', 'death'):
        i = Image.open(f'assets/sprite-variants/creatures/wolf/{v}/{m}.png').convert('RGBA')
        r = []
        for f in range(i.width // 64):
            c = [i.getpixel((f * 64 + 63, y)) for y in range(32)]
            c = [p for p in c if p[3]]
            r.append((len(c), len(set(c))))
        print(v, m, r)
