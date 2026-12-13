import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Footer } from '@/components/footer';
import { MotionLayer } from '@/components/motion/motion-layer';
import { Nav } from '@/components/nav';
import { NAV, SITE, THEME_STORAGE_KEY } from '@/lib/content';
import './globals.css';

const fraunces = localFont({
  src: './fonts/Fraunces[SOFT,WONK,opsz,wght].ttf',
  variable: '--font-fraunces',
  display: 'swap',
});

const dmSans = localFont({
  src: './fonts/DMSans[opsz,wght].ttf',
  variable: '--font-dm-sans',
  display: 'swap',
});

const dmMono = localFont({
  src: [
    { path: './fonts/DMMono-Regular.ttf', weight: '400', style: 'normal' },
    { path: './fonts/DMMono-Medium.ttf', weight: '500', style: 'normal' },
  ],
  variable: '--font-dm-mono',
  display: 'swap',
});

const themeScript = `(function(){var saved;try{saved=localStorage.getItem('${THEME_STORAGE_KEY}')}catch(e){}var dark=saved?saved==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=dark?'dark':'light';if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion');}})();`;

export const metadata: Metadata = {
  metadataBase: new URL('https://zanuar.dev'),
  title: SITE.title,
  description: SITE.description,
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="text-ink">
        <MotionLayer />
        <a className="skip" href="#main">
          {NAV.skip}
        </a>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
