(()=>{'use strict';
const root=document.documentElement,hero=document.querySelector('.hero'),art=document.querySelector('.hero-art');
let px=0,py=0,ex=0,ey=0,ep=0,frame=0,last=0;
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function render(timestamp){frame=0;const dt=Math.min(timestamp-(last||timestamp-16),64);last=timestamp;const ease=1-Math.exp(-dt/145);const progress=clamp(-hero.getBoundingClientRect().top/hero.offsetHeight,0,1);ex+=(px-ex)*ease;ey+=(py-ey)*ease;ep+=(progress-ep)*ease;art.style.setProperty('--rx',(-ey*5+ep*3)+'deg');art.style.setProperty('--ry',(ex*6+ep*5)+'deg');art.style.setProperty('--rz',ep*-5+'deg');art.style.setProperty('--lift',(ey*11-ep*35)+'px');art.style.setProperty('--depth',ep*20+'px');art.style.setProperty('--scale',1+ep*.08);art.style.setProperty('--eye-x',ex*9+'px');art.style.setProperty('--eye-y',ey*5+'px');if(Math.abs(px-ex)>.001||Math.abs(py-ey)>.001||Math.abs(progress-ep)>.001)schedule()}
function schedule(){if(!frame)frame=requestAnimationFrame(render)}
addEventListener('pointermove',event=>{if(event.pointerType!=='mouse')return;px=clamp(event.clientX/innerWidth*2-1,-1,1);py=clamp(event.clientY/innerHeight*2-1,-1,1);schedule()},{passive:true});document.documentElement.addEventListener('pointerleave',()=>{px=py=0;schedule()});addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);schedule();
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
    
    document.querySelector('.logo-art')?.classList.add('logo-ready');
    } catch (error) {
      console.warn('Stratum: logo processing skipped; original asset remains visible', error);
      document.querySelector('.logo-art')?.classList.add('logo-ready');
    }
  };
  logoTexture.onerror = () => document.querySelector('.logo-art')?.classList.add('logo-ready');
  logoTexture.src = 'brand-original.png';
if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');obs.unobserve(e.target)}}),{threshold:.05});document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));root.classList.add('motion-ready')}
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;document.querySelectorAll('[data-status]').forEach(card=>{card.hidden=button.dataset.filter!=='Все'&&button.dataset.filter!==card.dataset.status;if(!card.hidden){count++;card.classList.add('in-view')}});document.querySelector('.empty').hidden=count>0}));
document.querySelector('.join').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);const text=`Сотрудничество со STRATUM\nИмя: ${d.get('name')}\nНаправление: ${d.get('role')}\nКонтакт: ${d.get('contact')}\nО себе: ${d.get('about')}`;window.open('https://t.me/D0G0NI?text='+encodeURIComponent(text),'_blank','noopener,noreferrer');document.querySelector('.form-status').hidden=false});
})();
