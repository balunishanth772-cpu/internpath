@echo off
cd /d "%~dp0"
echo Starting InternPath Academic Portal at http://localhost:3000 ...
start "" "http://localhost:3000"
node server.js
pause
