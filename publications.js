(() => {
    const page = document.querySelector('#publications');
    const form = page.querySelector('.filters');
    const counter = page.querySelector('.matches');
    const empty = page.querySelector('.empty');
    const controls = form.elements;
    const groups = Array.from(page.querySelectorAll('.group'));
    const fold = value => value.toLowerCase().normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

    const records = new Map();
    for (const group of groups) {
        for (const row of group.querySelectorAll('li')) {
            const code = row.querySelector('.code').textContent.toLowerCase();
            const fields = [group.dataset.year, row.dataset.kind, code];
            for (const field of row.querySelectorAll('.paper h3, .byline, .paper .imprint, .reference > div')) {
                fields.push(field.textContent);
            }
            records.set(row, {code, terms: fold(fields.join(' '))});
        }
    }

    function update() {
        const words = fold(controls.query.value).split(' ').filter(Boolean);
        const kind = controls.kind.value;
        const year = controls.year.value;
        let matches = 0;
        for (const group of groups) {
            let inGroup = 0;
            for (const row of group.querySelectorAll('li')) {
                const {code, terms} = records.get(row);
                const visible = (!kind || kind === row.dataset.type) &&
                    (!year || year === group.dataset.year) &&
                    words.every(word => /^[jcwtp]\d+$/.test(word) ? code === word : terms.includes(word));
                row.hidden = !visible;
                if (visible) inGroup++;
            }
            group.hidden = inGroup === 0;
            group.classList.toggle('first-match', matches === 0 && inGroup > 0);
            matches += inGroup;
        }
        counter.textContent = matches === records.size ? matches + ' entries' : matches + ' of ' + records.size + ' entries';
        empty.hidden = matches !== 0;
    }
    form.addEventListener('input', update);
    form.addEventListener('change', update);
    form.addEventListener('submit', event => {event.preventDefault(); update();});
    form.addEventListener('reset', event => {
        event.preventDefault();
        controls.query.value = '';
        controls.kind.value = '';
        controls.year.value = '';
        update();
    });
    update();
})();
