import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import PageHeader from '@/components/PageHeader';
import ExternalLink from '@/components/ExternalLink';
import { INSTAGRAM_URL } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  path: '/gallery',
  title: 'Flower Gallery | The Flower Works West London Florist',
  description:
    'Browse photos of our fresh flower arrangements, seasonal bouquets, wreaths and tributes made by The Flower Works florist in West London.',
});

export default function Gallery() {
  return (
    <main id="main-content">
      <section className="block">
        <PageHeader>Our flowers</PageHeader>
        <ul className="grid--1x4" data-animate="fade-in">
          {Array.from({ length: 24 }, (_, i) => i + 1).map((n) => (
            <li key={n} className="card gallery-card">
              <img
                src={`/images/gallerypic${n}.webp`}
                alt={`Flower arrangement ${n} by The Flower Works`}
                loading="lazy"
              />
            </li>
          ))}
        </ul>
        <p className="gallery__text">
          Please see our{' '}
          <span className="bold">
            <ExternalLink href={INSTAGRAM_URL}>Instagram</ExternalLink>
          </span>{' '}
          for more photos.
        </p>
      </section>
    </main>
  );
}
