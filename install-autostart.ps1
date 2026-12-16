# ============================================================
#  Cai dat tu khoi dong web diem danh khi dang nhap Windows
#  Chay:  powershell -ExecutionPolicy Bypass -File .\install-autostart.ps1
#  (Khong can quyen Administrator)
# ============================================================
$ErrorActionPreference = 'Stop'

$root    = Split-Path -Parent $MyInvocation.MyCommand.Path
$vbs     = Join-Path $root 'run-hidden.vbs'
$taskName = 'WebDiemDanhKHGV'

if (-not (Test-Path $vbs)) { throw "Khong tim thay run-hidden.vbs trong $root" }

$action = New-ScheduledTaskAction -Execute 'wscript.exe' -Argument ('"' + $vbs + '"') -WorkingDirectory $root
$trigger = New-ScheduledTaskTrigger -AtLogOn
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable -ExecutionTimeLimit ([TimeSpan]::Zero)
$principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive

Register-ScheduledTask -TaskName $taskName -Action $action -Trigger $trigger `
  -Settings $settings -Principal $principal -Description 'Web diem danh & cham diem - Khoa Co khi' -Force | Out-Null

Write-Host ""
Write-Host "[OK] Da cai dat tu khoi dong: $taskName" -ForegroundColor Green
Write-Host "     Server se tu chay khi ban dang nhap Windows (an, khong hien cua so)."
Write-Host "     Go cai dat: .\uninstall-autostart.ps1"
Write-Host ""
Write-Host "Luu y: can chay 'npm install' va 'npm run build' it nhat 1 lan truoc do."
Write-Host "       Hoac chi can chay start.bat mot lan."
