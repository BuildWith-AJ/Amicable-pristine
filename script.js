// ===== Sticky Navbar on Scroll =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== Mobile Menu Toggle =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  const isActive = navMenu.classList.toggle('active');
  navToggle.classList.toggle('active', isActive);
  navToggle.setAttribute('aria-expanded', isActive);
});

document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== Scroll Reveal Animations =====
const animatedEls = document.querySelectorAll('[data-animate]');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

animatedEls.forEach(el => observer.observe(el));

// ===== Portfolio Video Play Button =====
const portfolioVideo = document.getElementById('portfolioVideo');
const videoPlayBtn = document.getElementById('videoPlayBtn');

videoPlayBtn.addEventListener('click', () => {
  portfolioVideo.play();
});
portfolioVideo.addEventListener('play', () => videoPlayBtn.classList.add('hidden'));
portfolioVideo.addEventListener('pause', () => videoPlayBtn.classList.remove('hidden'));
portfolioVideo.addEventListener('ended', () => videoPlayBtn.classList.remove('hidden'));

// ===== Portfolio Lightbox =====
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.portfolio-item[data-full]').forEach(item => {
  item.addEventListener('click', () => {
    const fullSrc = item.getAttribute('data-full');
    const altText = item.querySelector('img').alt;
    lightboxImage.src = fullSrc;
    lightboxImage.alt = altText;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
});

// ===== Testimonials Slider =====
const track = document.getElementById('testimonialsTrack');
const cards = track.children;
const dotsContainer = document.getElementById('testimonialDots');
const prevBtn = document.getElementById('testimonialPrev');
const nextBtn = document.getElementById('testimonialNext');

let currentSlide = 0;
const totalSlides = cards.length;

// Build dots
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement('span');
  dot.classList.add('dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
}
const dots = dotsContainer.children;

function goToSlide(index) {
  currentSlide = (index + totalSlides) % totalSlides;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  Array.from(dots).forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}

prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

// Autoplay
let autoplay = setInterval(() => goToSlide(currentSlide + 1), 6000);

const slider = document.querySelector('.testimonials-slider');
slider.addEventListener('mouseenter', () => clearInterval(autoplay));
slider.addEventListener('mouseleave', () => {
  autoplay = setInterval(() => goToSlide(currentSlide + 1), 6000);
});

// Swipe support
let touchStartX = 0;
track.addEventListener('touchstart', (e) => touchStartX = e.touches[0].clientX);
track.addEventListener('touchend', (e) => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
});

// ===== Contact Form Validation & Submit =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

function validateField(field) {
  const group = field.closest('.form-group');
  let valid = field.checkValidity();

  if (field.type === 'email' && field.value.trim() !== '') {
    valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
  }
  if (field.type === 'tel' && field.value.trim() !== '') {
    valid = /^[0-9+\s-]{7,15}$/.test(field.value.trim());
  }

  group.classList.toggle('invalid', !valid);
  return valid;
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const requiredFields = contactForm.querySelectorAll('[required]');
  let allValid = true;

  requiredFields.forEach(field => {
    if (!validateField(field)) allValid = false;
  });

  if (!allValid) return;

  // Simulated submit (no backend on this demo)
  formSuccess.classList.add('active');
  contactForm.reset();

  setTimeout(() => formSuccess.classList.remove('active'), 6000);
});

contactForm.querySelectorAll('input, select').forEach(field => {
  field.addEventListener('blur', () => {
    if (field.hasAttribute('required')) validateField(field);
  });
});

// ===== Footer Current Year =====
document.getElementById('currentYear').textContent = new Date().getFullYear();