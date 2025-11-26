// Système de Réservation Luxe
class LuxeReservationSystem {
    constructor() {
        this.currentStep = 1;
        this.reservationData = {
            type: '',
            selection: '',
            checkin: null,
            checkout: null,
            adults: 2,
            children: 0,
            services: [],
            total: 0,
            guestInfo: {}
        };
        
        this.pricing = {
            'suite-kifema': { base: 85000, type: 'night' },
            'suite-efebou': { base: 85000, type: 'night' },
            'suite-emefa': { base: 120000, type: 'night' },
            'suite-ovazou': { base: 120000, type: 'night' },
            'suite-eyada': { base: 120000, type: 'night' },
            'suite-mono': { base: 150000, type: 'night' },
            'suite-akpema': { base: 160000, type: 'night' },
            'suite-kabou': { base: 200000, type: 'night' },
            'suite-emegan': { base: 180000, type: 'night' },
            'villa-fafa': { base: 300000, type: 'month' },
            'villa-lala': { base: 280000, type: 'month' },
            'appartement-aguoma': { base: 120000, type: 'month' },
            'appartement-amandine': { base: 100000, type: 'month' },
            'studio-levant': { base: 70000, type: 'month' },
            'studio-essotom': { base: 90000, type: 'month' }
        };

        this.servicesPricing = {
            'breakfast': 15000,
            'airport': 35000,
            'spa': 45000
        };

        this.init();
    }

    init() {
        this.autoDetectSelection();
        this.setupEventListeners();
        this.initCalendar();
        this.updateProgress();
        this.setupAnimations();
    }

    setupAnimations() {
        // Animation des éléments au scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, observerOptions);

        document.querySelectorAll('[data-aos]').forEach(el => {
            observer.observe(el);
        });
    }

    autoDetectSelection() {
        const urlParams = new URLSearchParams(window.location.search);
        const source = urlParams.get('source');
        const selection = urlParams.get('selection');

        const selectionData = this.getSelectionData(selection);
        this.reservationData.type = selectionData.type;
        this.reservationData.selection = selection;

        this.updateLuxeHero(selectionData);
        this.updateMainSelection(selectionData);
        this.calculateTotal();
    }

    getSelectionData(selection) {
        const dataMap = {
            'suite-kifema': {
                type: 'suite',
                title: 'Suite Kifema',
                description: 'Suite junior avec salon Wethersfield et bar intimiste - Un havre de paix confidentiel',
                size: '28m²',
                capacity: '2 Adultes',
                price: '85.000 FCFA/nuit',
                image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
            },
            'villa-fafa': {
                type: 'villa',
                title: 'Villa FAFA',
                description: 'Villa duplex 3 chambres avec jardin privatif - L\'excellence familiale',
                size: '3 Chambres',
                capacity: '6 Personnes',
                price: '300.000 FCFA/mois',
                image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
            },
            'appartement-aguoma': {
                type: 'appartement',
                title: 'Appartement AGUOMA',
                description: 'Appartement 3 pièces avec séjour spacieux - Le confort moderne',
                size: '3 Pièces',
                capacity: '4 Personnes',
                price: '120.000 FCFA/mois',
                image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
            },
            'studio-levant': {
                type: 'studio',
                title: 'Studio LEVANT',
                description: 'Studio duplex 56m² avec balcon - L\'élégance fonctionnelle',
                size: '56m²',
                capacity: '2 Personnes',
                price: '70.000 FCFA/mois',
                image: 'https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
            }
        };

        return dataMap[selection] || dataMap['suite-kifema'];
    }

    updateLuxeHero(data) {
        document.getElementById('luxe-badge').textContent = `Réserver ${data.title}`;
        document.getElementById('luxe-title').textContent = data.title;
        document.getElementById('luxe-subtitle').textContent = data.description.split(' - ')[0];
    }

    updateMainSelection(data) {
        document.getElementById('luxe-selection-title').textContent = data.title;
        document.getElementById('luxe-selection-desc').textContent = data.description;
        document.getElementById('luxe-selection-size').textContent = data.size;
        document.getElementById('luxe-selection-capacity').textContent = data.capacity;
        document.getElementById('luxe-selection-price').textContent = data.price;
        document.getElementById('luxe-selection-image').src = data.image;
        document.getElementById('luxe-selection-image').alt = data.title;
    }

    setupEventListeners() {
        // Compteurs élégants
        document.querySelectorAll('.counter-btn-elegant').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.currentTarget.getAttribute('data-action');
                const target = e.currentTarget.getAttribute('data-target');
                this.updateElegantCounter(action, target);
            });
        });

        // Services premium
        document.querySelectorAll('.service-toggle-luxe input').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                this.togglePremiumService(e.target);
            });
        });

        // Galerie alternative
        document.querySelectorAll('.gallery-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.switchToAlternative(e.currentTarget.getAttribute('data-type'));
            });
        });

        // Formulaire de paiement
        document.getElementById('payment-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitReservation();
        });
    }

    updateElegantCounter(action, target) {
        let value = parseInt(document.getElementById(`${target}-count`).textContent);
        
        if (action === 'increase') {
            value++;
            this.animateCounterChange(target, value);
        } else if (action === 'decrease' && value > (target === 'children' ? 0 : 1)) {
            value--;
            this.animateCounterChange(target, value);
        }

        document.getElementById(`${target}-count`).textContent = value;
        this.reservationData[target] = value;
        this.updateFinalSummary();
        this.calculateTotal();
    }

    animateCounterChange(target, newValue) {
        const counter = document.getElementById(`${target}-count`);
        counter.style.transform = 'scale(1.2)';
        setTimeout(() => {
            counter.style.transform = 'scale(1)';
        }, 200);
    }

    togglePremiumService(checkbox) {
        const service = checkbox.closest('.service-card').getAttribute('data-service');
        const serviceCard = checkbox.closest('.service-card');

        if (checkbox.checked) {
            this.reservationData.services.push(service);
            serviceCard.style.borderColor = 'var(--doré)';
            serviceCard.style.background = 'rgba(196, 167, 71, 0.1)';
        } else {
            this.reservationData.services = this.reservationData.services.filter(s => s !== service);
            serviceCard.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            serviceCard.style.background = 'transparent';
        }

        this.updateFinalSummary();
        this.calculateTotal();
    }

    switchToAlternative(type) {
        // Animation de transition
        const mainSelection = document.querySelector('.main-selection-3d');
        mainSelection.style.opacity = '0';
        mainSelection.style.transform = 'translateX(-100px)';

        setTimeout(() => {
            // Changer les données
            const alternativeData = this.getAlternativeData(type);
            this.reservationData.type = type;
            this.updateMainSelection(alternativeData);
            this.updateLuxeHero(alternativeData);

            // Restaurer l'apparence
            mainSelection.style.opacity = '1';
            mainSelection.style.transform = 'translateX(0)';
        }, 300);

        this.calculateTotal();
    }

    getAlternativeData(type) {
        const alternatives = {
            'suite': this.getSelectionData('suite-kifema'),
            'villa': this.getSelectionData('villa-fafa'),
            'appartement': this.getSelectionData('appartement-aguoma'),
            'studio': this.getSelectionData('studio-levant')
        };

        return alternatives[type];
    }

    initCalendar() {
        this.generateCalendar(new Date());
        this.setupCalendarNavigation();
    }

    generateCalendar(date) {
        const calendarGrid = document.getElementById('calendar-days');
        const monthNames = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
        
        document.getElementById('current-month').textContent = `${monthNames[date.getMonth()]} ${date.getFullYear()}`;

        const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
        const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
        const startingDay = firstDay.getDay();
        const today = new Date();

        calendarGrid.innerHTML = '';

        // Jours de la semaine
        const days = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
        days.forEach(day => {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day day-name';
            dayElement.textContent = day;
            calendarGrid.appendChild(dayElement);
        });

        // Jours vides avant le premier jour
        for (let i = 0; i < startingDay; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day empty';
            calendarGrid.appendChild(emptyDay);
        }

        // Jours du mois
        for (let day = 1; day <= lastDay.getDate(); day++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            dayElement.textContent = day;
            dayElement.setAttribute('data-date', `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`);

            const currentDate = new Date(date.getFullYear(), date.getMonth(), day);
            if (currentDate < today) {
                dayElement.classList.add('disabled');
            }

            dayElement.addEventListener('click', () => this.selectDate(dayElement));
            calendarGrid.appendChild(dayElement);
        }
    }

    setupCalendarNavigation() {
        document.querySelector('.prev-month').addEventListener('click', () => {
            const currentMonth = document.getElementById('current-month').textContent;
            const [month, year] = currentMonth.split(' ');
            const monthIndex = this.getMonthIndex(month);
            const newDate = new Date(year, monthIndex - 1, 1);
            this.generateCalendar(newDate);
        });

        document.querySelector('.next-month').addEventListener('click', () => {
            const currentMonth = document.getElementById('current-month').textContent;
            const [month, year] = currentMonth.split(' ');
            const monthIndex = this.getMonthIndex(month);
            const newDate = new Date(year, monthIndex + 1, 1);
            this.generateCalendar(newDate);
        });
    }

    getMonthIndex(monthName) {
        const months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
        return months.indexOf(monthName);
    }

    selectDate(dayElement) {
        if (dayElement.classList.contains('disabled')) return;

        const date = dayElement.getAttribute('data-date');
        
        if (!this.reservationData.checkin || (this.reservationData.checkin && this.reservationData.checkout)) {
            // Nouvelle sélection
            this.clearDateSelection();
            this.reservationData.checkin = date;
            this.reservationData.checkout = null;
            dayElement.classList.add('selected');
        } else if (this.reservationData.checkin && !this.reservationData.checkout) {
            // Sélection de la date de départ
            const checkin = new Date(this.reservationData.checkin);
            const checkout = new Date(date);
            
            if (checkout <= checkin) {
                this.showMessage('La date de départ doit être après la date d\'arrivée', 'error');
                return;
            }

            this.reservationData.checkout = date;
            this.highlightDateRange();
        }

        this.updateDateSummary();
        this.calculateTotal();
    }

    clearDateSelection() {
        document.querySelectorAll('.calendar-day.selected').forEach(day => {
            day.classList.remove('selected');
        });
    }

    highlightDateRange() {
        const checkin = new Date(this.reservationData.checkin);
        const checkout = new Date(this.reservationData.checkout);
        
        document.querySelectorAll('.calendar-day').forEach(day => {
            if (day.getAttribute('data-date')) {
                const dayDate = new Date(day.getAttribute('data-date'));
                if (dayDate > checkin && dayDate < checkout) {
                    day.classList.add('in-range');
                }
            }
        });
    }

    updateDateSummary() {
        if (this.reservationData.checkin) {
            document.getElementById('summary-checkin').textContent = this.formatDate(this.reservationData.checkin);
        }
        if (this.reservationData.checkout) {
            document.getElementById('summary-checkout').textContent = this.formatDate(this.reservationData.checkout);
        }

        if (this.reservationData.checkin && this.reservationData.checkout) {
            const nights = this.calculateNights();
            document.getElementById('summary-duration').textContent = `${nights} nuit${nights > 1 ? 's' : ''}`;
        }
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR');
    }

    calculateNights() {
        if (!this.reservationData.checkin || !this.reservationData.checkout) return 0;
        
        const checkin = new Date(this.reservationData.checkin);
        const checkout = new Date(this.reservationData.checkout);
        return Math.ceil((checkout - checkin) / (1000 * 60 * 60 * 24));
    }

    calculateTotal() {
        let basePrice = this.pricing[this.reservationData.selection]?.base || 0;
        let total = 0;

        if (this.pricing[this.reservationData.selection]?.type === 'night') {
            const nights = this.calculateNights();
            total = basePrice * nights;
        } else {
            total = basePrice;
        }

        // Ajouter les services
        this.reservationData.services.forEach(service => {
            total += this.servicesPricing[service] || 0;
        });

        this.reservationData.total = total;

        // Mettre à jour l'affichage
        if (this.currentStep >= 2) {
            document.getElementById('summary-estimate').textContent = `${total.toLocaleString()} FCFA`;
        }
        
        if (this.currentStep >= 4) {
            this.updateFinalSummary();
        }
    }

    updateFinalSummary() {
        document.getElementById('final-accommodation').textContent = 
            document.getElementById('luxe-selection-title').textContent;
        
        document.getElementById('final-dates').textContent = 
            this.reservationData.checkin && this.reservationData.checkout ? 
            `${this.formatDate(this.reservationData.checkin)} - ${this.formatDate(this.reservationData.checkout)}` : '-';
        
        document.getElementById('final-duration').textContent = 
            `${this.calculateNights()} nuit${this.calculateNights() > 1 ? 's' : ''}`;
        
        document.getElementById('final-adults').textContent = this.reservationData.adults;
        document.getElementById('final-children').textContent = this.reservationData.children;

        // Services
        const servicesContainer = document.getElementById('final-services');
        if (this.reservationData.services.length > 0) {
            servicesContainer.innerHTML = this.reservationData.services.map(service => 
                `<div class="service-final">${this.getServiceName(service)}</div>`
            ).join('');
        } else {
            servicesContainer.innerHTML = '<div class="no-services">Aucun service supplémentaire</div>';
        }

        // Totaux
        const basePrice = this.pricing[this.reservationData.selection]?.base || 0;
        const servicesTotal = this.reservationData.services.reduce((sum, service) => 
            sum + (this.servicesPricing[service] || 0), 0
        );

        document.getElementById('final-subtotal').textContent = `${basePrice.toLocaleString()} FCFA`;
        document.getElementById('final-services-total').textContent = `${servicesTotal.toLocaleString()} FCFA`;
        document.getElementById('final-total').textContent = `${this.reservationData.total.toLocaleString()} FCFA`;
    }

    getServiceName(serviceKey) {
        const names = {
            'breakfast': 'Petit-déjeuner Gourmand',
            'airport': 'Transfert Premium',
            'spa': 'Rituel Spa'
        };
        return names[serviceKey] || serviceKey;
    }

    nextStep() {
        if (this.currentStep < 4) {
            // Validation avant de passer à l'étape suivante
            if (this.currentStep === 1 && !this.reservationData.selection) {
                this.showMessage('Veuillez sélectionner un hébergement', 'error');
                return;
            }
            
            if (this.currentStep === 2 && (!this.reservationData.checkin || !this.reservationData.checkout)) {
                this.showMessage('Veuillez sélectionner vos dates de séjour', 'error');
                return;
            }

            this.currentStep++;
            this.updateProgress();
            this.showStep(this.currentStep);
        }
    }

    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateProgress();
            this.showStep(this.currentStep);
        }
    }

    updateProgress() {
        // Mettre à jour le cercle de progression
        const progressFill = document.querySelector('.progress-fill');
        const offset = 339.292 * (1 - (this.currentStep / 4));
        progressFill.style.strokeDashoffset = offset;

        // Mettre à jour les labels
        document.querySelectorAll('.step-label').forEach((label, index) => {
            if (index + 1 <= this.currentStep) {
                label.classList.add('active');
            } else {
                label.classList.remove('active');
            }
        });

        // Mettre à jour le numéro d'étape
        document.querySelector('.step-current').textContent = this.currentStep;
    }

    showStep(stepNumber) {
        document.querySelectorAll('.luxe-step').forEach(step => {
            step.classList.remove('active');
        });
        
        const targetStep = document.querySelector(`[data-step="${stepNumber}"]`);
        targetStep.classList.add('active');

        // Animation d'entrée
        targetStep.style.animation = 'none';
        setTimeout(() => {
            targetStep.style.animation = 'slideInLuxe 0.8s ease';
        }, 10);

        // Scroll vers le haut
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Mettre à jour les résumés si nécessaire
        if (stepNumber >= 4) {
            this.updateFinalSummary();
        }
    }

    submitReservation() {
        // Validation finale
        if (!this.validateGuestInfo()) {
            this.showMessage('Veuillez compléter toutes les informations requises', 'error');
            return;
        }

        // Simulation de traitement
        this.showLoading();

        setTimeout(() => {
            this.hideLoading();
            this.showConfirmation();
        }, 2000);
    }

    validateGuestInfo() {
        const form = document.getElementById('payment-form');
        return form.checkValidity();
    }

    showLoading() {
        // Afficher un indicateur de chargement élégant
        const submitBtn = document.querySelector('.btn-luxe-final');
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Traitement en cours...</span>';
        submitBtn.disabled = true;
    }

    hideLoading() {
        const submitBtn = document.querySelector('.btn-luxe-final');
        submitBtn.innerHTML = '<span>Confirmer & Payer</span><i class="fas fa-lock"></i><div class="btn-glow"></div>';
        submitBtn.disabled = false;
    }

    showConfirmation() {
        // Générer une référence
        const ref = `MM${new Date().getFullYear()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
        document.getElementById('booking-ref').textContent = ref;
        document.getElementById('booking-checkin').textContent = this.formatDate(this.reservationData.checkin);

        // Afficher la modale
        document.getElementById('confirmation-modal').style.display = 'flex';

        // Confetti ou effet de célébration
        this.celebrate();
    }

    celebrate() {
        // Effet de célébration simple
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.top = '0';
        confetti.style.left = '0';
        confetti.style.width = '100%';
        confetti.style.height = '100%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.innerHTML = '✨';
            particle.style.position = 'absolute';
            particle.style.fontSize = Math.random() * 20 + 10 + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = '-50px';
            particle.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;
            particle.style.animationDelay = Math.random() * 2 + 's';
            confetti.appendChild(particle);
        }
        
        document.body.appendChild(confetti);
        
        // Ajouter le CSS pour l'animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes confettiFall {
                0% { transform: translateY(0) rotate(0deg); opacity: 1; }
                100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        // Supprimer après l'animation
        setTimeout(() => {
            document.body.removeChild(confetti);
            document.head.removeChild(style);
        }, 5000);
    }

    showMessage(message, type = 'info') {
        // Créer une notification élégante
        const notification = document.createElement('div');
        notification.className = `luxe-notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animation d'entrée
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Supprimer après 5 secondes
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }
}

// Fonctions globales
function nextStep() {
    luxeSystem.nextStep();
}

function prevStep() {
    luxeSystem.prevStep();
}

function closeConfirmation() {
    document.getElementById('confirmation-modal').style.display = 'none';
    // Rediriger vers la page d'accueil ou de confirmation
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// CSS pour les notifications
const notificationStyles = `
    .luxe-notification {
        position: fixed;
        top: 2rem;
        right: 2rem;
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 15px;
        padding: 1.5rem;
        color: white;
        z-index: 10000;
        transform: translateX(400px);
        opacity: 0;
        transition: all 0.3s ease;
        max-width: 400px;
    }
    
    .luxe-notification.show {
        transform: translateX(0);
        opacity: 1;
    }
    
    .luxe-notification.error {
        border-color: #ff6b6b;
        background: rgba(255, 107, 107, 0.1);
    }
    
    .luxe-notification.success {
        border-color: var(--doré);
        background: rgba(196, 167, 71, 0.1);
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    
    .notification-content i {
        font-size: 1.2rem;
    }
    
    .luxe-notification.error i {
        color: #ff6b6b;
    }
    
    .luxe-notification.success i {
        color: var(--doré);
    }
`;

// Injecter les styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);