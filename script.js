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
});
