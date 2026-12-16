@echo off
chcp 65001 >nul
title Web diem danh Khoa Co khi - Server
cd /d "%~dp0"

echo ================================================
echo   WEB DIEM DANH ^& CHAM DIEM - KHOA CO KHI
echo ================================================

if not exist "node_modules" (
  echo [1/3] Cai dat thu vien ^(npm install^)...
  call npm install
  if errorlevel 1 goto :err
)

if not exist "dist\index.html" (
  echo [2/3] Build giao dien ^(npm run build^)...
  call npm run build
  if errorlevel 1 goto :err
)

echo [3/3] Khoi dong server...
echo.
node server.js
echo.
echo Server da dung. Nhan phim bat ky de dong cua so.
pause >nul
exit /b 0

:err
echo.
echo [LOI] Khong the khoi dong. Xem thong bao ben tren.
pause
exit /b 1
