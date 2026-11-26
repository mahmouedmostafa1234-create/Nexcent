const toggle = document.getElementById('menuToggle');
const menu = document.getElementById('navMenu');

toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.textContent = isOpen ? '✕' : '☰';
    toggle.setAttribute('aria-expanded', isOpen);
});

menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.textContent = isOpen ? '✕' : '☰';
    toggle.setAttribute('aria-expanded', isOpen);
    });
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
        menu.classList.remove('open');
        toggle.textContent = '☰';
        toggle.setAttribute('aria-expanded', 'false');
    }
});

const counters = document.querySelectorAll('.counter');
const helpingSection = document.querySelector('.helping');

function animateCounter(el) {
    const target = +el.dataset.target;
    const duration = 2000;
    const start = performance.now();

    function update(now) {
        const progress = Math.min((now - start) / duration, 1);

        const eased = 1 - Math.pow(1 - progress, 3);

        el.textContent = Math.floor(eased * target).toLocaleString('en-US');

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            el.textContent = target.toLocaleString('en-US');
        }
    }

    requestAnimationFrame(update);
}

const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            counters.forEach(animateCounter);
        }
    });
}, { threshold: 0.2 });

observer.observe(helpingSection);