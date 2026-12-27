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
    note: "Walk-ins welcome",
    whatsapp: "919876543210"   // change only the number
  },
  {
    name: "Dr. Fatima Sheikh",
    specialty: "Pediatrician",
    days: "Tuesday & Friday",
    time: "11:00 AM – 2:00 PM",
    note: "Child health specialist",
    whatsapp: "919876543210"
  },
  {
    name: "Dr. Reyaz Ahmad",
    specialty: "Orthopedic",
    days: "Wednesday",
    time: "2:00 PM – 5:00 PM",
    note: "Bone & joint consultations",
    whatsapp: "919876543210"
  },
  {
    name: "Dr. Nusrat Bano",
    specialty: "Gynecologist",
    days: "Saturday",
    time: "10:00 AM – 1:00 PM",
    note: "Women's health",
    whatsapp: "919876543210"
  }
];
/* -------------------------------------------------
   END OF EDITABLE SCHEDULE
   ------------------------------------------------- */


// Render doctor cards with WhatsApp Book Appointment button
function renderDoctors() {
  const grid = document.getElementById('doctorsGrid');
  if (!grid) return;

  grid.innerHTML = doctorSchedule.map(doc => {
    const message = encodeURIComponent(
      `Hello, I would like to book an appointment with ${doc.name} (${doc.specialty}).\nPreferred day: ${doc.days}\nTime: ${doc.time}`
    );
    const waLink = `https://wa.me/${doc.whatsapp}?text=${message}`;

    return `
    <div class="doctor-card reveal">
      <div class="doctor-avatar">${doc.name.split(' ').map(n => n[0]).slice(0,2).join('')}</div>
      <h3>${doc.name}</h3>
      <div class="doctor-specialty">${doc.specialty}</div>
      <div class="doctor-schedule">
        <div class="doctor-days">${doc.days}</div>
        <div class="doctor-time">${doc.time}</div>
      </div>
      <div class="doctor-note">${doc.note}</div>
      <a href="${waLink}" target="_blank" class="book-btn">
        <span class="book-btn-pulse"></span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        Book Appointment
      </a>
    </div>
  `}).join('');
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
