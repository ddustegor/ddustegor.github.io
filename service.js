(() => {
    const page = document.getElementById('service');
    const tab = document.querySelector('header nav a[href="#service"]');

    // Use the site's existing tab switcher for links to Service and its sections.
    function showLinkedSection() {
        const target = document.getElementById(location.hash.slice(1));
        if (!target || !page.contains(target)) return;
        if (!page.getClientRects().length) tab.click();
        if (target === page) {
            window.scrollTo(0, 0);
            tab.focus({ preventScroll: true });
        } else {
            target.scrollIntoView();
        }
    }

    window.addEventListener('DOMContentLoaded', showLinkedSection);
    window.addEventListener('hashchange', showLinkedSection);
})();
