(() => {
    const page = document.getElementById('supervision');
    const previewCount = 2;

    // The full lists remain available if JavaScript is disabled.
    for (const section of page.querySelectorAll('.unit')) {
        const button = section.querySelector('.subhead button');
        const projects = Array.from(section.querySelectorAll('li.entry'));
        if (projects.length <= previewCount) continue;

        function setExpanded(expanded) {
            projects.forEach((project, index) => {
                project.hidden = !expanded && index >= previewCount;
            });
            button.textContent = expanded ? 'Show fewer' : 'Show all ' + projects.length;
            button.setAttribute('aria-expanded', String(expanded));
        }

        button.addEventListener('click', () => setExpanded(button.getAttribute('aria-expanded') !== 'true'));
        setExpanded(false);
        button.hidden = false;
    }

    const archive = page.querySelector('.archive');
    const toggle = archive.querySelector('button');
    const years = Array.from(archive.querySelectorAll('details.byyear'));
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
