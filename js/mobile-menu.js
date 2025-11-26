// Gestion du menu mobile - COMPLÈTEMENT CORRIGÉ

class MobileMenu {

    constructor() {

        this.menuToggle = document.querySelector('.nav-toggle-modern');

        this.navMenu = document.querySelector('.nav-menu-modern');

        this.dropdowns = document.querySelectorAll('.nav-dropdown-modern');

        this.body = document.body;

        

        this.init();

    }

    

    init() {

        // Vérifier si les éléments existent

        if (!this.menuToggle || !this.navMenu) {

            console.warn('Éléments du menu mobile non trouvés');

            return;

        }

        

        console.log('Initialisation du menu mobile...');

        

        // Événement pour le bouton hamburger

        this.menuToggle.addEventListener('click', (e) => {

            e.stopPropagation();

            this.toggleMenu();

        });

        

        // Événements pour les dropdowns en mode mobile

        this.dropdowns.forEach(dropdown => {

            const link = dropdown.querySelector('.nav-link-modern');

            

            if (link) {

                link.addEventListener('click', (e) => {

                    if (window.innerWidth <= 991) {

                        e.preventDefault();

                        e.stopPropagation();

                        this.toggleDropdown(dropdown);

                    }

                });

            }

        });

        

        // Fermer le menu en cliquant sur un lien simple (non dropdown)

        const simpleLinks = document.querySelectorAll('.nav-menu-modern > li:not(.nav-dropdown-modern) > .nav-link-modern');

        simpleLinks.forEach(link => {

            link.addEventListener('click', () => {

                if (window.innerWidth <= 991) {

                    this.closeMenu();

                }

            });

        });

        

        // Fermer le menu en cliquant à l'extérieur

        document.addEventListener('click', (e) => {

            if (this.navMenu.classList.contains('active') && 

                !this.navMenu.contains(e.target) && 

                !this.menuToggle.contains(e.target)) {

                this.closeMenu();

            }

        });

        

        // Fermer le menu en redimensionnant la fenêtre

        window.addEventListener('resize', () => {

            if (window.innerWidth > 991) {

                this.closeMenu();

                this.closeAllDropdowns();

            }

        });

        

        // Fermer avec la touche Escape

        document.addEventListener('keydown', (e) => {

            if (e.key === 'Escape' && this.navMenu.classList.contains('active')) {

                this.closeMenu();

            }

        });

        

        console.log('Menu mobile initialisé avec succès');

    }

    

    toggleMenu() {

        const isOpening = !this.menuToggle.classList.contains('active');

        

        this.menuToggle.classList.toggle('active');

        this.navMenu.classList.toggle('active');

        this.body.classList.toggle('menu-open');

        

        if (!isOpening) {

            this.closeAllDropdowns();

        }

        

        console.log('Menu toggled:', this.navMenu.classList.contains('active'));

    }

    

    toggleDropdown(dropdown) {

        const isOpening = !dropdown.classList.contains('active');

        

        // Fermer les autres dropdowns

        this.dropdowns.forEach(otherDropdown => {

            if (otherDropdown !== dropdown) {

                otherDropdown.classList.remove('active');

            }

        });

        

        // Ouvrir/fermer le dropdown cliqué

        if (isOpening) {

            dropdown.classList.add('active');

        } else {

            dropdown.classList.remove('active');

        }

        

        console.log('Dropdown toggled:', dropdown.classList.contains('active'));

    }

    

    closeMenu() {

        this.menuToggle.classList.remove('active');

        this.navMenu.classList.remove('active');

        this.body.classList.remove('menu-open');

        this.closeAllDropdowns();

        

        console.log('Menu fermé');

    }

    

    closeAllDropdowns() {

        this.dropdowns.forEach(dropdown => {

            dropdown.classList.remove('active');

        });

    }

}



// Initialisation quand le DOM est chargé

document.addEventListener('DOMContentLoaded', () => {

    new MobileMenu();

});