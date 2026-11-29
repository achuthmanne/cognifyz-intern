// Cognifyz Technologies - Level 2 Task 2: Responsive Design & Navigation Logic
document.addEventListener('DOMContentLoaded', () => {
  // 1. Interactive Top Announcement Banner Switcher
  const prevBtn = document.getElementById('bannerPrevBtn');
  const nextBtn = document.getElementById('bannerNextBtn');
  const slide1 = document.getElementById('slide1');
  const slide2 = document.getElementById('slide2');

  function goToSlide2() {
    slide1.classList.remove('active');
    slide2.classList.add('active');
    nextBtn.classList.add('hidden');
    prevBtn.classList.remove('hidden');
  }

  function goToSlide1() {
    slide2.classList.remove('active');
    slide1.classList.add('active');
    prevBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');
  }

  if (nextBtn) nextBtn.addEventListener('click', goToSlide2);
  if (prevBtn) prevBtn.addEventListener('click', goToSlide1);

  // 2. Mobile Hamburger Menu Toggle
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (hamburgerBtn && mobileNavDrawer) {
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = hamburgerBtn.classList.toggle('open');
      mobileNavDrawer.classList.toggle('open', isOpen);
      hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close mobile drawer when a link is clicked
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('open');
        mobileNavDrawer.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburgerBtn.contains(e.target) && !mobileNavDrawer.contains(e.target)) {
        hamburgerBtn.classList.remove('open');
        mobileNavDrawer.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }
});
