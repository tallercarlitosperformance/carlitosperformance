(function() {
  "use strict";

  const WHATSAPP_NUMBER = "5491155780954";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader) return;
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToggle() {
    const isOpen = document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
    mobileNavToggleBtn.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  }

  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToggle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToggle();
      }
    });
  });

  /**
   * Preloader (with safety timeout)
   */
  const preloader = document.querySelector('#preloader');
  function removePreloader() {
    if (preloader && preloader.parentNode) {
      preloader.remove();
    }
  }
  window.addEventListener('load', removePreloader);
  setTimeout(removePreloader, 3500);

  /**
   * Scroll top button
   */
  const scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }

  if (scrollTop) {
    scrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 600,
        easing: 'ease-in-out',
        once: true,
        mirror: false
      });
    }
  }
  window.addEventListener('load', aosInit);

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    if (typeof Swiper === 'undefined') return;
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      const configEl = swiperElement.querySelector(".swiper-config");
      if (!configEl) return;
      const config = JSON.parse(configEl.innerHTML.trim());
      new Swiper(swiperElement, config);
    });
  }
  window.addEventListener("load", initSwiper);

  /**
   * Initiate glightbox
   */
  if (typeof GLightbox !== 'undefined') {
    GLightbox({
      selector: '.glightbox'
    });
  }

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function() {
    if (window.location.hash && document.querySelector(window.location.hash)) {
      setTimeout(() => {
        const section = document.querySelector(window.location.hash);
        const scrollMarginTop = getComputedStyle(section).scrollMarginTop;
        window.scrollTo({
          top: section.offsetTop - parseInt(scrollMarginTop, 10),
          behavior: 'smooth'
        });
      }, 100);
    }
  });

  /**
   * Navmenu Scrollspy
   */
  const navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      const section = document.querySelector(navmenulink.hash);
      if (!section) return;
      const position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    });
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

  /**
   * Service cards pre-select dropdown in appointment form
   */
  const serviceSelect = document.getElementById('ws-service');
  document.querySelectorAll('a[data-service]').forEach(link => {
    link.addEventListener('click', () => {
      const selected = link.getAttribute('data-service');
      if (serviceSelect && selected) {
        serviceSelect.value = selected;
      }
    });
  });

  /**
   * Pre-built WhatsApp Appointment / Quote Form
   */
  const quoteForm = document.getElementById('workshop-quote-form');
  if (quoteForm) {
    const nameInput = document.getElementById('ws-name');
    const vehicleInput = document.getElementById('ws-vehicle');
    const messageInput = document.getElementById('ws-message');
    const feedback = document.getElementById('ws-feedback');

    const showFeedback = (text, type) => {
      if (!feedback) return;
      feedback.textContent = text;
      feedback.className = `form-feedback is-${type}`;
    };

    quoteForm.addEventListener('submit', function(event) {
      event.preventDefault();

      const name = nameInput.value.trim();
      const vehicle = vehicleInput.value.trim();
      const service = serviceSelect ? serviceSelect.value : '';
      const detail = messageInput.value.trim();

      if (!name) {
        showFeedback('Por favor ingresá tu nombre para continuar.', 'error');
        nameInput.focus();
        return;
      }
      if (!vehicle) {
        showFeedback('Por favor indicanos marca, modelo y año de tu auto.', 'error');
        vehicleInput.focus();
        return;
      }
      if (!service) {
        showFeedback('Por favor elegí el servicio que necesitás.', 'error');
        serviceSelect.focus();
        return;
      }
      if (!detail) {
        showFeedback('Contanos brevemente la falla o consulta que tenés.', 'error');
        messageInput.focus();
        return;
      }

      const lines = [
        'Hola Carlitos Performance, quiero pedir turno / presupuesto:',
        '',
        `*Nombre:* ${name}`,
        `*Vehículo:* ${vehicle}`,
        `*Servicio:* ${service}`,
        `*Consulta:* ${detail}`
      ];

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
      showFeedback('¡Listo! Abriendo WhatsApp con tu solicitud prearmada...', 'success');
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

})();
