const tocHeadings = 'h1,h2,h3';

$(function () {
    let $toc = $('[data-toc]');
    if ($toc.data('tocInitialized')) {
        return;
    }
    $toc.data('tocInitialized', true);
    $toc.empty();

    $toc.toc({
        headings: tocHeadings,
    });

    $toc.find("a[href^='#']").each(function () {
        var id = decodeURIComponent(this.getAttribute('href').slice(1));
        var $target = $(document.getElementById(id));

        if (!id || id.indexOf('logo') === 0 || id.indexOf('toc-') === 0 || !$target.is(tocHeadings)) {
            $(this).closest('li').remove();
        }
    });
});
