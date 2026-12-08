# DEVELOPMENT

We follow standard, `go` based operations for compiling and unit testing Go code.

For advanced operations, such as linting, we further supplement with some software industry tools.

# PREREQUISITES

* a UNIX-like environment (e.g. [WSL](https://learn.microsoft.com/en-us/windows/wsl/))
* [awscli](https://aws.amazon.com/cli/)
* [bash](https://www.gnu.org/software/bash/) 3+
* [curl](https://curl.se/)
* [Docker](https://www.docker.com/)
* [gh](https://cli.github.com/)
* [Go](https://go.dev/)
* [make](https://pubs.opengroup.org/onlinepubs/9799919799/utilities/make.html)
* [Rust](https://rust-lang.org/)
* Extend buildx platforms with `docker run --privileged --rm tonistiigi/binfmt --install all`
* Provision additional dev tools with `make -f install.mk`

## Recommended

* [asdf](https://asdf-vm.com/)

## Postinstall

Register output of `go env GOBIN` to `PATH` environment variable.

# TASKS

We automate engineering tasks.

## Build

```sh
mage
```

## Install

```sh
mage install
```

## Uninstall

```sh
mage uninstall
```

## Security Audit

```sh
mage audit
```

## Lint

```sh
mage lint
```

## Test

```sh
mage test
```

## Crosscompile Binaries

```sh
mage port
```

## Package Binaries

```sh
mage package
```

## Upload Packages

```sh
mage upload
```

## Clean Workspace

```sh
mage clean
```
