import SearchIdentity from './components/site/SearchIdentity';
import type { Metadata, Viewport } from 'next';
import CookieConsent from './components/site/CookieConsent';

// Deliberately carries no stylesheet: the boutique (Tailwind) and the original
// studio-sanch pages (css/styles.css) each load their own CSS in their route
// group, so neither design system can bleed into the other.
export const metadata: Metadata = {
  metadataBase: new URL('https://studiosanch.com'),
  alternates: { types: { 'application/rss+xml': 'https://studiosanch.com/feeds/products.xml' } },
  title: 'Studio Sanch',
  description:
    "Studio Sanch, Paris: signed fine art editions, original artworks, designer accessories, haute couture and films by Sanchit Babbar.",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#000000',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              '@id': 'https://studiosanch.com/#organization',
              brand: { '@type': 'Brand', '@id': 'https://studiosanch.com/#brand', name: 'SANCH' },
              name: 'Studio Sanch',
              url: 'https://studiosanch.com',
              logo: 'https://studiosanch.com/icons/sanch-favicon-192.png',
              founder: {
                '@type': 'Person',
                name: 'Sanchit Babbar',
                url: 'https://sanchitbabbar.com',
              },
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Paris',
                addressCountry: 'FR',
              },
            }),
          }}
        />
        <SearchIdentity />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
