
const places = [{"name": "Munnar", "description": "Lush tea plantations and misty hills.", "image": "munnar.jpg", "slug": "munnar"}, {"name": "Alleppey", "description": "Famous for its backwaters and houseboats.", "image": "alleppey.jpg", "slug": "alleppey"}, {"name": "Kovalam", "description": "Crescent-shaped beaches and lighthouse.", "image": "kovalam.jpg", "slug": "kovalam"}, {"name": "Wayanad", "description": "Home to waterfalls, caves, and historical sites.", "image": "wayanad.jpg", "slug": "wayanad"}, {"name": "Kochi", "description": "A blend of old colonial charm and modern city life.", "image": "kochi.jpg", "slug": "kochi"}, {"name": "Thekkady", "description": "Periyar National Park and spice gardens.", "image": "thekkady.jpg", "slug": "thekkady"}, {"name": "Varkala", "description": "Unique cliffs adjacent to the Arabian Sea.", "image": "varkala.jpg", "slug": "varkala"}, {"name": "Trivandrum", "description": "Capital city, Padmanabhaswamy Temple.", "image": "trivandrum.jpg", "slug": "trivandrum"}, {"name": "Thrissur", "description": "Cultural capital, famous for Pooram festival.", "image": "thrissur.jpg", "slug": "thrissur"}, {"name": "Vagamon", "description": "Green meadows and pine forests.", "image": "vagamon.jpg", "slug": "vagamon"}];
const app = document.getElementById('app');
const asset = name => './assets/images/' + name;
function nav(path) { location.hash = path; }
function home() {
  app.innerHTML = `
    <section class="hero hero-marquee">
      <div class="marquee-track">
        <img src="${asset('1.jpg')}" alt="Kerala landscape" class="marquee-img">
        <img src="${asset('2.jpg')}" alt="Kerala backwaters" class="marquee-img">
        <img src="${asset('3.jpg')}" alt="Kerala nature" class="marquee-img">
      </div>
    </section>
    <section class="intro">
      <p class="eyebrow">GOD'S OWN COUNTRY</p><h2>Discover the beauty of Kerala</h2>
      <p>Explore misty hills, peaceful backwaters, sunny beaches and vibrant culture.</p>
      <a class="primary-btn" href="#/places">Explore destinations</a>
    </section>
    <section class="content-section"><h2>✨ Top 10 Tourist Places in Kerala</h2>
      <div class="place-grid">${places.map((p,i)=>card(p,i)).join('')}</div>
    </section>`;
}
function card(p,i) {
 return `<article class="place-card"><img src="${asset(p.image)}" alt="${p.name}" onerror="this.src='${asset('kl.jpg')}'">
 <div class="card-content"><h3>${i+1}. ${p.name}</h3><p>${p.description}</p>
 <a class="btn" href="#/place/${p.slug}">View Details</a></div></article>`;
}
function listing() {
 app.innerHTML = `<section class="content-section"><h2>✨ Explore Kerala</h2>
 <input class="search-box" id="placeSearch" placeholder="Search tourist places..." aria-label="Search places">
 <div class="place-grid" id="placeGrid">${places.map((p,i)=>card(p,i)).join('')}</div></section>`;
 document.getElementById('placeSearch').addEventListener('input',e=>{
   const q=e.target.value.toLowerCase();
   document.getElementById('placeGrid').innerHTML=places.filter(p=>(p.name+' '+p.description).toLowerCase().includes(q)).map((p)=>card(p,places.indexOf(p))).join('') || '<p>No places found.</p>';
 });
}
function detail(slug) {
 const p=places.find(x=>x.slug===slug);
 if(!p){home();return;}
 app.innerHTML=`<section class="place-detail-container">
 <a href="#/places" class="back-link">← Back to places</a>
 <h2>📍 ${p.name}</h2><p><strong>Location:</strong> Kerala</p>
 <img src="${asset(p.image)}" alt="${p.name}" class="detail-image">
 <p class="detail-description">${p.description}</p>
 <h3>Plan your trip</h3><p>This is a public, static preview of the destination. Booking submission and account features require a live backend.</p>
 <a class="primary-btn" href="#/login">Login to continue</a>
 </section>`;
}
function auth(type) {
 const signup=type==='signup';
 app.innerHTML=`<section class="form-container"><h2>${signup?'✍️ Create Tourist Account':'🚪 Login'}</h2>
 <div class="notice">Demo only: GitHub Pages cannot securely create accounts or authenticate users.</div>
 <form id="demoForm"><label for="username">Username:</label><input type="text" id="username" required>
 <label for="password">Password:</label><input type="password" id="password" required>
 <button type="submit">${signup?'Sign Up':'Log In'}</button></form>
 <p class="form-switch">${signup?'Already have an account?':'Don’t have an account?'} <a href="#/${signup?'login':'signup'}">${signup?'Login':'Sign Up'}</a></p>
 <p id="formMessage" role="status"></p></section>`;
 document.getElementById('demoForm').addEventListener('submit',e=>{
  e.preventDefault();
  document.getElementById('formMessage').textContent='This static preview does not save accounts. A backend server is required for real login and registration.';
 });
}
function render() {
 const path=(location.hash||'#/').replace(/^#\/?/,'');
 if(path.startsWith('place/')) detail(path.slice(6));
 else if(path==='places') listing();
 else if(path==='login'||path==='signup') auth(path);
 else home();
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();
