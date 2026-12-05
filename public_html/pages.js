const responsiveStyles = document.createElement('link'); responsiveStyles.rel = 'stylesheet'; responsiveStyles.href = 'responsive.css'; document.head.appendChild(responsiveStyles);
const collisionFix = document.createElement('link'); collisionFix.rel = 'stylesheet'; collisionFix.href = 'collision-fix.css'; document.head.appendChild(collisionFix);
const enhancementStyles = document.createElement('link'); enhancementStyles.rel = 'stylesheet'; enhancementStyles.href = 'experience-enhancements.css'; document.head.appendChild(enhancementStyles);
const enhancementScript = document.createElement('script'); enhancementScript.src = 'assistant.js'; document.body.appendChild(enhancementScript);
const accountStyles = document.createElement('link'); accountStyles.rel = 'stylesheet'; accountStyles.href = 'account.css'; document.head.appendChild(accountStyles);
const accountScript = document.createElement('script'); accountScript.src = 'account.js'; document.body.appendChild(accountScript);
const fleetStyles = document.createElement('link'); fleetStyles.rel = 'stylesheet'; fleetStyles.href = 'fleet.css'; document.head.appendChild(fleetStyles);
const page$ = id => document.getElementById(id);
const nav = page$('navLinks'); if (nav && ![...nav.querySelectorAll('a')].some(link => link.textContent.trim() === 'Home')) { const home = document.createElement('a'); home.href = 'index.html'; home.textContent = 'Home'; nav.prepend(home); }
if (nav && ![...nav.querySelectorAll('a')].some(link => link.textContent.includes('Aircraft'))) { const fleet = document.createElement('a'); fleet.href = 'fleet.html'; fleet.textContent = 'Aircraft & seats'; nav.insertBefore(fleet, nav.querySelector('.button') || null); }
document.querySelectorAll('#navLinks a').forEach(link => { if (link.pathname === window.location.pathname) link.classList.add('page-active'); });
const pageMenu = page$('menuButton'); if (pageMenu) pageMenu.addEventListener('click', () => page$('navLinks').classList.toggle('mobile-open'));
if (page$('year')) page$('year').textContent = new Date().getFullYear();
if (page$('statusRowsPage')) {
  const rows = [{flight:'EW 222',route:'Lagos → London',time:'12:45',airline:'Ewing Airways',status:'On time'},{flight:'EW 111',route:'Dubai → Lagos',time:'14:30',airline:'Ewing Airways',status:'Delayed'},{flight:'EW 402',route:'Lagos → Paris',time:'16:20',airline:'Ewing Airways',status:'Boarding'},{flight:'EW 512',route:'London → New York',time:'18:15',airline:'Ewing Airways',status:'On time'},{flight:'BA 078',route:'Lagos → London',time:'19:40',airline:'British Airways',status:'On time'}];
  const renderRows = () => { const q=(page$('statusSearchPage').value||'').toLowerCase(); const filter=document.querySelector('.filter-button.active')?.dataset.filter||'all'; page$('statusRowsPage').innerHTML=rows.filter(row=>(filter==='all'||row.status.toLowerCase()===filter)&&`${row.flight} ${row.route} ${row.airline} ${row.status}`.toLowerCase().includes(q)).map(row=>`<tr><td><strong>${row.flight}</strong></td><td>${row.route}</td><td>${row.airline}</td><td>${row.time}</td><td><span class="watch-badge">${row.status}</span></td></tr>`).join('')||'<tr><td colspan="5">No flights match that search.</td></tr>'; };
  page$('statusSearchPage').addEventListener('input',renderRows); document.querySelectorAll('.filter-button').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter-button').forEach(item=>item.classList.remove('active'));button.classList.add('active');renderRows();})); renderRows();
  const board=page$('statusRowsPage').closest('.wrap'); board.insertAdjacentHTML('beforeend','<div class="page-grid" style="margin-top:28px"><article class="info-card"><span class="eyebrow">Flight EW 222</span><h3>Path monitor</h3><p>Simulated route geometry from Lagos through the North Atlantic corridor to London.</p></article><article class="info-card"><span class="eyebrow">Flight EW 111</span><h3>Operational watch</h3><p>Altitude, route and boarding updates are represented here for the demo.</p></article><article class="info-card"><span class="eyebrow">Meet the crew</span><h3>Pilots and operations</h3><p>Our simulated network pairs route intelligence with experienced flight teams.</p></article></div>');
}
if (page$('bookingWizard')) {
  let step=1; const setStep=next=>{step=Math.max(1,Math.min(3,next));document.querySelectorAll('.step').forEach(item=>item.classList.toggle('active',Number(item.dataset.step)===step));document.querySelectorAll('[data-step-panel]').forEach(item=>item.hidden=Number(item.dataset.stepPanel)!==step);};
  page$('bookingWizard').addEventListener('submit',event=>{event.preventDefault();if(step<3){page$('bookingSummary').innerHTML=`<div><strong>Journey</strong><span>${page$('bookFrom').value} → ${page$('bookTo').value}</span></div><div><strong>Dates</strong><span>${page$('bookDepart').value} ${page$('bookReturn').value?'to '+page$('bookReturn').value:''}</span></div><div><strong>Travellers</strong><span>${page$('bookTravellers').value}</span></div>`;setStep(step+1);}else{page$('bookingComplete').hidden=false;page$('bookingComplete').textContent='Booking request recorded in demo mode. Our travel team can now confirm availability.';}});page$('backStep')?.addEventListener('click',()=>setStep(step-1));setStep(1);
}
document.querySelectorAll('[data-route-choice]').forEach(button=>button.addEventListener('click',()=>{const destination=button.dataset.routeChoice;const target=page$('bookTo');if(target){target.value=destination;page$('bookingWizard').scrollIntoView({behavior:'smooth'});}else{window.location.href=`book.html?to=${encodeURIComponent(destination)}`;}}));
const requestedDestination=new URLSearchParams(window.location.search).get('to'); if(requestedDestination&&page$('bookTo')) page$('bookTo').value=requestedDestination;
const supportForm=page$('supportForm'); if(supportForm)supportForm.addEventListener('submit',event=>{event.preventDefault();page$('supportMessage').textContent='Your support request has been recorded in demo mode. A representative will follow up shortly.';supportForm.reset();});
if (page$('seatLayout')) { let aircraft='EW Airbus A350'; let selected=''; const taken=['1B','2C','3D','4A']; const renderSeats=()=>{page$('seatLayout').innerHTML=Array.from({length:30},(_,i)=>{const row=Math.floor(i/6)+1;const letter='ABCDEF'[i%6];const code=`${row}${letter}`;return `<button class="seat ${taken.includes(code)?'taken':''} ${(i%6===2)?'aisle':''} ${selected===code?'selected':''}" ${taken.includes(code)?'disabled':''} data-seat="${code}">${code}</button>`}).join('');document.querySelectorAll('[data-seat]').forEach(btn=>btn.onclick=()=>{selected=btn.dataset.seat;page$('seatSummary').textContent=`${aircraft} · Seat ${selected} selected. Continue to booking when ready.`;renderSeats();});}; document.querySelectorAll('.aircraft-select').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('.fleet-card').forEach(card=>card.classList.remove('selected'));const card=btn.closest('.fleet-card');card.classList.add('selected');aircraft=card.dataset.aircraft;page$('seatSummary').textContent=`${aircraft} selected. Choose an available seat.`;});renderSeats(); }

// Simulated transaction workflow: issue a durable trip token after the final booking step.
if (page$('bookingWizard')) {
  page$('bookingWizard').addEventListener('submit', () => {
    const complete = page$('bookingComplete');
    if (complete.hidden) return;
    const token = `EW-${Date.now().toString(36).toUpperCase()}`;
    const booking = { token, from: page$('bookFrom').value, to: page$('bookTo').value, departure: page$('bookDepart').value, returnDate: page$('bookReturn').value, travellers: page$('bookTravellers').value, cabin: page$('bookCabin').value, status: 'Request received', createdAt: new Date().toISOString() };
    const bookings = JSON.parse(localStorage.getItem('ewingBookings') || '[]');
    bookings.unshift(booking); localStorage.setItem('ewingBookings', JSON.stringify(bookings.slice(0, 10)));
    const account = JSON.parse(localStorage.getItem('ewingAccount') || 'null');
    if (account) { account.savedFlights = Array.from(new Set([booking.token].concat(account.savedFlights || []))); localStorage.setItem('ewingAccount', JSON.stringify(account)); }
    complete.textContent = `Trip token ${token} issued. Your simulated request is ready for Flight Watch.`;
  });
}
if (page$('tripTokens')) {
  const bookings = JSON.parse(localStorage.getItem('ewingBookings') || '[]');
  page$('tripTokens').innerHTML = bookings.length ? bookings.map(booking => `<div class="saved-flight"><div><strong>${booking.token} · ${booking.from} → ${booking.to}</strong><small>${booking.departure || 'Date pending'} · ${booking.cabin}</small></div><span class="watch-badge">${booking.status}</span></div>`).join('') : 'No trip tokens yet. Build a journey to issue one.';
}
if (page$('bookingWizard')) {
  page$('bookingWizard').addEventListener('submit', () => {
    const complete = page$('bookingComplete'); if (complete.hidden) return;
    fetch('../backend/api/trips.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ origin: page$('bookFrom').value, destination: page$('bookTo').value, departure_date: page$('bookDepart').value, return_date: page$('bookReturn').value, travellers: page$('bookTravellers').value, cabin: page$('bookCabin').value }) }).catch(() => console.info('Trip token retained in local demo storage while the backend is unavailable.'));
  });
}
