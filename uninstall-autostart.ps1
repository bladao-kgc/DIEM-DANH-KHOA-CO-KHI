# ============================================================
#  Go bo tu khoi dong
#  Chay:  powershell -ExecutionPolicy Bypass -File .\uninstall-autostart.ps1
# ============================================================
$ErrorActionPreference = 'Stop'
$taskName = 'WebDiemDanhKHGV'

$task = Get-ScheduledTask -TaskName $taskName -ErrorAction SilentlyContinue
if ($task) {
  Unregister-ScheduledTask -TaskName $taskName -Confirm:$false
  Write-Host "[OK] Da go bo tu khoi dong: $taskName" -ForegroundColor Green
} else {
  Write-Host "[i] Chua cai dat tac vu $taskName"
}
