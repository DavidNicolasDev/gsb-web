(() => {
  'use strict';

  /* ---------------- Año en footer ---------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- Navbar scroll state ---------------- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    backToTop.classList.toggle('visible', window.scrollY > 600);
  };

  /* ---------------- Mobile menu ---------------- */
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('primaryNav');
  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /* ---------------- Active link on scroll ---------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');
  const setActiveLink = () => {
    let current = sections[0]?.id;
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };

  /* ---------------- Theme toggle ---------------- */
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('gsb-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    root.setAttribute('data-theme', 'dark');
  }
  themeToggle.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    if (isDark) {
      root.removeAttribute('data-theme');
      localStorage.setItem('gsb-theme', 'light');
    } else {
      root.setAttribute('data-theme', 'dark');
      localStorage.setItem('gsb-theme', 'dark');
    }
  });

  /* ---------------- Scroll reveal (Intersection Observer) ---------------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------- Animated counters ---------------- */
  const counters = document.querySelectorAll('[data-counter]');
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-counter'), 10);
    const duration = 1600;
    const start = performance.now();
    const formatter = new Intl.NumberFormat('es-ES');

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatter.format(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = formatter.format(target);
    };
    requestAnimationFrame(tick);
  };
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => counterObserver.observe(el));

  /* ---------------- Testimonials carousel ---------------- */
  const track = document.getElementById('carouselTrack');
  const dotsWrap = document.getElementById('carouselDots');
  const slides = track ? Array.from(track.children) : [];
  let current = 0;
  let autoplayId;

  const buildDots = () => {
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', `Ir al testimonio ${i + 1}`);
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
  };

  const goTo = (index) => {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsWrap.querySelectorAll('button').forEach((d, i) => d.classList.toggle('active', i === current));
  };

  const startAutoplay = () => {
    clearInterval(autoplayId);
    autoplayId = setInterval(() => goTo(current + 1), 6000);
  };

  if (track && slides.length) {
    buildDots();
    document.getElementById('prevTestimonial').addEventListener('click', () => { goTo(current - 1); startAutoplay(); });
    document.getElementById('nextTestimonial').addEventListener('click', () => { goTo(current + 1); startAutoplay(); });
    startAutoplay();
  }

  /* ---------------- Lightbox (gallery + hero video) ---------------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxContent = document.getElementById('lightboxContent');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  const openLightbox = ({ img, video, caption }) => {
    lightboxContent.innerHTML = '';
    if (video === 'placeholder') {
      const holder = document.createElement('div');
      holder.className = 'video-placeholder';
      holder.innerHTML = `
        <svg width="54" height="54" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        <p>Aquí se reproducirá tu video real<br>(archivo MP4 propio o embed de YouTube / Vimeo).</p>`;
      lightboxContent.appendChild(holder);
    } else if (video) {
      const v = document.createElement('video');
      v.src = video;
      v.controls = true;
      v.autoplay = true;
      v.playsInline = true;
      lightboxContent.appendChild(v);
    } else if (img) {
      const i = document.createElement('img');
      i.src = img;
      i.alt = caption || '';
      lightboxContent.appendChild(i);
    }
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxContent.innerHTML = '';
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-lightbox-img], [data-lightbox-video]').forEach(item => {
    item.addEventListener('click', () => {
      openLightbox({
        img: item.getAttribute('data-lightbox-img'),
        video: item.getAttribute('data-lightbox-video'),
        caption: item.getAttribute('data-caption'),
      });
    });
  });

  document.getElementById('playHeroVideo')?.addEventListener('click', () => {
    openLightbox({
      video: 'placeholder',
      caption: 'Resumen: un día de actividades GSB — reemplaza este marcador con tu video real.',
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  /* ---------------- Back to top ---------------- */
  const backToTop = document.getElementById('backToTop');
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------------- Newsletter form (demo, sin backend) ---------------- */
  const form = document.getElementById('newsletterForm');
  const msg = document.getElementById('newsletterMsg');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    msg.textContent = '¡Gracias por suscribirte! Te mantendremos al tanto.';
    form.reset();
  });

  /* ---------------- Scroll listeners ---------------- */
  window.addEventListener('scroll', () => {
    onScroll();
    setActiveLink();
  }, { passive: true });
  onScroll();
  setActiveLink();
})();
