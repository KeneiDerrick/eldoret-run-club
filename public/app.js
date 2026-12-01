const eventList = document.getElementById('event-list');
const menu = document.querySelector('.menu');
menu.addEventListener('click',()=>document.querySelector('.nav nav').classList.toggle('open'));
function dateLabel(date){return new Date(date+'T00:00:00').toLocaleDateString('en-KE',{weekday:'short',day:'numeric',month:'short',year:'numeric'});}
async function loadEvents(){
 try{
  const response=await fetch('/api/events');
  if(!response.ok)throw new Error('API unavailable');
  const events=await response.json();
  if(!events.length){eventList.innerHTML='<p>No scheduled runs yet. Check back soon.</p>';return;}
  eventList.innerHTML=events.map(e=>`<article class="event-card"><span class="date">${dateLabel(e.event_date)}</span><h3>${escapeHtml(e.title)}</h3><p>${escapeHtml(e.description||'Join us for a community run.')}</p><div class="event-meta"><span>↗ ${escapeHtml(e.location)}</span><span>${escapeHtml(e.distance)}</span></div><button data-event="${e.id}">Register for run ↗</button></article>`).join('');
  eventList.querySelectorAll('[data-event]').forEach(btn=>btn.addEventListener('click',()=>registerEvent(btn.dataset.event)));
 }catch(err){eventList.innerHTML='<article class="event-card"><h3>Community runs</h3><p>Connect with us to find the next group session. Event listings load from the backend when the server and database are running.</p></article>';}
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
async function registerEvent(id){const name=prompt('Your full name:');if(!name)return;const email=prompt('Your email:');if(!email)return;const phone=prompt('Your phone number:');if(!phone)return;try{const r=await fetch(`/api/events/${id}/register`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,phone})});const d=await r.json();alert(d.message||d.error);}catch(e){alert('Could not complete registration.');}}
document.getElementById('join-form').addEventListener('submit',async e=>{e.preventDefault();const form=e.target;const message=document.getElementById('form-message');const data=Object.fromEntries(new FormData(form));try{const r=await fetch('/api/join',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const result=await r.json();message.textContent=result.message||result.error;message.style.color=r.ok?'#c8f36b':'#ffb7a9';if(r.ok)form.reset();}catch(err){message.textContent='Unable to register right now. Please try again.';message.style.color='#ffb7a9';}});
loadEvents();
