@echo off
setlocal
cd /d "%~dp0" || exit /b 1
set "URL=http://127.0.0.1:47831/"
call :ready
if not errorlevel 1 goto open
start "Pitchroom Server" /min "D:\NodeJs\node.exe" "%~dp0server.cjs"
for /L %%i in (1,1,10) do (
    call :ready
    if not errorlevel 1 goto open
    timeout /t 1 /nobreak >nul
)
echo Pitchroom could not start. Check the server window.
pause
exit /b 1

:open
if /i "%~1"=="--check" exit /b 0
start "" "%URL%"
exit /b 0

:ready
curl.exe --noproxy "*" -fs --max-time 1 "%URL%" | findstr.exe /C:"Pitchroom" >nul
exit /b %errorlevel%
