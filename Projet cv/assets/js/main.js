/**
* Template Name: FolioOne
* Template URL: https://bootstrapmade.com/folioone-bootstrap-portfolio-website-template/
* Updated: Aug 23 2025 with Bootstrap v5.3.7
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

})();


document.addEventListener("DOMContentLoaded", function() {
    
    // --- 1. LOGIQUE POUR LE FORMULAIRE DE CONTACT (emailjs-form) ---
    const contactForm = document.getElementById("emailjs-form"); // Renommer la variable en contactForm

    if (contactForm) { // UTILISEZ IF au lieu du 'return' pour permettre l'exécution du reste du code
        
        // MASQUER LES MESSAGES DÈS LE CHARGEMENT DE LA PAGE
        const loading = contactForm.querySelector(".loading");
        const sentMessage = contactForm.querySelector(".sent-message");
        const errorMessage = contactForm.querySelector(".error-message");
        
        loading.style.display = "none";
        sentMessage.style.display = "none";
        errorMessage.style.display = "none";

        // ÉCOUTEUR D'ÉVÉNEMENT (LA LOGIQUE D'ENVOI)
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();

            // Afficher 'Loading' au début de l'envoi
            loading.style.display = "block";
            sentMessage.style.display = "none";
            errorMessage.style.display = "none";
            
            const form = this;

            emailjs.send("service_mvu952f", "template_m99wb6m", {
                name: form.name.value,
                email: form.email.value,
                subject: form.subject.value,
                message: form.message.value,
                phone: form.phone ? form.phone.value : 'N/A'
            })
            .then(() => {
                loading.style.display = "none"; // Masquer 'Loading'
                sentMessage.style.display = "block"; // Afficher 'Succès'
                form.reset();
            }, (error) => {
                loading.style.display = "none"; // Masquer 'Loading'
                errorMessage.style.display = "block"; // Afficher 'Erreur'
                errorMessage.textContent = "Erreur lors de l'envoi : " + JSON.stringify(error);
            });
        });
    }

    // --- 2. LOGIQUE POUR LE FORMULAIRE DE CONSULTATION DU SERVICE ---
    const serviceForm = document.getElementById("consultation-service-form");
    
    if (serviceForm) { // Ceci s'exécutera toujours
        // ... (Votre logique pour le formulaire de service est correcte ici) ...
        const loading = serviceForm.querySelector(".loading");
        const sentMessage = serviceForm.querySelector(".sent-message");
        const errorMessage = serviceForm.querySelector(".error-message");

        // Masquer les messages au chargement (IMPORTANT !)
        loading.style.display = "none";
        sentMessage.style.display = "none";
        errorMessage.style.display = "none";

        serviceForm.addEventListener("submit", function(e) {
            e.preventDefault();

            // Afficher 'Loading' au début
            loading.style.display = "block";
            sentMessage.style.display = "none";
            errorMessage.style.display = "none";

            const form = this;
            
            // Collecter les données (incluant le champ 'phone')
            const templateParams = {
                name: form.name.value,
                email: form.email.value,
                // Le champ téléphone est envoyé
                phone: form.phone ? form.phone.value : '', 
                subject: form.subject.value, 
                message: form.message.value
            };

            //  Envoyer avec vos IDs EmailJS
            emailjs.send("service_mvu952f", "template_m99wb6m", templateParams)
            .then(() => {
                // Succès
                loading.style.display = "none";
                sentMessage.style.display = "block";
                form.reset();
            }, (error) => {
                // Échec
                loading.style.display = "none";
                errorMessage.style.display = "block";
                errorMessage.textContent = "Erreur lors de l'envoi de la consultation. Veuillez réessayer.";
                console.error("Erreur EmailJS:", error);
            });
        });
    }
});