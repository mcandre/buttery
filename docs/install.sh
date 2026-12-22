#!/bin/sh
unset IFS
set -eu

UNAME_M="$(uname -m)"
ISA_APPIMAGE=''

case "$UNAME_M" in
    'aarch64' | 'aarch64-linux' | 'arm64')
        ISA_APPIMAGE='aarch64'
        ;;
    'loong64' | 'loongarch64' | 'loongarch64-linux')
        ISA_APPIMAGE='loongarch64'
        ;;
    'powerpc64' | 'powerpc64-linux' | 'ppc64')
        ISA_APPIMAGE='ppc64'
        ;;
    'powerpc64el' | 'powerpc64le' | 'powerpc64le-linux' | 'ppc64el' | 'ppc64le')
        ISA_APPIMAGE='ppc64le'
        ;;
    'riscv64' | 'riscv64-linux')
        ISA_APPIMAGE='riscv64'
        ;;
    's390x' | 's390x-linux')
        ISA_APPIMAGE='s390x'
        ;;
    'x86_64' | 'x86_64-linux' | 'amd64')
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
