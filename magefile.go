//go:build mage

package main

import (
	"errors"
	"fmt"
	"io/fs"
	"os"
	"path"
	"path/filepath"

	"github.com/mcandre/buttery"
	"github.com/magefile/mage/mg"
	"github.com/magefile/mage/sh"
	"github.com/mcandre/mx"
)

// Default references the default build task.
var Default = Build

// Audit runs security checks.
func Audit() error { return Govulncheck() }

// Build compiles Go projects.
func Build() error { return sh.RunV("go", "build", "./...") }

// CacheRuntimes runs cache-runtimes.
func CacheRuntimes() error {
	const AppImageRuntimeCacheBaseDir = ".runtimes"

	_, err := os.Stat(AppImageRuntimeCacheBaseDir)

	if err == nil {
		return nil
	}

	if !errors.Is(err, os.ErrNotExist) {
		return err
	}

	return sh.RunV("./cache-runtimes")
}

// Clean removes artifacts.
func Clean() error {
	mg.Deps(CleanPackages)
	mg.Deps(CleanRuntimes)
	return CleanArtifacts()
}

// CleanArtifacts removes artifacts.
func CleanArtifacts() error { return sh.RunV("tuco", "-clean") }

// CleanPackages removes OS package artifacts.
func CleanPackages() error { return sh.RunV("chiri", "-c") }

// CleanRuntimes removes AppImage runtime cache.
func CleanRuntimes() error { return sh.RunV("./cache-runtimes", "-c") }

// Deadcode runs deadcode.
func Deadcode() error { return sh.RunV("deadcode", "./...") }

// DockerBuild builds images.
func DockerBuild() error { return sh.RunV("docker", "buildx", "bake", "all", "--var", fmt.Sprintf("VERSION=%s", buttery.Version)) }

// DockerTest publishes test Docker images.
func DockerTest() error { return sh.RunV("docker", "buildx", "bake", "test", "--var", fmt.Sprintf("VERSION=%s", buttery.Version), "--push") }

// DockerPush publishes production Docker images.
func DockerPush() error { return sh.RunV("docker", "buildx", "bake", "production", "--var", fmt.Sprintf("VERSION=%s", buttery.Version), "--push") }

// Errcheck runs errcheck.
func Errcheck() error { return sh.RunV("errcheck", "-blank") }

// GoGenerate populates generated Go source code.
func GoGenerate() error { return sh.RunV("go", "generate", "./...") }

// GoImports runs goimports.
func GoImports() error { return mx.GoImports("-w") }

// GoVet runs default go vet analyzers.
func GoVet() error { return mx.GoVet() }

// Govulncheck runs govulncheck.
func Govulncheck() error { return sh.RunV("govulncheck", "-scan", "package", "./...") }

// Install builds and installs Go applications.
func Install() error { mg.Deps(GoGenerate); return mx.Install() }

// Lint runs the lint suite.
func Lint() error {
	mg.Deps(Deadcode)
	mg.Deps(GoImports)
	mg.Deps(GoVet)
	mg.Deps(Errcheck)
	mg.Deps(Nakedret)
	mg.Deps(Shadow)
	mg.Deps(Staticcheck)
	return nil
}

// Mandoc runs mandoc.
func Mandoc() error {
	html, err := sh.Output("mandoc", "-T", "html", "-O", "style=mandoc.css", path.Join("docs", "man", "man1", "buttery.1"))

	if err != nil {
		return err
	}

	return os.WriteFile(path.Join("docs", "mandoc", "buttery.html"), []byte(html), 0644)
}

// Nakedret runs nakedret.
func Nakedret() error { return mx.Nakedret("-l", "0") }

// Package generates OS packages.
func Package() error {
	mg.Deps(Port)
	mg.Deps(DockerBuild)
	mg.Deps(DockerTest)
	mg.Deps(CacheRuntimes)
	return sh.RunV("chiri")
}

// Port builds crossplatform binaries and tarballs.
func Port() error {
	return sh.RunV("tuco")
}

// Shadow runs go vet with shadow checks enabled.
func Shadow() error { return mx.GoVetShadow() }

// Staticcheck runs staticcheck.
func Staticcheck() error { return sh.RunV("staticcheck", "./...") }

// Test executes a test suite.
func Test() error { return mx.UnitTest() }

// Uninstall deletes installed Go applications.
func Uninstall() error { return mx.Uninstall("buttery") }

// Bucket stores OS packages
const Bucket = "s3://buttery"

// Artifacts contains precompiled binaries
var Artifacts = path.Join(".chiri", "artifacts")

// Banner identifies the application version.
var Banner = fmt.Sprintf("buttery-%s", buttery.Version)

// Dest stores OS packages for this application version.
var Dest = fmt.Sprintf("%s/%s/", Bucket, Banner)

// Upload sends packages to CloudFlare R2.
func Upload() error {
	mg.Deps(DockerPush)
	mg.Deps(UploadS3)
	return UploadGitHubReleaseArtifacts()
}

// UploadS3 publishes OS packages to an S3 compatible bucket.
func UploadS3() error {
	return mx.RunVSilent("aws",
		"--cli-connect-timeout", "1",
		"s3",
		"cp",
		"--recursive",
		Artifacts,
		Dest,
	)
}

// UploadGitHubReleaseArtifacts publishes AppImages.
func UploadGitHubReleaseArtifacts() error {
	appimage := filepath.Join(".chiri", "artifacts", "appimage")

	return filepath.WalkDir(appimage, func(pth string, d fs.DirEntry, err error) error {
		if err != nil {
			return err
		}

		if d.IsDir() {
			return nil
		}

		if filepath.Ext(pth) == ".AppImage" {
			if err2 := mx.RunVSilent(
				"gh",
				"release",
				"upload",
				"--clobber",
				fmt.Sprintf("v%s", buttery.Version),
				pth,
			); err2 != nil {
				return err2
			}
		}

		return nil
	})
}
