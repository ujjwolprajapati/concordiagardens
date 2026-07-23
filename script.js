document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const updateNavbarState = () => {
      navbar.classList.toggle('navbar-scrolled', window.scrollY > 16);
    };

    updateNavbarState();
    window.addEventListener('scroll', updateNavbarState, { passive: true });
  }

  if (window.AOS) {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
      offset: 50,
    });
  }

  const statCards = document.querySelectorAll('[data-stat-card]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, observation) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add('is-visible');
        const counters = entry.target.querySelectorAll('[data-count]');

        counters.forEach((counter) => {
          if (counter.dataset.animated === 'true') return;
          counter.dataset.animated = 'true';

          const target = Number(counter.dataset.count || 0);
          const suffix = counter.dataset.suffix || '';
          const duration = 1400;
          const startTime = performance.now();

          const formatValue = (value) => `${new Intl.NumberFormat().format(value)}${suffix}`;

          const step = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.round(target * eased);
            counter.textContent = formatValue(currentValue);

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              counter.textContent = formatValue(target);
            }
          };

          requestAnimationFrame(step);
        });

        observation.unobserve(entry.target);
      });
    }, {
      threshold: 0.25,
      rootMargin: '0px 0px -10% 0px',
    });

    statCards.forEach((card) => observer.observe(card));
  } else {
    statCards.forEach((card) => card.classList.add('is-visible'));
  }

  const navLinks = document.querySelectorAll('.navbar .nav-link');
  const navmenu = document.getElementById('navmenu');

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 992 && navmenu && navmenu.classList.contains('show')) {
        const collapse = bootstrap.Collapse.getOrCreateInstance(navmenu);
        collapse.hide();
      }
    });
  });

  const form = document.getElementById('newsletter-form');
  const formMessage = document.getElementById('form-message');

  if (form && formMessage) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = form.querySelector('input[type="email"]').value.trim();
      if (!email) {
        formMessage.textContent = 'Please enter your email address.';
        formMessage.className = 'mt-3 text-danger fw-semibold';
        return;
      }

      formMessage.textContent = `Thanks, ${email}! You’re on the list.`;
      formMessage.className = 'mt-3 text-success fw-semibold';
      form.reset();
    });
  }

  const backToTopButtons = document.querySelectorAll('.back-to-top');
  backToTopButtons.forEach((button) => {
    button.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
});
