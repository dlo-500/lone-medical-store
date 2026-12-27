/* ============================================
   LONE MEDICAL STORE — Interactive Scripts
   ============================================ */

/* -------------------------------------------------
   ★ EASY TO EDIT: Doctor Schedule
   Just change the values below and push to GitHub.
   The website will update automatically.
   ------------------------------------------------- */
const doctorSchedule = [
  {
    name: "Dr. Aamir Lone",
    specialty: "General Physician",
    days: "Monday & Thursday",
    time: "10:00 AM – 1:00 PM",
    note: "Walk-ins welcome"
  },
  {
    name: "Dr. Fatima Sheikh",
    specialty: "Pediatrician",
    days: "Tuesday & Friday",
    time: "11:00 AM – 2:00 PM",
    note: "Child health specialist"
  },
  {
    name: "Dr. Reyaz Ahmad",
    specialty: "Orthopedic",
    days: "Wednesday",
    time: "2:00 PM – 5:00 PM",
    note: "Bone & joint consultations"
  },
  {
    name: "Dr. Nusrat Bano",
    specialty: "Gynecologist",
    days: "Saturday",
    time: "10:00 AM – 1:00 PM",
    note: "Women's health"
  }
];
/* -------------------------------------------------
   END OF EDITABLE SCHEDULE
   ------------------------------------------------- */


// Render doctor cards
function renderDoctors() {
  const grid = document.getElementById('doctorsGrid');
  if (!grid) return;

  grid.innerHTML = doctorSchedule.map(doc => `
    <div class="doctor-card reveal">
      <div class="doctor-avatar">${doc.name.split(' ').map(n => n[0]).slice(0,2).join('')}</div>
      <h3>${doc.name}</h3>
      <div class="doctor-specialty">${doc.specialty}</div>
      <div class="doctor-schedule">
        <div class="doctor-days">${doc.days}</div>
        <div class="doctor-time">${doc.time}</div>
      </div>
      <div class="doctor-note">${doc.note}</div>
    </div>
  `).join('');
}


// Navbar scroll effect
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}


// Mobile menu
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    links.classList.toggle('active');
  });

  // Close on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('active'));
  });
}


// Schedule update modal
function initModal() {
  const btn = document.getElementById('updateScheduleBtn');
  const modal = document.getElementById('scheduleModal');
  const close = document.getElementById('modalClose');

  if (!btn || !modal) return;

  btn.addEventListener('click', () => modal.classList.add('active'));
  close.addEventListener('click', () => modal.classList.remove('active'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });
}


// Scroll reveal
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .product-card, .offer-card, .testimonial-card, .blog-card, .doctor-card').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}


// Smooth active nav link
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href') === `#${current}`) {
        link.style.color = 'var(--gold-light)';
      }
    });
  });
}


// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
  renderDoctors();
  initNavbar();
  initMobileMenu();
  initModal();
  initReveal();
  initActiveNav();
});
