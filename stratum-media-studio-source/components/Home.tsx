import Link from 'next/link';
import SiteShell from './SiteShell';
import JoinForm from './JoinForm';

const base = '/Me/stratum-media-studio';
const directions = [
  ['01', 'Видеомонтаж', 'Производство видеоконтента'],
  ['02', 'Социальные сети', 'Ведение и развитие площадок'],
  ['03', 'Продвижение', 'Реклама и коммуникации'],
  ['04', 'Редакция', 'Тексты, публикации, истории'],
  ['05', 'Медиаресурсы', 'Разработка цифровых площадок'],
  ['06', 'Образ Stratum', 'Визуальный язык компании'],
];

export default function Home() {
  return <SiteShell>
    <section className="hero" id="who"><div className="wrap hero-inner">
      <div className="hero-topline"><span>Медийное подразделение STRATUM</span><span>Независимый взгляд. Общий вектор.</span></div>
      <h1 className="hero-title"><span>STRATUM</span><span className="outline-word">MEDIA<span className="hero-star">✳</span></span></h1>
      <div className="hero-bottom"><p>Stratum Media — медийное подразделение Stratum. Мы занимаемся созданием контента, видеопроизводством, рекламой, развитием информационных ресурсов и формированием публичного образа компании.</p><a className="round-arrow" href="#directions" aria-label="Перейти к направлениям">↓</a></div>
      <div className="hero-orbit" aria-hidden="true" />
    </div></section>

    <section className="statement wrap" aria-labelledby="statement-title"><div className="section-index">01 / Кто мы</div><div><h2 id="statement-title">Медиа — голос<br/><em>нового Stratum.</em></h2><p>Мы соединяем идеи, людей и форматы в единый медийный язык. Показываем, что создаётся внутри Stratum, и делаем истории, которые хочется увидеть и услышать.</p></div></section>

    <section className="directions" id="directions"><div className="wrap"><div className="section-index">02 / Наш фокус</div><h2>Одна команда.<br/><em>Много форматов.</em></h2><div className="direction-list">{directions.map(([number,title,detail])=><div className="direction" key={number}><span>{number}</span><h3>{title}</h3><p>{detail}</p><span className="direction-plus" aria-hidden="true">↗</span></div>)}</div></div></section>

    <section className="featured wrap" aria-labelledby="featured-title"><div className="featured-image"><img src={`${base}/works/stratum.webp`} alt="Визуальный образ компании STRATUM" loading="lazy" /></div><div className="featured-copy"><div className="section-index">03 / Визуальный язык</div><h2 id="featured-title">Идеи получают<br/><em>форму.</em></h2><p>От первого кадра до цифрового продукта — работаем с образом, содержанием и подачей. Исследуйте подборку наших визуальных материалов и интерфейсов.</p><Link className="text-link" href="/projects/">Смотреть проекты <span>↗</span></Link></div></section>

    <section className="team" id="team"><div className="wrap team-grid"><div><div className="section-index">04 / Команда</div><h2>Люди создают<br/><em>движение.</em></h2><p className="team-intro">Команда Stratum Media сейчас формируется. Мы открыты людям, которым интересно создавать медиа вместе с нами.</p><div className="recruit-badge">Ведём набор в команду <span>↗</span></div><div className="role-list"><span>Видеомонтаж</span><span>SMM</span><span>Дизайн</span><span>Маркетинг</span><span>Создание контента</span></div></div><JoinForm /></div></section>

    <section className="home-end wrap"><div className="section-index">05 / В эфире</div><h2>Следите за тем,<br/><em>что происходит.</em></h2><div className="home-end-links"><Link className="pill-link" href="/news/">Новости Stratum <span>↗</span></Link><Link className="pill-link" href="/services/">Коммерческие услуги <span>↗</span></Link></div></section>
  </SiteShell>;
}
