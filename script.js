/* ==========================================================================
   script.js — Olamide's Portfolio
   All the interactivity lives here
   ========================================================================== */

/* ---------- 1. MOBILE MENU ---------- */
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

// Toggle menu open/closed when ☰ is tapped
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  hamburger.classList.toggle('active');  // turns ☰ into an X
});

// Close the menu when a link is tapped
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

/* ---------- 2. ANIMATED SKILL BARS ---------- */
const skillsSection = document.getElementById('skills');
const bars = document.querySelectorAll('.bar-fill');
let barsDone = false;

function fillBars() {
  const top = skillsSection.getBoundingClientRect().top;
  if (top < window.innerHeight - 100 && !barsDone) {
    bars.forEach(bar => {
      bar.style.width = bar.dataset.width;  // reads e.g. "80%" from HTML
    });
    barsDone = true;
  }
}
window.addEventListener('scroll', fillBars);
window.addEventListener('load', fillBars);  // also run on page load

/* ---------- 3. SCROLL-REVEAL ANIMATION ---------- */
// Give every card the "reveal" class so it fades up on scroll
const revealItems = document.querySelectorAll(
  '.project-card, .skill-card, .about-box, .contact-form'
);
revealItems.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);   // animate only once
    }
  });
}, { threshold: 0.12 });  // fires when 12% of the card is visible

revealItems.forEach(el => observer.observe(el));

/* ---------- 4. CONTACT FORM ---------- */
const contactForm = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  formMsg.textContent = 'Sending...';

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: {
        'Accept': 'application/json'
      }
    });

    if (response.ok) {
      formMsg.textContent = 'Thanks for your message! I will get back to you soon. ✉️';
      contactForm.reset();
    } else {
      const data = await response.json();
      formMsg.textContent = data.errors
        ? data.errors.map(error => error.message).join(', ')
        : 'Something went wrong. Please try again.';
    }

  } catch (error) {
    formMsg.textContent = 'Network error. Please try again.';
  }
});