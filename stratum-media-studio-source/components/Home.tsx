'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Megaphone, Layers3, Monitor, Search, PanelsTopLeft, MessageSquare, ChartNoAxesCombined, Menu, X, Check, Plus, SlidersHorizontal, Play, FileText, Send } from 'lucide-react';
import Brand, { Mark } from './Brand';

const telegram = 'https://t.me/ITServices_rus';
const pagesBase = '/Me/stratum-media-studio';
const navigation = [['Главная','#home'],['Услуги','#services'],['Как работаем','#process'],['Работы','#works'],['О нас','#about'],['Контакты','#contact']];
const services = [
  {id:'advertising', Icon:Megaphone,title:'Реклама под ключ',description:'Разрабатываем комплексную систему привлечения аудитории и потенциальных клиентов для вашего бизнеса.',items:['Анализ рынка и целевой аудитории','Разработка рекламной стратегии','Создание целевых страниц и точек входа','Поиск потенциальных клиентов','Запуск источников трафика и анализ результатов'],cta:'Заказать рекламу'},
  {id:'placements',Icon:Layers3,title:'Закупка рекламы',description:'Помогаем найти подходящие площадки для размещения рекламы и эффективно использовать рекламный бюджет.',items:['Подбор рекламных площадок','Поиск блогеров, каналов и сообществ','Анализ аудитории и условий размещения','Согласование и организация закупки','Контроль размещений и отчётность'],cta:'Подобрать размещение'},
  {id:'development',Icon:Monitor,title:'Полное развитие компании',description:'Создаём целостный образ компании — от современного сайта до фирменного стиля и позиционирования.',items:['Разработка сайта и цифровой платформы','Создание логотипа и фирменного стиля','Позиционирование и визуальный образ бренда','Подготовка рекламных материалов','Оформление цифрового присутствия компании'],cta:'Обсудить развитие'}
];
const steps=[
  {title:'Заявка',Icon:FileText,text:'Вы рассказываете о бизнесе, задачах и ожидаемых результатах.'},
  {title:'Анализ',Icon:SlidersHorizontal,text:'Исследуем рынок, аудиторию, конкурентов и возможные способы продвижения.'},
  {title:'Реализация',Icon:Play,text:'Создаём материалы, страницы и кампании. Запускаем выбранные каналы привлечения.'},
  {title:'Результат',Icon:ChartNoAxesCombined,text:'Предоставляем отчётность, анализируем эффективность и предлагаем дальнейшее развитие.'}
];
const works = [
  { title: 'ITBonch', image: 'itbonch.webp', alt: 'Постер ITBonch с приглашением к участию в проектах', dark: true },
  { title: 'STRATUM', image: 'stratum.webp', alt: 'Главная страница сайта STRATUM с фирменным знаком', dark: true },
  { title: 'STRATUM MEDIA', image: 'stratum-media.webp', alt: 'Макет сайта STRATUM MEDIA с услугами агентства', dark: false },
  { title: 'TEN', image: 'ten.webp', alt: 'Интерфейс музыкального маркетплейса TEN', dark: true },
  { title: 'МойГород', image: 'moy-gorod.webp', alt: 'Концепт приложения МойГород с картой и уведомлениями', dark: false },
  { title: 'Энерготехника', image: 'energotekhnika.webp', alt: 'Главная страница сайта Энерготехника', dark: true },
];

function Reveal({children,className='',delay=0}:{children:React.ReactNode,className?:string,delay?:number}) {
  const reduced=useReducedMotion();
  return <motion.div className={className} initial={{opacity:1,y:0}} whileInView={reduced?{}:{y:[18,0],opacity:[0.5,1]}} viewport={{once:true,amount:0.1}} transition={{duration:0.65,delay,ease:[0.22,1,0.36,1]}}>{children}</motion.div>;
}

export default function Home(){
  const [menu,setMenu]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  const menuButton=useRef<HTMLButtonElement>(null);
  const heroRef=useRef<HTMLDivElement>(null);
  const reduced=useReducedMotion();

  useEffect(()=>{const scroll=()=>setScrolled(window.scrollY>24);scroll();window.addEventListener('scroll',scroll,{passive:true});return()=>window.removeEventListener('scroll',scroll);},[]);
  useEffect(()=>{if(!menu)return;const key=(event:KeyboardEvent)=>{if(event.key==='Escape'){setMenu(false);menuButton.current?.focus();}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);},[menu]);

  function choose() {setMenu(false);requestAnimationFrame(()=>{document.getElementById('contact')?.scrollIntoView({behavior:reduced?'instant':'smooth'});window.setTimeout(()=>document.getElementById('contact-telegram')?.focus({preventScroll:true}),reduced?0:450);});}

  return <>
    <a className="skip-link" href="#main">Перейти к содержимому</a>
    <header className={`header ${scrolled?'compact':''}`}>
      <div className="container header-inner"><a href="#home" aria-label="STRATUM MEDIA — на главную"><Brand /></a>
        <nav className="desktop-nav" aria-label="Основная навигация">{navigation.map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav>
        <button className="button button-dark header-cta" onClick={()=>choose()}>Оставить заявку <Plus size={16}/></button>
        <button ref={menuButton} className="menu-toggle" aria-label={menu?'Закрыть меню':'Открыть меню'} aria-expanded={menu} aria-controls="mobile-menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
      </div>
      {menu&&<nav id="mobile-menu" className="mobile-nav" aria-label="Мобильная навигация">{navigation.map(([label,href])=><a key={href} href={href} onClick={()=>setMenu(false)}>{label}</a>)}<button className="button button-dark" onClick={()=>choose()}>Оставить заявку <Plus size={18}/></button></nav>}
    </header>
    <main id="main">
      <section id="home" className="hero container">
        <div className="hero-copy">
          
          <h1><motion.span initial={{y:0}} animate={reduced?{}:{y:[30,0],opacity:[0,1]}} transition={{duration:0.8,ease:[0.22,1,0.36,1]}}>Создаём систему<br className="desktop-break"/> привлечения<br className="desktop-break"/> <em>клиентов</em></motion.span></h1>
          <motion.div initial={{opacity:1}} animate={reduced?{}:{opacity:[0,1],y:[15,0]}} transition={{duration:0.7,delay:0.18}}><p className="hero-description">Разрабатываем рекламу под ключ, находим новые источники трафика и помогаем компаниям выстраивать сильное присутствие на рынке — от первого контакта с аудиторией до полноценного бренда.</p><div className="button-row"><button className="button button-dark" onClick={()=>choose()}>Обсудить проект <Plus size={18}/></button><a className="button button-outline" href="#services">Наши услуги</a></div></motion.div>
        </div>
        <motion.div ref={heroRef} className="hero-art" initial={{opacity:1}} animate={reduced?{}:{opacity:[0,1],y:[16,0]}} transition={{duration:1,delay:0.1}} onPointerMove={event=>{if(reduced||event.pointerType!=='mouse')return;const rect=event.currentTarget.getBoundingClientRect();event.currentTarget.style.setProperty('--mx',`${((event.clientX-rect.left)/rect.width-.5)*8}px`);event.currentTarget.style.setProperty('--my',`${((event.clientY-rect.top)/rect.height-.5)*6}px`);}} onPointerLeave={event=>{event.currentTarget.style.setProperty('--mx','0px');event.currentTarget.style.setProperty('--my','0px');}}>
          <img src={`${pagesBase}/hero.webp`} width="1536" height="1024" alt="Серебристый ноутбук с абстрактной схемой аналитики на фоне металлической ленты" fetchPriority="high"/>
          
        </motion.div>
      </section>

      <section id="services" className="section container services">
        <Reveal className="section-heading"><div><h2>Три направления.<br/><em>Одна система.</em></h2></div></Reveal>
        <div className="service-grid">{services.map(({id,Icon,title,description,items,cta},index)=><Reveal key={id} delay={index*0.08} className="service-wrap"><article className="service-card"><div className="service-icon"><Icon size={28} strokeWidth={1.4}/></div><h3>{title}</h3><p className="service-description">{description}</p><ul>{items.map(item=><li key={item}><Check size={17} strokeWidth={1.7}/><span>{item}</span></li>)}</ul><button className="button button-outline" onClick={()=>choose()}>{cta}<Plus size={17}/></button></article></Reveal>)}</div>
      </section>

      <section className="section system-section container" aria-labelledby="system-title">
        <div className="system-panel"><Reveal className="system-copy"><h2 id="system-title">Не просто реклама.<br/><em>Система роста <br/>бизнеса.</em></h2><p>Объединяем исследование спроса, рекламные материалы, источники трафика и аналитику в единый процесс привлечения клиентов.</p><button className="button button-dark" onClick={()=>choose()}>Обсудить вашу задачу<Plus size={18}/></button></Reveal>
        <Reveal className="system-visual"><div className="flow-line" aria-hidden="true"/><ol className="flow-list">{[{Icon:Search,title:'Поиск и аудитория',text:'Находим тех, кому вы нужны'},{Icon:PanelsTopLeft,title:'Рекламные страницы',text:'Превращаем интерес в действие'},{Icon:MessageSquare,title:'Обращения клиентов',text:'Соединяем бизнес и аудиторию'},{Icon:ChartNoAxesCombined,title:'Результат',text:'Анализируем и развиваем'}].map(({Icon,title,text},i)=><li className={`flow-card flow-${i}`} key={title}><span className="flow-icon"><Icon size={25} strokeWidth={1.35}/></span><div><h3>{title}</h3><p>{text}</p></div><span className="flow-port" aria-hidden="true"/></li>)}</ol></Reveal></div>
      </section>

      <section id="process" className="section container process-section"><Reveal className="section-heading"><div><h2>Как мы работаем</h2></div></Reveal><div className="process-grid">{steps.map(({title,Icon,text},i)=><Reveal className="process-step" key={title} delay={i*.1}><div className="step-top"><span className="step-number">0{i+1}</span><Icon size={26} strokeWidth={1.4}/></div><h3>{title}</h3><p>{text}</p></Reveal>)}</div></section>

      <section id="works" className="section container works-section" aria-labelledby="works-title">
        <Reveal className="section-heading"><h2 id="works-title">Наши <em>работы.</em></h2></Reveal>
        <div className="works-grid">{works.map(({title,image,alt,dark},index)=><Reveal key={image} className="work-card" delay={index*0.05}><figure><a className={`work-image-link ${dark?'work-image-dark':''}`} href={`${pagesBase}/works/${image}`} target="_blank" rel="noopener noreferrer" aria-label={`Открыть изображение: ${title}`}><img src={`${pagesBase}/works/${image}`} alt={alt} loading="lazy"/></a><figcaption><h3>{title}</h3></figcaption></figure></Reveal>)}</div>
      </section>

      <section id="about" className="section about-section"><div className="container about-grid"><Reveal><h2>Технологии,<br/>стратегия<br/>и <em>результат.</em></h2></Reveal><Reveal className="about-copy"><Mark className="about-mark"/><p className="about-lead">Сильный бизнес начинается<br/>с продуманной системы.</p><p>STRATUM MEDIA — рекламно-технологическое направление STRATUM. Мы объединяем разработку цифровых решений, рекламную стратегию и современные методы привлечения аудитории, помогая бизнесу находить новые возможности для роста.</p><div className="about-detail"><Layers3 size={24} strokeWidth={1.2}/><p>Собственные технологические инструменты помогают нам повышать эффективность работы.</p></div></Reveal></div></section>

      <section id="contact" className="section container contact-section"><Reveal className="contact-copy"><h2>Ваша следующая<br/><em>точка роста.</em></h2><p>Расскажите о своём бизнесе.<br/>Вместе определим, с чего начать.</p><a className="telegram-link" href={telegram} target="_blank" rel="noopener noreferrer"><span className="telegram-icon"><Send size={22} strokeWidth={1.5}/></span><span><span className="contact-label">Наш Telegram-канал</span><strong>@ITServices_rus</strong></span></a></Reveal>
      <Reveal className="form-wrap"><div className="static-contact"><h3>Обсудим вашу задачу</h3><p>Напишите нам в Telegram. Расскажите, чем занимается ваш бизнес и какая помощь нужна.</p><a id="contact-telegram" className="button button-dark" href="https://t.me/D0G0NI" target="_blank" rel="noopener noreferrer">Написать в Telegram <Send size={18}/></a></div></Reveal></section>
    </main>
    <footer className="footer"><div className="container"><div className="footer-main"><div><a href="#home" aria-label="STRATUM MEDIA — на главную"><Brand/></a><p>Рекламные технологии<br/>и развитие бизнеса.</p></div><nav aria-label="Навигация в подвале">{navigation.slice(1).map(([label,href])=><a href={href} key={href}>{label}</a>)}</nav><a className="footer-telegram" href={telegram} target="_blank" rel="noopener noreferrer"><Send size={18}/>Telegram</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} STRATUM MEDIA</span><div><a href="/Me/stratum-media-studio/privacy/">Конфиденциальность</a><a href="/Me/stratum-media-studio/consent/">Обработка данных</a></div><span>Стратегия. Технологии. Рост.</span></div></div></footer>
  </>;
}
