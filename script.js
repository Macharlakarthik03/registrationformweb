/* ==========================================================================
   Macharla Karthik — Portfolio
   script.js
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {

  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 600);
  });
  setTimeout(() => loader && loader.classList.add('hidden'), 3000);
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  const sections = Array.from(document.querySelectorAll('main .section, .hero'));
  const navLinkEls = Array.from(document.querySelectorAll('.nav-link'));

  function updateActiveNav(){
    if (!sections.length || !navLinkEls.length) return;
    let current = sections[0] ? sections[0].id : null;
    const offset = 120;
    sections.forEach(sec => {
      if (window.scrollY + offset >= sec.offsetTop) current = sec.id;
    });
    navLinkEls.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }

  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  function onScroll(){
    const scrollY = window.scrollY || document.documentElement.scrollTop;

    if (navbar) navbar.classList.toggle('scrolled', scrollY > 20);
    if (backToTop) backToTop.classList.toggle('show', scrollY > 500);

    if (scrollProgress){
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      scrollProgress.style.width = pct + '%';
    }

    updateActiveNav();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop){
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  const navToggle = document.getElementById('navToggle');
  const navLinksEl = document.getElementById('navLinks');

  if (navToggle && navLinksEl){
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navLinksEl.classList.toggle('open');
      document.body.classList.toggle('no-scroll');
    });

    navLinksEl.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navLinksEl.classList.remove('open');
        document.body.classList.remove('no-scroll');
      });
    });
  }

  const typedTextEl = document.getElementById('typedText');
  const phrases = [
    'Aspiring Full Stack Web Developer',
    'AI & ML Enthusiast',
    'DSA Learner',
    'Problem Solver'
  ];
  let phraseIndex = 0, charIndex = 0, deleting = false;

  function typeLoop(){
    if (!typedTextEl) return;
    const current = phrases[phraseIndex];
    if (!deleting){
      charIndex++;
      typedTextEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length){
        deleting = true;
        setTimeout(typeLoop, 1400);
        return;
      }
    } else {
      charIndex--;
      typedTextEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0){
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    setTimeout(typeLoop, deleting ? 40 : 80);
  }
  typeLoop();

  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  const skillFills = document.querySelectorAll('.skill-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.style.width = entry.target.dataset.width + '%';
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  skillFills.forEach(el => skillObserver.observe(el));
  
  const statEls = document.querySelectorAll('.stat-num');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const isDecimal = el.dataset.decimal === 'true';
      const duration = 1400;
      const start = performance.now();

      function tick(now){
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = isDecimal ? value.toFixed(2) : Math.round(value);
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = isDecimal ? target.toFixed(2) : target;
      }
      requestAnimationFrame(tick);
      statObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  statEls.forEach(el => statObserver.observe(el));

  
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  function setError(input, message){
    const row = input.closest('.form-row');
    const errorEl = row.querySelector('.form-error');
    row.classList.toggle('has-error', Boolean(message));
    errorEl.textContent = message || '';
  }

  function validateField(input){
    const value = input.value.trim();
    if (input.name === 'name'){
      if (!value){ setError(input, 'Please enter your name.'); return false; }
    }
    if (input.name === 'email'){
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value){ setError(input, 'Please enter your email.'); return false; }
      if (!re.test(value)){ setError(input, 'Please enter a valid email address.'); return false; }
    }
    if (input.name === 'subject'){
      if (!value){ setError(input, 'Please add a subject.'); return false; }
    }
    if (input.name === 'message'){
      if (!value){ setError(input, 'Please write a message.'); return false; }
      if (value.length < 10){ setError(input, 'Message should be at least 10 characters.'); return false; }
    }
    setError(input, '');
    return true;
  }

  if (form){
    const fields = form.querySelectorAll('input, textarea');
    fields.forEach(field => {
      field.addEventListener('blur', () => validateField(field));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      fields.forEach(field => { if (!validateField(field)) valid = false; });

      if (valid){
        formSuccess.classList.add('show');
        form.reset();
        setTimeout(() => formSuccess.classList.remove('show'), 5000);
      } else {
        formSuccess.classList.remove('show');
      }
    });
  }

  
  const canvas = document.getElementById('particles');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let particles = [];
  let width, height;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (canvas && ctx){

  function resizeCanvas(){
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createParticles(){
    const count = Math.min(70, Math.floor((width * height) / 22000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      hue: Math.random() > 0.5 ? '99,102,241' : '168,85,247'
    }));
  }

  function drawParticles(){
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, 0.5)`;
      ctx.fill();
    });

    
    for (let i = 0; i < particles.length; i++){
      for (let j = i + 1; j < particles.length; j++){
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120){
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(120,130,255,${0.12 * (1 - dist / 120)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    if (!prefersReducedMotion) requestAnimationFrame(drawParticles);
  }

  resizeCanvas();
  createParticles();
  drawParticles();

  window.addEventListener('resize', () => {
    resizeCanvas();
    createParticles();
    if (prefersReducedMotion) drawParticles();
  });

  } 
  document.querySelectorAll('a[download]').forEach(link => {
    link.addEventListener('click', (e) => {
      if (link.getAttribute('href') === '#'){
        e.preventDefault();
        alert('Add your resume PDF and update the download link (href) to enable this button.');
      }
    });
  });

});