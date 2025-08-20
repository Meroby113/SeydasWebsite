
document.addEventListener('DOMContentLoaded', () => {

  document.getElementById('year').textContent = new Date().getFullYear();


  setupMobileMenu();


  setupCounters();


  setupRevealAnimation();


  setupTestimonialSlider();


  setupHeroParallax();

  setupForms();
});


function setupMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isExpanded));
    menu.classList.toggle('is-open');
  });

  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      if (window.innerWidth <= 680) {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
}


function setupCounters() {
  const animateCount = (el) => {
    const target = +el.dataset.count;
    const duration = 1400;
    const start = performance.now();

    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const value = Math.floor(target * (0.2 + 0.8 * p * p));
      el.textContent = value;
      if (p < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  };

  document.querySelectorAll('.stat-num').forEach(animateCount);
}

function setupRevealAnimation() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}


function setupTestimonialSlider() {
  const slidesWrap = document.querySelector('.slides');
  const slides = document.querySelectorAll('.slide');
  let index = 0;

  if (!slidesWrap || slides.length === 0) return;

  const go = (i) => {
    index = (i + slides.length) % slides.length;
    slidesWrap.style.transform = `translateX(-${index * 100}%)`;
  };

  document.querySelector('.next')?.addEventListener('click', () => go(index + 1));
  document.querySelector('.prev')?.addEventListener('click', () => go(index - 1));

  setInterval(() => go(index + 1), 5000);
}

function setupHeroParallax() {
  const heroMedia = document.getElementById('heroMedia');
  const photo = heroMedia?.querySelector('.hero-photo');

  if (!heroMedia || !photo) return;

  heroMedia.addEventListener('mousemove', (e) => {
    const rect = heroMedia.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    photo.style.transform = `translate(${x}px, ${y}px)`;
  });

  heroMedia.addEventListener('mouseleave', () => {
    photo.style.transform = 'translate(0,0)';
  });
}


function setupForms() {

  const handleFormSubmission = async (form, successMessageEl) => {
    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        form.reset();
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error('Form submission error:', error);
      return false;
    }
  };


  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      let isValid = true;
      const name = contactForm.name;
      const email = contactForm.email;
      const message = contactForm.message;

      contactForm.querySelectorAll('.error').forEach((s) => (s.textContent = ''));

      if (!name.value.trim()) {
        name.nextElementSibling.textContent = 'Lütfen adınızı girin.';
        isValid = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.nextElementSibling.textContent = 'Geçerli bir e-posta girin.';
        isValid = false;
      }

      if ((message.value || '').length < 10) {
        message.nextElementSibling.textContent = 'En az 10 karakter yazın.';
        isValid = false;
      }

      if (isValid) {
        const success = await handleFormSubmission(contactForm);
        if (success) {
          alert('Teşekkürler, mesajınızı aldım! En kısa sürede dönüş yapacağım.');
        } else {
          alert('Bir hata oluştu. Lütfen tekrar deneyin.');
        }
      }
    });
  }


  const newsletterForm = document.getElementById('newsletterForm');
  const thankYouMessage = document.getElementById('thankYouMessage');
  if (newsletterForm && thankYouMessage) {
    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const success = await handleFormSubmission(newsletterForm);

      if (success) {
        thankYouMessage.innerHTML = `
          Abone olduğunuz için teşekkürler! 😊<br>
          Beni <a href="https://www.instagram.com/dyt.psk.seydatastan/" target="_blank" style="color:green; font-weight:bold; text-decoration:none;">Instagram</a> üzerinden takip ederseniz çok sevinirim.
        `;
        thankYouMessage.style.display = 'block';
      } else {
        thankYouMessage.textContent = 'Bir hata oluştu. Lütfen tekrar deneyin.';
        thankYouMessage.style.display = 'block';
      }
    });
  }
}