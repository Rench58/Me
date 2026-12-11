import type { MetadataRoute } from 'next';
export const dynamic='force-static';
export default function robots(): MetadataRoute.Robots {const base=process.env.NEXT_PUBLIC_SITE_URL||'https://rench58.github.io/Me/stratum-media-studio';return{rules:{userAgent:'*',allow:'/',disallow:['/api/']},sitemap:`${base}/sitemap.xml`};}
