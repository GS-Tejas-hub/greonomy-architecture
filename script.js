/* =====================================================
   GREONOMY ARCHITECTURE - JAVASCRIPT INTERACTIVITY
   ===================================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== Intersection Observer for Scroll Animations ====================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Add stagger animation to children
                const children = entry.target.querySelectorAll('.intel-card, .processor-card, .governance-card, .stack-column, .api-endpoint, .output-type-card');
                children.forEach((child, index) => {
                    child.style.animationDelay = `${index * 0.1}s`;
                    child.classList.add('animate-in');
                });
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('.architecture-section').forEach(section => {
        observer.observe(section);
    });

    // ==================== Smooth Scroll for Navigation ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ==================== Interactive Entry Cards ====================
    const entryCards = document.querySelectorAll('.entry-card');
    entryCards.forEach(card => {
        card.addEventListener('click', function() {
            // Visual feedback
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);

            // Could trigger modal or navigation in real implementation
            const type = this.dataset.type;
            console.log(`Entry point clicked: ${type}`);
        });

        // Keyboard accessibility
        card.setAttribute('tabindex', '0');
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // ==================== Intel Cards Hover Effects ====================
    const intelCards = document.querySelectorAll('.intel-card');
    intelCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Get the accent color and apply glow
            const color = this.dataset.color;
            const colors = {
                green: 'rgba(16, 185, 129, 0.3)',
                blue: 'rgba(59, 130, 246, 0.3)',
                purple: 'rgba(139, 92, 246, 0.3)',
                teal: 'rgba(20, 184, 166, 0.3)',
                orange: 'rgba(249, 115, 22, 0.3)',
                red: 'rgba(239, 68, 68, 0.3)'
            };
            this.style.boxShadow = `0 20px 40px ${colors[color] || 'rgba(0,0,0,0.3)'}`;
        });

        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });

    // ==================== Animate Score Ring on Scroll ====================
    const scoreRing = document.querySelector('.ring-progress');
    if (scoreRing) {
        const scoreObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    scoreRing.style.animation = 'ring-fill 2s ease-out forwards';
                    scoreObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        scoreObserver.observe(document.querySelector('.main-score'));
    }

    // ==================== Counter Animation for Stats ====================
    const animateCounter = (element, target, duration = 2000) => {
        let start = 0;
        const increment = target / (duration / 16);
        
        const updateCounter = () => {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target.toLocaleString() + (element.dataset.suffix || '');
            }
        };
        
        updateCounter();
    };

    // Observe stat values
    const statValues = document.querySelectorAll('.stat-value');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const text = entry.target.textContent;
                const numMatch = text.match(/[\d,]+/);
                if (numMatch) {
                    const num = parseInt(numMatch[0].replace(/,/g, ''));
                    entry.target.dataset.suffix = text.replace(numMatch[0], '');
                    animateCounter(entry.target, num);
                }
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statValues.forEach(stat => statsObserver.observe(stat));

    // ==================== Parallax Effect for Background Shapes ====================
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const shapes = document.querySelectorAll('.shape');
                
                shapes.forEach((shape, index) => {
                    const speed = 0.05 + (index * 0.02);
                    const yPos = scrolled * speed;
                    shape.style.transform = `translateY(${yPos}px)`;
                });
                
                ticking = false;
            });
            ticking = true;
        }
    });

    // ==================== Tooltip System ====================
    const tooltips = document.querySelectorAll('[data-tooltip]');
    tooltips.forEach(element => {
        element.classList.add('tooltip');
    });

    // ==================== Button Ripple Effect ====================
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // ==================== Scroll Progress Indicator ====================
    const createScrollIndicator = () => {
        const indicator = document.createElement('div');
        indicator.className = 'scroll-progress';
        indicator.innerHTML = `
            <svg viewBox="0 0 100 100">
                <circle class="progress-bg" cx="50" cy="50" r="45" />
                <circle class="progress-bar" cx="50" cy="50" r="45" />
            </svg>
        `;
        document.body.appendChild(indicator);

        const progressBar = indicator.querySelector('.progress-bar');
        const circumference = 2 * Math.PI * 45;
        progressBar.style.strokeDasharray = circumference;

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = scrollTop / docHeight;
            const offset = circumference - (progress * circumference);
            progressBar.style.strokeDashoffset = offset;
        });
    };

    // ==================== Keyboard Navigation ====================
    document.addEventListener('keydown', (e) => {
        // Press '/' to jump to search
        if (e.key === '/' && !document.activeElement.matches('input, textarea')) {
            e.preventDefault();
            const searchCard = document.querySelector('.entry-card[data-type="search"]');
            if (searchCard) {
                searchCard.focus();
                searchCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }

        // Press 'Escape' to blur current element
        if (e.key === 'Escape') {
            document.activeElement.blur();
        }
    });

    // ==================== Theme Color Meta Tag Update ====================
    const updateThemeColor = () => {
        let themeColor = document.querySelector('meta[name="theme-color"]');
        if (!themeColor) {
            themeColor = document.createElement('meta');
            themeColor.name = 'theme-color';
            document.head.appendChild(themeColor);
        }
        themeColor.content = '#0A0F1C';
    };
    updateThemeColor();

    // ==================== Console Welcome Message ====================
    console.log(
        '%c🌿 GREONOMY %c Digital Sustainability Twin Architecture',
        'background: linear-gradient(135deg, #10B981, #3B82F6); color: white; padding: 10px 15px; border-radius: 5px 0 0 5px; font-weight: bold;',
        'background: #1E293B; color: #9CA3AF; padding: 10px 15px; border-radius: 0 5px 5px 0;'
    );
    console.log('Made with 💚 for sustainable futures');

    // ==================== Performance Monitoring (Dev Only) ====================
    if (window.performance) {
        window.addEventListener('load', () => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`⚡ Page loaded in ${pageLoadTime}ms`);
        });
    }

});

// ==================== Add Ripple CSS Dynamically ====================
const rippleStyles = document.createElement('style');
rippleStyles.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-effect 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-effect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .scroll-progress {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 60px;
        height: 60px;
        z-index: 1000;
    }
    
    .scroll-progress svg {
        transform: rotate(-90deg);
    }
    
    .scroll-progress circle {
        fill: none;
        stroke-width: 4;
    }
    
    .progress-bg {
        stroke: rgba(255, 255, 255, 0.1);
    }
    
    .progress-bar {
        stroke: #10B981;
        stroke-linecap: round;
        transition: stroke-dashoffset 0.1s;
    }
    
    .visible {
        opacity: 1 !important;
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease-out forwards;
    }
`;
document.head.appendChild(rippleStyles);
