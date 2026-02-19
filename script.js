document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('sliderTrack');
    const dots = document.querySelectorAll('.dot');
    const nav = document.getElementById('mainNav');
    const heroParallax = document.getElementById('heroParallax');
    
    let currentSlide = 0;
    let lastScroll = 0;

    // --- SLIDER LOGIK ---
    function updateSlider(index) {
        track.style.transform = `translateX(-${index * 25}%)`;
        dots.forEach(d => d.classList.remove('active'));
        dots[index].classList.add('active');
        currentSlide = index;
    }

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => updateSlider(i));
    });

    // Auto-Wechsel
    setInterval(() => {
        let next = (currentSlide + 1) % 4;
        updateSlider(next);
    }, 4000);

    // --- SCROLL LOGIK (Der starke Parallax-Effekt) ---
    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;

        // 1. Hero Parallax: Das Bild bewegt sich nur mit 0.4-facher Geschwindigkeit
        // Das erzeugt den Effekt, dass der Text "über" das Bild gleitet
        if (scrollY < window.innerHeight) {
            heroParallax.style.transform = `translateY(${scrollY * 0.4}px)`;
        }

        // 2. Creative Section Parallax
        const parallaxImg = document.querySelector('.parallax-img');
        const rect = parallaxImg.parentElement.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            let offset = (window.innerHeight - rect.top) * 0.1;
            parallaxImg.style.transform = `translateY(${offset}px)`;
        }

        // 3. Navigation
        if (scrollY > 100) {
            nav.classList.add('nav-scrolled');
        } else {
            nav.classList.remove('nav-scrolled');
        }

        if (scrollY > lastScroll && scrollY > 400) {
            nav.classList.add('nav-hidden');
        } else {
            nav.classList.remove('nav-hidden');
        }
        lastScroll = scrollY;
    });

    // Swipe Support
    let startX = 0;
    document.getElementById('hero-slider').addEventListener('touchstart', e => startX = e.touches[0].clientX);
    document.getElementById('hero-slider').addEventListener('touchend', e => {
        let diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
            if (diff > 0 && currentSlide < 3) updateSlider(currentSlide + 1);
            else if (diff < 0 && currentSlide > 0) updateSlider(currentSlide - 1);
        }
    });
});