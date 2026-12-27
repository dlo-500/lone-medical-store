/* MED MAX MEDICATE — front-end interactions and clearly labelled demo content. */
const demoDoctors = [
  {name:"Dr. Aamir Lone", specialty:"General Physician", qualification:"MBBS · Sample qualification", days:"Monday & Thursday", time:"10:00 AM – 1:00 PM", initials:"AL"},
  {name:"Dr. Fatima Sheikh", specialty:"Paediatrician", qualification:"MBBS, DCH · Sample qualification", days:"Tuesday & Friday", time:"11:00 AM – 2:00 PM", initials:"FS"},
  {name:"Dr. Reyaz Ahmad", specialty:"Orthopaedics", qualification:"MBBS, MS · Sample qualification", days:"Wednesday", time:"2:00 PM – 5:00 PM", initials:"RA"},
  {name:"Dr. Nusrat Bano", specialty:"Gynaecologist", qualification:"MBBS, DGO · Sample qualification", days:"Saturday", time:"10:00 AM – 1:00 PM", initials:"NB"}
];
const SAMPLE_WHATSAPP = "919876543210"; // Example only. Replace with verified store number.
function renderDoctors(){
  const grid=document.getElementById("doctorsGrid"); if(!grid)return;
  grid.replaceChildren();
  demoDoctors.forEach((doctor,index)=>{
    const card=document.createElement("article"); card.className="doctor-card reveal";
    const avatar=document.createElement("div"); avatar.className="doctor-avatar"; avatar.textContent=doctor.initials;
    const tag=document.createElement("span"); tag.className="doctor-demo-tag"; tag.textContent="SAMPLE PROFILE";
    const name=document.createElement("h3"); name.textContent=doctor.name;
    const specialty=document.createElement("p"); specialty.className="doctor-specialty"; specialty.textContent=doctor.specialty;
    const qualification=document.createElement("p"); qualification.className="doctor-qualification"; qualification.textContent=doctor.qualification;
    const schedule=document.createElement("div"); schedule.className="doctor-schedule";
    const day=document.createElement("div"); day.innerHTML="<small>VISITING DAYS</small>"; const dayValue=document.createElement("b"); dayValue.textContent=doctor.days; day.append(dayValue);
    const time=document.createElement("div"); time.innerHTML="<small>TIME</small>"; const timeValue=document.createElement("b"); timeValue.textContent=doctor.time; time.append(timeValue);
    schedule.append(day,time);
    const link=document.createElement("a"); link.className="doctor-cta"; link.target="_blank"; link.rel="noopener";
    link.href=`https://wa.me/${SAMPLE_WHATSAPP}?text=${encodeURIComponent(`Hello, I am enquiring about the sample listing for ${doctor.name}. Please confirm whether this doctor is currently visiting and share the actual schedule.`)}`;
    link.textContent="Enquire on WhatsApp ↗";
    card.append(avatar,tag,name,specialty,qualification,schedule,link); grid.append(card);
  });
  initReveal();
}
function initNavigation(){
  const button=document.getElementById("menuBtn"),links=document.getElementById("navLinks");
  if(!button||!links)return;
  button.addEventListener("click",()=>{const open=links.classList.toggle("open");button.setAttribute("aria-expanded",String(open));});
  links.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{links.classList.remove("open");button.setAttribute("aria-expanded","false");}));
  document.addEventListener("click",event=>{if(!links.contains(event.target)&&!button.contains(event.target)){links.classList.remove("open");button.setAttribute("aria-expanded","false");}});
}
function initReveal(){
  const items=document.querySelectorAll(".reveal:not(.visible)");
  if(!("IntersectionObserver" in window)){items.forEach(item=>item.classList.add("visible"));return;}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.08});
  items.forEach(item=>observer.observe(item));
}
document.addEventListener("DOMContentLoaded",()=>{initNavigation();renderDoctors();initReveal();const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();});