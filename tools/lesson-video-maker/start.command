#!/usr/bin/env bash
# Starts Lesson Video Maker on Mac and Linux. The first run sets it up, in the .venv folder next to this file.
cd "$(dirname "$0")" || exit 1
stop() { echo; echo "$1"; [ -t 0 ] && read -r -p "Press Enter to close. " _; exit 1; }
if [ ! -f .venv/ready ] || ! cmp -s requirements.txt .venv/ready; then
  PY=""
  for p in python3.13 python3.12 python3.14 python3.11 python3.10 python3; do
    if command -v "$p" >/dev/null 2>&1 && "$p" -c 'import sys; sys.exit(not (3,10) <= sys.version_info[:2] <= (3,14))' 2>/dev/null; then PY="$p"; break; fi
  done
  [ -n "$PY" ] || stop "Python 3.10 to 3.14 is needed. Install it from https://www.python.org/downloads/ and open this file again."
  echo "Setting up. This happens once and takes a few minutes."
  [ -x .venv/bin/python ] || "$PY" -m venv .venv || stop "Python could not make its folder. On Ubuntu or Debian, run: sudo apt install python3-venv"
  .venv/bin/python -m pip install --quiet --disable-pip-version-check --only-binary=:all: -r requirements.txt || stop "The parts could not be downloaded. Check the internet connection and open this file again."
  if ! .venv/bin/python -c "import skia" 2>/dev/null; then
    stop "The drawing part could not start. On Ubuntu or Debian, run: sudo apt install libegl1 libgl1 fontconfig"
  fi
  cp requirements.txt .venv/ready
fi
exec .venv/bin/python -m lessonvideo "${@:-app}"
