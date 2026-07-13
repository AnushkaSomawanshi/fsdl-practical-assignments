// Q-30: Event Registration Frontend JS

// 1. Fetch existing participants
async function fetchParticipants() {
  try {
    const res = await fetch('/api/participants');
    const data = await res.json();
    
    const list = document.getElementById('participantList');
    list.innerHTML = '';
    
    data.forEach(p => {
      const li = document.createElement('li');
      li.innerHTML = `<strong>${p.name}</strong> <span>Event: ${p.eventName} | Email: ${p.email}</span>`;
      list.appendChild(li);
    });
  } catch (error) {
    console.error("Error fetching participants", error);
  }
}

// 2. Submit new participant
async function registerEvent() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const eventName = document.getElementById('eventName').value;
  
  if (!name || !email || !eventName) {
    alert('Please complete all fields!');
    return;
  }
  
  try {
    const res = await fetch('/api/participants', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, eventName })
    });
    
    const result = await res.json();
    
    if(res.ok) {
      alert(result.message);
      document.getElementById('name').value = '';
      document.getElementById('email').value = '';
      document.getElementById('eventName').value = '';
      
      // Refresh list
      fetchParticipants();
    } else {
      alert('Error during registration.');
    }
  } catch (error) {
    console.error("Error submitting", error);
  }
}

// Load participant list smoothly on load
window.onload = fetchParticipants;
