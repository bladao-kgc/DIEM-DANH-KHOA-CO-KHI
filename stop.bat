@echo off
chcp 65001 >nul
cd /d "%~dp0"

REM Chi dung dung tien trinh dang nghe cong cua ung dung (khong kill toan bo node)
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$root='%~dp0'; $port=3100; $envFile=Join-Path $root '.env';" ^
  "if (Test-Path $envFile) { foreach ($line in Get-Content $envFile) { if ($line -match '^\s*PORT\s*=\s*(\d+)') { $port=[int]$matches[1] } } }" ^
  "$c = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1;" ^
  "if ($c) { $procId=$c.OwningProcess; Stop-Process -Id $procId -Force; Write-Host ('[OK] Da dung server (PID ' + $procId + ') tren cong ' + $port) }" ^
  "else { Write-Host ('[i] Khong co server nao dang chay tren cong ' + $port) }"
