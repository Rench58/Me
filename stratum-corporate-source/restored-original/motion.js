(() => {
  const root=document.documentElement;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let motionOn=!reduced.matches;
  try{const saved=localStorage.getItem('stratum-motion');if(saved!==null)motionOn=saved==='on'}catch{}
  const toggle=document.createElement('button');toggle.className='motion-toggle';toggle.type='button';document.body.append(toggle);
  function applyMotion(){root.classList.toggle('motion-reduced',!motionOn);toggle.textContent='Анимация: '+(motionOn?'вкл':'выкл');toggle.setAttribute('aria-pressed',String(motionOn))}
  toggle.addEventListener('click',()=>{motionOn=!motionOn;try{localStorage.setItem('stratum-motion',motionOn?'on':'off')}catch{}applyMotion();schedule()});applyMotion();
  const hero=document.querySelector('.hero');
  const products=[...document.querySelectorAll('.product')];
  hero.querySelector('h1').classList.remove('reveal');
  products.forEach(s=>s.querySelectorAll('.reveal').forEach(el=>el.classList.remove('reveal')));
  [hero,...products].forEach(el=>{const stage=document.createElement('div');stage.className=el===hero?'hero-stage':'product-stage';while(el.firstChild)stage.append(el.firstChild);el.append(stage)});
  const sections=[...document.querySelectorAll('[data-chapter]')];
  const clamp=v=>Math.max(0,Math.min(1,v));
  let queued=false;
  function update(){
    queued=false;const vh=innerHeight,y=scrollY;
    root.style.setProperty('--scroll-progress',clamp(y/Math.max(1,root.scrollHeight-vh)));
    document.querySelector('.site-header').classList.toggle('scrolled',y>20);
    let active=sections[0];
    sections.forEach(s=>{if(s.getBoundingClientRect().top<vh*.45)active=s});
    document.querySelector('.guide-count').textContent=active.dataset.chapter+' / 04';
    document.querySelectorAll('.site-nav a').forEach(a=>{if(a.hash==='#'+active.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
    [hero,...products].forEach(s=>{const r=s.getBoundingClientRect();s.style.setProperty('--scene',!motionOn?0:clamp(-r.top/Math.max(1,r.height-vh)));s.style.setProperty('--entry',!motionOn?1:clamp((vh-r.top)/(vh*.85)))});
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in-view')}),{threshold:.08});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  document.querySelectorAll('.process-orb').forEach(button=>button.addEventListener('click',()=>button.setAttribute('aria-expanded',button.getAttribute('aria-expanded')!=='true')));
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);reduced.addEventListener('change',schedule);update();
})();
