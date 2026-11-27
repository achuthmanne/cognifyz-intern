document.addEventListener('DOMContentLoaded', () => {
  // Navigation active links (pure UI state, no scrolling connection)
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      navLinks.forEach(item => item.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Form submission handler
  const internForm = document.getElementById('internForm');
  const formMessage = document.getElementById('formMessage');
  const emailInput = document.getElementById('emailInput');

  if (internForm) {
    internForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();

      if (email) {
        formMessage.textContent = 'Application submitted successfully! Cognifyz will contact you.';
        formMessage.className = 'form-message success';
        emailInput.value = '';

        setTimeout(() => {
          formMessage.style.display = 'none';
        }, 4000);
      }
    });
  }
});
