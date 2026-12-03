import type { Metadata, Viewport } from 'next';
import './styles.css';
import { SITE_NAME, SITE_URL, THEME_COLOR } from '@/lib/site';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { SKIP_LINK_ID } from '@/lib/ids';
import Scripts from '@/components/Scripts';

// The Vercel deployment is a preview only (the live domain still serves the old site),
// so keep it out of search results. Vercel sets VERCEL=1 during its builds; builds for
// any other host (e.g. a future Hostinger deploy) stay indexable.
const isVercelPreview = process.env.VERCEL === '1';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: 'The Flower Works — West London Florist',
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
  },
  ...(isVercelPreview && { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = {
  themeColor: THEME_COLOR,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://kit.fontawesome.com" />
        <link rel="preconnect" href="https://unpkg.com" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display&family=Roboto&display=swap"
        />
        <link rel="stylesheet" href="https://unpkg.com/aos@2.3.4/dist/aos.css" />
      </head>
      <body>
        <a href="#main-content" id={SKIP_LINK_ID} className="skip-link">
          Skip to main content
        </a>
        <header>
          <Navbar />
        </header>
        {children}
        <Footer />
        <ScrollToTop />
        <Scripts />
      </body>
    </html>
  );
}
