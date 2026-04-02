
const bookingKey = "auroraHotelBookings";

const money = value => `$${Number(value).toFixed(0)}`;
function showToast(text){
  const toast = document.getElementById("toast");
  if(!toast) return;
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(()=>toast.classList.remove("show"), 2400);
}
function getBookings(){
  try{return JSON.parse(localStorage.getItem(bookingKey)) || [];}catch(e){return [];}
}
function saveBookings(bookings){
  localStorage.setItem(bookingKey, JSON.stringify(bookings));
}
function setActiveNav(){
  const file = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(link=>{
    if(link.getAttribute("href") === file) link.classList.add("active");
  });
}
function renderRoomCards(selector, items){
  const root = document.querySelector(selector);
  if(!root) return;
  root.innerHTML = items.map(room => `
    <article class="room-card">
      <div class="media">
        <img src="${room.image}" alt="${room.name}">
        <div class="badges">
          ${room.badges.map(b=>`<span class="badge">${b}</span>`).join("")}
          <span class="badge dark">${room.type}</span>
        </div>
      </div>
      <div class="content">
        <div class="room-meta">
          <div>
            <h3>${room.name}</h3>
            <div style="color:var(--muted);margin-top:-2px">${room.size} · ${room.guests} · ${room.beds}</div>
          </div>
          <div style="text-align:right">
            <div class="price">${money(room.price)}</div>
            <div class="old-price">${money(room.oldPrice)}</div>
          </div>
        </div>
        <p>${room.short}</p>
        <div class="room-features">
          ${room.features.map(f=>`<span>${f}</span>`).join("")}
        </div>
        <div class="room-actions">
          <a class="btn btn-secondary" href="room-details.html?id=${room.id}">View details</a>
          <a class="btn btn-primary" href="booking.html?room=${room.id}">Book now</a>
        </div>
      </div>
    </article>
  `).join("");
}
function renderGallery(selector){
  const root = document.querySelector(selector);
  if(!root) return;
  root.innerHTML = GALLERY_ITEMS.map(item=>`
    <article class="gallery-card">
      <div class="media"><img src="${item.image}" alt="${item.title}"></div>
      <div class="content">
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
    </article>
  `).join("");
}
function renderHome(){
  renderRoomCards("[data-featured-rooms]", ROOMS.filter(r=>r.featured).slice(0,3));
  renderGallery("[data-home-gallery]");
}
function renderRoomsPage(){
  if(!document.querySelector("[data-rooms-grid]")) return;
  const type = document.querySelector("[data-room-type]");
  const budget = document.querySelector("[data-room-budget]");
  const budgetVal = document.querySelector("[data-room-budget-val]");
  const search = document.querySelector("[data-room-search]");

  const update = ()=>{
    let items = [...ROOMS];
    if(type.value !== "all") items = items.filter(r=>r.type===type.value);
    items = items.filter(r=>r.price <= Number(budget.value));
    if(search.value.trim()){
      const s = search.value.trim().toLowerCase();
      items = items.filter(r => `${r.name} ${r.type} ${r.features.join(" ")}`.toLowerCase().includes(s));
    }
    budgetVal.textContent = `Up to ${money(budget.value)}`;
    document.querySelector("[data-room-count]").textContent = `${items.length} room styles`;
    renderRoomCards("[data-rooms-grid]", items);
  };
  [type,budget,search].forEach(el=>{
    el.addEventListener("input", update);
    el.addEventListener("change", update);
  });
  update();
}
function getParam(name){
  return new URLSearchParams(location.search).get(name);
}
function renderRoomDetails(){
  const root = document.querySelector("[data-room-detail-root]");
  if(!root) return;
  const id = getParam("id") || ROOMS[0].id;
  const room = ROOMS.find(r=>r.id===id) || ROOMS[0];
  document.title = `${room.name} — Aurora Grand Hotel`;

  root.innerHTML = `
    <div class="room-gallery">
      <div class="hero-shot"><img src="${room.gallery[0]}" alt="${room.name}"></div>
      ${room.gallery.slice(1).map(src=>`<div class="shot"><img src="${src}" alt="${room.name}"></div>`).join("")}
    </div>
    <aside class="room-detail-panel">
      <div class="breadcrumbs"><a href="index.html">Home</a> / <a href="rooms.html">Rooms</a> / <span>${room.name}</span></div>
      <div class="eyebrow">${room.type} · premium stay</div>
      <h1>${room.name}</h1>
      <p class="lead">${room.description}</p>
      <div class="price" style="margin:14px 0 10px">${money(room.price)} <span class="old-price" style="margin-left:8px">${money(room.oldPrice)}</span> <span style="font-size:14px;color:var(--muted)">/ night</span></div>
      <div class="info-list">
        <div class="info-row"><span>Size</span><strong>${room.size}</strong></div>
        <div class="info-row"><span>Guests</span><strong>${room.guests}</strong></div>
        <div class="info-row"><span>Beds</span><strong>${room.beds}</strong></div>
        <div class="info-row"><span>Breakfast</span><strong>Included</strong></div>
      </div>
      <div class="room-features">${room.features.map(f=>`<span>${f}</span>`).join("")}</div>
      <div class="room-actions" style="margin-top:18px">
        <a class="btn btn-primary" href="booking.html?room=${room.id}">Reserve this room</a>
        <a class="btn btn-secondary" href="contact.html">Ask concierge</a>
      </div>
      <div class="divider"></div>
      <div class="mini-note">Later we can connect this exact page to a real backend: live availability, dates, admin confirmation, user data and real payment flow.</div>
    </aside>
  `;
  renderRoomCards("[data-related-rooms]", ROOMS.filter(r=>r.id!==room.id).slice(0,3));
}
function fillRoomOptions(select){
  if(!select) return;
  select.innerHTML = ROOMS.map(room=>`<option value="${room.id}">${room.name} — ${money(room.price)}/night</option>`).join("");
}
function renderBookingPage(){
  const form = document.querySelector("[data-booking-form]");
  if(!form) return;
  const roomSelect = form.querySelector('[name="roomId"]');
  fillRoomOptions(roomSelect);
  const paramRoom = getParam("room");
  if(paramRoom && ROOMS.find(r=>r.id===paramRoom)) roomSelect.value = paramRoom;

  const updatePreview = ()=>{
    const room = ROOMS.find(r=>r.id===roomSelect.value) || ROOMS[0];
    const nights = Math.max(1, Number(form.querySelector('[name="nights"]').value || 1));
    const total = room.price * nights;
    const preview = document.querySelector("[data-booking-preview]");
    if(preview){
      preview.innerHTML = `
        <div class="info-row"><span>Room</span><strong>${room.name}</strong></div>
        <div class="info-row"><span>Rate</span><strong>${money(room.price)} / night</strong></div>
        <div class="info-row"><span>Nights</span><strong>${nights}</strong></div>
        <div class="info-row"><span>Estimated total</span><strong>${money(total)}</strong></div>
      `;
    }
  };
  form.addEventListener("input", updatePreview);
  form.addEventListener("change", updatePreview);
  updatePreview();

  form.addEventListener("submit", e=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if(!data.guestName || !data.email || !data.checkIn || !data.checkOut){
      showToast("Fill the required booking fields");
      return;
    }
    const room = ROOMS.find(r=>r.id===data.roomId) || ROOMS[0];
    const booking = {
      id: `AGH-${Date.now().toString().slice(-6)}`,
      roomName: room.name,
      guestName: data.guestName,
      email: data.email,
      phone: data.phone || "—",
      checkIn: data.checkIn,
      checkOut: data.checkOut,
      nights: Number(data.nights || 1),
      guests: data.guests,
      note: data.note || "",
      status: "pending",
      total: room.price * Number(data.nights || 1),
      createdAt: new Date().toISOString()
    };
    const bookings = getBookings();
    bookings.unshift(booking);
    saveBookings(bookings);
    form.reset();
    if(paramRoom && ROOMS.find(r=>r.id===paramRoom)) roomSelect.value = paramRoom;
    updatePreview();
    showToast("Booking saved locally");
    const msg = document.querySelector("[data-booking-success]");
    if(msg){
      msg.innerHTML = `
        <div style="margin-top:16px;padding:16px;border-radius:20px;background:rgba(79,211,155,.10);border:1px solid rgba(79,211,155,.28)">
          <div style="font-weight:900;font-size:20px;margin-bottom:6px">Reservation request received</div>
          <div class="mini-note">This demo stores the booking in localStorage and instantly displays it inside the admin dashboard page. Next step: we replace this with a real Node.js server and database.</div>
        </div>
      `;
    }
  });
}
function renderAdminDashboard(){
  const root = document.querySelector("[data-admin-table]");
  if(!root) return;
  const bookings = getBookings();
  const count = document.querySelector("[data-admin-count]");
  const revenue = document.querySelector("[data-admin-revenue]");
  if(count) count.textContent = String(bookings.length);
  if(revenue) revenue.textContent = money(bookings.reduce((s,b)=>s+Number(b.total||0),0));

  if(!bookings.length){
    root.innerHTML = `<tr><td colspan="8">No bookings yet. Submit one from the Booking page and it will appear here.</td></tr>`;
    return;
  }
  root.innerHTML = bookings.map(b=>`
    <tr>
      <td>${b.id}</td>
      <td>${b.guestName}</td>
      <td>${b.roomName}</td>
      <td>${b.checkIn}</td>
      <td>${b.checkOut}</td>
      <td>${money(b.total)}</td>
      <td><span class="status ${b.status}">${b.status}</span></td>
      <td>
        <button class="btn btn-secondary" style="padding:10px 14px" onclick="updateBookingStatus('${b.id}','confirmed')">Confirm</button>
        <button class="btn btn-secondary" style="padding:10px 14px" onclick="updateBookingStatus('${b.id}','cancelled')">Cancel</button>
      </td>
    </tr>
  `).join("");
}
function updateBookingStatus(id, status){
  const bookings = getBookings().map(b => b.id===id ? {...b, status} : b);
  saveBookings(bookings);
  renderAdminDashboard();
  showToast(`Booking ${id} updated`);
}
function renderContactForm(){
  const form = document.querySelector("[data-contact-form]");
  if(!form) return;
  form.addEventListener("submit", e=>{
    e.preventDefault();
    showToast("Message sent in demo mode");
    form.reset();
  });
}
document.addEventListener("DOMContentLoaded", ()=>{
  setActiveNav();
  renderHome();
  renderRoomsPage();
  renderRoomDetails();
  renderBookingPage();
  renderAdminDashboard();
  renderContactForm();
});
