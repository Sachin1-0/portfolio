/* script.js - Sachin A Bilingual AI/ML Developer Portfolio */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Language Toggle & Bilingual Translation
    // ==========================================
    const langToggleBtn = document.getElementById('lang-toggle');
    const langLabel = document.getElementById('lang-label');
    const body = document.body;
    
    // Check localStorage or default to English
    let currentLang = localStorage.getItem('sachin_portfolio_lang') || 'en';
    
    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('sachin_portfolio_lang', lang);
        
        // Add smooth transition fade effect
        body.style.opacity = 0;
        
        setTimeout(() => {
            if (lang === 'ja') {
                body.classList.add('lang-ja');
                langLabel.textContent = 'English';
                document.title = 'サチン A | AI・機械学習エンジニア & フルスタック開発者';
            } else {
                body.classList.remove('lang-ja');
                langLabel.textContent = '日本語';
                document.title = 'Sachin A | AI & ML Engineer & Full Stack Developer';
            }
            
            // Translate all nodes
            const translatableNodes = document.querySelectorAll('.translate-node');
            translatableNodes.forEach(node => {
                const translation = node.getAttribute(`data-${lang}`);
                if (translation) {
                    node.innerHTML = translation;
                }
                
                // Translate placeholder attribute dynamically
                const placeholderTranslation = node.getAttribute(`data-placeholder-${lang}`);
                if (placeholderTranslation) {
                    node.setAttribute('placeholder', placeholderTranslation);
                }
            });
            
            body.style.opacity = 1;
        }, 200);
    }
    
    // Transition styling in JS to ensure clean opacity load
    body.style.transition = 'opacity 0.25s ease';
    
    // Initialise language
    setLanguage(currentLang);
    
    langToggleBtn.addEventListener('click', () => {
        const targetLang = currentLang === 'en' ? 'ja' : 'en';
        setLanguage(targetLang);
    });

    // ==========================================
    // 2. Interactive Canvas Neural Network
    // ==========================================
    const canvas = document.getElementById('neuralCanvas');
    const ctx = canvas.getContext('2d');
    const container = canvas.parentElement;
    
    let width = canvas.width = container.clientWidth;
    let height = canvas.height = container.clientHeight;
    
    const particles = [];
    const maxParticles = 48;
    const connectionDist = 100;
    const mouseRadius = 140;
    
    const mouse = {
        x: null,
        y: null,
        active: false
    };
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            // Slow elegant speeds
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1.5;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            // Boundary bounce
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
            
            // Mouse gravity pull (subtle)
            if (mouse.active && mouse.x && mouse.y) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < mouseRadius) {
                    const force = (mouseRadius - dist) / mouseRadius;
                    this.x += (dx / dist) * force * 0.3;
                    this.y += (dy / dist) * force * 0.3;
                }
            }
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 242, 254, 0.7)';
            ctx.fill();
        }
    }
    
    // Spawn particles
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }
    
    // Render loop
    function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        
        // Draw and update connections
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            // Connect to other particles
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < connectionDist) {
                    const alpha = (1 - (dist / connectionDist)) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
            
            // Connect to cursor
            if (mouse.active && mouse.x && mouse.y) {
                const dx = particles[i].x - mouse.x;
                const dy = particles[i].y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < mouseRadius) {
                    const alpha = (1 - (dist / mouseRadius)) * 0.25;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(animateParticles);
    }
    
    animateParticles();
    
    // Interaction listeners
    container.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
    });
    
    container.addEventListener('mouseleave', () => {
        mouse.active = false;
        mouse.x = null;
        mouse.y = null;
    });
    
    // Handle container resize
    window.addEventListener('resize', () => {
        width = canvas.width = container.clientWidth;
        height = canvas.height = container.clientHeight;
    });

    // ==========================================
    // 3. Reusable Horizontal Swipe/Drag Carousel Engine
    // ==========================================
    function initHorizontalSlider(carouselId, trackerBarId) {
        const carousel = document.getElementById(carouselId);
        const trackerBar = document.getElementById(trackerBarId);
        if (!carousel || !trackerBar) return;
        
        let isDown = false;
        let startX;
        let scrollLeft;
        let velocity = 0;
        let lastX = 0;
        let momentumID;
        let dragMoveOffset = 0; // Check if user dragged or just clicked
        
        // Update the visual scroll progress bar tracker
        function updateScrollTracker() {
            const maxScroll = carousel.scrollWidth - carousel.clientWidth;
            if (maxScroll <= 0) return;
            
            const scrollPercent = (carousel.scrollLeft / maxScroll) * 100;
            
            // Progress bar visual width moves left across tracker container
            trackerBar.style.left = `${scrollPercent * 0.8}%`; 
        }
        
        // Attach listener for manual scrolling
        carousel.addEventListener('scroll', updateScrollTracker);
        window.addEventListener('resize', updateScrollTracker);
        setTimeout(updateScrollTracker, 500); // Trigger once loaded
        
        carousel.addEventListener('mousedown', (e) => {
            isDown = true;
            carousel.style.scrollBehavior = 'auto'; // Disable smooth scroll to follow mouse closely
            startX = e.pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
            lastX = e.pageX;
            dragMoveOffset = 0;
            cancelAnimationFrame(momentumID);
        });
        
        carousel.addEventListener('mouseleave', () => {
            isDown = false;
            if (velocity !== 0) startMomentum();
        });
        
        carousel.addEventListener('mouseup', () => {
            isDown = false;
            carousel.style.scrollBehavior = 'smooth';
            if (velocity !== 0) startMomentum();
        });
        
        carousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 1.5; // Drag sensitivity
            carousel.scrollLeft = scrollLeft - walk;
            
            // Drag calculation
            dragMoveOffset += Math.abs(e.pageX - lastX);
            
            // Calculate velocity for inertia physics
            velocity = e.pageX - lastX;
            lastX = e.pageX;
        });
        
        // Inertia math logic
        function startMomentum() {
            carousel.scrollLeft -= velocity;
            velocity *= 0.92; // Friction deceleration
            
            if (Math.abs(velocity) > 0.5) {
                momentumID = requestAnimationFrame(startMomentum);
            }
        }
        
        // Touch swipe support (Mobile)
        carousel.addEventListener('touchstart', (e) => {
            carousel.style.scrollBehavior = 'auto';
            startX = e.touches[0].pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
            lastX = e.touches[0].pageX;
            cancelAnimationFrame(momentumID);
        }, { passive: true });
        
        carousel.addEventListener('touchmove', (e) => {
            const x = e.touches[0].pageX - carousel.offsetLeft;
            const walk = (x - startX) * 1.2;
            carousel.scrollLeft = scrollLeft - walk;
            velocity = e.touches[0].pageX - lastX;
            lastX = e.touches[0].pageX;
        }, { passive: true });
        
        carousel.addEventListener('touchend', () => {
            carousel.style.scrollBehavior = 'smooth';
            if (Math.abs(velocity) > 0.5) {
                startMomentum();
            }
        });

        // Prevent trigger navigation clicks if user actually dragged
        const interactiveLinks = carousel.querySelectorAll('a, button');
        interactiveLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                if (dragMoveOffset > 10) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                }
            });
        });
    }

    // Initialize Featured Projects and Certifications slider showcases
    initHorizontalSlider('projectsCarousel', 'scrollTracker');
    initHorizontalSlider('certsCarousel', 'certsScrollTracker');

    // ==========================================
    // 4. Sticky Navbar & Responsive Mobile Toggle
    // ==========================================
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when a navigation item is clicked
    document.querySelectorAll('.nav-item a').forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ==========================================
    // 5. Scroll-Spy & Active Section Highlighting
    // ==========================================
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section, footer');
    
    function updateActiveNav() {
        let currentActiveSectionId = 'home';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentActiveSectionId = section.getAttribute('id') || currentActiveSectionId;
            }
        });
        
        navItems.forEach(item => {
            const linkHref = item.querySelector('a').getAttribute('href').substring(1);
            if (linkHref === currentActiveSectionId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();

    // ==========================================
    // 6. Intersection Observer Scroll Reveal
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Reveal once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ==========================================
    // 7. CV Viewer & Printable Resume Triggers (Handled natively by HTML anchor tags)
    // ==========================================

    // ==========================================
    // 8. Futuristic Skills Filtering Control Dashboard
    // ==========================================
    const skillsFilterBtns = document.querySelectorAll('.skills-filter-btn');
    const skillCards = document.querySelectorAll('.floating-skill-card');
    
    skillsFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active state from other buttons
            skillsFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            skillCards.forEach(card => {
                if (filterValue === 'all') {
                    // Clear interaction filters, restore original floats
                    card.classList.remove('dimmed', 'highlighted');
                } else {
                    const matchesCategory = card.classList.contains(`category-${filterValue}`);
                    if (matchesCategory) {
                        card.classList.remove('dimmed');
                        card.classList.add('highlighted');
                    } else {
                        card.classList.remove('highlighted');
                        card.classList.add('dimmed');
                    }
                }
            });
        });
    });
});
