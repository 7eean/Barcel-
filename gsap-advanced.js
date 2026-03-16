// ═══════════════════════════════════════════════════════════════════════════════
// TRAMPAS BARCELÓ — ADVANCED ANIMATION ARCHITECTURE
// Departamento de Innovación e IA — Municipalidad de Vicente López
// ═══════════════════════════════════════════════════════════════════════════════

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────────────────────────────────────
// 1. SCROLL PROGRESS INDICATOR
// ─────────────────────────────────────────────────────────────────────────────
function initScrollProgress() {
  const progressBar = document.createElement('div');
  progressBar.id = 'scroll-progress';
  progressBar.style.cssText = `
    position: fixed;
    top: 72px;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #6B4EFF 0%, #00A87A 100%);
    width: 0%;
    z-index: 99;
    will-change: width;
  `;
  document.body.appendChild(progressBar);

  gsap.to(progressBar, {
    width: '100%',
    scrollTrigger: {
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        progressBar.style.width = (self.progress * 100) + '%';
      }
    }
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. SPLIT TEXT ANIMATION (para títulos principales)
// ─────────────────────────────────────────────────────────────────────────────
function splitText(element) {
  const text = element.textContent;
  element.textContent = '';
  
  const chars = text.split('');
  chars.forEach(char => {
    const span = document.createElement('span');
    span.textContent = char;
    span.style.display = 'inline-block';
    span.style.opacity = '0';
    element.appendChild(span);
  });
  
  return gsap.utils.toArray(element.querySelectorAll('span'));
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. HERO SECTION — ULTRA PREMIUM ENTRANCE
// ─────────────────────────────────────────────────────────────────────────────
function initHeroAnimation() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  // Nav entrance
  tl.to('#nav', { opacity: 1, duration: 0.8 }, 0.2);

  // Hero label with scale + fade
  tl.from('.hero-label', {
    opacity: 0,
    scale: 0.8,
    duration: 0.6,
  }, 0.4);

  // Hero title — split char animation
  document.querySelectorAll('.hero-title .line span').forEach((el, i) => {
    const chars = splitText(el);
    tl.fromTo(chars,
      {
        opacity: 0,
        y: 40,
        rotationZ: -5,
      },
      {
        opacity: 1,
        y: 0,
        rotationZ: 0,
        duration: 0.6,
        stagger: 0.02,
      },
      0.5 + i * 0.15
    );
  });

  // Body + Actions with stagger
  tl.fromTo(['.hero-body', '.hero-actions'],
    {
      opacity: 0,
      y: 20,
      filter: 'blur(10px)',
    },
    {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.8,
      stagger: 0.1,
    },
    1.2
  );

  // Scroll indicator with animation
  tl.to('.hero-scroll', {
    opacity: 1,
    duration: 0.6,
  }, 1.5);

  // Parallax on hero media
  gsap.to('.hero-media-main img', {
    y: -100,
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    },
  });

  gsap.to('.hero-media-stack', {
    y: 60,
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.2,
    },
  });

  // Scroll line animation
  gsap.to('.scroll-line', {
    y: 60,
    opacity: 0.4,
    repeat: -1,
    duration: 1.5,
    ease: 'sine.inOut',
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. BLUR REVEAL — Secciones que aparecen al scrollear
// ─────────────────────────────────────────────────────────────────────────────
function initBlurReveal() {
  gsap.utils.toArray('.blur-reveal').forEach(el => {
    gsap.fromTo(el,
      {
        opacity: 0,
        filter: 'blur(20px)',
        y: 60,
      },
      {
        opacity: 1,
        filter: 'blur(0px)',
        y: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. IMPACT BAND — Estadísticas con contador y animación
// ─────────────────────────────────────────────────────────────────────────────
function initImpactBand() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.impact-band',
      start: 'top 60%',
      toggleActions: 'play none none reverse',
    },
  });

  tl.from('.impact-label', { opacity: 0, scale: 0.9, duration: 0.5 }, 0);
  
  tl.from('.impact-title', {
    opacity: 0,
    y: 40,
    duration: 0.8,
  }, 0.2);

  tl.from('.impact-body', {
    opacity: 0,
    y: 20,
    duration: 0.6,
  }, 0.3);

  // Metrics con stagger y scale
  tl.from('.impact-metric', {
    opacity: 0,
    scale: 0.8,
    y: 30,
    duration: 0.6,
    stagger: 0.1,
  }, 0.4);

  // Metrics number counter
  gsap.utils.toArray('.impact-metric-num').forEach(el => {
    const targetNum = parseInt(el.textContent);
    gsap.fromTo({ value: 0 }, { value: targetNum },
      {
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.impact-band',
          start: 'top 60%',
        },
        onUpdate: function() {
          el.textContent = Math.round(this.targets()[0].value);
        },
      }
    );
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. HOW IT WORKS — INTERACTIVE TIMELINE
// ─────────────────────────────────────────────────────────────────────────────
function initHowItWorks() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.how-section',
      start: 'top 70%',
      toggleActions: 'play none none reverse',
    },
  });

  // Header
  tl.from('.how-head-copy', {
    opacity: 0,
    x: -50,
    duration: 0.8,
  }, 0);

  tl.from('.how-intro-card', {
    opacity: 0,
    x: 50,
    duration: 0.8,
  }, 0.2);

  // Timeline line reveal
  gsap.fromTo('.steps-enhanced::before',
    {
      backgroundImage: 'linear-gradient(180deg, rgba(107,78,255,0.16) 0%, rgba(107,78,255,0.16) 0%, rgba(107,78,255,0.05) 100%)',
    },
    {
      backgroundImage: 'linear-gradient(180deg, rgba(107,78,255,0.16) 0%, rgba(107,78,255,0.16) 100%, rgba(107,78,255,0.05) 100%)',
      duration: 1.2,
      scrollTrigger: {
        trigger: '.steps-enhanced',
        start: 'top 70%',
      },
    }
  );

  // Steps — staggered entrada con rotación sutil
  gsap.utils.toArray('.step-row').forEach((el, i) => {
    gsap.fromTo(el,
      {
        opacity: 0,
        x: i % 2 === 0 ? -60 : 60,
        rotationY: 15,
        filter: 'blur(10px)',
      },
      {
        opacity: 1,
        x: 0,
        rotationY: 0,
        filter: 'blur(0px)',
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Circle animation
    const circle = el.querySelector('.step-n');
    gsap.fromTo(circle,
      {
        scale: 0,
        rotation: -180,
      },
      {
        scale: 1,
        rotation: 0,
        duration: 0.8,
        delay: 0.2,
        ease: 'back.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });

  // Hover effects on steps
  gsap.utils.toArray('.step-row').forEach(el => {
    el.addEventListener('mouseenter', () => {
      gsap.to(el.querySelector('.step-n'), {
        scale: 1.15,
        duration: 0.3,
        ease: 'power2.out',
      });
    });

    el.addEventListener('mouseleave', () => {
      gsap.to(el.querySelector('.step-n'), {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
    });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. TECH DARK SECTION — Grid cards con delay stagger
// ─────────────────────────────────────────────────────────────────────────────
function initTechDarkSection() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.tech-dark-section',
      start: 'top 70%',
      toggleActions: 'play none none reverse',
    },
  });

  tl.from('.tech-dark-head', {
    opacity: 0,
    y: 40,
    duration: 0.8,
  }, 0);

  gsap.utils.toArray('.tech-dark-card').forEach((card, i) => {
    gsap.fromTo(card,
      {
        opacity: 0,
        y: 60,
        rotationX: 15,
      },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 0.8,
        delay: i * 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.tech-dark-section',
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Hover lift effect
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        y: -15,
        boxShadow: '0 30px 60px rgba(107,78,255,0.25)',
        duration: 0.3,
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        y: 0,
        boxShadow: '0 18px 40px rgba(0,0,0,0.14)',
        duration: 0.3,
      });
    });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 8. INFO COLS (Dengue) — Reveal con parallax
// ─────────────────────────────────────────────────────────────────────────────
function initInfoCols() {
  gsap.utils.toArray('.info-col').forEach((col, i) => {
    gsap.fromTo(col,
      {
        opacity: 0,
        y: 60,
        x: i % 2 === 0 ? -40 : 40,
      },
      {
        opacity: 1,
        y: 0,
        x: 0,
        duration: 0.8,
        delay: i * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: col,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Parallax sutil
    gsap.to(col, {
      y: -30,
      scrollTrigger: {
        trigger: col,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
        markers: false,
      },
    });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 9. CALLOUT — Entrance drama
// ─────────────────────────────────────────────────────────────────────────────
function initCallout() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.callout',
      start: 'top 60%',
      toggleActions: 'play none none reverse',
    },
  });

  tl.fromTo('.callout',
    {
      opacity: 0,
      filter: 'blur(20px)',
    },
    {
      opacity: 1,
      filter: 'blur(0px)',
      duration: 1,
    },
    0
  );

  tl.from('.callout-label', {
    opacity: 0,
    y: 20,
    duration: 0.6,
  }, 0.2);

  tl.from('.callout-title', {
    opacity: 0,
    y: 40,
    duration: 0.8,
  }, 0.3);

  tl.from('.callout-body', {
    opacity: 0,
    y: 20,
    duration: 0.6,
  }, 0.4);

  tl.fromTo('.callout-actions',
    {
      opacity: 0,
      scale: 0.9,
    },
    {
      opacity: 1,
      scale: 1,
      duration: 0.6,
    },
    0.5
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 10. EDITORIAL SECTION — Staggered reveal
// ─────────────────────────────────────────────────────────────────────────────
function initEditorialSection() {
  gsap.utils.toArray('.editorial-card').forEach((card, i) => {
    gsap.fromTo(card,
      {
        opacity: 0,
        y: 60,
        rotationY: 20,
      },
      {
        opacity: 1,
        y: 0,
        rotationY: 0,
        duration: 0.9,
        delay: i * 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 11. FOOTER — Scroll reveal with parallax
// ─────────────────────────────────────────────────────────────────────────────
function initFooter() {
  gsap.from('.footer-pro-brand', {
    opacity: 0,
    x: -60,
    duration: 0.8,
    scrollTrigger: {
      trigger: '.footer-pro',
      start: 'top 80%',
    },
  });

  gsap.utils.toArray('.footer-pro-col').forEach((col, i) => {
    gsap.from(col, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      delay: (i + 1) * 0.15,
      scrollTrigger: {
        trigger: '.footer-pro',
        start: 'top 80%',
      },
    });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 12. SECTION HEADERS — Unified reveal pattern
// ─────────────────────────────────────────────────────────────────────────────
function initSectionHeaders() {
  gsap.utils.toArray('.label').forEach(label => {
    gsap.fromTo(label,
      {
        opacity: 0,
        scale: 0.85,
        y: 20,
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        ease: 'back.out',
        scrollTrigger: {
          trigger: label,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });

  gsap.utils.toArray('.section-h').forEach(title => {
    gsap.fromTo(title,
      {
        opacity: 0,
        y: 50,
        filter: 'blur(10px)',
      },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: title,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });

  gsap.utils.toArray('.section-lead').forEach(lead => {
    gsap.fromTo(lead,
      {
        opacity: 0,
        y: 30,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: lead,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 13. INIT ALL ANIMATIONS
// ─────────────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initHeroAnimation();
  initBlurReveal();
  initImpactBand();
  initHowItWorks();
  initTechDarkSection();
  initInfoCols();
  initCallout();
  initEditorialSection();
  initFooter();
  initSectionHeaders();

  // Refresh ScrollTrigger on load
  setTimeout(() => ScrollTrigger.refresh(), 100);
});

// Refresh ScrollTrigger on window resize
window.addEventListener('resize', () => ScrollTrigger.refresh());