// Keep incoming referral tags out of the address bar and same-page links.
(() => {
    if (!location.search) return;
    const url = new URL(location.href);
    for (const [key, value] of [...url.searchParams]) {
        if (/^(utm_.*|ref|referrer|source)$/i.test(key) && /chatgpt/i.test(value)) {
            url.searchParams.delete(key, value);
        }
    }
    if (url.href !== location.href) history.replaceState(history.state, '', url.href);
})();
