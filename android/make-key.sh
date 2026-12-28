#!/usr/bin/env bash
# Makes the key that proves an update to the Polymath app comes from you. Run it once, on your own computer:
#   bash make-key.sh
# It writes a folder called Polymath-key in your home folder. Keep that folder private, and never add it to GitHub.
set -eu
DIR="${1:-$HOME/Polymath-key}"
[ -e "$DIR" ] && { echo "There is already a key in $DIR. Nothing was changed."; exit 1; }
umask 077; mkdir -p "$DIR"; cd "$DIR"
PASS=$(openssl rand -hex 20); printf %s "$PASS" > "2 - POLYMATH_KEY_PASSWORD.txt"
openssl req -x509 -newkey rsa:4096 -sha256 -nodes -days 10950 -subj "/CN=Polymath" -keyout k.pem -out c.pem 2>/dev/null
openssl pkcs12 -export -name polymath -inkey k.pem -in c.pem -out polymath-upload.p12 -passout "pass:$PASS"
rm -f k.pem c.pem
openssl base64 -A -in polymath-upload.p12 > "1 - POLYMATH_UPLOAD_KEY.txt"
echo "Done. Your key is in $DIR"
echo "Next: copy the two .txt files into GitHub as secrets, as android/README.md explains, then keep the folder somewhere safe."
