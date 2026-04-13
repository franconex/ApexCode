// ========================================
// APEXCODE - LANDING PAGE JS
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    
    // --- VIDEO LOOP FIX - Forzar loop infinito ---
    const allVideos = document.querySelectorAll('video');
    
    allVideos.forEach(video => {
        // Asegurar que el video tenga los atributos correctos
        video.setAttribute('autoplay', '');
        video.setAttribute('muted', '');
        video.setAttribute('loop', '');
        video.setAttribute('playsinline', '');
        
        // Forzar reproducción
        video.play().catch(() => {});
        
        // Si el video termina, reiniciar inmediatamente
        video.addEventListener('ended', () => {
            video.currentTime = 0;
            video.play().catch(() => {});
        });
        
        // Si se pausa por alguna razón, reanudar
        video.addEventListener('pause', () => {
            if (!video.ended) {
                video.play().catch(() => {});
            }
        });
    });

    // --- NAVBAR TOGGLE ---
    const navbarToggle = document.getElementById('navbarToggle');
    const navbarMenu = document.getElementById('navbarMenu');
    
    if (navbarToggle && navbarMenu) {
        navbarToggle.addEventListener('click', () => {
            navbarMenu.classList.toggle('active');
            navbarToggle.classList.toggle('active');
        });

        navbarMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navbarMenu.classList.remove('active');
                navbarToggle.classList.remove('active');
            });
        });

        document.addEventListener('click', (e) => {
            if (!navbarMenu.contains(e.target) && !navbarToggle.contains(e.target)) {
                navbarMenu.classList.remove('active');
                navbarToggle.classList.remove('active');
            }
        });
    }

    // --- NAVBAR SCROLL EFFECT ---
    const navbar = document.getElementById('navbar');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // --- SMOOTH SCROLL ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- SCROLL ANIMATIONS ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.servicio-card, .stat-item, .testimonio-card, .proceso-step, .feature-item, .tech-logo-item, .pillar-card').forEach((el, i) => {
        el.classList.add('fade-in');
        el.style.transitionDelay = `${(i % 4) * 0.08}s`;
        observer.observe(el);
    });

    // --- COUNTER ANIMATION ---
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;

                const update = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(update);
                    } else {
                        counter.textContent = target;
                    }
                };

                update();
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number').forEach(c => counterObserver.observe(c));

    // --- FORM ---
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            if (!data.nombre || !data.email || !data.servicio || !data.mensaje) {
                showNotification('Completá todos los campos requeridos', 'error');
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                showNotification('Ingresá un email válido', 'error');
                return;
            }
            
            console.log('Form:', data);
            showNotification('¡Mensaje enviado! Te contactaremos pronto.', 'success');
            this.reset();
        });
    }

    // --- NOTIFICATIONS ---
    function showNotification(message, type = 'success') {
        const n = document.createElement('div');
        n.textContent = message;
        n.style.cssText = `
            position: fixed; top: 100px; right: 20px; padding: 1.2rem 1.8rem;
            background: ${type === 'success' ? '#00b4d8' : '#ef4444'};
            color: white; font-family: var(--font-primary); font-weight: 600;
            border: 2px solid #012a5e; box-shadow: 5px 5px 0 #012a5e;
            z-index: 10000; animation: slideIn 0.3s ease;
        `;
        document.body.appendChild(n);
        setTimeout(() => {
            n.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => n.remove(), 300);
        }, 4000);
    }

    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
    `;
    document.head.appendChild(style);

    // --- PARALLAX HERO ---
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            if (scrolled < window.innerHeight) {
                heroVideo.style.transform = `translate(-50%, calc(-50% + ${scrolled * 0.25}px))`;
            }
        });
    }

    // --- REDUCE MOTION ---
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll('.fade-in').forEach(el => el.style.transition = 'none');
    }

});
