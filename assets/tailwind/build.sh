#!/bin/sh
# Rebuild the static Tailwind CSS (needs Node once, only when you add NEW Tailwind classes). Run from the project root:
#   sh assets/tailwind/build.sh
set -e
npx --yes tailwindcss@3.4.17 -c assets/tailwind/tailwind.hub.config.js  -i assets/tailwind/input.css -o assets/tailwind-hub.css  --minify
npx --yes tailwindcss@3.4.17 -c assets/tailwind/tailwind.auth.config.js -i assets/tailwind/input.css -o assets/tailwind-auth.css --minify
