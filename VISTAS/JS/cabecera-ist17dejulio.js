// ==========================================================
// MEGAMEN� + AOS + SCROLL HEADER
// ==========================================================
document.addEventListener('DOMContentLoaded', function () {
    // MEGAMEN�
    document.querySelectorAll('.menu-macro').forEach(menuMacro => {
        const toggle = menuMacro.querySelector('.menu-toggle');
        const mega = menuMacro.querySelector('.mega-menu');
        let timer;

        menuMacro.addEventListener('mouseenter', () => {
            clearTimeout(timer);
            document.querySelectorAll('.mega-menu').forEach(m => {
                if (m !== mega) m.style.display = 'none';
            });
            if (mega) mega.style.display = 'block';
            menuMacro.classList.add('active');
        });

        menuMacro.addEventListener('mouseleave', () => {
            timer = setTimeout(() => {
                if (mega) mega.style.display = 'none';
                menuMacro.classList.remove('active');
            }, 150);
        });

        toggle.addEventListener('click', e => {
            e.preventDefault();
            const isOpen = mega.style.display === 'block';

            document.querySelectorAll('.mega-menu').forEach(m => m.style.display = 'none');
            document.querySelectorAll('.menu-macro').forEach(m => m.classList.remove('active'));

            if (!isOpen) {
                mega.style.display = 'block';
                menuMacro.classList.add('active');
            }
        });
    });

    // AOS
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true
    });

    // HEADER SCROLL
    const header = document.querySelector('.header-17');
    if (header) {
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 10);
        });
    }
});

// ==========================================================
// ?? ANIMACI�N DE ESTAD�STICAS (Conteo)
// ==========================================================
function animateCounters() {
    const counters = document.querySelectorAll('.numero-estadistica');
    const duration = 2000; // 2 segundos

    counters.forEach(counter => {
        const target = +counter.getAttribute('data-value');
        const increment = target / (duration / 16); // ~60fps
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current).toLocaleString('es-EC');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString('es-EC');
            }
        };

        // Iniciar animaci�n solo si el elemento est� en vista
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.disconnect();
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
}

// Ejecutar animaci�n cuando el DOM est� listo
animateCounters();