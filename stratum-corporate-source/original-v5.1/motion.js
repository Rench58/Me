/* STRATUM MOTION v5 — Web Animations API, independent of old CSS classes. */
(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ready = new WeakSet();
  const observerOptions = {root: null, rootMargin: '0px 0px -5% 0px', threshold: .09};
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        play(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions) : null;

  function animate(node, keyframes, timing) {
    if (reduced || typeof node.animate !== 'function') {
      const last = keyframes[keyframes.length - 1];
      for (const [key, value] of Object.entries(last)) {
        if (key !== 'offset') node.style[key] = value;
      }
      return;
    }
    const animation = node.animate(keyframes, {fill: 'forwards', easing: 'cubic-bezier(.17,1,.28,1)', ...timing});
    animation.onfinish = () => {
      const end = keyframes[keyframes.length - 1];
      for (const [key, value] of Object.entries(end)) {
        if (key !== 'offset') node.style[key] = value;
      }
      animation.cancel();
    };
  }

  function registerText(element, delay=0, start='bottom', hero=false) {
    if (!element || ready.has(element)) return;
    ready.add(element);
    const wrapper = document.createElement('span');
    wrapper.className = 'motion-inner';
    while (element.firstChild) wrapper.appendChild(element.firstChild);
    element.appendChild(wrapper);
    element.classList.add('motion-mask');
    element.dataset.motionType = 'text';
    element.dataset.motionDelay = String(delay);
    element.dataset.motionFrom = start;
    if (hero) element.dataset.motionHero = '1';
    wrapper.style.transform = `translate3d(0,${start === 'bottom' ? '115%' : '32%'},0)`;
    wrapper.style.opacity = '0';
    wrapper.style.filter = 'blur(13px)';
    if (hero) {
      // A painted starting state is essential: CSS animations on load were easy to miss.
      window.setTimeout(() => play(element), 120);
    } else if (observer) observer.observe(element);
    else play(element);
  }
  function registerVisual(element, delay=0) {
    if (!element || ready.has(element)) return;
    ready.add(element);
    element.classList.add('motion-visual');
    element.dataset.motionType = 'image';
    element.dataset.motionDelay = String(delay);
    const img = element.querySelector('img');
    if (!img) return;
    img.style.opacity = '0.05';
    img.style.filter = 'blur(18px) brightness(.55)';
    img.style.transform = 'translate3d(0,25%,0) scale(1.22)';
    if (observer) observer.observe(element);
    else play(element);
  }

  function play(element) {
    if (element.dataset.motionPlayed === '1') return;
    element.dataset.motionPlayed = '1';
    const delay = Number(element.dataset.motionDelay || 0);
    if (element.dataset.motionType === 'image') {
      const img = element.querySelector('img');
      if (!img) return;
      animate(img, [
        {transform:'translate3d(0,25%,0) scale(1.22)',opacity:.05,filter:'blur(18px) brightness(.55)'},
        {transform:'translate3d(0,0,0) scale(1)',opacity:1,filter:'blur(0px) brightness(1)'}
      ],{duration:1450,delay});
    } else if (element.dataset.motionType === 'text') {
      const inner = element.querySelector(':scope > .motion-inner');
      if (!inner) return;
      const high = element.dataset.motionFrom === 'bottom';
      animate(inner,[
        {transform:high?'translate3d(0,115%,0)':'translate3d(0,32%,0)',opacity:0,filter:'blur(13px)'},
        {transform:'translate3d(0,0,0)',opacity:1,filter:'blur(0px)'}
      ],{duration:element.dataset.motionHero ? 1500 : 1250, delay});
    }
  }

  // HERO: animated on every page load. Independent scroll-linked movement lives in effects.js.
  registerText(document.querySelector('.hero-rail'),80,'bottom',true);
  registerText(document.querySelector('.hero-content .eyebrow'),220,'bottom',true);
  registerText(document.querySelector('.hero-content h1'),360,'bottom',true);
  registerText(document.querySelector('.hero-bottom p'),740,'bottom',true);
  registerText(document.querySelector('.hero-bottom .scroll-hint'),900,'bottom',true);
  // The mark's entrance is on an inner SVG, so it never overrides scroll transforms on .hero-symbol.
  const emblem = document.querySelector('.hero-symbol .logo-art');
  if (emblem) {
    const showEmblem = () => {
      emblem.classList.add('logo-ready');
      animate(emblem,[
        {opacity:0,transform:'translate3d(0,75px,0) scale(.78)',filter:'blur(22px)'},
        {opacity:1,transform:'translate3d(0,0,45px) scale(1)',filter:'blur(0px)'}
      ],{duration:1700,delay:300});
    };
    window.setTimeout(showEmblem,180);
  }

  const sequences=[
    ['.future-intro .section-kicker',0],['.future-intro .about-copy',100],['.future-intro .about-foot',220],
    ['.products-head .section-kicker',0],['.products-head h2',130],
    ['.product-title .product-index',0],['.product-title h3',140],['.product-title p',250],['.product-title .feature-chips',350],
    ['.contact-kicker',0],['.contact-above',80],['.contact-content h2',180],['.contact-desc',270],['.contact-links',370]
  ];
  sequences.forEach(([selector, delay]) => document.querySelectorAll(selector).forEach(el=>registerText(el,delay)));
  document.querySelectorAll('.product-visual').forEach(el=>registerVisual(el,110));

  // Sticky section titles: the original transition is kept, but its text lines now pop in.
  const immObserver = observer && new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('motion-arrived');
      immObserver.unobserve(entry.target);
      const h = entry.target.querySelector('h2');
      const p = entry.target.querySelector('p');
      if (h) animate(h,[{opacity:.05,transform:'translate3d(0,50px,0)',filter:'blur(8px)'},{opacity:1,transform:'none',filter:'blur(0px)'}],{duration:1000});
      if (p) animate(p,[{opacity:0,transform:'translateY(35px)'},{opacity:1,transform:'none'}],{duration:1000,delay:160});
    }
  },{threshold:.1});
  document.querySelectorAll('.imm-frame').forEach(el => immObserver?.observe(el));

  // Restoration/anchor navigation: never leave visible sections obscured.
  function revealVisible() {
    document.querySelectorAll('[data-motion-type]:not([data-motion-played="1"])').forEach(el=>{
      const r=el.getBoundingClientRect();
      if (r.top < window.innerHeight * .96 && r.bottom > 0) play(el);
    });
  }
  window.addEventListener('pageshow',revealVisible);
  window.addEventListener('resize',revealVisible,{passive:true});
  window.setTimeout(revealVisible,600);
  window.STRATUM_MOTION = {version:'5.1',revealVisible};
})();
