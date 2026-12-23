.POSIX:
.SILENT:
.PHONY: all

all:
	cargo install --force chiri@0.0.35
	docker run --privileged --rm tonistiigi/binfmt --install all
	docker run --privileged --rm tonistiigi/binfmt --install "amd64,arm64,loong64,mips64,mips64le,ppc64,ppc64le,riscv64,s390x"
	go install golang.org/x/tools/cmd/deadcode@latest
	go install golang.org/x/tools/cmd/goimports@latest
	go install golang.org/x/tools/cmd/stringer@latest
	go install golang.org/x/tools/go/analysis/passes/shadow/cmd/shadow@latest
	go install golang.org/x/vuln/cmd/govulncheck@latest
	go install tool
	go mod tidy
