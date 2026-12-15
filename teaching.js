(() => {
    const section = document.querySelector('#teaching .previous');
    const institutions = Array.from(section.querySelectorAll('details.institution'));
    const button = section.querySelector('.open-all');
    const allOpen = () => institutions.every(item => item.open);
    const updateLabel = () => {
        button.textContent = allOpen() ? 'Collapse all' : 'Expand all';
    };
    button.addEventListener('click', () => {
        const open = !allOpen();
        institutions.forEach(item => { item.open = open; });
        updateLabel();
    });
    institutions.forEach(item => item.addEventListener('toggle', updateLabel));
    updateLabel();
})();
