#!/bin/bash
cd "$(dirname "$0")/.."
for R in "$@"; do echo "== $R $(date +%T)"; python3 pipeline/build.py $R --resume > reel/out/$R.build.log 2>&1 && echo "OK $R $(date +%T)" || echo "FAIL $R"; done
