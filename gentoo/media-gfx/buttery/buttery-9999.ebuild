# Copyright 2026 Gentoo Authors
# Distributed under the terms of the GNU General Public License v2

EAPI=8

inherit git-r3 go-module

DESCRIPTION="a video editor with manual motion smoothing"
HOMEPAGE="https://mcandre.github.io/buttery/"
EGIT_REPO_URI="https://github.com/mcandre/${PN}.git"
EGIT_BRANCH="main"

# Include licenses of statically linked Go dependencies (e.g., via dev-go/lichen).
LICENSE="0BSD"
SLOT="0"
KEYWORDS="~amd64 ~arm64 ~loong ~mips ~ppc64 ~riscv"

BDEPEND="dev-lang/go"

src_unpack() {
	git-r3_src_unpack
	go-module_live_vendor
}

src_compile() {
	ego build -o "${PN}" ./cmd/buttery
}

src_install() {
	dobin "${PN}"
	dodoc README.md
}
