// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form (demo only: does not send anything yet)
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  // TODO: send the data somewhere real, e.g. a form service such as
  // Formspree or Netlify Forms, or your own backend.
  status.textContent = 'Thanks! We will be in touch soon.';
  status.hidden = false;
  form.reset();
});
