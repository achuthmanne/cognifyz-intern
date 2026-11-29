// Cognifyz Technologies - Level 2 Task 1: Pill Switcher
document.addEventListener('DOMContentLoaded', () => {
  const pills = document.querySelectorAll('.pill-btn');
  const sections = document.querySelectorAll('.section-pane');

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      // Remove active class from all pills
      pills.forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });

      // Add active class to clicked pill
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');

      // Hide all sections
      const targetId = pill.getAttribute('data-target');
      sections.forEach((sec) => {
        sec.classList.remove('active');
      });

      // Show target section
      const activeSection = document.getElementById(targetId);
      if (activeSection) {
        activeSection.classList.add('active');
      }
    });
  });
});
