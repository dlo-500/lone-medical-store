/* Demo content only. Replace all details with verified business information. */
const SITE={phoneDisplay:"Update phone number",phoneDigits:"",whatsappDigits:""};
const doctors=[
{name:"Dr. Aamir Lone",speciality:"General Physician",qualification:"MBBS, MD (Medicine)",days:"Monday & Thursday",time:"10:00 AM – 1:00 PM",initials:"AL"},
{name:"Dr. Fatima Sheikh",speciality:"Paediatrician",qualification:"MBBS, DCH",days:"Tuesday & Friday",time:"11:00 AM – 2:00 PM",initials:"FS"},
{name:"Dr. Reyaz Ahmad",speciality:"Orthopaedics",qualification:"MBBS, MS (Orthopaedics)",days:"Wednesday",time:"2:00 PM – 5:00 PM",initials:"RA"},
{name:"Dr. Nusrat Bano",speciality:"Gynaecologist",qualification:"MBBS, MS (Obstetrics & Gynaecology)",days:"Saturday",time:"10:00 AM – 1:00 PM",initials:"NB"}];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function wa(message="Hello MED MAX Medicate, I would like to make an enquiry."){return SITE.whatsappDigits?`https://wa.me/${SITE.whatsappDigits}?text=${encodeURIComponent(message)}`:"contact.html"}
function card(d){return `<article class="doctor"><div class="avatar">${d.initials}</div><div class="docinfo"><h3>${d.name}</h3><b>${d.speciality}</b><p>${d.qualification}</p></div><div class="schedule"><span>VISITING DAYS<b>${d.days}</b></span><span>SAMPLE TIMING<b>${d.time}</b></span></div><a class="enquire" href="${wa(`Please confirm the visiting schedule for ${d.name}.`)}">Enquire about schedule ↗</a></article>`}

function initQuoteCarousel(){
  const carousel = document.querySelector("#healthQuoteCarousel");
  if(!carousel) return;
  const slides = [...carousel.querySelectorAll(".quote-slide")];
  const dots = [...carousel.querySelectorAll(".quote-dot")];
  const counter = carousel.querySelector(".quote-counter");
  if(slides.length < 2) return;
  let current = 0, timer = null;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const show = (next) => {
    current = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle("active", active);
      if(active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    if(counter) counter.textContent = `${String(current+1).padStart(2,"0")} / ${String(slides.length).padStart(2,"0")}`;
  };
  const stop = () => { if(timer) window.clearInterval(timer); timer = null; };
  const start = () => { stop(); if(!reduced) timer = window.setInterval(() => show(current+1), 5500); };
  dots.forEach((dot, i) => dot.addEventListener("click", () => { show(i); start(); }));
  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);
  carousel.addEventListener("focusin", stop);
  carousel.addEventListener("focusout", start);
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  show(0); start();
}

document.addEventListener("DOMContentLoaded",()=>{initQuoteCarousel();
  initHeroTypewriter(); $$("[data-phone]").forEach(e=>e.textContent=SITE.phoneDisplay);$$("[data-phone-link]").forEach(e=>e.href=SITE.phoneDigits?`tel:+${SITE.phoneDigits}`:"contact.html");$$("[data-wa]").forEach(e=>{e.href=wa();if(SITE.whatsappDigits){e.target="_blank";e.rel="noopener"}});$$("[data-year]").forEach(e=>e.textContent=new Date().getFullYear());const home=$("#homeDoctors"),grid=$("#doctorGrid");if(home)home.innerHTML=doctors.slice(0,3).map(card).join("");if(grid){const search=$("#doctorSearch"),draw=()=>{let q=search.value.toLowerCase(),list=doctors.filter(d=>(d.name+" "+d.speciality).toLowerCase().includes(q));grid.innerHTML=list.map(card).join("");$("#empty").hidden=!!list.length};search.addEventListener("input",draw);draw()}const btn=$(".hamb"),nav=$("header nav");if(btn&&nav)btn.addEventListener("click",()=>{nav.classList.toggle("open");btn.setAttribute("aria-expanded",nav.classList.contains("open"))})});

/* Accessible, looping hero typewriter. Respects reduced-motion preferences. */
function initHeroTypewriter(){
  const target=document.getElementById("heroTypingText");
  if(!target)return;
  const messages=[
    "Complete Healthcare. Closer to Home.",
    "Book Your Appointment.",
    "Enquire About Doctors’ Schedules."
  ];
  const reduceMotion=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduceMotion){target.textContent=messages[0];return;}
  let messageIndex=0, characterIndex=messages[0].length, deleting=false;
  target.textContent=messages[0];
  function tick(){
    const current=messages[messageIndex];
    if(!deleting){
      characterIndex=Math.min(characterIndex+1,current.length);
      target.textContent=current.slice(0,characterIndex);
      if(characterIndex===current.length){deleting=true;setTimeout(tick,1900);return;}
      setTimeout(tick,62);
    }else{
      characterIndex=Math.max(0,characterIndex-1);
      target.textContent=current.slice(0,characterIndex);
      if(characterIndex===0){
        deleting=false;
        messageIndex=(messageIndex+1)%messages.length;
        setTimeout(tick,380);
        return;
      }
      setTimeout(tick,27);
    }
  }
  setTimeout(()=>{deleting=true;tick();},1800);
}
