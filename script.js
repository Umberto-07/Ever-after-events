document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. HEADER STYLING ON SCROLL
       ========================================================================== */
    const header = document.querySelector('.main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       2. MOBILE MENU NAVIGATION
       ========================================================================== */
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navOverlay = document.querySelector('.mobile-nav-overlay');
    const navLinks = document.querySelectorAll('.mobile-nav a');

    function toggleMenu() {
        menuBtn.classList.toggle('active');
        navOverlay.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    }

    if (menuBtn) {
        menuBtn.addEventListener('click', toggleMenu);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navOverlay.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    /* ==========================================================================
       3. SCROLL ANIMATIONS (Intersection Observer)
       ========================================================================== */
    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        animationObserver.observe(element);
    });

    /* ==========================================================================
       4. GALERIE LIGHTBOX INTERACTIVE
       ========================================================================== */
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxTitle = lightbox.querySelector('.lightbox-title');
    const lightboxCategory = lightbox.querySelector('.lightbox-category');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    
    let currentIndex = 0;
    const imagesData = [];

    // Parse gallery data
    galleryItems.forEach((item, index) => {
        const title = item.querySelector('h4').textContent;
        const category = item.querySelector('.gallery-category').textContent;
        const largeSrc = item.getAttribute('data-src') || item.querySelector('img').src; // Fallback to thumb if data-src missing
        
        imagesData.push({
            src: largeSrc,
            title: title,
            category: category
        });

        item.addEventListener('click', () => {
            openLightbox(index);
        });
    });

    function openLightbox(index) {
        currentIndex = index;
        updateLightboxContent();
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
    }

    function updateLightboxContent() {
        const currentData = imagesData[currentIndex];
        lightboxImg.src = currentData.src;
        lightboxImg.alt = currentData.title;
        lightboxTitle.textContent = currentData.title;
        lightboxCategory.textContent = currentData.category;
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + imagesData.length) % imagesData.length;
        updateLightboxContent();
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % imagesData.length;
        updateLightboxContent();
    }

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', showPrev);
    if (nextBtn) nextBtn.addEventListener('click', showNext);

    // Close on click outside the image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
    });

    /* ==========================================================================
       5. FORMULAIRE DE CONTACT (Simulation de soumission)
       ========================================================================== */
    const contactForm = document.getElementById('wedding-contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get values
            const name = document.getElementById('form-name').value;
            const email = document.getElementById('form-email').value;
            const message = document.getElementById('form-message').value;

            if (!name || !email || !message) {
                showFeedback("Veuillez remplir tous les champs obligatoires (*).", "error");
                return;
            }

            // Simple loading feedback
            const submitBtn = contactForm.querySelector('.btn-submit');
            const submitBtnText = submitBtn.querySelector('span');
            const originalText = submitBtnText.textContent;
            
            submitBtn.disabled = true;
            submitBtnText.textContent = "Envoi en cours...";
            
            // Simulate API request delay (1.5 seconds)
            setTimeout(() => {
                showFeedback(`Merci ${name} ! Votre demande a bien été envoyée. Nous vous recontacterons sous 24h.`, "success");
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtnText.textContent = originalText;
            }, 1500);
        });
    }

    function showFeedback(text, type) {
        formFeedback.textContent = text;
        formFeedback.className = 'form-feedback-message'; // Reset
        formFeedback.classList.add(type);
        
        // Hide message after 8 seconds
        setTimeout(() => {
            formFeedback.style.display = 'none';
        }, 8000);
    }
});
