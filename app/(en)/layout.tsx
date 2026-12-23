import type { Metadata } from 'next';
import '../globals.css';
import { siteConfigEn } from '@/lib/site-config';
import { CartProvider } from '@/lib/cart-context';
import { I18nProvider } from '@/lib/i18n-context';
import { anybody, hanken } from '@/lib/fonts';

// =============================================================
// SEO METADATA
// Edit title/description/keywords here if the brand messaging changes.
// =============================================================
export const metadata: Metadata = {
  metadataBase: new URL(siteConfigEn.url),
  title: {
    default: `${siteConfigEn.name} | Premium Smash Burgers in Amman, Jordan`,
    template: `%s | ${siteConfigEn.name}`,
  },
  description: siteConfigEn.description,
  keywords: [
    'burger Amman',
    'best burger Jordan',
    'smash burger Amman',
    'Two Hundred Burger',
    'burger restaurant Amman',
    'crispy chicken burger Jordan',
    'burger delivery Amman',
    'fast food Amman',
  ],
  authors: [{ name: siteConfigEn.name }],
  creator: siteConfigEn.name,
  openGraph: {
    type: 'website',
    locale: siteConfigEn.locale,
    url: siteConfigEn.url,
    siteName: siteConfigEn.name,
    title: `${siteConfigEn.name} | Premium Smash Burgers in Amman, Jordan`,
    description: siteConfigEn.description,
    images: [
      {
        url: '/images/og-cover.jpg',
        width: 1200,
        height: 630,
        alt: `${siteConfigEn.name} — premium burgers in Amman, Jordan`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfigEn.name} | Premium Smash Burgers in Amman, Jordan`,
    description: siteConfigEn.description,
    images: ['/images/og-cover.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  // Local SEO signals for Amman, Jordan
  other: {
    'geo.region': 'JO-AM',
    'geo.placename': 'Amman',
  },
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${anybody.variable} ${hanken.variable}`}>
      <body className="bg-char text-cream font-body">
        <I18nProvider locale="en">
          <CartProvider>
            {children}
          </CartProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
