"""Probe: the page's refusal of "?" is taken out of a throwaway copy, and the new case is run on it."""
import os, sys
sys.path.insert(0, os.path.join(os.getcwd(), "tests", "invariants"))
import test_application_build_drawings as t
case = t.DrawingsPageBuild("test_a_picture_under_a_name_no_address_can_ask_for_stops_the_command")
for name, place in (("loop2-probe?.png", False), ("loop2-probe#.png", True)):
    copy = t.support.TreeCopy()
    try:
        path = copy.file("scripts/drawings.mjs")
        text = open(path, encoding="utf-8", newline="").read()
        assert text.count("/[#?%]/.test(address)") == 1
        open(path, "w", encoding="utf-8", newline="").write(text.replace("/[#?%]/.test(address)", "false"))
        if place:
            t.write(copy, t.SPRITES + name, t.PICTURE)
        case.name_in_list(copy, "/sprites/" + name)
        try:
            case.assert_stops_naming(copy, name)
            print(name.encode("ascii"), "case PASSES without the refusal")
        except AssertionError:
            print(name.encode("ascii"), "case FAILS without the refusal")
    finally:
        copy.remove()
