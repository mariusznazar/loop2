exec(open(".runs/executor-20/comments.py", encoding="utf-8").read().replace("sub(\"\"\"/**\n * The group of a program that makes", "skip(\"\"\"/**\n * The group of a program that makes").replace("sub(\"\"\" * For Las — wyręb II:", "skip(\"\"\" * For Las — wyręb II:").replace("path = ", "skip = lambda old, new: None\npath = ", 1))
text = open(path, encoding="utf-8", newline="").read()
old = " * after it, and its bandages reach the pockets of the program of Las — matecznik through the stock (D-438).\n */"
new = " * after it, and its bandages reach the pockets of the program of Las — matecznik through the stock (D-438).\n * It takes no stick from the chest, so the sticks it gathers stay in the chest for the club of the maps\n * after it.\n */"
assert text.count(old) == 1
open(path, "w", encoding="utf-8", newline="").write(text.replace(old, new))
