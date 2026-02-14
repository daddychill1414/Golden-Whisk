/* ═══════════════════════════════════════════════════
   GOLDEN WHISK — Premium Bakery JavaScript
   Ken Burns slider, particles, ripple, staggered reveals,
   parallax, carousel, stats counter, cake customizer,
   dark/light toggle — Safari-compatible
   ═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ─── THEME TOGGLE ───
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    const savedTheme = localStorage.getItem('gw-theme');
    if (savedTheme) {
        html.setAttribute('data-theme', savedTheme);
    } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        html.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    }

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('gw-theme')) {
            html.setAttribute('data-theme', e.matches ? 'dark' : 'light');
        }
    });

    themeToggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('gw-theme', next);
    });

    // ─── NAVBAR SCROLL ───
    const navbar = document.getElementById('navbar');
    let ticking = false;

    function handleScroll() {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                navbar.classList.toggle('scrolled', window.scrollY > 60);
                handleParallax();
                ticking = false;
            });
            ticking = true;
        }
    }
    window.addEventListener('scroll', handleScroll, { passive: true });

    // ─── MOBILE MENU ───
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
        document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // ═══════════════════ HERO — KEN BURNS SLIDER ═══════════════════
    const heroSlides = document.querySelectorAll('.hero-slide');
    let currentHeroSlide = 0;

    function nextHeroSlide() {
        heroSlides[currentHeroSlide].classList.remove('active');
        // Reset animation by removing and re-adding
        heroSlides[currentHeroSlide].style.animation = 'none';
        heroSlides[currentHeroSlide].style.webkitAnimation = 'none';

        currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;

        heroSlides[currentHeroSlide].classList.add('active');
    }

    if (heroSlides.length > 1) {
        setInterval(nextHeroSlide, 6000);
    }

    // ═══════════════════ FLOATING PARTICLES ═══════════════════
    const particlesContainer = document.getElementById('heroParticles');

    function createParticles() {
        if (!particlesContainer) return;
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            const size = Math.random() * 4 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (Math.random() * 10 + 8) + 's';
            particle.style.animationDelay = (Math.random() * 10) + 's';
            particle.style.opacity = Math.random() * 0.4 + 0.1;
            particlesContainer.appendChild(particle);
        }
    }
    createParticles();

    // ═══════════════════ RIPPLE CLICK EFFECT ═══════════════════
    document.querySelectorAll('.ripple').forEach(element => {
        element.addEventListener('click', function (e) {
            const circle = document.createElement('span');
            circle.classList.add('ripple-circle');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            circle.style.width = circle.style.height = size + 'px';
            circle.style.left = (e.clientX - rect.left - size / 2) + 'px';
            circle.style.top = (e.clientY - rect.top - size / 2) + 'px';
            this.appendChild(circle);
            setTimeout(() => circle.remove(), 600);
        });
    });

    // ═══════════════════ SCROLL REVEAL — Staggered ═══════════════════
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = parseInt(entry.target.dataset.delay || 0, 10);
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, delay);
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('visible'));
    }

    // ─── Hero content initial reveal animation ───
    const heroReveals = document.querySelectorAll('.hero-content .reveal-up');
    setTimeout(() => {
        heroReveals.forEach(el => {
            const delay = parseInt(el.dataset.delay || 0, 10);
            setTimeout(() => el.classList.add('visible'), delay);
        });
    }, 300);

    // ═══════════════════ PARALLAX ═══════════════════
    const servicesParallax = document.querySelector('.services-parallax');

    function handleParallax() {
        const scrollY = window.scrollY;
        if (servicesParallax) {
            const rect = servicesParallax.parentElement.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const offset = (window.innerHeight - rect.top) * 0.1;
                servicesParallax.style.transform = 'translateY(' + offset + 'px)';
                servicesParallax.style.webkitTransform = 'translateY(' + offset + 'px)';
            }
        }
    }

    // ═══════════════════ ANIMATED STATS COUNTER ═══════════════════
    const statNumbers = document.querySelectorAll('.stat-number');

    if ('IntersectionObserver' in window) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.dataset.target, 10);
                    animateCounter(el, target);
                    statsObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        statNumbers.forEach(el => statsObserver.observe(el));
    }

    function animateCounter(el, target) {
        const duration = 2200;
        const start = performance.now();
        const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

        function tick(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = easeOutQuart(progress);
            el.textContent = Math.floor(target * eased).toLocaleString();
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    // ═══════════════════ PRODUCT CAROUSEL ═══════════════════
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const dotsContainer = document.getElementById('carouselDots');
    const slides = track ? Array.from(track.querySelectorAll('.carousel-slide')) : [];
    let currentSlide = 0;
    let slidesPerView = getSlidesPerView();
    let totalPages = Math.ceil(slides.length / slidesPerView);
    let autoplayTimer;

    function getSlidesPerView() {
        if (window.innerWidth < 768) return 1;
        if (window.innerWidth < 1024) return 2;
        return 3;
    }

    function buildDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        for (let i = 0; i < totalPages; i++) {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
            if (i === 0) dot.classList.add('active');
            dot.dataset.index = i;
            dot.addEventListener('click', function () { goToSlide(parseInt(this.dataset.index, 10)); });
            dotsContainer.appendChild(dot);
        }
    }

    function updateCarousel() {
        if (!track || slides.length === 0) return;
        const slideWidth = slides[0].offsetWidth + 16;
        const offset = currentSlide * slidesPerView * slideWidth;
        track.style.transform = 'translateX(-' + offset + 'px)';
        const dots = dotsContainer.querySelectorAll('.carousel-dot');
        dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
    }

    function goToSlide(index) {
        currentSlide = Math.max(0, Math.min(index, totalPages - 1));
        updateCarousel();
        resetAutoplay();
    }

    function slideNext() { goToSlide(currentSlide >= totalPages - 1 ? 0 : currentSlide + 1); }
    function slidePrev() { goToSlide(currentSlide <= 0 ? totalPages - 1 : currentSlide - 1); }

    if (prevBtn) prevBtn.addEventListener('click', slidePrev);
    if (nextBtn) nextBtn.addEventListener('click', slideNext);

    function startAutoplay() { autoplayTimer = setInterval(slideNext, 4500); }
    function resetAutoplay() { clearInterval(autoplayTimer); startAutoplay(); }

    // Touch / drag (Safari-compatible)
    let isDragging = false, startX = 0, dragOffset = 0;
    if (track) {
        track.addEventListener('mousedown', (e) => {
            isDragging = true; startX = e.clientX;
            track.classList.add('grabbing'); e.preventDefault();
        });
        track.addEventListener('touchstart', (e) => {
            isDragging = true; startX = e.touches[0].clientX;
        }, { passive: true });
        window.addEventListener('mousemove', (e) => { if (isDragging) dragOffset = e.clientX - startX; }, { passive: true });
        window.addEventListener('touchmove', (e) => { if (isDragging) dragOffset = e.touches[0].clientX - startX; }, { passive: true });

        function endDrag() {
            if (!isDragging) return;
            isDragging = false;
            track.classList.remove('grabbing');
            if (dragOffset < -50) slideNext();
            else if (dragOffset > 50) slidePrev();
            dragOffset = 0;
        }
        window.addEventListener('mouseup', endDrag, { passive: true });
        window.addEventListener('touchend', endDrag, { passive: true });
    }

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            slidesPerView = getSlidesPerView();
            totalPages = Math.ceil(slides.length / slidesPerView);
            if (currentSlide >= totalPages) currentSlide = totalPages - 1;
            buildDots();
            updateCarousel();
        }, 150);
    }, { passive: true });

    buildDots();
    startAutoplay();

    // ═══════════════════ CAKE CUSTOMIZER ═══════════════════
    const cakeState = {
        size: '6', flavor: 'chocolate', flavorColor: '#5C3317',
        frosting: 'buttercream', frostingColor: '#FFF8DC',
        toppings: [], basePrice: 800, toppingPrice: 50
    };

    const sizeOptions = document.getElementById('sizeOptions');
    const flavorOptions = document.getElementById('flavorOptions');
    const frostingOptions = document.getElementById('frostingOptions');
    const toppingOptions = document.getElementById('toppingOptions');

    function setupOptionGroup(container, stateKey, allowMultiple) {
        if (!container) return;
        container.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                if (allowMultiple) {
                    btn.classList.toggle('active');
                    const val = btn.dataset.value;
                    const idx = cakeState.toppings.indexOf(val);
                    if (idx > -1) cakeState.toppings.splice(idx, 1);
                    else cakeState.toppings.push(val);
                } else {
                    container.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    if (stateKey === 'size') {
                        cakeState.size = btn.dataset.value;
                        cakeState.basePrice = parseInt(btn.dataset.price, 10);
                    } else if (stateKey === 'flavor') {
                        cakeState.flavor = btn.dataset.value;
                        cakeState.flavorColor = btn.dataset.color;
                    } else if (stateKey === 'frosting') {
                        cakeState.frosting = btn.dataset.value;
                        cakeState.frostingColor = btn.dataset.color;
                    }
                }
                updateCakePreview();
            });
        });
    }

    setupOptionGroup(sizeOptions, 'size', false);
    setupOptionGroup(flavorOptions, 'flavor', false);
    setupOptionGroup(frostingOptions, 'frosting', false);
    setupOptionGroup(toppingOptions, 'toppings', true);

    function updateCakePreview() {
        const layerTop = document.getElementById('cakeLayerTop');
        const layerMid = document.getElementById('cakeLayerMid');
        const layerBot = document.getElementById('cakeLayerBot');
        const frostMid = document.getElementById('cakeFrostingMid');
        const frostBot = document.getElementById('cakeFrostingBot');
        const topping = document.getElementById('cakeTopping');
        const totalPriceEl = document.getElementById('totalPrice');
        const summary = document.getElementById('cakeSummary');

        [layerTop, layerMid, layerBot].forEach(l => { if (l) l.style.background = cakeState.flavorColor; });
        [frostMid, frostBot].forEach(f => { if (f) f.style.background = cakeState.frostingColor; });

        const scales = { '6': 1, '8': 1.15, '10': 1.3 };
        const scale = scales[cakeState.size] || 1;
        const cakeVisual = document.getElementById('cakeVisual');
        if (cakeVisual) {
            cakeVisual.style.webkitTransform = 'scale(' + scale + ')';
            cakeVisual.style.transform = 'scale(' + scale + ')';
        }

        const toppingEmojis = { sprinkles: '🌈', berries: '🍓', flowers: '🌸', gold: '✨', drip: '🍫' };
        if (topping) {
            topping.innerHTML = cakeState.toppings.map(t => toppingEmojis[t] || '').join(' ');
        }

        const total = cakeState.basePrice + (cakeState.toppings.length * cakeState.toppingPrice);
        if (totalPriceEl) totalPriceEl.textContent = '₱' + total.toLocaleString();

        if (summary) {
            const flavorNames = { chocolate: 'Chocolate', vanilla: 'Vanilla', redvelvet: 'Red Velvet', ube: 'Ube', strawberry: 'Strawberry' };
            const frostingNames = { buttercream: 'Buttercream', ganache: 'Ganache', 'cream-cheese': 'Cream Cheese', fondant: 'Fondant' };
            const toppingNames = { sprinkles: 'Sprinkles', berries: 'Fresh Berries', flowers: 'Edible Flowers', gold: 'Gold Leaf', drip: 'Drip Effect' };
            const toppingsText = cakeState.toppings.length > 0
                ? cakeState.toppings.map(t => toppingNames[t]).join(', ')
                : 'None selected';
            summary.innerHTML =
                '<p><strong style="color:var(--gold)">' + cakeState.size + '″ ' + flavorNames[cakeState.flavor] + ' Cake</strong></p>' +
                '<p>Frosting: ' + frostingNames[cakeState.frosting] + '</p>' +
                '<p>Toppings: ' + toppingsText + '</p>';
        }
    }

    updateCakePreview();

    // ═══════════════════ SMOOTH SCROLL (Safari-safe) ═══════════════════
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = anchor.getAttribute('href');
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offset = navbar.offsetHeight + 20;
                const topPos = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: topPos, behavior: 'smooth' });
            }
        });
    });

    // Initial scroll check
    handleScroll();

});
