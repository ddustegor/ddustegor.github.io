document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('header nav ul li a[href^="#"]');
    const tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        const target = document.getElementById(tab.hash.slice(1));
        if (!target || !target.classList.contains('tab-content')) return;

        tab.addEventListener('click', function(event) {
            event.preventDefault();

            tabs.forEach(item => item.classList.remove('active'));
            tabContents.forEach(content => content.style.display = 'none');

            target.style.display = 'block';
            tab.classList.add('active');
        });
    });
});
