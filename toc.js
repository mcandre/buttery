$(function () {
    let $toc = $('[data-toc]');
    if ($toc.data('tocInitialized')) {
        return;
    }
    $toc.data('tocInitialized', true);
    $toc.empty();

    $toc.toc({
        headings: 'h1,h2'
    });

    $toc.find("a[href^='#']").each(function () {
        var id = decodeURIComponent(this.getAttribute('href').slice(1));
        var $target = $(document.getElementById(id));

        if (!id || id.indexOf('logo') === 0 || id.indexOf('toc-') === 0 || !$target.is('h1,h2')) {
            $(this).closest('li').remove();
        }
    });
});
