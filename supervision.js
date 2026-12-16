(() => {
    const page = document.getElementById('supervision');
    const archive = page.querySelector('.past');
    const toggle = archive.querySelector('button');
    const years = Array.from(archive.querySelectorAll('details.year'));
    const allOpen = () => years.every(year => year.open);
    function updateLabel() {
        toggle.textContent = allOpen() ? 'Collapse all years' : 'Expand all years';
    }

    toggle.addEventListener('click', () => {
        const expand = !allOpen();
        years.forEach(year => { year.open = expand; });
        updateLabel();
    });
    years.forEach(year => year.addEventListener('toggle', updateLabel));
    updateLabel();
    toggle.hidden = false;

    page.querySelector('.back').addEventListener('click', event => {
        event.preventDefault();
        window.scrollTo(0, 0);
        document.querySelector('nav a[href="#supervision"]').focus({preventScroll: true});
    });

    // Reuse the site's navigation when opening a direct link to this tab.
    window.addEventListener('DOMContentLoaded', () => {
        if (location.hash === '#supervision') {
            document.querySelector('nav a[href="#supervision"]').click();
        }
    });
})();
