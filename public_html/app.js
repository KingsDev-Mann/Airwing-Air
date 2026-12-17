const collisionFix = document.createElement('link'); collisionFix.rel = 'stylesheet'; collisionFix.href = 'collision-fix.css'; document.head.appendChild(collisionFix);
const enhancementScript = document.createElement('script'); enhancementScript.src = 'assistant.js'; document.body.appendChild(enhancementScript);
const accountStyles = document.createElement('link'); accountStyles.rel = 'stylesheet'; accountStyles.href = 'account.css'; document.head.appendChild(accountStyles);
const accountScript = document.createElement('script'); accountScript.src = 'account.js'; document.body.appendChild(accountScript);
const API_BASE = '../backend/api';
const $ = id => document.getElementById(id);
const sitePreloader = $('sitePreloader');
if (sitePreloader) {
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const constrainedDevice = motionQuery.matches || window.innerWidth <= 600 || (connection && connection.saveData) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || (navigator.deviceMemory && navigator.deviceMemory <= 4);
  if (constrainedDevice) sitePreloader.classList.add('preloader-lite');
  const revealDelay = motionQuery.matches ? 250 : constrainedDevice ? 2800 : 6000;
  const departureDuration = motionQuery.matches ? 250 : constrainedDevice ? 850 : 1300;
  let revealStarted = false;
  const revealSite = (force = false) => {
    if (revealStarted) return;
    revealStarted = true;
    setTimeout(() => {
      sitePreloader.classList.add('is-departing');
      setTimeout(() => sitePreloader.classList.add('is-done'), departureDuration);
    }, force ? 0 : revealDelay);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { revealSite(); }, { once: true }); else revealSite();
  window.setTimeout(() => revealSite(true), motionQuery.matches ? 700 : constrainedDevice ? 3600 : 7200);
}
const demoFlights = [
  { flight: 'EW 402', route: 'Lagos → London', time: '12:45', status: 'On time', partner: 'Ewing Airways' },
  { flight: 'EW 512', route: 'Dubai → Lagos', time: '14:30', status: 'Delayed 25 min', partner: 'Ewing Airways' },
  { flight: 'EA 221', route: 'Lagos → Paris', time: '18:15', status: 'Boarding', partner: 'Ewing Airways' },
  { flight: 'BA 078', route: 'Lagos → London', time: '19:40', status: 'On time', partner: 'Partner airline' }
];
let flights = [...demoFlights];
let usingDemo = true;

$('year').textContent = new Date().getFullYear();
const homeNav = $('navLinks'); if (homeNav && ![...homeNav.querySelectorAll('a')].some(link => link.textContent.includes('Aircraft'))) { const fleet = document.createElement('a'); fleet.href = 'fleet.html'; fleet.textContent = 'Aircraft & seats'; homeNav.insertBefore(fleet, homeNav.querySelector('.button') || null); }
$('depart').min = new Date().toISOString().slice(0, 10);
$('return').min = $('depart').min;

function renderWatch() {
  $('watchRows').innerHTML = flights.slice(0, 3).map(flight => `
    <div class="watch-item"><div><strong>${flight.flight}</strong><small>${flight.route} · ${flight.time}</small></div>
    <span class="watch-badge">${flight.status}</span></div>`).join('');
}

async function loadFlights() {
  try {
    const response = await fetch(`${API_BASE}/flights.php`);
    if (!response.ok) return;
    const data = await response.json();
    if (Array.isArray(data.flights) && data.flights.length) {
      flights = data.flights.map(flight => ({
        flight: flight.flight_number, route: `${flight.origin} → ${flight.destination}`,
        time: flight.departure_time?.slice(11, 16) || '—', status: flight.status.replace('_', ' '), partner: flight.airline
      }));
      usingDemo = false;
      renderWatch();
    }
  } catch (error) { console.info('Using demo monitoring data during local preview.'); }
}
renderWatch(); loadFlights();
$('refreshWatch').addEventListener('click', async () => { await loadFlights(); if (usingDemo) flights.push(flights.shift()); renderWatch(); $('refreshWatch').textContent = 'Activity refreshed'; setTimeout(() => $('refreshWatch').textContent = 'Refresh activity', 1400); });

document.querySelectorAll('[data-trip]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-trip]').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const multi = button.dataset.trip === 'multi';
  $('returnField').style.display = button.dataset.trip === 'oneway' || multi ? 'none' : 'block';
  $('return').required = button.dataset.trip === 'round';
  $('bookingMessage').textContent = multi ? 'Multi-city planning is ready for route-by-route search.' : '';
}));

$('swapLocations').addEventListener('click', () => { const from = $('from').value; $('from').value = $('to').value; $('to').value = from; });
const modal = $('modal');
const closeModal = () => modal.classList.remove('open');
$('closeModal').onclick = closeModal; $('doneModal').onclick = closeModal;
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });

function renderSearchResults(items) {
  $('modalResults').innerHTML = items.length ? items.slice(0, 4).map(item => `
    <div class="result-row"><div><strong>${item.flight_number || item.flight}</strong><small>${item.origin ? `${item.origin} → ${item.destination}` : item.route} · ${item.departure_time?.slice(11, 16) || item.time}</small></div><span class="result-status">${item.status || 'Available'}</span></div>`).join('') : '<div class="modal-note">No matching flights are available yet. Submit an enquiry and our travel team will help you find an option.</div>';
}

$('bookingForm').addEventListener('submit', async event => {
  event.preventDefault();
  const departure = $('depart').value; const returnDate = $('return').value;
  if (returnDate && departure && returnDate < departure) { $('bookingMessage').textContent = 'Return date must be after departure.'; return; }
  const payload = { from: $('from').value, to: $('to').value, departure, returnDate, travellers: $('travellers').value };
  $('modalCopy').textContent = `We’re checking the best options from ${payload.from} to ${payload.to}.`;
  let results = demoFlights;
  try { const response = await fetch(`${API_BASE}/flights.php?from=${encodeURIComponent(payload.from)}&to=${encodeURIComponent(payload.to)}`); if (response.ok) { const data = await response.json(); if (Array.isArray(data.flights)) results = data.flights; } } catch (error) { console.info('Using demo booking results during local preview.'); }
  renderSearchResults(results); modal.classList.add('open');
});

document.querySelectorAll('[data-recommend]').forEach(button => button.addEventListener('click', () => {
  const copy = { business: 'Try a morning departure to London for a focused arrival, with flexible return options worth comparing.', escape: 'Dubai is a strong short-break option: direct, bright and easy to build around a long weekend.', family: 'New York works well for longer family visits, with extra baggage and flexible fare options worth comparing.' };
  $('recommendation').textContent = copy[button.dataset.recommend];
}));
document.querySelectorAll('.route-button').forEach(button => button.addEventListener('click', () => { const [from, to] = button.dataset.route.split(' to '); $('from').value = from; $('to').value = to; $('plan').scrollIntoView({ behavior: 'smooth' }); }));

$('enquiryForm').addEventListener('submit', async event => {
  event.preventDefault();
  const payload = { name: $('name').value, email: $('email').value, topic: $('topic').value, destination: $('destination').value, message: $('message').value };
  try { const response = await fetch(`${API_BASE}/enquiries.php`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }); if (!response.ok) throw new Error('API unavailable'); $('enquiryMessage').textContent = 'Thanks — your enquiry has been received.'; }
  catch (error) { const saved = JSON.parse(localStorage.getItem('ewingEnquiries') || '[]'); saved.push({ ...payload, createdAt: new Date().toISOString() }); localStorage.setItem('ewingEnquiries', JSON.stringify(saved)); $('enquiryMessage').textContent = 'Saved locally for now — connect the backend database to receive it centrally.'; }
  event.target.reset();
});
$('menuButton').addEventListener('click', () => $('navLinks').classList.toggle('mobile-open'));
const hero = document.querySelector('.hero');
if (hero) {
  hero.classList.add('hero-rotating');
  setInterval(() => hero.classList.toggle('hero-alt'), 10000);
}
const carouselTrack = $('carouselTrack');
if (carouselTrack) {
  let slide = 0; const slides = [...carouselTrack.children]; const dots = $('carouselDots');
  slides.forEach((_, index) => { const dot = document.createElement('button'); dot.className = `carousel-dot${index === 0 ? ' active' : ''}`; dot.setAttribute('aria-label', `Show experience ${index + 1}`); dot.onclick = () => goTo(index); dots.appendChild(dot); });
  const goTo = index => { slide = (index + slides.length) % slides.length; carouselTrack.style.transform = `translateX(-${slide * 100}%)`; [...dots.children].forEach((dot, i) => dot.classList.toggle('active', i === slide)); };
  $('carouselPrev').onclick = () => goTo(slide - 1); $('carouselNext').onclick = () => goTo(slide + 1); setInterval(() => goTo(slide + 1), 6000);
}
