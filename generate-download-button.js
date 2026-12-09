const appName = 'buttery';
const appVersion = '0.0.44';
const appRev = '1';
const u = `https://pub-d141861718d342d19cfd516f2569755e.r2.dev/${appName}-${appVersion}`;
const supportedPlatforms = [
    ['FreeBSD', 'arm64'],
    ['FreeBSD', 'x86_64'],
    ['Linux', 'arm64'],
    ['Linux', 'loong64'],
    ['Linux', 'riscv64'],
    ['Linux', 'x86_64'],
    ['macOS', 'arm64'],
    ['macOS', 'x86_64'],
    ['Windows', 'arm64'],
    ['Windows', 'x86_64'],
];

function download_link(base_url, name, version, rev, os, chipset) {
    switch (os) {
    case 'FreeBSD':
        let chipsetFreeBSD = '';

        switch (chipset) {
        case 'arm64':
            chipsetFreeBSD = 'aarch64';
            break;
        case 'x86_64':
            chipsetFreeBSD = 'amd64';
            break;
        }

        return `${base_url}/freebsd-${chipsetFreeBSD}/${name}-${version}_${rev}.pkg`;
    case 'Linux':
        let chipsetAppImage = '';

        switch (chipset) {
        case 'arm64':
            chipsetAppImage = 'aarch64';
            break;
        case 'loong64':
            chipsetAppImage = 'loongarch64';
            break;
        case 'riscv64':
            chipsetAppImage = 'riscv64';
            break;
        case 'x86_64':
            chipsetAppImage = 'x86_64';
            break;
        }

        return `${base_url}/appimage/${name}-${chipsetAppImage}.AppImage`;
    case 'macOS':
        let chipsetMacOS = '';

        switch (chipset) {
        case 'arm64':
            chipsetMacOS = 'arm64';
            break;
        case 'x86_64':
            chipsetMacOS = 'x86_64';
            break;
        }

        return `${base_url}/macos/${name}-${chipsetMacOS}-${version}-${rev}.pkg`;
    case 'Windows':
        let chipsetWindows = '';

        switch (chipset) {
        case 'arm64':
            chipsetWindows = 'Arm64';
            break;
        case 'x86_64':
            chipsetWindows = 'x64';
            break;
        }

        return `${base_url}/windows/${name}-${version}.${rev}-${chipsetWindows}.msi`;
    }
}

new UAParser().getResult().withClientHints().then(result => {
    const os = (result.os?.name ?? 'unknown');
    const chipset = (result.cpu?.architecture ?? 'unknown');
    const platform = [os, chipset];
    const supportedDownloadP = document.getElementById('supported-download');
    const isSupported = supportedPlatforms.some(subArray =>
        subArray.length === platform.length &&
        subArray.every((value, index) => value === platform[index])
    );

    if (isSupported) {
        const a = document.createElement('a');
        a.id = 'download-button';
        a.href = download_link(u, appName, appVersion, appRev, os, chipset);
        a.classList.add(
            'btn',
            'btn-lg',
            'btn-warning',
        );
        a.role = 'button';
        a.innerHTML = 'Download<i class="bi bi-download ms-2"></i>';
        supportedDownloadP.appendChild(a);
        document.getElementById('platform').textContent = `For ${chipset} ${os}`;

        if (os == 'macOS') {
            document.getElementById('install-tip').classList.remove('d-none');
        }
    }
});
