$all = Get-CimInstance Win32_Process
$b = $all | ? { $_.Name -match 'chrome|msedge|firefox' -and $_.CommandLine -match 'headless' -and $_.CommandLine -notmatch '--type=' }
foreach ($p in $b) { "$($p.ProcessId) $($p.Name) started $($p.CreationDate)"; $q = $p; for ($i=0; $i -lt 4 -and $q; $i++) { $c = $q.CommandLine; if ($c.Length -gt 260) { $c = $c.Substring(0,260) }; "   $($q.ProcessId) $c"; $id = $q.ParentProcessId; $q = $all | ? ProcessId -eq $id } }
"count $(@($b).Count)"; "free $([math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB,1))"; Get-Date
