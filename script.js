// Scrolled nav
const nav = document.getElementById('mainNav');

window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
});

// Hamburger
function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('open');
}

// Reveal on scroll
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });

reveals.forEach(r => observer.observe(r));