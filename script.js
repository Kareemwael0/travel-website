// Scroll to top button functionality
const scrollBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollBtn.style.display = 'block';
  } else {
    scrollBtn.style.display = 'none';
  }
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({top: 0, behavior: 'smooth'});
});

// You can add more JavaScript functionality here as needed
// For example:
// - Form validation
// - Interactive elements
// - Dynamic content loading
// - Animation triggers