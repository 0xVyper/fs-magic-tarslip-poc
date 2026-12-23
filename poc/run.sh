#!/usr/bin/env bash
set -u; cd "$(dirname "$0")"
[ -d node_modules/fs-magic ] || npm i --ignore-scripts --no-audit --no-fund >/dev/null
mkdir -p lab && python3 make_archives.py
for a in slip.tar overwrite.tar mode.tgz; do echo "== $a"; node extract.js "lab/$a"; done
echo "== crash.tar"; node extract.js lab/crash.tar 2>&1 | grep -m1 -E "ENOENT"; echo "node exit status: ${PIPESTATUS[0]}"
echo "== containment check"; node fixed-untar.js
