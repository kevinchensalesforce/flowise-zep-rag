@echo off
cd /d "%~dp0"
set /p message="Enter commit message: "
"C:\Program Files\Git\cmd\git.exe" add .
"C:\Program Files\Git\cmd\git.exe" commit -m "%message%"
echo Committed: %message%
pause