import type { MetadataRoute } from 'next';
export const dynamic='force-static';
export default function sitemap(): MetadataRoute.Sitemap {const origin=process.env.NEXT_PUBLIC_SITE_URL||'https://rench58.github.io/Me/stratum-media-studio';return ['','projects/','news/','services/'].map((path,i)=>({url:`${origin.replace(/\/$/,'')}/${path}`,changeFrequency:'monthly',priority:i?0.7:1}));}
