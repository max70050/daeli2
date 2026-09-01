document.addEventListener('DOMContentLoaded', () => {
    // DOM Elemente
    const track = document.getElementById('sliderTrack');
    const dots = document.querySelectorAll('.dot');
    const nav = document.getElementById('mainNav');
    const heroParallax = document.getElementById('heroParallax');
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-links a');

    let currentSlide = 0;
    let lastScroll = 0;

    // --- BURGER MENU LOGIK ---
    function toggleMenu() {
        navLinks.classList.toggle('nav-active');
        burger.classList.toggle('toggle');
        nav.classList.toggle('menu-open');

        // Verhindern, dass man im Hintergrund scrollen kann,
        // wenn das Menü offen ist
        if (navLinks.classList.contains('nav-active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    }

    burger.addEventListener('click', toggleMenu);

    // Menü schließen, wenn ein Link geklickt wird
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('nav-active')) {
                toggleMenu();
            }
        });
    });

    // --- SLIDER LOGIK ---
    function updateSlider(index) {
        track.style.transform = `translateX(-${index * 25}%)`;

        dots.forEach(dot => {
            dot.classList.remove('active');
        });

        dots[index].classList.add('active');
        currentSlide = index;
    }

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            updateSlider(i);
        });
    });

    // Automatischer Wechsel der Bilder
    setInterval(() => {
        let next = (currentSlide + 1) % 4;
        updateSlider(next);
    }, 6000);

    // --- SCROLL LOGIK ---
    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;

        // 1. Hero Parallax
        if (scrollY < window.innerHeight) {
            heroParallax.style.transform =
                `translateY(${scrollY * 0.4}px)`;
        }

        // 2. Creative Section Parallax
        const parallaxImg = document.querySelector('.parallax-img');

        if (parallaxImg) {
            const rect =
                parallaxImg.parentElement.getBoundingClientRect();

            if (rect.top < window.innerHeight && rect.bottom > 0) {

                // Auf Mobile etwas schwächerer Parallax-Effekt
                let multiplier =
                    window.innerWidth < 850 ? 0.05 : 0.1;

                let offset =
                    (window.innerHeight - rect.top) * multiplier;

                parallaxImg.style.transform =
                    `translateY(${offset}px)`;
            }
        }

        // 3. Navigation
        if (scrollY > 50) {
            nav.classList.add('nav-scrolled');
        } else {
            nav.classList.remove('nav-scrolled');
        }

        // Navbar beim Runterscrollen verstecken
        if (
            scrollY > lastScroll &&
            scrollY > 400 &&
            !nav.classList.contains('menu-open')
        ) {
            nav.classList.add('nav-hidden');
        } else {
            nav.classList.remove('nav-hidden');
        }

        lastScroll = scrollY;
    });

    // --- SWIPE SUPPORT FÜR DEN SLIDER ---
    let startX = 0;
    const heroSlider = document.getElementById('hero-slider');

    heroSlider.addEventListener(
        'touchstart',
        e => {
            startX = e.touches[0].clientX;
        },
        { passive: true }
    );

    heroSlider.addEventListener(
        'touchend',
        e => {
            let diff =
                startX - e.changedTouches[0].clientX;

            if (Math.abs(diff) > 50) {

                if (diff > 0 && currentSlide < 3) {
                    updateSlider(currentSlide + 1);
                }

                else if (diff < 0 && currentSlide > 0) {
                    updateSlider(currentSlide - 1);
                }
            }
        }
    );


    // =========================================
    // IMPRESSUM / DATENSCHUTZ MODAL
    // =========================================

    const legalLinks =
        document.querySelectorAll('.legal-link');

    const legalModals =
        document.querySelectorAll('.legal-modal');


    // Alle rechtlichen Fenster schließen
    function closeLegalModals() {

        legalModals.forEach(modal => {

            modal.classList.remove('is-open');

            modal.setAttribute(
                'aria-hidden',
                'true'
            );

        });

        document.body.classList.remove(
            'legal-modal-open'
        );
    }


    // Impressum / Datenschutz öffnen
    legalLinks.forEach(link => {

        link.addEventListener('click', event => {

            event.preventDefault();

            const modalId =
                link.getAttribute('data-modal');

            const modal =
                document.getElementById(modalId);

            if (!modal) return;


            // Andere Fenster schließen
            closeLegalModals();


            // Gewünschtes Fenster öffnen
            modal.classList.add('is-open');

            modal.setAttribute(
                'aria-hidden',
                'false'
            );

            document.body.classList.add(
                'legal-modal-open'
            );
        });

    });


    // Fenster über X oder Hintergrund schließen
    legalModals.forEach(modal => {

        modal
            .querySelectorAll('[data-close-modal]')
            .forEach(element => {

                element.addEventListener(
                    'click',
                    closeLegalModals
                );

            });

    });


    // Fenster mit ESC schließen
    document.addEventListener(
        'keydown',
        event => {

            if (event.key === 'Escape') {
                closeLegalModals();
            }

        }
    );

});