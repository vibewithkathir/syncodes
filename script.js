// SYNCODES 2026 - Premium JavaScript

// --- 1. CUSTOM CURSOR ---
(function initCursor() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const glow = document.querySelector('.cursor-glow');
    const dot = document.querySelector('.cursor-dot');
    const trail = document.querySelector('.cursor-trail');
    if (!dot) return;
    let mx = 0, my = 0, tx = 0, ty = 0;
    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        dot.style.left = mx + 'px'; dot.style.top = my + 'px';
        if (glow) { glow.style.left = mx + 'px'; glow.style.top = my + 'px'; }
    });
    function loop() {
        tx += (mx - tx) * 0.1; ty += (my - ty) * 0.1;
        if (trail) { trail.style.left = tx + 'px'; trail.style.top = ty + 'px'; }
        requestAnimationFrame(loop);
    }
    loop();
    document.querySelectorAll('a, button, .feature-card, .highlight-card, .accordion-trigger, .perk-pill').forEach(el => {
        el.addEventListener('mouseenter', () => { if (trail) { trail.style.width = '50px'; trail.style.height = '50px'; } if (dot) { dot.style.width = '10px'; dot.style.height = '10px'; } });
        el.addEventListener('mouseleave', () => { if (trail) { trail.style.width = '28px'; trail.style.height = '28px'; } if (dot) { dot.style.width = '6px'; dot.style.height = '6px'; } });
    });
})();

// --- 2. NAVBAR SCROLL ---
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    navbar && (window.scrollY > 60 ? navbar.classList.add('scrolled') : navbar.classList.remove('scrolled'));
}, { passive: true });

// --- 3. MOBILE MENU ---
const mobileToggle = document.getElementById('mobile-toggle');
const navLinks = document.getElementById('nav-links');
if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        const spans = mobileToggle.querySelectorAll('span');
        spans[0].style.transform = open ? 'rotate(45deg) translate(5px, 5px)' : '';
        spans[1].style.opacity = open ? '0' : '';
        spans[2].style.transform = open ? 'rotate(-45deg) translate(5px, -5px)' : '';
    });
    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            mobileToggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
        });
    });
}

// --- 4. COUNTDOWN TIMER ---
const TARGET_DATE = new Date('2026-05-24T00:00:00+05:30');
function updateCountdown() {
    const diff = TARGET_DATE - new Date();
    const pad = n => String(Math.max(0, n)).padStart(2, '0');
    if (diff <= 0) {
        ['days','hours','minutes','seconds'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = '00'; });
        return;
    }
    const s = Math.floor(diff / 1000);
    const vals = { days: Math.floor(s/86400), hours: Math.floor((s%86400)/3600), minutes: Math.floor((s%3600)/60), seconds: s%60 };
    Object.entries(vals).forEach(([id, v]) => {
        const el = document.getElementById(id);
        if (!el) return;
        const newVal = pad(v);
        if (el.textContent !== newVal) {
            el.style.transform = 'scale(1.15)';
            el.style.transition = 'transform 0.15s';
            setTimeout(() => { el.textContent = newVal; el.style.transform = ''; }, 80);
        }
    });
}
updateCountdown();
setInterval(updateCountdown, 1000);

// --- 5. STATS COUNTER ANIMATION ---
function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count') || el.textContent, 10);
    if (isNaN(target)) return;
    const duration = 2000;
    const start = performance.now();
    function step(now) {
        const p = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(ease * target);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target;
    }
    requestAnimationFrame(step);
}

// --- 6. SCROLL REVEAL + STATS ---
function initScrollReveal() {
    const els = document.querySelectorAll('.scroll-reveal, .stat-item, .feature-card, .highlight-card, .timeline-item, .accordion-item, .footer-brand, .footer-nav, .footer-contact, .perk-pill');
    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const delay = parseInt(el.getAttribute('data-delay') || '0');
            setTimeout(() => {
                el.classList.add('visible');
                el.querySelectorAll('.stat-value').forEach(s => animateCounter(s));
            }, delay);
            io.unobserve(el);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
}
initScrollReveal();

// --- 7. ACTIVE NAV ON SCROLL ---
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');
const sectionObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navItems.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
    });
}, { rootMargin: '-30% 0px -60% 0px' });
sections.forEach(s => sectionObs.observe(s));

// --- 8. SMOOTH SCROLL ---
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        const href = link.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
});

// --- 9. FAQ ACCORDION ---
document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion-item');
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.accordion-item').forEach(i => {
            i.classList.remove('open');
            const b = i.querySelector('.accordion-body');
            if (b) b.style.height = '0';
            const t = i.querySelector('.accordion-trigger');
            if (t) t.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
            item.classList.add('open');
            trigger.setAttribute('aria-expanded', 'true');
            const body = item.querySelector('.accordion-body');
            if (body) {
                const content = body.querySelector('.accordion-content');
                body.style.height = (content ? content.offsetHeight : 200) + 'px';
            }
        }
    });
});

// --- 10. NOTIFY FORM ---
const notifyForm = document.getElementById('notify-form');
const notifyBtn = document.getElementById('notify-btn');
if (notifyForm) {
    notifyForm.addEventListener('submit', e => {
        e.preventDefault();
        const email = document.getElementById('notify-email');
        if (!email || !email.value) return;
        if (notifyBtn) { notifyBtn.classList.add('success'); notifyBtn.disabled = true; }
        setTimeout(() => {
            if (notifyBtn) { notifyBtn.classList.remove('success'); notifyBtn.disabled = false; }
            notifyForm.reset();
        }, 4000);
    });
}

// --- 11. REGISTER BTN ---
const registerBtn = document.getElementById('register-btn');
if (registerBtn) {
    registerBtn.addEventListener('click', () => {
        const notifyEl = document.getElementById('notify');
        if (notifyEl) notifyEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
}

// --- 12. PARTICLE CANVAS ---
(function initParticles() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H;
    function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
    resize();
    window.addEventListener('resize', resize, { passive: true });
    const N = 55;
    const particles = Array.from({ length: N }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.3,
        a: Math.random() * 0.45 + 0.1,
        color: Math.random() > 0.5 ? '168,85,247' : Math.random() > 0.5 ? '244,114,182' : '34,211,238'
    }));
    function draw() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach((p, i) => {
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0 || p.x > W) p.vx *= -1;
            if (p.y < 0 || p.y > H) p.vy *= -1;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color},${p.a})`;
            ctx.fill();
            for (let j = i + 1; j < particles.length; j++) {
                const q = particles[j];
                const dx = p.x - q.x, dy = p.y - q.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 130) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.strokeStyle = `rgba(168,85,247,${0.08 * (1 - dist / 130)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        });
        requestAnimationFrame(draw);
    }
    draw();
})();

// --- 13. CARD TILT EFFECT ---
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
        const dy = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        card.style.transform = `translateY(-6px) perspective(700px) rotateY(${dx*5}deg) rotateX(${-dy*3}deg)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

// --- 14. TIMELINE PROGRESS ---
function updateTimelineProgress() {
    const section = document.querySelector('.timeline-section');
    const progress = document.getElementById('timeline-progress');
    if (!section || !progress) return;
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight;
    const pct = Math.min(Math.max((vh - rect.top) / (rect.height + vh) * 1.6, 0), 1);
    progress.style.height = (pct * 100) + '%';
}
window.addEventListener('scroll', updateTimelineProgress, { passive: true });
updateTimelineProgress();

// --- 15. MENTOR MODAL LOGIC ---
const mentorData = {
    kathir: {
        name: 'Kathir M',
        role: 'Lead Organizer & Web Expert',
        avatar: 'KM',
        color: 'purple',
        tags: ['Full-Stack Dev', 'Cloud Hosting', 'System Architecture', 'UI/UX Strategy'],
        bio: 'An experienced professional and visionary in full-stack website development, scalable hosting architectures, and digital entrepreneurship. Kathir has a proven track record of successfully architecting, launching, and selling more than 10 high-value web projects. His deep understanding of market trends and server infrastructure makes him an invaluable guide for mastering the art of building and monetizing modern web platforms.',
        socials: [
            { icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>', link: '#' },
            { icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>', link: '#' }
        ]
    },
    adhiraaj: {
        name: 'Adhiraaj Deb',
        role: 'Lead Organizer & App Specialist',
        avatar: 'AD',
        color: 'cyan',
        tags: ['Mobile Development', 'Cross-Platform', 'System Design', 'Native Performance'],
        bio: 'An exceptional talent and architectural mastermind in building complex applications completely from scratch. Adhiraaj provides top-tier, end-to-end app development services and has extensive experience in deploying robust solutions across multiple platforms. Having successfully built and sold more than 3 large-scale commercial apps, his insights into mobile-first development and service-oriented architectures will push your coding limits to the next level.',
        socials: [
            { icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>', link: '#' },
            { icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>', link: '#' }
        ]
    }
};

window.openMentorModal = function(id) {
    const data = mentorData[id];
    if (!data) return;

    document.getElementById('modal-name').textContent = data.name;
    document.getElementById('modal-role').textContent = data.role;
    document.getElementById('modal-bio').textContent = data.bio;
    
    const avatarWrap = document.getElementById('modal-avatar');
    avatarWrap.querySelector('span').textContent = data.avatar;
    avatarWrap.className = 'mentor-avatar avatar-' + data.color;
    document.getElementById('modal-glow').className = 'mentor-glow glow-' + data.color;

    document.getElementById('modal-tags').innerHTML = data.tags.map(tag => `<span class="modal-tag">${tag}</span>`).join('');
    
    document.getElementById('modal-socials').innerHTML = data.socials.map(social => `
        <a href="${social.link}" target="_blank" rel="noopener noreferrer" class="modal-social-link">
            ${social.icon}
        </a>
    `).join('');

    document.getElementById('mentor-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeMentorModal = function(e) {
    if (e && e.target !== document.getElementById('mentor-modal') && !e.target.closest('.modal-close')) {
        return; 
    }
    document.getElementById('mentor-modal').classList.remove('active');
    document.body.style.overflow = '';
};

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMentorModal();
});