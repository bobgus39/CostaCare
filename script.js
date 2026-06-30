(function () {
  'use strict';

  var translations = {
    en: {
      'nav.services': 'Services',
      'nav.how': 'How it works',
      'nav.simulator': 'Price simulator',
      'nav.contact': 'Contact',
      'nav.cta': 'WhatsApp',

      'hero.headline': 'Your home on the Costa Blanca, cared for as if you lived here.',
      'hero.subtext': 'One trusted, all-in-one property care service for owners who live abroad — pool, cleaning, key-holding and property checks, handled with care while you’re away.',
      'hero.ctaPrimary': 'See your estimated price',
      'hero.ctaSecondary': 'How it works',

      'services.eyebrow': 'What we do',
      'services.title': 'Everything your property needs, from one trusted person',
      'services.lead': 'No more juggling different contractors. Costa Care looks after your home with a single point of contact you can trust.',
      'services.pool.title': 'Pool maintenance',
      'services.pool.desc': 'Regular cleaning, water treatment and equipment checks so your pool is always swim-ready, even when you’re not there.',
      'services.cleaning.title': 'Cleaning & changeover',
      'services.cleaning.desc': 'Thorough cleaning between guests or before your arrival, plus linen and changeover management for rentals.',
      'services.keys.title': 'Key-holding & property checks',
      'services.keys.desc': 'Secure key-holding with regular visits to check your property, handle deliveries and respond if anything needs attention.',

      'why.eyebrow': 'Why Costa Care',
      'why.title': 'Peace of mind from abroad',
      'why.insured.title': 'Fully insured',
      'why.insured.desc': 'Every visit and every job is covered, so your property — and our work — is fully protected.',
      'why.languages.title': 'English & German spoken',
      'why.languages.desc': 'Clear communication in your language, with no confusion or translation issues.',
      'why.local.title': 'Local and reliable',
      'why.local.desc': 'Based on the Costa Blanca, we know the area and respond quickly when it matters.',
      'why.recurring.title': 'Recurring care',
      'why.recurring.desc': 'Scheduled visits keep your home consistently ready, not just tidied up once in a while.',

      'how.eyebrow': 'How it works',
      'how.title': 'Getting started is simple',
      'how.step1.title': 'Get in touch',
      'how.step1.desc': 'Call us or send a WhatsApp message and tell us about your property and what you need.',
      'how.step2.title': 'We assess your property',
      'how.step2.desc': 'We visit (or review details remotely) and put together a care plan that fits.',
      'how.step3.title': 'We take care of everything',
      'how.step3.desc': 'Regular visits, updates and support — your home is looked after, wherever you are.',

      'sim.eyebrow': 'Price simulator',
      'sim.title': 'See an estimated price in seconds',
      'sim.lead': 'Adjust your property and the services you need to get an instant estimate — then confirm the exact price by phone or WhatsApp.',
      'sim.propertyType': 'Property type',
      'sim.apartment': 'Apartment',
      'sim.smallVilla': 'Small villa',
      'sim.largeVilla': 'Large villa',
      'sim.hasPool': 'My property has a pool',
      'sim.poolFrequency': 'Pool maintenance frequency',
      'sim.cleaningFrequency': 'Cleaning frequency',
      'sim.checksFrequency': 'Property checks frequency',
      'sim.none': 'Not needed',
      'sim.monthly': 'Monthly',
      'sim.biweekly': 'Every 2 weeks',
      'sim.weekly': 'Weekly',
      'sim.resultLabel': 'Estimated monthly cost',
      'sim.disclaimer': 'Indicative estimate only. Final pricing is confirmed by phone or WhatsApp after a quick property review.',
      'sim.call': 'Call now',
      'sim.whatsapp': 'WhatsApp',

      'contact.eyebrow': 'Contact',
      'contact.title': 'Let’s take care of your property',
      'contact.lead': 'We keep it simple — reach us directly by phone or WhatsApp, no forms and no waiting.',
      'contact.callLabel': 'Call us',
      'contact.whatsappLabel': 'WhatsApp',

      'footer.about': 'Integral property care for non-resident owners on the Costa Blanca.',
      'footer.contactTitle': 'Contact',
      'footer.areaTitle': 'Service area',
      'footer.area': 'Ibi, Castalla, Onil, Tibi, Alcoy, Biar, Beneixama, Jijona, San Vicente',
      'footer.langTitle': 'Language',
      'footer.rights': 'All rights reserved.'
    },
    es: {
      'nav.services': 'Servicios',
      'nav.how': 'Cómo funciona',
      'nav.simulator': 'Simulador de precio',
      'nav.contact': 'Contacto',
      'nav.cta': 'WhatsApp',

      'hero.headline': 'Tu casa en la Costa Blanca, cuidada como si vivieras aquí.',
      'hero.subtext': 'Un servicio integral y de confianza para propietarios que viven en el extranjero — piscina, limpieza, custodia de llaves y revisiones, todo cuidado mientras estás fuera.',
      'hero.ctaPrimary': 'Calcula tu precio estimado',
      'hero.ctaSecondary': 'Cómo funciona',

      'services.eyebrow': 'Qué hacemos',
      'services.title': 'Todo lo que tu propiedad necesita, de una persona de confianza',
      'services.lead': 'No más coordinar distintos contratistas. Costa Care cuida tu casa con un único punto de contacto en el que puedes confiar.',
      'services.pool.title': 'Mantenimiento de piscinas',
      'services.pool.desc': 'Limpieza regular, tratamiento del agua y revisión de equipos para que tu piscina esté siempre lista, aunque no estés.',
      'services.cleaning.title': 'Limpieza y cambios de huéspedes',
      'services.cleaning.desc': 'Limpieza a fondo entre huéspedes o antes de tu llegada, además de gestión de ropa de cama y cambios para alquileres.',
      'services.keys.title': 'Custodia de llaves y revisiones',
      'services.keys.desc': 'Custodia segura de llaves con visitas regulares para revisar tu propiedad, gestionar paquetes y responder si algo lo requiere.',

      'why.eyebrow': 'Por qué Costa Care',
      'why.title': 'Tranquilidad desde el extranjero',
      'why.insured.title': 'Totalmente asegurados',
      'why.insured.desc': 'Cada visita y cada trabajo está cubierto, para que tu propiedad — y nuestro trabajo — estén totalmente protegidos.',
      'why.languages.title': 'Hablamos inglés y alemán',
      'why.languages.desc': 'Comunicación clara en tu idioma, sin confusiones ni problemas de traducción.',
      'why.local.title': 'Locales y de confianza',
      'why.local.desc': 'Con base en la Costa Blanca, conocemos la zona y respondemos rápido cuando importa.',
      'why.recurring.title': 'Cuidado recurrente',
      'why.recurring.desc': 'Las visitas programadas mantienen tu casa siempre lista, no solo arreglada de vez en cuando.',

      'how.eyebrow': 'Cómo funciona',
      'how.title': 'Empezar es muy sencillo',
      'how.step1.title': 'Contacta con nosotros',
      'how.step1.desc': 'Llámanos o escríbenos por WhatsApp y cuéntanos sobre tu propiedad y lo que necesitas.',
      'how.step2.title': 'Evaluamos tu propiedad',
      'how.step2.desc': 'Visitamos la propiedad (o revisamos los detalles a distancia) y preparamos un plan de cuidado a medida.',
      'how.step3.title': 'Nos ocupamos de todo',
      'how.step3.desc': 'Visitas regulares, actualizaciones y soporte — tu casa está cuidada, estés donde estés.',

      'sim.eyebrow': 'Simulador de precio',
      'sim.title': 'Calcula un precio estimado en segundos',
      'sim.lead': 'Ajusta tu propiedad y los servicios que necesitas para obtener una estimación al instante — luego confirma el precio exacto por teléfono o WhatsApp.',
      'sim.propertyType': 'Tipo de propiedad',
      'sim.apartment': 'Apartamento',
      'sim.smallVilla': 'Villa pequeña',
      'sim.largeVilla': 'Villa grande',
      'sim.hasPool': 'Mi propiedad tiene piscina',
      'sim.poolFrequency': 'Frecuencia de mantenimiento de piscina',
      'sim.cleaningFrequency': 'Frecuencia de limpieza',
      'sim.checksFrequency': 'Frecuencia de revisiones de la propiedad',
      'sim.none': 'No necesario',
      'sim.monthly': 'Mensual',
      'sim.biweekly': 'Cada 2 semanas',
      'sim.weekly': 'Semanal',
      'sim.resultLabel': 'Coste mensual estimado',
      'sim.disclaimer': 'Estimación orientativa. El precio final se confirma por teléfono o WhatsApp tras una breve revisión de la propiedad.',
      'sim.call': 'Llamar ahora',
      'sim.whatsapp': 'WhatsApp',

      'contact.eyebrow': 'Contacto',
      'contact.title': 'Cuidemos tu propiedad',
      'contact.lead': 'Lo hacemos simple — contacta directamente por teléfono o WhatsApp, sin formularios ni esperas.',
      'contact.callLabel': 'Llámanos',
      'contact.whatsappLabel': 'WhatsApp',

      'footer.about': 'Cuidado integral de propiedades para propietarios no residentes en la Costa Blanca.',
      'footer.contactTitle': 'Contacto',
      'footer.areaTitle': 'Área de servicio',
      'footer.area': 'Ibi, Castalla, Onil, Tibi, Alcoy, Biar, Beneixama, Jijona, San Vicente',
      'footer.langTitle': 'Idioma',
      'footer.rights': 'Todos los derechos reservados.'
    }
  };

  var STORAGE_KEY = 'costacare-lang';
  var htmlEl = document.documentElement;

  function getStoredLang() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function storeLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* ignore */ }
  }

  function applyLanguage(lang) {
    var dict = translations[lang] || translations.en;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang') === lang;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    htmlEl.setAttribute('lang', lang);
    storeLang(lang);

    if (typeof calculateSimulator === 'function') {
      calculateSimulator();
    }
  }

  function initLanguage() {
    var stored = getStoredLang();
    var lang = (stored === 'en' || stored === 'es') ? stored : 'en';
    applyLanguage(lang);
  }

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });

  // Mobile nav toggle
  var navToggle = document.getElementById('navToggle');
  var primaryNav = document.getElementById('primaryNav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = primaryNav.classList.toggle('is-open');
      navToggle.classList.toggle('is-active', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        primaryNav.classList.remove('is-open');
        navToggle.classList.remove('is-active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Price simulator
  var WHATSAPP_NUMBER = '34642995170';

  var PROPERTY_BASE = { apartment: 35, smallVilla: 55, largeVilla: 80 };
  var POOL_ADDON = { biweekly: 35, weekly: 60 };
  var CLEANING_ADDON = { none: 0, monthly: 30, biweekly: 55, weekly: 95 };
  var CHECKS_ADDON = { monthly: 15, biweekly: 25, weekly: 40 };

  var simPills = document.querySelectorAll('.sim__pill');
  var simPool = document.getElementById('simPool');
  var simPoolFreqWrap = document.getElementById('simPoolFreqWrap');
  var simPoolFreq = document.getElementById('simPoolFreq');
  var simCleaning = document.getElementById('simCleaning');
  var simChecks = document.getElementById('simChecks');
  var simPriceLow = document.getElementById('simPriceLow');
  var simPriceHigh = document.getElementById('simPriceHigh');
  var simWhatsapp = document.getElementById('simWhatsapp');

  var simState = { propertyType: 'apartment' };

  function calculateSimulator() {
    var base = PROPERTY_BASE[simState.propertyType] || 0;
    var poolCost = simPool && simPool.checked ? (POOL_ADDON[simPoolFreq.value] || 0) : 0;
    var cleaningCost = simCleaning ? (CLEANING_ADDON[simCleaning.value] || 0) : 0;
    var checksCost = simChecks ? (CHECKS_ADDON[simChecks.value] || 0) : 0;

    var total = base + poolCost + cleaningCost + checksCost;
    var low = Math.round(total / 5) * 5;
    var high = Math.round((total * 1.15) / 5) * 5;

    if (simPriceLow) simPriceLow.textContent = low;
    if (simPriceHigh) simPriceHigh.textContent = high;

    if (simWhatsapp) {
      var lang = htmlEl.getAttribute('lang') === 'es' ? 'es' : 'en';
      var msg = lang === 'es'
        ? 'Hola, he simulado un precio de ' + low + '-' + high + ' EUR/mes en la web de Costa Care y quiero confirmar el presupuesto.'
        : 'Hi, I got an estimate of ' + low + '-' + high + ' EUR/month on the Costa Care website and I would like to confirm pricing.';
      simWhatsapp.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
    }
  }

  simPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      var group = pill.getAttribute('data-group');
      document.querySelectorAll('.sim__pill[data-group="' + group + '"]').forEach(function (btn) {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-checked', 'false');
      });
      pill.classList.add('is-active');
      pill.setAttribute('aria-checked', 'true');
      simState[group] = pill.getAttribute('data-value');
      calculateSimulator();
    });
  });

  if (simPool) {
    simPool.addEventListener('change', function () {
      simPoolFreqWrap.hidden = !simPool.checked;
      calculateSimulator();
    });
  }

  [simPoolFreq, simCleaning, simChecks].forEach(function (el) {
    if (el) el.addEventListener('change', calculateSimulator);
  });

  if (simPriceLow) calculateSimulator();

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  initLanguage();
})();
