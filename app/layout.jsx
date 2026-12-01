import { Jost, Manrope } from 'next/font/google';
import { BRAND } from './client';
import { palette, skinCss } from './skins';
import './globals.css';
import './dentiplex.css';
import './pages.css';

// Jost — геометричний гротеск, близький до шрифту логотипу Dentiplex (замість Unbounded з набору).
const display = Jost({ subsets: ['latin', 'cyrillic'], variable: '--f-display', display: 'swap' });
const body = Manrope({ subsets: ['latin', 'cyrillic'], weight: ['400', '500', '600', '700', '800'], variable: '--f-body' });

const colors = palette(BRAND.skin, BRAND.colors);

export const metadata = {
  title: BRAND.meta.title,
  description: BRAND.meta.description,
  robots: { index: false, follow: false }, // демо не індексуємо — завжди
};

export const viewport = { themeColor: colors.dark, width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="uk" className={`${display.variable} ${body.variable}`}>
      <head><style dangerouslySetInnerHTML={{ __html: skinCss(colors) }} /></head>
      <body>{children}</body>
    </html>
  );
}
