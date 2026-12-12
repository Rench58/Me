(() => {
  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const guideCount = document.querySelector('.guide-count');
  const hero = document.querySelector('.hero');
  const heroArt = document.querySelector('.hero-art');
  const sections = [...document.querySelectorAll('[data-chapter]')];
  const navLinks = [...document.querySelectorAll('.site-nav a')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  let pending = false;

  function update() {
    pending = false;
    const scroll = window.scrollY;
    const viewport = window.innerHeight;
    const maxScroll = Math.max(1, root.scrollHeight - viewport);
    const progress = clamp(scroll / maxScroll, 0, 1);
    root.style.setProperty('--scroll-progress', progress.toFixed(4));
    header.classList.toggle('scrolled', scroll > 16);

    let active = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= viewport * .45) active = section;
    }
    guideCount.textContent = `${active.dataset.chapter} / 04`;
    for (const link of navLinks) {
      if (link.getAttribute('href') === `#${active.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }

    if (!reducedMotion.matches) {
      const heroProgress = clamp(scroll / Math.max(1, hero.offsetHeight), 0, 1);
      heroArt.style.setProperty('--hero-lift', `${Math.round(heroProgress * -72)}px`);
    }
  }

  function schedule() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  }

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: .08, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach((element) => observer.observe(element));
  } else {
    reveals.forEach((element) => element.classList.add('in-view'));
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  reducedMotion.addEventListener('change', schedule);
  schedule();
})();
