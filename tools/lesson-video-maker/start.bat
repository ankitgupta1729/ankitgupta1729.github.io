@echo off
rem Starts Lesson Video Maker on Windows. The first run sets it up, in the .venv folder next to this file.
setlocal
cd /d "%~dp0"
set PYTHONUTF8=1
if not exist ".venv\ready" goto setup
fc /b requirements.txt ".venv\ready" >nul 2>nul
if not errorlevel 1 goto run

:setup
set "PY="
for %%v in (3.13 3.12 3.14 3.11 3.10) do (
  if not defined PY (
    py -%%v -c "import sys" >nul 2>nul
    if not errorlevel 1 set "PY=py -%%v"
  )
)
if defined PY goto make
python -c "import sys; sys.exit(not (3,10) <= sys.version_info[:2] <= (3,14))" >nul 2>nul
if not errorlevel 1 set "PY=python"
if defined PY goto make
echo.
echo Python 3.10 to 3.14 is needed. Install it from https://www.python.org/downloads/
echo Tick "Add python.exe to PATH" in the installer, then open this file again.
goto fail

:make
echo Setting up. This happens once and takes a few minutes.
if not exist ".venv\Scripts\python.exe" %PY% -m venv .venv
if not exist ".venv\Scripts\python.exe" (
  echo Python could not make its folder. Move this folder somewhere simple, such as your Documents, and try again.
  goto fail
)
".venv\Scripts\python.exe" -m pip install --quiet --disable-pip-version-check --only-binary=:all: -r requirements.txt
if errorlevel 1 (
  echo The parts could not be downloaded. Check the internet connection and open this file again.
  goto fail
)
".venv\Scripts\python.exe" -c "import skia, sherpa_onnx"
if errorlevel 1 (
  echo A part could not start. Install the Microsoft Visual C++ Redistributable from microsoft.com and open this file again.
  goto fail
)
copy /y requirements.txt ".venv\ready" >nul

:run
if "%~1"=="" (
  ".venv\Scripts\python.exe" -m lessonvideo app
) else (
  ".venv\Scripts\python.exe" -m lessonvideo %*
)
if errorlevel 1 goto fail
exit /b 0

:fail
echo.
pause
exit /b 1
