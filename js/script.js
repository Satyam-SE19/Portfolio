const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
if (menuIcon && navbar) {
    menuIcon.onclick = () => {
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    };
}

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const top = window.scrollY;
    if (header) header.classList.toggle('sticky', top > 80);
    sections.forEach(sec => {
        const offset = sec.offsetTop - 170;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');
        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => link.classList.remove('active'));
            const active = document.querySelector(`header nav a[href*="${id}"]`);
            if (active) active.classList.add('active');
        }
    });
    if (menuIcon) menuIcon.classList.remove('bx-x');
    if (navbar) navbar.classList.remove('active');
});

navLinks.forEach(link => link.addEventListener('click', () => {
    if (menuIcon) menuIcon.classList.remove('bx-x');
    if (navbar) navbar.classList.remove('active');
}));

const darkModeIcon = document.querySelector('#darkMode-icon');
if (darkModeIcon) {
    darkModeIcon.onclick = () => {
        darkModeIcon.classList.toggle('bx-sun');
        document.body.classList.toggle('dark-mode');
    };
}

const sectionsToAnimate = document.querySelectorAll('.interactive-fade');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });
sectionsToAnimate.forEach(section => revealObserver.observe(section));

// Hero name — continuous type / delete loop
const nameTypeEl = document.querySelector('.name-type-text');
const NAME_FULL = 'Satyam Singh';
let nameCharIdx = 0;
let nameDeleting = false;

function nameTypeLoop() {
    if (!nameTypeEl) return;
    if (!nameDeleting) {
        nameTypeEl.textContent = NAME_FULL.slice(0, nameCharIdx + 1);
        nameCharIdx++;
        if (nameCharIdx === NAME_FULL.length) {
            nameDeleting = true;
            setTimeout(nameTypeLoop, 1600);
            return;
        }
    } else {
        nameTypeEl.textContent = NAME_FULL.slice(0, nameCharIdx - 1);
        nameCharIdx--;
        if (nameCharIdx === 0) {
            nameDeleting = false;
        }
    }
    setTimeout(nameTypeLoop, nameDeleting ? 55 : 95);
}
if (nameTypeEl) nameTypeLoop();

// fallback typed text effect
const typeTargets = document.querySelectorAll('.type-text');
const texts = ['Full Stack Developer', 'Frontend Engineer', 'Problem Solver'];
let tIdx = 0;
let charIdx = 0;
let deleting = false;

function typeLoop() {
    typeTargets.forEach(el => {
        const currentText = texts[tIdx % texts.length];
        if (!deleting) {
            el.textContent = currentText.slice(0, charIdx + 1);
            charIdx++;
            if (charIdx === currentText.length) {
                deleting = true;
                setTimeout(typeLoop, 900);
                return;
            }
        } else {
            el.textContent = currentText.slice(0, charIdx - 1);
            charIdx--;
            if (charIdx === 0) {
                deleting = false;
                tIdx++;
            }
        }
    });
    setTimeout(typeLoop, deleting ? 70 : 90);
}
if (typeTargets.length) typeLoop();

const skillCards = document.querySelectorAll('.skill-card');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progress = entry.target.querySelector('.skill-progress');
            const value = Number(entry.target.dataset.skill || 0);
            if (progress) progress.style.width = `${value}%`;
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.35 });
skillCards.forEach(card => skillObserver.observe(card));
