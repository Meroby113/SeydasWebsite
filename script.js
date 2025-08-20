// Mobil menü
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
if (toggle) {
  toggle.addEventListener('click', () => {
    const open = menu.style.display === 'flex';
    menu.style.display = open ? 'none' : 'flex';
    toggle.setAttribute('aria-expanded', String(!open));
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    if (window.innerWidth <= 680) menu.style.display = 'none';
  }));
}

// Yıl
document.getElementById('year').textContent = new Date().getFullYear();

// Kaydırınca görünme
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Sayaç animasyonu
function animateCount(el){
  const target = +el.dataset.count;
  const duration = 1400;
  const start = performance.now();
  function step(now){
    const p = Math.min((now - start) / duration, 1);
    const value = Math.floor(target * (0.2 + 0.8 * p*p));
    el.textContent = value;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
document.querySelectorAll('.stat-num').forEach(animateCount);

// Slider
const slidesWrap = document.querySelector('.slides');
const slides = document.querySelectorAll('.slide');
let index = 0;
function go(i){
  index = (i + slides.length) % slides.length;
  slidesWrap.style.transform = `translateX(-${index*100}%)`;
}
document.querySelector('.next')?.addEventListener('click', ()=>go(index+1));
document.querySelector('.prev')?.addEventListener('click', ()=>go(index-1));
setInterval(()=>go(index+1), 5000);

// Hero parallax (hafif)
const heroMedia = document.getElementById('heroMedia');
if (heroMedia){
  const photo = heroMedia.querySelector('.hero-photo');
  heroMedia.addEventListener('mousemove', (e)=>{
    const rect = heroMedia.getBoundingClientRect();
    const x = ((e.clientX - rect.left)/rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top)/rect.height - 0.5) * 8;
    photo.style.transform = `translate(${x}px, ${y}px)`;
  });
  heroMedia.addEventListener('mouseleave', ()=>{ photo.style.transform = 'translate(0,0)'; });
}

// Form doğrulama (örnek)
const form = document.getElementById('contactForm');
if (form){
  form.addEventListener('submit', e=>{
    e.preventDefault();
    let ok = true;
    const name = form.name, email = form.email, message = form.message;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);
    form.querySelectorAll('.error').forEach(s=>s.textContent='');
    if (!name.value.trim()){ name.nextElementSibling.textContent='Lütfen adınızı girin.'; ok=false; }
    if (!emailOk){ email.nextElementSibling.textContent='Geçerli bir e-posta girin.'; ok=false; }
    if ((message.value||'').length < 10){ message.nextElementSibling.textContent='En az 10 karakter yazın.'; ok=false; }
    if (ok){
      // Burada fetch ile kendi API'nize gönderin
      form.reset();
      const success = form.querySelector('.form-success');
      success.textContent = 'Teşekkürler! En kısa sürede dönüş yapacağım.';
      setTimeout(()=> success.textContent='', 6000);
    }
  });
}
