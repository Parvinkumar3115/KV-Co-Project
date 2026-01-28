document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const navbar = document.querySelector('.navbar');

  if (hamburger && navbar) {
    hamburger.addEventListener('click', () => {
      navbar.classList.toggle('active');
      hamburger.classList.toggle('active'); // Optional: for animating hamburger icon
    });

    // Close navbar when a link is clicked (for single-page navigation)
    navbar.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navbar.classList.remove('active');
        hamburger.classList.remove('active');
      });
    });
  }
});
