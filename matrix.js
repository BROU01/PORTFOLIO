// Matrix Rain Effect for Cyber-Éthique Portfolio
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

// Set canvas size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Matrix characters - cyber theme
const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?/~`';
const charArray = chars.split('');

const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = [];

// Initialize drops
for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * -100;
}

// Draw matrix
function drawMatrix() {
    // Fade effect
    ctx.fillStyle = 'rgba(3, 4, 6, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Text style
    ctx.fillStyle = '#3b82f6';
    ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;

    // Draw characters
    for (let i = 0; i < drops.length; i++) {
        const char = charArray[Math.floor(Math.random() * charArray.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(char, x, y);

        // Reset drop
        if (y > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }

        drops[i]++;
    }
}

// Animation loop
setInterval(drawMatrix, 50);

// ============================================
// SCROLL ANIMATIONS & INTERACTIONS
// ============================================

// Scroll Progress Indicator
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
document.body.prepend(scrollProgress);

window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// Scroll to Top Button
const scrollToTop = document.createElement('button');
scrollToTop.className = 'scroll-to-top';
scrollToTop.innerHTML = '↑';
scrollToTop.setAttribute('aria-label', 'Scroll to top');
document.body.appendChild(scrollToTop);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTop.classList.add('visible');
    } else {
        scrollToTop.classList.remove('visible');
    }
});

scrollToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Scroll Reveal Animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Observe all sections
document.addEventListener('DOMContentLoaded', () => {
    // Sections to reveal
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('reveal');
        observer.observe(section);
    });

    // Stagger children animations
    const timelineItems = document.querySelector('.timeline');
    if (timelineItems) {
        timelineItems.classList.add('stagger-children');
        observer.observe(timelineItems);
    }

    const skillsGrid = document.querySelector('.skills-grid');
    if (skillsGrid) {
        skillsGrid.classList.add('stagger-children');
        observer.observe(skillsGrid);
    }

    const valuesGrid = document.querySelector('.values-grid');
    if (valuesGrid) {
        valuesGrid.classList.add('stagger-children');
        observer.observe(valuesGrid);
    }

    const toolbox = document.querySelector('.toolbox');
    if (toolbox) {
        toolbox.classList.add('stagger-children');
        observer.observe(toolbox);
    }
});

// Add security attributes to external links
document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.setAttribute('rel', 'noopener noreferrer');
});

// Smooth anchor scrolling with offset for fixed nav
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offset = 80; // Height of sticky nav
                const targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Parallax effect for background
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const glow = document.querySelector('.glow');
            if (glow) {
                glow.style.transform = `translate(-30vw, ${scrolled * 0.3 - 30}vw)`;
            }
            ticking = false;
        });
        ticking = true;
    }
});

// Add typing effect to main title (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Keyboard accessibility improvements
document.addEventListener('keydown', (e) => {
    // ESC to close any modals or return to top
    if (e.key === 'Escape') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

// Performance: Reduce motion for users who prefer it
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    // Disable animations
    document.documentElement.style.setProperty('--animation-duration', '0.01ms');
}

console.log('🔒 AMAVI YVES Portfolio - Cyber-Ethical Theme Loaded');
console.log('💻 Matrix Effect: Active');
console.log('🎨 Animations: Ready');
