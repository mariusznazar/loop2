Uwagi doradcy dnia w imieniu Mariusza

**Fix or let through**

1. Cases of the walk not checked in a browser (the screen of a character after a stopped earning loop, the end-of-run window, the wolf's loot bringing "Wytwórz", the phone layout of the other hints, the keyboard order of the link): **let through**, no task — each case is held by a test of its own.

2. Two things found outside this task: **fix both in this request**.
   - In the field "Nazwa programu", Enter saves the name, the same as "Zapisz" (a player who types a name and presses Enter must not see nothing happen). Add a test that fails without the fix. Check whether the other name fields of the game ("Zmień nazwę" on Programy and any other) behave the same way, and make them so if they do not.
   - `src/browser/AGENTS.md:9` ("without a human, name the missing or changed value in your report instead of choosing one") and the styleguide rule it points to (`guidelines/styleguide-browser-view.md:541-552`, `:569-571`) say the same thing in one place: an agent without a human chooses a value only where the accepted task leaves that value to it, and names it in the request; otherwise it names the missing value instead of choosing. Keep the rule in one place and let the other point to it.

The Minor finding of the return step (the *violates* example of D-40) and the findings outside scope 3 and 4: let through.

**You accept by merging** 3–7: accepted (the fuchsia background included).

