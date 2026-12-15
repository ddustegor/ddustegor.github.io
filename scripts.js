document.addEventListener('DOMContentLoaded', () => {
    const tabs = [...document.querySelectorAll('nav a[href^="#"]')];
    const sections = document.querySelectorAll('main > .tab-content');

    // Keep direct links and browser history in sync with the selected tab.
    function showTab() {
        const current = tabs.find(tab => tab.hash === location.hash) || tabs[0];
        const target = document.getElementById(current.hash.slice(1));
        if (!target) return;

        document.querySelector('#research dialog[open]')?.close();
        tabs.forEach(tab => {
            tab.classList.toggle('active', tab === current);
            if (tab === current) tab.setAttribute('aria-current', 'page');
            else tab.removeAttribute('aria-current');
        });
        sections.forEach(section => {
            section.style.display = section === target ? 'block' : 'none';
        });
        document.body.classList.toggle('projects-view', target.id === 'research');
    }

    showTab();
    window.addEventListener('hashchange', showTab);

    document.querySelectorAll('.project-actions button').forEach(button => {
        const panel = document.getElementById(button.getAttribute('aria-controls'));
        button.addEventListener('click', () => {
            panel.showModal();
            panel.scrollTop = 0;
        });
        panel.addEventListener('click', event => {
            if (event.target === panel) panel.close();
        });
    });
});
