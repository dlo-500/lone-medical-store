/* MED MAX MEDICATE — interactions */

const doctorSchedule = [
  { name: "Dr. Aamir Lone", specialty: "General Physician", days: "Mon & Thu", time: "10:00 AM – 1:00 PM", whatsapp: "919876543210" },
  { name: "Dr. Fatima Sheikh", specialty: "Pediatrician", days: "Tue & Fri", time: "11:00 AM – 2:00 PM", whatsapp: "919876543210" },
  { name: "Dr. Reyaz Ahmad", specialty: "Orthopedic", days: "Wednesday", time: "2:00 PM – 5:00 PM", whatsapp: "919876543210" },
  { name: "Dr. Nusrat Bano", specialty: "Gynecologist", days: "Saturday", time: "10:00 AM – 1:00 PM", whatsapp: "919876543210" }
];

function renderDoctors() {
  const grid = document.getElementById('doctorsGrid');
  if (!grid) return;
  grid.innerHTML = doctorSchedule.map(d => {
    const msg = encodeURIComponent(`Hello, I would like to book an appointment with ${d.name} (${d.specialty}).\nPreferred: ${d.days}, ${d.time}`);
    return `
      <div class="doctor-card reveal">
        <div class="doctor-avatar">${d.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
        <h3>${d.name}</h3>
        <div class="doctor-spec">${d.specialty}</div>
        <div class="doctor-meta">
          <div class="doctor-days">${d.days}</div>
          <div class="doctor-time">${d.time}</div>
        </div>
        <a href="https://wa.me/${d.whatsapp}?text=${msg}" target="_blank" class="book-btn">
          <span class="pulse"></span>
          Book on WhatsApp
        </a>
      </div>`;
  }).join('');
}

function initNav() {
  const nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 40));
  }
  const btn = document.getElementById('menuBtn');
  const links = document.getElementById('navLinks');
  if (btn && links) {
    btn.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }
}

function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  renderDoctors();
  initNav();
  initReveal();
});
