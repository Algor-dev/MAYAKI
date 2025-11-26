// Interactions suppl�mentaires pour Maison Mayaki



class InteractiveElements {

    constructor() {

        this.initParallaxEffects();

        this.initTypewriterEffect();

        this.initGalleryInteractions();

        this.initScrollProgress();

    }



    // Effets Parallax

    initParallaxEffects() {

        const parallaxSections = document.querySelectorAll('.parallax-section');



        window.addEventListener('scroll', () => {

            parallaxSections.forEach(section => {

                const scrolled = window.pageYOffset;

                const rate = scrolled * -0.5;

                section.style.transform = `translateY(${rate}px)`;

            });

        });

    }



    // Effet Machine � �crire

    initTypewriterEffect() {

        const typewriterElements = document.querySelectorAll('.typewriter');



        typewriterElements.forEach(element => {

            const text = element.textContent;

            element.textContent = '';



            let i = 0;

            const timer = setInterval(() => {

                element.textContent += text[i];

                i++;

                if (i >= text.length) {

                    clearInterval(timer);

                }

            }, 100);

        });

    }



    // Interactions Galerie

    initGalleryInteractions() {

        const galleryItems = document.querySelectorAll('.gallery-item');



        galleryItems.forEach(item => {

            item.addEventListener('mouseenter', () => {

                item.style.transform = 'scale(1.05) rotate(1deg)';

            });



            item.addEventListener('mouseleave', () => {

                item.style.transform = 'scale(1) rotate(0deg)';

            });

        });

    }



    // Barre de Progression du Scroll

    initScrollProgress() {

        const progressBar = document.createElement('div');

        progressBar.className = 'scroll-progress';

        progressBar.style.cssText = `

            position: fixed;

            top: 0;

            left: 0;

            width: 0%;

            height: 3px;

            background: var(--primary-gradient);

            z-index: 10001;

            transition: width 0.1s ease;

        `;



        document.body.appendChild(progressBar);



        window.addEventListener('scroll', () => {

            const windowHeight = document.documentElement.scrollHeight - window.innerHeight;

            const scrolled = (window.pageYOffset / windowHeight) * 100;

            progressBar.style.width = `${scrolled}%`;

        });

    }

}



// Initialisation des interactions

document.addEventListener('DOMContentLoaded', () => {

    new InteractiveElements();

});



// Utility Functions

const Utils = {

    // D�lai

    delay: (ms) => new Promise(resolve => setTimeout(resolve, ms)),



    // Formatage des prix

    formatPrice: (price) => {

        return new Intl.NumberFormat('fr-FR', {

            style: 'currency',

            currency: 'EUR'

        }).format(price);

    },



    // Validation email

    isValidEmail: (email) => {

        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return regex.test(email);

    },



    // Animation de soulignement

    underlineAnimation: (element) => {

        element.style.position = 'relative';

        element.style.overflow = 'hidden';



        const underline = document.createElement('span');

        underline.style.cssText = `

            position: absolute;

            bottom: 0;

            left: -100%;

            width: 100%;

            height: 2px;

            background: var(--dor�);

            transition: left 0.3s ease;

        `;



        element.appendChild(underline);



        element.addEventListener('mouseenter', () => {

            underline.style.left = '0';

        });



        element.addEventListener('mouseleave', () => {

            underline.style.left = '-100%';

        });

    }

};



// Export pour utilisation globale

window.MaisonMayakiUtils = Utils;