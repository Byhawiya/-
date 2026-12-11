@echo off
setlocal
cd /d "%~dp0"
chcp 65001 >nul
title Hawiya - Portfolio Image Downloader
echo.
echo Hawiya portfolio downloader - fixed manifest reader
echo.
where powershell.exe >nul 2>nul
if errorlevel 1 (
  echo ERROR: Windows PowerShell was not found.
  pause
  exit /b 1
)
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0download-images.ps1"
set "RC=%ERRORLEVEL%"
echo.
echo Downloader exit code: %RC%
echo Report: DOWNLOAD-REPORT.txt
echo.
pause
exit /b %RC%
