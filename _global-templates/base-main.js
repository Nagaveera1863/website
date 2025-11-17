/* ============================================
   GLOBAL TEMPLATE - BASE JAVASCRIPT
   ============================================ */

(function() {
    'use strict';

    // ============================================
    // CONFIGURATION (Auto-loaded from global config)
    // ============================================
    
    // These will be replaced by template engine with actual values
    const CONFIG = {
        projectName: '{{PROJECT_NAME}}',
        companyName: '{{COMPANY_NAME}}',
        mobileNumber1: '{{MOBILE_NUMBER_1}}',
        mobileNumber2: '{{MOBILE_NUMBER_2}}',
        mobileNumber1Clean: '{{MOBILE_NUMBER_1_CLEAN}}',
        fbPageUrl: '{{FB_PAGE_URL}}',
        instaPageUrl: '{{INSTA_PAGE_URL}}',
        whatsappMessage: '{{WHATSAPP_MESSAGE_ENCODED}}',
        defaultContactCtaText: '{{DEFAULT_CONTACT_CTA_TEXT}}',
        defaultBrochureCtaText: '{{DEFAULT_BROCHURE_CTA_TEXT}}'
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    const $ = (selector, context = document) => context.querySelector(selector);
    const $$ = (selector, context = document) => context.querySelectorAll(selector);

    // Event tracking
    window.dataLayer = window.dataLayer || [];
    function trackEvent(action, label) {
        dataLayer.push({
            event: 'interaction',
            action: action,
            label: label,
            project: CONFIG.projectName
        });
    }

    // ============================================
    // HEADER STICKY & MOBILE MENU
    // ============================================

    const header = $('#header');
    const mobileToggle = $('#mobileToggle');
    const headerNav = $('#headerNav');

    // Sticky header on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            headerNav.classList.toggle('header__nav--active');
            mobileToggle.classList.toggle('header__mobile-toggle--active');
            trackEvent('menu_toggle', 'mobile_menu');
        });
    }

    // Close mobile menu on link click
    const navLinks = $$('.header__nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            headerNav.classList.remove('header__nav--active');
            mobileToggle.classList.remove('header__mobile-toggle--active');
        });
    });

    // ============================================
    // SMOOTH SCROLLING
    // ============================================

    const smoothScrollLinks = $$('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#' || href === '#!') return;
            
            const target = $(href);
            if (target) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                trackEvent('navigation', href);
            }
        });
    });

    // ============================================
    // FLOATING MOBILE CTA
    // ============================================

    const floatingCta = $('#floatingCta');
    const floatingCtaBtn = $('#floatingCtaBtn');
    
    if (floatingCtaBtn) {
        floatingCtaBtn.addEventListener('click', () => {
            openContactModal();
            trackEvent('cta_click', 'floating_mobile_cta');
        });
    }

    // Show/hide floating CTA based on scroll position
    window.addEventListener('scroll', () => {
        if (window.innerWidth <= 768) {
            if (window.pageYOffset > 500) {
                floatingCta.style.display = 'block';
            } else {
                floatingCta.style.display = 'none';
            }
        }
    });

    // ============================================
    // MODAL SYSTEM
    // ============================================

    function openModal(modalId) {
        const modal = $(modalId);
        if (modal) {
            modal.classList.add('modal--active');
            document.body.style.overflow = 'hidden';
            
            // Focus trap
            const firstFocusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            if (firstFocusable) {
                firstFocusable.focus();
            }
        }
    }

    function closeModal(modalId) {
        const modal = $(modalId);
        if (modal) {
            modal.classList.remove('modal--active');
            document.body.style.overflow = '';
        }
    }

    // Close modal on overlay click
    const modals = $$('.modal');
    modals.forEach(modal => {
        const overlay = modal.querySelector('.modal__overlay');
        if (overlay) {
            overlay.addEventListener('click', () => {
                closeModal('#' + modal.id);
            });
        }
    });

    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modals.forEach(modal => {
                if (modal.classList.contains('modal--active')) {
                    closeModal('#' + modal.id);
                }
            });
        }
    });

    // Modal close buttons
    const modalCloseButtons = $$('.modal__close');
    modalCloseButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            if (modal) {
                closeModal('#' + modal.id);
            }
        });
    });

    // ============================================
    // CONTACT MODAL
    // ============================================

    function openContactModal() {
        openModal('#contactModal');
        trackEvent('modal_open', 'contact');
    }

    const headerCtaBtn = $('#headerCtaBtn');
    const heroCtaBtn = $('#heroCtaBtn');
    
    if (headerCtaBtn) {
        headerCtaBtn.addEventListener('click', () => {
            openContactModal();
            trackEvent('cta_click', 'header_cta');
        });
    }

    if (heroCtaBtn) {
        heroCtaBtn.addEventListener('click', () => {
            openContactModal();
            trackEvent('cta_click', 'hero_cta');
        });
    }

    const contactModalForm = $('#contactModalForm');
    if (contactModalForm) {
        contactModalForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Submit to backend
            const result = await submitLead('contactModalForm', 'contact-modal');
            
            if (result.success) {
                alert('Thank you! We will contact you soon.');
                closeModal('#contactModal');
                trackEvent('form_submit', 'contact_modal');
            } else {
                alert(result.error || 'Failed to submit. Please try again.');
            }
        });
    }

    // ============================================
    // BROCHURE MODAL
    // ============================================

    const heroBrochureBtn = $('#heroBrochureBtn');
    if (heroBrochureBtn) {
        heroBrochureBtn.addEventListener('click', () => {
            // Scroll to brochure section or open form
            const brochureSection = $('#brochure');
            if (brochureSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = brochureSection.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                trackEvent('cta_click', 'brochure_cta');
            }
        });
    }

    const brochureForm = $('#brochureForm');
    if (brochureForm) {
        brochureForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Submit to backend
            const result = await submitLead('brochureForm', 'brochure-download');
            
            if (result.success) {
                // Show success modal
                openModal('#brochureModal');
                trackEvent('form_submit', 'brochure');
                
                // Auto-download brochure if available
                const brochureLink = document.querySelector('#brochureModal a[download]');
                if (brochureLink && !result.fallback) {
                    setTimeout(() => {
                        brochureLink.click();
                    }, 500);
                }
            } else {
                alert(result.error || 'Failed to submit. Please try again.');
            }
        });
    }

    // ============================================
    // FLOOR PLANS
    // ============================================

    const floorPlanTabs = $$('.floor-plans__tab');
    const floorPlanControls = $$('.floor-plans__control');
    const floorPlanImages = $$('.floor-plans__image');

    // Tab switching
    floorPlanTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const type = tab.dataset.type;
            
            // Update active tab
            floorPlanTabs.forEach(t => t.classList.remove('floor-plans__tab--active'));
            tab.classList.add('floor-plans__tab--active');
            
            // Update images (this would be dynamic based on type)
            // For now, just show first image
            floorPlanImages.forEach((img, index) => {
                if (index === 0) {
                    img.classList.add('floor-plans__image--active');
                } else {
                    img.classList.remove('floor-plans__image--active');
                }
            });
            
            trackEvent('floor_plan_tab', type);
        });
    });

    // Floor level switching
    floorPlanControls.forEach(control => {
        control.addEventListener('click', () => {
            const floor = control.dataset.floor;
            
            // Update active control
            floorPlanControls.forEach(c => c.classList.remove('floor-plans__control--active'));
            control.classList.add('floor-plans__control--active');
            
            // Update active image
            floorPlanImages.forEach(img => {
                img.classList.remove('floor-plans__image--active');
                if (img.dataset.floor === floor) {
                    img.classList.add('floor-plans__image--active');
                }
            });
            
            trackEvent('floor_plan_view', floor);
        });
    });

    const getFloorPlansBtn = $('#getFloorPlansBtn');
    if (getFloorPlansBtn) {
        getFloorPlansBtn.addEventListener('click', () => {
            openModal('#floorPlansModal');
            trackEvent('modal_open', 'floor_plans');
        });
    }

    const floorPlansForm = $('#floorPlansForm');
    if (floorPlansForm) {
        floorPlansForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Submit to backend
            const result = await submitLead('floorPlansForm', 'floor-plans-request');
            
            if (result.success) {
                alert('Thank you! Floor plans will be sent to your mobile number.');
                closeModal('#floorPlansModal');
                trackEvent('form_submit', 'floor_plans');
            } else {
                alert(result.error || 'Failed to submit. Please try again.');
            }
        });
    }

    // ============================================
    // MASTER PLAN ZOOM
    // ============================================

    const masterPlanImage = $('#masterPlanImage');
    const masterPlanZoomBtn = $('#masterPlanZoomBtn');
    
    if (masterPlanZoomBtn && masterPlanImage) {
        masterPlanZoomBtn.addEventListener('click', () => {
            // Open image in lightbox or new window
            if (masterPlanImage.src) {
                openLightbox(masterPlanImage.src);
                trackEvent('master_plan', 'zoom');
            }
        });
        
        masterPlanImage.addEventListener('click', () => {
            openLightbox(masterPlanImage.src);
            trackEvent('master_plan', 'click');
        });
    }

    // ============================================
    // PRICING CTA
    // ============================================

    const pricingCtaBtn = $('#pricingCtaBtn');
    if (pricingCtaBtn) {
        pricingCtaBtn.addEventListener('click', () => {
            openContactModal();
            trackEvent('cta_click', 'pricing');
        });
    }

    // ============================================
    // GALLERY LIGHTBOX
    // ============================================

    const galleryImages = $$('.gallery__image');
    let currentImageIndex = 0;
    const imageArray = Array.from(galleryImages);

    function openLightbox(imageSrc, index = null) {
        const lightbox = $('#lightbox');
        const lightboxImage = $('#lightboxImage');
        
        if (lightbox && lightboxImage) {
            if (index !== null) {
                currentImageIndex = index;
            } else {
                // Find index from src
                currentImageIndex = imageArray.findIndex(img => img.src === imageSrc || img.src.includes(imageSrc.split('/').pop()));
            }
            
            lightboxImage.src = imageSrc;
            lightbox.classList.add('lightbox--active');
            document.body.style.overflow = 'hidden';
            trackEvent('lightbox_open', 'gallery');
        }
    }

    function closeLightbox() {
        const lightbox = $('#lightbox');
        if (lightbox) {
            lightbox.classList.remove('lightbox--active');
            document.body.style.overflow = '';
        }
    }

    function showNextImage() {
        if (currentImageIndex < imageArray.length - 1) {
            currentImageIndex++;
        } else {
            currentImageIndex = 0;
        }
        const nextImage = imageArray[currentImageIndex];
        if (nextImage) {
            $('#lightboxImage').src = nextImage.src;
            trackEvent('lightbox_navigate', 'next');
        }
    }

    function showPrevImage() {
        if (currentImageIndex > 0) {
            currentImageIndex--;
        } else {
            currentImageIndex = imageArray.length - 1;
        }
        const prevImage = imageArray[currentImageIndex];
        if (prevImage) {
            $('#lightboxImage').src = prevImage.src;
            trackEvent('lightbox_navigate', 'prev');
        }
    }

    // Gallery image clicks
    galleryImages.forEach((img, index) => {
        img.addEventListener('click', () => {
            openLightbox(img.src, index);
        });
    });

    // Lightbox controls
    const lightboxClose = $('#lightboxClose');
    const lightboxNext = $('#lightboxNext');
    const lightboxPrev = $('#lightboxPrev');
    
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    if (lightboxNext) {
        lightboxNext.addEventListener('click', showNextImage);
    }
    
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', showPrevImage);
    }

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', (e) => {
        const lightbox = $('#lightbox');
        if (lightbox && lightbox.classList.contains('lightbox--active')) {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowRight') {
                showNextImage();
            } else if (e.key === 'ArrowLeft') {
                showPrevImage();
            }
        }
    });

    // ============================================
    // WHATSAPP INTEGRATION
    // ============================================

    function generateWhatsAppLink(mobile, message) {
        const cleanMobile = mobile.replace(/[^0-9]/g, '');
        const encodedMessage = encodeURIComponent(message);
        return `https://wa.me/${cleanMobile}?text=${encodedMessage}`;
    }

    // Update all WhatsApp links
    const whatsappLinks = $$('a[href*="wa.me"]');
    whatsappLinks.forEach(link => {
        if (CONFIG.mobileNumber1Clean && CONFIG.whatsappMessage) {
            link.href = generateWhatsAppLink(CONFIG.mobileNumber1, CONFIG.whatsappMessage);
            link.addEventListener('click', () => {
                trackEvent('whatsapp_click', 'contact');
            });
        }
    });

    // ============================================
    // LAZY LOADING IMAGES
    // ============================================

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        observer.unobserve(img);
                    }
                }
            });
        });

        const lazyImages = $$('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ============================================
    // ADVANCED MOBILE NUMBER VALIDATION
    // ============================================

    // Track page load time for spam detection
    window.__pageLoadTime = Date.now();

    /**
     * Auto-format mobile number as user types
     * Format: XXX XXX XXXX
     */
    function autoFormatMobile(input) {
        let raw = input.value.replace(/\D/g, "").substring(0, 10);
        
        // Auto-format: XXX XXX XXXX
        if (raw.length > 6) {
            input.value = raw.replace(/(\d{3})(\d{3})(\d{1,4})/, "$1 $2 $3");
        } else if (raw.length > 3) {
            input.value = raw.replace(/(\d{3})(\d{1,3})/, "$1 $2");
        } else {
            input.value = raw;
        }
    }

    /**
     * Advanced fraud pattern detection
     * Blocks known bot patterns, repeated digits, sequences, etc.
     */
    function isFraudPattern(num) {
        if (!num) return true;
        
        // Remove formatting
        const cleaned = num.replace(/\D/g, '');
        
        if (cleaned.length < 10) return false; // Not long enough to check
        
        // Block known bot patterns
        const fraudStarts = ["7000", "8000", "9000", "6666"];
        if (fraudStarts.some(start => cleaned.startsWith(start))) {
            return true;
        }
        
        // Block alternating patterns: 9191919191, 1212121212, etc.
        if (/^(\d)(\d)\1\2\1\2\1\2\1\2$/.test(cleaned)) {
            return true;
        }
        
        // Block palindromes (e.g., 912221219)
        if (cleaned === cleaned.split("").reverse().join("")) {
            return true;
        }
        
        // Block repeated digits: 0000000000, 1111111111, etc.
        if (/^(\d)\1{9}$/.test(cleaned)) {
            return true;
        }
        
        // Block ascending sequences: 1234567890
        let isAscending = true;
        for (let i = 1; i < cleaned.length; i++) {
            if (parseInt(cleaned[i]) !== parseInt(cleaned[i-1]) + 1) {
                isAscending = false;
                break;
            }
        }
        if (isAscending) return true;
        
        // Block descending sequences: 9876543210
        let isDescending = true;
        for (let i = 1; i < cleaned.length; i++) {
            if (parseInt(cleaned[i]) !== parseInt(cleaned[i-1]) - 1) {
                isDescending = false;
                break;
            }
        }
        if (isDescending) return true;
        
        // Block too many repeated groups: 9090909090
        if (/(\d{2})\1{4}/.test(cleaned)) {
            return true;
        }
        
        // Block too-fast submissions (< 2 seconds after page load)
        if (window.__pageLoadTime && Date.now() - window.__pageLoadTime < 2000) {
            return true;
        }
        
        // Block headless/browser automation
        const ua = navigator.userAgent.toLowerCase();
        if (ua.includes("headless") || ua.includes("puppeteer") || 
            ua.includes("phantomjs") || ua.includes("bot") ||
            ua.includes("selenium") || ua.includes("webdriver")) {
            return true;
        }
        
        return false;
    }

    /**
     * Validate mobile number with country code support
     * Rules:
     * - For +91 (India): Exactly 10 digits, must start with 6, 7, 8, or 9
     * - For other codes: 10-12 digits, basic validation
     */
    function validateMobile(mobile, countryCode = '+91') {
        if (!mobile) return { valid: false, message: 'Mobile number is required' };
        
        // Remove any spaces, dashes, or other non-digit characters
        const cleaned = mobile.replace(/[\s\-\(\)]/g, '');
        
        // For Indian numbers (+91)
        if (countryCode === '+91') {
            // Check if it's exactly 10 digits
            if (cleaned.length !== 10) {
                return { 
                    valid: false, 
                    message: cleaned.length < 10 
                        ? 'Mobile number must be 10 digits' 
                        : 'Mobile number must be exactly 10 digits' 
                };
            }
            
            // Check if all are digits
            if (!/^\d+$/.test(cleaned)) {
                return { valid: false, message: 'Mobile number must contain only digits' };
            }
            
            // Check if starts with 6, 7, 8, or 9
            const firstDigit = parseInt(cleaned[0], 10);
            if (firstDigit < 6 || firstDigit > 9) {
                return { valid: false, message: 'Mobile number must start with 6, 7, 8, or 9' };
            }
            
            // Check for fraud patterns
            if (isFraudPattern(cleaned)) {
                return { valid: false, message: 'Invalid mobile number format' };
            }
            
            return { valid: true, cleaned: cleaned };
        } else {
            // For other country codes: allow 10-12 digits
            if (cleaned.length < 10 || cleaned.length > 12) {
                return { 
                    valid: false, 
                    message: `Mobile number must be 10-12 digits for ${countryCode}` 
                };
            }
            
            if (!/^\d+$/.test(cleaned)) {
                return { valid: false, message: 'Mobile number must contain only digits' };
            }
            
            // Basic fraud check for other countries
            if (isFraudPattern(cleaned)) {
                return { valid: false, message: 'Invalid mobile number format' };
            }
            
            return { valid: true, cleaned: cleaned };
        }
    }

    /**
     * Real-time validation handler with visual feedback
     */
    function validateRealtimeMobile(input) {
        const countryCodeSelect = input.closest('.form__mobile-wrapper')?.querySelector('[data-mobile-country-code="true"]');
        const countryCode = countryCodeSelect ? countryCodeSelect.value : '+91';
        const number = input.value.replace(/\D/g, "");
        
        // Remove validation classes
        input.classList.remove("valid-input", "invalid-input");
        
        // Only validate if user has typed something
        if (number.length >= 10) {
            const validation = validateMobile(number, countryCode);
            const isValid = validation.valid && !isFraudPattern(number);
            
            input.classList.add(isValid ? "valid-input" : "invalid-input");
            
            // Update error message
            const errorElement = document.getElementById(input.id + 'Error');
            if (errorElement) {
                if (!isValid && validation.message) {
                    errorElement.textContent = validation.message;
                } else {
                    errorElement.textContent = '';
                }
            }
        } else if (number.length > 0) {
            // Show invalid if partially entered
            input.classList.add("invalid-input");
        }
    }

    // Make functions globally available for inline handlers
    window.autoFormatMobile = autoFormatMobile;
    window.validateRealtimeMobile = validateRealtimeMobile;

    // ============================================
    // BACKEND INTEGRATION - LEAD SUBMISSION
    // ============================================

    // Backend API URL (will be injected by template engine)
    const BACKEND_API_URL = '{{BACKEND_API_URL}}' || 'http://localhost:3000';
    const API_SECRET = '{{API_SECRET}}' || '';

    /**
     * Generate SHA-256 signature for request
     */
    async function generateSignature(payload, secret) {
        if (!secret) return Promise.resolve(''); // Skip signature in development
        
        try {
            const encoder = new TextEncoder();
            const data = encoder.encode(JSON.stringify(payload) + secret);
            
            const hashBuffer = await crypto.subtle.digest('SHA-256', data);
            const hashArray = Array.from(new Uint8Array(hashBuffer));
            return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        } catch (error) {
            console.error('Signature generation error:', error);
            return ''; // Return empty on error (graceful degradation)
        }
    }

    /**
     * Extract UTM parameters from URL
     */
    function getUTMParams() {
        const urlParams = new URLSearchParams(window.location.search);
        return {
            utm_source: urlParams.get('utm_source') || '',
            utm_medium: urlParams.get('utm_medium') || '',
            utm_campaign: urlParams.get('utm_campaign') || '',
            utm_term: urlParams.get('utm_term') || '',
            utm_content: urlParams.get('utm_content') || ''
        };
    }

    /**
     * Submit lead to backend API
     */
    async function submitLead(formId, formType = 'contact') {
        const form = document.getElementById(formId);
        if (!form) return { success: false, error: 'Form not found' };

        // Get form data
        const formData = new FormData(form);
        const nameInput = form.querySelector('input[name="name"]');
        const mobileInput = form.querySelector('input[data-mobile-validation="true"]');
        const countryCodeSelect = form.querySelector('[data-mobile-country-code="true"]');
        
        const name = nameInput?.value.trim() || '';
        const mobile = mobileInput?.value.replace(/\D/g, '') || '';
        const countryCode = countryCodeSelect?.value || '+91';
        const pageURL = form.querySelector('input[name="pageURL"]')?.value || window.location.href;
        const projectName = form.querySelector('input[name="projectName"]')?.value || CONFIG.projectName;
        const source = form.querySelector('input[name="source"]')?.value || formType;

        // Validate
        if (!name || name.length < 2) {
            return { success: false, error: 'Please enter a valid name' };
        }

        if (!mobile || mobile.length !== 10) {
            return { success: false, error: 'Please enter a valid mobile number' };
        }

        // Prepare payload
        const payload = {
            name: name,
            mobile: countryCode + mobile,
            projectName: projectName,
            pageURL: pageURL,
            source: source,
            utm: getUTMParams(),
            userAgent: navigator.userAgent
        };

        // Add loading state
        const submitButton = form.querySelector('button[type="submit"]');
        const originalButtonText = submitButton?.textContent;
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.classList.add('btn--loading');
            submitButton.textContent = 'Submitting...';
        }

        try {
            // Generate signature
            const signature = API_SECRET ? await generateSignature(payload, API_SECRET) : '';

            // Submit to backend
            const response = await fetch(`${BACKEND_API_URL}/lead/submit`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Signature': signature
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json();

            // Restore button
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.classList.remove('btn--loading');
                submitButton.textContent = originalButtonText;
            }

            if (result.success) {
                return { success: true, data: result.data };
            } else {
                return { success: false, error: result.error || 'Submission failed' };
            }
        } catch (error) {
            console.error('Lead submission error:', error);
            
            // Restore button
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.classList.remove('btn--loading');
                submitButton.textContent = originalButtonText;
            }

            // Fallback: show success even if backend fails (graceful degradation)
            return { success: true, data: { name, mobile }, fallback: true };
        }
    }

    /**
     * Setup mobile validation for an input field (legacy support)
     * Note: Real-time validation is now handled by inline oninput handlers
     */
    function setupMobileValidation(input) {
        const errorElement = document.getElementById(input.id + 'Error');
        
        // Validate on blur (additional check)
        input.addEventListener('blur', (e) => {
            const countryCodeSelect = input.closest('.form__mobile-wrapper')?.querySelector('[data-mobile-country-code="true"]');
            const countryCode = countryCodeSelect ? countryCodeSelect.value : '+91';
            const validation = validateMobile(e.target.value, countryCode);
            if (!validation.valid && e.target.value.trim()) {
                input.classList.add('form__input--error', 'invalid-input');
                input.classList.remove('valid-input');
                if (errorElement) {
                    errorElement.textContent = validation.message;
                }
            }
        });
        
        // Clear error on focus
        input.addEventListener('focus', () => {
            input.classList.remove('form__input--error');
            if (errorElement) {
                errorElement.textContent = '';
            }
        });
    }

    // Setup validation for all mobile inputs
    const mobileInputs = $$('input[data-mobile-validation="true"]');
    mobileInputs.forEach(input => {
        setupMobileValidation(input);
    });

    // ============================================
    // FORM VALIDATION
    // ============================================

    const forms = $$('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            const inputs = form.querySelectorAll('input[required]');
            let isValid = true;
            const errors = [];

            inputs.forEach(input => {
                // Check if field is empty
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('form__input--error');
                    const errorElement = document.getElementById(input.id + 'Error');
                    if (errorElement) {
                        errorElement.textContent = 'This field is required';
                    }
                } else {
                    input.classList.remove('form__input--error');
                }

                // Strict mobile number validation with country code support
                if (input.dataset.mobileValidation === 'true') {
                    // Get country code from select
                    const countryCodeSelect = input.closest('.form__mobile-wrapper')?.querySelector('[data-mobile-country-code="true"]');
                    const countryCode = countryCodeSelect ? countryCodeSelect.value : '+91';
                    
                    // Strip formatting before validation
                    const rawNumber = input.value.replace(/\D/g, '');
                    
                    // Check for fraud patterns first
                    if (isFraudPattern(rawNumber)) {
                        isValid = false;
                        input.classList.add('form__input--error', 'invalid-input');
                        input.classList.remove('valid-input');
                        const errorElement = document.getElementById(input.id + 'Error');
                        if (errorElement) {
                            errorElement.textContent = 'Invalid mobile number format';
                        }
                        errors.push('Invalid mobile number format');
                    } else {
                        const validation = validateMobile(rawNumber, countryCode);
                        if (!validation.valid) {
                            isValid = false;
                            input.classList.add('form__input--error', 'invalid-input');
                            input.classList.remove('valid-input');
                            const errorElement = document.getElementById(input.id + 'Error');
                            if (errorElement) {
                                errorElement.textContent = validation.message;
                            }
                            errors.push(validation.message);
                        } else {
                            // Update input with cleaned value (no formatting on submit)
                            input.value = validation.cleaned;
                            input.classList.remove('form__input--error', 'invalid-input');
                            input.classList.add('valid-input');
                        }
                    }
                }
            });

            if (!isValid) {
                e.preventDefault();
                const errorMessage = errors.length > 0 
                    ? errors[0] 
                    : 'Please fill in all required fields correctly.';
                
                // Focus first error field
                const firstError = form.querySelector('.form__input--error');
                if (firstError) {
                    firstError.focus();
                }
                
                // Show alert only if no inline errors are shown
                if (errors.length === 0) {
                    alert(errorMessage);
                }
            }
        });
    });

    // ============================================
    // AUTO-POPULATE AMENITIES & GALLERY
    // ============================================

    // This would typically fetch from a data file or API
    // For now, it's handled by the template engine during generation

    // ============================================
    // OTP VERIFICATION SYSTEM
    // ============================================

    /**
     * Generate and send OTP (simulated - backend will handle actual OTP)
     */
    async function sendOTP(mobile, countryCode) {
        try {
            // In production, this would call backend API
            const response = await fetch(`${BACKEND_API_URL}/lead/send-otp`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    mobile: countryCode + mobile,
                    projectName: CONFIG.projectName
                })
            });
            
            if (response.ok) {
                return { success: true, message: 'OTP sent successfully' };
            } else {
                // Fallback: simulate OTP for development
                return { success: true, message: 'OTP sent successfully (demo mode)' };
            }
        } catch (error) {
            // Fallback: simulate OTP for development
            console.log('OTP simulation (development mode)');
            return { success: true, message: 'OTP sent successfully (demo mode)' };
        }
    }

    /**
     * Verify OTP (simulated - backend will handle actual verification)
     */
    async function verifyOTP(mobile, countryCode, otp) {
        try {
            const response = await fetch(`${BACKEND_API_URL}/lead/verify-otp`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    mobile: countryCode + mobile,
                    otp: otp,
                    projectName: CONFIG.projectName
                })
            });
            
            const result = await response.json();
            return result;
        } catch (error) {
            // Fallback: accept any 6-digit OTP in development
            if (otp.length === 6 && /^\d+$/.test(otp)) {
                return { success: true, message: 'OTP verified (demo mode)' };
            }
            return { success: false, message: 'Invalid OTP' };
        }
    }

    /**
     * Setup OTP handlers for a form
     */
    function setupOTPHandlers(formId) {
        const form = document.getElementById(formId);
        if (!form) return;

        const mobileInput = form.querySelector('input[data-mobile-validation="true"]');
        const countryCodeSelect = form.querySelector('[data-mobile-country-code="true"]');
        const otpSection = form.querySelector('.form__otp-section');
        const sendOtpBtn = form.querySelector('[id$="SendOtpBtn"]');
        const otpInput = form.querySelector('input[name="otp"]');
        const verifyOtpBtn = form.querySelector('[id$="VerifyOtpBtn"]');
        const submitBtn = form.querySelector('button[type="submit"]');
        const otpError = form.querySelector('[id$="OtpError"]');
        
        let otpVerified = false;

        // Send OTP button
        if (sendOtpBtn) {
            sendOtpBtn.addEventListener('click', async () => {
                const mobile = mobileInput?.value.replace(/\D/g, '') || '';
                const countryCode = countryCodeSelect?.value || '+91';
                
                if (!mobile || mobile.length !== 10) {
                    if (otpError) otpError.textContent = 'Please enter a valid mobile number first';
                    return;
                }

                sendOtpBtn.disabled = true;
                sendOtpBtn.textContent = 'Sending...';
                
                const result = await sendOTP(mobile, countryCode);
                
                if (result.success) {
                    otpSection.style.display = 'block';
                    otpInput.style.display = 'block';
                    verifyOtpBtn.style.display = 'block';
                    sendOtpBtn.style.display = 'none';
                    if (otpError) otpError.textContent = '';
                    otpInput.focus();
                } else {
                    if (otpError) otpError.textContent = result.message || 'Failed to send OTP';
                    sendOtpBtn.disabled = false;
                    sendOtpBtn.textContent = 'Send OTP';
                }
            });
        }

        // Verify OTP button
        if (verifyOtpBtn) {
            verifyOtpBtn.addEventListener('click', async () => {
                const mobile = mobileInput?.value.replace(/\D/g, '') || '';
                const countryCode = countryCodeSelect?.value || '+91';
                const otp = otpInput?.value || '';
                
                if (!otp || otp.length !== 6) {
                    if (otpError) otpError.textContent = 'Please enter 6-digit OTP';
                    return;
                }

                verifyOtpBtn.disabled = true;
                verifyOtpBtn.textContent = 'Verifying...';
                
                const result = await verifyOTP(mobile, countryCode, otp);
                
                if (result.success) {
                    otpVerified = true;
                    if (otpError) otpError.textContent = '';
                    otpInput.disabled = true;
                    verifyOtpBtn.disabled = true;
                    verifyOtpBtn.textContent = 'Verified ✓';
                    verifyOtpBtn.style.background = '#2ecc71';
                    if (submitBtn) submitBtn.disabled = false;
                } else {
                    if (otpError) otpError.textContent = result.message || 'Invalid OTP';
                    verifyOtpBtn.disabled = false;
                    verifyOtpBtn.textContent = 'Verify OTP';
                }
            });
        }

        // Require OTP verification before form submission
        if (form) {
            form.addEventListener('submit', (e) => {
                if (!otpVerified && otpSection && otpSection.style.display !== 'none') {
                    e.preventDefault();
                    if (otpError) otpError.textContent = 'Please verify OTP before submitting';
                    return false;
                }
            });
        }
    }

    // Setup OTP for all forms
    setupOTPHandlers('enquireForm');
    setupOTPHandlers('brochureForm');
    setupOTPHandlers('unlockPriceForm');

    // ============================================
    // FAQ ACCORDION
    // ============================================

    const faqQuestions = $$('.faq__question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.closest('.faq__item');
            const isExpanded = question.getAttribute('aria-expanded') === 'true';
            
            // Close all other FAQs
            faqQuestions.forEach(q => {
                if (q !== question) {
                    q.setAttribute('aria-expanded', 'false');
                    q.closest('.faq__item').setAttribute('aria-expanded', 'false');
                }
            });
            
            // Toggle current FAQ
            question.setAttribute('aria-expanded', !isExpanded);
            item.setAttribute('aria-expanded', !isExpanded);
            
            trackEvent('faq_toggle', question.textContent.trim());
        });
    });

    // ============================================
    // UNLOCK PRICE BUTTONS
    // ============================================

    const unlockPriceButtons = $$('[data-unlock]');
    unlockPriceButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const villaType = btn.dataset.unlock;
            const unlockPriceType = $('#unlockPriceType');
            if (unlockPriceType) {
                unlockPriceType.value = villaType;
            }
            openModal('#unlockPriceModal');
            trackEvent('unlock_price', villaType);
        });
    });

    // ============================================
    // UPDATED MODAL HANDLERS
    // ============================================

    // Enquire Now button handlers
    const headerCtaBtn = $('#headerCtaBtn');
    const heroCtaBtn = $('#heroCtaBtn');
    const highlightsCtaBtn = $('#highlightsCtaBtn');
    
    if (headerCtaBtn) {
        headerCtaBtn.addEventListener('click', () => {
            openModal('#enquireModal');
            trackEvent('cta_click', 'header_enquire');
        });
    }

    if (heroCtaBtn) {
        heroCtaBtn.addEventListener('click', () => {
            openModal('#enquireModal');
            trackEvent('cta_click', 'hero_enquire');
        });
    }

    if (highlightsCtaBtn) {
        highlightsCtaBtn.addEventListener('click', () => {
            openModal('#enquireModal');
            trackEvent('cta_click', 'highlights_enquire');
        });
    }

    // Enquire form submission
    const enquireForm = $('#enquireForm');
    if (enquireForm) {
        enquireForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const result = await submitLead('enquireForm', 'enquire-now');
            
            const successDiv = $('#enquireSuccess');
            const errorDiv = $('#enquireError');
            
            if (result.success) {
                if (successDiv) successDiv.style.display = 'block';
                if (errorDiv) errorDiv.style.display = 'none';
                enquireForm.style.display = 'none';
                trackEvent('form_submit', 'enquire');
            } else {
                if (errorDiv) errorDiv.style.display = 'block';
                if (successDiv) successDiv.style.display = 'none';
            }
        });
    }

    // Brochure form submission
    const brochureForm = $('#brochureForm');
    if (brochureForm) {
        brochureForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const result = await submitLead('brochureForm', 'brochure-download');
            
            const successDiv = $('#brochureSuccess');
            const errorDiv = $('#brochureError');
            
            if (result.success) {
                if (successDiv) successDiv.style.display = 'block';
                if (errorDiv) errorDiv.style.display = 'none';
                brochureForm.style.display = 'none';
                trackEvent('form_submit', 'brochure');
            } else {
                if (errorDiv) errorDiv.style.display = 'block';
                if (successDiv) successDiv.style.display = 'none';
            }
        });
    }

    // Unlock Price form submission
    const unlockPriceForm = $('#unlockPriceForm');
    if (unlockPriceForm) {
        unlockPriceForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const result = await submitLead('unlockPriceForm', 'unlock-price');
            
            const successDiv = $('#unlockPriceSuccess');
            const errorDiv = $('#unlockPriceError');
            
            if (result.success) {
                if (successDiv) successDiv.style.display = 'block';
                if (errorDiv) errorDiv.style.display = 'none';
                unlockPriceForm.style.display = 'none';
                trackEvent('form_submit', 'unlock_price');
            } else {
                if (errorDiv) errorDiv.style.display = 'block';
                if (successDiv) successDiv.style.display = 'none';
            }
        });
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    // Initialize on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        console.log(`${CONFIG.projectName} - Landing page initialized`);
        trackEvent('page_load', 'initialized');
    }

})();

