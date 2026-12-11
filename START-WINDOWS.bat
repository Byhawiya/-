@echo off
setlocal
cd /d "%~dp0"
chcp 65001 >nul
title Hawiya Website
if not exist "index.html" (
  echo ERROR: index.html is missing. Extract the full ZIP archive first.
  pause
  exit /b 1
)
echo.
echo HAWIYA - starting website
if not exist "assets\portfolio\IMG-20261211-WA0059.jpg" (
  echo The original portfolio photos are not downloaded yet.
  choice /C YN /M "Download portfolio photos now? [Y/N]"
  if errorlevel 2 goto startsite
  call "%~dp0DOWNLOAD-IMAGES.bat"
) else (
  echo Local portfolio photos are already present.
)
:startsite
echo.
echo Starting local website server...
echo PC: http://127.0.0.1:8012/index.html
echo Phone: http://COMPUTER-IP:8012/index.html
echo Keep this window open while viewing the website.
echo.
echo Find the IPv4 address under the active Wi-Fi adapter:
ipconfig
echo.
start "" "http://127.0.0.1:8012/index.html"
py -c "import sys" >nul 2>nul
if %errorlevel%==0 (
  py -m http.server 8012 --bind 0.0.0.0
) else (
  python -m http.server 8012 --bind 0.0.0.0
)
pause
