(() => {
  const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let motionOn=!reduced.matches;
  try{const s=localStorage.getItem('stratum-motion');if(s!==null)motionOn=s==='on'}catch{}
  const hero=document.querySelector('.hero'),products=[...document.querySelectorAll('.product')];
  hero.querySelector('h1').classList.remove('reveal');
  const heroStage=document.createElement('div');heroStage.className='hero-stage';while(hero.firstChild)heroStage.append(hero.firstChild);hero.append(heroStage);
  const journey=document.createElement('div');journey.className='product-journey';products[0].before(journey);
  const theater=document.createElement('div');theater.className='product-theater';journey.append(theater);
  products.forEach(p=>{p.querySelectorAll('.reveal').forEach(e=>e.classList.remove('reveal'));theater.append(p)});
  const cut=document.createElement('div');cut.className='scene-cut';cut.setAttribute('aria-hidden','true');theater.append(cut);
  const hud=document.createElement('nav');hud.className='scene-hud';hud.setAttribute('aria-label','Выбрать продукт');hud.innerHTML='<button type="button" aria-pressed="true">01 / ШЕЛЛ</button><button type="button" aria-pressed="false">02 / VEKTOR</button><span class="scene-track" aria-hidden="true"><i></i></span><span class="scene-hint">ЛИСТАЙТЕ ДАЛЬШЕ ↓</span>';theater.append(hud);
  const buttons=[...hud.querySelectorAll('button')];
  buttons.forEach((b,i)=>b.addEventListener('click',()=>{const top=scrollY+journey.getBoundingClientRect().top;scrollTo({top:top+(journey.offsetHeight-innerHeight)*(i?.76:.12),behavior:motionOn?'smooth':'auto'})}));
  const toggle=document.createElement('button');toggle.className='motion-toggle';toggle.type='button';document.body.append(toggle);
  function applyMotion(){root.classList.toggle('motion-reduced',!motionOn);toggle.textContent='Анимация: '+(motionOn?'вкл':'выкл');toggle.setAttribute('aria-pressed',String(motionOn));products.forEach(p=>{p.inert=false;p.removeAttribute('aria-hidden')})}
  toggle.addEventListener('click',()=>{motionOn=!motionOn;try{localStorage.setItem('stratum-motion',motionOn?'on':'off')}catch{}applyMotion();schedule()});applyMotion();
  const clamp=v=>Math.max(0,Math.min(1,v));
  const smooth=(a,b,v)=>{let t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
  const set=(e,n,v)=>e.style.setProperty(n,v);
  const sections=[...document.querySelectorAll('[data-chapter]')];let queued=false;
  function update(){
    queued=false;const vh=innerHeight,y=scrollY;
    set(root,'--scroll-progress',clamp(y/Math.max(1,root.scrollHeight-vh)));
    document.querySelector('.site-header').classList.toggle('scrolled',y>20);
    let active=sections[0];sections.forEach(s=>{if(s.getBoundingClientRect().top<vh*.45)active=s});
    document.querySelector('.guide-count').textContent=active.dataset.chapter+' / 04';
    document.querySelectorAll('.site-nav a').forEach(a=>{if(a.hash==='#'+active.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
    const hp=clamp(-hero.getBoundingClientRect().top/Math.max(1,hero.offsetHeight-vh));set(hero,'--hero-p',motionOn?hp:0);
    const r=journey.getBoundingClientRect(),p=clamp(-r.top/Math.max(1,r.height-vh));set(theater,'--journey-p',p);
    const handoff=smooth(.40,.60,p),entrance=smooth(0,.16,p),second=smooth(.6,.95,p);
    set(cut,'--cut-scale',.2+handoff*8);set(cut,'--cut-opacity',Math.sin(handoff*Math.PI)*.65);
    products.forEach((el,i)=>{
      const isFirst=i===0,local=isFirst?clamp(p/.4):second;
      const x=isFirst?-handoff*110:(1-handoff)*110;
      set(el,'--panel-x',x+'%');set(el,'--panel-opacity',isFirst?1-smooth(.55,.6,p):smooth(.4,.45,p));
      set(el,'--art-x',(isFirst?(1-entrance)*20-handoff*24:18*(1-second))+'vw');
      set(el,'--art-y',(isFirst?(1-entrance)*15-handoff*18:12*(1-second)-second*8)+'vh');
      set(el,'--art-scale',isFirst?.65+entrance*.4+handoff*.45:.8+second*.45);
      set(el,'--art-rotate',(isFirst?-18+entrance*20-handoff*30:28-second*36)+'deg');
      set(el,'--copy-y',(isFirst?-handoff*110:80*(1-handoff)-second*20)+'px');
      set(el,'--copy-opacity',isFirst?1-handoff:handoff);
      set(el,'--title-x',(isFirst?-local*30:50*(1-second))+'px');
      set(el,'--description-y',(1-smooth(0,.28,local))*45+'px');
      set(el,'--description-opacity',.35+.65*smooth(0,.28,local));
      if(motionOn){const hidden=isFirst?handoff>.98:handoff<.02;el.inert=hidden;el.setAttribute('aria-hidden',String(hidden))}
      buttons[i].setAttribute('aria-pressed',String((p<.5?0:1)===i));
    });
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in-view')}),{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));
  document.querySelectorAll('.process-orb').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')));
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);update();
})();
