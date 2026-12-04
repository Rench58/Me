(() => {
  const dialog = document.querySelector('.lightbox');
  const image = dialog.querySelector('img');
  const title = document.querySelector('#lightbox-title');
  document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => {
    image.src = button.dataset.image;
    image.alt = button.dataset.title;
    dialog.querySelector(".lightbox-content").classList.toggle("rotated-content", button.dataset.rotate === "-90");
    title.textContent = button.dataset.title;
    dialog.showModal();
    document.body.classList.add('dialog-open');
  }));
  const close = () => dialog.close();
  dialog.querySelector('.lightbox-close').addEventListener('click', close);
  dialog.addEventListener('click', event => { if (event.target === dialog) close(); });
  dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));

  const strip = document.querySelector('.diploma-strip');
  const previous = document.querySelector('.diploma-prev');
  const next = document.querySelector('.diploma-next');
  if (strip && previous && next) {
    const updateControls = () => {
      previous.disabled = strip.scrollLeft <= 2;
      next.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2;
    };
    const move = direction => strip.scrollBy({
      left: direction * strip.clientWidth * .8,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    strip.addEventListener('scroll', updateControls, { passive:true });
    strip.addEventListener('keydown', event => {
      if (event.target !== strip) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        move(event.key === 'ArrowRight' ? 1 : -1);
      }
    });
    window.addEventListener('resize', updateControls);
    strip.querySelectorAll('img').forEach(image => image.addEventListener('load', updateControls));
    updateControls();
  }

  // Keep the original Stratum image and its independently animated SVG layers.
  const mark = document.querySelector('.living-mark');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const logoTexture = new Image();
  logoTexture.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = logoTexture.naturalWidth;
    canvas.height = logoTexture.naturalHeight;
    const ctx = canvas.getContext('2d', { willReadFrequently:true });
    if (!ctx) return;
    ctx.drawImage(logoTexture,0,0);
    const pixels = ctx.getImageData(0,0,canvas.width,canvas.height);
    for (let i=0;i<pixels.data.length;i+=4) {
      const luminance = Math.max(pixels.data[i],pixels.data[i+1],pixels.data[i+2]);
      if(luminance<=8) pixels.data[i+3]=0;
      else if(luminance<45) pixels.data[i+3]=Math.round(pixels.data[i+3]*(luminance-8)/37);
    }
    ctx.putImageData(pixels,0,0);
    const texture = canvas.toDataURL('image/png');
    mark.querySelectorAll('image').forEach(image=>image.setAttribute('href',texture));
  };
  logoTexture.src='brand-original.png';
  let frame=0;
  document.querySelector('.stratum').addEventListener('pointermove',event=>{
    if(reduceMotion.matches || event.pointerType==='touch')return;
    if(frame) cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{
      const bounds=mark.getBoundingClientRect();
      const x=Math.max(-1,Math.min(1,(event.clientX-bounds.left)/bounds.width*2-1));
      const y=Math.max(-1,Math.min(1,(event.clientY-bounds.top)/bounds.height*2-1));
      mark.style.setProperty('--mark-rx',`${-y*5}deg`);
      mark.style.setProperty('--mark-ry',`${x*7}deg`);
      mark.style.setProperty('--eye-x',`${x*9}px`);
      mark.style.setProperty('--eye-y',`${y*6}px`);
    });
  },{passive:true});
  document.querySelector('.stratum').addEventListener('pointerleave',()=>{
    if(frame)cancelAnimationFrame(frame);
    ['--mark-rx','--mark-ry','--eye-x','--eye-y'].forEach(key=>mark.style.removeProperty(key));
  });
})();
