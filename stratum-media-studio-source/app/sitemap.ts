import type { MetadataRoute } from 'next';
export const dynamic='force-static';
export default function sitemap(): MetadataRoute.Sitemap {return[{url:process.env.NEXT_PUBLIC_SITE_URL||'https://rench58.github.io/Me/stratum-media-studio',changeFrequency:'monthly',priority:1}];}
