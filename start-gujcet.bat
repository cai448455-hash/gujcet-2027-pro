@echo off
cd /d "%~dp0"
echo Starting GUJCET 2027 Pro CBT Software...
start "" http://localhost:5173
npm run dev -- --port 5173
