(() => {
  if (document.getElementById('travelAssistant')) return;
  const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = 'experience-enhancements.css'; document.head.appendChild(link);
  const launcher = document.createElement('button'); launcher.className = 'assistant-launcher'; launcher.setAttribute('aria-label', 'Open Ewing travel assistant'); launcher.textContent = '✦';
  const panel = document.createElement('section'); panel.className = 'assistant-panel'; panel.id = 'travelAssistant'; panel.hidden = true;
  panel.innerHTML = '<div class="assistant-head"><strong>Ewing travel assistant</strong><button class="assistant-close" aria-label="Close assistant">×</button></div><div class="assistant-messages"><div class="assistant-message">Hi! I can help with routes, flight watch, cabins, seats and trip ideas.</div></div><form class="assistant-form"><input aria-label="Ask a travel question" placeholder="Ask about your trip..."><button>Ask</button></form>';
  document.body.append(launcher, panel);
  const messages = panel.querySelector('.assistant-messages'); const input = panel.querySelector('input');
  const answer = question => { const q = question.toLowerCase(); if (q.includes('seat') || q.includes('aircraft')) return 'Open Aircraft & seats to choose a plane and select an available seat.'; if (q.includes('status') || q.includes('watch')) return 'Flight Watch shows simulated paths for EW 222, EW 111 and partner routes.'; if (q.includes('london') || q.includes('dubai') || q.includes('new york')) return 'You can explore that destination and carry it directly into the booking flow.'; if (q.includes('book')) return 'Start with Plan your trip, choose dates and cabin, then review the demo request.'; return 'Try asking about booking, destinations, flight watch, aircraft or seats.'; };
  const addMessage = (text, user = false) => { const bubble = document.createElement('div'); bubble.className = `assistant-message${user ? ' user' : ''}`; bubble.textContent = text; messages.appendChild(bubble); messages.scrollTop = messages.scrollHeight; };
  launcher.onclick = () => { panel.hidden = !panel.hidden; if (!panel.hidden) input.focus(); }; panel.querySelector('.assistant-close').onclick = () => { panel.hidden = true; };
  panel.querySelector('form').onsubmit = event => { event.preventDefault(); const question = input.value.trim(); if (!question) return; addMessage(question, true); addMessage(answer(question)); input.value = ''; };
})();
