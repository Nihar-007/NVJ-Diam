
const navToggle = document.querySelector('[data-nav-toggle]');
const nav = document.querySelector('[data-nav]');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
  }, {threshold: 0.14});
  revealItems.forEach(item => observer.observe(item));
} else { revealItems.forEach(item => item.classList.add('visible')); }

const locData = {
  surat: {role:'Manufacturing Base', title:'Surat, India', copy:'Family manufacturing access through Amba Impex supports sorting, make, melee and polished diamond supply from one of India\'s strongest diamond centres.', points:['Manufacturing and sorting foundation','Melee, minus sizes and polished goods','Quality-led preparation for B2B orders']},
  mumbai: {role:'Trading Desk', title:'Mumbai, India', copy:'The Mumbai trading connection supports commercial relationships, market movement and order coordination for India-based supply.', points:['Indian trading relationships','Parcel and certified stone coordination','Domestic and export-ready communication']},
  hongkong: {role:'Hong Kong Trading Network', title:'Hong Kong', copy:'Shamya Exim represents the family business network in Hong Kong, supporting international trade relationships and overseas market access.', points:['Hong Kong-focused trading experience','International buyer communication','Market-facing trade relationships']}
};
const panel = document.querySelector('.location-panel');
const markers = document.querySelectorAll('.map-marker');
function setLocation(key){
  if(!panel || !locData[key]) return;
  const d = locData[key];
  panel.querySelector('[data-location-role]').textContent = d.role;
  panel.querySelector('[data-location-title]').textContent = d.title;
  panel.querySelector('[data-location-copy]').textContent = d.copy;
  panel.querySelector('[data-location-list]').innerHTML = d.points.map(p => `<li>${p}</li>`).join('');
  markers.forEach(m => m.classList.toggle('active', m.dataset.location === key));
}
markers.forEach(m => m.addEventListener('click', () => setLocation(m.dataset.location)));

const form = document.querySelector('[data-quote-form]');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = new FormData(form);
    const body = `Name: ${data.get('name')||''}%0D%0ACompany: ${data.get('company')||''}%0D%0AEmail: ${data.get('email')||''}%0D%0APhone / WhatsApp: ${data.get('phone')||''}%0D%0ACountry: ${data.get('country')||''}%0D%0ABuyer type: ${data.get('buyer')||''}%0D%0ARequirement type: ${data.get('type')||''}%0D%0AShape: ${data.get('shape')||''}%0D%0ASize range: ${data.get('size')||''}%0D%0AColour: ${data.get('colour')||''}%0D%0AClarity: ${data.get('clarity')||''}%0D%0ACertification: ${data.get('certification')||''}%0D%0AQuantity: ${data.get('quantity')||''}%0D%0ATimeline: ${data.get('timeline')||''}%0D%0A%0D%0AMessage:%0D%0A${data.get('message')||''}`;
    window.location.href = `mailto:sales@nvjdiam.com?subject=NVJ Diam trade enquiry&body=${body}`;
    const status = document.querySelector('[data-form-status]');
    if(status) status.textContent = 'Your email client should open with the enquiry prepared.';
  });
}
