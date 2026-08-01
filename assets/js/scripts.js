document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Unobserve after animating in to only animate once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-up, .fade-in');
    animatedElements.forEach(el => observer.observe(el));

    // 2. Local Time Clock Update
    const timeElement = document.getElementById('local-time');
    const updateTime = () => {
        const now = new Date();
        const options = { 
            timeZone: 'Asia/Kolkata', // Change this to the user's actual timezone if needed
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
        };
        const timeString = new Intl.DateTimeFormat('en-US', options).format(now);
        if(timeElement) {
            timeElement.textContent = timeString + ' IST';
        }
    };
    
    updateTime();
    setInterval(updateTime, 10000); // Update every 10 seconds

    // 3. Current Year for Footer (targets both 'year' and 'current-year' IDs across pages)
    const currentYear = new Date().getFullYear();
    document.querySelectorAll('#year, #current-year').forEach(el => {
        el.textContent = currentYear;
    });

    // 4. Parallax Effect for Hero Image
    const heroVisual = document.querySelector('.visual-wrapper');
    if (heroVisual) {
        document.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.pageX) / 40;
            const y = (window.innerHeight / 2 - e.pageY) / 40;
            
            // Apply slight 3d tilt based on mouse position
            heroVisual.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
        });
        
        // Reset on mouse leave window
        document.addEventListener('mouseleave', () => {
            heroVisual.style.transform = `rotateY(-5deg) rotateX(5deg)`;
        });
    }

    // 5. Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 6. Mobile Hamburger Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('open');
            navMenu.classList.toggle('open');
            const isExpanded = mobileMenuBtn.classList.contains('open');
            mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
        });

        // Close dropdown when clicking a nav link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('open');
                navMenu.classList.remove('open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }
});
