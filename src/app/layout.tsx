import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Roboto } from 'next/font/google';
import '@fortawesome/fontawesome-svg-core/styles.css';
import './styles.css';
import { SITE_NAME, SITE_URL, THEME_COLOR } from '@/lib/site';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import ScrollAnimations from '@/components/ScrollAnimations';
import { SKIP_LINK_ID } from '@/lib/ids';
import { enableScrollAnimationsScript } from '@/lib/scroll-animations';

// Self-hosted at build time (no request to Google from visitors' browsers). Both are variable
// fonts, so every weight the CSS uses (400–900) is real rather than synthesised.
const roboto = Roboto({ subsets: ['latin'], display: 'swap', variable: '--font-roboto' });
const playfair = Playfair_Display({ subsets: ['latin'], display: 'swap', variable: '--font-playfair' });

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
    // suppressHydrationWarning: the head script adds an attribute to <html> before React hydrates.
    <html lang="en" className={`${roboto.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: enableScrollAnimationsScript }} />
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
        <ScrollAnimations />
      </body>
    </html>
  );
}
