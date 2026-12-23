path = "tests/sim/reference-programs.mjs"
text = open(path, encoding="utf-8", newline="").read()
def sub(old, new):
    global text
    assert text.count(old) == 1, old
    text = text.replace(old, new)

sub("""/**
 * The group of a program that makes bandages: while it holds none it makes one from two pieces of
 * moss, gathers the moss, and walks to moss it knows.
 */""", """/**
 * The group of a program that makes bandages to bring out: while it holds fewer than three, the count
 * its list „Wynieś” brings, it makes one from two pieces of moss, gathers the moss, and walks to moss it
 * knows.
 */""")
sub(""" * For Las — wyręb II: `forestClearcutMaker` that dresses below 70 health with a bandage and, while it
 * holds none, makes one from the moss of the map, gathering the moss and walking to moss it knows. It""", """ * For Las — wyręb II: `forestClearcutMaker` that dresses below 70 health with a bandage and, while it
 * holds fewer than three, makes one from the moss of the map, gathering the moss and walking to moss it
 * knows. It""")
start = text.index("/**\n * For Zbocze, with „nosidło ze skóry” on „Plecy”")
end = text.index("export const slopeStoneCarrier = stoneCarrier();")
sub(text[start:end], """/**
 * For Zbocze, with „nosidło ze skóry” on „Plecy”, which raises the height of the backpack (D-64): the
 * program that lives with „Otul” and no campfire, fights as `wastelandDenFight` does, dresses below 90
 * health with a bandage, so after each bite of a wolf, and gathers stone up to ten, keeping them to the
 * end. While it holds fewer than ten stones it throws the loot of a wolf out with „Wyrzuć — skóra wilka”
 * and „Wyrzuć — kieł wilka”, so that the loot leaves room for the stones. It makes nothing and brings no
 * club out. It takes five berries, two sticks and three bandages from the chest, the bandages those that
 * the program of Las — wyręb II brings out, keeps five berries and brings stone out. Its dressing grows
 * „Opatrywanie małych ran”, whose practice the balance instrument pays into the character of the maps
 * after it, which buys „Ucisk” for Las — matecznik, and its stock takes the bandages from the runs of
 * Las — wyręb II, so that a fed attempt of Zbocze II brings stone and bandages together (D-438, D-477).
 */
""")
start = text.index("/**\n * The program of Zbocze that carries stone, written once")
end = text.index("function stoneCarrier() {")
sub(text[start:end], """/**
 * The program of Zbocze that carries stone, written once for `slopeStoneCarrier` and for the program of
 * Zbocze II.
 */
""")
start = text.index("/**\n * For Zbocze II: `slopeStoneCarrier` that takes three bandages")
end = text.index("export const slopeBandages = stoneCarrier();")
sub(text[start:end], """/**
 * For Zbocze II: the same rules as `slopeStoneCarrier`, under the identifier the program of Zbocze II
 * holds in the measurement.
 */
""")
open(path, "w", encoding="utf-8", newline="").write(text)
