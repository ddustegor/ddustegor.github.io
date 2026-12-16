(() => {
    const page = document.querySelector('#publications');
    const form = page.querySelector('.filters');
    const finder = page.querySelector('.find');
    const counter = page.querySelector('.matches');
    const empty = page.querySelector('.empty');
    const controls = form.elements;
    const groups = Array.from(page.querySelectorAll('.group'));
    const fold = value => value.toLowerCase().normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

    const records = new Map();
    for (const group of groups) {
        for (const list of group.querySelectorAll('.papers')) {
            const venue = list.parentElement.querySelector('.venue');
            for (const row of list.children) {
                const code = row.querySelector('.code').textContent.toLowerCase();
                const fields = [group.dataset.year, row.dataset.kind, code, venue?.textContent || ''];
                for (const field of row.querySelectorAll('.paper h3, .byline, .story, .reference > div')) {
                    fields.push(field.textContent);
                }
                records.set(row, {code, terms: fold(fields.join(' '))});
            }
        }
    }

    function update() {
        const words = fold(controls.query.value).split(' ').filter(Boolean);
        const kind = controls.kind.value;
        const year = controls.year.value;
        let matches = 0;
        for (const [row, {code, terms}] of records) {
            row.hidden = !((!kind || kind === row.dataset.type) &&
                (!year || year === row.closest('.group').dataset.year) &&
                words.every(word => /^[jcwtp]\d+$/.test(word) ? code === word : terms.includes(word)));
            if (!row.hidden) matches++;
        }
        for (const group of groups) {
            for (const block of group.querySelectorAll('.venue-group')) {
                block.hidden = !block.querySelector('li:not([hidden])');
            }
            group.hidden = !group.querySelector('li:not([hidden])');
        }
        counter.textContent = matches === records.size ? matches + ' entries' : matches + ' of ' + records.size + ' entries';
        counter.hidden = form.hidden && matches === records.size;
        empty.hidden = matches !== 0;
    }
    function clear() {
        controls.query.value = controls.kind.value = controls.year.value = '';
        update();
    }
    function toggleSearch(open) {
        form.hidden = !open;
        finder.setAttribute('aria-expanded',String(open));
        finder.textContent = open ? 'Hide search' : 'Search and filter';
        update();
        if (open) controls.query.focus({preventScroll:true});
    }
    finder.addEventListener('click', () => toggleSearch(form.hidden));
    form.addEventListener('input',update);
    form.addEventListener('change',update);
    form.addEventListener('submit',event => {event.preventDefault(); update()});
    form.addEventListener('reset',event => {event.preventDefault(); clear(); controls.query.focus({preventScroll:true})});
    form.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !controls.query.value) {
            toggleSearch(false);
            finder.focus();
        }
    });
    for (const link of page.querySelectorAll('a[href^="#"]')) {
        link.addEventListener('click',event => {
            const target = page.querySelector(link.getAttribute('href'));
            if (!target) return;
            event.preventDefault();
            if (target.closest('[hidden]')) clear();
            target.focus({preventScroll:true});
            target.scrollIntoView({block:target.matches('li') ? 'center' : 'start'});
        });
    }
    update();
})();
