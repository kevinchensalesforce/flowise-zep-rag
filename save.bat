@echo off
cd /d "%~dp0"
echo Saving and committing changes...
"C:\Program Files\Git\cmd\git.exe" add .
"C:\Program Files\Git\cmd\git.exe" commit -m "chore: auto-save changes"
echo Done!
pause