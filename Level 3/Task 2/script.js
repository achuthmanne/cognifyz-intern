// Interactive Search & Apply Now Modals with Real-Time Interactivity
document.addEventListener('DOMContentLoaded', () => {
  /* ===================================================
     1. Search Modal Functionality
     ================================================== */
  const searchOpenBtn = document.getElementById('searchOpenBtn');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchCloseBtn = document.getElementById('searchCloseBtn');
  const searchInput = document.getElementById('searchInput');
  const searchCards = document.querySelectorAll('.search-result-card');
  const searchResultsCounter = document.getElementById('searchResultsCounter');
  const searchNoResults = document.getElementById('searchNoResults');

  // Responsive Placeholder for Search Input
  function updateSearchPlaceholder() {
    if (!searchInput) return;
    if (window.innerWidth <= 420) {
      searchInput.placeholder = "Search topics, skills...";
    } else if (window.innerWidth <= 640) {
      searchInput.placeholder = "Search topics, skills, benefits...";
    } else {
      searchInput.placeholder = "Search topics, skills, benefits...";
    }
  }

  window.addEventListener('resize', updateSearchPlaceholder);
  updateSearchPlaceholder();

  // Open Search Modal
  function openSearch() {
    if (!searchOverlay) return;
    updateSearchPlaceholder();
    searchOverlay.classList.add('active');
    searchOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      if (searchInput) searchInput.focus();
    }, 100);
  }

  // Close Search Modal
  function closeSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.remove('active');
    searchOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (searchInput) {
      searchInput.value = '';
      filterCards('');
    }
  }

  if (searchOpenBtn) {
    searchOpenBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openSearch();
    });
  }

  if (searchCloseBtn) {
    searchCloseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeSearch();
    });
  }

  if (searchOverlay) {
    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) {
        closeSearch();
      }
    });
  }

  // Live Real-Time Search Filtering
  function filterCards(query) {
    const cleanQuery = query.toLowerCase().trim();
    let matchCount = 0;

    searchCards.forEach((card) => {
      const keywords = (card.getAttribute('data-keywords') || '').toLowerCase();
      const title = (card.querySelector('.search-card-title')?.textContent || '').toLowerCase();
      const badge = (card.querySelector('.search-item-badge')?.textContent || '').toLowerCase();

      const isMatch = !cleanQuery || 
                      keywords.includes(cleanQuery) || 
                      title.includes(cleanQuery) || 
                      badge.includes(cleanQuery);

      if (isMatch) {
        card.style.display = 'flex';
        matchCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (searchResultsCounter) {
      searchResultsCounter.textContent = `${matchCount} topic${matchCount === 1 ? '' : 's'} available`;
    }

    if (searchNoResults) {
      searchNoResults.style.display = matchCount === 0 ? 'block' : 'none';
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      filterCards(e.target.value);
    });
  }

  // Smooth scroll and close modal when clicking on any card
  searchCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      const targetHref = card.getAttribute('href');
      if (targetHref && targetHref.startsWith('#')) {
        e.preventDefault();
        closeSearch();
        const targetElement = document.querySelector(targetHref);
        if (targetElement) {
          setTimeout(() => {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 150);
        }
      }
    });
  });

  /* ===================================================
     2. Apply Now Modal & Live Application Submission
     ================================================== */
  const navApplyBtn = document.getElementById('navApplyBtn');
  const ctaApplyBtn = document.getElementById('ctaApplyBtn');
  const applyOverlay = document.getElementById('applyOverlay');
  const applyCloseBtn = document.getElementById('applyCloseBtn');
  const internshipApplyForm = document.getElementById('internshipApplyForm');
  const applySuccessCard = document.getElementById('applySuccessCard');
  const successDoneBtn = document.getElementById('successDoneBtn');
  const successApplicantName = document.getElementById('successApplicantName');
  const successApplicantEmail = document.getElementById('successApplicantEmail');

  const applicantName = document.getElementById('applicantName');
  const applicantEmail = document.getElementById('applicantEmail');
  const applicantPhone = document.getElementById('applicantPhone');
  const applicantCollege = document.getElementById('applicantCollege');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const phoneError = document.getElementById('phoneError');
  const collegeError = document.getElementById('collegeError');

  // Open Apply Modal
  function openApplyModal() {
    if (!applyOverlay) return;
    applyOverlay.classList.add('active');
    applyOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Reset Form view
    if (internshipApplyForm) internshipApplyForm.style.display = 'flex';
    if (applySuccessCard) applySuccessCard.style.display = 'none';

    setTimeout(() => {
      if (applicantName) applicantName.focus();
    }, 100);
  }

  // Close Apply Modal
  function closeApplyModal() {
    if (!applyOverlay) return;
    applyOverlay.classList.remove('active');
    applyOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    clearFormErrors();
  }

  function clearFormErrors() {
    [applicantName, applicantEmail, applicantPhone, applicantCollege].forEach((input) => {
      if (input) input.classList.remove('input-error');
    });
    [nameError, emailError, phoneError, collegeError].forEach((err) => {
      if (err) err.classList.remove('show');
    });
  }

  if (navApplyBtn) {
    navApplyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openApplyModal();
    });
  }

  if (ctaApplyBtn) {
    ctaApplyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openApplyModal();
    });
  }

  if (applyCloseBtn) {
    applyCloseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeApplyModal();
    });
  }

  if (successDoneBtn) {
    successDoneBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeApplyModal();
      if (internshipApplyForm) internshipApplyForm.reset();
    });
  }

  if (applyOverlay) {
    applyOverlay.addEventListener('click', (e) => {
      if (e.target === applyOverlay) {
        closeApplyModal();
      }
    });
  }

  // Form Validation & Submission
  if (internshipApplyForm) {
    internshipApplyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearFormErrors();

      let isValid = true;
      const nameVal = (applicantName?.value || '').trim();
      const emailVal = (applicantEmail?.value || '').trim();
      const phoneVal = (applicantPhone?.value || '').trim();
      const collegeVal = (applicantCollege?.value || '').trim();

      // Validate Name
      if (!nameVal) {
        isValid = false;
        applicantName.classList.add('input-error');
        if (nameError) nameError.classList.add('show');
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal || !emailRegex.test(emailVal)) {
        isValid = false;
        applicantEmail.classList.add('input-error');
        if (emailError) emailError.classList.add('show');
      }

      // Validate Phone
      if (!phoneVal || phoneVal.length < 8) {
        isValid = false;
        applicantPhone.classList.add('input-error');
        if (phoneError) phoneError.classList.add('show');
      }

      // Validate College
      if (!collegeVal) {
        isValid = false;
        applicantCollege.classList.add('input-error');
        if (collegeError) collegeError.classList.add('show');
      }

      // If all valid -> Transition to Success State!
      if (isValid) {
        if (successApplicantName) successApplicantName.textContent = nameVal;
        if (successApplicantEmail) successApplicantEmail.textContent = emailVal;

        internshipApplyForm.style.display = 'none';
        if (applySuccessCard) {
          applySuccessCard.style.display = 'flex';
        }
      }
    });
  }

  // Global ESC Key Handler (closes whichever modal is active)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (applyOverlay && applyOverlay.classList.contains('active')) {
        closeApplyModal();
      } else if (searchOverlay && searchOverlay.classList.contains('active')) {
        closeSearch();
      }
    }
  });
});
