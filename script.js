document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }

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
