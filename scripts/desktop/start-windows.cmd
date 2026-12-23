@echo off
setlocal
cd /d "%~dp0"
title Yingge Studio
py -3 -c "import sys" >nul 2>&1
if not errorlevel 1 (
 py -3 launcher.py
 goto done
)
python -c "import sys; assert sys.version_info.major==3" >nul 2>&1
if not errorlevel 1 (
 python launcher.py
 goto done
)
node -v >nul 2>&1
if not errorlevel 1 (
 set PORT=8866
 echo Visit http://127.0.0.1:8866/ in a browser
 node scripts/server.mjs
 goto done
)
echo Please install Python 3.9+ or Node.js 22+ and try again.
:done
if errorlevel 1 pause
endlocal
