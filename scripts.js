// ==================== SCROLL NAVIGATION ====================
function scrollToSection(id) {
    const el = document.getElementById('section-' + id);
    if (el) {
        const offset = 80;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    }
}

// ==================== ACTIVE NAV ====================
const sections = document.querySelectorAll('.section[id]');
const navItems = document.querySelectorAll('.nav-item[data-section]');
function updateActiveNav() {
    let current = '';
    sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top <= 120) current = sec.id.replace('section-', '');
    });
    navItems.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.section === current) btn.classList.add('active');
    });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

// ==================== CURSOR ====================
(function() {
    if (!window.matchMedia('(pointer:fine)').matches) return;
    const dot = document.getElementById('clay-cursor');
    const ring = document.getElementById('clay-cursor-ring');
    let mx = 0, my = 0, rx = 0, ry = 0, active = false;

    document.addEventListener('mousemove', (e) => {
        mx = e.clientX; my = e.clientY;
        if (!active) {
            active = true;
            dot.style.opacity = '1';
            ring.style.opacity = '0.6';
        }
        dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    });
    function lerp(a, b, t) { return a + (b - a) * t; }
    (function animRing() {
        rx = lerp(rx, mx, 0.14); ry = lerp(ry, my, 0.14);
        ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
        requestAnimationFrame(animRing);
    })();

    document.addEventListener('mouseover', (e) => {
        const el = e.target.closest('a, button, .contact-card, .project-card, .writing-item, .explore-card, .creative-card, .passion-panel, .skill-card, .bio-card');
        if (el) {
            dot.style.width = '14px'; dot.style.height = '14px'; dot.style.margin = '-7px 0 0 -7px';
            ring.style.width = '52px'; ring.style.height = '52px'; ring.style.margin = '-26px 0 0 -26px';
            ring.style.borderColor = 'var(--accent)';
            if (el.classList.contains('project-card') || el.classList.contains('explore-card')) {
                 ring.style.background = 'rgba(124,58,237,0.05)';
            }
        } else {
            dot.style.width = '10px'; dot.style.height = '10px'; dot.style.margin = '-5px 0 0 -5px';
            ring.style.width = '36px'; ring.style.height = '36px'; ring.style.margin = '-18px 0 0 -18px';
            ring.style.borderColor = 'rgba(124,58,237,0.35)';
            ring.style.background = 'transparent';
        }
    });
})();

// ==================== MAGNETIC EFFECT ====================
const magneticElements = document.querySelectorAll('.nav-item, .contact-card, .wing-icons i, .c-icon-box');
magneticElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    el.addEventListener('mouseleave', () => {
        el.style.transform = `translate(0, 0)`;
    });
});

// ==================== 3D TILT EFFECT ====================
const tiltCards = document.querySelectorAll('.project-card, .explore-card, .creative-card, .passion-panel, .skill-card, .bio-card');
tiltCards.forEach(card => {
    card.classList.add('shine-parent');
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const xPercent = (x / rect.width - 0.5) * 20; // 10deg max
        const yPercent = (y / rect.height - 0.5) * -20;
        card.style.transform = `perspective(1000px) rotateX(${yPercent}deg) rotateY(${xPercent}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
    });
});

// ==================== SCROLL REVEAL ====================
const revealOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, revealOptions);

document.querySelectorAll('.section, .passion-panel, .skill-card, .project-card, .writing-item, .creative-card, .attainment-row, .explore-card, .bio-card, .management-card').forEach(el => {
    el.classList.add('reveal-hidden');
    revealObserver.observe(el);
});
// Stagger children of specific parents
document.querySelectorAll('.passions-container, .skills-grid, .projects-grid, .creative-grid, .attainment-list, .explore-content, .rs-contact-grid').forEach(parent => {
    Array.from(parent.children).forEach((child, i) => {
        child.classList.add(`stagger-${(i % 4) + 1}`);
    });
});

// ==================== HOME PARALLAX ====================
const k1 = document.getElementById('k1');
const k2 = document.getElementById('k2');
const k3 = document.getElementById('k3');
const heroTitle = document.getElementById('heroTitle');
const hex1 = document.getElementById('hex1');
document.addEventListener('mousemove', (e) => {
    const homeSection = document.getElementById('section-home');
    if (!homeSection) return;
    const rect = homeSection.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    const x = e.clientX, y = e.clientY;
    const xMove = (window.innerWidth / 2 - x) / 24;
    const yMove = (window.innerHeight / 2 - y) / 24;
    if (k1) k1.style.transform = `translate(${xMove}px,${yMove}px)`;
    if (k2) k2.style.transform = `translate(${-xMove*1.4}px,${-yMove*0.5}px)`;
    if (k3) k3.style.transform = `translate(${xMove*0.7}px,${-yMove*1.1}px)`;
    if (heroTitle) {
        const rx = (y - window.innerHeight/2) / 55;
        const ry = (x - window.innerWidth/2) / 55;
        heroTitle.style.transform = `rotateX(${-rx}deg) rotateY(${ry}deg)`;
    }
    if (hex1 && Math.random() > 0.97) {
        const h = () => Math.floor(Math.random()*255).toString(16).toUpperCase().padStart(2,'0');
        hex1.innerText = `0x${h()} 0x${h()} 0x${h()} 0x${h()}`;
    }
});

// ==================== ABOUT PARALLAX ====================
const pillAnchor = document.getElementById('pillAnchor');
const pillShroud = document.getElementById('pillShroud');
const vChamber = document.querySelector('.visual-chamber');
document.addEventListener('mousemove', (e) => {
    const aboutSection = document.getElementById('section-about');
    if (!aboutSection) return;
    const rect = aboutSection.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    if (vChamber && pillAnchor) {
        const cr = vChamber.getBoundingClientRect();
        if (e.clientX > cr.left) {
            const x = (e.clientX - cr.left - cr.width/2) / 30;
            const y = (e.clientY - cr.top - cr.height/2) / 30;
            pillAnchor.style.transform = `translate(${x}px,${y}px) rotateY(${x/2}deg) rotateX(${-y/2}deg)`;
            if (pillShroud) pillShroud.style.transform = `translate(${-x/2}px,${-y/2}px)`;
        }
    }
});
if (vChamber) vChamber.addEventListener('mouseleave', () => {
    if (pillAnchor) pillAnchor.style.transform = 'translate(0,0) rotateY(0) rotateX(0)';
    if (pillShroud) pillShroud.style.transform = 'translate(0,0)';
});

// ==================== MODAL ====================
function openContactModal() {
    document.getElementById('contact-modal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}
function closeContactModal() {
    document.getElementById('contact-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
}
document.getElementById('contact-modal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeContactModal();
});
