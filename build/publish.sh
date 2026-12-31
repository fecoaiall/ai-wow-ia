#!/bin/sh
# Építés + másolás a repó gyökerébe (GitHub Pages innen szolgál ki).
set -e; cd "$(dirname "$0")"
python3 build.py
cp dist/index.html ../index.html; cp dist/data.json ../data.json
for d in p y badge archive; do mkdir -p ../$d; cp -r dist/$d/. ../$d/; done; cp dist/embed.html dist/sitemap.xml dist/robots.txt dist/icon.svg dist/manifest.webmanifest ../
mkdir -p ../media; cp dist/media/ai-wow-ia-logo.svg ../media/
if [ -f dist/media/ai-wow-ia-intro-hu.mp4 ]; then cp dist/media/*.mp4 ../media/; fi
ls -la ../index.html
