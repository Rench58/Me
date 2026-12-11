import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import { works } from '@/components/Works';

export const metadata:Metadata={title:'Проекты — STRATUM MEDIA',description:'Подборка визуальных материалов, концептов и интерфейсов STRATUM MEDIA.',alternates:{canonical:'/Me/stratum-media-studio/projects/'}};
export default function Projects(){return <SiteShell><div className="page-hero wrap"><div className="section-index">Портфолио / 01</div><h1>ПРО<span>ЕКТЫ.</span></h1><p>Визуальные материалы, концепты и цифровые интерфейсы. Некоторые работы показывают идеи на стадии макета.</p></div><section className="projects-grid wrap">{works.map((work,i)=><figure className="project" key={work.image}><a href={`/Me/stratum-media-studio/works/${work.image}`} target="_blank" rel="noopener noreferrer" aria-label={`Открыть изображение: ${work.title}`}><img src={`/Me/stratum-media-studio/works/${work.image}`} alt={work.alt} loading={i<2?'eager':'lazy'}/></a><figcaption><span>{String(i+1).padStart(2,'0')} / {work.type}</span><h2>{work.title}</h2></figcaption></figure>)}</section></SiteShell>}
