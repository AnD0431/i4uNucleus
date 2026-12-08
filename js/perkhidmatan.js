const menu = document.getElementById('navLinks');
const menuButton = document.getElementById('menuBtn');
function setMenu(open) {
    menu.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    menuButton.querySelector('i').className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
}
menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
        setMenu(false);
        menuButton.focus();
    }
});
const search = document.getElementById('serviceSearch');
const cards = [...document.querySelectorAll('.service-link-card')];
const status = document.getElementById('serviceStatus');
const sections = [...document.querySelectorAll('.service-section')];
document.getElementById('searchBtn').addEventListener('click', () => {
    search.scrollIntoView({block: 'center'});
    search.focus({preventScroll: true});
});
const tabs = [...document.querySelectorAll('[role="tab"]')];
let activeCategory = 'dalaman';

function filterServices() {
    const query = search.value.trim().toLocaleLowerCase('ms');
    let visible = 0;
    sections.forEach(section => {
        const active = section.id === activeCategory;
        section.hidden = !active;
        section.querySelectorAll('.service-link-card').forEach(card => {
            const matches = card.querySelector('h3').textContent.toLocaleLowerCase('ms').includes(query);
            card.hidden = !matches;
            if (active && matches) visible++;
        });
    });
    status.textContent = query
        ? `${visible} perkhidmatan ${activeCategory} ditemui.`
        : `${visible} perkhidmatan ${activeCategory} disenaraikan.`;
    document.getElementById('servicesEmpty').hidden = visible > 0;
}

function selectCategory(category, updateURL = false) {
    activeCategory = tabs.some(tab => tab.getAttribute('aria-controls') === category) ? category : 'dalaman';
    search.value = '';
    search.setAttribute('aria-controls', activeCategory);
    search.placeholder = `Cari perkhidmatan ${activeCategory}…`;
    tabs.forEach(tab => {
        const selected = tab.getAttribute('aria-controls') === activeCategory;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
    });
    filterServices();
    if (updateURL && window.location.hash !== `#${activeCategory}`) {
        window.history.pushState(null, '', `#${activeCategory}`);
    }
}

tabs.forEach((tab, index) => {
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    tab.querySelector('span').textContent = panel.querySelectorAll('.service-link-card').length;
    tab.addEventListener('click', () => selectCategory(panel.id, true));
    tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        tabs[next].focus();
        selectCategory(tabs[next].getAttribute('aria-controls'), true);
    });
});
search.addEventListener('input', filterServices);
window.addEventListener('hashchange', () => selectCategory(window.location.hash.slice(1)));
window.addEventListener('popstate', () => selectCategory(window.location.hash.slice(1)));
cards.forEach(card => {
    const configured = Boolean((card.getAttribute('href') || '').trim()) && card.getAttribute('href') !== '#';
    if (configured) {
        card.removeAttribute('aria-disabled');
        card.removeAttribute('tabindex');
        card.querySelector('.service-link-status').textContent = 'Buka laman';
    }
    card.addEventListener('click', event => {
        if (!configured) {
            event.preventDefault();
            status.textContent = `Pautan ${card.querySelector('h3').textContent} belum ditetapkan.`;
        }
    });
});
document.getElementById('currentYear').textContent = new Date().getFullYear();
selectCategory(window.location.hash.slice(1));
