#!/bin/sh
# Építés + másolás a repó gyökerébe (GitHub Pages innen szolgál ki).
set -e; cd "$(dirname "$0")"
python3 build.py
cp dist/index.html ../index.html; cp dist/data.json ../data.json
mkdir -p ../media; cp dist/media/ai-wow-ia-logo.svg ../media/
if [ -f dist/media/ai-wow-ia-intro-hu.mp4 ]; then cp dist/media/*.mp4 ../media/; fi
ls -la ../index.html
