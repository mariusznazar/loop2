import os
s=open("../mut/run.py",encoding="utf-8").read()
i=s.index("M=["); j=s.index("]\nfiles=")
s=s[:i]+'''M=[
("M4 edit of the rules of a group reaches every group with equal non-empty rules",C,"groups: program.groups.map((group) => group.id === groupId ? { ...group, rules } : group),","groups: program.groups.map((group) => group.id === groupId ? { ...group, rules } : group.rules.length > 0 && JSON.stringify(group.rules.map((r) => [r.condition, r.action])) === JSON.stringify(program.groups.find((g) => g.id === groupId).rules.map((r) => [r.condition, r.action])) && group.rules.length === rules.length ? { ...group, rules: rules.map((r, k) => ({ ...r, id: group.rules[k].id })) } : group),"),
'''+s[j:]
exec(s)
