#!/bin/sh
# Cambia el número de versión de css/js/data en index.html y cv.html para que
# los navegadores no usen copias antiguas en caché. Ejecutar antes de cada commit.
cd "$(dirname "$0")/.." || exit 1
V=$(date +%Y%m%d%H%M)
sed -i -E "s#(css/styles\.css|data\.js|js/main\.js|js/boot\.js)(\?v=[0-9A-Za-z]+)?\"#\1?v=$V\"#g" index.html cv.html
echo "versión $V"
