"""Invariant design-token-contrast: In `src/browser/tokens.css`, each of `text-strong`, `text`,
`text-secondary`, `text-label`, `positive`, `warning`, `danger`, `discovery`, `player-change` and
`running` has a contrast ratio of at least 4.5:1 against each of `page`, `panel`, `highlight`,
`rule-winning` and `rule-running`, and against `bracket`, the background of a bracket of a condition, `accent` has at least 4.5:1 against each of `page`, `panel` and
`highlight`, `on-accent` has at least 4.5:1 against `accent` and against `selected`,
`control-border` and `focus` have at least 3:1
against each of those five backgrounds, `focus` also against `bracket`, and `bracket-border`, the frame of a bracket,
has at least 3:1 against `bracket`, `highlight` and `panel`,
`character` has at least 3:1 against `tile-revealed` and against `tile-hidden`, `tile-revealed`
has at least 3:1 against `tile-hidden`, the role of each land of a journey, `tile-forest`,
`tile-wasteland` and `tile-dead-zone`, has at least 3:1 against `tile-hidden`, `character` has at
least 3:1 against that role,
`text-disabled`, the track of the bar of practice of a tree on the screen Postać, has at least 2:1
against each of `page`, `panel` and `highlight`, the backgrounds it stands on, `text-secondary`, the
knob of a switch of a setting that is off, has at least 3:1 against `text-disabled`, its track, `positive`, `satiety-fill` and
`text-strong`, the fills of the bars of the body row, have at least 3:1 against `highlight`, their
track, each of `chill-zone`, `safe-zone` and `danger`, the zones of the scale of temperature, and
`warming-frame` has at least 3:1 against `panel`, `scale-marker` has at least 3:1 against each
of `chill-zone`, `safe-zone` and `danger`, and `discovery`, the frame of the plaque of a discovery,
has at least 3:1 against each of `plate-move`, `plate-fire`, `plate-combat`, `plate-crafting` and
`plate-spells`, the plates that fill the plaque, `text-strong`, the name of a variable of a function,
has at least 4.5:1 against `variable-field`, `variable-place`, the underline of a place that can
become a variable, has at least 3:1 against each of `page`, `panel` and `highlight`, each ratio computed from the values of those roles as
WCAG 2.2 defines the contrast ratio.

The file is read from the working tree as text; nothing is built, rendered or computed by the
cascade.

Reading of the sentence:
- the value of a role: the value of the custom property `--<role>` declared in the file, its
  comments left out; each role named above is declared exactly once, and its value is a
  six-digit hexadecimal colour `#rrggbb` — a role missing, declared twice or holding anything
  else cannot be shown to keep its pairs, and is flagged;
- the pairs and thresholds are written out below as the sentence lists them; `text-disabled` is
  a foreground in three of them alone, against `page`, `panel` and `highlight` at 2:1, pairs of
  its own: no threshold of the text roles and no 3:1 holds it there, and it is held against no
  other background; as the track of a switch it carries the knob, `text-secondary`, at 3:1;
- the pairs of the body row are held at full opacity, the values as the file holds them: the dim
  phase of the alarm's pulse, which D-42 exempts, is no pair, and two zones of the scale are no
  pair either, since a gap in `panel` stands between them (D-42); `positive`, `text-strong` and
  `danger` keep their pairs of 4.5:1 besides, which hold more than 3:1;
- the contrast ratio is computed by the definitions the environment fact `wcag-contrast-ratio`
  quotes from WCAG 2.2 — (L1 + 0.05) / (L2 + 0.05) with L1 the lighter and L2 the darker relative
  luminance, L = 0.2126 R + 0.7152 G + 0.0722 B, each component q = c / 255 taken as q / 12.92
  where q <= 0.04045 and ((q + 0.055) / 1.055) ^ 2.4 otherwise — and compared unrounded: "at
  least" 4.5 means a ratio of 4.5 or more.

Covers: every pair of the sentence on the file's values; and controls: the ratio of hand-checked
colour pairs (black on white 21, mid grey #808080 on white 3.949 and on black 5.317, #a0a0a0 on
white 2.615, a dark grey on black through the linear branch 1.061), made-up token text whose pairs
all pass, with `text-disabled` at 2.817:1 on every background, above its floor and below 3:1, the
knob of a switch at 4.099:1 on it, and
the marker of the scale in white at 3.949:1 on each zone in mid grey, and made-up token text failing
each kind of pair, the knob's at 1.888:1 on its track, the track's at 1.846:1 on `panel` and at 1.925:1 on `page` and on `highlight`, a fill of the body row at 1.846:1 on its
track, the name of a variable at 3.949:1 on its field, the underline of a place at 2.817:1 on each
of its backgrounds, each land at 1:1 on `tile-hidden` and `character` at 1:1 on each land, a zone and the warming frame at 1.846:1 on `panel`, the frame of a discovery at 1:1 on a plate, the marker at 1:1 on a zone and the frame
of the window at 1.846:1 on `panel` and on `rule-winning` among them, missing a role, a role of the
body row among them, declaring one only inside a comment, declaring one twice and giving one a value
that is no `#rrggbb`.

Does NOT cover: colours that touch on a screen without being a pair of the sentence, the bar of
a program rule (`condition-unmet`) among them, which has no threshold, and two zones of the scale
of temperature, which a gap keeps apart; the opacity of the dim phase of the alarm's pulse; text
sizes; whether a style uses the roles where their meaning asks for them (review).
"""

import os
import re
import unittest

import loop2_invariant_support as support

TOKEN_FILE = "src/browser/tokens.css"

BACKGROUNDS = ("page", "panel", "highlight", "rule-winning", "rule-running")
# The background of a bracket of a condition (D-40) and the frame of a bracket, which stands on it,
# on `highlight` and on `panel` (D-40, D-42).
BRACKET_BACKGROUND = "bracket"
BRACKET_FRAME = "bracket-border"
BRACKET_FRAME_BACKGROUNDS = (BRACKET_BACKGROUND, "highlight", "panel")
# The backgrounds on which `accent` stands as text (D-42).
ACCENT_BACKGROUNDS = ("page", "panel", "highlight")
TEXT_ROLES = (
    "text-strong",
    "text",
    "text-secondary",
    "text-label",
    "positive",
    "warning",
    "danger",
    "discovery",
    "player-change",
    "running",
)
TEXT_THRESHOLD = 4.5
NON_TEXT_THRESHOLD = 3.0
TRACK_THRESHOLD = 2.0
# The backgrounds the track of the bar of practice of a tree stands on: `page` in the content of a
# tab of Postać, which has no card, `panel`, and `highlight` while the pointer is over its row.
TRACK_BACKGROUNDS = ("page", "panel", "highlight")

# The body row: the fills of its bars on their track, and the zones of its scale of temperature.
BODY_ROW_FILLS = ("positive", "satiety-fill", "text-strong")
BODY_ROW_TRACK = "highlight"
TEMPERATURE_ZONES = ("chill-zone", "safe-zone", "danger")

# The lands of a journey, whose colour a known tile of its drawing takes (D-41, D-42).
LAND_ROLES = ("tile-forest", "tile-wasteland", "tile-dead-zone")

# The plates of the kinds of action, each of which fills the plaque of a discovery (D-322, D-40).
ACTION_PLATES = ("plate-move", "plate-fire", "plate-combat", "plate-crafting", "plate-spells")

# The name of a variable on its field, and the underline of a place that can become a variable
# on the backgrounds it stands on (D-42, D-1208).
VARIABLE_FIELD = "variable-field"
VARIABLE_PLACE = "variable-place"
VARIABLE_PLACE_BACKGROUNDS = ("page", "panel", "highlight")

# The circle of a map the search does not find: each of these roles mixed with the panel at the
# share the file gives, which stands against the panel at 4.5:1 or more (D-42, D-325, D-331, D-1014).
DIMMED_SHARE = "dimmed-circle-share"
DIMMED_ROLES = ("accent", "positive", "text-secondary")
DIMMED_BACKGROUND = "panel"
SHARE = re.compile(r"0(?:\.\d+)?|1(?:\.0+)?")

# (foreground, background, least ratio), as the invariant's sentence lists them.
PAIRS = tuple(
    [(role, background, TEXT_THRESHOLD) for role in TEXT_ROLES for background in BACKGROUNDS]
    + [
        (role, background, TEXT_THRESHOLD)
        for role in ("accent",)
        for background in ACCENT_BACKGROUNDS
    ]
    + [("on-accent", "accent", TEXT_THRESHOLD), ("on-accent", "selected", TEXT_THRESHOLD)]
    + [(role, BRACKET_BACKGROUND, TEXT_THRESHOLD) for role in TEXT_ROLES]
    + [("focus", BRACKET_BACKGROUND, NON_TEXT_THRESHOLD)]
    + [(BRACKET_FRAME, background, NON_TEXT_THRESHOLD) for background in BRACKET_FRAME_BACKGROUNDS]
    + [
        (role, background, NON_TEXT_THRESHOLD)
        for role in ("control-border", "focus")
        for background in BACKGROUNDS
    ]
    + [
        ("character", "tile-revealed", NON_TEXT_THRESHOLD),
        ("character", "tile-hidden", NON_TEXT_THRESHOLD),
        ("tile-revealed", "tile-hidden", NON_TEXT_THRESHOLD),
    ]
    + [(land, "tile-hidden", NON_TEXT_THRESHOLD) for land in LAND_ROLES]
    + [("character", land, NON_TEXT_THRESHOLD) for land in LAND_ROLES]
    + [("text-disabled", background, TRACK_THRESHOLD) for background in TRACK_BACKGROUNDS]
    # The knob of a switch of a setting that is off, on its track.
    + [("text-secondary", "text-disabled", NON_TEXT_THRESHOLD)]
    + [(fill, BODY_ROW_TRACK, NON_TEXT_THRESHOLD) for fill in BODY_ROW_FILLS]
    + [(role, "panel", NON_TEXT_THRESHOLD) for role in (*TEMPERATURE_ZONES, "warming-frame")]
    + [("scale-marker", zone, NON_TEXT_THRESHOLD) for zone in TEMPERATURE_ZONES]
    # The frame of the plaque of a discovery on the plate that fills the plaque.
    + [("discovery", plate, NON_TEXT_THRESHOLD) for plate in ACTION_PLATES]
    + [("text-strong", VARIABLE_FIELD, TEXT_THRESHOLD)]
    + [
        (VARIABLE_PLACE, background, NON_TEXT_THRESHOLD)
        for background in VARIABLE_PLACE_BACKGROUNDS
    ]
)
ROLES = tuple(dict.fromkeys(role for pair in PAIRS for role in pair[:2]))

# The constants of WCAG 2.2's definitions, as the environment fact wcag-contrast-ratio quotes them.
LUMINANCE_WEIGHTS = (0.2126, 0.7152, 0.0722)
LINEAR_LIMIT = 0.04045
LINEAR_DIVISOR = 12.92
GAMMA_OFFSET = 0.055
GAMMA_DIVISOR = 1.055
GAMMA = 2.4
RATIO_OFFSET = 0.05

COMMENT = re.compile(r"/\*.*?\*/", re.S)
HEX_COLOUR = re.compile(r"#[0-9a-fA-F]{6}")


def channels(colour):
    return tuple(int(colour[start : start + 2], 16) for start in (1, 3, 5))


def luminance_of(channel_values):
    luminance = 0.0
    for weight, value in zip(LUMINANCE_WEIGHTS, channel_values, strict=True):
        q = value / 255
        linear = (
            q / LINEAR_DIVISOR
            if q <= LINEAR_LIMIT
            else ((q + GAMMA_OFFSET) / GAMMA_DIVISOR) ** GAMMA
        )
        luminance += weight * linear
    return luminance


def relative_luminance(colour):
    return luminance_of(channels(colour))


def ratio_of_luminances(first, second):
    lighter, darker = sorted((first, second), reverse=True)
    return (lighter + RATIO_OFFSET) / (darker + RATIO_OFFSET)


def contrast_ratio(first, second):
    return ratio_of_luminances(relative_luminance(first), relative_luminance(second))


def role_values(text):
    """({role: value} of the roles read, [what could not be read])."""
    code = COMMENT.sub(" ", text)
    values, problems = {}, []
    for role in ROLES:
        declared = re.findall(r"(?<![\w-])--" + re.escape(role) + r"\s*:([^;}]*)", code)
        if len(declared) != 1:
            problems.append(f"--{role} is declared {len(declared)} times, not once")
            continue
        value = declared[0].strip()
        if not HEX_COLOUR.fullmatch(value):
            problems.append(f"--{role} holds {value!r}, not a colour #rrggbb")
            continue
        values[role] = value
    return values, problems


def share_value(text):
    """(the share the file gives the dimmed circle or None, [what could not be read])."""
    code = COMMENT.sub(" ", text)
    declared = re.findall(r"(?<![\w-])--" + re.escape(DIMMED_SHARE) + r"\s*:([^;}]*)", code)
    if len(declared) != 1:
        return None, [f"--{DIMMED_SHARE} is declared {len(declared)} times, not once"]
    value = declared[0].strip()
    if not SHARE.fullmatch(value):
        return None, [f"--{DIMMED_SHARE} holds {value!r}, not a share from 0 to 1"]
    return float(value), []


def dimmed_findings(text):
    """The pairs of the dimmed circle: each role of DIMMED_ROLES mixed with the panel at the file's share."""
    values, _ = role_values(text)
    share, found = share_value(text)
    if share is None or any(role not in values for role in (*DIMMED_ROLES, DIMMED_BACKGROUND)):
        return found
    panel = channels(values[DIMMED_BACKGROUND])
    panel_luminance = relative_luminance(values[DIMMED_BACKGROUND])
    for role in DIMMED_ROLES:
        # No rounding: each channel is the share of the role's channel and the rest of the panel's.
        mixed = tuple(
            share * role_channel + (1 - share) * panel_channel
            for role_channel, panel_channel in zip(channels(values[role]), panel, strict=True)
        )
        ratio = ratio_of_luminances(luminance_of(mixed), panel_luminance)
        if ratio < TEXT_THRESHOLD:
            found.append(
                f"--{role} at share {share} mixed with --{DIMMED_BACKGROUND} "
                f"{values[DIMMED_BACKGROUND]}: {ratio:.3f}:1, less than {TEXT_THRESHOLD}:1"
            )
    return found


def findings(text):
    values, found = role_values(text)
    for foreground, background, least in PAIRS:
        if foreground in values and background in values:
            ratio = contrast_ratio(values[foreground], values[background])
            if ratio < least:
                found.append(
                    f"--{foreground} {values[foreground]} on --{background} "
                    f"{values[background]}: {ratio:.3f}:1, less than {least}:1"
                )
    return found + dimmed_findings(text)


def share_text(share):
    return f":root {{\n  --{DIMMED_SHARE}: {share}; /* Source: made up */\n}}\n"


def tokens(values):
    lines = [f"  --{role}: {value}; /* Source: made up */" for role, value in values.items()]
    return ":root {\n" + "\n".join(lines) + "\n}\n"


# Made-up values whose pairs all pass: #808080 is 5.317:1 on black and 3.949:1 on white.
PASSING = {
    "page": "#000000",
    "panel": "#000000",
    "highlight": "#000000",
    "rule-winning": "#000000",
    "rule-running": "#000000",
    **dict.fromkeys(TEXT_ROLES, "#808080"),
    "accent": "#808080",
    "on-accent": "#000000",
    # #808080 is 5.317:1 under black, the text on `selected` among the pairs of on-accent.
    "selected": "#808080",
    # 2.817:1 on black: above the track's floor, below the thresholds of the text roles and of 3:1.
    "text-disabled": "#555555",
    # 4.099:1 on that track, the knob of a switch.
    "text-secondary": "#c0c0c0",
    "control-border": "#808080",
    "focus": "#808080",
    # Black is the background of a bracket, as of the other backgrounds; #808080 stands 5.317:1 on it.
    BRACKET_BACKGROUND: "#000000",
    BRACKET_FRAME: "#808080",
    "tile-hidden": "#000000",
    "tile-revealed": "#ffffff",
    "character": "#808080",
    # White: 21:1 on the black of tile-hidden, and #808080 is 3.949:1 on it.
    **dict.fromkeys(LAND_ROLES, "#ffffff"),
    "satiety-fill": "#808080",
    "chill-zone": "#808080",
    "safe-zone": "#808080",
    "warming-frame": "#808080",
    # 3.949:1 on each zone in mid grey, `danger` among them.
    "scale-marker": "#ffffff",
    **dict.fromkeys(ACTION_PLATES, "#000000"),
    VARIABLE_FIELD: "#000000",
    VARIABLE_PLACE: "#808080",
    # At a share of 1 the circle is the role itself: #808080 is 5.317:1 on black.
    DIMMED_SHARE: "1",
}


def changed(values):
    return tokens({**PASSING, **values})


def without(role):
    return tokens({r: v for r, v in PASSING.items() if r != role})


WHITE_BACKGROUNDS = {
    "page": "#ffffff",
    "panel": "#ffffff",
    "highlight": "#ffffff",
    "rule-winning": "#ffffff",
    "rule-running": "#ffffff",
    **dict.fromkeys(TEXT_ROLES, "#000000"),
    "focus": "#000000",
}

# Made-up token text, and a part of the finding it must give.
FLAGGED = {
    "text roles at 3.949:1 on page": (changed({"page": "#ffffff"}), "on --page #ffffff"),
    "text roles at 3.949:1 on highlight": (
        changed({"highlight": "#ffffff"}),
        "on --highlight #ffffff",
    ),
    "text roles at 3.949:1 on rule-winning": (
        changed({"rule-winning": "#ffffff"}),
        "on --rule-winning #ffffff",
    ),
    "text roles at 3.949:1 on rule-running": (
        changed({"rule-running": "#ffffff"}),
        "on --rule-running #ffffff",
    ),
    "accent at 3.949:1 on highlight": (
        changed({"highlight": "#ffffff"}),
        "--accent #808080 on --highlight #ffffff",
    ),
    "on-accent at 1:1 on accent": (
        changed({"accent": "#808080", "on-accent": "#808080"}),
        "--on-accent #808080 on --accent #808080",
    ),
    "control-border at 1:1 on panel": (
        changed({"panel": "#808080", **dict.fromkeys(TEXT_ROLES, "#ffffff")}),
        "--control-border #808080 on --panel #808080",
    ),
    "focus at 1:1 on page": (
        changed({"page": "#808080", **dict.fromkeys(TEXT_ROLES, "#ffffff")}),
        "--focus #808080 on --page #808080",
    ),
    "the frame of a block over the screen at 1.846:1 on panel": (
        changed({"accent": "#3a3a3a"}),
        "--accent #3a3a3a on --panel",
    ),
    "a signal colour at 1:1 on rule-running": (
        changed({"rule-running": "#808080", "warning": "#808080"}),
        "--warning #808080 on --rule-running",
    ),
    "control-border at 1:1 on rule-winning": (
        changed({"rule-winning": "#808080", **dict.fromkeys(TEXT_ROLES, "#ffffff")}),
        "--control-border #808080 on --rule-winning",
    ),
    "focus at 1:1 on rule-running": (
        changed({"rule-running": "#808080", **dict.fromkeys(TEXT_ROLES, "#ffffff")}),
        "--focus #808080 on --rule-running",
    ),
    "a role of a new background missing": (
        without("rule-winning"),
        "--rule-winning is declared 0 times",
    ),
    "the role accent missing": (without("accent"), "--accent is declared 0 times"),
    "the role running missing": (without("running"), "--running is declared 0 times"),
    "running at 1:1 on panel": (
        changed({"running": "#808080", "panel": "#808080"}),
        "--running #808080 on --panel #808080",
    ),
    "on-accent at 1:1 on selected": (
        changed({"selected": "#000000", "on-accent": "#000000"}),
        "--on-accent #000000 on --selected #000000",
    ),
    "a signal colour at 1:1 on panel": (
        changed({"player-change": "#000000"}),
        "--player-change #000000 on --panel",
    ),
    "control-border at 2.615:1": (
        changed({**WHITE_BACKGROUNDS, "control-border": "#a0a0a0"}),
        "--control-border #a0a0a0 on --page",
    ),
    "focus at 1:1 on panel": (changed({"focus": "#000000"}), "--focus #000000 on --panel"),
    "character at 1:1 on tile-hidden": (
        changed({"character": "#000000"}),
        "--character #000000 on --tile-hidden",
    ),
    "character at 1:1 on tile-revealed": (
        changed({"character": "#ffffff"}),
        "--character #ffffff on --tile-revealed",
    ),
    "tile-revealed at 1:1 against tile-hidden": (
        changed({"tile-revealed": "#000000", "character": "#ffffff"}),
        "--tile-revealed #000000 on --tile-hidden",
    ),
    **{
        f"{land} at 1:1 against tile-hidden": (
            changed({land: "#000000"}),
            f"--{land} #000000 on --tile-hidden",
        )
        for land in LAND_ROLES
    },
    **{
        f"character at 1:1 on {land}": (
            changed({land: "#808080"}),
            f"--character #808080 on --{land} #808080",
        )
        for land in LAND_ROLES
    },
    "the knob of a switch at 1.888:1 on its track": (
        changed({"text-secondary": "#808080"}),
        "--text-secondary #808080 on --text-disabled #555555",
    ),
    "the track of the practice bar at 1.846:1 on panel": (
        changed({"text-disabled": "#3a3a3a"}),
        "--text-disabled #3a3a3a on --panel",
    ),
    # The content of a tab of Postać stands on no card, so the track touches `page` there.
    "the track of the practice bar at 1.925:1 on page": (
        changed({"page": "#2a2a2a"}),
        "--text-disabled #555555 on --page",
    ),
    # The row of a tree takes `highlight` under the pointer, so the track touches it there.
    "the track of the practice bar at 1.925:1 on highlight": (
        changed({"highlight": "#2a2a2a"}),
        "--text-disabled #555555 on --highlight",
    ),
    "a fill of the body row at 1.846:1 on its track": (
        changed({"satiety-fill": "#3a3a3a"}),
        "--satiety-fill #3a3a3a on --highlight",
    ),
    "a zone of the scale at 1.846:1 on panel": (
        changed({"chill-zone": "#3a3a3a"}),
        "--chill-zone #3a3a3a on --panel",
    ),
    "the warming frame at 1.846:1 on panel": (
        changed({"warming-frame": "#3a3a3a"}),
        "--warming-frame #3a3a3a on --panel",
    ),
    "the marker of the scale at 1:1 on the safe zone": (
        changed({"scale-marker": "#808080"}),
        "--scale-marker #808080 on --safe-zone",
    ),
    "the frame of a discovery at 1:1 on a plate": (
        changed({"plate-spells": "#808080"}),
        "--discovery #808080 on --plate-spells #808080",
    ),
    "the name of a variable at 3.949:1 on its field": (
        changed({VARIABLE_FIELD: "#ffffff"}),
        f"--text-strong #808080 on --{VARIABLE_FIELD} #ffffff",
    ),
    # #555555 is 2.817:1 on black: below 3:1, above the floor of the track.
    **{
        f"the underline of a place at 2.817:1 on {background}": (
            changed({VARIABLE_PLACE: "#555555"}),
            f"--{VARIABLE_PLACE} #555555 on --{background} #000000",
        )
        for background in VARIABLE_PLACE_BACKGROUNDS
    },
    "a role of the body row missing": (
        without("scale-marker"),
        "--scale-marker is declared 0 times",
    ),
    "a role missing": (without("text-label"), "--text-label is declared 0 times"),
    "a role only inside a comment": (
        without("warning") + "/* :root { --warning: #808080; } */\n",
        "--warning is declared 0 times",
    ),
    "a role declared twice": (
        changed({}) + ":root {\n  --danger: #808080;\n}\n",
        "--danger is declared 2 times",
    ),
    "a role written as #rgb": (changed({"discovery": "#888"}), "--discovery holds '#888'"),
    "a role written as var()": (changed({"text": "var(--other)"}), "--text holds 'var(--other)'"),
    "text roles at 3.949:1 on bracket": (
        changed({BRACKET_BACKGROUND: "#ffffff"}),
        f"on --{BRACKET_BACKGROUND} #ffffff",
    ),
    "the frame of a bracket at 1:1 on bracket": (
        changed({BRACKET_BACKGROUND: "#808080"}),
        f"--{BRACKET_FRAME} #808080 on --{BRACKET_BACKGROUND} #808080",
    ),
}


class DesignTokenContrast(unittest.TestCase):
    def test_token_file_keeps_every_pair(self):
        # invariant: design-token-contrast
        # decision: D-48 "In the file of design tokens of the browser view, each role of its styleguide's table of roles is the custom property `--<role>`"
        path = os.path.join(support.ROOT, *TOKEN_FILE.split("/"))
        self.assertTrue(os.path.isfile(path), f"{TOKEN_FILE} does not exist")
        self.assertEqual(findings(support.read_text(path)), [])

    def test_dimmed_circle_keeps_its_pair(self):
        # invariant: design-token-contrast
        path = os.path.join(support.ROOT, *TOKEN_FILE.split("/"))
        self.assertEqual(dimmed_findings(support.read_text(path)), [])

    def test_control_dimmed_circle_at_its_share_and_below(self):
        # invariant: design-token-contrast
        # Panel #1c1814 with positive #00bc7d: 4.965:1 at a share of 0.8 and 4.077:1 at 0.7,
        # computed by the formula of the invariant (WCAG 2.2 relative luminance, unrounded).
        roles = {
            "accent": "#ffffff",
            "positive": "#00bc7d",
            "text-secondary": "#ffffff",
            "panel": "#1c1814",
        }
        self.assertEqual(dimmed_findings(tokens(roles) + share_text(0.8)), [])
        found = dimmed_findings(tokens(roles) + share_text(0.7))
        self.assertEqual(len(found), 1, found)
        self.assertIn("--positive", found[0])
        self.assertIn("4.077:1", found[0])

    def test_control_ratios_of_hand_checked_pairs(self):
        # invariant: design-token-contrast
        self.assertAlmostEqual(contrast_ratio("#000000", "#ffffff"), 21.0, places=9)
        self.assertAlmostEqual(contrast_ratio("#ffffff", "#000000"), 21.0, places=9)
        self.assertAlmostEqual(contrast_ratio("#123456", "#123456"), 1.0, places=9)
        self.assertAlmostEqual(contrast_ratio("#808080", "#ffffff"), 3.949, delta=0.001)
        self.assertAlmostEqual(contrast_ratio("#808080", "#000000"), 5.317, delta=0.001)
        self.assertAlmostEqual(contrast_ratio("#a0a0a0", "#ffffff"), 2.615, delta=0.001)
        # 10 / 255 = 0.0392 lies below 0.04045: 0.0392 / 12.92 = 0.003035, (0.053035) / 0.05.
        self.assertAlmostEqual(contrast_ratio("#0a0a0a", "#000000"), 1.0607, delta=0.0001)

    def test_control_made_up_tokens(self):
        # invariant: design-token-contrast
        self.assertEqual(findings(changed({})), [], "passing made-up tokens are flagged")
        for name, (text, expected) in FLAGGED.items():
            with self.subTest(case=name):
                found = findings(text)
                self.assertTrue(
                    any(expected in f for f in found),
                    f"the check does not flag {name} as {expected!r}: {found}",
                )


if __name__ == "__main__":
    unittest.main()
