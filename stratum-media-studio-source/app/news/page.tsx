import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import news from '@/public/news.json';

export const metadata:Metadata={title:'Новости — STRATUM MEDIA',description:'Публикации и новости STRATUM из официального Telegram-канала.',alternates:{canonical:'/Me/stratum-media-studio/news/'}};
const format=(date:string)=>new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(`${date}T12:00:00Z`));
export default function News(){return <SiteShell><div className="page-hero wrap"><h1>Новости</h1><p>Записи из Telegram-канала STRATUM. Здесь собраны публикации о проектах, команде и том, что мы создаём.</p></div><section className="news-list wrap">{news.map((item,i)=><article className="news-item" key={item.id}><div><time dateTime={item.date}>{format(item.date)}</time><h2>{item.title}</h2><p>{item.excerpt}</p></div><a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`Читать публикацию: ${item.title}`}>↗</a></article>)}</section><div className="news-channel wrap"><p>Больше публикаций — в Telegram-канале STRATUM.</p><a className="pill-link" href="https://t.me/ITServices_rus" target="_blank" rel="noopener noreferrer">Открыть канал <span>↗</span></a></div></SiteShell>}
