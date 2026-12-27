import sys
R='.runs/task-cycles/wydobycie-rzemieslnika'
n,a,b,risk=sys.argv[1],sys.argv[2],sys.argv[3],sys.argv[4]
s=open(R+'/reports/executor-%s-handoff.md'%n,encoding='utf-8',newline='').read()
s=s.replace('# Handoff — executor of slice %s'%n,'# Handoff — reviewer of slice %s'%n)
s=s.replace('`.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".','`.the-way/task-cycle/review/SKILL.md`; you review a slice you did not make.')
s=s.replace('slice %s of the plan and no other; commit your work; no review, no push.'%n,'review the range %s..%s (slice %s of the plan); read-only, no commit.'%(a,b,n))
s=s.replace('.runs/executor-%s/'%n,'.runs/review-slice-%s/'%n).replace('reports/executor-%s-report.md'%n,'reports/review-slice-%s-report.md'%n)
s=s.replace('## Your section of the plan, word for word',"## What you get beside the slice\n\n- The executor's report: `%s/reports/executor-%s-report.md`.\n- The risk the slice carries: %s; check crafted input at it.\n\n## The slice's section of the plan, word for word"%(R,n,risk))
open(R+'/reports/review-slice-%s-handoff.md'%n,'w',encoding='utf-8',newline='').write(s)
