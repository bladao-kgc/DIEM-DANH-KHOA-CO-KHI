@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo === KHOI DONG LAI SERVER ===
call "%~dp0stop.bat"
timeout /t 2 /nobreak >nul
call "%~dp0start.bat"
