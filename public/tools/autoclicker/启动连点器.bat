@echo off
setlocal
set "HERE=%~dp0"
set "SCRIPT=%HERE%autoclicker.py"
if not exist "%SCRIPT%" goto noscript

where pyw >nul 2>nul && (
  start "" pyw "%SCRIPT%"
  exit /b 0
)
where pythonw >nul 2>nul && (
  start "" pythonw "%SCRIPT%"
  exit /b 0
)
where py >nul 2>nul && (
  start "" py "%SCRIPT%"
  exit /b 0
)
where python >nul 2>nul && (
  start "" python "%SCRIPT%"
  exit /b 0
)

echo Python not found. Install Python 3 from https://www.python.org/downloads/
echo and tick "Add python.exe to PATH" during setup.
pause
exit /b 1

:noscript
echo autoclicker.py not found. Keep all files in the same folder.
pause
exit /b 1
