// Cognifyz Technologies - Level 2 Task 2: Responsive Design & Navigation Logic
document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Mobile Hamburger Menu Toggle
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

  // 2. Full Device Width Sticky Slide-Down Navbar on Scroll
  const siteHeader = document.querySelector('.site-header');
  const bannerBar = document.querySelector('.top-banner-bar');
  let isSticky = false;

  function handleStickyNavbar() {
    const scrollY = window.scrollY;
    // Activate once scrolled past top banner area
    const triggerThreshold = bannerBar ? bannerBar.offsetHeight + 15 : 60;

    if (scrollY > triggerThreshold && !isSticky) {
      isSticky = true;
      siteHeader.classList.add('is-sticky');
      document.body.classList.add('nav-is-sticky');
    } else if (scrollY <= triggerThreshold && isSticky) {
      isSticky = false;
      siteHeader.classList.remove('is-sticky');
      document.body.classList.remove('nav-is-sticky');
    }
  }

  // 3. ScrollSpy: Synchronize Active Nav Link with Current Section
  const sections = [
    document.getElementById('home'),
    document.getElementById('about'),
    document.getElementById('services'),
    document.getElementById('careers'),
    document.getElementById('contact')
  ].filter(Boolean);

  const desktopNavLinks = document.querySelectorAll('.nav-item-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function updateActiveNavLink(currentId) {
    desktopNavLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${currentId}` || (currentId === 'home' && (href === '#' || href === '#home'))) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    mobileNavLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${currentId}` || (currentId === 'home' && (href === '#' || href === '#home'))) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  function handleScrollSpy() {
    const scrollPosition = window.scrollY;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    // Check if reached bottom of the page -> activate contact
    if (scrollPosition + windowHeight >= documentHeight - 50) {
      updateActiveNavLink('contact');
      return;
    }

    // Offset for header height so it switches naturally
    const offset = 140;
    let currentId = 'home';

    sections.forEach(section => {
      const top = section.offsetTop - offset;
      const height = section.offsetHeight;

      if (scrollPosition >= top && scrollPosition < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    updateActiveNavLink(currentId);
  }

  // Immediate click response for smooth user experience
  [...desktopNavLinks, ...mobileNavLinks].forEach(link => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetId = href.replace('#', '') || 'home';
        updateActiveNavLink(targetId);
      }
    });
  });

  // Combined onScroll listener
  function onScroll() {
    handleStickyNavbar();
    handleScrollSpy();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  
  // Run on page load
  onScroll();
});
