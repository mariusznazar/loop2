"""Checks the value of --hint: its conversion from oklch, its hue distance to the signal colours and
backgrounds, and its contrast ratios against the roles of tokens.css. Writes ASCII to stdout."""

import colorsys
import math
import re
import sys

tokens_path = sys.argv[1]
text = open(tokens_path, encoding="utf-8").read()
values = dict(re.findall(r"--([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})", text))


def oklch_to_srgb(l, c, h):
    a = c * math.cos(math.radians(h))
    b = c * math.sin(math.radians(h))
    l_ = l + 0.3963377774 * a + 0.2158037573 * b
    m_ = l - 0.1055613458 * a - 0.0638541728 * b
    s_ = l - 0.0894841775 * a - 1.2914855480 * b
    lc, mc, sc = l_**3, m_**3, s_**3
    r = 4.0767416621 * lc - 3.3077115913 * mc + 0.2309699292 * sc
    g = -1.2684380046 * lc + 2.6097574011 * mc - 0.3413193965 * sc
    bl = -0.0041960863 * lc - 0.7034186147 * mc + 1.7076147010 * sc

    def gamma(x):
        x = min(max(x, 0.0), 1.0)
        return 12.92 * x if x <= 0.0031308 else 1.055 * x ** (1 / 2.4) - 0.055

    return "#" + "".join(f"{round(gamma(v) * 255):02x}" for v in (r, g, bl))


def lum(hexv):
    rgb = [int(hexv[i : i + 2], 16) / 255 for i in (1, 3, 5)]
    lin = [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in rgb]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def ratio(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def hue(hexv):
    rgb = [int(hexv[i : i + 2], 16) / 255 for i in (1, 3, 5)]
    return colorsys.rgb_to_hsv(*rgb)[0] * 360


print("oklch(29.3% 0.136 325.661) ->", oklch_to_srgb(0.293, 0.136, 325.661))
hint = values["hint"]
print("hint", hint, "hue", round(hue(hint), 1))
for name in ["positive", "warning", "danger", "discovery", "player-change", "selected", "rule-winning", "rule-running", "page", "panel", "highlight"]:
    if name in values:
        d = abs(hue(hint) - hue(values[name]))
        d = min(d, 360 - d)
        print(name, values[name], "hue", round(hue(values[name]), 1), "dist", round(d, 1))
for name in ["text-strong", "text", "text-secondary", "text-label", "positive", "warning", "danger", "discovery", "player-change", "control-border", "focus", "window-frame"]:
    print("ratio", name, "on hint", round(ratio(values[name], hint), 2))
