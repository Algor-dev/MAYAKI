// Modern JavaScript for Maison Mayaki - Mobile Menu Fixed

class ModernMaisonMayaki {

    constructor() {

        this.currentSlide = 0;

        this.slides = document.querySelectorAll('.slide');

        this.init();

    }



    init() {

        this.initMobileMenu(); // DOIT �TRE EN PREMIER

        this.initHeroSlider();

        this.initMagneticButtons();

        this.initSmoothScrolling();

        this.initHeaderEffects();

        this.initImageReveal();

        this.initCounterAnimation();

    }



    // Menu Mobile Fonctionnel - CORRIG�

   // Menu Responsive Intégré

// Menu Mobile Simplifié - La logique principale est dans mobile-menu.js

initMobileMenu() {

    // La logique principale est maintenant dans mobile-menu.js

    // On laisse cette méthode vide pour la compatibilité

    console.log('Menu mobile géré par mobile-menu.js');

}



    // Hero Slider Automatique

    initHeroSlider() {

        if (this.slides.length > 0) {

            setInterval(() => {

                this.nextSlide();

            }, 5000);

        }

    }



    nextSlide() {

        this.slides[this.currentSlide].classList.remove('active');

        this.currentSlide = (this.currentSlide + 1) % this.slides.length;

        this.slides[this.currentSlide].classList.add('active');

    }



    // Boutons Magn�tiques

    initMagneticButtons() {

        const magneticButtons = document.querySelectorAll('.btn-magnetic');



        magneticButtons.forEach(button => {

            button.addEventListener('mousemove', (e) => {

                const rect = button.getBoundingClientRect();

                const x = e.clientX - rect.left;

                const y = e.clientY - rect.top;



                const magneticEffect = button.querySelector('.magnetic-effect');

                if (magneticEffect) {

                    magneticEffect.style.left = `${x}px`;

                    magneticEffect.style.top = `${y}px`;

                }

            });



            button.addEventListener('mouseleave', () => {

                const magneticEffect = button.querySelector('.magnetic-effect');

                if (magneticEffect) {

                    magneticEffect.style.left = '50%';

                    magneticEffect.style.top = '50%';

                }

            });

        });

    }



    // Scroll Fluide avec Offset pour le header fixe

    initSmoothScrolling() {

        const links = document.querySelectorAll('a[href^="#"]');

        const header = document.querySelector('.header-modern');



        if (!header) return;



        const headerHeight = header.offsetHeight;



        links.forEach(link => {

            link.addEventListener('click', (e) => {

                e.preventDefault();

                const targetId = link.getAttribute('href');



                if (targetId === '#') return;



                const targetElement = document.querySelector(targetId);



                if (targetElement) {

                    const targetPosition = targetElement.offsetTop - headerHeight - 20;



                    window.scrollTo({

                        top: targetPosition,

                        behavior: 'smooth'

                    });

                }

            });

        });

    }



    // Effets sur le Header au Scroll

    initHeaderEffects() {

        const header = document.querySelector('.header-modern');



        if (!header) return;



        window.addEventListener('scroll', () => {

            if (window.scrollY > 100) {

                header.style.background = 'rgba(255, 255, 255, 0.98)';

                header.style.backdropFilter = 'blur(20px)';

                header.style.padding = '0.5rem 0';

                header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';

            } else {

                header.style.background = 'rgba(255, 255, 255, 0.95)';

                header.style.backdropFilter = 'blur(20px)';

                header.style.padding = '1rem 0';

                header.style.boxShadow = 'none';

            }

        });

    }



    // R�v�lation Progressive des Images

    initImageReveal() {

        const images = document.querySelectorAll('.suite-image img');



        const imageObserver = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = '1';

                    entry.target.style.transform = 'scale(1)';

                    imageObserver.unobserve(entry.target);

                }

            });

        }, {

            threshold: 0.1

        });



        images.forEach(img => {

            img.style.opacity = '0';

            img.style.transform = 'scale(1.1)';

            img.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

            imageObserver.observe(img);

        });

    }



    // Animation des Compteurs

    initCounterAnimation() {

        const counters = document.querySelectorAll('.stat-number');



        const counterObserver = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    this.animateCounter(entry.target);

                    counterObserver.unobserve(entry.target);

                }

            });

        }, {

            threshold: 0.5

        });



        counters.forEach(counter => {

            counterObserver.observe(counter);

        });

    }



    animateCounter(counter) {

        const target = parseInt(counter.textContent);

        const duration = 2000;

        const step = target / (duration / 16);

        let current = 0;



        const timer = setInterval(() => {

            current += step;

            if (current >= target) {

                current = target;

                clearInterval(timer);

            }

            counter.textContent = Math.floor(current);

        }, 16);

    }

}



// Initialisation quand le DOM est charg�

document.addEventListener('DOMContentLoaded', () => {

    new ModernMaisonMayaki();

});



// Gestion des erreurs de chargement d'images

document.addEventListener('error', (e) => {

    if (e.target.tagName === 'IMG') {

        console.warn('Image failed to load:', e.target.src);

        e.target.style.opacity = '0.5';

    }

}, true);