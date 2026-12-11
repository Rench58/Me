import type { Metadata } from 'next';
import './globals.css';

const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://rench58.github.io/Me/stratum-media-studio';
export const metadata: Metadata = {
  metadataBase: new URL(new URL(origin).origin),
  title: 'STRATUM MEDIA — система привлечения клиентов',
  description: 'Реклама под ключ, закупка рекламы и развитие компании. Объединяем стратегию, цифровые решения и аналитику в систему роста бизнеса.',
  alternates: { canonical: '/Me/stratum-media-studio/' },
  openGraph: { type: 'website', locale: 'ru_RU', siteName: 'STRATUM MEDIA', title: 'STRATUM MEDIA — система роста бизнеса', description: 'Технологии, стратегия и результат. Создаём систему привлечения клиентов.', images: [{ url: '/Me/stratum-media-studio/og.png', width: 1200, height: 630, alt: 'STRATUM MEDIA — рекламные технологии для бизнеса' }] },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/Me/stratum-media-studio/icon.svg' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
