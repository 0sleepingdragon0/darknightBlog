@echo off
setlocal
set "HERE=%~dp0"
set "SCRIPT=%HERE%autoclicker.py"

if not exist "%SCRIPT%" (
  echo autoclicker.py not found. Keep all files in the same folder.
  pause
  exit /b 1
)

where pyw >nul 2>nul
if %errorlevel%==0 (
  start "" pyw "%SCRIPT%"
  exit /b 0
)
where pythonw >nul 2>nul
if %errorlevel%==0 (
  start "" pythonw "%SCRIPT%"
  exit /b 0
)
where py >nul 2>nul
if %errorlevel%==0 (
  start "" py "%SCRIPT%"
  exit /b 0
)
where python >nul 2>nul
if %errorlevel%==0 (
  start "" python "%SCRIPT%"
  exit /b 0
)

echo Python not found. Install Python 3 from https://www.python.org/downloads/
echo and tick "Add python.exe to PATH" during setup.
pause
exit /b 1
