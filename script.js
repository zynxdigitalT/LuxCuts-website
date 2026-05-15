/* ============================================================
   LuxCuts — Premium Barbershop
   js/script.js — All JavaScript functionality
   ============================================================ */

/* ── LOADER ── */
window.addEventListener('load',()=>{
  setTimeout(()=>{document.getElementById('loader').classList.add('hidden');},2200);
});

/* ── CUSTOM CURSOR ── */
const cursor=document.getElementById('cursor');
const ring=document.getElementById('cursorRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX;my=e.clientY;
  cursor.style.left=mx+'px';cursor.style.top=my+'px';
});
(function animRing(){
  rx+=(mx-rx)*0.1;ry+=(my-ry)*0.1;
  ring.style.left=rx+'px';ring.style.top=ry+'px';
  requestAnimationFrame(animRing);
})();
document.querySelectorAll('a,button,.service-card,.team-card,.bento-item,.trusted-item').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cursor.classList.add('hover');ring.classList.add('hover');});
  el.addEventListener('mouseleave',()=>{cursor.classList.remove('hover');ring.classList.remove('hover');});
});

/* ── NAV SCROLL ── */
const nav=document.getElementById('nav');
window.addEventListener('scroll',()=>{nav.classList.toggle('scrolled',window.scrollY>80);});

/* ── PARALLAX HERO ── */
const heroBg=document.getElementById('heroBg');
window.addEventListener('scroll',()=>{
  if(heroBg) heroBg.style.transform=`translateY(${window.scrollY*0.28}px)`;
},{passive:true});

/* ── REVEAL ON SCROLL ── */
const revealEls=document.querySelectorAll('.reveal,.reveal-left,.reveal-right');
const revObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revObs.unobserve(e.target);}});
},{threshold:0.08});
revealEls.forEach(r=>revObs.observe(r));

/* ── STATS COUNTER ── */
function animCounter(el){
  const target=parseInt(el.dataset.target);
  const isDecimal=el.dataset.decimal==='true';
  const dur=2200;const start=performance.now();
  (function tick(now){
    const p=Math.min((now-start)/dur,1);
    const ease=1-Math.pow(1-p,4);
    const val=Math.floor(ease*target);
    el.textContent=isDecimal?(val/10).toFixed(1):val.toLocaleString()+(target>=10000?'':target===10?'+':'');
    if(p<1)requestAnimationFrame(tick);
    else el.textContent=isDecimal?(target/10).toFixed(1):target.toLocaleString()+(target===10?'+':target===500?'+':'');
  })(start);
}
const statsObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.querySelectorAll('[data-target]').forEach(animCounter);
      statsObs.unobserve(e.target);
    }
  });
},{threshold:0.3});
document.querySelectorAll('.stats-grid').forEach(s=>statsObs.observe(s));

/* ── FAQ ── */
function toggleFaq(btn){
  const ans=btn.nextElementSibling;
  const isOpen=ans.classList.contains('open');
  document.querySelectorAll('.faq-a').forEach(a=>a.classList.remove('open'));
  document.querySelectorAll('.faq-q').forEach(q=>q.classList.remove('active'));
  if(!isOpen){ans.classList.add('open');btn.classList.add('active');}
}

/* ── PARTICLES ── */
const pCont=document.getElementById('particles');
for(let i=0;i<40;i++){
  const p=document.createElement('div');
  const size=Math.random()*3+1;
  p.className='particle';
  p.style.cssText=`left:${Math.random()*100}%;width:${size}px;height:${size}px;--dur:${5+Math.random()*8}s;--delay:${Math.random()*8}s;`;
  pCont.appendChild(p);
}

/* ── SERVICE CARD RADIAL GRADIENT FOLLOW ── */
document.querySelectorAll('.service-card').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const x=((e.clientX-r.left)/r.width*100).toFixed(1)+'%';
    const y=((e.clientY-r.top)/r.height*100).toFixed(1)+'%';
    card.style.setProperty('--mx',x);
    card.style.setProperty('--my',y);
  });
});

/* ─── MODAL LOGIC (NEW) ─── */
const modal = document.getElementById('bookingModal');
const modalBodyDiv = document.getElementById('modalBody');
const pricePreviewSpan = document.getElementById('pricePreview');
let selectedServicePrice = 35;
let selectedServiceName = "Precision Haircut";

// Service selection
document.querySelectorAll('.service-option').forEach(opt => {
  opt.addEventListener('click', function() {
    document.querySelectorAll('.service-option').forEach(o => o.classList.remove('active'));
    this.classList.add('active');
    selectedServiceName = this.dataset.service;
    selectedServicePrice = parseInt(this.dataset.price);
    pricePreviewSpan.innerText = `$${selectedServicePrice}`;
  });
});
// Set default active
document.querySelector('.service-option').classList.add('active');

// Open modal function
function openModal() {
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  // Reset form if needed
  const form = document.getElementById('bookingForm');
  if(form) form.reset();
  document.querySelectorAll('.service-option').forEach(o => o.classList.remove('active'));
  document.querySelector('.service-option').classList.add('active');
  selectedServicePrice = 35;
  selectedServiceName = "Precision Haircut";
  pricePreviewSpan.innerText = "$35";
  // Reset success view if present
  modalBodyDiv.innerHTML = `
    <form id="bookingForm">
      <div class="form-group">
        <label>Select Service</label>
        <div class="service-selector" id="serviceSelector">
          <div class="service-option" data-service="Precision Haircut" data-price="35">Precision Haircut — $35</div>
          <div class="service-option" data-service="Beard Trim" data-price="25">Beard Trim — $25</div>
          <div class="service-option" data-service="Skin Fade" data-price="40">Skin Fade — $40</div>
          <div class="service-option" data-service="Hot Towel Shave" data-price="50">Hot Towel Shave — $50</div>
          <div class="service-option" data-service="Hair Styling" data-price="30">Hair Styling — $30</div>
          <div class="service-option" data-service="VIP Grooming" data-price="120">VIP Grooming — $120</div>
        </div>
      </div>
      <div class="price-preview">
        <span>Total:</span>
        <span id="pricePreview">$35</span>
      </div>
      <div class="form-group">
        <label>Full Name</label>
        <input type="text" id="fullName" placeholder="e.g., James Carter" required>
      </div>
      <div class="row-2">
        <div class="form-group">
          <label>Email</label>
          <input type="email" id="email" placeholder="hello@domain.com" required>
        </div>
        <div class="form-group">
          <label>Phone</label>
          <input type="tel" id="phone" placeholder="+1 212 555 0198" required>
        </div>
      </div>
      <div class="row-2">
        <div class="form-group">
          <label>Date</label>
          <input type="date" id="bookingDate" required>
        </div>
        <div class="form-group">
          <label>Time Slot</label>
          <select id="timeSlot" required>
            <option value="">Select</option>
            <option>9:00 AM</option><option>10:00 AM</option><option>11:00 AM</option>
            <option>12:00 PM</option><option>1:00 PM</option><option>2:00 PM</option>
            <option>3:00 PM</option><option>4:00 PM</option><option>5:00 PM</option>
            <option>6:00 PM</option><option>7:00 PM</option>
          </select>
        </div>
      </div>
      <button type="submit" class="modal-btn">Confirm Booking</button>
    </form>
  `;
  // re-attach event listeners
  document.querySelectorAll('.service-option').forEach(opt => {
    opt.addEventListener('click', function() {
      document.querySelectorAll('.service-option').forEach(o => o.classList.remove('active'));
      this.classList.add('active');
      selectedServiceName = this.dataset.service;
      selectedServicePrice = parseInt(this.dataset.price);
      const newPreview = document.getElementById('pricePreview');
      if(newPreview) newPreview.innerText = `$${selectedServicePrice}`;
    });
  });
  document.querySelector('.service-option').classList.add('active');
  const newForm = document.getElementById('bookingForm');
  if(newForm) {
    newForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('fullName')?.value || '';
      const date = document.getElementById('bookingDate')?.value || '';
      const time = document.getElementById('timeSlot')?.value || '';
      if(name && date && time) {
        modalBodyDiv.innerHTML = `
          <div class="success-message">
            <i class="fas fa-check-circle"></i>
            <p>Thank you, ${name.split(' ')[0]}! Your ${selectedServiceName} is booked for ${date} at ${time}.</p>
            <button class="modal-btn" id="closeSuccessBtn">Close</button>
          </div>
        `;
        document.getElementById('closeSuccessBtn').addEventListener('click', () => {
          modal.classList.remove('active');
          document.body.style.overflow = '';
        });
      } else {
        alert('Please fill all fields.');
      }
    });
  }
}

// Close modal
function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Add event listeners to all book-trigger buttons
document.querySelectorAll('.book-trigger').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  });
});

document.getElementById('closeModalBtn').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if(e.target === modal) closeModal();
});

// Set min date for booking
function setMinDate() {
  const today = new Date().toISOString().split('T')[0];
  const dateInputs = document.querySelectorAll('#bookingDate');
  dateInputs.forEach(input => {
    if(input) input.min = today;
  });
}
setMinDate();
