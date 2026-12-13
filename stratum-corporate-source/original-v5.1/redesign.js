(() => {
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -20px 0px'});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  const section=document.querySelector('.immersive');
  const stage=document.querySelector('.imm-stage');
  const frames=[...document.querySelectorAll('.imm-frame')];
  const meter=document.querySelector('.imm-meter-progress');
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  let ticking=false;
  function render(){
    ticking=false;
    if(!section || reduce.matches)return;
    const r=section.getBoundingClientRect();
    const max=Math.max(1,r.height-innerHeight);
    const p=Math.max(0,Math.min(1,-r.top/max));
    const i=p<.335?0:p<.68?1:2;
    frames.forEach((frame,n)=>frame.classList.toggle('is-visible',n===i));
    stage.style.setProperty('--rot',`${p*220}deg`);
    stage.style.setProperty('--lift',`${-p*60}px`);
    stage.style.setProperty('--scale',`${1+p*.28}`);
    meter.style.transform=`scaleX(${p})`;
  }
  const update=()=>{if(!ticking){requestAnimationFrame(render);ticking=true}};
  window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update,{passive:true});render();
})();
