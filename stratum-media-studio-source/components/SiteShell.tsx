'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [['Кто мы','/'],['Проекты','/projects/'],['Новости','/news/'],['Услуги','/services/']];
export default function SiteShell({children}:{children:React.ReactNode}) {
  const [open,setOpen]=useState(false);
  const pathname=usePathname();
  return <><a className="skip-link" href="#content">Перейти к содержимому</a><header className="site-header"><div className="wrap header-inner"><Link className="brand" href="/" aria-label="STRATUM MEDIA, главная"><span className="brand-symbol">✳</span><span>STRATUM<br/><strong>MEDIA</strong></span></Link><nav className="nav" aria-label="Основная навигация">{links.map(([name,href])=><Link className={pathname===`/Me/stratum-media-studio${href}`?'active':''} key={href} href={href}>{name}</Link>)}</nav><a className="header-contact" href="https://t.me/D0G0NI" target="_blank" rel="noopener noreferrer">Связаться <span>↗</span></a><button className="menu-button" aria-label={open?'Закрыть меню':'Открыть меню'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'✕':'☰'}</button></div>{open&&<nav className="mobile-nav" aria-label="Мобильная навигация">{links.map(([name,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{name}</Link>)}<a href="https://t.me/D0G0NI" target="_blank" rel="noopener noreferrer">Связаться ↗</a></nav>}</header><main id="content">{children}</main><footer className="site-footer"><div className="wrap"><div className="footer-top"><div><Link className="footer-brand" href="/">STRATUM<br/><span>MEDIA</span></Link><p>Медийное подразделение Stratum.</p></div><div className="footer-links"><Link href="/projects/">Проекты</Link><Link href="/news/">Новости</Link><Link href="/services/">Услуги</Link><a href="https://t.me/ITServices_rus" target="_blank" rel="noopener noreferrer">Telegram-канал ↗</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} STRATUM MEDIA</span><div><Link href="/privacy/">Конфиденциальность</Link><Link href="/consent/">Обработка данных</Link></div></div></div></footer></>;
}
