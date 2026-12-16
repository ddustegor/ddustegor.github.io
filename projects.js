(() => {
    const viewer = document.getElementById('project-viewer');
    const image = viewer.querySelector('img');
    const title = viewer.querySelector('h2');
    const description = viewer.querySelector('#figure-description');
    const attribution = viewer.querySelector('.attribution');
    const canvas = viewer.querySelector('.canvas');

    for (const figure of document.querySelectorAll('#research .project-figure')) {
        const thumbnail = figure.querySelector('img');
        figure.querySelector('.open-figure').addEventListener('click', () => {
            image.src = thumbnail.src;
            title.textContent = figure.closest('article').querySelector('h4').textContent;
            description.textContent = thumbnail.alt;
            attribution.replaceChildren(figure.querySelector('template').content.cloneNode(true));
            viewer.showModal();
            canvas.scrollTo(0, 0);
        });
    }

    viewer.addEventListener('click', event => {
        if (event.target !== viewer) return;
        const bounds = viewer.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) {
            viewer.close();
        }
    });
})();
