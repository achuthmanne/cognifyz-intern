document.addEventListener('DOMContentLoaded', () => {
  // =========================================================
  // 1. SWITCHING PILLS (Gallery vs Slideshow)
  // =========================================================
  const pillGallery = document.getElementById('pillGallery');
  const pillSlideshow = document.getElementById('pillSlideshow');
  const galleryView = document.getElementById('galleryView');
  const slideshowView = document.getElementById('slideshowView');

  if (pillGallery && pillSlideshow && galleryView && slideshowView) {
    pillGallery.addEventListener('click', () => {
      pillGallery.classList.add('active');
      pillSlideshow.classList.remove('active');
      galleryView.style.display = 'block';
      slideshowView.style.display = 'none';
      stopAutoSlide();
    });

    pillSlideshow.addEventListener('click', () => {
      pillSlideshow.classList.add('active');
      pillGallery.classList.remove('active');
      galleryView.style.display = 'none';
      slideshowView.style.display = 'flex';
      startAutoSlide();
    });
  }

  // =========================================================
  // 2. IMAGE GALLERY ENLARGE (Lightbox Modal)
  // =========================================================
  const thumbnailCards = document.querySelectorAll('.thumbnail-card');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');

  function openLightbox(fullSrc, captionText) {
    if (lightboxModal && lightboxImg) {
      lightboxImg.src = fullSrc;
      if (lightboxCaption) {
        lightboxCaption.textContent = captionText || '';
      }
      lightboxModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLightbox() {
    if (lightboxModal) {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(() => {
        if (lightboxImg) lightboxImg.src = '';
      }, 300);
    }
  }

  thumbnailCards.forEach(card => {
    card.addEventListener('click', () => {
      const fullSrc = card.getAttribute('data-full');
      const caption = card.getAttribute('data-caption');
      openLightbox(fullSrc, caption);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal && lightboxModal.classList.contains('active')) {
      closeLightbox();
    }
  });

  // =========================================================
  // 3. IMAGE SLIDESHOW (Auto-transitioning + Controls)
  // =========================================================
  const slidesTrack = document.getElementById('slidesTrack');
  const slidePrevBtn = document.getElementById('slidePrevBtn');
  const slideNextBtn = document.getElementById('slideNextBtn');
  const slideDots = document.querySelectorAll('.slide-dot');
  const slideshowContainer = document.getElementById('slideshowContainer');

  let currentSlideIndex = 0;
  const totalSlidesCount = 4;
  let autoSlideTimer = null;

  function updateSlideshow(index) {
    currentSlideIndex = (index + totalSlidesCount) % totalSlidesCount;
    if (slidesTrack) {
      slidesTrack.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
    }
    slideDots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentSlideIndex);
    });
  }

  function nextSlide() {
    updateSlideshow(currentSlideIndex + 1);
  }

  function prevSlide() {
    updateSlideshow(currentSlideIndex - 1);
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideTimer = setInterval(nextSlide, 3500); // Transitions every 3.5 seconds
  }

  function stopAutoSlide() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  if (slideNextBtn) {
    slideNextBtn.addEventListener('click', () => {
      nextSlide();
      startAutoSlide();
    });
  }

  if (slidePrevBtn) {
    slidePrevBtn.addEventListener('click', () => {
      prevSlide();
      startAutoSlide();
    });
  }

  slideDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      updateSlideshow(idx);
      startAutoSlide();
    });
  });

  // Pause on hover, resume on mouse leave
  if (slideshowContainer) {
    slideshowContainer.addEventListener('mouseenter', stopAutoSlide);
    slideshowContainer.addEventListener('mouseleave', () => {
      if (slideshowView && slideshowView.style.display !== 'none') {
        startAutoSlide();
      }
    });
  }
});
