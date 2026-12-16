@echo off
REM Chay server khong hien cua so (dung cho tu khoi dong)
cd /d "%~dp0"
if not exist "logs" mkdir "logs"
node server.js >> "logs\server.log" 2>&1
