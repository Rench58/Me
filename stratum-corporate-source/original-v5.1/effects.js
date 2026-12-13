(() => {
  const root = document.documentElement;
  const hero = document.querySelector('.hero');
  const symbol = document.querySelector('.hero-symbol');
  const heroCopy = document.querySelector('.hero-content');
  const header = document.querySelector('.site-header');
  const index = document.querySelector('.nav-index');
  const products = document.querySelector('.products');
  const contact = document.querySelector('.contact');
  const visuals = [...document.querySelectorAll('.product-visual')];
  const depthObjects = [...document.querySelectorAll('.about-copy,.about-foot,.products-head h2,.product-title,.contact h2')];
  depthObjects.forEach((node) => node.classList.add('depth-object'));

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const smoothstep = (start, end, value) => {
    const t = clamp((value - start) / (end - start), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const set = (element, name, value) => element.style.setProperty(name, value);
  let pointerX = 0;
  let pointerY = 0;
  let scheduled = false;
  let easedProgress = 0;
  let easedPointerX = 0;
  let easedPointerY = 0;
  let lastFrame = 0;
  const hover = visuals.map(() => 0);

  const logoTexture = new Image();
  logoTexture.onload = () => {
    try {
    const canvas = document.createElement('canvas');
    canvas.width = logoTexture.naturalWidth;
    canvas.height = logoTexture.naturalHeight;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) return;
    context.drawImage(logoTexture, 0, 0);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
    const data = pixels.data;
    for (let i = 0; i < data.length; i += 4) {
      const luminance = Math.max(data[i], data[i + 1], data[i + 2]);
      if (luminance <= 8) data[i + 3] = 0;
      else if (luminance < 45) data[i + 3] = Math.round(data[i + 3] * (luminance - 8) / 37);
    }
    context.putImageData(pixels, 0, 0);
    const transparentTexture = canvas.toDataURL('image/png');
    document.querySelectorAll('.logo-art image').forEach((image) => image.setAttribute('href', transparentTexture));
    document.querySelector('.brand-mark image').setAttribute('href', transparentTexture);
    document.querySelector('.logo-art')?.classList.add('logo-ready');
    } catch (error) {
      console.warn('Stratum: logo processing skipped; original asset remains visible', error);
      document.querySelector('.logo-art')?.classList.add('logo-ready');
    }
  };
  logoTexture.onerror = () => document.querySelector('.logo-art')?.classList.add('logo-ready');
  logoTexture.src = 'brand-original.png';

  function render(timestamp) {
    scheduled = false;
    const frameTime = Math.min(timestamp - (lastFrame || timestamp - 16), 64);
    lastFrame = timestamp;
    const ease = 1 - Math.exp(-frameTime / 145);
    const vh = window.innerHeight;
    const maxScroll = Math.max(1, root.scrollHeight - vh);
    const position = window.scrollY;
    set(root, '--progress', position / maxScroll);
    header.classList.toggle('scrolled', position > 20);

    const sections = ['top', 'about', 'products', 'contact'];
    let current = 0;
    sections.forEach((id, number) => {
      if (document.getElementById(id).getBoundingClientRect().top <= vh * .45) current = number;
    });
    // The old section counter has been removed from the design. It must not crash animation.
    if (index) index.textContent = `[ ${String(current + 1).padStart(2, '0')} / 04 ]`;

    const travel = Math.max(1, hero.offsetHeight - vh);
    const targetProgress = clamp(position / travel, 0, 1);
    const targetX = pointerX;
    const targetY = pointerY;
    easedProgress += (targetProgress - easedProgress) * ease;
    easedPointerX += (targetX - easedPointerX) * ease;
    easedPointerY += (targetY - easedPointerY) * ease;
    const progress = easedProgress;
    const depth = smoothstep(.06, .96, progress);
    const fade = 1 - smoothstep(.72, 1, progress);
    set(symbol, '--scene-x', `${easedPointerX * 14}px`);
    set(symbol, '--scene-y', `${easedPointerY * 11 - depth * 20}px`);
    set(symbol, '--scene-z', `${depth * 105}px`);
    set(symbol, '--scene-rx', `${-easedPointerY * 5 + depth * 3}deg`);
    set(symbol, '--scene-ry', `${easedPointerX * 6 + depth * 5}deg`);
    set(symbol, '--hero-scale', (1 + depth * .55).toFixed(3));
    set(symbol, '--hero-opacity', fade.toFixed(3));
    set(heroCopy, '--copy-y', `${-depth * 65}px`);
    set(heroCopy, '--copy-z', `${-depth * 180}px`);
    set(heroCopy, '--copy-opacity', (1 - smoothstep(.18, .76, progress)).toFixed(3));
    set(document.querySelector('.hero-perspective'), '--lines-scale', (1 + depth * 1.65).toFixed(3));
    set(document.querySelector('.hero-perspective'), '--lines-y', `${depth * 105}px`);
    set(document.querySelector('.hero-sticky'), '--halo-scale', (1 + depth * 1.1).toFixed(3));
    set(document.querySelector('.hero-bottom'), '--bottom-opacity', (1 - smoothstep(.24, .75, progress)).toFixed(3));
    set(document.querySelector('.hero-bottom'), '--bottom-y', `${depth * 24}px`);
    set(symbol, '--eye-x', `${easedPointerX * 9}px`);
    set(symbol, '--eye-y', `${easedPointerY * 5}px`);

    depthObjects.forEach((node) => {
      const rect = node.getBoundingClientRect();
      const incoming = clamp((rect.top - vh * .56) / (vh * .85), 0, 1);
      const outgoing = clamp((vh * .16 - rect.bottom) / (vh * .75), 0, 1);
      set(node, '--depth-y', `${incoming * 105 - outgoing * 70}px`);
      set(node, '--depth-z', `${-incoming * 500 - outgoing * 260}px`);
      set(node, '--depth-rx', `${incoming * 12 - outgoing * 8}deg`);
      set(node, '--depth-opacity', (1 - incoming * .7 - outgoing * .5).toFixed(3));
      set(node, '--depth-blur', `${incoming * 3.8 + outgoing * 1.8}px`);
    });

    visuals.forEach((visual, number) => {
      const rect = visual.getBoundingClientRect();
      const distance = clamp((rect.top + rect.height / 2 - vh / 2) / (vh * .9), -1, 1);
      const side = number % 2 === 0 ? 1 : -1;
      set(visual, '--visual-z', `${-Math.abs(distance) * 360}px`);
      set(visual, '--visual-y', `${-distance * 34}px`);
      set(visual, '--visual-ry', `${side * distance * 21 + hover[number] * 7}deg`);
      set(visual, '--visual-rx', `${-distance * 8}deg`);
    });

    const productsRect = products.getBoundingClientRect();
    const productsProgress = clamp((vh - productsRect.top) / (productsRect.height + vh), 0, 1);
    set(products, '--products-grid-scale', (1 + productsProgress * .32).toFixed(3));
    const contactRect = contact.getBoundingClientRect();
    const contactProgress = clamp((vh - contactRect.top) / (contactRect.height + vh), 0, 1);
    set(contact, '--contact-ring-scale', (1.3 - contactProgress * .5).toFixed(3));
    set(contact, '--contact-ring-rotate', `${contactProgress * 30}deg`);
    if (Math.abs(targetProgress - easedProgress) > .001 || Math.abs(targetX - easedPointerX) > .001 || Math.abs(targetY - easedPointerY) > .001) schedule();
  }

  function schedule() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(render);
    }
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pointermove', (event) => {
    pointerX = clamp(event.clientX / window.innerWidth * 2 - 1, -1, 1);
    pointerY = clamp(event.clientY / window.innerHeight * 2 - 1, -1, 1);
    schedule();
  }, { passive: true });
  visuals.forEach((visual, number) => {
    visual.addEventListener('pointermove', (event) => {
      const rect = visual.getBoundingClientRect();
      hover[number] = clamp((event.clientX - rect.left) / rect.width * 2 - 1, -1, 1);
      schedule();
    }, { passive: true });
    visual.addEventListener('pointerleave', () => {
      hover[number] = 0;
      schedule();
    });
  });
  schedule();
})();
