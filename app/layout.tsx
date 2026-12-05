import type { Metadata } from 'next';
import Script from 'next/script';
import { Cinzel, Source_Sans_3 } from 'next/font/google';
import { BRAND, GA4_MEASUREMENT_ID, SITE_ORIGIN } from '@/lib/site';
import './globals.css';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cinzel',
  display: 'swap',
});

const sourceSans = Source_Sans_3({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '600', '700'],
  variable: '--font-source-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: `Epic Seven on Steam — Transfer, Foundry & FAQ | ${BRAND}`,
    template: `%s | ${BRAND}`,
  },
  description:
    'Independent guide to Epic Seven on Steam: official store link, STOVE↔Steam account transfer, Foundry schedule & rewards, FAQ. Not affiliated with Smilegate or STOVE.',
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  other: {
    'google-adsense-account': 'ca-pub-3175943774981621',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cinzel.variable} ${sourceSans.variable}`}>
      <head>
        {/* Google AdSense Auto ads. Adsterra units are paused for the site-review window. Async so it never blocks CTAs. */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3175943774981621"
          crossOrigin="anonymous"
        />
        {/* pvuv.ai site analytics; own site id, not Alovra/Outlap. */}
        <script
          defer
          src="https://www.pvuv.ai/f.js"
          data-site="ZMzBwALm"
          data-api="https://in.pvuv.ai"
        />
      </head>
      <body>
        {/* GA4: E7 Steam Guide property only (G-QY1D1CDXDZ). Not ArtCraft. */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-e7" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA4_MEASUREMENT_ID}');
        `}</Script>
        {children}
      </body>
    </html>
  );
}
