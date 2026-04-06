document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('js-reveal');

    const revealOptions = {
        threshold: 0.18,
        rootMargin: '0px 0px -10% 0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('animate-visible');
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    const targets = document.querySelectorAll('.card, .hero, .preview, .gallery-item, .card-figure');
    targets.forEach(target => observer.observe(target));

    const actionButtons = document.querySelectorAll('.action-button');
    actionButtons.forEach(button => {
        button.addEventListener('click', event => {
            const hash = button.getAttribute('href');
            if (!hash || !hash.startsWith('#')) return;
            const target = document.querySelector(hash);
            if (!target) return;
            event.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            target.focus({ preventScroll: true });
        });
    });
});