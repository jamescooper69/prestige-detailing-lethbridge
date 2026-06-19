document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     1. NAVBAR SCROLL BEHAVIOUR
     ============================================================ */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  /* ============================================================
     2. MOBILE MENU TOGGLE
     ============================================================ */
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.classList.toggle('open');
      mobileNav.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu on any link click inside mobile nav
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ============================================================
     3. MOBILE SERVICES SUB-MENU ACCORDION
     ============================================================ */
  const mobileParent = document.querySelector('.mobile-parent');
  const mobileSub = document.querySelector('.mobile-sub');

  if (mobileParent && mobileSub) {
    mobileParent.addEventListener('click', () => {
      const isOpen = mobileParent.classList.toggle('open-sub');
      mobileSub.classList.toggle('open-sub', isOpen);
    });
  }

  /* ============================================================
     4. ACTIVE NAV LINK
     ============================================================ */
  const currentPath = window.location.pathname;

  const allNavLinks = document.querySelectorAll('.nav-links a, #mobileNav a');
  allNavLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    // Exact match or starts-with for sub-paths (but not root catching everything)
    if (href === currentPath || (href !== '/' && currentPath.startsWith(href))) {
      link.classList.add('active');
    }
  });

  /* ============================================================
     5. DYNAMIC ADD-ONS (Contact / Booking Form)
     ============================================================ */
  const addonMap = {
    'mobile-basic':   [
      { label: 'Deep Seat Shampoo', price: '+$40' },
      { label: 'Pet Hair Removal', price: '+$25' },
      { label: 'Odour Elimination', price: '+$30' }
    ],
    'premium-detail': [
      { label: 'Ceramic Glass Coat', price: '+$50' },
      { label: 'Scratch Removal', price: '+$80' },
      { label: 'Engine Bay Clean', price: '+$60' }
    ],
    'exterior-wash':  [
      { label: 'Clay Bar', price: '+$45' },
      { label: 'Iron Decontamination', price: '+$25' },
      { label: 'Tyre Shine', price: '+$15' }
    ],
    'specialised':    null
  };

  const serviceTypeEl = document.getElementById('serviceType');
  const addonsEl = document.getElementById('addons');

  if (serviceTypeEl && addonsEl) {
    serviceTypeEl.addEventListener('change', () => {
      const val = serviceTypeEl.value;
      addonsEl.innerHTML = '';

      if (!val) {
        addonsEl.disabled = true;
        addonsEl.innerHTML = '<option value="">Select a service first</option>';
        return;
      }

      if (val === 'specialised') {
        addonsEl.disabled = true;
        addonsEl.innerHTML = '<option value="">Contact us for a custom quote</option>';
        return;
      }

      const options = addonMap[val];
      if (options) {
        addonsEl.disabled = false;
        addonsEl.innerHTML = '<option value="">Select an add-on (optional)</option>';
        options.forEach(opt => {
          const o = document.createElement('option');
          o.value = opt.label.toLowerCase().replace(/\s+/g, '-');
          o.textContent = `${opt.label} (${opt.price})`;
          addonsEl.appendChild(o);
        });
      }
    });
  }

  /* ============================================================
     6. PREFERRED DATE MINIMUM
     ============================================================ */
  const preferredDate = document.getElementById('preferredDate');
  if (preferredDate) {
    preferredDate.min = new Date().toISOString().split('T')[0];
  }

  /* ============================================================
     7. FORM VALIDATION + SUCCESS STATE
     ============================================================ */
  const submitBtn = document.getElementById('submitBtn');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const required = [
        'firstName', 'lastName', 'email', 'phone', 'city', 'address',
        'vehicleMake', 'vehicleModel', 'serviceType',
        'preferredDate', 'preferredTime', 'serviceMethod'
      ];
      let valid = true;

      required.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        if (!el.value.trim()) {
          el.style.borderColor = '#e05252';
          valid = false;
        } else {
          el.style.borderColor = '';
        }
      });

      if (valid) {
        const formWrapper = document.getElementById('formWrapper');
        const formSuccess = document.getElementById('formSuccess');
        if (formWrapper) formWrapper.style.display = 'none';
        if (formSuccess) formSuccess.style.display = 'block';
        const bookingCard = document.querySelector('.booking-card');
        if (bookingCard) {
          window.scrollTo({
            top: bookingCard.offsetTop - 100,
            behavior: 'smooth'
          });
        }
      }
    });
  }

  /* ============================================================
     8. COUNTER ANIMATION FOR STATS
     ============================================================ */
  const counters = document.querySelectorAll('[data-count]');

  if (counters.length > 0) {
    const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

    const animateCounter = (el) => {
      const target = parseFloat(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1600;
      const start = performance.now();

      const update = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutCubic(progress);
        const current = Math.round(eased * target);
        el.textContent = current + suffix;
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target + suffix;
      };

      requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach(el => observer.observe(el));
  }

  /* ============================================================
     9. AOS INITIALIZATION
     ============================================================ */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 650,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
      disable: 'mobile'
    });
  }

});