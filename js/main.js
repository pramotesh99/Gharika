/* ============================================================
   GHARIKA — Main JavaScript
   Scroll animations, interactivity, counters
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Navbar scroll effect ----
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ---- Mobile menu toggle ----
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // ---- Scroll reveal ----
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ---- Animated counters ----
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');
  
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.count);
        animateCounter(entry.target, target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

  function animateCounter(element, target) {
    const duration = 2000;
    const start = performance.now();
    
    function update(currentTime) {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      element.textContent = current + '%';
      if (progress < 1) requestAnimationFrame(update);
    }
    
    requestAnimationFrame(update);
  }

  // ---- Macro bar animation ----
  const macroBars = document.querySelectorAll('.macro-bar-item');
  
  const macroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.macro-bar-fill');
        const target = entry.target.dataset.target;
        if (fill && target) {
          setTimeout(() => { fill.style.width = target + '%'; }, 200);
        }
        macroObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  macroBars.forEach(el => macroObserver.observe(el));

  // ---- Smooth scroll ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });

  // ---- Email form ----
  const emailForm = document.getElementById('emailForm');
  const emailInput = document.getElementById('emailInput');
  const emailSubmitBtn = document.getElementById('emailSubmitBtn');

  emailForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (emailInput.value) {
      emailSubmitBtn.textContent = '✓ You\'re In!';
      emailSubmitBtn.style.background = 'var(--gradient-earth)';
      emailSubmitBtn.style.color = 'var(--cream)';
      emailInput.value = '';
      emailInput.placeholder = 'Thank you! We\'ll keep you posted.';
      emailInput.disabled = true;
      
      setTimeout(() => {
        emailSubmitBtn.textContent = 'Notify Me';
        emailSubmitBtn.style.background = '';
        emailSubmitBtn.style.color = '';
        emailInput.disabled = false;
        emailInput.placeholder = 'your@email.com';
      }, 4000);
    }
  });

  // ---- Pre-order buttons ----
  document.querySelectorAll('.product-btn, .price-card-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const originalText = btn.textContent;
      btn.textContent = 'Coming Soon!';
      btn.style.pointerEvents = 'none';
      
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.pointerEvents = '';
      }, 2500);

      const emailSection = document.getElementById('emailCapture');
      if (emailSection) {
        setTimeout(() => {
          emailSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
          emailInput.focus();
        }, 800);
      }
    });
  });

  // ---- Ingredient card hover tilt ----
  document.querySelectorAll('.ingredient-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = (y - rect.height / 2) / 20;
      const rotateY = (rect.width / 2 - x) / 20;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  // ---- Image fallbacks — styled placeholder, no emojis ----
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
      this.style.display = 'none';
      const parent = this.closest('.product-card-image, .story-image-wrapper, .hero-bg-image');
      if (parent) {
        parent.style.background = 'linear-gradient(135deg, rgba(184,134,11,0.15), rgba(44,24,16,0.9))';
        parent.style.display = 'flex';
        parent.style.alignItems = 'center';
        parent.style.justifyContent = 'center';
        
        const placeholder = document.createElement('div');
        placeholder.style.cssText = 'text-align:center; padding:2rem;';
        placeholder.innerHTML = '<div style="font-family:var(--font-display); font-size:2rem; font-weight:700; background:var(--gradient-gold); -webkit-background-clip:text; -webkit-text-fill-color:transparent;">GHARIKA</div><div style="font-size:0.7rem; letter-spacing:2px; text-transform:uppercase; color:rgba(255,248,231,0.4); margin-top:0.5rem;">Rooted in Home</div>';
        parent.appendChild(placeholder);
      }
    });
  });

});
