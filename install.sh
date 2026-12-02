#!/bin/sh
unset IFS
set -eu

UNAME_M="$(uname -m)"
ISA_APPIMAGE=''

case "$UNAME_M" in
    'aarch64' | 'arm64')
        ISA_APPIMAGE='aarch64'
        ;;
    'x86_64' | 'amd64')
        ISA_APPIMAGE='x86_64'
        ;;
    *)
        echo "unknown isa: ${UNAME_M}. install methods: https://mcandre.github.io/buttery/install.html"
        exit 1
        ;;
esac

mkdir -p ~/.local/bin
curl --proto '=https' --tlsv1.2 -sSLfo ~/.local/bin/buttery "https://github.com/mcandre/buttery/releases/latest/download/buttery-${ISA_APPIMAGE}.AppImage"
chmod +x ~/.local/bin/buttery
