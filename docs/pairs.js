// Format bytes to a human-readable file size string
function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes < 0) return '';
    if (bytes < 1024) return `${bytes} B`;
    const units = ['KB', 'MB', 'GB'];
    let value = bytes / 1024;
    let unitIndex = 0;
    while (value >= 1024 && unitIndex < units.length - 1) {
        value /= 1024;
        unitIndex++;
    }
    return `${value.toFixed(value >= 10 ? 0 : 1)} ${units[unitIndex]}`;
}

document.querySelectorAll('img.img-size').forEach(async (img) => {
    const wrapper = document.createElement('span');
    wrapper.className = 'img-size-wrapper';
    img.parentNode.insertBefore(wrapper, img);
    wrapper.appendChild(img);

    const badge = document.createElement('span');
    badge.className = 'img-size-label';
    wrapper.appendChild(badge);

    // Use explicit data-size attribute if provided
    if (img.dataset.size) {
        badge.textContent = img.dataset.size;
        return;
    }

    // Otherwise fetch Content-Length via HEAD request
    const src = img.currentSrc || img.getAttribute('src');
    if (!src) return;

    try {
        const res = await fetch(src, { method: 'HEAD' });
        const len = res.headers.get('Content-Length');
        if (len) {
            badge.textContent = formatBytes(Number(len));
        }
    } catch {
        // Leave badge hidden if size cannot be determined
    }
});
