@echo off
title Update the menu
cd /d "%~dp0"
echo Looking for games. This can take a minute...
echo.
set "NODE="
for /f "tokens=1,* delims=: " %%a in ('powershell -NoProfile -ExecutionPolicy Bypass -File "..\_tools\setup.ps1"') do if "%%a"=="READY" set "NODE=%%b"
if not defined NODE (echo Could not get ready. Is the internet on? & pause & exit /b 1)
set "PATH=%NODE%;%PATH%"
node tools\update.mjs
echo.
if not "%1"=="quiet" pause
