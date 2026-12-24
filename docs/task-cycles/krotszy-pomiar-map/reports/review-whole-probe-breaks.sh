m(){ cp "$1" /tmp/keep.mjs; python - "$1" "$2" "$3" <<'P'
import sys
p,a,b=sys.argv[1:]
s=open(p,encoding="utf-8",newline="").read(); assert s.count(a)==1,(p,a,s.count(a))
open(p,"w",encoding="utf-8",newline="").write(s.replace(a,b))
P
 node --test --test-concurrency=2 tests/balance/$4.test.mjs > /tmp/mut.log 2>&1; echo "exit $? :: $2 => $3 ($4)"; cp /tmp/keep.mjs "$1"; }
m balance/fingerprint.mjs "[candidate.mapId, candidate.feed.mapId]" "[candidate.mapId]" fingerprint
m balance/fingerprint.mjs "resources: need(parts.resources)," "" fingerprint
m balance/fingerprint.mjs "tables: need(parts.tables),
    resources" "resources" fingerprint
m balance/best-share.mjs "solvedShareOf(reach, total) >= solvedShareOf(most, total)" "reach >= most" best-share
m balance/lines.mjs "if (!marked && survivesRecord(result))" "if (survivesRecord(result))" lines
m balance/map-watch.mjs 'if (field === "resources") return { value: resources };' 'if (field === "resources") return { value: map.resources };' map-watch
m balance/progression.mjs "return [counting, countingOn(mapId, others), [thingProgramId]];" "return [counting, countingOn(mapId, others)];" quick-progression
