variable "VERSION" {
    default = "test"
}

variable "PLATFORMS" {
    # Drop 32-bit support
    # Work around buildx quirks
    default = [
        # "linux/386",
        "linux/amd64",
        # "linux/arm/v6",
        # "linux/arm/v7",
        "linux/arm64/v8",
        "linux/loong64",
        # "linux/mips64",
        # "linux/mips64le",
        # "linux/ppc64",
        # "linux/ppc64le",
        "linux/riscv64",
        # "linux/s390x",
    ]
}

variable "PRODUCTION" {
    default = [
        "buttery",
    ]
}

variable "TEST" {
    default = [
        "test",
    ]
}

group "production" {
    targets = PRODUCTION
}

group "test" {
    targets = TEST
}

group "all" {
    targets = concat(PRODUCTION, TEST)
}

target "buttery" {
    platforms = PLATFORMS
    tags = [
        "n4jm4/buttery:${VERSION}",
        "n4jm4/buttery",
    ]
}

target "test" {
    platforms = PLATFORMS
    tags = [
        "n4jm4/buttery:test",
    ]
}
