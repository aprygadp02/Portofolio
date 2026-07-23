// ============================================
// CUSTOM CURSOR
// ============================================
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursor-dot');

let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // Dot follows instantly
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
});

// Ring follows with slight lag for smooth feel
// function animateCursor() {
//     cursorX += (mouseX - cursorX) * 0.12;
//     cursorY += (mouseY - cursorY) * 0.12;
//     cursor.style.left = cursorX + 'px';
//     cursor.style.top  = cursorY + 'px';
//     requestAnimationFrame(animateCursor);
// }
// animateCursor();

// // Hover effect on interactive elements
// const hoverTargets = document.querySelectorAll('a, button, .tech-badge, .stats-card');
// hoverTargets.forEach(el => {
//     el.addEventListener('mouseenter', () => {
//         cursor.classList.add('hovered');
//         cursorDot.classList.add('hovered');
//     });
//     el.addEventListener('mouseleave', () => {
//         cursor.classList.remove('hovered');
//         cursorDot.classList.remove('hovered');
//     });
// });

// // Hide cursor when leaving window
// document.addEventListener('mouseleave', () => {
//     cursor.style.opacity = '0';
//     cursorDot.style.opacity = '0';
// });
// document.addEventListener('mouseenter', () => {
//     cursor.style.opacity = '1';
//     cursorDot.style.opacity = '1';
// });

// ============================================
// TYPING ANIMATION
// ============================================
const typedEl = document.getElementById('typed-text');
if (typedEl) {
    const words = [
        'Junior Web Developer',
        'Frontend Enthusiast',
        'Informatics Engineer',
        'UI/UX Learner',
        'Problem Solver'
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed   = 80;
    const deletingSpeed = 45;
    const pauseAfterWord = 1800;
    const pauseBeforeType = 400;

    function type() {
        const currentWord = words[wordIndex];

        if (!isDeleting) {
            typedEl.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            if (charIndex === currentWord.length) {
                isDeleting = true;
                setTimeout(type, pauseAfterWord);
                return;
            }
        } else {
            typedEl.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                setTimeout(type, pauseBeforeType);
                return;
            }
        }

        setTimeout(type, isDeleting ? deletingSpeed : typingSpeed);
    }
    setTimeout(type, 800);
}

// ============================================
// MOBILE HAMBURGER MENU
// ============================================
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        mobileMenu.classList.toggle('open');
    });

    // Close menu when a nav link inside is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            mobileMenu.classList.remove('open');
        });
    });
}

// ============================================
// STATS COUNTER ANIMATION
// ============================================
function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const step     = Math.ceil(duration / target);
    let current    = 0;

    const timer = setInterval(() => {
        current++;
        el.textContent = current;
        if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
        }
    }, step);
}

// ============================================
// SCROLL REVEAL + SKILL BAR TRIGGER
// ============================================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Skill bars observer
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            const item = entry.target;
            const bar  = item.querySelector('.skill.bar');
            const targetWidth = bar ? bar.dataset.width : 0;

            setTimeout(() => {
                item.classList.add('visible');
                if (bar) bar.style.width = targetWidth + '%';
            }, i * 120);

            skillObserver.unobserve(item);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.skill-item').forEach(el => skillObserver.observe(el));

// Counter observer
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

// ============================================
// SMOOTH PAGE TRANSITION
// ============================================
async function navigateTo(url) {
    try {
        const response = await fetch(url);
        const html = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const newContent = doc.body.innerHTML;

        if (document.startViewTransition) {
            document.startViewTransition(() => {
                document.body.innerHTML = newContent;
                window.history.pushState({}, '', url);
                initScripts();
            });
        } else {
            window.location.href = url;
        }
    } catch {
        window.location.href = url;
    }
}

document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (link && link.href && link.origin === window.location.origin && !link.hash && !link.target) {
        e.preventDefault();
        navigateTo(link.href);
    }
});

window.addEventListener('popstate', () => location.reload());

// Re-init all scripts after SPA navigation
function initScripts() {
    // Re-run all initializations after innerHTML swap
    // (handled by re-attaching script tag or calling setup functions)
}
