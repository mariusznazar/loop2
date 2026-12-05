# Usage: powershell -File measure.ps1 <label> <evidence dir> <node args...>
# Runs node with the arguments in the worktree, standard output to <label>.out in .runs/author/probe,
# standard error to <evidence dir>/<label>.err, and writes to <evidence dir>/<label>.time the free
# memory before, the wall-clock seconds, the processor seconds of all threads, the peak working set
# of the process in MB and the exit code.
param([string]$label, [string]$evidence)
$nodeArgs = $args
$free = [math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory / 1MB, 2)
$p = Start-Process -FilePath node -ArgumentList $nodeArgs -NoNewWindow -PassThru `
  -RedirectStandardOutput ".runs/author/probe/$label.out" -RedirectStandardError "$evidence/$label.err"
$h = $p.Handle
$peak = 0
while (-not $p.HasExited) {
  $p.Refresh()
  if ($p.PeakWorkingSet64 -gt $peak) { $peak = $p.PeakWorkingSet64 }
  Start-Sleep -Milliseconds 500
}
$p.WaitForExit()
$line = "free_gb_before=$free seconds=" + [math]::Round(($p.ExitTime - $p.StartTime).TotalSeconds, 1) +
  " cpu_seconds=" + [math]::Round($p.TotalProcessorTime.TotalSeconds, 1) +
  " peak_mb=" + [math]::Round($peak / 1MB) + " exit=" + $p.ExitCode + " args=" + ($nodeArgs -join " ")
Set-Content -Path "$evidence/$label.time" -Value $line -Encoding utf8
$line
