/**
 * BICCAS - Custom JavaScript
 * Handles navbar scroll effects, smooth interactions, and animations
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    const navbar = document.getElementById('mainNav');
    let lastScroll = 0;
    const scrollThreshold = 50;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add/remove scrolled class based on scroll position
        if (currentScroll > scrollThreshold) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide/show navbar on scroll (for better UX)
        if (currentScroll > lastScroll && currentScroll > 100) {
            // Scrolling down - hide navbar
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up - show navbar
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
    
    // Reset navbar transform when at top
    window.addEventListener('scroll', function() {
        if (window.pageYOffset === 0) {
            navbar.style.transform = 'translateY(0)';
        }
    }, { passive: true });
    
    
    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    navbarCollapse.classList.remove('show');
                }
            }
        });
    });
    
    
    // ============================================
    // MOBILE MENU CLOSE ON LINK CLICK
    // ============================================
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        });
    });
    
    
    // ============================================
    // BUTTON HOVER EFFECTS
    // ============================================
    const primaryButtons = document.querySelectorAll('.btn-primary, .signup-btn, .btn-primary-hero');
    
    primaryButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    
    // ============================================
    // HERO SECTION ANIMATIONS ON LOAD
    // ============================================
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image-wrapper');
    
    // Add fade-in animation classes
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateX(-30px)';
        heroContent.style.transition = 'all 0.8s ease';
        
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateX(0)';
        }, 200);
    }
    
    if (heroImage) {
        heroImage.style.opacity = '0';
        heroImage.style.transform = 'translateX(30px)';
        heroImage.style.transition = 'all 0.8s ease';
        
        setTimeout(() => {
            heroImage.style.opacity = '1';
            heroImage.style.transform = 'translateX(0)';
        }, 400);
    }
    
    
    // ============================================
    // FLOATING ELEMENTS PARALLAX EFFECT
    // ============================================
    const floatingElements = document.querySelectorAll('.floating-card, .floating-icon');
    
    document.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        floatingElements.forEach((el, index) => {
            const speed = (index + 1) * 0.5;
            const x = (mouseX - 0.5) * speed * 10;
            const y = (mouseY - 0.5) * speed * 10;
            
            el.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
    
    // Reset transform when mouse leaves
    document.addEventListener('mouseleave', function() {
        floatingElements.forEach(el => {
            el.style.transform = 'translate(0, 0)';
        });
    });
    
    
    // ============================================
    // ACTIVE NAV LINK ON SCROLL
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavOnScroll() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector('.navbar-nav .nav-link.active')?.classList.remove('active');
                const navLink = document.querySelector(`.navbar-nav .nav-link[href="#${sectionId}"]`);
                if (navLink) {
                    navLink.classList.add('active');
                }
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavOnScroll, { passive: true });
    
    
    // ============================================
    // HERO GRAPH ANIMATION
    // ============================================
    const trendLine = document.querySelector('.trend-line');
    if (trendLine) {
        // Animate the trend line drawing
        const length = trendLine.getTotalLength();
        
        trendLine.style.strokeDasharray = length;
        trendLine.style.strokeDashoffset = length;
        
        trendLine.animate([
            { strokeDashoffset: length },
            { strokeDashoffset: 0 }
        ], {
            duration: 2000,
            easing: 'ease-out',
            fill: 'forwards'
        });
    }
    
    
    // ============================================
    // LOGO SECTION COUNTER ANIMATION
    // ============================================
    const logoHeading = document.querySelector('.logo-heading');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const logoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    if (logoHeading) {
        logoHeading.style.opacity = '0';
        logoHeading.style.transform = 'translateY(20px)';
        logoHeading.style.transition = 'all 0.6s ease';
        logoObserver.observe(logoHeading);
    }
    
    
    // ============================================
    // ACCESSIBILITY: KEYBOARD NAVIGATION
    // ============================================
    // Make navbar toggler accessible with Enter/Space
    const toggler = document.querySelector('.navbar-toggler');
    if (toggler) {
        toggler.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    }
    
    
    // ============================================
    // REDUCE MOTION FOR PREFERENCES
    // ============================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (prefersReducedMotion.matches) {
        // Remove animations for users who prefer reduced motion
        const allAnimations = document.querySelectorAll('.floating-card, .floating-icon');
        allAnimations.forEach(el => {
            el.style.animation = 'none';
        });
        
        // Remove CSS transitions
        document.documentElement.style.setProperty('--transition-base', 'none');
    }
    
    
    // ============================================
    // LAZY LOADING FOR IMAGES
    // ============================================
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    
    // ============================================
    // DEBUG: CONSOLE WELCOME MESSAGE
    // ============================================
    console.log('%c Biccas Website Loaded ', 'background: #4ECDC4; color: white; font-size: 14px; padding: 5px 10px; border-radius: 5px;');
    console.log('%c Welcome to Biccas! ', 'background: #1A1A1A; color: #4ECDC4; font-size: 12px; padding: 3px 8px;');
    
}); // End DOMContentLoaded
