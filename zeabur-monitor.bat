@echo off
echo Installing Zeabur CLI...
npm install -g @zeabur/cli

echo Authenticating with Zeabur...
zeabur auth login

echo Getting real-time logs...
zeabur service logs --follow

echo Getting deployment status...
zeabur service status

pause